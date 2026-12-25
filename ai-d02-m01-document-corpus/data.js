globalThis.MINI_PROJECT = {
  "title": "Document Corpus and Gold-Standard Q&A Dataset",
  "projectId": "ai-d02-m01-document-corpus",
  "stack": [
    "Python 3.12",
    "uv",
    "pypdf",
    "JSONL",
    "pytest"
  ],
  "files": [
    "pyproject.toml",
    "src/corpus_benchmark/__init__.py",
    "data/SOURCES.md",
    "data/download.sh",
    "data/corpus.json",
    "evals/qa.jsonl",
    "fixtures/corpus.json",
    "fixtures/qa.jsonl",
    "src/corpus_benchmark/validate.py",
    "src/corpus_benchmark/cli.py",
    "tests/test_benchmark.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — freeze your RAG benchmark before retrieval",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Create a verified frozen document corpus and gold Q&A benchmark before retrieval tuning.",
    "mentor": [
      "Before building a RAG search system, create a frozen benchmark that says which documents are in scope, what questions should be answerable, and exactly where their support lives. Validate three public NIST PDFs totaling 366 physical pages and 30 manually labeled questions using a small Python CLI. A real two-page synthetic fixture provides fast local tests.",
      "Use Python 3.12, uv, Bash/Git Bash and curl. D01-M18 is a pending knowledge prerequisite intentionally deferred at the learner’s request; this project is independent and does not claim integration. Reuse D01-M21’s locked package workflow and typed JSON foundations. No API key, model, cloud service or retrieval tuning. The browser is a static replay; Python and downloads run locally."
    ],
    "check": "Why build a gold-standard dataset before configuring a retriever?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Document Corpus and Gold-Standard Q&A Dataset",
      "description": "Before building a RAG search system, create a frozen benchmark that says which documents are in scope, what questions should be answerable, and exactly where their support lives. Validate three public NIST PDFs totaling 366 physical pages and 30 manually labeled questions using a small Python CLI. A real two-page synthetic fixture provides fast local tests.",
      "flow": [
        {
          "label": "Public PDF sources",
          "detail": "3 pinned documents · 366 pages"
        },
        {
          "label": "Frozen corpus manifest",
          "detail": "Filenames, pages, URLs and SHA-256"
        },
        {
          "label": "Gold Q&A JSONL",
          "detail": "20 single, 5 multi, 5 unanswerable"
        },
        {
          "label": "Local validator",
          "detail": "Check counts, bounds, anchors, hashes"
        }
      ],
      "examples": [
        {
          "request": "uv run --locked corpus-benchmark --fixture",
          "status": "Exit 0 · Synthetic fixture",
          "body": "FIXTURE: 1 PDFs, 2 pages\nQuestions: 3 (single=1, multi=1, unanswerable=1)\nPASS: schema, counts, PDF checksums, page bounds and anchors"
        },
        {
          "request": "uv run --locked corpus-benchmark",
          "status": "Exit 0 · Real corpus",
          "body": "FULL CORPUS: 3 PDFs, 366 pages\nQuestions: 30 (single=20, multi=5, unanswerable=5)\nPASS: schema, counts, PDF checksums, page bounds and anchors"
        }
      ],
      "prerequisites": "Use Python 3.12, uv, Bash/Git Bash and curl. D01-M18 is a pending knowledge prerequisite intentionally deferred at the learner’s request; this project is independent and does not claim integration. Reuse D01-M21’s locked package workflow and typed JSON foundations. No API key, model, cloud service or retrieval tuning. The browser is a static replay; Python and downloads run locally.",
      "roadmap": [
        "Choose and fingerprint the public document corpus.",
        "Write frozen single-, multi-page and unanswerable labels.",
        "Create a small synthetic PDF fixture.",
        "Validate the actual corpus and page evidence with Python.",
        "Run positive and negative tests before any retrieval tuning."
      ],
      "concepts": [
        {
          "name": "Corpus",
          "description": "The fixed set of documents used for a task."
        },
        {
          "name": "Gold evidence",
          "description": "Manually identified source pages that support a reference answer."
        },
        {
          "name": "JSON Lines",
          "description": "One complete JSON record per line."
        },
        {
          "name": "Multi-passage",
          "description": "A question needing all of multiple supporting pages."
        },
        {
          "name": "Unanswerable",
          "description": "A question whose requested fact is absent from the corpus."
        },
        {
          "name": "SHA-256",
          "description": "A digital fingerprint of exact file bytes."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · Day 02",
          "RAG evaluation foundation."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Validate JSON and document metadata."
        ],
        [
          "Build tool",
          "uv + setuptools",
          "Install reproducible source and dependencies."
        ],
        [
          "PDF reader",
          "pypdf 6.21.4",
          "Check physical pages and anchors."
        ],
        [
          "Interface",
          "Local CLI",
          "Choose synthetic or full validation."
        ],
        [
          "Testing",
          "pytest 8.3.5",
          "Exercise the valid fixture and rejection paths."
        ],
        [
          "Tools",
          "Bash/Git Bash + curl",
          "Download original public PDFs."
        ],
        [
          "Infrastructure",
          "Local files only",
          "No cloud, model or vector database."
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
        "We will build an independent benchmark before using any retrieval system. Begin by locating the current shell directory so the new files are created in the right place."
      ],
      "check": "Why begin a corpus project outside earlier lessons?",
      "links": [],
      "command": "pwd",
      "output": "Expected: your practice directory.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create the benchmark directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the benchmark directory",
      "mentor": [
        "Keep this benchmark separate from the earlier research lessons. The corpus manifest, reference questions and validation code will belong to a new independently runnable project."
      ],
      "check": "Why is an isolated project directory useful?",
      "links": [],
      "command": "mkdir -p ai-d02-m01-document-corpus",
      "output": "Expected: directory created.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the project directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the project directory",
      "mentor": [
        "The directory is ready, so switch the shell into it. All later relative filenames refer to locations under this new project rather than the previous working directory."
      ],
      "check": "What determines the target of a relative file path?",
      "links": [],
      "command": "cd ai-d02-m01-document-corpus",
      "output": "Expected: now in the benchmark directory.",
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
        "Reuse the Python minor version from the earlier modular project. Our validator uses the standard library for JSON and hashing, plus one pinned PDF-reading dependency."
      ],
      "check": "Why use Python 3.12 consistently?",
      "links": [],
      "command": "python --version",
      "output": "Expected: Python 3.12.16 (or another 3.12 release).",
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
        "Confirm the environment manager is installed before selecting dependencies. We will reuse its lockfile workflow so the PDF reader and testing tools remain reproducible across machines."
      ],
      "check": "What problem does a dependency lockfile solve?",
      "links": [],
      "command": "uv --version",
      "output": "Expected: uv 0.13.15.",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create src/corpus_benchmark directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create src/corpus_benchmark directory",
      "mentor": [
        "Prepare the src/corpus_benchmark directory now. Its purpose is importable validator modules, keeping source files, input documents, benchmark labels and test data distinct throughout the build."
      ],
      "check": "What belongs in src/corpus_benchmark?",
      "links": [],
      "command": "mkdir -p src/corpus_benchmark",
      "output": "Expected: src/corpus_benchmark created.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create data directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create data directory",
      "mentor": [
        "Prepare the data directory now. Its purpose is source credits and corpus metadata, keeping source files, input documents, benchmark labels and test data distinct throughout the build."
      ],
      "check": "What belongs in data?",
      "links": [],
      "command": "mkdir -p data",
      "output": "Expected: data created.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Create evals directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create evals directory",
      "mentor": [
        "Prepare the evals directory now. Its purpose is the frozen benchmark labels, keeping source files, input documents, benchmark labels and test data distinct throughout the build."
      ],
      "check": "What belongs in evals?",
      "links": [],
      "command": "mkdir -p evals",
      "output": "Expected: evals created.",
      "focus": null,
      "eventId": "step:8"
    },
    {
      "id": 9,
      "title": "Create fixtures directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create fixtures directory",
      "mentor": [
        "Prepare the fixtures directory now. Its purpose is the small synthetic PDF and labels, keeping source files, input documents, benchmark labels and test data distinct throughout the build."
      ],
      "check": "What belongs in fixtures?",
      "links": [],
      "command": "mkdir -p fixtures",
      "output": "Expected: fixtures created.",
      "focus": null,
      "eventId": "step:9"
    },
    {
      "id": 10,
      "title": "Create tests directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create tests directory",
      "mentor": [
        "Prepare the tests directory now. Its purpose is negative and positive contract checks, keeping source files, input documents, benchmark labels and test data distinct throughout the build."
      ],
      "check": "What belongs in tests?",
      "links": [],
      "command": "mkdir -p tests",
      "output": "Expected: tests created.",
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Create pyproject.toml",
      "phase": "Package foundations",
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
        "Reuse the build settings from the modular Python foundation. The new project introduces a benchmark, not a new packaging workflow, so keep the established setuptools backend."
      ],
      "check": "Which package build backend is pinned here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Declare the corpus validator runtime",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"corpus-benchmark\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"pypdf==6.21.4\"]\n",
      "highlight": [
        [
          5,
          9
        ]
      ],
      "goal": "Declare the corpus validator runtime",
      "mentor": [
        "Identify the independent package and declare its supported Python version. Pin pypdf because inconsistent PDF text extraction between versions can make previously stable evidence anchors fail."
      ],
      "check": "Why pin the PDF reader version?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 14,
      "title": "Configure the installed CLI and tests",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"corpus-benchmark\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"pypdf==6.21.4\"]\n\n[project.scripts]\ncorpus-benchmark = \"corpus_benchmark.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          11,
          18
        ]
      ],
      "goal": "Configure the installed CLI and tests",
      "mentor": [
        "Reuse the installed command and src layout from the previous Python foundations. Pin pytest for deterministic contract checks while keeping the runtime dependency list restricted to pypdf."
      ],
      "check": "How does the console entry point find the CLI?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:14"
    },
    {
      "id": 15,
      "title": "Create src/corpus_benchmark/__init__.py",
      "phase": "Package foundations",
      "path": "src/corpus_benchmark/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/corpus_benchmark/__init__.py",
      "mentor": [
        "Create the empty src/corpus_benchmark/__init__.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/corpus_benchmark/__init__.py before its first edit?",
      "links": [],
      "command": "touch src/corpus_benchmark/__init__.py",
      "output": "Expected: empty src/corpus_benchmark/__init__.py created.",
      "focus": null,
      "eventId": "file:src/corpus_benchmark/__init__.py"
    },
    {
      "id": 16,
      "title": "Expose the benchmark package version",
      "phase": "Package foundations",
      "path": "src/corpus_benchmark/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Expose the benchmark package version",
      "mentor": [
        "The project metadata is now present. Give the importable package a small version constant so future projects can identify the same benchmark validation interface when reusing it."
      ],
      "check": "What does the version constant describe?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:16"
    },
    {
      "id": 17,
      "title": "Create data/SOURCES.md",
      "phase": "Freeze the document corpus",
      "path": "data/SOURCES.md",
      "snapshot": "",
      "highlight": [],
      "goal": "Create data/SOURCES.md",
      "mentor": [
        "Create the empty data/SOURCES.md file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create data/SOURCES.md before its first edit?",
      "links": [],
      "command": "touch data/SOURCES.md",
      "output": "Expected: empty data/SOURCES.md created.",
      "focus": null,
      "eventId": "file:data/SOURCES.md"
    },
    {
      "id": 18,
      "title": "Establish source and page conventions",
      "phase": "Freeze the document corpus",
      "path": "data/SOURCES.md",
      "snapshot": "# Frozen corpus — NIST information-security risk management\nAll three PDFs are publicly available NIST publications.\nUse the exact editions below; the physical PDF page number is one-based.\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Establish source and page conventions",
      "mentor": [
        "Before writing any labels, define the corpus scope and citation convention. Physical page numbers begin at one, even when a PDF has roman-numbered front matter or a cover."
      ],
      "check": "Why use physical PDF page numbers instead of printed labels?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Credit the first two source PDFs",
      "phase": "Freeze the document corpus",
      "path": "data/SOURCES.md",
      "snapshot": "# Frozen corpus — NIST information-security risk management\nAll three PDFs are publicly available NIST publications.\nUse the exact editions below; the physical PDF page number is one-based.\n- nist-800-30r1.pdf — Guide for Conducting Risk Assessments (September 2012), 95 pages.\n  https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-30r1.pdf\n- nist-800-37r2.pdf — Risk Management Framework for Information Systems and Organizations (December 2018), 183 pages.\n  https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf\n",
      "highlight": [
        [
          4,
          7
        ]
      ],
      "goal": "Credit the first two source PDFs",
      "mentor": [
        "Choose two complementary documents covering risk assessment and the Risk Management Framework. Record their exact filenames, publication dates, page counts and source URLs before annotating any questions."
      ],
      "check": "How many pages do the first two documents contain?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Complete the public corpus selection",
      "phase": "Freeze the document corpus",
      "path": "data/SOURCES.md",
      "snapshot": "# Frozen corpus — NIST information-security risk management\nAll three PDFs are publicly available NIST publications.\nUse the exact editions below; the physical PDF page number is one-based.\n- nist-800-30r1.pdf — Guide for Conducting Risk Assessments (September 2012), 95 pages.\n  https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-30r1.pdf\n- nist-800-37r2.pdf — Risk Management Framework for Information Systems and Organizations (December 2018), 183 pages.\n  https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf\n- nist-800-39.pdf — Managing Information Security Risk (March 2011), 88 pages.\n  https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-39.pdf\nTotal: 366 PDF pages. The manifest pins the downloaded PDF bytes with SHA-256.\nThe corpus is a historical benchmark, not advice on current compliance requirements.\n",
      "highlight": [
        [
          8,
          11
        ]
      ],
      "goal": "Complete the public corpus selection",
      "mentor": [
        "The first two documents do not yet reach the required page total. Add the organization-wide security risk publication, record the combined count, and make the historical benchmark scope explicit."
      ],
      "check": "Does choosing historical publications and a benchmark imply current compliance advice?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Create data/download.sh",
      "phase": "Freeze the document corpus",
      "path": "data/download.sh",
      "snapshot": "",
      "highlight": [],
      "goal": "Create data/download.sh",
      "mentor": [
        "Create the empty data/download.sh file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create data/download.sh before its first edit?",
      "links": [],
      "command": "touch data/download.sh",
      "output": "Expected: empty data/download.sh created.",
      "focus": null,
      "eventId": "file:data/download.sh"
    },
    {
      "id": 22,
      "title": "Set up safe public PDF downloads",
      "phase": "Freeze the document corpus",
      "path": "data/download.sh",
      "snapshot": "#!/usr/bin/env bash\nset -euo pipefail\nmkdir -p data/pdfs\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Set up safe public PDF downloads",
      "mentor": [
        "The source credits identify the exact public URLs. Use a Bash script to fetch the originals into an isolated PDF directory and stop immediately if a command fails."
      ],
      "check": "What does set -euo pipefail accomplish here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Download the three selected documents",
      "phase": "Freeze the document corpus",
      "path": "data/download.sh",
      "snapshot": "#!/usr/bin/env bash\nset -euo pipefail\nmkdir -p data/pdfs\ncurl -fL 'https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-30r1.pdf' -o data/pdfs/nist-800-30r1.pdf\ncurl -fL 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf' -o data/pdfs/nist-800-37r2.pdf\ncurl -fL 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-39.pdf' -o data/pdfs/nist-800-39.pdf\n",
      "highlight": [
        [
          4,
          6
        ]
      ],
      "goal": "Download the three selected documents",
      "mentor": [
        "With the directory ready, download exactly the credited editions using curl. Each output name matches the stable manifest filename so later questions reference files consistently across machines."
      ],
      "check": "What do curl -f and -L do together?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Fetch the frozen corpus",
      "phase": "Freeze the document corpus",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Fetch the frozen corpus",
      "mentor": [
        "Run the script to obtain the actual public documents before creating evidence labels. The website is not embedded in the simulator; the script runs in a local terminal."
      ],
      "check": "Where are the downloaded originals stored?",
      "links": [],
      "command": "bash data/download.sh",
      "output": "Expected: three PDF downloads complete.",
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 25,
      "title": "Inspect the downloaded PDFs",
      "phase": "Freeze the document corpus",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the downloaded PDFs",
      "mentor": [
        "Check that all the named PDFs exist before computing their expected metadata. The listed file sizes help identify incomplete downloads, but byte hashes provide a stronger comparison."
      ],
      "check": "Can file size alone establish an unchanged PDF?",
      "links": [],
      "command": "ls -lh data/pdfs",
      "output": "Expected: nist-800-30r1.pdf, nist-800-37r2.pdf, nist-800-39.pdf.",
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Fingerprint all three raw files",
      "phase": "Freeze the document corpus",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Fingerprint all three raw files",
      "mentor": [
        "We need to freeze the exact document bytes, not merely trust filenames. Compute SHA-256 fingerprints now; later the validator will compare each downloaded document with these recorded digests."
      ],
      "check": "What makes a SHA-256 digest useful for benchmark reproducibility?",
      "links": [],
      "command": "sha256sum data/pdfs/*.pdf",
      "output": "Expected: hashes match data/corpus.json (after the next edits).",
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Create data/corpus.json",
      "phase": "Freeze the document corpus",
      "path": "data/corpus.json",
      "snapshot": "",
      "highlight": [],
      "goal": "Create data/corpus.json",
      "mentor": [
        "Create the empty data/corpus.json file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create data/corpus.json before its first edit?",
      "links": [],
      "command": "touch data/corpus.json",
      "output": "Expected: empty data/corpus.json created.",
      "focus": null,
      "eventId": "file:data/corpus.json"
    },
    {
      "id": 28,
      "title": "Pin the SP 800-30 manifest entry",
      "phase": "Freeze the document corpus",
      "path": "data/corpus.json",
      "snapshot": "[\n  {\n    \"file\": \"nist-800-30r1.pdf\",\n    \"pages\": 95,\n    \"sha256\": \"f214087f0bdb35932a28c16eb93932a33c67a6edfb5e6f1638866bd201c98e04\",\n    \"url\": \"https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-30r1.pdf\"\n  },\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Pin the SP 800-30 manifest entry",
      "mentor": [
        "Create the manifest entry for SP 800-30 with its actual physical page count and byte fingerprint. This ties future question references to a specific edition instead of an interchangeable document."
      ],
      "check": "What page count is pinned for SP 800-30?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Pin the SP 800-37 manifest entry",
      "phase": "Freeze the document corpus",
      "path": "data/corpus.json",
      "snapshot": "[\n  {\n    \"file\": \"nist-800-30r1.pdf\",\n    \"pages\": 95,\n    \"sha256\": \"f214087f0bdb35932a28c16eb93932a33c67a6edfb5e6f1638866bd201c98e04\",\n    \"url\": \"https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-30r1.pdf\"\n  },\n  {\n    \"file\": \"nist-800-37r2.pdf\",\n    \"pages\": 183,\n    \"sha256\": \"4f75e1136bb905a654f1bcd9eefefb4108f47597276ee5eec0688f6d96f6a01d\",\n    \"url\": \"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf\"\n  },\n",
      "highlight": [
        [
          8,
          13
        ]
      ],
      "goal": "Pin the SP 800-37 manifest entry",
      "mentor": [
        "Create the manifest entry for SP 800-37 with its actual physical page count and byte fingerprint. This ties future question references to a specific edition instead of an interchangeable document."
      ],
      "check": "What page count is pinned for SP 800-37?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Pin the SP 800-39 manifest entry",
      "phase": "Freeze the document corpus",
      "path": "data/corpus.json",
      "snapshot": "[\n  {\n    \"file\": \"nist-800-30r1.pdf\",\n    \"pages\": 95,\n    \"sha256\": \"f214087f0bdb35932a28c16eb93932a33c67a6edfb5e6f1638866bd201c98e04\",\n    \"url\": \"https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-30r1.pdf\"\n  },\n  {\n    \"file\": \"nist-800-37r2.pdf\",\n    \"pages\": 183,\n    \"sha256\": \"4f75e1136bb905a654f1bcd9eefefb4108f47597276ee5eec0688f6d96f6a01d\",\n    \"url\": \"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf\"\n  },\n  {\n    \"file\": \"nist-800-39.pdf\",\n    \"pages\": 88,\n    \"sha256\": \"cf680760d171fc590396c1d98eef184af96efa971ef9880830cd2912ea1a54a8\",\n    \"url\": \"https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-39.pdf\"\n  }\n]\n",
      "highlight": [
        [
          14,
          20
        ]
      ],
      "goal": "Pin the SP 800-39 manifest entry",
      "mentor": [
        "Create the manifest entry for SP 800-39 with its actual physical page count and byte fingerprint. This ties future question references to a specific edition instead of an interchangeable document."
      ],
      "check": "What page count is pinned for SP 800-39?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 31,
      "title": "Inspect the source manifest",
      "phase": "Freeze the document corpus",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the source manifest",
      "mentor": [
        "The manifest now contains all source identities and verified hashes. Inspect the JSON structure before writing questions so every gold reference uses one of these exact filenames."
      ],
      "check": "Which four fields identify each manifest source?",
      "links": [],
      "command": "cat data/corpus.json",
      "output": "Expected: three source objects with file, pages, sha256 and url.",
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Create evals/qa.jsonl",
      "phase": "Author reference questions",
      "path": "evals/qa.jsonl",
      "snapshot": "",
      "highlight": [],
      "goal": "Create evals/qa.jsonl",
      "mentor": [
        "Create the empty evals/qa.jsonl file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create evals/qa.jsonl before its first edit?",
      "links": [],
      "command": "touch evals/qa.jsonl",
      "output": "Expected: empty evals/qa.jsonl created.",
      "focus": null,
      "eventId": "file:evals/qa.jsonl"
    },
    {
      "id": 33,
      "title": "Label the first single-page question",
      "phase": "Author reference questions",
      "path": "evals/qa.jsonl",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Label the first single-page question",
      "mentor": [
        "Start with one directly answerable question about the assessment process. Write its reference answer and the single physical PDF page containing the support as one JSONL object."
      ],
      "check": "How does a single-passage label identify a correct retrieval?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Label preparation, factors and likelihood",
      "phase": "Author reference questions",
      "path": "evals/qa.jsonl",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"What is the goal of the preparation step in SP 800-30?\", \"reference_answer\": \"To establish the context in which the assessment will be performed.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What five common factors are inputs in the SP 800-30 risk model discussion?\", \"reference_answer\": \"Threat, vulnerability, impact, likelihood and predisposing condition.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 17, \"anchor\": \"Typical risk factors include threat\"}]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"How does SP 800-30 combine two likelihood judgments into overall likelihood?\", \"reference_answer\": \"Combine the chance that the event starts or occurs with the chance it causes adverse impact.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 20, \"anchor\": \"combination of likelihood of initiation/occurrence\"}]}\n",
      "highlight": [
        [
          2,
          4
        ]
      ],
      "goal": "Label preparation, factors and likelihood",
      "mentor": [
        "Add questions covering preparation, risk factors and likelihood. Keep their stable IDs unique and ground each answer in the one source page identified by a matching literal anchor."
      ],
      "check": "What separates a reference answer from its gold page?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Label assessment methods and decisions",
      "phase": "Author reference questions",
      "path": "evals/qa.jsonl",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"What is the goal of the preparation step in SP 800-30?\", \"reference_answer\": \"To establish the context in which the assessment will be performed.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What five common factors are inputs in the SP 800-30 risk model discussion?\", \"reference_answer\": \"Threat, vulnerability, impact, likelihood and predisposing condition.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 17, \"anchor\": \"Typical risk factors include threat\"}]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"How does SP 800-30 combine two likelihood judgments into overall likelihood?\", \"reference_answer\": \"Combine the chance that the event starts or occurs with the chance it causes adverse impact.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 20, \"anchor\": \"combination of likelihood of initiation/occurrence\"}]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"Why would an organization aggregate lower-level information security risks?\", \"reference_answer\": \"To combine individual risks into a higher-level view and manage assessment scope across dependent systems and processes.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"What three broad assessment scales does SP 800-30 distinguish?\", \"reference_answer\": \"Quantitative, qualitative, and semi-quantitative approaches.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"qualitatively, or semi-quantitatively\"}]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What is the starting point of an asset/impact-oriented assessment?\", \"reference_answer\": \"Impacts or consequences of concern and important assets.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"starts with the identification of impacts\"}]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What kind of activity does SP 800-30 say supplies executives with information for choosing responses?\", \"reference_answer\": \"Risk assessments conducted across the three organizational tiers.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 11, \"anchor\": \"providing senior leaders/executives\"}]}\n",
      "highlight": [
        [
          5,
          8
        ]
      ],
      "goal": "Label assessment methods and decisions",
      "mentor": [
        "Expand the reference set to assessment approaches and management decisions. These questions exercise different concepts from the same publication, each with its own specific source page and answer."
      ],
      "check": "Why include different risk assessment concepts?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 36,
      "title": "Label privacy and audience questions",
      "phase": "Author reference questions",
      "path": "evals/qa.jsonl",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"What is the goal of the preparation step in SP 800-30?\", \"reference_answer\": \"To establish the context in which the assessment will be performed.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What five common factors are inputs in the SP 800-30 risk model discussion?\", \"reference_answer\": \"Threat, vulnerability, impact, likelihood and predisposing condition.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 17, \"anchor\": \"Typical risk factors include threat\"}]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"How does SP 800-30 combine two likelihood judgments into overall likelihood?\", \"reference_answer\": \"Combine the chance that the event starts or occurs with the chance it causes adverse impact.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 20, \"anchor\": \"combination of likelihood of initiation/occurrence\"}]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"Why would an organization aggregate lower-level information security risks?\", \"reference_answer\": \"To combine individual risks into a higher-level view and manage assessment scope across dependent systems and processes.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"What three broad assessment scales does SP 800-30 distinguish?\", \"reference_answer\": \"Quantitative, qualitative, and semi-quantitative approaches.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"qualitatively, or semi-quantitatively\"}]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What is the starting point of an asset/impact-oriented assessment?\", \"reference_answer\": \"Impacts or consequences of concern and important assets.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"starts with the identification of impacts\"}]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What kind of activity does SP 800-30 say supplies executives with information for choosing responses?\", \"reference_answer\": \"Risk assessments conducted across the three organizational tiers.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 11, \"anchor\": \"providing senior leaders/executives\"}]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What kinds of collaboration does SP 800-37 recommend for security and privacy teams?\", \"reference_answer\": \"Coordinate plans, assessments, and plans of action and milestones to reduce duplicate work.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 17, \"anchor\": \"plans, assessments, and plans of action and milestones\"}]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"Which information properties and individual interest does the RMF introduction emphasize protecting?\", \"reference_answer\": \"Confidentiality, integrity and availability of information, plus individual privacy.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"Which nonfederal sectors are encouraged to use the SP 800-37 guidance where appropriate?\", \"reference_answer\": \"State, local, and tribal governments and private-sector organizations.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 23, \"anchor\": \"State, local, and tribal governments\"}]}\n",
      "highlight": [
        [
          9,
          11
        ]
      ],
      "goal": "Label privacy and audience questions",
      "mentor": [
        "Use the RMF document for questions about coordination, privacy and its audience. These reference answers represent document content, and the file and physical page identify their support."
      ],
      "check": "Why use the RMF publication for its audience and privacy topics?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Label RMF levels, controls and roles",
      "phase": "Author reference questions",
      "path": "evals/qa.jsonl",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"What is the goal of the preparation step in SP 800-30?\", \"reference_answer\": \"To establish the context in which the assessment will be performed.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What five common factors are inputs in the SP 800-30 risk model discussion?\", \"reference_answer\": \"Threat, vulnerability, impact, likelihood and predisposing condition.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 17, \"anchor\": \"Typical risk factors include threat\"}]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"How does SP 800-30 combine two likelihood judgments into overall likelihood?\", \"reference_answer\": \"Combine the chance that the event starts or occurs with the chance it causes adverse impact.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 20, \"anchor\": \"combination of likelihood of initiation/occurrence\"}]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"Why would an organization aggregate lower-level information security risks?\", \"reference_answer\": \"To combine individual risks into a higher-level view and manage assessment scope across dependent systems and processes.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"What three broad assessment scales does SP 800-30 distinguish?\", \"reference_answer\": \"Quantitative, qualitative, and semi-quantitative approaches.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"qualitatively, or semi-quantitatively\"}]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What is the starting point of an asset/impact-oriented assessment?\", \"reference_answer\": \"Impacts or consequences of concern and important assets.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"starts with the identification of impacts\"}]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What kind of activity does SP 800-30 say supplies executives with information for choosing responses?\", \"reference_answer\": \"Risk assessments conducted across the three organizational tiers.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 11, \"anchor\": \"providing senior leaders/executives\"}]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What kinds of collaboration does SP 800-37 recommend for security and privacy teams?\", \"reference_answer\": \"Coordinate plans, assessments, and plans of action and milestones to reduce duplicate work.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 17, \"anchor\": \"plans, assessments, and plans of action and milestones\"}]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"Which information properties and individual interest does the RMF introduction emphasize protecting?\", \"reference_answer\": \"Confidentiality, integrity and availability of information, plus individual privacy.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"Which nonfederal sectors are encouraged to use the SP 800-37 guidance where appropriate?\", \"reference_answer\": \"State, local, and tribal governments and private-sector organizations.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 23, \"anchor\": \"State, local, and tribal governments\"}]}\n{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"How does information flow across the three levels in SP 800-37's organization-wide approach?\", \"reference_answer\": \"Through reporting and communication in both directions.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 25, \"anchor\": \"bi-directional information flows\"}]}\n{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"Which three control designations does SP 800-37 identify?\", \"reference_answer\": \"System-specific, hybrid, and common (inherited).\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 27, \"anchor\": \"system-specific, hybrid, or common\"}]}\n{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What does task P-1 expect organizations to do?\", \"reference_answer\": \"Identify people and assign key roles for performing the RMF.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}\n",
      "highlight": [
        [
          12,
          14
        ]
      ],
      "goal": "Label RMF levels, controls and roles",
      "mentor": [
        "Label questions about reporting flows, control designations and assignment of roles. The file identifiers and one-based physical pages make every supporting location independently available for checking later."
      ],
      "check": "Why record a physical page rather than only a chapter title?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Label organization-wide risk concepts",
      "phase": "Author reference questions",
      "path": "evals/qa.jsonl",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"What is the goal of the preparation step in SP 800-30?\", \"reference_answer\": \"To establish the context in which the assessment will be performed.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What five common factors are inputs in the SP 800-30 risk model discussion?\", \"reference_answer\": \"Threat, vulnerability, impact, likelihood and predisposing condition.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 17, \"anchor\": \"Typical risk factors include threat\"}]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"How does SP 800-30 combine two likelihood judgments into overall likelihood?\", \"reference_answer\": \"Combine the chance that the event starts or occurs with the chance it causes adverse impact.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 20, \"anchor\": \"combination of likelihood of initiation/occurrence\"}]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"Why would an organization aggregate lower-level information security risks?\", \"reference_answer\": \"To combine individual risks into a higher-level view and manage assessment scope across dependent systems and processes.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"What three broad assessment scales does SP 800-30 distinguish?\", \"reference_answer\": \"Quantitative, qualitative, and semi-quantitative approaches.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"qualitatively, or semi-quantitatively\"}]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What is the starting point of an asset/impact-oriented assessment?\", \"reference_answer\": \"Impacts or consequences of concern and important assets.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"starts with the identification of impacts\"}]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What kind of activity does SP 800-30 say supplies executives with information for choosing responses?\", \"reference_answer\": \"Risk assessments conducted across the three organizational tiers.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 11, \"anchor\": \"providing senior leaders/executives\"}]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What kinds of collaboration does SP 800-37 recommend for security and privacy teams?\", \"reference_answer\": \"Coordinate plans, assessments, and plans of action and milestones to reduce duplicate work.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 17, \"anchor\": \"plans, assessments, and plans of action and milestones\"}]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"Which information properties and individual interest does the RMF introduction emphasize protecting?\", \"reference_answer\": \"Confidentiality, integrity and availability of information, plus individual privacy.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"Which nonfederal sectors are encouraged to use the SP 800-37 guidance where appropriate?\", \"reference_answer\": \"State, local, and tribal governments and private-sector organizations.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 23, \"anchor\": \"State, local, and tribal governments\"}]}\n{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"How does information flow across the three levels in SP 800-37's organization-wide approach?\", \"reference_answer\": \"Through reporting and communication in both directions.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 25, \"anchor\": \"bi-directional information flows\"}]}\n{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"Which three control designations does SP 800-37 identify?\", \"reference_answer\": \"System-specific, hybrid, and common (inherited).\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 27, \"anchor\": \"system-specific, hybrid, or common\"}]}\n{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What does task P-1 expect organizations to do?\", \"reference_answer\": \"Identify people and assign key roles for performing the RMF.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}\n{\"id\": \"Q15\", \"kind\": \"single\", \"question\": \"What is SP 800-39's principal purpose?\", \"reference_answer\": \"Guide an integrated organization-wide program to manage information-security risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 12, \"anchor\": \"integrated, organization-wide program\"}]}\n{\"id\": \"Q16\", \"kind\": \"single\", \"question\": \"What four high-level risk management components are identified in SP 800-39?\", \"reference_answer\": \"Frame, assess, respond to, and monitor risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 15, \"anchor\": \"frame risk\"}]}\n{\"id\": \"Q17\", \"kind\": \"single\", \"question\": \"What two quantities describe the result of risk assessment in SP 800-39?\", \"reference_answer\": \"The magnitude of harm and likelihood that harm occurs.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 16, \"anchor\": \"degree of harm and likelihood of harm occurring\"}]}\n",
      "highlight": [
        [
          15,
          17
        ]
      ],
      "goal": "Label organization-wide risk concepts",
      "mentor": [
        "Turn to the organization-wide risk publication for purpose, risk management components and risk assessment outcomes. Each question should use the specific page containing its answer, not merely the document title."
      ],
      "check": "What is an anchor phrase?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Label tiers, processes and architecture",
      "phase": "Author reference questions",
      "path": "evals/qa.jsonl",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"What is the goal of the preparation step in SP 800-30?\", \"reference_answer\": \"To establish the context in which the assessment will be performed.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What five common factors are inputs in the SP 800-30 risk model discussion?\", \"reference_answer\": \"Threat, vulnerability, impact, likelihood and predisposing condition.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 17, \"anchor\": \"Typical risk factors include threat\"}]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"How does SP 800-30 combine two likelihood judgments into overall likelihood?\", \"reference_answer\": \"Combine the chance that the event starts or occurs with the chance it causes adverse impact.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 20, \"anchor\": \"combination of likelihood of initiation/occurrence\"}]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"Why would an organization aggregate lower-level information security risks?\", \"reference_answer\": \"To combine individual risks into a higher-level view and manage assessment scope across dependent systems and processes.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"What three broad assessment scales does SP 800-30 distinguish?\", \"reference_answer\": \"Quantitative, qualitative, and semi-quantitative approaches.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"qualitatively, or semi-quantitatively\"}]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What is the starting point of an asset/impact-oriented assessment?\", \"reference_answer\": \"Impacts or consequences of concern and important assets.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"starts with the identification of impacts\"}]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What kind of activity does SP 800-30 say supplies executives with information for choosing responses?\", \"reference_answer\": \"Risk assessments conducted across the three organizational tiers.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 11, \"anchor\": \"providing senior leaders/executives\"}]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What kinds of collaboration does SP 800-37 recommend for security and privacy teams?\", \"reference_answer\": \"Coordinate plans, assessments, and plans of action and milestones to reduce duplicate work.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 17, \"anchor\": \"plans, assessments, and plans of action and milestones\"}]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"Which information properties and individual interest does the RMF introduction emphasize protecting?\", \"reference_answer\": \"Confidentiality, integrity and availability of information, plus individual privacy.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"Which nonfederal sectors are encouraged to use the SP 800-37 guidance where appropriate?\", \"reference_answer\": \"State, local, and tribal governments and private-sector organizations.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 23, \"anchor\": \"State, local, and tribal governments\"}]}\n{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"How does information flow across the three levels in SP 800-37's organization-wide approach?\", \"reference_answer\": \"Through reporting and communication in both directions.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 25, \"anchor\": \"bi-directional information flows\"}]}\n{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"Which three control designations does SP 800-37 identify?\", \"reference_answer\": \"System-specific, hybrid, and common (inherited).\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 27, \"anchor\": \"system-specific, hybrid, or common\"}]}\n{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What does task P-1 expect organizations to do?\", \"reference_answer\": \"Identify people and assign key roles for performing the RMF.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}\n{\"id\": \"Q15\", \"kind\": \"single\", \"question\": \"What is SP 800-39's principal purpose?\", \"reference_answer\": \"Guide an integrated organization-wide program to manage information-security risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 12, \"anchor\": \"integrated, organization-wide program\"}]}\n{\"id\": \"Q16\", \"kind\": \"single\", \"question\": \"What four high-level risk management components are identified in SP 800-39?\", \"reference_answer\": \"Frame, assess, respond to, and monitor risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 15, \"anchor\": \"frame risk\"}]}\n{\"id\": \"Q17\", \"kind\": \"single\", \"question\": \"What two quantities describe the result of risk assessment in SP 800-39?\", \"reference_answer\": \"The magnitude of harm and likelihood that harm occurs.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 16, \"anchor\": \"degree of harm and likelihood of harm occurring\"}]}\n{\"id\": \"Q18\", \"kind\": \"single\", \"question\": \"What organizational levels make up SP 800-39's three-tier approach?\", \"reference_answer\": \"Organization, mission/business process, and information system.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 18, \"anchor\": \"organization level; (ii) mission/business process level\"}]}\n{\"id\": \"Q19\", \"kind\": \"single\", \"question\": \"How does SP 800-39 describe a risk-aware mission/business process?\", \"reference_answer\": \"One that explicitly accounts for likely risks arising from its implementation.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 26, \"anchor\": \"explicitly takes into account the likely risk\"}]}\n{\"id\": \"Q20\", \"kind\": \"single\", \"question\": \"What architecture approach can help consolidate and standardize technology assets?\", \"reference_answer\": \"Enterprise architecture.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 30, \"anchor\": \"consolidation, standardization, and optimization\"}]}\n",
      "highlight": [
        [
          18,
          20
        ]
      ],
      "goal": "Label tiers, processes and architecture",
      "mentor": [
        "Finish the twentieth single-page label with questions about organizational tiers, business processes and technology architecture. Every single-passage item has exactly one independently located supporting page."
      ],
      "check": "How many single-passage reference rows are required?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Require two supporting pages",
      "phase": "Author reference questions",
      "path": "evals/qa.jsonl",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"What is the goal of the preparation step in SP 800-30?\", \"reference_answer\": \"To establish the context in which the assessment will be performed.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What five common factors are inputs in the SP 800-30 risk model discussion?\", \"reference_answer\": \"Threat, vulnerability, impact, likelihood and predisposing condition.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 17, \"anchor\": \"Typical risk factors include threat\"}]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"How does SP 800-30 combine two likelihood judgments into overall likelihood?\", \"reference_answer\": \"Combine the chance that the event starts or occurs with the chance it causes adverse impact.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 20, \"anchor\": \"combination of likelihood of initiation/occurrence\"}]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"Why would an organization aggregate lower-level information security risks?\", \"reference_answer\": \"To combine individual risks into a higher-level view and manage assessment scope across dependent systems and processes.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"What three broad assessment scales does SP 800-30 distinguish?\", \"reference_answer\": \"Quantitative, qualitative, and semi-quantitative approaches.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"qualitatively, or semi-quantitatively\"}]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What is the starting point of an asset/impact-oriented assessment?\", \"reference_answer\": \"Impacts or consequences of concern and important assets.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"starts with the identification of impacts\"}]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What kind of activity does SP 800-30 say supplies executives with information for choosing responses?\", \"reference_answer\": \"Risk assessments conducted across the three organizational tiers.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 11, \"anchor\": \"providing senior leaders/executives\"}]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What kinds of collaboration does SP 800-37 recommend for security and privacy teams?\", \"reference_answer\": \"Coordinate plans, assessments, and plans of action and milestones to reduce duplicate work.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 17, \"anchor\": \"plans, assessments, and plans of action and milestones\"}]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"Which information properties and individual interest does the RMF introduction emphasize protecting?\", \"reference_answer\": \"Confidentiality, integrity and availability of information, plus individual privacy.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"Which nonfederal sectors are encouraged to use the SP 800-37 guidance where appropriate?\", \"reference_answer\": \"State, local, and tribal governments and private-sector organizations.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 23, \"anchor\": \"State, local, and tribal governments\"}]}\n{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"How does information flow across the three levels in SP 800-37's organization-wide approach?\", \"reference_answer\": \"Through reporting and communication in both directions.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 25, \"anchor\": \"bi-directional information flows\"}]}\n{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"Which three control designations does SP 800-37 identify?\", \"reference_answer\": \"System-specific, hybrid, and common (inherited).\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 27, \"anchor\": \"system-specific, hybrid, or common\"}]}\n{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What does task P-1 expect organizations to do?\", \"reference_answer\": \"Identify people and assign key roles for performing the RMF.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}\n{\"id\": \"Q15\", \"kind\": \"single\", \"question\": \"What is SP 800-39's principal purpose?\", \"reference_answer\": \"Guide an integrated organization-wide program to manage information-security risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 12, \"anchor\": \"integrated, organization-wide program\"}]}\n{\"id\": \"Q16\", \"kind\": \"single\", \"question\": \"What four high-level risk management components are identified in SP 800-39?\", \"reference_answer\": \"Frame, assess, respond to, and monitor risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 15, \"anchor\": \"frame risk\"}]}\n{\"id\": \"Q17\", \"kind\": \"single\", \"question\": \"What two quantities describe the result of risk assessment in SP 800-39?\", \"reference_answer\": \"The magnitude of harm and likelihood that harm occurs.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 16, \"anchor\": \"degree of harm and likelihood of harm occurring\"}]}\n{\"id\": \"Q18\", \"kind\": \"single\", \"question\": \"What organizational levels make up SP 800-39's three-tier approach?\", \"reference_answer\": \"Organization, mission/business process, and information system.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 18, \"anchor\": \"organization level; (ii) mission/business process level\"}]}\n{\"id\": \"Q19\", \"kind\": \"single\", \"question\": \"How does SP 800-39 describe a risk-aware mission/business process?\", \"reference_answer\": \"One that explicitly accounts for likely risks arising from its implementation.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 26, \"anchor\": \"explicitly takes into account the likely risk\"}]}\n{\"id\": \"Q20\", \"kind\": \"single\", \"question\": \"What architecture approach can help consolidate and standardize technology assets?\", \"reference_answer\": \"Enterprise architecture.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 30, \"anchor\": \"consolidation, standardization, and optimization\"}]}\n{\"id\": \"Q21\", \"kind\": \"multi\", \"question\": \"Which step sets the context for an assessment, and what organizational tier sits between the organization and information-system levels?\", \"reference_answer\": \"Preparation sets the context; the intermediate tier is mission/business process.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}, {\"file\": \"nist-800-39.pdf\", \"page\": 18, \"anchor\": \"mission/business process level\"}]}\n{\"id\": \"Q22\", \"kind\": \"multi\", \"question\": \"Which assessment approach uses numeric values, and what document task assigns the people who carry out the RMF?\", \"reference_answer\": \"The quantitative approach uses numbers; RMF Prepare task P-1 assigns key roles.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"based on the use of numbers\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}\n",
      "highlight": [
        [
          21,
          22
        ]
      ],
      "goal": "Require two supporting pages",
      "mentor": [
        "Introduce questions needing two distinct facts from different document pages. Store both references in the gold list so the retrieval benchmark can distinguish complete evidence from partial evidence."
      ],
      "check": "What distinguishes a multi-passage question from a single-passage question?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Finish cross-document gold references",
      "phase": "Author reference questions",
      "path": "evals/qa.jsonl",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"What is the goal of the preparation step in SP 800-30?\", \"reference_answer\": \"To establish the context in which the assessment will be performed.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What five common factors are inputs in the SP 800-30 risk model discussion?\", \"reference_answer\": \"Threat, vulnerability, impact, likelihood and predisposing condition.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 17, \"anchor\": \"Typical risk factors include threat\"}]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"How does SP 800-30 combine two likelihood judgments into overall likelihood?\", \"reference_answer\": \"Combine the chance that the event starts or occurs with the chance it causes adverse impact.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 20, \"anchor\": \"combination of likelihood of initiation/occurrence\"}]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"Why would an organization aggregate lower-level information security risks?\", \"reference_answer\": \"To combine individual risks into a higher-level view and manage assessment scope across dependent systems and processes.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"What three broad assessment scales does SP 800-30 distinguish?\", \"reference_answer\": \"Quantitative, qualitative, and semi-quantitative approaches.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"qualitatively, or semi-quantitatively\"}]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What is the starting point of an asset/impact-oriented assessment?\", \"reference_answer\": \"Impacts or consequences of concern and important assets.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"starts with the identification of impacts\"}]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What kind of activity does SP 800-30 say supplies executives with information for choosing responses?\", \"reference_answer\": \"Risk assessments conducted across the three organizational tiers.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 11, \"anchor\": \"providing senior leaders/executives\"}]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What kinds of collaboration does SP 800-37 recommend for security and privacy teams?\", \"reference_answer\": \"Coordinate plans, assessments, and plans of action and milestones to reduce duplicate work.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 17, \"anchor\": \"plans, assessments, and plans of action and milestones\"}]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"Which information properties and individual interest does the RMF introduction emphasize protecting?\", \"reference_answer\": \"Confidentiality, integrity and availability of information, plus individual privacy.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"Which nonfederal sectors are encouraged to use the SP 800-37 guidance where appropriate?\", \"reference_answer\": \"State, local, and tribal governments and private-sector organizations.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 23, \"anchor\": \"State, local, and tribal governments\"}]}\n{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"How does information flow across the three levels in SP 800-37's organization-wide approach?\", \"reference_answer\": \"Through reporting and communication in both directions.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 25, \"anchor\": \"bi-directional information flows\"}]}\n{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"Which three control designations does SP 800-37 identify?\", \"reference_answer\": \"System-specific, hybrid, and common (inherited).\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 27, \"anchor\": \"system-specific, hybrid, or common\"}]}\n{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What does task P-1 expect organizations to do?\", \"reference_answer\": \"Identify people and assign key roles for performing the RMF.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}\n{\"id\": \"Q15\", \"kind\": \"single\", \"question\": \"What is SP 800-39's principal purpose?\", \"reference_answer\": \"Guide an integrated organization-wide program to manage information-security risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 12, \"anchor\": \"integrated, organization-wide program\"}]}\n{\"id\": \"Q16\", \"kind\": \"single\", \"question\": \"What four high-level risk management components are identified in SP 800-39?\", \"reference_answer\": \"Frame, assess, respond to, and monitor risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 15, \"anchor\": \"frame risk\"}]}\n{\"id\": \"Q17\", \"kind\": \"single\", \"question\": \"What two quantities describe the result of risk assessment in SP 800-39?\", \"reference_answer\": \"The magnitude of harm and likelihood that harm occurs.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 16, \"anchor\": \"degree of harm and likelihood of harm occurring\"}]}\n{\"id\": \"Q18\", \"kind\": \"single\", \"question\": \"What organizational levels make up SP 800-39's three-tier approach?\", \"reference_answer\": \"Organization, mission/business process, and information system.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 18, \"anchor\": \"organization level; (ii) mission/business process level\"}]}\n{\"id\": \"Q19\", \"kind\": \"single\", \"question\": \"How does SP 800-39 describe a risk-aware mission/business process?\", \"reference_answer\": \"One that explicitly accounts for likely risks arising from its implementation.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 26, \"anchor\": \"explicitly takes into account the likely risk\"}]}\n{\"id\": \"Q20\", \"kind\": \"single\", \"question\": \"What architecture approach can help consolidate and standardize technology assets?\", \"reference_answer\": \"Enterprise architecture.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 30, \"anchor\": \"consolidation, standardization, and optimization\"}]}\n{\"id\": \"Q21\", \"kind\": \"multi\", \"question\": \"Which step sets the context for an assessment, and what organizational tier sits between the organization and information-system levels?\", \"reference_answer\": \"Preparation sets the context; the intermediate tier is mission/business process.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}, {\"file\": \"nist-800-39.pdf\", \"page\": 18, \"anchor\": \"mission/business process level\"}]}\n{\"id\": \"Q22\", \"kind\": \"multi\", \"question\": \"Which assessment approach uses numeric values, and what document task assigns the people who carry out the RMF?\", \"reference_answer\": \"The quantitative approach uses numbers; RMF Prepare task P-1 assigns key roles.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"based on the use of numbers\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}\n{\"id\": \"Q23\", \"kind\": \"multi\", \"question\": \"Which common organizational risk management approach connects lower-level risks into a broader view, and how does RMF reporting flow between levels?\", \"reference_answer\": \"Risk aggregation connects risks into a broader view; communication and reporting flow in both directions.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 25, \"anchor\": \"bi-directional information flows\"}]}\n{\"id\": \"Q24\", \"kind\": \"multi\", \"question\": \"In SP 800-39, what does a risk-aware mission process explicitly consider, and which control categories does SP 800-37 provide for systems?\", \"reference_answer\": \"It considers the likely risk of implementing the process; controls can be system-specific, hybrid, or common.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 26, \"anchor\": \"explicitly takes into account the likely risk\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 27, \"anchor\": \"system-specific, hybrid, or common\"}]}\n{\"id\": \"Q25\", \"kind\": \"multi\", \"question\": \"In SP 800-30, what are three analysis orientations, and what information properties does the RMF introduction protect?\", \"reference_answer\": \"Threat-oriented, asset/impact-oriented and vulnerability-oriented; confidentiality, integrity and availability of information, together with individual privacy.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"asset/impact-oriented\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}\n",
      "highlight": [
        [
          23,
          25
        ]
      ],
      "goal": "Finish cross-document gold references",
      "mentor": [
        "Finish the multi-passage set with questions connecting risk aggregation, process design, controls and information properties. Every labeled pair requires both supporting physical pages for the complete reference answer."
      ],
      "check": "Why must multi-passage evidence retain both references?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Label absent organization-specific facts",
      "phase": "Author reference questions",
      "path": "evals/qa.jsonl",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"What is the goal of the preparation step in SP 800-30?\", \"reference_answer\": \"To establish the context in which the assessment will be performed.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What five common factors are inputs in the SP 800-30 risk model discussion?\", \"reference_answer\": \"Threat, vulnerability, impact, likelihood and predisposing condition.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 17, \"anchor\": \"Typical risk factors include threat\"}]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"How does SP 800-30 combine two likelihood judgments into overall likelihood?\", \"reference_answer\": \"Combine the chance that the event starts or occurs with the chance it causes adverse impact.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 20, \"anchor\": \"combination of likelihood of initiation/occurrence\"}]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"Why would an organization aggregate lower-level information security risks?\", \"reference_answer\": \"To combine individual risks into a higher-level view and manage assessment scope across dependent systems and processes.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"What three broad assessment scales does SP 800-30 distinguish?\", \"reference_answer\": \"Quantitative, qualitative, and semi-quantitative approaches.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"qualitatively, or semi-quantitatively\"}]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What is the starting point of an asset/impact-oriented assessment?\", \"reference_answer\": \"Impacts or consequences of concern and important assets.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"starts with the identification of impacts\"}]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What kind of activity does SP 800-30 say supplies executives with information for choosing responses?\", \"reference_answer\": \"Risk assessments conducted across the three organizational tiers.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 11, \"anchor\": \"providing senior leaders/executives\"}]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What kinds of collaboration does SP 800-37 recommend for security and privacy teams?\", \"reference_answer\": \"Coordinate plans, assessments, and plans of action and milestones to reduce duplicate work.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 17, \"anchor\": \"plans, assessments, and plans of action and milestones\"}]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"Which information properties and individual interest does the RMF introduction emphasize protecting?\", \"reference_answer\": \"Confidentiality, integrity and availability of information, plus individual privacy.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"Which nonfederal sectors are encouraged to use the SP 800-37 guidance where appropriate?\", \"reference_answer\": \"State, local, and tribal governments and private-sector organizations.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 23, \"anchor\": \"State, local, and tribal governments\"}]}\n{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"How does information flow across the three levels in SP 800-37's organization-wide approach?\", \"reference_answer\": \"Through reporting and communication in both directions.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 25, \"anchor\": \"bi-directional information flows\"}]}\n{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"Which three control designations does SP 800-37 identify?\", \"reference_answer\": \"System-specific, hybrid, and common (inherited).\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 27, \"anchor\": \"system-specific, hybrid, or common\"}]}\n{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What does task P-1 expect organizations to do?\", \"reference_answer\": \"Identify people and assign key roles for performing the RMF.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}\n{\"id\": \"Q15\", \"kind\": \"single\", \"question\": \"What is SP 800-39's principal purpose?\", \"reference_answer\": \"Guide an integrated organization-wide program to manage information-security risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 12, \"anchor\": \"integrated, organization-wide program\"}]}\n{\"id\": \"Q16\", \"kind\": \"single\", \"question\": \"What four high-level risk management components are identified in SP 800-39?\", \"reference_answer\": \"Frame, assess, respond to, and monitor risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 15, \"anchor\": \"frame risk\"}]}\n{\"id\": \"Q17\", \"kind\": \"single\", \"question\": \"What two quantities describe the result of risk assessment in SP 800-39?\", \"reference_answer\": \"The magnitude of harm and likelihood that harm occurs.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 16, \"anchor\": \"degree of harm and likelihood of harm occurring\"}]}\n{\"id\": \"Q18\", \"kind\": \"single\", \"question\": \"What organizational levels make up SP 800-39's three-tier approach?\", \"reference_answer\": \"Organization, mission/business process, and information system.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 18, \"anchor\": \"organization level; (ii) mission/business process level\"}]}\n{\"id\": \"Q19\", \"kind\": \"single\", \"question\": \"How does SP 800-39 describe a risk-aware mission/business process?\", \"reference_answer\": \"One that explicitly accounts for likely risks arising from its implementation.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 26, \"anchor\": \"explicitly takes into account the likely risk\"}]}\n{\"id\": \"Q20\", \"kind\": \"single\", \"question\": \"What architecture approach can help consolidate and standardize technology assets?\", \"reference_answer\": \"Enterprise architecture.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 30, \"anchor\": \"consolidation, standardization, and optimization\"}]}\n{\"id\": \"Q21\", \"kind\": \"multi\", \"question\": \"Which step sets the context for an assessment, and what organizational tier sits between the organization and information-system levels?\", \"reference_answer\": \"Preparation sets the context; the intermediate tier is mission/business process.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}, {\"file\": \"nist-800-39.pdf\", \"page\": 18, \"anchor\": \"mission/business process level\"}]}\n{\"id\": \"Q22\", \"kind\": \"multi\", \"question\": \"Which assessment approach uses numeric values, and what document task assigns the people who carry out the RMF?\", \"reference_answer\": \"The quantitative approach uses numbers; RMF Prepare task P-1 assigns key roles.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"based on the use of numbers\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}\n{\"id\": \"Q23\", \"kind\": \"multi\", \"question\": \"Which common organizational risk management approach connects lower-level risks into a broader view, and how does RMF reporting flow between levels?\", \"reference_answer\": \"Risk aggregation connects risks into a broader view; communication and reporting flow in both directions.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 25, \"anchor\": \"bi-directional information flows\"}]}\n{\"id\": \"Q24\", \"kind\": \"multi\", \"question\": \"In SP 800-39, what does a risk-aware mission process explicitly consider, and which control categories does SP 800-37 provide for systems?\", \"reference_answer\": \"It considers the likely risk of implementing the process; controls can be system-specific, hybrid, or common.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 26, \"anchor\": \"explicitly takes into account the likely risk\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 27, \"anchor\": \"system-specific, hybrid, or common\"}]}\n{\"id\": \"Q25\", \"kind\": \"multi\", \"question\": \"In SP 800-30, what are three analysis orientations, and what information properties does the RMF introduction protect?\", \"reference_answer\": \"Threat-oriented, asset/impact-oriented and vulnerability-oriented; confidentiality, integrity and availability of information, together with individual privacy.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"asset/impact-oriented\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}\n{\"id\": \"Q26\", \"kind\": \"unanswerable\", \"question\": \"What dollar amount did the fictional Oak Valley Agency assign to its 2026 risk-management budget?\", \"reference_answer\": null, \"gold\": []}\n{\"id\": \"Q27\", \"kind\": \"unanswerable\", \"question\": \"Which employee signed the fictional North Maple Laboratory's latest system authorization decision?\", \"reference_answer\": null, \"gold\": []}\n{\"id\": \"Q28\", \"kind\": \"unanswerable\", \"question\": \"What is the measured probability of a service outage next month for the fictional Cedar Orbit application?\", \"reference_answer\": null, \"gold\": []}\n",
      "highlight": [
        [
          26,
          28
        ]
      ],
      "goal": "Label absent organization-specific facts",
      "mentor": [
        "The next questions request organization-specific information that these public publications cannot supply. Use fictional entities and explicitly set the reference answer to null instead of guessing an answer."
      ],
      "check": "Why is reference_answer null for an unanswerable question?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Finish the unanswerable labels",
      "phase": "Author reference questions",
      "path": "evals/qa.jsonl",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"What is the goal of the preparation step in SP 800-30?\", \"reference_answer\": \"To establish the context in which the assessment will be performed.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What five common factors are inputs in the SP 800-30 risk model discussion?\", \"reference_answer\": \"Threat, vulnerability, impact, likelihood and predisposing condition.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 17, \"anchor\": \"Typical risk factors include threat\"}]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"How does SP 800-30 combine two likelihood judgments into overall likelihood?\", \"reference_answer\": \"Combine the chance that the event starts or occurs with the chance it causes adverse impact.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 20, \"anchor\": \"combination of likelihood of initiation/occurrence\"}]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"Why would an organization aggregate lower-level information security risks?\", \"reference_answer\": \"To combine individual risks into a higher-level view and manage assessment scope across dependent systems and processes.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"What three broad assessment scales does SP 800-30 distinguish?\", \"reference_answer\": \"Quantitative, qualitative, and semi-quantitative approaches.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"qualitatively, or semi-quantitatively\"}]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What is the starting point of an asset/impact-oriented assessment?\", \"reference_answer\": \"Impacts or consequences of concern and important assets.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"starts with the identification of impacts\"}]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What kind of activity does SP 800-30 say supplies executives with information for choosing responses?\", \"reference_answer\": \"Risk assessments conducted across the three organizational tiers.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 11, \"anchor\": \"providing senior leaders/executives\"}]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What kinds of collaboration does SP 800-37 recommend for security and privacy teams?\", \"reference_answer\": \"Coordinate plans, assessments, and plans of action and milestones to reduce duplicate work.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 17, \"anchor\": \"plans, assessments, and plans of action and milestones\"}]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"Which information properties and individual interest does the RMF introduction emphasize protecting?\", \"reference_answer\": \"Confidentiality, integrity and availability of information, plus individual privacy.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"Which nonfederal sectors are encouraged to use the SP 800-37 guidance where appropriate?\", \"reference_answer\": \"State, local, and tribal governments and private-sector organizations.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 23, \"anchor\": \"State, local, and tribal governments\"}]}\n{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"How does information flow across the three levels in SP 800-37's organization-wide approach?\", \"reference_answer\": \"Through reporting and communication in both directions.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 25, \"anchor\": \"bi-directional information flows\"}]}\n{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"Which three control designations does SP 800-37 identify?\", \"reference_answer\": \"System-specific, hybrid, and common (inherited).\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 27, \"anchor\": \"system-specific, hybrid, or common\"}]}\n{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What does task P-1 expect organizations to do?\", \"reference_answer\": \"Identify people and assign key roles for performing the RMF.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}\n{\"id\": \"Q15\", \"kind\": \"single\", \"question\": \"What is SP 800-39's principal purpose?\", \"reference_answer\": \"Guide an integrated organization-wide program to manage information-security risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 12, \"anchor\": \"integrated, organization-wide program\"}]}\n{\"id\": \"Q16\", \"kind\": \"single\", \"question\": \"What four high-level risk management components are identified in SP 800-39?\", \"reference_answer\": \"Frame, assess, respond to, and monitor risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 15, \"anchor\": \"frame risk\"}]}\n{\"id\": \"Q17\", \"kind\": \"single\", \"question\": \"What two quantities describe the result of risk assessment in SP 800-39?\", \"reference_answer\": \"The magnitude of harm and likelihood that harm occurs.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 16, \"anchor\": \"degree of harm and likelihood of harm occurring\"}]}\n{\"id\": \"Q18\", \"kind\": \"single\", \"question\": \"What organizational levels make up SP 800-39's three-tier approach?\", \"reference_answer\": \"Organization, mission/business process, and information system.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 18, \"anchor\": \"organization level; (ii) mission/business process level\"}]}\n{\"id\": \"Q19\", \"kind\": \"single\", \"question\": \"How does SP 800-39 describe a risk-aware mission/business process?\", \"reference_answer\": \"One that explicitly accounts for likely risks arising from its implementation.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 26, \"anchor\": \"explicitly takes into account the likely risk\"}]}\n{\"id\": \"Q20\", \"kind\": \"single\", \"question\": \"What architecture approach can help consolidate and standardize technology assets?\", \"reference_answer\": \"Enterprise architecture.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 30, \"anchor\": \"consolidation, standardization, and optimization\"}]}\n{\"id\": \"Q21\", \"kind\": \"multi\", \"question\": \"Which step sets the context for an assessment, and what organizational tier sits between the organization and information-system levels?\", \"reference_answer\": \"Preparation sets the context; the intermediate tier is mission/business process.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}, {\"file\": \"nist-800-39.pdf\", \"page\": 18, \"anchor\": \"mission/business process level\"}]}\n{\"id\": \"Q22\", \"kind\": \"multi\", \"question\": \"Which assessment approach uses numeric values, and what document task assigns the people who carry out the RMF?\", \"reference_answer\": \"The quantitative approach uses numbers; RMF Prepare task P-1 assigns key roles.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"based on the use of numbers\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}\n{\"id\": \"Q23\", \"kind\": \"multi\", \"question\": \"Which common organizational risk management approach connects lower-level risks into a broader view, and how does RMF reporting flow between levels?\", \"reference_answer\": \"Risk aggregation connects risks into a broader view; communication and reporting flow in both directions.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 25, \"anchor\": \"bi-directional information flows\"}]}\n{\"id\": \"Q24\", \"kind\": \"multi\", \"question\": \"In SP 800-39, what does a risk-aware mission process explicitly consider, and which control categories does SP 800-37 provide for systems?\", \"reference_answer\": \"It considers the likely risk of implementing the process; controls can be system-specific, hybrid, or common.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 26, \"anchor\": \"explicitly takes into account the likely risk\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 27, \"anchor\": \"system-specific, hybrid, or common\"}]}\n{\"id\": \"Q25\", \"kind\": \"multi\", \"question\": \"In SP 800-30, what are three analysis orientations, and what information properties does the RMF introduction protect?\", \"reference_answer\": \"Threat-oriented, asset/impact-oriented and vulnerability-oriented; confidentiality, integrity and availability of information, together with individual privacy.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"asset/impact-oriented\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}\n{\"id\": \"Q26\", \"kind\": \"unanswerable\", \"question\": \"What dollar amount did the fictional Oak Valley Agency assign to its 2026 risk-management budget?\", \"reference_answer\": null, \"gold\": []}\n{\"id\": \"Q27\", \"kind\": \"unanswerable\", \"question\": \"Which employee signed the fictional North Maple Laboratory's latest system authorization decision?\", \"reference_answer\": null, \"gold\": []}\n{\"id\": \"Q28\", \"kind\": \"unanswerable\", \"question\": \"What is the measured probability of a service outage next month for the fictional Cedar Orbit application?\", \"reference_answer\": null, \"gold\": []}\n{\"id\": \"Q29\", \"kind\": \"unanswerable\", \"question\": \"How many privacy controls did the fictional Pine Harbor Office implement last quarter?\", \"reference_answer\": null, \"gold\": []}\n{\"id\": \"Q30\", \"kind\": \"unanswerable\", \"question\": \"What exact risk tolerance threshold did the fictional River Lantern organization approve yesterday?\", \"reference_answer\": null, \"gold\": []}\n",
      "highlight": [
        [
          29,
          30
        ]
      ],
      "goal": "Finish the unanswerable labels",
      "mentor": [
        "Complete the final two unanswerable questions about actual control implementation and an organization-specific risk threshold. Keep the gold lists empty, preserving intentional refusal cases for later evaluation."
      ],
      "check": "What gold evidence belongs to an unanswerable row?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Count the frozen reference records",
      "phase": "Author reference questions",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Count the frozen reference records",
      "mentor": [
        "All reference questions have been authored before indexing or tuning. Count the JSON Lines records as a quick check; the validator will enforce the three category counts later."
      ],
      "check": "Why freeze the reference questions before tuning retrieval?",
      "links": [],
      "command": "wc -l evals/qa.jsonl",
      "output": "30 evals/qa.jsonl",
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Create fixtures/corpus.json",
      "phase": "Author reference questions",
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
      "id": 46,
      "title": "Pin a tiny synthetic PDF fixture",
      "phase": "Author reference questions",
      "path": "fixtures/corpus.json",
      "snapshot": "[\n  {\n    \"file\": \"tiny.pdf\",\n    \"pages\": 2,\n    \"sha256\": \"ab9f84dc962ffce48f4e1a25e30f2e5fddac1cd99aea7d2163673c7e108fb6a1\",\n    \"url\": null\n  }\n]\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Pin a tiny synthetic PDF fixture",
      "mentor": [
        "Before testing the large corpus, use a supplied two-page PDF containing simple fictional notebook facts. Its manifest uses the same file, count and hash contract without a source URL."
      ],
      "check": "Does the synthetic fixture count toward the 300-page requirement?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Obtain the supplied synthetic PDF",
      "phase": "Author reference questions",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Obtain the supplied synthetic PDF",
      "mentor": [
        "The small binary PDF is supplied alongside the source rather than manually composing PDF binary syntax in the editor. Copy it from the repository using this download command."
      ],
      "check": "Why keep fixture text intentionally simple?",
      "links": [],
      "command": "curl -fL https://raw.githubusercontent.com/sabareeshrao/Mini-Projects/main/ai-d02-m01-document-corpus/project/fixtures/tiny.pdf -o fixtures/tiny.pdf",
      "output": "Expected: tiny.pdf saved in fixtures.",
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Create fixtures/qa.jsonl",
      "phase": "Author reference questions",
      "path": "fixtures/qa.jsonl",
      "snapshot": "",
      "highlight": [],
      "goal": "Create fixtures/qa.jsonl",
      "mentor": [
        "Create the empty fixtures/qa.jsonl file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create fixtures/qa.jsonl before its first edit?",
      "links": [],
      "command": "touch fixtures/qa.jsonl",
      "output": "Expected: empty fixtures/qa.jsonl created.",
      "focus": null,
      "eventId": "file:fixtures/qa.jsonl"
    },
    {
      "id": 49,
      "title": "Author all three fixture label types",
      "phase": "Author reference questions",
      "path": "fixtures/qa.jsonl",
      "snapshot": "{\"id\": \"F01\", \"kind\": \"single\", \"question\": \"How many pages does the blue notebook have?\", \"reference_answer\": \"12 pages.\", \"gold\": [{\"file\": \"tiny.pdf\", \"page\": 1, \"anchor\": \"has 12 pages\"}]}\n{\"id\": \"F02\", \"kind\": \"multi\", \"question\": \"How many pages does the blue notebook have, and what does the green notebook cost?\", \"reference_answer\": \"12 pages and five dollars.\", \"gold\": [{\"file\": \"tiny.pdf\", \"page\": 1, \"anchor\": \"has 12 pages\"}, {\"file\": \"tiny.pdf\", \"page\": 2, \"anchor\": \"costs five dollars\"}]}\n{\"id\": \"F03\", \"kind\": \"unanswerable\", \"question\": \"What is the red notebook made of?\", \"reference_answer\": null, \"gold\": []}\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Author all three fixture label types",
      "mentor": [
        "The tiny PDF is ready. Add a single-page question, a two-page question and an intentionally absent fact, letting us test the entire contract locally with minimal data."
      ],
      "check": "Why exercise all three categories in a tiny fixture?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 50,
      "title": "Create src/corpus_benchmark/validate.py",
      "phase": "Validate corpus and evidence",
      "path": "src/corpus_benchmark/validate.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/corpus_benchmark/validate.py",
      "mentor": [
        "Create the empty src/corpus_benchmark/validate.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/corpus_benchmark/validate.py before its first edit?",
      "links": [],
      "command": "touch src/corpus_benchmark/validate.py",
      "output": "Expected: empty src/corpus_benchmark/validate.py created.",
      "focus": null,
      "eventId": "file:src/corpus_benchmark/validate.py"
    },
    {
      "id": 51,
      "title": "Import the local validation tools",
      "phase": "Validate corpus and evidence",
      "path": "src/corpus_benchmark/validate.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n",
      "highlight": [
        [
          1,
          6
        ]
      ],
      "goal": "Import the local validation tools",
      "mentor": [
        "Now that the data exists, build a validator using standard-library JSON, hashing, paths and counters. The pinned PDF reader exposes the actual page count and page text."
      ],
      "check": "Which library verifies text on actual PDF pages?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 52,
      "title": "Define expected counts and normalized text",
      "phase": "Validate corpus and evidence",
      "path": "src/corpus_benchmark/validate.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n",
      "highlight": [
        [
          8,
          13
        ]
      ],
      "goal": "Define expected counts and normalized text",
      "mentor": [
        "Record the exact benchmark distribution separately from the synthetic fixture distribution. A small normalization helper makes evidence matching insensitive to letter case and incidental whitespace in extraction."
      ],
      "check": "Why normalize whitespace for anchor matching?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "Load and bound document records",
      "phase": "Validate corpus and evidence",
      "path": "src/corpus_benchmark/validate.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n",
      "highlight": [
        [
          16,
          22
        ]
      ],
      "goal": "Load and bound document records",
      "mentor": [
        "The manifest controls which PDFs are eligible evidence. Parse its JSON first, require an appropriate document count for the selected mode, and prepare a map and page accumulator."
      ],
      "check": "How many PDFs may the full corpus validator accept?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 54,
      "title": "Validate each document identity",
      "phase": "Validate corpus and evidence",
      "path": "src/corpus_benchmark/validate.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n    for doc in docs:\n        if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:\n            raise ValueError(\"Invalid document manifest record.\")\n        name = doc[\"file\"]\n        if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:\n            raise ValueError(\"Invalid or duplicate PDF filename.\")\n",
      "highlight": [
        [
          23,
          28
        ]
      ],
      "goal": "Validate each document identity",
      "mentor": [
        "Process each manifest record only if it has the expected shape. Accept a simple unique PDF filename, not a relative traversal path or duplicate that would overwrite another reader."
      ],
      "check": "Why reject duplicate or nested filenames?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:54"
    },
    {
      "id": 55,
      "title": "Check expected metadata and fingerprint",
      "phase": "Validate corpus and evidence",
      "path": "src/corpus_benchmark/validate.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n    for doc in docs:\n        if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:\n            raise ValueError(\"Invalid document manifest record.\")\n        name = doc[\"file\"]\n        if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:\n            raise ValueError(\"Invalid or duplicate PDF filename.\")\n        if type(doc[\"pages\"]) is not int or doc[\"pages\"] < 1:\n            raise ValueError(f\"Invalid expected page count: {name}\")\n        if not fixture and (not isinstance(doc[\"url\"], str) or not doc[\"url\"].startswith(\"https://\")):\n            raise ValueError(f\"Missing HTTPS source URL: {name}\")\n        path = folder / name\n        if hashlib.sha256(path.read_bytes()).hexdigest() != doc[\"sha256\"]:\n            raise ValueError(f\"PDF checksum mismatch: {name}\")\n",
      "highlight": [
        [
          29,
          35
        ]
      ],
      "goal": "Check expected metadata and fingerprint",
      "mentor": [
        "A stable filename is not enough to establish document identity. Verify the expected page count type and HTTPS source credit, then compare the downloaded bytes against their pinned digest."
      ],
      "check": "What happens if a source PDF changes at its URL?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Verify real PDF counts before accepting readers",
      "phase": "Validate corpus and evidence",
      "path": "src/corpus_benchmark/validate.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n    for doc in docs:\n        if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:\n            raise ValueError(\"Invalid document manifest record.\")\n        name = doc[\"file\"]\n        if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:\n            raise ValueError(\"Invalid or duplicate PDF filename.\")\n        if type(doc[\"pages\"]) is not int or doc[\"pages\"] < 1:\n            raise ValueError(f\"Invalid expected page count: {name}\")\n        if not fixture and (not isinstance(doc[\"url\"], str) or not doc[\"url\"].startswith(\"https://\")):\n            raise ValueError(f\"Missing HTTPS source URL: {name}\")\n        path = folder / name\n        if hashlib.sha256(path.read_bytes()).hexdigest() != doc[\"sha256\"]:\n            raise ValueError(f\"PDF checksum mismatch: {name}\")\n        reader = PdfReader(path)\n        if len(reader.pages) != doc[\"pages\"]:\n            raise ValueError(f\"PDF page count mismatch: {name}\")\n        readers[name] = reader\n        pages += len(reader.pages)\n    if not fixture and pages < 300:\n        raise ValueError(\"Full corpus must contain at least 300 PDF pages.\")\n    return readers\n",
      "highlight": [
        [
          36,
          43
        ]
      ],
      "goal": "Verify real PDF counts before accepting readers",
      "mentor": [
        "The byte identity is confirmed. Open the PDF, compare its physical page count with the manifest, and enforce the full minimum corpus size before returning the reader map."
      ],
      "check": "What is the full corpus page-count threshold?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Require the correct evidence cardinality",
      "phase": "Validate corpus and evidence",
      "path": "src/corpus_benchmark/validate.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n    for doc in docs:\n        if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:\n            raise ValueError(\"Invalid document manifest record.\")\n        name = doc[\"file\"]\n        if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:\n            raise ValueError(\"Invalid or duplicate PDF filename.\")\n        if type(doc[\"pages\"]) is not int or doc[\"pages\"] < 1:\n            raise ValueError(f\"Invalid expected page count: {name}\")\n        if not fixture and (not isinstance(doc[\"url\"], str) or not doc[\"url\"].startswith(\"https://\")):\n            raise ValueError(f\"Missing HTTPS source URL: {name}\")\n        path = folder / name\n        if hashlib.sha256(path.read_bytes()).hexdigest() != doc[\"sha256\"]:\n            raise ValueError(f\"PDF checksum mismatch: {name}\")\n        reader = PdfReader(path)\n        if len(reader.pages) != doc[\"pages\"]:\n            raise ValueError(f\"PDF page count mismatch: {name}\")\n        readers[name] = reader\n        pages += len(reader.pages)\n    if not fixture and pages < 300:\n        raise ValueError(\"Full corpus must contain at least 300 PDF pages.\")\n    return readers\n\n\ndef check_evidence(gold: list, readers: dict, kind: str) -> None:\n    if not isinstance(gold, list):\n        raise ValueError(\"Gold evidence must be a list.\")\n    minimum = 2 if kind == \"multi\" else 1\n    if (kind == \"single\" and len(gold) != 1) or len(gold) < minimum:\n        raise ValueError(\"Wrong number of supporting pages.\")\n    seen = set()\n",
      "highlight": [
        [
          46,
          52
        ]
      ],
      "goal": "Require the correct evidence cardinality",
      "mentor": [
        "The source readers are now trusted for identity and counts. Begin evidence validation by checking that gold references are a list and meet the selected question category requirements."
      ],
      "check": "How many distinct gold pages are required for the multi category?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 58,
      "title": "Validate evidence file and page bounds",
      "phase": "Validate corpus and evidence",
      "path": "src/corpus_benchmark/validate.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n    for doc in docs:\n        if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:\n            raise ValueError(\"Invalid document manifest record.\")\n        name = doc[\"file\"]\n        if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:\n            raise ValueError(\"Invalid or duplicate PDF filename.\")\n        if type(doc[\"pages\"]) is not int or doc[\"pages\"] < 1:\n            raise ValueError(f\"Invalid expected page count: {name}\")\n        if not fixture and (not isinstance(doc[\"url\"], str) or not doc[\"url\"].startswith(\"https://\")):\n            raise ValueError(f\"Missing HTTPS source URL: {name}\")\n        path = folder / name\n        if hashlib.sha256(path.read_bytes()).hexdigest() != doc[\"sha256\"]:\n            raise ValueError(f\"PDF checksum mismatch: {name}\")\n        reader = PdfReader(path)\n        if len(reader.pages) != doc[\"pages\"]:\n            raise ValueError(f\"PDF page count mismatch: {name}\")\n        readers[name] = reader\n        pages += len(reader.pages)\n    if not fixture and pages < 300:\n        raise ValueError(\"Full corpus must contain at least 300 PDF pages.\")\n    return readers\n\n\ndef check_evidence(gold: list, readers: dict, kind: str) -> None:\n    if not isinstance(gold, list):\n        raise ValueError(\"Gold evidence must be a list.\")\n    minimum = 2 if kind == \"multi\" else 1\n    if (kind == \"single\" and len(gold) != 1) or len(gold) < minimum:\n        raise ValueError(\"Wrong number of supporting pages.\")\n    seen = set()\n    for item in gold:\n        if not isinstance(item, dict) or set(item) != {\"file\", \"page\", \"anchor\"}:\n            raise ValueError(\"Invalid evidence record.\")\n        name, page, anchor = item[\"file\"], item[\"page\"], item[\"anchor\"]\n        if not isinstance(name, str) or name not in readers:\n            raise ValueError(\"Unknown evidence file.\")\n        if type(page) is not int or not 1 <= page <= len(readers[name].pages):\n            raise ValueError(\"Evidence page out of bounds.\")\n",
      "highlight": [
        [
          53,
          60
        ]
      ],
      "goal": "Validate evidence file and page bounds",
      "mentor": [
        "A gold record must reference an actual verified source. Check its fields, look up the filename in the reader map, and reject pages outside the one-based physical PDF range."
      ],
      "check": "Why reject True as a page number?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Check distinct pages and actual anchor text",
      "phase": "Validate corpus and evidence",
      "path": "src/corpus_benchmark/validate.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n    for doc in docs:\n        if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:\n            raise ValueError(\"Invalid document manifest record.\")\n        name = doc[\"file\"]\n        if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:\n            raise ValueError(\"Invalid or duplicate PDF filename.\")\n        if type(doc[\"pages\"]) is not int or doc[\"pages\"] < 1:\n            raise ValueError(f\"Invalid expected page count: {name}\")\n        if not fixture and (not isinstance(doc[\"url\"], str) or not doc[\"url\"].startswith(\"https://\")):\n            raise ValueError(f\"Missing HTTPS source URL: {name}\")\n        path = folder / name\n        if hashlib.sha256(path.read_bytes()).hexdigest() != doc[\"sha256\"]:\n            raise ValueError(f\"PDF checksum mismatch: {name}\")\n        reader = PdfReader(path)\n        if len(reader.pages) != doc[\"pages\"]:\n            raise ValueError(f\"PDF page count mismatch: {name}\")\n        readers[name] = reader\n        pages += len(reader.pages)\n    if not fixture and pages < 300:\n        raise ValueError(\"Full corpus must contain at least 300 PDF pages.\")\n    return readers\n\n\ndef check_evidence(gold: list, readers: dict, kind: str) -> None:\n    if not isinstance(gold, list):\n        raise ValueError(\"Gold evidence must be a list.\")\n    minimum = 2 if kind == \"multi\" else 1\n    if (kind == \"single\" and len(gold) != 1) or len(gold) < minimum:\n        raise ValueError(\"Wrong number of supporting pages.\")\n    seen = set()\n    for item in gold:\n        if not isinstance(item, dict) or set(item) != {\"file\", \"page\", \"anchor\"}:\n            raise ValueError(\"Invalid evidence record.\")\n        name, page, anchor = item[\"file\"], item[\"page\"], item[\"anchor\"]\n        if not isinstance(name, str) or name not in readers:\n            raise ValueError(\"Unknown evidence file.\")\n        if type(page) is not int or not 1 <= page <= len(readers[name].pages):\n            raise ValueError(\"Evidence page out of bounds.\")\n        if (name, page) in seen:\n            raise ValueError(\"Duplicate evidence page.\")\n        seen.add((name, page))\n        if not isinstance(anchor, str) or not anchor.strip():\n            raise ValueError(\"Evidence anchor must be nonempty.\")\n        text = readers[name].pages[page - 1].extract_text() or \"\"\n        if normalize(anchor) not in normalize(text):\n            raise ValueError(f\"Anchor not found: {name} page {page}.\")\n",
      "highlight": [
        [
          61,
          68
        ]
      ],
      "goal": "Check distinct pages and actual anchor text",
      "mentor": [
        "The file and page reference are valid. Prevent duplicate evidence pages, then extract text from the real physical page and check the normalized literal anchor against that content."
      ],
      "check": "Why subtract one from a gold page number?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Parse each JSON Lines question",
      "phase": "Validate corpus and evidence",
      "path": "src/corpus_benchmark/validate.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n    for doc in docs:\n        if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:\n            raise ValueError(\"Invalid document manifest record.\")\n        name = doc[\"file\"]\n        if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:\n            raise ValueError(\"Invalid or duplicate PDF filename.\")\n        if type(doc[\"pages\"]) is not int or doc[\"pages\"] < 1:\n            raise ValueError(f\"Invalid expected page count: {name}\")\n        if not fixture and (not isinstance(doc[\"url\"], str) or not doc[\"url\"].startswith(\"https://\")):\n            raise ValueError(f\"Missing HTTPS source URL: {name}\")\n        path = folder / name\n        if hashlib.sha256(path.read_bytes()).hexdigest() != doc[\"sha256\"]:\n            raise ValueError(f\"PDF checksum mismatch: {name}\")\n        reader = PdfReader(path)\n        if len(reader.pages) != doc[\"pages\"]:\n            raise ValueError(f\"PDF page count mismatch: {name}\")\n        readers[name] = reader\n        pages += len(reader.pages)\n    if not fixture and pages < 300:\n        raise ValueError(\"Full corpus must contain at least 300 PDF pages.\")\n    return readers\n\n\ndef check_evidence(gold: list, readers: dict, kind: str) -> None:\n    if not isinstance(gold, list):\n        raise ValueError(\"Gold evidence must be a list.\")\n    minimum = 2 if kind == \"multi\" else 1\n    if (kind == \"single\" and len(gold) != 1) or len(gold) < minimum:\n        raise ValueError(\"Wrong number of supporting pages.\")\n    seen = set()\n    for item in gold:\n        if not isinstance(item, dict) or set(item) != {\"file\", \"page\", \"anchor\"}:\n            raise ValueError(\"Invalid evidence record.\")\n        name, page, anchor = item[\"file\"], item[\"page\"], item[\"anchor\"]\n        if not isinstance(name, str) or name not in readers:\n            raise ValueError(\"Unknown evidence file.\")\n        if type(page) is not int or not 1 <= page <= len(readers[name].pages):\n            raise ValueError(\"Evidence page out of bounds.\")\n        if (name, page) in seen:\n            raise ValueError(\"Duplicate evidence page.\")\n        seen.add((name, page))\n        if not isinstance(anchor, str) or not anchor.strip():\n            raise ValueError(\"Evidence anchor must be nonempty.\")\n        text = readers[name].pages[page - 1].extract_text() or \"\"\n        if normalize(anchor) not in normalize(text):\n            raise ValueError(f\"Anchor not found: {name} page {page}.\")\n\n\ndef validate_dataset(path: Path, readers: dict, fixture: bool) -> Counter:\n    counts = Counter()\n    ids, questions = set(), set()\n    for number, line in enumerate(path.read_text(encoding=\"utf-8\").splitlines(), 1):\n        try:\n            row = json.loads(line)\n            if not isinstance(row, dict) or set(row) != {\"id\", \"kind\", \"question\", \"reference_answer\", \"gold\"}:\n                raise ValueError(\"Invalid Q&A schema.\")\n",
      "highlight": [
        [
          71,
          78
        ]
      ],
      "goal": "Parse each JSON Lines question",
      "mentor": [
        "We can now validate individual evidence pages. Build the dataset-level loop to parse each JSON Lines record separately, preserving its row number for useful feedback when validation fails."
      ],
      "check": "How does JSONL differ from one JSON array?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Enforce stable unique question identities",
      "phase": "Validate corpus and evidence",
      "path": "src/corpus_benchmark/validate.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n    for doc in docs:\n        if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:\n            raise ValueError(\"Invalid document manifest record.\")\n        name = doc[\"file\"]\n        if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:\n            raise ValueError(\"Invalid or duplicate PDF filename.\")\n        if type(doc[\"pages\"]) is not int or doc[\"pages\"] < 1:\n            raise ValueError(f\"Invalid expected page count: {name}\")\n        if not fixture and (not isinstance(doc[\"url\"], str) or not doc[\"url\"].startswith(\"https://\")):\n            raise ValueError(f\"Missing HTTPS source URL: {name}\")\n        path = folder / name\n        if hashlib.sha256(path.read_bytes()).hexdigest() != doc[\"sha256\"]:\n            raise ValueError(f\"PDF checksum mismatch: {name}\")\n        reader = PdfReader(path)\n        if len(reader.pages) != doc[\"pages\"]:\n            raise ValueError(f\"PDF page count mismatch: {name}\")\n        readers[name] = reader\n        pages += len(reader.pages)\n    if not fixture and pages < 300:\n        raise ValueError(\"Full corpus must contain at least 300 PDF pages.\")\n    return readers\n\n\ndef check_evidence(gold: list, readers: dict, kind: str) -> None:\n    if not isinstance(gold, list):\n        raise ValueError(\"Gold evidence must be a list.\")\n    minimum = 2 if kind == \"multi\" else 1\n    if (kind == \"single\" and len(gold) != 1) or len(gold) < minimum:\n        raise ValueError(\"Wrong number of supporting pages.\")\n    seen = set()\n    for item in gold:\n        if not isinstance(item, dict) or set(item) != {\"file\", \"page\", \"anchor\"}:\n            raise ValueError(\"Invalid evidence record.\")\n        name, page, anchor = item[\"file\"], item[\"page\"], item[\"anchor\"]\n        if not isinstance(name, str) or name not in readers:\n            raise ValueError(\"Unknown evidence file.\")\n        if type(page) is not int or not 1 <= page <= len(readers[name].pages):\n            raise ValueError(\"Evidence page out of bounds.\")\n        if (name, page) in seen:\n            raise ValueError(\"Duplicate evidence page.\")\n        seen.add((name, page))\n        if not isinstance(anchor, str) or not anchor.strip():\n            raise ValueError(\"Evidence anchor must be nonempty.\")\n        text = readers[name].pages[page - 1].extract_text() or \"\"\n        if normalize(anchor) not in normalize(text):\n            raise ValueError(f\"Anchor not found: {name} page {page}.\")\n\n\ndef validate_dataset(path: Path, readers: dict, fixture: bool) -> Counter:\n    counts = Counter()\n    ids, questions = set(), set()\n    for number, line in enumerate(path.read_text(encoding=\"utf-8\").splitlines(), 1):\n        try:\n            row = json.loads(line)\n            if not isinstance(row, dict) or set(row) != {\"id\", \"kind\", \"question\", \"reference_answer\", \"gold\"}:\n                raise ValueError(\"Invalid Q&A schema.\")\n            identity, kind, question = row[\"id\"], row[\"kind\"], row[\"question\"]\n            if not isinstance(identity, str) or not identity.strip() or identity in ids:\n                raise ValueError(\"Invalid or duplicate question ID.\")\n            if not isinstance(question, str) or not question.strip() or normalize(question) in questions:\n                raise ValueError(\"Invalid or duplicate question.\")\n            if not isinstance(kind, str) or kind not in FULL_COUNTS:\n                raise ValueError(\"Unknown question kind.\")\n            ids.add(identity)\n",
      "highlight": [
        [
          79,
          86
        ]
      ],
      "goal": "Enforce stable unique question identities",
      "mentor": [
        "Once the row shape is known, validate the unique ID and question text. Normalize question text only for duplicate detection while preserving the authored reference rows unchanged."
      ],
      "check": "Why reject repeated question IDs and text?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Keep unanswerable evidence empty",
      "phase": "Validate corpus and evidence",
      "path": "src/corpus_benchmark/validate.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n    for doc in docs:\n        if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:\n            raise ValueError(\"Invalid document manifest record.\")\n        name = doc[\"file\"]\n        if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:\n            raise ValueError(\"Invalid or duplicate PDF filename.\")\n        if type(doc[\"pages\"]) is not int or doc[\"pages\"] < 1:\n            raise ValueError(f\"Invalid expected page count: {name}\")\n        if not fixture and (not isinstance(doc[\"url\"], str) or not doc[\"url\"].startswith(\"https://\")):\n            raise ValueError(f\"Missing HTTPS source URL: {name}\")\n        path = folder / name\n        if hashlib.sha256(path.read_bytes()).hexdigest() != doc[\"sha256\"]:\n            raise ValueError(f\"PDF checksum mismatch: {name}\")\n        reader = PdfReader(path)\n        if len(reader.pages) != doc[\"pages\"]:\n            raise ValueError(f\"PDF page count mismatch: {name}\")\n        readers[name] = reader\n        pages += len(reader.pages)\n    if not fixture and pages < 300:\n        raise ValueError(\"Full corpus must contain at least 300 PDF pages.\")\n    return readers\n\n\ndef check_evidence(gold: list, readers: dict, kind: str) -> None:\n    if not isinstance(gold, list):\n        raise ValueError(\"Gold evidence must be a list.\")\n    minimum = 2 if kind == \"multi\" else 1\n    if (kind == \"single\" and len(gold) != 1) or len(gold) < minimum:\n        raise ValueError(\"Wrong number of supporting pages.\")\n    seen = set()\n    for item in gold:\n        if not isinstance(item, dict) or set(item) != {\"file\", \"page\", \"anchor\"}:\n            raise ValueError(\"Invalid evidence record.\")\n        name, page, anchor = item[\"file\"], item[\"page\"], item[\"anchor\"]\n        if not isinstance(name, str) or name not in readers:\n            raise ValueError(\"Unknown evidence file.\")\n        if type(page) is not int or not 1 <= page <= len(readers[name].pages):\n            raise ValueError(\"Evidence page out of bounds.\")\n        if (name, page) in seen:\n            raise ValueError(\"Duplicate evidence page.\")\n        seen.add((name, page))\n        if not isinstance(anchor, str) or not anchor.strip():\n            raise ValueError(\"Evidence anchor must be nonempty.\")\n        text = readers[name].pages[page - 1].extract_text() or \"\"\n        if normalize(anchor) not in normalize(text):\n            raise ValueError(f\"Anchor not found: {name} page {page}.\")\n\n\ndef validate_dataset(path: Path, readers: dict, fixture: bool) -> Counter:\n    counts = Counter()\n    ids, questions = set(), set()\n    for number, line in enumerate(path.read_text(encoding=\"utf-8\").splitlines(), 1):\n        try:\n            row = json.loads(line)\n            if not isinstance(row, dict) or set(row) != {\"id\", \"kind\", \"question\", \"reference_answer\", \"gold\"}:\n                raise ValueError(\"Invalid Q&A schema.\")\n            identity, kind, question = row[\"id\"], row[\"kind\"], row[\"question\"]\n            if not isinstance(identity, str) or not identity.strip() or identity in ids:\n                raise ValueError(\"Invalid or duplicate question ID.\")\n            if not isinstance(question, str) or not question.strip() or normalize(question) in questions:\n                raise ValueError(\"Invalid or duplicate question.\")\n            if not isinstance(kind, str) or kind not in FULL_COUNTS:\n                raise ValueError(\"Unknown question kind.\")\n            ids.add(identity)\n            questions.add(normalize(question))\n            if kind == \"unanswerable\":\n                if row[\"reference_answer\"] is not None or row[\"gold\"] != []:\n                    raise ValueError(\"Unanswerable rows must have null answer and empty gold.\")\n",
      "highlight": [
        [
          87,
          90
        ]
      ],
      "goal": "Keep unanswerable evidence empty",
      "mentor": [
        "After recording the unique question identity, apply the special unanswerable rule. A question that lacks corpus evidence must intentionally carry a null reference answer and no gold page."
      ],
      "check": "What is the required value of reference_answer for an unanswerable row?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Validate answers and supporting pages",
      "phase": "Validate corpus and evidence",
      "path": "src/corpus_benchmark/validate.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n    for doc in docs:\n        if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:\n            raise ValueError(\"Invalid document manifest record.\")\n        name = doc[\"file\"]\n        if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:\n            raise ValueError(\"Invalid or duplicate PDF filename.\")\n        if type(doc[\"pages\"]) is not int or doc[\"pages\"] < 1:\n            raise ValueError(f\"Invalid expected page count: {name}\")\n        if not fixture and (not isinstance(doc[\"url\"], str) or not doc[\"url\"].startswith(\"https://\")):\n            raise ValueError(f\"Missing HTTPS source URL: {name}\")\n        path = folder / name\n        if hashlib.sha256(path.read_bytes()).hexdigest() != doc[\"sha256\"]:\n            raise ValueError(f\"PDF checksum mismatch: {name}\")\n        reader = PdfReader(path)\n        if len(reader.pages) != doc[\"pages\"]:\n            raise ValueError(f\"PDF page count mismatch: {name}\")\n        readers[name] = reader\n        pages += len(reader.pages)\n    if not fixture and pages < 300:\n        raise ValueError(\"Full corpus must contain at least 300 PDF pages.\")\n    return readers\n\n\ndef check_evidence(gold: list, readers: dict, kind: str) -> None:\n    if not isinstance(gold, list):\n        raise ValueError(\"Gold evidence must be a list.\")\n    minimum = 2 if kind == \"multi\" else 1\n    if (kind == \"single\" and len(gold) != 1) or len(gold) < minimum:\n        raise ValueError(\"Wrong number of supporting pages.\")\n    seen = set()\n    for item in gold:\n        if not isinstance(item, dict) or set(item) != {\"file\", \"page\", \"anchor\"}:\n            raise ValueError(\"Invalid evidence record.\")\n        name, page, anchor = item[\"file\"], item[\"page\"], item[\"anchor\"]\n        if not isinstance(name, str) or name not in readers:\n            raise ValueError(\"Unknown evidence file.\")\n        if type(page) is not int or not 1 <= page <= len(readers[name].pages):\n            raise ValueError(\"Evidence page out of bounds.\")\n        if (name, page) in seen:\n            raise ValueError(\"Duplicate evidence page.\")\n        seen.add((name, page))\n        if not isinstance(anchor, str) or not anchor.strip():\n            raise ValueError(\"Evidence anchor must be nonempty.\")\n        text = readers[name].pages[page - 1].extract_text() or \"\"\n        if normalize(anchor) not in normalize(text):\n            raise ValueError(f\"Anchor not found: {name} page {page}.\")\n\n\ndef validate_dataset(path: Path, readers: dict, fixture: bool) -> Counter:\n    counts = Counter()\n    ids, questions = set(), set()\n    for number, line in enumerate(path.read_text(encoding=\"utf-8\").splitlines(), 1):\n        try:\n            row = json.loads(line)\n            if not isinstance(row, dict) or set(row) != {\"id\", \"kind\", \"question\", \"reference_answer\", \"gold\"}:\n                raise ValueError(\"Invalid Q&A schema.\")\n            identity, kind, question = row[\"id\"], row[\"kind\"], row[\"question\"]\n            if not isinstance(identity, str) or not identity.strip() or identity in ids:\n                raise ValueError(\"Invalid or duplicate question ID.\")\n            if not isinstance(question, str) or not question.strip() or normalize(question) in questions:\n                raise ValueError(\"Invalid or duplicate question.\")\n            if not isinstance(kind, str) or kind not in FULL_COUNTS:\n                raise ValueError(\"Unknown question kind.\")\n            ids.add(identity)\n            questions.add(normalize(question))\n            if kind == \"unanswerable\":\n                if row[\"reference_answer\"] is not None or row[\"gold\"] != []:\n                    raise ValueError(\"Unanswerable rows must have null answer and empty gold.\")\n            else:\n                answer = row[\"reference_answer\"]\n                if not isinstance(answer, str) or not answer.strip():\n                    raise ValueError(\"Answerable rows need a reference answer.\")\n                check_evidence(row[\"gold\"], readers, kind)\n",
      "highlight": [
        [
          91,
          95
        ]
      ],
      "goal": "Validate answers and supporting pages",
      "mentor": [
        "The other categories represent answerable questions. Require a meaningful reference answer and pass the gold references to the earlier evidence checker instead of treating any citation as valid."
      ],
      "check": "Why require both a reference answer and verified evidence?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Enforce the frozen label distribution",
      "phase": "Validate corpus and evidence",
      "path": "src/corpus_benchmark/validate.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n    for doc in docs:\n        if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:\n            raise ValueError(\"Invalid document manifest record.\")\n        name = doc[\"file\"]\n        if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:\n            raise ValueError(\"Invalid or duplicate PDF filename.\")\n        if type(doc[\"pages\"]) is not int or doc[\"pages\"] < 1:\n            raise ValueError(f\"Invalid expected page count: {name}\")\n        if not fixture and (not isinstance(doc[\"url\"], str) or not doc[\"url\"].startswith(\"https://\")):\n            raise ValueError(f\"Missing HTTPS source URL: {name}\")\n        path = folder / name\n        if hashlib.sha256(path.read_bytes()).hexdigest() != doc[\"sha256\"]:\n            raise ValueError(f\"PDF checksum mismatch: {name}\")\n        reader = PdfReader(path)\n        if len(reader.pages) != doc[\"pages\"]:\n            raise ValueError(f\"PDF page count mismatch: {name}\")\n        readers[name] = reader\n        pages += len(reader.pages)\n    if not fixture and pages < 300:\n        raise ValueError(\"Full corpus must contain at least 300 PDF pages.\")\n    return readers\n\n\ndef check_evidence(gold: list, readers: dict, kind: str) -> None:\n    if not isinstance(gold, list):\n        raise ValueError(\"Gold evidence must be a list.\")\n    minimum = 2 if kind == \"multi\" else 1\n    if (kind == \"single\" and len(gold) != 1) or len(gold) < minimum:\n        raise ValueError(\"Wrong number of supporting pages.\")\n    seen = set()\n    for item in gold:\n        if not isinstance(item, dict) or set(item) != {\"file\", \"page\", \"anchor\"}:\n            raise ValueError(\"Invalid evidence record.\")\n        name, page, anchor = item[\"file\"], item[\"page\"], item[\"anchor\"]\n        if not isinstance(name, str) or name not in readers:\n            raise ValueError(\"Unknown evidence file.\")\n        if type(page) is not int or not 1 <= page <= len(readers[name].pages):\n            raise ValueError(\"Evidence page out of bounds.\")\n        if (name, page) in seen:\n            raise ValueError(\"Duplicate evidence page.\")\n        seen.add((name, page))\n        if not isinstance(anchor, str) or not anchor.strip():\n            raise ValueError(\"Evidence anchor must be nonempty.\")\n        text = readers[name].pages[page - 1].extract_text() or \"\"\n        if normalize(anchor) not in normalize(text):\n            raise ValueError(f\"Anchor not found: {name} page {page}.\")\n\n\ndef validate_dataset(path: Path, readers: dict, fixture: bool) -> Counter:\n    counts = Counter()\n    ids, questions = set(), set()\n    for number, line in enumerate(path.read_text(encoding=\"utf-8\").splitlines(), 1):\n        try:\n            row = json.loads(line)\n            if not isinstance(row, dict) or set(row) != {\"id\", \"kind\", \"question\", \"reference_answer\", \"gold\"}:\n                raise ValueError(\"Invalid Q&A schema.\")\n            identity, kind, question = row[\"id\"], row[\"kind\"], row[\"question\"]\n            if not isinstance(identity, str) or not identity.strip() or identity in ids:\n                raise ValueError(\"Invalid or duplicate question ID.\")\n            if not isinstance(question, str) or not question.strip() or normalize(question) in questions:\n                raise ValueError(\"Invalid or duplicate question.\")\n            if not isinstance(kind, str) or kind not in FULL_COUNTS:\n                raise ValueError(\"Unknown question kind.\")\n            ids.add(identity)\n            questions.add(normalize(question))\n            if kind == \"unanswerable\":\n                if row[\"reference_answer\"] is not None or row[\"gold\"] != []:\n                    raise ValueError(\"Unanswerable rows must have null answer and empty gold.\")\n            else:\n                answer = row[\"reference_answer\"]\n                if not isinstance(answer, str) or not answer.strip():\n                    raise ValueError(\"Answerable rows need a reference answer.\")\n                check_evidence(row[\"gold\"], readers, kind)\n            counts[kind] += 1\n        except (ValueError, TypeError, KeyError) as exc:\n            raise ValueError(f\"Row {number}: {exc}\") from exc\n    expected = FIXTURE_COUNTS if fixture else FULL_COUNTS\n    if counts != Counter(expected):\n        raise ValueError(f\"Expected question counts {expected}; got {dict(counts)}.\")\n    return counts\n",
      "highlight": [
        [
          96,
          102
        ]
      ],
      "goal": "Enforce the frozen label distribution",
      "mentor": [
        "After validating each complete row, tally its category and preserve row-specific errors. Compare the final counts with the appropriate exact expected distribution before accepting the entire benchmark."
      ],
      "check": "Why check exact category counts instead of only 30 records?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:64"
    },
    {
      "id": 65,
      "title": "Create src/corpus_benchmark/cli.py",
      "phase": "Build the CLI and exercise the dataset",
      "path": "src/corpus_benchmark/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/corpus_benchmark/cli.py",
      "mentor": [
        "Create the empty src/corpus_benchmark/cli.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create src/corpus_benchmark/cli.py before its first edit?",
      "links": [],
      "command": "touch src/corpus_benchmark/cli.py",
      "output": "Expected: empty src/corpus_benchmark/cli.py created.",
      "focus": null,
      "eventId": "file:src/corpus_benchmark/cli.py"
    },
    {
      "id": 66,
      "title": "Import the CLI and benchmark contract",
      "phase": "Build the CLI and exercise the dataset",
      "path": "src/corpus_benchmark/cli.py",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom pypdf.errors import PdfReadError\n\nfrom .validate import load_corpus, validate_dataset\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import the CLI and benchmark contract",
      "mentor": [
        "The core validation functions are implemented, so expose them through an installed command. Import argument parsing tools, controlled error handling and the two functions from our validation module."
      ],
      "check": "Which two application functions does the CLI reuse?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Parse root and fixture options",
      "phase": "Build the CLI and exercise the dataset",
      "path": "src/corpus_benchmark/cli.py",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom pypdf.errors import PdfReadError\n\nfrom .validate import load_corpus, validate_dataset\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate a frozen document benchmark.\")\n    parser.add_argument(\"--root\", type=Path, default=Path(\".\"))\n    parser.add_argument(\"--fixture\", action=\"store_true\")\n    args = parser.parse_args()\n    root = args.root\n",
      "highlight": [
        [
          10,
          15
        ]
      ],
      "goal": "Parse root and fixture options",
      "mentor": [
        "Create the command-line interface so a learner can validate either the full corpus or the tiny local fixture using the same executable, with a configurable project root."
      ],
      "check": "What does --fixture change?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Choose fixture or full dataset paths",
      "phase": "Build the CLI and exercise the dataset",
      "path": "src/corpus_benchmark/cli.py",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom pypdf.errors import PdfReadError\n\nfrom .validate import load_corpus, validate_dataset\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate a frozen document benchmark.\")\n    parser.add_argument(\"--root\", type=Path, default=Path(\".\"))\n    parser.add_argument(\"--fixture\", action=\"store_true\")\n    args = parser.parse_args()\n    root = args.root\n    if args.fixture:\n        manifest, folder, dataset = root / \"fixtures/corpus.json\", root / \"fixtures\", root / \"fixtures/qa.jsonl\"\n    else:\n        manifest, folder, dataset = root / \"data/corpus.json\", root / \"data/pdfs\", root / \"evals/qa.jsonl\"\n",
      "highlight": [
        [
          16,
          19
        ]
      ],
      "goal": "Choose fixture or full dataset paths",
      "mentor": [
        "Select the exact files and folders for the requested validation mode. The synthetic fixture and real benchmark remain independent so a small test cannot masquerade as full-corpus validation."
      ],
      "check": "Which paths identify the full validation mode?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:68"
    },
    {
      "id": 69,
      "title": "Report controlled validation failures",
      "phase": "Build the CLI and exercise the dataset",
      "path": "src/corpus_benchmark/cli.py",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom pypdf.errors import PdfReadError\n\nfrom .validate import load_corpus, validate_dataset\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate a frozen document benchmark.\")\n    parser.add_argument(\"--root\", type=Path, default=Path(\".\"))\n    parser.add_argument(\"--fixture\", action=\"store_true\")\n    args = parser.parse_args()\n    root = args.root\n    if args.fixture:\n        manifest, folder, dataset = root / \"fixtures/corpus.json\", root / \"fixtures\", root / \"fixtures/qa.jsonl\"\n    else:\n        manifest, folder, dataset = root / \"data/corpus.json\", root / \"data/pdfs\", root / \"evals/qa.jsonl\"\n    try:\n        readers = load_corpus(manifest, folder, args.fixture)\n        counts = validate_dataset(dataset, readers, args.fixture)\n    except (OSError, ValueError, PdfReadError) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n",
      "highlight": [
        [
          20,
          25
        ]
      ],
      "goal": "Report controlled validation failures",
      "mentor": [
        "The CLI now knows what to validate. Call the verified loader and dataset checks, catching expected local and parsing errors and returning a clear message plus failure code."
      ],
      "check": "Why exit with status one on validation errors?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Report verified counts and success",
      "phase": "Build the CLI and exercise the dataset",
      "path": "src/corpus_benchmark/cli.py",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom pypdf.errors import PdfReadError\n\nfrom .validate import load_corpus, validate_dataset\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate a frozen document benchmark.\")\n    parser.add_argument(\"--root\", type=Path, default=Path(\".\"))\n    parser.add_argument(\"--fixture\", action=\"store_true\")\n    args = parser.parse_args()\n    root = args.root\n    if args.fixture:\n        manifest, folder, dataset = root / \"fixtures/corpus.json\", root / \"fixtures\", root / \"fixtures/qa.jsonl\"\n    else:\n        manifest, folder, dataset = root / \"data/corpus.json\", root / \"data/pdfs\", root / \"evals/qa.jsonl\"\n    try:\n        readers = load_corpus(manifest, folder, args.fixture)\n        counts = validate_dataset(dataset, readers, args.fixture)\n    except (OSError, ValueError, PdfReadError) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n    mode = \"FIXTURE\" if args.fixture else \"FULL CORPUS\"\n    print(f\"{mode}: {len(readers)} PDFs, {sum(len(r.pages) for r in readers.values())} pages\")\n    print(f\"Questions: {counts.total()} (single={counts['single']}, multi={counts['multi']}, unanswerable={counts['unanswerable']})\")\n    print(\"PASS: schema, counts, PDF checksums, page bounds and anchors\")\n    return 0\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "highlight": [
        [
          26,
          34
        ]
      ],
      "goal": "Report verified counts and success",
      "mentor": [
        "Only validated inputs reach this success path. Report the selected mode, actual document and page counts, question distribution and clear validation scope before returning a successful process code."
      ],
      "check": "Does a successful validator prove every answer is semantically correct?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Inspect the project source tree",
      "phase": "Build the CLI and exercise the dataset",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the project source tree",
      "mentor": [
        "Before installing the package, inspect the authored Python file tree. The reader, dataset and CLI responsibilities are now separated from source PDFs, labels and user-facing documentation."
      ],
      "check": "Which Python module holds the reusable validation functions?",
      "links": [],
      "command": "find src -type f",
      "output": "Expected: src/corpus_benchmark/__init__.py, validate.py, cli.py.",
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Generate the dependency lock",
      "phase": "Build the CLI and exercise the dataset",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Generate the dependency lock",
      "mentor": [
        "The pinned package metadata is in place and code is ready. Resolve dependencies into a generated lockfile, which records exact versions without requiring manually editing the lock information."
      ],
      "check": "Should a generated uv.lock normally be edited by hand?",
      "links": [],
      "command": "uv lock --python 3.12",
      "output": "Expected: resolved package versions; uv.lock generated.",
      "focus": null,
      "eventId": "step:72"
    },
    {
      "id": 73,
      "title": "Install the locked project",
      "phase": "Build the CLI and exercise the dataset",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the locked project",
      "mentor": [
        "Install the package and its pinned dependencies into an isolated environment. Using the lock ensures the same PDF extraction and validation contract can be reproduced by another learner."
      ],
      "check": "What does --locked protect during synchronization?",
      "links": [],
      "command": "uv sync --locked --python 3.12",
      "output": "Expected: corpus-benchmark, pypdf and pytest installed.",
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "Validate the synthetic two-page fixture",
      "phase": "Build the CLI and exercise the dataset",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Validate the synthetic two-page fixture",
      "mentor": [
        "The smallest end-to-end demonstration has three labels and a real two-page PDF. Run it first to verify the parser and evidence rules independently from external document downloads."
      ],
      "check": "How does fixture success differ from full benchmark verification?",
      "links": [],
      "command": "uv run --locked corpus-benchmark --fixture",
      "output": "FIXTURE: 1 PDFs, 2 pages\nQuestions: 3 (single=1, multi=1, unanswerable=1)\nPASS: schema, counts, PDF checksums, page bounds and anchors",
      "focus": null,
      "eventId": "step:74"
    },
    {
      "id": 75,
      "title": "Validate the full 366-page document corpus",
      "phase": "Build the CLI and exercise the dataset",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Validate the full 366-page document corpus",
      "mentor": [
        "The local fixture succeeds and the full documents are downloaded. Validate the frozen public corpus and all 30 labeled questions against actual file checksums, page bounds and anchors."
      ],
      "check": "What does the full CLI output confirm about the labels?",
      "links": [],
      "command": "uv run --locked corpus-benchmark",
      "output": "FULL CORPUS: 3 PDFs, 366 pages\nQuestions: 30 (single=20, multi=5, unanswerable=5)\nPASS: schema, counts, PDF checksums, page bounds and anchors",
      "focus": null,
      "eventId": "step:75"
    },
    {
      "id": 76,
      "title": "Create tests/test_benchmark.py",
      "phase": "Automated benchmark tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create tests/test_benchmark.py",
      "mentor": [
        "Create the empty tests/test_benchmark.py file before adding its content. This keeps the file hierarchy synchronized with the actual local build and makes the next change visible."
      ],
      "check": "Why create tests/test_benchmark.py before its first edit?",
      "links": [],
      "command": "touch tests/test_benchmark.py",
      "output": "Expected: empty tests/test_benchmark.py created.",
      "focus": null,
      "eventId": "file:tests/test_benchmark.py"
    },
    {
      "id": 77,
      "title": "Import pytest and locate fixture data",
      "phase": "Automated benchmark tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import pytest and locate fixture data",
      "mentor": [
        "The CLI has verified real documents and labels. Add automated tests around the same reusable functions, locating the tiny fixture relative to the test source instead of depending on shell location."
      ],
      "check": "Why resolve fixture paths relative to the test file?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:77"
    },
    {
      "id": 78,
      "title": "Create isolated reader and row fixtures",
      "phase": "Automated benchmark tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n",
      "highlight": [
        [
          11,
          18
        ]
      ],
      "goal": "Create isolated reader and row fixtures",
      "mentor": [
        "Set up pytest fixtures that load the verified tiny PDF and parse fresh reference rows for each test. Independent fixture values prevent one mutation from affecting another test."
      ],
      "check": "What does a pytest fixture supply?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:78"
    },
    {
      "id": 79,
      "title": "Write mutated rows to temporary test files",
      "phase": "Automated benchmark tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n",
      "highlight": [
        [
          21,
          24
        ]
      ],
      "goal": "Write mutated rows to temporary test files",
      "mentor": [
        "Negative tests need to modify labels without changing the frozen original dataset. Use pytest temporary directories to save modified records, then pass the temporary JSONL to our real validator."
      ],
      "check": "Why write test mutations in tmp_path?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:79"
    },
    {
      "id": 80,
      "title": "Test valid fixture counts and PDF access",
      "phase": "Automated benchmark tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n",
      "highlight": [
        [
          27,
          33
        ]
      ],
      "goal": "Test valid fixture counts and PDF access",
      "mentor": [
        "The reusable setup is ready. First verify that the valid fixture has one of each category and the PDF reader exposes exactly two physical pages rather than mock metadata."
      ],
      "check": "Why begin with a positive fixture test?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:80"
    },
    {
      "id": 81,
      "title": "Parameterize invalid evidence scenarios",
      "phase": "Automated benchmark tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\n",
      "highlight": [
        [
          36,
          42
        ]
      ],
      "goal": "Parameterize invalid evidence scenarios",
      "mentor": [
        "Instead of duplicating nearly identical tests, supply multiple invalid field and value combinations to one function. Include lower and upper page bounds, boolean pages, unknown files and missing anchors."
      ],
      "check": "What is pytest parametrization used for?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:81"
    },
    {
      "id": 82,
      "title": "Reject each invalid evidence case",
      "phase": "Automated benchmark tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\ndef test_bad_evidence(tmp_path, readers, rows, field, value, error):\n    rows[0][\"gold\"][0][field] = value\n    with pytest.raises(ValueError, match=error):\n        check_rows(tmp_path, rows, readers)\n",
      "highlight": [
        [
          43,
          46
        ]
      ],
      "goal": "Reject each invalid evidence case",
      "mentor": [
        "The parameter list describes five independent invalid inputs. Mutate the first fixture label, then assert that the validator rejects it with the expected specific error instead of silently accepting it."
      ],
      "check": "What does pytest.raises verify?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:82"
    },
    {
      "id": 83,
      "title": "Reject incomplete multi-page labels",
      "phase": "Automated benchmark tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\ndef test_bad_evidence(tmp_path, readers, rows, field, value, error):\n    rows[0][\"gold\"][0][field] = value\n    with pytest.raises(ValueError, match=error):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_multi_requires_two_pages(tmp_path, readers, rows):\n    rows[1][\"gold\"].pop()\n    with pytest.raises(ValueError, match=\"supporting pages\"):\n        check_rows(tmp_path, rows, readers)\n",
      "highlight": [
        [
          49,
          52
        ]
      ],
      "goal": "Reject incomplete multi-page labels",
      "mentor": [
        "Add a targeted regression test for a multi-passage question missing its second supporting page. Run the real validator against this input and assert that the intended guard reports a failure."
      ],
      "check": "Why is a partially supported multi-page label invalid?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:83"
    },
    {
      "id": 84,
      "title": "Reject duplicate supporting pages",
      "phase": "Automated benchmark tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\ndef test_bad_evidence(tmp_path, readers, rows, field, value, error):\n    rows[0][\"gold\"][0][field] = value\n    with pytest.raises(ValueError, match=error):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_multi_requires_two_pages(tmp_path, readers, rows):\n    rows[1][\"gold\"].pop()\n    with pytest.raises(ValueError, match=\"supporting pages\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_page(tmp_path, readers, rows):\n    rows[1][\"gold\"][1] = rows[1][\"gold\"][0]\n    with pytest.raises(ValueError, match=\"Duplicate evidence page\"):\n        check_rows(tmp_path, rows, readers)\n",
      "highlight": [
        [
          55,
          58
        ]
      ],
      "goal": "Reject duplicate supporting pages",
      "mentor": [
        "Add a targeted regression test for a multi-passage row that repeats the same file and page. Run the real validator against this input and assert that the intended guard reports a failure."
      ],
      "check": "Why cannot two identical page references satisfy the multi rule?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:84"
    },
    {
      "id": 85,
      "title": "Reject invented evidence for absent facts",
      "phase": "Automated benchmark tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\ndef test_bad_evidence(tmp_path, readers, rows, field, value, error):\n    rows[0][\"gold\"][0][field] = value\n    with pytest.raises(ValueError, match=error):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_multi_requires_two_pages(tmp_path, readers, rows):\n    rows[1][\"gold\"].pop()\n    with pytest.raises(ValueError, match=\"supporting pages\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_page(tmp_path, readers, rows):\n    rows[1][\"gold\"][1] = rows[1][\"gold\"][0]\n    with pytest.raises(ValueError, match=\"Duplicate evidence page\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_no_evidence(tmp_path, readers, rows):\n    rows[2][\"gold\"] = rows[0][\"gold\"]\n    with pytest.raises(ValueError, match=\"empty gold\"):\n        check_rows(tmp_path, rows, readers)\n",
      "highlight": [
        [
          61,
          64
        ]
      ],
      "goal": "Reject invented evidence for absent facts",
      "mentor": [
        "Add a targeted regression test for an unanswerable row that incorrectly receives a gold reference. Run the real validator against this input and assert that the intended guard reports a failure."
      ],
      "check": "Why must an unanswerable question have no gold references?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:85"
    },
    {
      "id": 86,
      "title": "Reject invented answers for absent facts",
      "phase": "Automated benchmark tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\ndef test_bad_evidence(tmp_path, readers, rows, field, value, error):\n    rows[0][\"gold\"][0][field] = value\n    with pytest.raises(ValueError, match=error):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_multi_requires_two_pages(tmp_path, readers, rows):\n    rows[1][\"gold\"].pop()\n    with pytest.raises(ValueError, match=\"supporting pages\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_page(tmp_path, readers, rows):\n    rows[1][\"gold\"][1] = rows[1][\"gold\"][0]\n    with pytest.raises(ValueError, match=\"Duplicate evidence page\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_no_evidence(tmp_path, readers, rows):\n    rows[2][\"gold\"] = rows[0][\"gold\"]\n    with pytest.raises(ValueError, match=\"empty gold\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_null_answer(tmp_path, readers, rows):\n    rows[2][\"reference_answer\"] = \"Invented\"\n    with pytest.raises(ValueError, match=\"null answer\"):\n        check_rows(tmp_path, rows, readers)\n",
      "highlight": [
        [
          67,
          70
        ]
      ],
      "goal": "Reject invented answers for absent facts",
      "mentor": [
        "Add a targeted regression test for an unanswerable row containing a fabricated reference answer. Run the real validator against this input and assert that the intended guard reports a failure."
      ],
      "check": "Can an unanswerable row carry a plausible sample answer?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:86"
    },
    {
      "id": 87,
      "title": "Reject duplicate benchmark IDs",
      "phase": "Automated benchmark tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\ndef test_bad_evidence(tmp_path, readers, rows, field, value, error):\n    rows[0][\"gold\"][0][field] = value\n    with pytest.raises(ValueError, match=error):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_multi_requires_two_pages(tmp_path, readers, rows):\n    rows[1][\"gold\"].pop()\n    with pytest.raises(ValueError, match=\"supporting pages\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_page(tmp_path, readers, rows):\n    rows[1][\"gold\"][1] = rows[1][\"gold\"][0]\n    with pytest.raises(ValueError, match=\"Duplicate evidence page\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_no_evidence(tmp_path, readers, rows):\n    rows[2][\"gold\"] = rows[0][\"gold\"]\n    with pytest.raises(ValueError, match=\"empty gold\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_null_answer(tmp_path, readers, rows):\n    rows[2][\"reference_answer\"] = \"Invented\"\n    with pytest.raises(ValueError, match=\"null answer\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_id(tmp_path, readers, rows):\n    rows[1][\"id\"] = rows[0][\"id\"]\n    with pytest.raises(ValueError, match=\"duplicate question ID\"):\n        check_rows(tmp_path, rows, readers)\n",
      "highlight": [
        [
          73,
          76
        ]
      ],
      "goal": "Reject duplicate benchmark IDs",
      "mentor": [
        "Add a targeted regression test for a repeated stable question identifier across different labels. Run the real validator against this input and assert that the intended guard reports a failure."
      ],
      "check": "Why protect identifiers even when question text differs?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:87"
    },
    {
      "id": 88,
      "title": "Reject the wrong label distribution",
      "phase": "Automated benchmark tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\ndef test_bad_evidence(tmp_path, readers, rows, field, value, error):\n    rows[0][\"gold\"][0][field] = value\n    with pytest.raises(ValueError, match=error):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_multi_requires_two_pages(tmp_path, readers, rows):\n    rows[1][\"gold\"].pop()\n    with pytest.raises(ValueError, match=\"supporting pages\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_page(tmp_path, readers, rows):\n    rows[1][\"gold\"][1] = rows[1][\"gold\"][0]\n    with pytest.raises(ValueError, match=\"Duplicate evidence page\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_no_evidence(tmp_path, readers, rows):\n    rows[2][\"gold\"] = rows[0][\"gold\"]\n    with pytest.raises(ValueError, match=\"empty gold\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_null_answer(tmp_path, readers, rows):\n    rows[2][\"reference_answer\"] = \"Invented\"\n    with pytest.raises(ValueError, match=\"null answer\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_id(tmp_path, readers, rows):\n    rows[1][\"id\"] = rows[0][\"id\"]\n    with pytest.raises(ValueError, match=\"duplicate question ID\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_bad_distribution(tmp_path, readers, rows):\n    with pytest.raises(ValueError, match=\"Expected question counts\"):\n        check_rows(tmp_path, rows[:-1], readers)\n\n",
      "highlight": [
        [
          79,
          82
        ]
      ],
      "goal": "Reject the wrong label distribution",
      "mentor": [
        "Add a targeted regression test for a dataset with one required label removed. Run the real validator against this input and assert that the intended guard reports a failure."
      ],
      "check": "What does removing a valid row reveal?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:88"
    },
    {
      "id": 89,
      "title": "Report malformed JSON with its row number",
      "phase": "Automated benchmark tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\ndef test_bad_evidence(tmp_path, readers, rows, field, value, error):\n    rows[0][\"gold\"][0][field] = value\n    with pytest.raises(ValueError, match=error):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_multi_requires_two_pages(tmp_path, readers, rows):\n    rows[1][\"gold\"].pop()\n    with pytest.raises(ValueError, match=\"supporting pages\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_page(tmp_path, readers, rows):\n    rows[1][\"gold\"][1] = rows[1][\"gold\"][0]\n    with pytest.raises(ValueError, match=\"Duplicate evidence page\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_no_evidence(tmp_path, readers, rows):\n    rows[2][\"gold\"] = rows[0][\"gold\"]\n    with pytest.raises(ValueError, match=\"empty gold\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_null_answer(tmp_path, readers, rows):\n    rows[2][\"reference_answer\"] = \"Invented\"\n    with pytest.raises(ValueError, match=\"null answer\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_id(tmp_path, readers, rows):\n    rows[1][\"id\"] = rows[0][\"id\"]\n    with pytest.raises(ValueError, match=\"duplicate question ID\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_bad_distribution(tmp_path, readers, rows):\n    with pytest.raises(ValueError, match=\"Expected question counts\"):\n        check_rows(tmp_path, rows[:-1], readers)\n\n\ndef test_bad_json(tmp_path, readers):\n    path = tmp_path / \"broken.jsonl\"\n    path.write_text(\"{\\n\")\n    with pytest.raises(ValueError, match=\"Row 1\"):\n        validate_dataset(path, readers, True)\n",
      "highlight": [
        [
          84,
          88
        ]
      ],
      "goal": "Report malformed JSON with its row number",
      "mentor": [
        "Add a targeted regression test for a syntactically invalid JSON Lines input. Run the real validator against this input and assert that the intended guard reports a failure."
      ],
      "check": "Why include the row number in a malformed JSONL error?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:89"
    },
    {
      "id": 90,
      "title": "Reject changed PDF bytes",
      "phase": "Automated benchmark tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\ndef test_bad_evidence(tmp_path, readers, rows, field, value, error):\n    rows[0][\"gold\"][0][field] = value\n    with pytest.raises(ValueError, match=error):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_multi_requires_two_pages(tmp_path, readers, rows):\n    rows[1][\"gold\"].pop()\n    with pytest.raises(ValueError, match=\"supporting pages\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_page(tmp_path, readers, rows):\n    rows[1][\"gold\"][1] = rows[1][\"gold\"][0]\n    with pytest.raises(ValueError, match=\"Duplicate evidence page\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_no_evidence(tmp_path, readers, rows):\n    rows[2][\"gold\"] = rows[0][\"gold\"]\n    with pytest.raises(ValueError, match=\"empty gold\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_null_answer(tmp_path, readers, rows):\n    rows[2][\"reference_answer\"] = \"Invented\"\n    with pytest.raises(ValueError, match=\"null answer\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_id(tmp_path, readers, rows):\n    rows[1][\"id\"] = rows[0][\"id\"]\n    with pytest.raises(ValueError, match=\"duplicate question ID\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_bad_distribution(tmp_path, readers, rows):\n    with pytest.raises(ValueError, match=\"Expected question counts\"):\n        check_rows(tmp_path, rows[:-1], readers)\n\n\ndef test_bad_json(tmp_path, readers):\n    path = tmp_path / \"broken.jsonl\"\n    path.write_text(\"{\\n\")\n    with pytest.raises(ValueError, match=\"Row 1\"):\n        validate_dataset(path, readers, True)\n\n\ndef test_checksum_guard(tmp_path):\n    manifest = json.loads((FIXTURES / \"corpus.json\").read_text())\n    manifest[0][\"sha256\"] = \"0\" * 64\n    path = tmp_path / \"corpus.json\"\n    path.write_text(json.dumps(manifest))\n    with pytest.raises(ValueError, match=\"checksum mismatch\"):\n        load_corpus(path, FIXTURES, True)\n",
      "highlight": [
        [
          91,
          97
        ]
      ],
      "goal": "Reject changed PDF bytes",
      "mentor": [
        "Add a targeted regression test for a manifest containing a digest that cannot match the supplied PDF. Run the real validator against this input and assert that the intended guard reports a failure."
      ],
      "check": "What is the checksum failure protecting against?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:90"
    },
    {
      "id": 91,
      "title": "Reject incorrect manifest page counts",
      "phase": "Automated benchmark tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\ndef test_bad_evidence(tmp_path, readers, rows, field, value, error):\n    rows[0][\"gold\"][0][field] = value\n    with pytest.raises(ValueError, match=error):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_multi_requires_two_pages(tmp_path, readers, rows):\n    rows[1][\"gold\"].pop()\n    with pytest.raises(ValueError, match=\"supporting pages\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_page(tmp_path, readers, rows):\n    rows[1][\"gold\"][1] = rows[1][\"gold\"][0]\n    with pytest.raises(ValueError, match=\"Duplicate evidence page\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_no_evidence(tmp_path, readers, rows):\n    rows[2][\"gold\"] = rows[0][\"gold\"]\n    with pytest.raises(ValueError, match=\"empty gold\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_null_answer(tmp_path, readers, rows):\n    rows[2][\"reference_answer\"] = \"Invented\"\n    with pytest.raises(ValueError, match=\"null answer\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_id(tmp_path, readers, rows):\n    rows[1][\"id\"] = rows[0][\"id\"]\n    with pytest.raises(ValueError, match=\"duplicate question ID\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_bad_distribution(tmp_path, readers, rows):\n    with pytest.raises(ValueError, match=\"Expected question counts\"):\n        check_rows(tmp_path, rows[:-1], readers)\n\n\ndef test_bad_json(tmp_path, readers):\n    path = tmp_path / \"broken.jsonl\"\n    path.write_text(\"{\\n\")\n    with pytest.raises(ValueError, match=\"Row 1\"):\n        validate_dataset(path, readers, True)\n\n\ndef test_checksum_guard(tmp_path):\n    manifest = json.loads((FIXTURES / \"corpus.json\").read_text())\n    manifest[0][\"sha256\"] = \"0\" * 64\n    path = tmp_path / \"corpus.json\"\n    path.write_text(json.dumps(manifest))\n    with pytest.raises(ValueError, match=\"checksum mismatch\"):\n        load_corpus(path, FIXTURES, True)\n\n\ndef test_manifest_page_guard(tmp_path):\n    manifest = json.loads((FIXTURES / \"corpus.json\").read_text())\n    manifest[0][\"pages\"] = 3\n    path = tmp_path / \"corpus.json\"\n    path.write_text(json.dumps(manifest))\n    with pytest.raises(ValueError, match=\"page count mismatch\"):\n        load_corpus(path, FIXTURES, True)\n",
      "highlight": [
        [
          100,
          106
        ]
      ],
      "goal": "Reject incorrect manifest page counts",
      "mentor": [
        "Add a targeted regression test for a manifest declaring three pages for the real two-page fixture. Run the real validator against this input and assert that the intended guard reports a failure."
      ],
      "check": "Why check actual PDF count even after validating its hash?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:91"
    },
    {
      "id": 92,
      "title": "Prevent fixture misuse as the full corpus",
      "phase": "Automated benchmark tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\ndef test_bad_evidence(tmp_path, readers, rows, field, value, error):\n    rows[0][\"gold\"][0][field] = value\n    with pytest.raises(ValueError, match=error):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_multi_requires_two_pages(tmp_path, readers, rows):\n    rows[1][\"gold\"].pop()\n    with pytest.raises(ValueError, match=\"supporting pages\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_page(tmp_path, readers, rows):\n    rows[1][\"gold\"][1] = rows[1][\"gold\"][0]\n    with pytest.raises(ValueError, match=\"Duplicate evidence page\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_no_evidence(tmp_path, readers, rows):\n    rows[2][\"gold\"] = rows[0][\"gold\"]\n    with pytest.raises(ValueError, match=\"empty gold\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_null_answer(tmp_path, readers, rows):\n    rows[2][\"reference_answer\"] = \"Invented\"\n    with pytest.raises(ValueError, match=\"null answer\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_id(tmp_path, readers, rows):\n    rows[1][\"id\"] = rows[0][\"id\"]\n    with pytest.raises(ValueError, match=\"duplicate question ID\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_bad_distribution(tmp_path, readers, rows):\n    with pytest.raises(ValueError, match=\"Expected question counts\"):\n        check_rows(tmp_path, rows[:-1], readers)\n\n\ndef test_bad_json(tmp_path, readers):\n    path = tmp_path / \"broken.jsonl\"\n    path.write_text(\"{\\n\")\n    with pytest.raises(ValueError, match=\"Row 1\"):\n        validate_dataset(path, readers, True)\n\n\ndef test_checksum_guard(tmp_path):\n    manifest = json.loads((FIXTURES / \"corpus.json\").read_text())\n    manifest[0][\"sha256\"] = \"0\" * 64\n    path = tmp_path / \"corpus.json\"\n    path.write_text(json.dumps(manifest))\n    with pytest.raises(ValueError, match=\"checksum mismatch\"):\n        load_corpus(path, FIXTURES, True)\n\n\ndef test_manifest_page_guard(tmp_path):\n    manifest = json.loads((FIXTURES / \"corpus.json\").read_text())\n    manifest[0][\"pages\"] = 3\n    path = tmp_path / \"corpus.json\"\n    path.write_text(json.dumps(manifest))\n    with pytest.raises(ValueError, match=\"page count mismatch\"):\n        load_corpus(path, FIXTURES, True)\n\n\ndef test_full_mode_rejects_fixture():\n    with pytest.raises(ValueError, match=\"number of PDF\"):\n        load_corpus(FIXTURES / \"corpus.json\", FIXTURES, False)\n",
      "highlight": [
        [
          109,
          111
        ]
      ],
      "goal": "Prevent fixture misuse as the full corpus",
      "mentor": [
        "Add a targeted regression test for an attempt to validate the tiny one-document fixture in full mode. Run the real validator against this input and assert that the intended guard reports a failure."
      ],
      "check": "Can the small test satisfy the full-corpus acceptance criteria?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:92"
    },
    {
      "id": 93,
      "title": "Run the automated validation tests",
      "phase": "Automated benchmark tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the automated validation tests",
      "mentor": [
        "The suite now protects both the successful fixture and deliberate mistakes in schema, labels, evidence and source metadata. Run all seventeen cases before considering the benchmark ready for later retrieval work."
      ],
      "check": "Which results are verified separately from the static simulator?",
      "links": [],
      "command": "uv run --locked pytest -q",
      "output": "Expected: 17 passed.",
      "focus": null,
      "eventId": "step:93"
    },
    {
      "id": 94,
      "title": "Inspect the final source and dataset paths",
      "phase": "Automated benchmark tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the final source and dataset paths",
      "mentor": [
        "Finish by inspecting the saved project artifacts. The benchmark labels and original document fingerprints are now fixed; later retrieval lessons may use them without altering this reference dataset."
      ],
      "check": "Which artifact must stay frozen before later retrieval tuning?",
      "links": [],
      "command": "find data evals fixtures src tests -maxdepth 2 -type f",
      "output": "Expected: manifest, credits, PDF files, labels, synthetic fixture, Python modules and tests (order may vary).",
      "focus": null,
      "eventId": "step:94"
    }
  ],
  "result": {
    "id": 95,
    "title": "Your finished document benchmark",
    "description": "Actual local CLI output from the real two-page synthetic fixture and full 366-page public document corpus.",
    "examples": [
      {
        "title": "Validate the fixture",
        "url": "uv run --locked corpus-benchmark --fixture",
        "method": "CLI",
        "status": "Exit 0",
        "body": "FIXTURE: 1 PDFs, 2 pages\nQuestions: 3 (single=1, multi=1, unanswerable=1)\nPASS: schema, counts, PDF checksums, page bounds and anchors",
        "bodyLabel": "stdout · actual local run",
        "step": 74
      },
      {
        "title": "Validate the public corpus",
        "url": "uv run --locked corpus-benchmark",
        "method": "CLI",
        "status": "Exit 0",
        "body": "FULL CORPUS: 3 PDFs, 366 pages\nQuestions: 30 (single=20, multi=5, unanswerable=5)\nPASS: schema, counts, PDF checksums, page bounds and anchors",
        "bodyLabel": "stdout · actual local run",
        "step": 75
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 17,
      "failures": 0,
      "errors": 0,
      "result": "17 passed",
      "step": 93
    },
    "note": "All original PDFs were downloaded and SHA-256 pinned locally. Every cited anchor was found on its physical page. The reference answers were manually authored; automated anchor checks do not independently prove semantic support or absence. D01-M18 is deferred; no retrieval, model, evaluation score or integration is claimed."
  },
  "review": {
    "id": 96,
    "title": "Learning and confidence checklist",
    "description": "Check only skills you can explain or reproduce independently. These checks are self-assessment, not measured mastery.",
    "items": [
      {
        "id": "credits",
        "label": "I can record exact source filenames and official URLs.",
        "step": 20
      },
      {
        "id": "hash",
        "label": "I can fingerprint and pin a PDF using SHA-256.",
        "step": 26
      },
      {
        "id": "corpus",
        "label": "I can verify actual PDF count and minimum pages.",
        "step": 56
      },
      {
        "id": "single",
        "label": "I can author a question with one supporting PDF page.",
        "step": 33
      },
      {
        "id": "multi",
        "label": "I can require multiple distinct supporting pages.",
        "step": 40
      },
      {
        "id": "absent",
        "label": "I can label an absent fact with null answer and empty evidence.",
        "step": 43
      },
      {
        "id": "jsonl",
        "label": "I can parse one JSON object per dataset line.",
        "step": 60
      },
      {
        "id": "fixture",
        "label": "I can use a tiny real PDF fixture for isolated checks.",
        "step": 74
      },
      {
        "id": "bounds",
        "label": "I can check a one-based physical page against the real PDF.",
        "step": 58
      },
      {
        "id": "anchors",
        "label": "I can verify actual page anchors using normalized text.",
        "step": 59
      },
      {
        "id": "distribution",
        "label": "I can enforce the exact distribution of label categories.",
        "step": 64
      },
      {
        "id": "full",
        "label": "I can run the full benchmark validator.",
        "step": 75
      },
      {
        "id": "tests",
        "label": "I can run automated positive and negative validation tests.",
        "step": 93
      }
    ]
  }
};
