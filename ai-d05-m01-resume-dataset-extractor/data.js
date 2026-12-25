globalThis.MINI_PROJECT = {
  "title": "Resume Dataset and PDF/DOCX Text Extractor",
  "projectId": "ai-d05-m01-resume-dataset-extractor",
  "stack": "Python 3.12 · pypdf · python-docx · pytest",
  "files": [
    "pyproject.toml",
    "src/resume_extract/__init__.py",
    "data/profiles.tsv",
    "data/jd-data-engineer.txt",
    "data/jd-backend-developer.txt",
    "evals/gold.tsv",
    "evals/manual-fit.tsv",
    "src/resume_extract/fixtures.py",
    "src/resume_extract/extract.py",
    "src/resume_extract/cli.py",
    "tests/test_extract.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — turn local resumes into evidence",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Read local PDF/DOCX files without losing document provenance.",
    "mentor": [
      "Build a local Python tool that generates 20 fictional resumes and extracts PDF and DOCX text with traceable page, paragraph and table evidence. Flag scanned, blank, corrupt and layout-sensitive documents instead of guessing text.",
      "Python 3.12, uv, Bash or Git Bash. Reuse D01-M21 package and D01-M22 typed-record concepts. Clone the full repository; D02-M02 page-aware ingestion 0.1.0 is now available and reused via uv sibling dependencies (commit a8e581c). Initial installation uses the package registry; extraction stays local. No API keys or OCR. The browser is a static source replay."
    ],
    "check": "Why keep the raw evidence as well as normalized text?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Resume Dataset and PDF/DOCX Text Extractor",
      "description": "Build a local Python tool that generates 20 fictional resumes and extracts PDF and DOCX text with traceable page, paragraph and table evidence. Flag scanned, blank, corrupt and layout-sensitive documents instead of guessing text.",
      "flow": [
        {
          "label": "Synthetic resumes",
          "detail": "20 PDF/DOCX files + 5 edge cases"
        },
        {
          "label": "Format-specific reader",
          "detail": "pypdf or python-docx"
        },
        {
          "label": "Evidence units",
          "detail": "Page/paragraph/table locator + raw/normalized text"
        },
        {
          "label": "Structured result",
          "detail": "JSON output: ok, review or invalid"
        }
      ],
      "examples": [
        {
          "request": "Inspect R01.pdf",
          "status": "ok",
          "body": "page:1 · Title: Python Developer"
        },
        {
          "request": "Inspect scanned.pdf",
          "status": "invalid",
          "body": "image_only_or_scanned · no extractable text"
        }
      ],
      "prerequisites": "Python 3.12, uv, Bash or Git Bash. Reuse D01-M21 package and D01-M22 typed-record concepts. Clone the full repository; D02-M02 page-aware ingestion 0.1.0 is now available and reused via uv sibling dependencies (commit a8e581c). Initial installation uses the package registry; extraction stays local. No API keys or OCR. The browser is a static source replay.",
      "roadmap": [
        "Create a locked Python package.",
        "Author synthetic profiles, job descriptions and independent reference labels.",
        "Generate normal PDF/DOCX and failure fixtures.",
        "Extract and normalize text with stable evidence locators.",
        "Run installed CLI and verify the real files and automated tests."
      ],
      "concepts": [
        {
          "name": "Synthetic fixture",
          "description": "A completely fictional document with known content for a repeatable test."
        },
        {
          "name": "PDF text layer",
          "description": "Selectable characters stored in a PDF rather than pixels."
        },
        {
          "name": "DOCX paragraph",
          "description": "A text block in a Word file; table cells can also hold paragraphs."
        },
        {
          "name": "Normalization",
          "description": "Consistent whitespace and bullet display without changing the raw text."
        },
        {
          "name": "Evidence locator",
          "description": "An identifier of the page, paragraph or table cell containing text."
        },
        {
          "name": "OCR",
          "description": "Recognizing text from pixels; not implemented in this lesson."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner–intermediate · Agentic AI 05",
          "Local document ingestion, no model calls."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Typed records, filesystem and CLI."
        ],
        [
          "Reading libraries",
          "pypdf 6.21.4 · python-docx 1.2.0",
          "Read actual PDF pages and Word paragraphs/tables."
        ],
        [
          "Upstream package",
          "page-aware-ingestion 0.1.0",
          "Reuse the actual Day 02 page reader and status contract."
        ],
        [
          "Fixture tools",
          "ReportLab 4.4.10 · Pillow 13.0.0",
          "Generate controlled PDFs and embedded raster scan."
        ],
        [
          "XML handling",
          "lxml 6.2.1",
          "Handle malformed Word XML."
        ],
        [
          "Build tool",
          "uv 0.13.15 · setuptools 80.9.0",
          "Install exact locked dependencies."
        ],
        [
          "Testing",
          "pytest 8.3.5",
          "Verify real synthetic documents and failures."
        ],
        [
          "Infrastructure",
          "Local filesystem",
          "No paid service or external inference."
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
        "Start in the practice checkout of Mini-Projects with the Day 02 sibling packages available. Check your current directory before constructing this project in a separate folder."
      ],
      "check": "What does pwd print?",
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
        "Now isolate the resume extractor from earlier exercises. A separate folder allows its dependencies, source, generated synthetic documents and tests to stay independent."
      ],
      "check": "Why isolate this project?",
      "links": [
        1
      ],
      "command": "mkdir -p ai-d05-m01-resume-dataset-extractor/project",
      "output": "Expected: project directory exists.",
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
        "The directory exists but your shell still points to its parent. Move into the project before defining relative paths for data and source files."
      ],
      "check": "What does cd change?",
      "links": [
        2
      ],
      "command": "cd ai-d05-m01-resume-dataset-extractor/project",
      "output": "Expected: shell is inside the project directory.",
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
        "Before writing any Python files, check the interpreter version. This exercise targets Python 3.12 so environment resolution and typed data behavior remain consistent."
      ],
      "check": "Why check Python first?",
      "links": [
        3
      ],
      "command": "python --version",
      "output": "Python 3.12.16",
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
        "Python is ready. Check uv, the package environment manager that installs exact locked versions so the same document libraries and tests can be reproduced."
      ],
      "check": "What does uv manage?",
      "links": [
        4
      ],
      "command": "uv --version",
      "output": "uv 0.13.15",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Open an editor (optional)",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Open an editor (optional)",
      "mentor": [
        "We have the required terminal tools. Optionally open the folder in a code editor so you can save each source change as the lesson progresses."
      ],
      "check": "What does the dot in code . mean?",
      "links": [
        5
      ],
      "command": "code .",
      "output": "Expected: editor opens the current folder if VS Code is installed.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create empty pyproject.toml",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty pyproject.toml",
      "mentor": [
        "The parent directory is ready for pyproject.toml. Create the empty file first so the replay separates the filesystem action from its actual source content."
      ],
      "check": "What does touch create at pyproject.toml?",
      "links": [
        6
      ],
      "command": "touch pyproject.toml",
      "output": "Expected: empty file created.",
      "focus": null,
      "eventId": "file:pyproject.toml"
    },
    {
      "id": 8,
      "title": "Choose a build backend",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Choose a build backend",
      "mentor": [
        "Begin the package metadata with the same pinned setuptools build backend used in the earlier Python foundation. This enables installing our own local command."
      ],
      "check": "Why specify a build backend?",
      "links": [
        7
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:8"
    },
    {
      "id": 9,
      "title": "Name the Python package",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-extract\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\n",
      "highlight": [
        [
          5,
          8
        ]
      ],
      "goal": "Name the Python package",
      "mentor": [
        "The build backend is selected. Declare the distribution name, version and supported interpreter before installing anything, so the environment can enforce compatibility."
      ],
      "check": "What is a package version?",
      "links": [
        8
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:9"
    },
    {
      "id": 10,
      "title": "Pin document libraries",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-extract\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"pypdf==6.21.4\",\n    \"python-docx==1.2.0\",\n    \"reportlab==4.4.10\",\n",
      "highlight": [
        [
          9,
          12
        ]
      ],
      "goal": "Pin document libraries",
      "mentor": [
        "Now add the document-specific dependencies. PDF and Word libraries read real files, while ReportLab creates controlled synthetic PDFs without sourcing anyone’s personal resume."
      ],
      "check": "Why use separate reading and writing libraries?",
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
      "title": "Pin image, XML and earlier ingestion dependencies",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-extract\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"pypdf==6.21.4\",\n    \"python-docx==1.2.0\",\n    \"reportlab==4.4.10\",\n    \"pillow==13.0.0\",\n    \"lxml==6.2.1\",\n    \"page-aware-ingestion==0.1.0\",\n]\n",
      "highlight": [
        [
          13,
          16
        ]
      ],
      "goal": "Pin image, XML and earlier ingestion dependencies",
      "mentor": [
        "The generator embeds raster images and handles Word XML failures. Pin those dependencies and explicitly reuse the previously implemented Day 02 page-ingestion package instead of rewriting it."
      ],
      "check": "Why pin Pillow directly?",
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
      "title": "Register the console command",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-extract\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"pypdf==6.21.4\",\n    \"python-docx==1.2.0\",\n    \"reportlab==4.4.10\",\n    \"pillow==13.0.0\",\n    \"lxml==6.2.1\",\n    \"page-aware-ingestion==0.1.0\",\n]\n\n[project.scripts]\nresume-extract = \"resume_extract.cli:main\"\n",
      "highlight": [
        [
          18,
          19
        ]
      ],
      "goal": "Register the console command",
      "mentor": [
        "With dependencies listed, expose a console entry point. Installing the package will make resume-extract available independently of the source directory or a modified import path."
      ],
      "check": "Where does resume-extract dispatch?",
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
      "title": "Configure source discovery",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-extract\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"pypdf==6.21.4\",\n    \"python-docx==1.2.0\",\n    \"reportlab==4.4.10\",\n    \"pillow==13.0.0\",\n    \"lxml==6.2.1\",\n    \"page-aware-ingestion==0.1.0\",\n]\n\n[project.scripts]\nresume-extract = \"resume_extract.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "highlight": [
        [
          21,
          22
        ]
      ],
      "goal": "Configure source discovery",
      "mentor": [
        "Tell setuptools where importable modules live using the src layout. This keeps installation predictable and ensures tests use the installed package rather than an accidental source import."
      ],
      "check": "Why use the src layout?",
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
      "title": "Reuse the actual Day 02 packages",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-extract\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"pypdf==6.21.4\",\n    \"python-docx==1.2.0\",\n    \"reportlab==4.4.10\",\n    \"pillow==13.0.0\",\n    \"lxml==6.2.1\",\n    \"page-aware-ingestion==0.1.0\",\n]\n\n[project.scripts]\nresume-extract = \"resume_extract.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\npage-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n",
      "highlight": [
        [
          24,
          26
        ]
      ],
      "goal": "Reuse the actual Day 02 packages",
      "mentor": [
        "The local dependency has a pinned version, and its source is already available in this repository. Point uv to the existing packages without copying their implementations."
      ],
      "check": "How does uv find the earlier package code?",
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
      "title": "Pin the test runner",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-extract\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"pypdf==6.21.4\",\n    \"python-docx==1.2.0\",\n    \"reportlab==4.4.10\",\n    \"pillow==13.0.0\",\n    \"lxml==6.2.1\",\n    \"page-aware-ingestion==0.1.0\",\n]\n\n[project.scripts]\nresume-extract = \"resume_extract.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\npage-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          28,
          29
        ]
      ],
      "goal": "Pin the test runner",
      "mentor": [
        "With the real upstream packages wired into the environment, declare pytest in the development group. The learner can now run repeatable verification alongside the application."
      ],
      "check": "Why separate pytest from runtime dependencies?",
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
      "title": "Create src/resume_extract",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create src/resume_extract",
      "mentor": [
        "Prepare the src/resume_extract directory before adding files. Keeping related material together makes the actual project tree easier to inspect and test."
      ],
      "check": "Why create src/resume_extract before its files?",
      "links": [
        15
      ],
      "command": "mkdir -p src/resume_extract",
      "output": "Expected: directory exists.",
      "focus": null,
      "eventId": "step:16"
    },
    {
      "id": 17,
      "title": "Create empty src/resume_extract/__init__.py",
      "phase": "Package foundations",
      "path": "src/resume_extract/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty src/resume_extract/__init__.py",
      "mentor": [
        "The parent directory is ready for __init__.py. Create the empty file first so the replay separates the filesystem action from its actual source content."
      ],
      "check": "What does touch create at src/resume_extract/__init__.py?",
      "links": [
        16
      ],
      "command": "touch src/resume_extract/__init__.py",
      "output": "Expected: empty file created.",
      "focus": null,
      "eventId": "file:src/resume_extract/__init__.py"
    },
    {
      "id": 18,
      "title": "Expose the package version",
      "phase": "Package foundations",
      "path": "src/resume_extract/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Expose the package version",
      "mentor": [
        "The package layout is configured. Add the version marker in its initializer so callers and tests can confirm which installed interface they are using."
      ],
      "check": "What happens when a package initializer is imported?",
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
      "title": "Create data",
      "phase": "Design synthetic fixtures",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create data",
      "mentor": [
        "Prepare the data directory before adding files. Keeping related material together makes the actual project tree easier to inspect and test."
      ],
      "check": "Why create data before its files?",
      "links": [
        18
      ],
      "command": "mkdir -p data",
      "output": "Expected: directory exists.",
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Create empty data/profiles.tsv",
      "phase": "Design synthetic fixtures",
      "path": "data/profiles.tsv",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty data/profiles.tsv",
      "mentor": [
        "The parent directory is ready for profiles.tsv. Create the empty file first so the replay separates the filesystem action from its actual source content."
      ],
      "check": "What does touch create at data/profiles.tsv?",
      "links": [
        19
      ],
      "command": "touch data/profiles.tsv",
      "output": "Expected: empty file created.",
      "focus": null,
      "eventId": "file:data/profiles.tsv"
    },
    {
      "id": 21,
      "title": "Define synthetic profiles columns",
      "phase": "Design synthetic fixtures",
      "path": "data/profiles.tsv",
      "snapshot": "id\tlevel\ttitle\tcompany\tstart\tend\tskills\tformat\tlayout\tbullet\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Define synthetic profiles columns",
      "mentor": [
        "Prepare the tab-separated synthetic profiles schema before entering records. Named columns make the dataset easy to read by hand and parse consistently in Python."
      ],
      "check": "Why use named columns for synthetic profiles?",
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
      "title": "Author synthetic profiles R01–R05",
      "phase": "Design synthetic fixtures",
      "path": "data/profiles.tsv",
      "snapshot": "id\tlevel\ttitle\tcompany\tstart\tend\tskills\tformat\tlayout\tbullet\nR01\tJunior\tPython Developer\tExample Studio\t2024-01\t2025-06\tPython;SQL\tpdf\tsingle\tBuilt a local inventory query tool.\nR02\tMid\tData Engineer\tDemo Pipeline Co\t2021-03\t2025-04\tPython;SQL;Docker\tdocx\tsingle\tMaintained batch data pipelines.\nR03\tSenior\tBackend Engineer\tSample Systems\t2018-02\t2025-11\tPython;REST;Docker\tpdf\tmultipage\tBuilt documented HTTP services.\nR04\tJunior\tWeb Developer\tExample Web\t2024-07\t2025-12\tJavaScript;HTML\tdocx\tsingle\tMaintained static pages.\nR05\tMid\tAnalytics Engineer\tDemo Metrics\t2022-01\t2025-09\tSQL;Python;Pandas\tpdf\tcolumns\tCreated reproducible reports.\n",
      "highlight": [
        [
          2,
          6
        ]
      ],
      "goal": "Author synthetic profiles R01–R05",
      "mentor": [
        "Add reference rows R01 through R05 using the declared schema. Each row stays independent and traceable to its fictional document for deterministic verification."
      ],
      "check": "What identifies synthetic profiles entries R01 through R05?",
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
      "title": "Author synthetic profiles R06–R10",
      "phase": "Design synthetic fixtures",
      "path": "data/profiles.tsv",
      "snapshot": "id\tlevel\ttitle\tcompany\tstart\tend\tskills\tformat\tlayout\tbullet\nR01\tJunior\tPython Developer\tExample Studio\t2024-01\t2025-06\tPython;SQL\tpdf\tsingle\tBuilt a local inventory query tool.\nR02\tMid\tData Engineer\tDemo Pipeline Co\t2021-03\t2025-04\tPython;SQL;Docker\tdocx\tsingle\tMaintained batch data pipelines.\nR03\tSenior\tBackend Engineer\tSample Systems\t2018-02\t2025-11\tPython;REST;Docker\tpdf\tmultipage\tBuilt documented HTTP services.\nR04\tJunior\tWeb Developer\tExample Web\t2024-07\t2025-12\tJavaScript;HTML\tdocx\tsingle\tMaintained static pages.\nR05\tMid\tAnalytics Engineer\tDemo Metrics\t2022-01\t2025-09\tSQL;Python;Pandas\tpdf\tcolumns\tCreated reproducible reports.\nR06\tSenior\tPlatform Engineer\tSample Platform\t2017-06\t2025-06\tDocker;Kubernetes;Python\tdocx\ttable\tAutomated local service deployment.\nR07\tJunior\tData Analyst\tExample Analytics\t2024-02\t2025-08\tExcel;SQL\tpdf\tsingle\tChecked monthly data quality.\nR08\tMid\tBackend Developer\tDemo APIs\t2021-10\t2025-10\tPython;REST;SQL\tdocx\tsingle\tImplemented validation and endpoints.\nR09\tSenior\tData Engineer\tSample Data\t2016-09\t2025-12\tPython;SQL;Docker;Pandas\tpdf\tcolumns\tDesigned reliable import pipelines.\nR10\tJunior\tTest Engineer\tExample QA\t2024-06\t2025-09\tPython;pytest\tdocx\tsingle\tWrote regression tests.\n",
      "highlight": [
        [
          7,
          11
        ]
      ],
      "goal": "Author synthetic profiles R06–R10",
      "mentor": [
        "Add reference rows R06 through R10 using the declared schema. Each row stays independent and traceable to its fictional document for deterministic verification."
      ],
      "check": "What identifies synthetic profiles entries R06 through R10?",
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
      "title": "Author synthetic profiles R11–R15",
      "phase": "Design synthetic fixtures",
      "path": "data/profiles.tsv",
      "snapshot": "id\tlevel\ttitle\tcompany\tstart\tend\tskills\tformat\tlayout\tbullet\nR01\tJunior\tPython Developer\tExample Studio\t2024-01\t2025-06\tPython;SQL\tpdf\tsingle\tBuilt a local inventory query tool.\nR02\tMid\tData Engineer\tDemo Pipeline Co\t2021-03\t2025-04\tPython;SQL;Docker\tdocx\tsingle\tMaintained batch data pipelines.\nR03\tSenior\tBackend Engineer\tSample Systems\t2018-02\t2025-11\tPython;REST;Docker\tpdf\tmultipage\tBuilt documented HTTP services.\nR04\tJunior\tWeb Developer\tExample Web\t2024-07\t2025-12\tJavaScript;HTML\tdocx\tsingle\tMaintained static pages.\nR05\tMid\tAnalytics Engineer\tDemo Metrics\t2022-01\t2025-09\tSQL;Python;Pandas\tpdf\tcolumns\tCreated reproducible reports.\nR06\tSenior\tPlatform Engineer\tSample Platform\t2017-06\t2025-06\tDocker;Kubernetes;Python\tdocx\ttable\tAutomated local service deployment.\nR07\tJunior\tData Analyst\tExample Analytics\t2024-02\t2025-08\tExcel;SQL\tpdf\tsingle\tChecked monthly data quality.\nR08\tMid\tBackend Developer\tDemo APIs\t2021-10\t2025-10\tPython;REST;SQL\tdocx\tsingle\tImplemented validation and endpoints.\nR09\tSenior\tData Engineer\tSample Data\t2016-09\t2025-12\tPython;SQL;Docker;Pandas\tpdf\tcolumns\tDesigned reliable import pipelines.\nR10\tJunior\tTest Engineer\tExample QA\t2024-06\t2025-09\tPython;pytest\tdocx\tsingle\tWrote regression tests.\nR11\tMid\tSoftware Engineer\tDemo Software\t2020-05\t2025-05\tJava;SQL;REST\tpdf\tsingle\tMaintained REST clients.\nR12\tSenior\tResearch Engineer\tSample Research\t2017-04\t2025-03\tPython;Pandas;SQL\tdocx\ttable\tReproduced experiment reports.\nR13\tJunior\tSupport Developer\tExample Support\t2024-09\t2025-09\tBash;Python\tpdf\tsingle\tCreated local diagnostic scripts.\nR14\tMid\tFrontend Engineer\tDemo Interfaces\t2021-09\t2025-11\tJavaScript;REST;CSS\tdocx\tsingle\tBuilt accessible web forms.\nR15\tSenior\tDatabase Engineer\tSample Storage\t2015-08\t2025-08\tSQL;Docker;Bash\tpdf\tsingle\tMaintained migration scripts.\n",
      "highlight": [
        [
          12,
          16
        ]
      ],
      "goal": "Author synthetic profiles R11–R15",
      "mentor": [
        "Add reference rows R11 through R15 using the declared schema. Each row stays independent and traceable to its fictional document for deterministic verification."
      ],
      "check": "What identifies synthetic profiles entries R11 through R15?",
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
      "title": "Author synthetic profiles R16–R20",
      "phase": "Design synthetic fixtures",
      "path": "data/profiles.tsv",
      "snapshot": "id\tlevel\ttitle\tcompany\tstart\tend\tskills\tformat\tlayout\tbullet\nR01\tJunior\tPython Developer\tExample Studio\t2024-01\t2025-06\tPython;SQL\tpdf\tsingle\tBuilt a local inventory query tool.\nR02\tMid\tData Engineer\tDemo Pipeline Co\t2021-03\t2025-04\tPython;SQL;Docker\tdocx\tsingle\tMaintained batch data pipelines.\nR03\tSenior\tBackend Engineer\tSample Systems\t2018-02\t2025-11\tPython;REST;Docker\tpdf\tmultipage\tBuilt documented HTTP services.\nR04\tJunior\tWeb Developer\tExample Web\t2024-07\t2025-12\tJavaScript;HTML\tdocx\tsingle\tMaintained static pages.\nR05\tMid\tAnalytics Engineer\tDemo Metrics\t2022-01\t2025-09\tSQL;Python;Pandas\tpdf\tcolumns\tCreated reproducible reports.\nR06\tSenior\tPlatform Engineer\tSample Platform\t2017-06\t2025-06\tDocker;Kubernetes;Python\tdocx\ttable\tAutomated local service deployment.\nR07\tJunior\tData Analyst\tExample Analytics\t2024-02\t2025-08\tExcel;SQL\tpdf\tsingle\tChecked monthly data quality.\nR08\tMid\tBackend Developer\tDemo APIs\t2021-10\t2025-10\tPython;REST;SQL\tdocx\tsingle\tImplemented validation and endpoints.\nR09\tSenior\tData Engineer\tSample Data\t2016-09\t2025-12\tPython;SQL;Docker;Pandas\tpdf\tcolumns\tDesigned reliable import pipelines.\nR10\tJunior\tTest Engineer\tExample QA\t2024-06\t2025-09\tPython;pytest\tdocx\tsingle\tWrote regression tests.\nR11\tMid\tSoftware Engineer\tDemo Software\t2020-05\t2025-05\tJava;SQL;REST\tpdf\tsingle\tMaintained REST clients.\nR12\tSenior\tResearch Engineer\tSample Research\t2017-04\t2025-03\tPython;Pandas;SQL\tdocx\ttable\tReproduced experiment reports.\nR13\tJunior\tSupport Developer\tExample Support\t2024-09\t2025-09\tBash;Python\tpdf\tsingle\tCreated local diagnostic scripts.\nR14\tMid\tFrontend Engineer\tDemo Interfaces\t2021-09\t2025-11\tJavaScript;REST;CSS\tdocx\tsingle\tBuilt accessible web forms.\nR15\tSenior\tDatabase Engineer\tSample Storage\t2015-08\t2025-08\tSQL;Docker;Bash\tpdf\tsingle\tMaintained migration scripts.\nR16\tJunior\tResearch Assistant\tExample Lab\t2024-08\t2025-12\tPython;Pandas\tdocx\tsingle\tCleaned synthetic experiment data.\nR17\tMid\tIntegration Engineer\tDemo Connect\t2021-02\t2025-10\tPython;REST;Docker\tpdf\tcolumns\tConnected internal services.\nR18\tSenior\tSRE\tSample Reliability\t2016-03\t2025-07\tDocker;Bash;Kubernetes\tdocx\ttable\tImproved service runbooks.\nR19\tJunior\tSQL Developer\tExample Queries\t2024-03\t2025-08\tSQL;Git\tpdf\tsingle\tReviewed query examples.\nR20\tMid\tML Engineer\tDemo Models\t2020-11\t2025-12\tPython;Pandas;Docker\tdocx\tsingle\tTested local model workflows.\n",
      "highlight": [
        [
          17,
          21
        ]
      ],
      "goal": "Author synthetic profiles R16–R20",
      "mentor": [
        "Add reference rows R16 through R20 using the declared schema. Each row stays independent and traceable to its fictional document for deterministic verification."
      ],
      "check": "What identifies synthetic profiles entries R16 through R20?",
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
      "title": "Create empty data/jd-data-engineer.txt",
      "phase": "Design synthetic fixtures",
      "path": "data/jd-data-engineer.txt",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty data/jd-data-engineer.txt",
      "mentor": [
        "The parent directory is ready for jd-data-engineer.txt. Create the empty file first so the replay separates the filesystem action from its actual source content."
      ],
      "check": "What does touch create at data/jd-data-engineer.txt?",
      "links": [
        25
      ],
      "command": "touch data/jd-data-engineer.txt",
      "output": "Expected: empty file created.",
      "focus": null,
      "eventId": "file:data/jd-data-engineer.txt"
    },
    {
      "id": 27,
      "title": "Author the Data Engineer JD",
      "phase": "Design synthetic fixtures",
      "path": "data/jd-data-engineer.txt",
      "snapshot": "SYNTHETIC JOB DESCRIPTION — Data Engineer\nRequired: Python and SQL.\nPreferred: Docker and Pandas.\nResponsibilities: Maintain reliable batch data pipelines and document data quality.\nNo minimum years specified. Practice fixture only; not a real vacancy.\n",
      "highlight": [
        [
          1,
          5
        ]
      ],
      "goal": "Author the Data Engineer JD",
      "mentor": [
        "Create a fictional Data Engineer posting with explicit requirements and preferences. These documents are benchmark inputs for later matching, not live job advertisements or inferred qualifications."
      ],
      "check": "Which skills does the Data Engineer fixture require?",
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
      "title": "Create empty data/jd-backend-developer.txt",
      "phase": "Design synthetic fixtures",
      "path": "data/jd-backend-developer.txt",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty data/jd-backend-developer.txt",
      "mentor": [
        "The parent directory is ready for jd-backend-developer.txt. Create the empty file first so the replay separates the filesystem action from its actual source content."
      ],
      "check": "What does touch create at data/jd-backend-developer.txt?",
      "links": [
        27
      ],
      "command": "touch data/jd-backend-developer.txt",
      "output": "Expected: empty file created.",
      "focus": null,
      "eventId": "file:data/jd-backend-developer.txt"
    },
    {
      "id": 29,
      "title": "Author the Backend Developer JD",
      "phase": "Design synthetic fixtures",
      "path": "data/jd-backend-developer.txt",
      "snapshot": "SYNTHETIC JOB DESCRIPTION — Backend Developer\nRequired: Python and REST.\nPreferred: SQL and Docker.\nResponsibilities: Implement and document HTTP services and validate inputs.\nNo minimum years specified. Practice fixture only; not a real vacancy.\n",
      "highlight": [
        [
          1,
          5
        ]
      ],
      "goal": "Author the Backend Developer JD",
      "mentor": [
        "Create a fictional Backend Developer posting with explicit requirements and preferences. These documents are benchmark inputs for later matching, not live job advertisements or inferred qualifications."
      ],
      "check": "Which skills does the Backend Developer fixture require?",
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
      "title": "Create evals",
      "phase": "Design synthetic fixtures",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create evals",
      "mentor": [
        "Prepare the evals directory before adding files. Keeping related material together makes the actual project tree easier to inspect and test."
      ],
      "check": "Why create evals before its files?",
      "links": [
        29
      ],
      "command": "mkdir -p evals",
      "output": "Expected: directory exists.",
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 31,
      "title": "Create empty evals/gold.tsv",
      "phase": "Design synthetic fixtures",
      "path": "evals/gold.tsv",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty evals/gold.tsv",
      "mentor": [
        "The parent directory is ready for gold.tsv. Create the empty file first so the replay separates the filesystem action from its actual source content."
      ],
      "check": "What does touch create at evals/gold.tsv?",
      "links": [
        30
      ],
      "command": "touch evals/gold.tsv",
      "output": "Expected: empty file created.",
      "focus": null,
      "eventId": "file:evals/gold.tsv"
    },
    {
      "id": 32,
      "title": "Define gold labels columns",
      "phase": "Design synthetic fixtures",
      "path": "evals/gold.tsv",
      "snapshot": "id\ttitle\tcompany\tstart\tend\tskills\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Define gold labels columns",
      "mentor": [
        "Prepare the tab-separated gold labels schema before entering records. Named columns make the dataset easy to read by hand and parse consistently in Python."
      ],
      "check": "Why use named columns for gold labels?",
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
      "title": "Author gold labels R01–R05",
      "phase": "Design synthetic fixtures",
      "path": "evals/gold.tsv",
      "snapshot": "id\ttitle\tcompany\tstart\tend\tskills\nR01\tPython Developer\tExample Studio\t2024-01\t2025-06\tPython;SQL\nR02\tData Engineer\tDemo Pipeline Co\t2021-03\t2025-04\tPython;SQL;Docker\nR03\tBackend Engineer\tSample Systems\t2018-02\t2025-11\tPython;REST;Docker\nR04\tWeb Developer\tExample Web\t2024-07\t2025-12\tJavaScript;HTML\nR05\tAnalytics Engineer\tDemo Metrics\t2022-01\t2025-09\tSQL;Python;Pandas\n",
      "highlight": [
        [
          2,
          6
        ]
      ],
      "goal": "Author gold labels R01–R05",
      "mentor": [
        "Add reference rows R01 through R05 using the declared schema. Each row stays independent and traceable to its fictional document for deterministic verification."
      ],
      "check": "What identifies gold labels entries R01 through R05?",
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
      "title": "Author gold labels R06–R10",
      "phase": "Design synthetic fixtures",
      "path": "evals/gold.tsv",
      "snapshot": "id\ttitle\tcompany\tstart\tend\tskills\nR01\tPython Developer\tExample Studio\t2024-01\t2025-06\tPython;SQL\nR02\tData Engineer\tDemo Pipeline Co\t2021-03\t2025-04\tPython;SQL;Docker\nR03\tBackend Engineer\tSample Systems\t2018-02\t2025-11\tPython;REST;Docker\nR04\tWeb Developer\tExample Web\t2024-07\t2025-12\tJavaScript;HTML\nR05\tAnalytics Engineer\tDemo Metrics\t2022-01\t2025-09\tSQL;Python;Pandas\nR06\tPlatform Engineer\tSample Platform\t2017-06\t2025-06\tDocker;Kubernetes;Python\nR07\tData Analyst\tExample Analytics\t2024-02\t2025-08\tExcel;SQL\nR08\tBackend Developer\tDemo APIs\t2021-10\t2025-10\tPython;REST;SQL\nR09\tData Engineer\tSample Data\t2016-09\t2025-12\tPython;SQL;Docker;Pandas\nR10\tTest Engineer\tExample QA\t2024-06\t2025-09\tPython;pytest\n",
      "highlight": [
        [
          7,
          11
        ]
      ],
      "goal": "Author gold labels R06–R10",
      "mentor": [
        "Add reference rows R06 through R10 using the declared schema. Each row stays independent and traceable to its fictional document for deterministic verification."
      ],
      "check": "What identifies gold labels entries R06 through R10?",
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
      "title": "Author gold labels R11–R15",
      "phase": "Design synthetic fixtures",
      "path": "evals/gold.tsv",
      "snapshot": "id\ttitle\tcompany\tstart\tend\tskills\nR01\tPython Developer\tExample Studio\t2024-01\t2025-06\tPython;SQL\nR02\tData Engineer\tDemo Pipeline Co\t2021-03\t2025-04\tPython;SQL;Docker\nR03\tBackend Engineer\tSample Systems\t2018-02\t2025-11\tPython;REST;Docker\nR04\tWeb Developer\tExample Web\t2024-07\t2025-12\tJavaScript;HTML\nR05\tAnalytics Engineer\tDemo Metrics\t2022-01\t2025-09\tSQL;Python;Pandas\nR06\tPlatform Engineer\tSample Platform\t2017-06\t2025-06\tDocker;Kubernetes;Python\nR07\tData Analyst\tExample Analytics\t2024-02\t2025-08\tExcel;SQL\nR08\tBackend Developer\tDemo APIs\t2021-10\t2025-10\tPython;REST;SQL\nR09\tData Engineer\tSample Data\t2016-09\t2025-12\tPython;SQL;Docker;Pandas\nR10\tTest Engineer\tExample QA\t2024-06\t2025-09\tPython;pytest\nR11\tSoftware Engineer\tDemo Software\t2020-05\t2025-05\tJava;SQL;REST\nR12\tResearch Engineer\tSample Research\t2017-04\t2025-03\tPython;Pandas;SQL\nR13\tSupport Developer\tExample Support\t2024-09\t2025-09\tBash;Python\nR14\tFrontend Engineer\tDemo Interfaces\t2021-09\t2025-11\tJavaScript;REST;CSS\nR15\tDatabase Engineer\tSample Storage\t2015-08\t2025-08\tSQL;Docker;Bash\n",
      "highlight": [
        [
          12,
          16
        ]
      ],
      "goal": "Author gold labels R11–R15",
      "mentor": [
        "Add reference rows R11 through R15 using the declared schema. Each row stays independent and traceable to its fictional document for deterministic verification."
      ],
      "check": "What identifies gold labels entries R11 through R15?",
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
      "title": "Create empty evals/manual-fit.tsv",
      "phase": "Design synthetic fixtures",
      "path": "evals/manual-fit.tsv",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty evals/manual-fit.tsv",
      "mentor": [
        "The parent directory is ready for manual-fit.tsv. Create the empty file first so the replay separates the filesystem action from its actual source content."
      ],
      "check": "What does touch create at evals/manual-fit.tsv?",
      "links": [
        35
      ],
      "command": "touch evals/manual-fit.tsv",
      "output": "Expected: empty file created.",
      "focus": null,
      "eventId": "file:evals/manual-fit.tsv"
    },
    {
      "id": 37,
      "title": "Define document-fit order columns",
      "phase": "Design synthetic fixtures",
      "path": "evals/manual-fit.tsv",
      "snapshot": "position\tid\trationale\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Define document-fit order columns",
      "mentor": [
        "Prepare the tab-separated document-fit order schema before entering records. Named columns make the dataset easy to read by hand and parse consistently in Python."
      ],
      "check": "Why use named columns for document-fit order?",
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
      "title": "Author document-fit order R09–R08",
      "phase": "Design synthetic fixtures",
      "path": "evals/manual-fit.tsv",
      "snapshot": "position\tid\trationale\n1\tR09\tBoth required and both preferred skills; documented import pipelines.\n2\tR02\tBoth required plus Docker; specifically maintained batch data pipelines.\n3\tR05\tBoth required plus Pandas; reproducible reporting.\n4\tR12\tBoth required plus Pandas; reproducible experiment reporting.\n5\tR08\tBoth required; backend validation rather than batch pipelines.\n",
      "highlight": [
        [
          2,
          6
        ]
      ],
      "goal": "Author document-fit order R09–R08",
      "mentor": [
        "Add reference rows R09 through R08 using the declared schema. Each row stays independent and traceable to its fictional document for deterministic verification."
      ],
      "check": "What identifies document-fit order entries R09 through R08?",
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
      "title": "Author document-fit order R01–R04",
      "phase": "Design synthetic fixtures",
      "path": "evals/manual-fit.tsv",
      "snapshot": "position\tid\trationale\n1\tR09\tBoth required and both preferred skills; documented import pipelines.\n2\tR02\tBoth required plus Docker; specifically maintained batch data pipelines.\n3\tR05\tBoth required plus Pandas; reproducible reporting.\n4\tR12\tBoth required plus Pandas; reproducible experiment reporting.\n5\tR08\tBoth required; backend validation rather than batch pipelines.\n6\tR01\tBoth required; small inventory query tool.\n7\tR20\tPython plus both preferred skills; SQL not evidenced.\n8\tR15\tSQL plus Docker; Python not evidenced.\n9\tR07\tSQL only among JD skills; monthly data quality.\n10\tR04\tNeither required skill evidenced.\n",
      "highlight": [
        [
          7,
          11
        ]
      ],
      "goal": "Author document-fit order R01–R04",
      "mentor": [
        "Add reference rows R01 through R04 using the declared schema. Each row stays independent and traceable to its fictional document for deterministic verification."
      ],
      "check": "What identifies document-fit order entries R01 through R04?",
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
      "title": "Inspect fixture files",
      "phase": "Design synthetic fixtures",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect fixture files",
      "mentor": [
        "The fixture records and manual references are authored before implementing the extractor. List their directories to confirm the input and benchmark files are separate."
      ],
      "check": "Why keep gold labels outside the extractor?",
      "links": [
        39
      ],
      "command": "ls data evals",
      "output": "Expected: data contains two JD text files and profiles.tsv; evals contains gold.tsv and manual-fit.tsv.",
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Read the benchmark requirements",
      "phase": "Design synthetic fixtures",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Read the benchmark requirements",
      "mentor": [
        "The dataset is ready. Read the first practice job description directly to see the required skills, preferences and responsibility wording used by the reference ordering."
      ],
      "check": "Does the sample JD specify a minimum number of years?",
      "links": [
        40
      ],
      "command": "cat data/jd-data-engineer.txt",
      "output": "SYNTHETIC JOB DESCRIPTION — Data Engineer\nRequired: Python and SQL.\nPreferred: Docker and Pandas.\nResponsibilities: Maintain reliable batch data pipelines and document data quality.\nNo minimum years specified. Practice fixture only; not a real vacancy.",
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Create empty src/resume_extract/fixtures.py",
      "phase": "Generate document files",
      "path": "src/resume_extract/fixtures.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty src/resume_extract/fixtures.py",
      "mentor": [
        "The parent directory is ready for fixtures.py. Create the empty file first so the replay separates the filesystem action from its actual source content."
      ],
      "check": "What does touch create at src/resume_extract/fixtures.py?",
      "links": [
        41
      ],
      "command": "touch src/resume_extract/fixtures.py",
      "output": "Expected: empty file created.",
      "focus": null,
      "eventId": "file:src/resume_extract/fixtures.py"
    },
    {
      "id": 43,
      "title": "Import fixture writing tools",
      "phase": "Generate document files",
      "path": "src/resume_extract/fixtures.py",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import fixture writing tools",
      "mentor": [
        "With our dataset defined, bring in the small set of libraries needed to read tabular records and generate PDF, DOCX and raster fixtures."
      ],
      "check": "Why use a reproducible fixture generator?",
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
      "title": "Read authored profile rows",
      "phase": "Generate document files",
      "path": "src/resume_extract/fixtures.py",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n",
      "highlight": [
        [
          11,
          13
        ]
      ],
      "goal": "Read authored profile rows",
      "mentor": [
        "Now turn the TSV into dictionaries using its header row. The source records retain their field names and can drive both PDF and DOCX generation."
      ],
      "check": "How does DictReader identify columns?",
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
      "title": "Render resume identity and dates",
      "phase": "Generate document files",
      "path": "src/resume_extract/fixtures.py",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n",
      "highlight": [
        [
          16,
          21
        ]
      ],
      "goal": "Render resume identity and dates",
      "mentor": [
        "Each profile dictionary contains the expected facts. Format those values as human-readable lines with an explicitly synthetic identifier, keeping dates and skills unchanged."
      ],
      "check": "Why label each document synthetic?",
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
      "title": "Render skills and accomplishments",
      "phase": "Generate document files",
      "path": "src/resume_extract/fixtures.py",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n        \"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),\n        \"• \" + row[\"bullet\"],\n    ]\n",
      "highlight": [
        [
          22,
          24
        ]
      ],
      "goal": "Render skills and accomplishments",
      "mentor": [
        "The first lines identify the fictional role and dates. Add its exact listed skills and authored bullet so the reference text remains recoverable by the extractor."
      ],
      "check": "How are semicolon-separated skills shown in the document?",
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
      "title": "Create PDF canvas and page breaks",
      "phase": "Generate document files",
      "path": "src/resume_extract/fixtures.py",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n        \"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),\n        \"• \" + row[\"bullet\"],\n    ]\n\n\ndef write_pdf(path: Path, lines: list[str], layout: str = \"single\") -> None:\n    pdf = canvas.Canvas(str(path), invariant=1)\n    for index, line in enumerate(lines):\n        if layout == \"multipage\" and index == 4:\n            pdf.showPage()\n",
      "highlight": [
        [
          27,
          31
        ]
      ],
      "goal": "Create PDF canvas and page breaks",
      "mentor": [
        "With readable lines available, start the PDF writer. Iterate through them and switch to a second page for the designated multi-page fixture when appropriate."
      ],
      "check": "What does showPage do?",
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
      "title": "Place and save PDF text",
      "phase": "Generate document files",
      "path": "src/resume_extract/fixtures.py",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n        \"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),\n        \"• \" + row[\"bullet\"],\n    ]\n\n\ndef write_pdf(path: Path, lines: list[str], layout: str = \"single\") -> None:\n    pdf = canvas.Canvas(str(path), invariant=1)\n    for index, line in enumerate(lines):\n        if layout == \"multipage\" and index == 4:\n            pdf.showPage()\n        if layout == \"columns\" and index >= 4:\n            x, y = 310, 750 - (index - 4) * 40\n        else:\n            x, y = 42, 790 - index * 40\n        pdf.drawString(x, y, line.replace(\"•\", \"-\"))\n    pdf.showPage()\n    pdf.save()\n",
      "highlight": [
        [
          32,
          38
        ]
      ],
      "goal": "Place and save PDF text",
      "mentor": [
        "The writer can create multiple pages. Place the last two lines in a second column when requested, otherwise use the left margin, then save."
      ],
      "check": "Why test two-column PDFs explicitly?",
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
      "title": "Create Word paragraphs",
      "phase": "Generate document files",
      "path": "src/resume_extract/fixtures.py",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n        \"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),\n        \"• \" + row[\"bullet\"],\n    ]\n\n\ndef write_pdf(path: Path, lines: list[str], layout: str = \"single\") -> None:\n    pdf = canvas.Canvas(str(path), invariant=1)\n    for index, line in enumerate(lines):\n        if layout == \"multipage\" and index == 4:\n            pdf.showPage()\n        if layout == \"columns\" and index >= 4:\n            x, y = 310, 750 - (index - 4) * 40\n        else:\n            x, y = 42, 790 - index * 40\n        pdf.drawString(x, y, line.replace(\"•\", \"-\"))\n    pdf.showPage()\n    pdf.save()\n\n\ndef write_docx(path: Path, lines: list[str], table: bool = False) -> None:\n    doc = Document()\n    for line in lines[:4] if table else lines:\n        doc.add_paragraph(line)\n",
      "highlight": [
        [
          41,
          44
        ]
      ],
      "goal": "Create Word paragraphs",
      "mentor": [
        "PDFs are generated from positioned text. Word documents instead contain ordered paragraphs, which provide a natural text unit that can later receive a stable locator."
      ],
      "check": "What is a DOCX paragraph?",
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
      "title": "Generate a table layout",
      "phase": "Generate document files",
      "path": "src/resume_extract/fixtures.py",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n        \"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),\n        \"• \" + row[\"bullet\"],\n    ]\n\n\ndef write_pdf(path: Path, lines: list[str], layout: str = \"single\") -> None:\n    pdf = canvas.Canvas(str(path), invariant=1)\n    for index, line in enumerate(lines):\n        if layout == \"multipage\" and index == 4:\n            pdf.showPage()\n        if layout == \"columns\" and index >= 4:\n            x, y = 310, 750 - (index - 4) * 40\n        else:\n            x, y = 42, 790 - index * 40\n        pdf.drawString(x, y, line.replace(\"•\", \"-\"))\n    pdf.showPage()\n    pdf.save()\n\n\ndef write_docx(path: Path, lines: list[str], table: bool = False) -> None:\n    doc = Document()\n    for line in lines[:4] if table else lines:\n        doc.add_paragraph(line)\n    if table:\n        cells = doc.add_table(rows=1, cols=2).rows[0].cells\n        for cell, line in zip(cells, lines[4:]):\n            cell.text = line\n    doc.save(path)\n",
      "highlight": [
        [
          45,
          49
        ]
      ],
      "goal": "Generate a table layout",
      "mentor": [
        "Word paragraphs are ready. For a table fixture, place the last two lines into separate cells so the extractor must handle text within table structures."
      ],
      "check": "Why include Word tables?",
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
      "title": "Prepare empty and scanned fixtures",
      "phase": "Generate document files",
      "path": "src/resume_extract/fixtures.py",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n        \"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),\n        \"• \" + row[\"bullet\"],\n    ]\n\n\ndef write_pdf(path: Path, lines: list[str], layout: str = \"single\") -> None:\n    pdf = canvas.Canvas(str(path), invariant=1)\n    for index, line in enumerate(lines):\n        if layout == \"multipage\" and index == 4:\n            pdf.showPage()\n        if layout == \"columns\" and index >= 4:\n            x, y = 310, 750 - (index - 4) * 40\n        else:\n            x, y = 42, 790 - index * 40\n        pdf.drawString(x, y, line.replace(\"•\", \"-\"))\n    pdf.showPage()\n    pdf.save()\n\n\ndef write_docx(path: Path, lines: list[str], table: bool = False) -> None:\n    doc = Document()\n    for line in lines[:4] if table else lines:\n        doc.add_paragraph(line)\n    if table:\n        cells = doc.add_table(rows=1, cols=2).rows[0].cells\n        for cell, line in zip(cells, lines[4:]):\n            cell.text = line\n    doc.save(path)\n\n\ndef write_edge_cases(folder: Path) -> None:\n    write_pdf(folder / \"blank.pdf\", [])\n    write_docx(folder / \"empty.docx\", [])\n    image = Image.new(\"RGB\", (320, 80), \"white\")\n    ImageDraw.Draw(image).text((12, 28), \"Synthetic scanned text\", fill=\"black\")\n",
      "highlight": [
        [
          52,
          56
        ]
      ],
      "goal": "Prepare empty and scanned fixtures",
      "mentor": [
        "Normal documents are not enough to test the ingestion boundary. Create intentionally empty examples and draw a small raster image carrying text without a selectable text layer."
      ],
      "check": "Why create a real image-only fixture?",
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
      "title": "Finish scan and corrupt documents",
      "phase": "Generate document files",
      "path": "src/resume_extract/fixtures.py",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n        \"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),\n        \"• \" + row[\"bullet\"],\n    ]\n\n\ndef write_pdf(path: Path, lines: list[str], layout: str = \"single\") -> None:\n    pdf = canvas.Canvas(str(path), invariant=1)\n    for index, line in enumerate(lines):\n        if layout == \"multipage\" and index == 4:\n            pdf.showPage()\n        if layout == \"columns\" and index >= 4:\n            x, y = 310, 750 - (index - 4) * 40\n        else:\n            x, y = 42, 790 - index * 40\n        pdf.drawString(x, y, line.replace(\"•\", \"-\"))\n    pdf.showPage()\n    pdf.save()\n\n\ndef write_docx(path: Path, lines: list[str], table: bool = False) -> None:\n    doc = Document()\n    for line in lines[:4] if table else lines:\n        doc.add_paragraph(line)\n    if table:\n        cells = doc.add_table(rows=1, cols=2).rows[0].cells\n        for cell, line in zip(cells, lines[4:]):\n            cell.text = line\n    doc.save(path)\n\n\ndef write_edge_cases(folder: Path) -> None:\n    write_pdf(folder / \"blank.pdf\", [])\n    write_docx(folder / \"empty.docx\", [])\n    image = Image.new(\"RGB\", (320, 80), \"white\")\n    ImageDraw.Draw(image).text((12, 28), \"Synthetic scanned text\", fill=\"black\")\n    pdf = canvas.Canvas(str(folder / \"scanned.pdf\"), invariant=1)\n    pdf.drawImage(ImageReader(image), 42, 700, width=320, height=80)\n    pdf.showPage()\n    pdf.save()\n    (folder / \"corrupt.pdf\").write_bytes(b\"not a PDF\")\n    (folder / \"corrupt.docx\").write_bytes(b\"not a DOCX\")\n",
      "highlight": [
        [
          57,
          62
        ]
      ],
      "goal": "Finish scan and corrupt documents",
      "mentor": [
        "The raster image is ready. Embed it in a PDF without drawing selectable text, then create deliberately invalid bytes for the two corrupt-file test cases."
      ],
      "check": "What makes the scanned PDF different from a normal PDF?",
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
      "title": "Validate the dataset IDs",
      "phase": "Generate document files",
      "path": "src/resume_extract/fixtures.py",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n        \"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),\n        \"• \" + row[\"bullet\"],\n    ]\n\n\ndef write_pdf(path: Path, lines: list[str], layout: str = \"single\") -> None:\n    pdf = canvas.Canvas(str(path), invariant=1)\n    for index, line in enumerate(lines):\n        if layout == \"multipage\" and index == 4:\n            pdf.showPage()\n        if layout == \"columns\" and index >= 4:\n            x, y = 310, 750 - (index - 4) * 40\n        else:\n            x, y = 42, 790 - index * 40\n        pdf.drawString(x, y, line.replace(\"•\", \"-\"))\n    pdf.showPage()\n    pdf.save()\n\n\ndef write_docx(path: Path, lines: list[str], table: bool = False) -> None:\n    doc = Document()\n    for line in lines[:4] if table else lines:\n        doc.add_paragraph(line)\n    if table:\n        cells = doc.add_table(rows=1, cols=2).rows[0].cells\n        for cell, line in zip(cells, lines[4:]):\n            cell.text = line\n    doc.save(path)\n\n\ndef write_edge_cases(folder: Path) -> None:\n    write_pdf(folder / \"blank.pdf\", [])\n    write_docx(folder / \"empty.docx\", [])\n    image = Image.new(\"RGB\", (320, 80), \"white\")\n    ImageDraw.Draw(image).text((12, 28), \"Synthetic scanned text\", fill=\"black\")\n    pdf = canvas.Canvas(str(folder / \"scanned.pdf\"), invariant=1)\n    pdf.drawImage(ImageReader(image), 42, 700, width=320, height=80)\n    pdf.showPage()\n    pdf.save()\n    (folder / \"corrupt.pdf\").write_bytes(b\"not a PDF\")\n    (folder / \"corrupt.docx\").write_bytes(b\"not a DOCX\")\n\n\ndef generate(profiles: Path, folder: Path) -> int:\n    rows = read_profiles(profiles)\n    required = {\"id\", \"level\", \"title\", \"company\", \"start\", \"end\", \"skills\", \"format\", \"layout\", \"bullet\"}\n    seen = set()\n    for row in rows:\n        if set(row) != required or not all(row.values()):\n            raise ValueError(\"invalid synthetic profile\")\n        if not re.fullmatch(r\"R[0-9]{2,3}\", row[\"id\"]) or row[\"id\"] in seen:\n",
      "highlight": [
        [
          65,
          72
        ]
      ],
      "goal": "Validate the dataset IDs",
      "mentor": [
        "Before creating files, validate every row against the expected fields and reject duplicate or unsafe identifiers. This prevents missing fields or unexpected path components."
      ],
      "check": "Why reject unsafe profile identifiers?",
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
      "title": "Validate formats and create the output folder",
      "phase": "Generate document files",
      "path": "src/resume_extract/fixtures.py",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n        \"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),\n        \"• \" + row[\"bullet\"],\n    ]\n\n\ndef write_pdf(path: Path, lines: list[str], layout: str = \"single\") -> None:\n    pdf = canvas.Canvas(str(path), invariant=1)\n    for index, line in enumerate(lines):\n        if layout == \"multipage\" and index == 4:\n            pdf.showPage()\n        if layout == \"columns\" and index >= 4:\n            x, y = 310, 750 - (index - 4) * 40\n        else:\n            x, y = 42, 790 - index * 40\n        pdf.drawString(x, y, line.replace(\"•\", \"-\"))\n    pdf.showPage()\n    pdf.save()\n\n\ndef write_docx(path: Path, lines: list[str], table: bool = False) -> None:\n    doc = Document()\n    for line in lines[:4] if table else lines:\n        doc.add_paragraph(line)\n    if table:\n        cells = doc.add_table(rows=1, cols=2).rows[0].cells\n        for cell, line in zip(cells, lines[4:]):\n            cell.text = line\n    doc.save(path)\n\n\ndef write_edge_cases(folder: Path) -> None:\n    write_pdf(folder / \"blank.pdf\", [])\n    write_docx(folder / \"empty.docx\", [])\n    image = Image.new(\"RGB\", (320, 80), \"white\")\n    ImageDraw.Draw(image).text((12, 28), \"Synthetic scanned text\", fill=\"black\")\n    pdf = canvas.Canvas(str(folder / \"scanned.pdf\"), invariant=1)\n    pdf.drawImage(ImageReader(image), 42, 700, width=320, height=80)\n    pdf.showPage()\n    pdf.save()\n    (folder / \"corrupt.pdf\").write_bytes(b\"not a PDF\")\n    (folder / \"corrupt.docx\").write_bytes(b\"not a DOCX\")\n\n\ndef generate(profiles: Path, folder: Path) -> int:\n    rows = read_profiles(profiles)\n    required = {\"id\", \"level\", \"title\", \"company\", \"start\", \"end\", \"skills\", \"format\", \"layout\", \"bullet\"}\n    seen = set()\n    for row in rows:\n        if set(row) != required or not all(row.values()):\n            raise ValueError(\"invalid synthetic profile\")\n        if not re.fullmatch(r\"R[0-9]{2,3}\", row[\"id\"]) or row[\"id\"] in seen:\n            raise ValueError(\"invalid or duplicate profile ID\")\n        seen.add(row[\"id\"])\n        layouts = {\"pdf\": {\"single\", \"columns\", \"multipage\"}, \"docx\": {\"single\", \"table\"}}\n        if row[\"layout\"] not in layouts.get(row[\"format\"], set()):\n            raise ValueError(\"invalid format or layout\")\n    folder.mkdir(parents=True, exist_ok=False)\n",
      "highlight": [
        [
          73,
          78
        ]
      ],
      "goal": "Validate formats and create the output folder",
      "mentor": [
        "After checking the identifier, verify the requested document format and its permitted layouts. Create a new output directory only after all profile rows are valid."
      ],
      "check": "Why require a new output directory?",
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
      "title": "Generate the complete corpus",
      "phase": "Generate document files",
      "path": "src/resume_extract/fixtures.py",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n        \"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),\n        \"• \" + row[\"bullet\"],\n    ]\n\n\ndef write_pdf(path: Path, lines: list[str], layout: str = \"single\") -> None:\n    pdf = canvas.Canvas(str(path), invariant=1)\n    for index, line in enumerate(lines):\n        if layout == \"multipage\" and index == 4:\n            pdf.showPage()\n        if layout == \"columns\" and index >= 4:\n            x, y = 310, 750 - (index - 4) * 40\n        else:\n            x, y = 42, 790 - index * 40\n        pdf.drawString(x, y, line.replace(\"•\", \"-\"))\n    pdf.showPage()\n    pdf.save()\n\n\ndef write_docx(path: Path, lines: list[str], table: bool = False) -> None:\n    doc = Document()\n    for line in lines[:4] if table else lines:\n        doc.add_paragraph(line)\n    if table:\n        cells = doc.add_table(rows=1, cols=2).rows[0].cells\n        for cell, line in zip(cells, lines[4:]):\n            cell.text = line\n    doc.save(path)\n\n\ndef write_edge_cases(folder: Path) -> None:\n    write_pdf(folder / \"blank.pdf\", [])\n    write_docx(folder / \"empty.docx\", [])\n    image = Image.new(\"RGB\", (320, 80), \"white\")\n    ImageDraw.Draw(image).text((12, 28), \"Synthetic scanned text\", fill=\"black\")\n    pdf = canvas.Canvas(str(folder / \"scanned.pdf\"), invariant=1)\n    pdf.drawImage(ImageReader(image), 42, 700, width=320, height=80)\n    pdf.showPage()\n    pdf.save()\n    (folder / \"corrupt.pdf\").write_bytes(b\"not a PDF\")\n    (folder / \"corrupt.docx\").write_bytes(b\"not a DOCX\")\n\n\ndef generate(profiles: Path, folder: Path) -> int:\n    rows = read_profiles(profiles)\n    required = {\"id\", \"level\", \"title\", \"company\", \"start\", \"end\", \"skills\", \"format\", \"layout\", \"bullet\"}\n    seen = set()\n    for row in rows:\n        if set(row) != required or not all(row.values()):\n            raise ValueError(\"invalid synthetic profile\")\n        if not re.fullmatch(r\"R[0-9]{2,3}\", row[\"id\"]) or row[\"id\"] in seen:\n            raise ValueError(\"invalid or duplicate profile ID\")\n        seen.add(row[\"id\"])\n        layouts = {\"pdf\": {\"single\", \"columns\", \"multipage\"}, \"docx\": {\"single\", \"table\"}}\n        if row[\"layout\"] not in layouts.get(row[\"format\"], set()):\n            raise ValueError(\"invalid format or layout\")\n    folder.mkdir(parents=True, exist_ok=False)\n    for row in rows:\n        path = folder / f\"{row['id']}.{row['format']}\"\n        lines = resume_lines(row)\n        if row[\"format\"] == \"pdf\":\n            write_pdf(path, lines, row[\"layout\"])\n        else:\n            write_docx(path, lines, row[\"layout\"] == \"table\")\n    write_edge_cases(folder)\n",
      "highlight": [
        [
          79,
          86
        ]
      ],
      "goal": "Generate the complete corpus",
      "mentor": [
        "All records passed validation. Use the requested extension and layout to render each synthetic profile, then add the five edge cases and return the resume count."
      ],
      "check": "Why keep edge cases separate from the resume count?",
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
      "title": "Return the synthetic resume count",
      "phase": "Generate document files",
      "path": "src/resume_extract/fixtures.py",
      "snapshot": "import csv\nimport re\nfrom pathlib import Path\n\nfrom docx import Document\nfrom PIL import Image, ImageDraw\nfrom reportlab.pdfgen import canvas\nfrom reportlab.lib.utils import ImageReader\n\n\ndef read_profiles(path: Path) -> list[dict[str, str]]:\n    with path.open(encoding=\"utf-8\", newline=\"\") as handle:\n        return list(csv.DictReader(handle, delimiter=\"\\t\"))\n\n\ndef resume_lines(row: dict[str, str]) -> list[str]:\n    return [\n        f\"SYNTHETIC RESUME {row['id']} | {row['level']}\",\n        f\"Title: {row['title']}\",\n        f\"Company: {row['company']}\",\n        f\"Dates: {row['start']} to {row['end']}\",\n        \"Skills: \" + \", \".join(row[\"skills\"].split(\";\")),\n        \"• \" + row[\"bullet\"],\n    ]\n\n\ndef write_pdf(path: Path, lines: list[str], layout: str = \"single\") -> None:\n    pdf = canvas.Canvas(str(path), invariant=1)\n    for index, line in enumerate(lines):\n        if layout == \"multipage\" and index == 4:\n            pdf.showPage()\n        if layout == \"columns\" and index >= 4:\n            x, y = 310, 750 - (index - 4) * 40\n        else:\n            x, y = 42, 790 - index * 40\n        pdf.drawString(x, y, line.replace(\"•\", \"-\"))\n    pdf.showPage()\n    pdf.save()\n\n\ndef write_docx(path: Path, lines: list[str], table: bool = False) -> None:\n    doc = Document()\n    for line in lines[:4] if table else lines:\n        doc.add_paragraph(line)\n    if table:\n        cells = doc.add_table(rows=1, cols=2).rows[0].cells\n        for cell, line in zip(cells, lines[4:]):\n            cell.text = line\n    doc.save(path)\n\n\ndef write_edge_cases(folder: Path) -> None:\n    write_pdf(folder / \"blank.pdf\", [])\n    write_docx(folder / \"empty.docx\", [])\n    image = Image.new(\"RGB\", (320, 80), \"white\")\n    ImageDraw.Draw(image).text((12, 28), \"Synthetic scanned text\", fill=\"black\")\n    pdf = canvas.Canvas(str(folder / \"scanned.pdf\"), invariant=1)\n    pdf.drawImage(ImageReader(image), 42, 700, width=320, height=80)\n    pdf.showPage()\n    pdf.save()\n    (folder / \"corrupt.pdf\").write_bytes(b\"not a PDF\")\n    (folder / \"corrupt.docx\").write_bytes(b\"not a DOCX\")\n\n\ndef generate(profiles: Path, folder: Path) -> int:\n    rows = read_profiles(profiles)\n    required = {\"id\", \"level\", \"title\", \"company\", \"start\", \"end\", \"skills\", \"format\", \"layout\", \"bullet\"}\n    seen = set()\n    for row in rows:\n        if set(row) != required or not all(row.values()):\n            raise ValueError(\"invalid synthetic profile\")\n        if not re.fullmatch(r\"R[0-9]{2,3}\", row[\"id\"]) or row[\"id\"] in seen:\n            raise ValueError(\"invalid or duplicate profile ID\")\n        seen.add(row[\"id\"])\n        layouts = {\"pdf\": {\"single\", \"columns\", \"multipage\"}, \"docx\": {\"single\", \"table\"}}\n        if row[\"layout\"] not in layouts.get(row[\"format\"], set()):\n            raise ValueError(\"invalid format or layout\")\n    folder.mkdir(parents=True, exist_ok=False)\n    for row in rows:\n        path = folder / f\"{row['id']}.{row['format']}\"\n        lines = resume_lines(row)\n        if row[\"format\"] == \"pdf\":\n            write_pdf(path, lines, row[\"layout\"])\n        else:\n            write_docx(path, lines, row[\"layout\"] == \"table\")\n    write_edge_cases(folder)\n    return len(rows)\n",
      "highlight": [
        [
          87,
          87
        ]
      ],
      "goal": "Return the synthetic resume count",
      "mentor": [
        "The document files and edge cases are written. Return the count of ordinary synthetic profiles so the command interface can give an honest summary."
      ],
      "check": "What does generate return?",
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
      "title": "Create empty src/resume_extract/extract.py",
      "phase": "Preserve evidence",
      "path": "src/resume_extract/extract.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty src/resume_extract/extract.py",
      "mentor": [
        "The parent directory is ready for extract.py. Create the empty file first so the replay separates the filesystem action from its actual source content."
      ],
      "check": "What does touch create at src/resume_extract/extract.py?",
      "links": [
        56
      ],
      "command": "touch src/resume_extract/extract.py",
      "output": "Expected: empty file created.",
      "focus": null,
      "eventId": "file:src/resume_extract/extract.py"
    },
    {
      "id": 58,
      "title": "Import text and Word reading tools",
      "phase": "Preserve evidence",
      "path": "src/resume_extract/extract.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import text and Word reading tools",
      "mentor": [
        "The fixtures now exist in two document formats. Import building blocks for immutable evidence, paths, whitespace cleanup and Word document structures before implementing reading."
      ],
      "check": "Why distinguish Word paragraphs and tables?",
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
      "title": "Import reusable PDF ingestion and document errors",
      "phase": "Preserve evidence",
      "path": "src/resume_extract/extract.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n",
      "highlight": [
        [
          9,
          13
        ]
      ],
      "goal": "Import reusable PDF ingestion and document errors",
      "mentor": [
        "Word documents have their own errors. Import the PDF reader, known package exceptions and the existing Day 02 page reader so its real implementation is reused."
      ],
      "check": "Why handle document parsing errors explicitly?",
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
      "title": "Define immutable evidence units",
      "phase": "Preserve evidence",
      "path": "src/resume_extract/extract.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n\n\n@dataclass(frozen=True)\nclass Evidence:\n    locator: str\n    raw: str\n    text: str\n    flags: tuple[str, ...] = ()\n",
      "highlight": [
        [
          16,
          21
        ]
      ],
      "goal": "Define immutable evidence units",
      "mentor": [
        "Before reading a document, define a single evidence record. A locator points to where the content was found, and separate raw and normalized text preserve provenance."
      ],
      "check": "Why preserve both raw and normalized text?",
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
      "title": "Define the file-level result",
      "phase": "Preserve evidence",
      "path": "src/resume_extract/extract.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n\n\n@dataclass(frozen=True)\nclass Evidence:\n    locator: str\n    raw: str\n    text: str\n    flags: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass Extraction:\n    file: str\n    status: str\n    units: tuple[Evidence, ...]\n    flags: tuple[str, ...] = ()\n",
      "highlight": [
        [
          24,
          29
        ]
      ],
      "goal": "Define the file-level result",
      "mentor": [
        "Evidence identifies one page or paragraph. Wrap those units inside a file result with its basename and explicit status, allowing callers to distinguish usable and invalid documents."
      ],
      "check": "What does the status field represent?",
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
      "title": "Normalize without rewriting evidence",
      "phase": "Preserve evidence",
      "path": "src/resume_extract/extract.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n\n\n@dataclass(frozen=True)\nclass Evidence:\n    locator: str\n    raw: str\n    text: str\n    flags: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass Extraction:\n    file: str\n    status: str\n    units: tuple[Evidence, ...]\n    flags: tuple[str, ...] = ()\n\n\ndef normalize(raw: str) -> str:\n    raw = raw.replace(\"\\u00a0\", \" \").replace(\"•\", \"-\").replace(\"▪\", \"-\")\n    lines = [re.sub(r\"[^\\S\\n]+\", \" \", line).strip() for line in raw.splitlines()]\n    return \"\\n\".join(line for line in lines if line)\n",
      "highlight": [
        [
          32,
          35
        ]
      ],
      "goal": "Normalize without rewriting evidence",
      "mentor": [
        "Now define a text cleanup function used by both readers. Normalize spacing and bullet symbols while keeping line boundaries and never replacing the stored original text."
      ],
      "check": "Does normalize perform OCR or infer missing text?",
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
      "title": "Open PDF and number its pages",
      "phase": "Preserve evidence",
      "path": "src/resume_extract/extract.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n\n\n@dataclass(frozen=True)\nclass Evidence:\n    locator: str\n    raw: str\n    text: str\n    flags: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass Extraction:\n    file: str\n    status: str\n    units: tuple[Evidence, ...]\n    flags: tuple[str, ...] = ()\n\n\ndef normalize(raw: str) -> str:\n    raw = raw.replace(\"\\u00a0\", \" \").replace(\"•\", \"-\").replace(\"▪\", \"-\")\n    lines = [re.sub(r\"[^\\S\\n]+\", \" \", line).strip() for line in raw.splitlines()]\n    return \"\\n\".join(line for line in lines if line)\n\n\ndef pdf_units(path: Path) -> tuple[Evidence, ...]:\n    reader = PdfReader(path, strict=True)\n    if reader.is_encrypted:\n        raise ValueError(\"encrypted PDF\")\n    units = []\n    for record in extract_pages(path.name, reader):\n        locator = f\"page:{record.page}\"\n",
      "highlight": [
        [
          38,
          44
        ]
      ],
      "goal": "Open PDF and number its pages",
      "mentor": [
        "The evidence schema is ready. Open the PDF strictly, reject encrypted files, then delegate page extraction and numbering to the pinned Day 02 ingestion package."
      ],
      "check": "Why start page numbering at one?",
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
      "title": "Adapt the upstream page record",
      "phase": "Preserve evidence",
      "path": "src/resume_extract/extract.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n\n\n@dataclass(frozen=True)\nclass Evidence:\n    locator: str\n    raw: str\n    text: str\n    flags: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass Extraction:\n    file: str\n    status: str\n    units: tuple[Evidence, ...]\n    flags: tuple[str, ...] = ()\n\n\ndef normalize(raw: str) -> str:\n    raw = raw.replace(\"\\u00a0\", \" \").replace(\"•\", \"-\").replace(\"▪\", \"-\")\n    lines = [re.sub(r\"[^\\S\\n]+\", \" \", line).strip() for line in raw.splitlines()]\n    return \"\\n\".join(line for line in lines if line)\n\n\ndef pdf_units(path: Path) -> tuple[Evidence, ...]:\n    reader = PdfReader(path, strict=True)\n    if reader.is_encrypted:\n        raise ValueError(\"encrypted PDF\")\n    units = []\n    for record in extract_pages(path.name, reader):\n        locator = f\"page:{record.page}\"\n        raw = record.raw_text or \"\"\n        text = normalize(raw)\n        flags = ()\n        if record.status != \"text\":\n            names = {\"image_only\": \"image_only_or_scanned\", \"no_text\": \"no_text\", \"unreadable\": \"page_unreadable\"}\n            flags = (names[record.status],)\n",
      "highlight": [
        [
          45,
          50
        ]
      ],
      "goal": "Adapt the upstream page record",
      "mentor": [
        "The upstream reader provides each original page record and its extraction status. Convert it into our resume evidence format, preserving raw text and mapping explicit warnings."
      ],
      "check": "Which upstream field provides original extracted text?",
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
      "title": "Flag sparse text and potential columns",
      "phase": "Preserve evidence",
      "path": "src/resume_extract/extract.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n\n\n@dataclass(frozen=True)\nclass Evidence:\n    locator: str\n    raw: str\n    text: str\n    flags: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass Extraction:\n    file: str\n    status: str\n    units: tuple[Evidence, ...]\n    flags: tuple[str, ...] = ()\n\n\ndef normalize(raw: str) -> str:\n    raw = raw.replace(\"\\u00a0\", \" \").replace(\"•\", \"-\").replace(\"▪\", \"-\")\n    lines = [re.sub(r\"[^\\S\\n]+\", \" \", line).strip() for line in raw.splitlines()]\n    return \"\\n\".join(line for line in lines if line)\n\n\ndef pdf_units(path: Path) -> tuple[Evidence, ...]:\n    reader = PdfReader(path, strict=True)\n    if reader.is_encrypted:\n        raise ValueError(\"encrypted PDF\")\n    units = []\n    for record in extract_pages(path.name, reader):\n        locator = f\"page:{record.page}\"\n        raw = record.raw_text or \"\"\n        text = normalize(raw)\n        flags = ()\n        if record.status != \"text\":\n            names = {\"image_only\": \"image_only_or_scanned\", \"no_text\": \"no_text\", \"unreadable\": \"page_unreadable\"}\n            flags = (names[record.status],)\n        elif len(text) < 20:\n            flags = (\"sparse_text_review\",)\n        else:\n            try:\n                layout = reader.pages[record.page - 1].extract_text(extraction_mode=\"layout\")\n                if any(re.search(r\"\\S {4,}\\S\", line) for line in layout.splitlines()):\n                    flags = (\"possible_columns_review\",)\n",
      "highlight": [
        [
          51,
          57
        ]
      ],
      "goal": "Flag sparse text and potential columns",
      "mentor": [
        "Usable upstream text still needs resume-specific layout checks. Flag sparse content, then inspect layout-mode spacing as a conservative indication that multiple columns may require review."
      ],
      "check": "Does a large layout gap guarantee two columns?",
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
      "title": "Preserve evidence even when layout checks fail",
      "phase": "Preserve evidence",
      "path": "src/resume_extract/extract.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n\n\n@dataclass(frozen=True)\nclass Evidence:\n    locator: str\n    raw: str\n    text: str\n    flags: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass Extraction:\n    file: str\n    status: str\n    units: tuple[Evidence, ...]\n    flags: tuple[str, ...] = ()\n\n\ndef normalize(raw: str) -> str:\n    raw = raw.replace(\"\\u00a0\", \" \").replace(\"•\", \"-\").replace(\"▪\", \"-\")\n    lines = [re.sub(r\"[^\\S\\n]+\", \" \", line).strip() for line in raw.splitlines()]\n    return \"\\n\".join(line for line in lines if line)\n\n\ndef pdf_units(path: Path) -> tuple[Evidence, ...]:\n    reader = PdfReader(path, strict=True)\n    if reader.is_encrypted:\n        raise ValueError(\"encrypted PDF\")\n    units = []\n    for record in extract_pages(path.name, reader):\n        locator = f\"page:{record.page}\"\n        raw = record.raw_text or \"\"\n        text = normalize(raw)\n        flags = ()\n        if record.status != \"text\":\n            names = {\"image_only\": \"image_only_or_scanned\", \"no_text\": \"no_text\", \"unreadable\": \"page_unreadable\"}\n            flags = (names[record.status],)\n        elif len(text) < 20:\n            flags = (\"sparse_text_review\",)\n        else:\n            try:\n                layout = reader.pages[record.page - 1].extract_text(extraction_mode=\"layout\")\n                if any(re.search(r\"\\S {4,}\\S\", line) for line in layout.splitlines()):\n                    flags = (\"possible_columns_review\",)\n            except (PdfReadError, ValueError, TypeError, KeyError, OSError, NotImplementedError):\n                flags = (\"layout_unreadable\",)\n        units.append(Evidence(locator, raw, text, flags))\n    return tuple(units)\n",
      "highlight": [
        [
          58,
          61
        ]
      ],
      "goal": "Preserve evidence even when layout checks fail",
      "mentor": [
        "Layout analysis may fail independently from the initial page read. Keep already extracted raw text, record a layout warning and return the ordered evidence tuple."
      ],
      "check": "Why retain raw text when layout analysis fails?",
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
      "title": "Read ordered Word paragraphs",
      "phase": "Preserve evidence",
      "path": "src/resume_extract/extract.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n\n\n@dataclass(frozen=True)\nclass Evidence:\n    locator: str\n    raw: str\n    text: str\n    flags: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass Extraction:\n    file: str\n    status: str\n    units: tuple[Evidence, ...]\n    flags: tuple[str, ...] = ()\n\n\ndef normalize(raw: str) -> str:\n    raw = raw.replace(\"\\u00a0\", \" \").replace(\"•\", \"-\").replace(\"▪\", \"-\")\n    lines = [re.sub(r\"[^\\S\\n]+\", \" \", line).strip() for line in raw.splitlines()]\n    return \"\\n\".join(line for line in lines if line)\n\n\ndef pdf_units(path: Path) -> tuple[Evidence, ...]:\n    reader = PdfReader(path, strict=True)\n    if reader.is_encrypted:\n        raise ValueError(\"encrypted PDF\")\n    units = []\n    for record in extract_pages(path.name, reader):\n        locator = f\"page:{record.page}\"\n        raw = record.raw_text or \"\"\n        text = normalize(raw)\n        flags = ()\n        if record.status != \"text\":\n            names = {\"image_only\": \"image_only_or_scanned\", \"no_text\": \"no_text\", \"unreadable\": \"page_unreadable\"}\n            flags = (names[record.status],)\n        elif len(text) < 20:\n            flags = (\"sparse_text_review\",)\n        else:\n            try:\n                layout = reader.pages[record.page - 1].extract_text(extraction_mode=\"layout\")\n                if any(re.search(r\"\\S {4,}\\S\", line) for line in layout.splitlines()):\n                    flags = (\"possible_columns_review\",)\n            except (PdfReadError, ValueError, TypeError, KeyError, OSError, NotImplementedError):\n                flags = (\"layout_unreadable\",)\n        units.append(Evidence(locator, raw, text, flags))\n    return tuple(units)\n\n\ndef docx_units(path: Path) -> tuple[Evidence, ...]:\n    document = Document(path)\n    units = []\n    for number, block in enumerate(document.iter_inner_content(), 1):\n        if isinstance(block, Paragraph):\n            raw = block.text\n            units.append(Evidence(f\"paragraph:{number}\", raw, normalize(raw)))\n",
      "highlight": [
        [
          64,
          70
        ]
      ],
      "goal": "Read ordered Word paragraphs",
      "mentor": [
        "Use the same evidence contract for DOCX. Walk top-level document blocks in order and extract paragraph text with its block ordinal, retaining both text versions."
      ],
      "check": "What does paragraph:2 identify?",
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
      "title": "Preserve Word table cell evidence",
      "phase": "Preserve evidence",
      "path": "src/resume_extract/extract.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n\n\n@dataclass(frozen=True)\nclass Evidence:\n    locator: str\n    raw: str\n    text: str\n    flags: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass Extraction:\n    file: str\n    status: str\n    units: tuple[Evidence, ...]\n    flags: tuple[str, ...] = ()\n\n\ndef normalize(raw: str) -> str:\n    raw = raw.replace(\"\\u00a0\", \" \").replace(\"•\", \"-\").replace(\"▪\", \"-\")\n    lines = [re.sub(r\"[^\\S\\n]+\", \" \", line).strip() for line in raw.splitlines()]\n    return \"\\n\".join(line for line in lines if line)\n\n\ndef pdf_units(path: Path) -> tuple[Evidence, ...]:\n    reader = PdfReader(path, strict=True)\n    if reader.is_encrypted:\n        raise ValueError(\"encrypted PDF\")\n    units = []\n    for record in extract_pages(path.name, reader):\n        locator = f\"page:{record.page}\"\n        raw = record.raw_text or \"\"\n        text = normalize(raw)\n        flags = ()\n        if record.status != \"text\":\n            names = {\"image_only\": \"image_only_or_scanned\", \"no_text\": \"no_text\", \"unreadable\": \"page_unreadable\"}\n            flags = (names[record.status],)\n        elif len(text) < 20:\n            flags = (\"sparse_text_review\",)\n        else:\n            try:\n                layout = reader.pages[record.page - 1].extract_text(extraction_mode=\"layout\")\n                if any(re.search(r\"\\S {4,}\\S\", line) for line in layout.splitlines()):\n                    flags = (\"possible_columns_review\",)\n            except (PdfReadError, ValueError, TypeError, KeyError, OSError, NotImplementedError):\n                flags = (\"layout_unreadable\",)\n        units.append(Evidence(locator, raw, text, flags))\n    return tuple(units)\n\n\ndef docx_units(path: Path) -> tuple[Evidence, ...]:\n    document = Document(path)\n    units = []\n    for number, block in enumerate(document.iter_inner_content(), 1):\n        if isinstance(block, Paragraph):\n            raw = block.text\n            units.append(Evidence(f\"paragraph:{number}\", raw, normalize(raw)))\n        elif isinstance(block, Table):\n            for row, cells in enumerate(block.rows, 1):\n                for col, cell in enumerate(cells.cells, 1):\n                    for paragraph, item in enumerate(cell.paragraphs, 1):\n                        locator = f\"table:{number}/row:{row}/cell:{col}/paragraph:{paragraph}\"\n                        raw = item.text\n                        units.append(Evidence(locator, raw, normalize(raw), (\"table_order_review\",)))\n    return tuple(units)\n",
      "highlight": [
        [
          71,
          78
        ]
      ],
      "goal": "Preserve Word table cell evidence",
      "mentor": [
        "A Word document can place skills and accomplishments in tables. Traverse rows, cells and paragraphs, create a precise locator, and mark that layout for review."
      ],
      "check": "Why flag table order for review?",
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
      "title": "Dispatch by format and catch unreadable files",
      "phase": "Preserve evidence",
      "path": "src/resume_extract/extract.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n\n\n@dataclass(frozen=True)\nclass Evidence:\n    locator: str\n    raw: str\n    text: str\n    flags: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass Extraction:\n    file: str\n    status: str\n    units: tuple[Evidence, ...]\n    flags: tuple[str, ...] = ()\n\n\ndef normalize(raw: str) -> str:\n    raw = raw.replace(\"\\u00a0\", \" \").replace(\"•\", \"-\").replace(\"▪\", \"-\")\n    lines = [re.sub(r\"[^\\S\\n]+\", \" \", line).strip() for line in raw.splitlines()]\n    return \"\\n\".join(line for line in lines if line)\n\n\ndef pdf_units(path: Path) -> tuple[Evidence, ...]:\n    reader = PdfReader(path, strict=True)\n    if reader.is_encrypted:\n        raise ValueError(\"encrypted PDF\")\n    units = []\n    for record in extract_pages(path.name, reader):\n        locator = f\"page:{record.page}\"\n        raw = record.raw_text or \"\"\n        text = normalize(raw)\n        flags = ()\n        if record.status != \"text\":\n            names = {\"image_only\": \"image_only_or_scanned\", \"no_text\": \"no_text\", \"unreadable\": \"page_unreadable\"}\n            flags = (names[record.status],)\n        elif len(text) < 20:\n            flags = (\"sparse_text_review\",)\n        else:\n            try:\n                layout = reader.pages[record.page - 1].extract_text(extraction_mode=\"layout\")\n                if any(re.search(r\"\\S {4,}\\S\", line) for line in layout.splitlines()):\n                    flags = (\"possible_columns_review\",)\n            except (PdfReadError, ValueError, TypeError, KeyError, OSError, NotImplementedError):\n                flags = (\"layout_unreadable\",)\n        units.append(Evidence(locator, raw, text, flags))\n    return tuple(units)\n\n\ndef docx_units(path: Path) -> tuple[Evidence, ...]:\n    document = Document(path)\n    units = []\n    for number, block in enumerate(document.iter_inner_content(), 1):\n        if isinstance(block, Paragraph):\n            raw = block.text\n            units.append(Evidence(f\"paragraph:{number}\", raw, normalize(raw)))\n        elif isinstance(block, Table):\n            for row, cells in enumerate(block.rows, 1):\n                for col, cell in enumerate(cells.cells, 1):\n                    for paragraph, item in enumerate(cell.paragraphs, 1):\n                        locator = f\"table:{number}/row:{row}/cell:{col}/paragraph:{paragraph}\"\n                        raw = item.text\n                        units.append(Evidence(locator, raw, normalize(raw), (\"table_order_review\",)))\n    return tuple(units)\n\n\ndef extract(path: Path) -> Extraction:\n    path = Path(path)\n    if path.suffix.lower() not in {\".pdf\", \".docx\"}:\n        return Extraction(path.name, \"invalid\", (), (\"unsupported_format\",))\n    try:\n        units = pdf_units(path) if path.suffix.lower() == \".pdf\" else docx_units(path)\n    except (OSError, ValueError, KeyError, TypeError, PdfReadError, PackageNotFoundError, BadZipFile, XMLSyntaxError):\n        return Extraction(path.name, \"invalid\", (), (\"unreadable_or_encrypted\",))\n",
      "highlight": [
        [
          81,
          88
        ]
      ],
      "goal": "Dispatch by format and catch unreadable files",
      "mentor": [
        "Now combine the two readers behind one public function. Accept only supported extensions and convert expected parser failures into explicit invalid document results with no invented content."
      ],
      "check": "What happens when the file extension is unsupported?",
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
      "title": "Aggregate warnings and decide status",
      "phase": "Preserve evidence",
      "path": "src/resume_extract/extract.py",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\nfrom docx import Document\nfrom docx.table import Table\nfrom docx.text.paragraph import Paragraph\nfrom docx.opc.exceptions import PackageNotFoundError\nfrom pypdf import PdfReader\nfrom pypdf.errors import PdfReadError\nfrom zipfile import BadZipFile\nfrom lxml.etree import XMLSyntaxError\nfrom page_ingest.extract import extract_pages\n\n\n@dataclass(frozen=True)\nclass Evidence:\n    locator: str\n    raw: str\n    text: str\n    flags: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass Extraction:\n    file: str\n    status: str\n    units: tuple[Evidence, ...]\n    flags: tuple[str, ...] = ()\n\n\ndef normalize(raw: str) -> str:\n    raw = raw.replace(\"\\u00a0\", \" \").replace(\"•\", \"-\").replace(\"▪\", \"-\")\n    lines = [re.sub(r\"[^\\S\\n]+\", \" \", line).strip() for line in raw.splitlines()]\n    return \"\\n\".join(line for line in lines if line)\n\n\ndef pdf_units(path: Path) -> tuple[Evidence, ...]:\n    reader = PdfReader(path, strict=True)\n    if reader.is_encrypted:\n        raise ValueError(\"encrypted PDF\")\n    units = []\n    for record in extract_pages(path.name, reader):\n        locator = f\"page:{record.page}\"\n        raw = record.raw_text or \"\"\n        text = normalize(raw)\n        flags = ()\n        if record.status != \"text\":\n            names = {\"image_only\": \"image_only_or_scanned\", \"no_text\": \"no_text\", \"unreadable\": \"page_unreadable\"}\n            flags = (names[record.status],)\n        elif len(text) < 20:\n            flags = (\"sparse_text_review\",)\n        else:\n            try:\n                layout = reader.pages[record.page - 1].extract_text(extraction_mode=\"layout\")\n                if any(re.search(r\"\\S {4,}\\S\", line) for line in layout.splitlines()):\n                    flags = (\"possible_columns_review\",)\n            except (PdfReadError, ValueError, TypeError, KeyError, OSError, NotImplementedError):\n                flags = (\"layout_unreadable\",)\n        units.append(Evidence(locator, raw, text, flags))\n    return tuple(units)\n\n\ndef docx_units(path: Path) -> tuple[Evidence, ...]:\n    document = Document(path)\n    units = []\n    for number, block in enumerate(document.iter_inner_content(), 1):\n        if isinstance(block, Paragraph):\n            raw = block.text\n            units.append(Evidence(f\"paragraph:{number}\", raw, normalize(raw)))\n        elif isinstance(block, Table):\n            for row, cells in enumerate(block.rows, 1):\n                for col, cell in enumerate(cells.cells, 1):\n                    for paragraph, item in enumerate(cell.paragraphs, 1):\n                        locator = f\"table:{number}/row:{row}/cell:{col}/paragraph:{paragraph}\"\n                        raw = item.text\n                        units.append(Evidence(locator, raw, normalize(raw), (\"table_order_review\",)))\n    return tuple(units)\n\n\ndef extract(path: Path) -> Extraction:\n    path = Path(path)\n    if path.suffix.lower() not in {\".pdf\", \".docx\"}:\n        return Extraction(path.name, \"invalid\", (), (\"unsupported_format\",))\n    try:\n        units = pdf_units(path) if path.suffix.lower() == \".pdf\" else docx_units(path)\n    except (OSError, ValueError, KeyError, TypeError, PdfReadError, PackageNotFoundError, BadZipFile, XMLSyntaxError):\n        return Extraction(path.name, \"invalid\", (), (\"unreadable_or_encrypted\",))\n    flags = tuple(dict.fromkeys(flag for unit in units for flag in unit.flags))\n    if not any(unit.text for unit in units):\n        return Extraction(path.name, \"invalid\", units, flags or (\"no_text\",))\n    status = \"review\" if flags else \"ok\"\n    return Extraction(path.name, status, units, flags)\n",
      "highlight": [
        [
          89,
          93
        ]
      ],
      "goal": "Aggregate warnings and decide status",
      "mentor": [
        "The reader returned evidence units. Collect distinct warnings in encounter order and use the presence of text plus flags to determine the overall file status."
      ],
      "check": "When is a result review rather than invalid?",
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
      "title": "Create empty src/resume_extract/cli.py",
      "phase": "Expose local CLI",
      "path": "src/resume_extract/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty src/resume_extract/cli.py",
      "mentor": [
        "The parent directory is ready for cli.py. Create the empty file first so the replay separates the filesystem action from its actual source content."
      ],
      "check": "What does touch create at src/resume_extract/cli.py?",
      "links": [
        70
      ],
      "command": "touch src/resume_extract/cli.py",
      "output": "Expected: empty file created.",
      "focus": null,
      "eventId": "file:src/resume_extract/cli.py"
    },
    {
      "id": 72,
      "title": "Import CLI and serialization tools",
      "phase": "Expose local CLI",
      "path": "src/resume_extract/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .extract import extract\nfrom .fixtures import generate\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import CLI and serialization tools",
      "mentor": [
        "The document generation and extraction functions are ready. Bring in the Python command-line parser and JSON conversion tools so a learner can exercise them outside the editor."
      ],
      "check": "Why serialize the dataclass as JSON?",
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
      "title": "Define the generator subcommand",
      "phase": "Expose local CLI",
      "path": "src/resume_extract/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .extract import extract\nfrom .fixtures import generate\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Extract local resume evidence.\")\n    commands = parser.add_subparsers(dest=\"command\", required=True)\n    fixtures = commands.add_parser(\"generate\")\n    fixtures.add_argument(\"profiles\", type=Path)\n    fixtures.add_argument(\"folder\", type=Path)\n",
      "highlight": [
        [
          11,
          16
        ]
      ],
      "goal": "Define the generator subcommand",
      "mentor": [
        "Start the CLI with two separate operations. The first command accepts an authored TSV path and a new output directory to generate the controlled dataset."
      ],
      "check": "Why require both profile and folder arguments?",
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
      "title": "Accept inspection and generate fixtures",
      "phase": "Expose local CLI",
      "path": "src/resume_extract/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .extract import extract\nfrom .fixtures import generate\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Extract local resume evidence.\")\n    commands = parser.add_subparsers(dest=\"command\", required=True)\n    fixtures = commands.add_parser(\"generate\")\n    fixtures.add_argument(\"profiles\", type=Path)\n    fixtures.add_argument(\"folder\", type=Path)\n    inspect = commands.add_parser(\"inspect\")\n    inspect.add_argument(\"file\", type=Path)\n    args = parser.parse_args()\n    try:\n        if args.command == \"generate\":\n            count = generate(args.profiles, args.folder)\n            print(f\"Generated {count} synthetic resumes and 5 edge cases.\")\n            return 0\n",
      "highlight": [
        [
          17,
          24
        ]
      ],
      "goal": "Accept inspection and generate fixtures",
      "mentor": [
        "Add the inspection operation for one local document. Parse the selected operation, then use the generator with its validated arguments and report the actual number created."
      ],
      "check": "What does the generate command print?",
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
      "title": "Print extracted evidence and exit codes",
      "phase": "Expose local CLI",
      "path": "src/resume_extract/cli.py",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom .extract import extract\nfrom .fixtures import generate\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Extract local resume evidence.\")\n    commands = parser.add_subparsers(dest=\"command\", required=True)\n    fixtures = commands.add_parser(\"generate\")\n    fixtures.add_argument(\"profiles\", type=Path)\n    fixtures.add_argument(\"folder\", type=Path)\n    inspect = commands.add_parser(\"inspect\")\n    inspect.add_argument(\"file\", type=Path)\n    args = parser.parse_args()\n    try:\n        if args.command == \"generate\":\n            count = generate(args.profiles, args.folder)\n            print(f\"Generated {count} synthetic resumes and 5 edge cases.\")\n            return 0\n        result = extract(args.file)\n        print(json.dumps(asdict(result), ensure_ascii=False, indent=2))\n        return 1 if result.status == \"invalid\" else 0\n    except (OSError, ValueError):\n        print(\"Error: Cannot generate local fixtures.\", file=sys.stderr)\n        return 1\n",
      "highlight": [
        [
          25,
          30
        ]
      ],
      "goal": "Print extracted evidence and exit codes",
      "mentor": [
        "When inspection is selected, execute the real reader and serialize the evidence object into formatted JSON. Use explicit exit statuses and keep generator failures controlled."
      ],
      "check": "What exit code means extraction was invalid?",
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
      "title": "Lock project dependencies",
      "phase": "Expose local CLI",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Lock project dependencies",
      "mentor": [
        "The package code and metadata are present. Resolve the exact dependency graph now, rather than allowing the document readers and test runner to change between executions."
      ],
      "check": "Why commit uv.lock?",
      "links": [
        75
      ],
      "command": "uv lock --python 3.12",
      "output": "Expected: uv resolves packages and writes uv.lock.",
      "focus": null,
      "eventId": "step:76"
    },
    {
      "id": 77,
      "title": "Install the locked package",
      "phase": "Expose local CLI",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the locked package",
      "mentor": [
        "Use the resolved lockfile to install the package and its development dependencies. This creates the isolated environment needed by the real command and automated tests."
      ],
      "check": "What does --locked prevent?",
      "links": [
        76
      ],
      "command": "uv sync --locked --python 3.12",
      "output": "Expected: the isolated environment and resume-extract command are installed.",
      "focus": null,
      "eventId": "step:77"
    },
    {
      "id": 78,
      "title": "Check the installed version",
      "phase": "Expose local CLI",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check the installed version",
      "mentor": [
        "The dependency environment is installed. Import the package through the locked environment to ensure the module can be located and its published version is accessible."
      ],
      "check": "What does successful package import verify?",
      "links": [
        77
      ],
      "command": "uv run --locked python -c \"import resume_extract; print(resume_extract.__version__)\"",
      "output": "0.1.0",
      "focus": null,
      "eventId": "step:78"
    },
    {
      "id": 79,
      "title": "Generate real PDF and DOCX fixtures",
      "phase": "Expose local CLI",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Generate real PDF and DOCX fixtures",
      "mentor": [
        "Now invoke the installed command with the authored dataset. It creates real local PDFs and DOCX documents, including controlled invalid examples, in a fresh folder."
      ],
      "check": "How many valid synthetic profiles are generated?",
      "links": [
        78
      ],
      "command": "uv run --locked resume-extract generate data/profiles.tsv generated/resumes",
      "output": "Generated 20 synthetic resumes and 5 edge cases.",
      "focus": null,
      "eventId": "step:79"
    },
    {
      "id": 80,
      "title": "Inspect the generated file hierarchy",
      "phase": "Expose local CLI",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the generated file hierarchy",
      "mentor": [
        "The generation command has written the corpus. List its files with find to confirm that the binary fixtures really exist and are separate from source files."
      ],
      "check": "What does -maxdepth 1 do?",
      "links": [
        79
      ],
      "command": "find generated/resumes -maxdepth 1 -type f | sort",
      "output": "Expected: 25 files, including R01.pdf through R20.docx and the five edge cases.",
      "focus": null,
      "eventId": "step:80"
    },
    {
      "id": 81,
      "title": "Inspect a single-page PDF",
      "phase": "Expose local CLI",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect a single-page PDF",
      "mentor": [
        "Start with a simple PDF and inspect its evidence JSON. Notice that the result includes the page number, raw characters, normalized lines and an explicit status."
      ],
      "check": "What is the evidence locator for this PDF?",
      "links": [
        80
      ],
      "command": "uv run --locked resume-extract inspect generated/resumes/R01.pdf",
      "output": "{\n  \"file\": \"R01.pdf\",\n  \"status\": \"ok\",\n  \"units\": [\n    {\n      \"locator\": \"page:1\",\n      \"raw\": \"SYNTHETIC RESUME R01 | Junior\\nTitle: Python Developer\\nCompany: Example Studio\\nDates: 2024-01 to 2025-06\\nSkills: Python, SQL\\n- Built a local inventory query tool.\\n\",\n      \"text\": \"SYNTHETIC RESUME R01 | Junior\\nTitle: Python Developer\\nCompany: Example Studio\\nDates: 2024-01 to 2025-06\\nSkills: Python, SQL\\n- Built a local inventory query tool.\",\n      \"flags\": []\n    }\n  ],\n  \"flags\": []\n}\nExit 0",
      "focus": null,
      "eventId": "step:81"
    },
    {
      "id": 82,
      "title": "Inspect a two-column PDF",
      "phase": "Expose local CLI",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect a two-column PDF",
      "mentor": [
        "Compare a two-column resume with the first output. Both contain selectable characters, but the second layout produces a warning requiring manual review before downstream use."
      ],
      "check": "Why is this file marked review?",
      "links": [
        81
      ],
      "command": "uv run --locked resume-extract inspect generated/resumes/R05.pdf",
      "output": "{\n  \"file\": \"R05.pdf\",\n  \"status\": \"review\",\n  \"units\": [\n    {\n      \"locator\": \"page:1\",\n      \"raw\": \"SYNTHETIC RESUME R05 | Mid\\nTitle: Analytics Engineer\\nCompany: Demo Metrics\\nDates: 2022-01 to 2025-09\\nSkills: SQL, Python, Pandas\\n- Created reproducible reports.\\n\",\n      \"text\": \"SYNTHETIC RESUME R05 | Mid\\nTitle: Analytics Engineer\\nCompany: Demo Metrics\\nDates: 2022-01 to 2025-09\\nSkills: SQL, Python, Pandas\\n- Created reproducible reports.\",\n      \"flags\": [\n        \"possible_columns_review\"\n      ]\n    }\n  ],\n  \"flags\": [\n    \"possible_columns_review\"\n  ]\n}\nExit 0",
      "focus": null,
      "eventId": "step:82"
    },
    {
      "id": 83,
      "title": "Inspect Word paragraph evidence",
      "phase": "Expose local CLI",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect Word paragraph evidence",
      "mentor": [
        "Next run the same installed reader for a Word document. Each paragraph is returned as its own evidence unit rather than collapsing the entire document into one string."
      ],
      "check": "What is preserved when reading Word text?",
      "links": [
        82
      ],
      "command": "uv run --locked resume-extract inspect generated/resumes/R02.docx",
      "output": "{\n  \"file\": \"R02.docx\",\n  \"status\": \"ok\",\n  \"units\": [\n    {\n      \"locator\": \"paragraph:1\",\n      \"raw\": \"SYNTHETIC RESUME R02 | Mid\",\n      \"text\": \"SYNTHETIC RESUME R02 | Mid\",\n      \"flags\": []\n    },\n    {\n      \"locator\": \"paragraph:2\",\n      \"raw\": \"Title: Data Engineer\",\n      \"text\": \"Title: Data Engineer\",\n      \"flags\": []\n    },\n    {\n      \"locator\": \"paragraph:3\",\n      \"raw\": \"Company: Demo Pipeline Co\",\n      \"text\": \"Company: Demo Pipeline Co\",\n      \"flags\": []\n    },\n    {\n      \"locator\": \"paragraph:4\",\n      \"raw\": \"Dates: 2021-03 to 2025-04\",\n      \"text\": \"Dates: 2021-03 to 2025-04\",\n      \"flags\": []\n    },\n    {\n      \"locator\": \"paragraph:5\",\n      \"raw\": \"Skills: Python, SQL, Docker\",\n      \"text\": \"Skills: Python, SQL, Docker\",\n      \"flags\": []\n    },\n    {\n      \"locator\": \"paragraph:6\",\n      \"raw\": \"• Maintained batch data pipelines.\",\n      \"text\": \"- Maintained batch data pipelines.\",\n      \"flags\": []\n    }\n  ],\n  \"flags\": []\n}\nExit 0",
      "focus": null,
      "eventId": "step:83"
    },
    {
      "id": 84,
      "title": "Flag an image-only scanned PDF",
      "phase": "Expose local CLI",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Flag an image-only scanned PDF",
      "mentor": [
        "Finally inspect the real embedded image fixture. The parser cannot extract selectable text, so it reports an invalid file with an explicit no-text scan warning."
      ],
      "check": "Why does the scanned file return exit 1?",
      "links": [
        83
      ],
      "command": "uv run --locked resume-extract inspect generated/resumes/scanned.pdf",
      "output": "{\n  \"file\": \"scanned.pdf\",\n  \"status\": \"invalid\",\n  \"units\": [\n    {\n      \"locator\": \"page:1\",\n      \"raw\": \"\",\n      \"text\": \"\",\n      \"flags\": [\n        \"image_only_or_scanned\"\n      ]\n    }\n  ],\n  \"flags\": [\n    \"image_only_or_scanned\"\n  ]\n}\nExit 1",
      "focus": null,
      "eventId": "step:84"
    },
    {
      "id": 85,
      "title": "Create tests",
      "phase": "Verify extraction",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create tests",
      "mentor": [
        "Prepare the tests directory before adding files. Keeping related material together makes the actual project tree easier to inspect and test."
      ],
      "check": "Why create tests before its files?",
      "links": [
        84
      ],
      "command": "mkdir -p tests",
      "output": "Expected: directory exists.",
      "focus": null,
      "eventId": "step:85"
    },
    {
      "id": 86,
      "title": "Create empty tests/test_extract.py",
      "phase": "Verify extraction",
      "path": "tests/test_extract.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create empty tests/test_extract.py",
      "mentor": [
        "The parent directory is ready for test_extract.py. Create the empty file first so the replay separates the filesystem action from its actual source content."
      ],
      "check": "What does touch create at tests/test_extract.py?",
      "links": [
        85
      ],
      "command": "touch tests/test_extract.py",
      "output": "Expected: empty file created.",
      "focus": null,
      "eventId": "file:tests/test_extract.py"
    },
    {
      "id": 87,
      "title": "Import the automated test interface",
      "phase": "Verify extraction",
      "path": "tests/test_extract.py",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n",
      "highlight": [
        [
          1,
          9
        ]
      ],
      "goal": "Import the automated test interface",
      "mentor": [
        "The installed program has produced genuine local outputs. Add tests that import the public package functions, use controlled filesystem fixtures and reference the authored dataset."
      ],
      "check": "Why import public functions in tests?",
      "links": [
        86
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:87"
    },
    {
      "id": 88,
      "title": "Generate a fresh test corpus",
      "phase": "Verify extraction",
      "path": "tests/test_extract.py",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n",
      "highlight": [
        [
          12,
          16
        ]
      ],
      "goal": "Generate a fresh test corpus",
      "mentor": [
        "Use a module-scoped pytest fixture to build real documents once in an isolated temporary directory. All tests can inspect them without altering the committed sample files."
      ],
      "check": "Why generate the corpus in a temporary directory?",
      "links": [
        87
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:88"
    },
    {
      "id": 89,
      "title": "Test normalization independently",
      "phase": "Verify extraction",
      "path": "tests/test_extract.py",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n",
      "highlight": [
        [
          19,
          20
        ]
      ],
      "goal": "Test normalization independently",
      "mentor": [
        "Before testing full document parsing, verify the shared normalization function with one small string containing tabs, unusual spaces, blank lines and a Unicode bullet character."
      ],
      "check": "Which text changes does the normalization test expect?",
      "links": [
        88
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:89"
    },
    {
      "id": 90,
      "title": "Check dataset diversity and counts",
      "phase": "Verify extraction",
      "path": "tests/test_extract.py",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n",
      "highlight": [
        [
          23,
          29
        ]
      ],
      "goal": "Check dataset diversity and counts",
      "mentor": [
        "The normalization behavior is covered. Verify that the corpus has unique IDs, three experience levels, all four required layouts and equal PDF and DOCX counts."
      ],
      "check": "Why verify counts and layouts separately?",
      "links": [
        89
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:90"
    },
    {
      "id": 91,
      "title": "Extract every generated resume",
      "phase": "Verify extraction",
      "path": "tests/test_extract.py",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n",
      "highlight": [
        [
          30,
          34
        ]
      ],
      "goal": "Extract every generated resume",
      "mentor": [
        "Now inspect every ordinary generated file rather than trusting its extension. Check that each has usable evidence, stable locators and normalized text derived from raw extraction."
      ],
      "check": "What should each ordinary synthetic profile produce?",
      "links": [
        90
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:91"
    },
    {
      "id": 92,
      "title": "Load gold evidence and extracted text",
      "phase": "Verify extraction",
      "path": "tests/test_extract.py",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n",
      "highlight": [
        [
          35,
          40
        ]
      ],
      "goal": "Load gold evidence and extracted text",
      "mentor": [
        "Dataset coverage is established. Read the separate gold labels and verify each title, employer, date interval and skill against the actual extracted text from its corresponding document."
      ],
      "check": "Do these checks establish model extraction accuracy?",
      "links": [
        91
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:92"
    },
    {
      "id": 93,
      "title": "Check gold evidence against extracted text",
      "phase": "Verify extraction",
      "path": "tests/test_extract.py",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n",
      "highlight": [
        [
          41,
          43
        ]
      ],
      "goal": "Check gold evidence against extracted text",
      "mentor": [
        "The gold fixture is loaded and the corresponding document text has been extracted. Confirm each expected field is actually present in the evidence before relying on it."
      ],
      "check": "Why verify fields against evidence rather than trusting an output record?",
      "links": [
        92
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:93"
    },
    {
      "id": 94,
      "title": "Verify reference order and job descriptions",
      "phase": "Verify extraction",
      "path": "tests/test_extract.py",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n",
      "highlight": [
        [
          46,
          53
        ]
      ],
      "goal": "Verify reference order and job descriptions",
      "mentor": [
        "The gold fields are checked. Validate the separate document-fit benchmark for ten unique IDs, explicit reasons and both JD fixtures without calculating any automated ranking."
      ],
      "check": "Why is manual order stored before model scoring?",
      "links": [
        93
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:94"
    },
    {
      "id": 95,
      "title": "Verify normal PDF evidence",
      "phase": "Verify extraction",
      "path": "tests/test_extract.py",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n\n\ndef test_pdf_page_evidence(corpus):\n    result = extract(corpus / \"R01.pdf\")\n    assert result.status == \"ok\"\n    assert result.units[0].locator == \"page:1\"\n    assert \"Python Developer\" in result.units[0].raw\n",
      "highlight": [
        [
          56,
          60
        ]
      ],
      "goal": "Verify normal PDF evidence",
      "mentor": [
        "Now test the simplest PDF case in isolation. Confirm that one page yields ok status, a correctly numbered locator and the specific role title in raw text."
      ],
      "check": "Which property proves the PDF role text is preserved?",
      "links": [
        94
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:95"
    },
    {
      "id": 96,
      "title": "Verify page boundaries",
      "phase": "Verify extraction",
      "path": "tests/test_extract.py",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n\n\ndef test_pdf_page_evidence(corpus):\n    result = extract(corpus / \"R01.pdf\")\n    assert result.status == \"ok\"\n    assert result.units[0].locator == \"page:1\"\n    assert \"Python Developer\" in result.units[0].raw\n\n\ndef test_multipage(corpus):\n    result = extract(corpus / \"R03.pdf\")\n    assert [unit.locator for unit in result.units] == [\"page:1\", \"page:2\"]\n    assert \"Backend Engineer\" in result.units[0].text\n    assert \"Skills: Python, REST, Docker\" in result.units[1].text\n",
      "highlight": [
        [
          63,
          67
        ]
      ],
      "goal": "Verify page boundaries",
      "mentor": [
        "The first PDF test establishes one-page behavior. Inspect the intentionally multi-page document and check that role facts and skills stay attached to their original pages."
      ],
      "check": "What prevents a page-two skill from being attributed to page one?",
      "links": [
        95
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:96"
    },
    {
      "id": 97,
      "title": "Verify two-column review flags",
      "phase": "Verify extraction",
      "path": "tests/test_extract.py",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n\n\ndef test_pdf_page_evidence(corpus):\n    result = extract(corpus / \"R01.pdf\")\n    assert result.status == \"ok\"\n    assert result.units[0].locator == \"page:1\"\n    assert \"Python Developer\" in result.units[0].raw\n\n\ndef test_multipage(corpus):\n    result = extract(corpus / \"R03.pdf\")\n    assert [unit.locator for unit in result.units] == [\"page:1\", \"page:2\"]\n    assert \"Backend Engineer\" in result.units[0].text\n    assert \"Skills: Python, REST, Docker\" in result.units[1].text\n\n\ndef test_two_columns(corpus):\n    result = extract(corpus / \"R05.pdf\")\n    assert result.status == \"review\"\n    assert \"possible_columns_review\" in result.flags\n    assert \"Analytics Engineer\" in result.units[0].text\n    assert \"SQL, Python, Pandas\" in result.units[0].text\n",
      "highlight": [
        [
          70,
          75
        ]
      ],
      "goal": "Verify two-column review flags",
      "mentor": [
        "Next inspect the fixture where skills sit in a second column. Require a review warning while verifying that extraction has not discarded the separate role and skills."
      ],
      "check": "Does the test promise natural reading order for every PDF?",
      "links": [
        96
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:97"
    },
    {
      "id": 98,
      "title": "Verify Word paragraph and bullet behavior",
      "phase": "Verify extraction",
      "path": "tests/test_extract.py",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n\n\ndef test_pdf_page_evidence(corpus):\n    result = extract(corpus / \"R01.pdf\")\n    assert result.status == \"ok\"\n    assert result.units[0].locator == \"page:1\"\n    assert \"Python Developer\" in result.units[0].raw\n\n\ndef test_multipage(corpus):\n    result = extract(corpus / \"R03.pdf\")\n    assert [unit.locator for unit in result.units] == [\"page:1\", \"page:2\"]\n    assert \"Backend Engineer\" in result.units[0].text\n    assert \"Skills: Python, REST, Docker\" in result.units[1].text\n\n\ndef test_two_columns(corpus):\n    result = extract(corpus / \"R05.pdf\")\n    assert result.status == \"review\"\n    assert \"possible_columns_review\" in result.flags\n    assert \"Analytics Engineer\" in result.units[0].text\n    assert \"SQL, Python, Pandas\" in result.units[0].text\n\n\ndef test_docx_paragraphs(corpus):\n    result = extract(corpus / \"R02.docx\")\n    assert result.status == \"ok\"\n    assert result.units[1].locator == \"paragraph:2\"\n    assert result.units[1].text == \"Title: Data Engineer\"\n    assert \"•\" in result.units[-1].raw\n    assert result.units[-1].text.startswith(\"- \")\n",
      "highlight": [
        [
          78,
          84
        ]
      ],
      "goal": "Verify Word paragraph and bullet behavior",
      "mentor": [
        "PDF evidence checks now pass for the selected layouts. Test a normal Word document and confirm that paragraph positions are correct and bullet normalization retains original evidence."
      ],
      "check": "Why check both the raw and normalized bullet?",
      "links": [
        97
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:98"
    },
    {
      "id": 99,
      "title": "Verify Word table cell references",
      "phase": "Verify extraction",
      "path": "tests/test_extract.py",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n\n\ndef test_pdf_page_evidence(corpus):\n    result = extract(corpus / \"R01.pdf\")\n    assert result.status == \"ok\"\n    assert result.units[0].locator == \"page:1\"\n    assert \"Python Developer\" in result.units[0].raw\n\n\ndef test_multipage(corpus):\n    result = extract(corpus / \"R03.pdf\")\n    assert [unit.locator for unit in result.units] == [\"page:1\", \"page:2\"]\n    assert \"Backend Engineer\" in result.units[0].text\n    assert \"Skills: Python, REST, Docker\" in result.units[1].text\n\n\ndef test_two_columns(corpus):\n    result = extract(corpus / \"R05.pdf\")\n    assert result.status == \"review\"\n    assert \"possible_columns_review\" in result.flags\n    assert \"Analytics Engineer\" in result.units[0].text\n    assert \"SQL, Python, Pandas\" in result.units[0].text\n\n\ndef test_docx_paragraphs(corpus):\n    result = extract(corpus / \"R02.docx\")\n    assert result.status == \"ok\"\n    assert result.units[1].locator == \"paragraph:2\"\n    assert result.units[1].text == \"Title: Data Engineer\"\n    assert \"•\" in result.units[-1].raw\n    assert result.units[-1].text.startswith(\"- \")\n\n\ndef test_docx_table(corpus):\n    result = extract(corpus / \"R06.docx\")\n    assert \"table_order_review\" in result.flags\n    assert result.units[4].locator == \"table:5/row:1/cell:1/paragraph:1\"\n    assert \"Kubernetes\" in result.units[4].text\n",
      "highlight": [
        [
          87,
          91
        ]
      ],
      "goal": "Verify Word table cell references",
      "mentor": [
        "Word paragraph behavior is covered. Inspect the table fixture, verify its review warning and confirm the skill text is traceable to the expected specific table cell."
      ],
      "check": "What does the nested table locator communicate?",
      "links": [
        98
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:99"
    },
    {
      "id": 100,
      "title": "Define invalid and unavailable examples",
      "phase": "Verify extraction",
      "path": "tests/test_extract.py",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n\n\ndef test_pdf_page_evidence(corpus):\n    result = extract(corpus / \"R01.pdf\")\n    assert result.status == \"ok\"\n    assert result.units[0].locator == \"page:1\"\n    assert \"Python Developer\" in result.units[0].raw\n\n\ndef test_multipage(corpus):\n    result = extract(corpus / \"R03.pdf\")\n    assert [unit.locator for unit in result.units] == [\"page:1\", \"page:2\"]\n    assert \"Backend Engineer\" in result.units[0].text\n    assert \"Skills: Python, REST, Docker\" in result.units[1].text\n\n\ndef test_two_columns(corpus):\n    result = extract(corpus / \"R05.pdf\")\n    assert result.status == \"review\"\n    assert \"possible_columns_review\" in result.flags\n    assert \"Analytics Engineer\" in result.units[0].text\n    assert \"SQL, Python, Pandas\" in result.units[0].text\n\n\ndef test_docx_paragraphs(corpus):\n    result = extract(corpus / \"R02.docx\")\n    assert result.status == \"ok\"\n    assert result.units[1].locator == \"paragraph:2\"\n    assert result.units[1].text == \"Title: Data Engineer\"\n    assert \"•\" in result.units[-1].raw\n    assert result.units[-1].text.startswith(\"- \")\n\n\ndef test_docx_table(corpus):\n    result = extract(corpus / \"R06.docx\")\n    assert \"table_order_review\" in result.flags\n    assert result.units[4].locator == \"table:5/row:1/cell:1/paragraph:1\"\n    assert \"Kubernetes\" in result.units[4].text\n\n\n@pytest.mark.parametrize(\"name, flag\", [\n    (\"blank.pdf\", \"no_text\"),\n    (\"empty.docx\", \"no_text\"),\n    (\"scanned.pdf\", \"image_only_or_scanned\"),\n    (\"corrupt.pdf\", \"unreadable_or_encrypted\"),\n    (\"corrupt.docx\", \"unreadable_or_encrypted\"),\n    (\"missing.pdf\", \"unreadable_or_encrypted\"),\n",
      "highlight": [
        [
          94,
          100
        ]
      ],
      "goal": "Define invalid and unavailable examples",
      "mentor": [
        "Valid layouts have focused tests, but invalid inputs need their own cases. Parameterize a single verification over empty, scanned, corrupt and missing documents with explicit expected warnings."
      ],
      "check": "Why parameterize these input cases?",
      "links": [
        99
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:100"
    },
    {
      "id": 101,
      "title": "Assert invalid results without guessed text",
      "phase": "Verify extraction",
      "path": "tests/test_extract.py",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n\n\ndef test_pdf_page_evidence(corpus):\n    result = extract(corpus / \"R01.pdf\")\n    assert result.status == \"ok\"\n    assert result.units[0].locator == \"page:1\"\n    assert \"Python Developer\" in result.units[0].raw\n\n\ndef test_multipage(corpus):\n    result = extract(corpus / \"R03.pdf\")\n    assert [unit.locator for unit in result.units] == [\"page:1\", \"page:2\"]\n    assert \"Backend Engineer\" in result.units[0].text\n    assert \"Skills: Python, REST, Docker\" in result.units[1].text\n\n\ndef test_two_columns(corpus):\n    result = extract(corpus / \"R05.pdf\")\n    assert result.status == \"review\"\n    assert \"possible_columns_review\" in result.flags\n    assert \"Analytics Engineer\" in result.units[0].text\n    assert \"SQL, Python, Pandas\" in result.units[0].text\n\n\ndef test_docx_paragraphs(corpus):\n    result = extract(corpus / \"R02.docx\")\n    assert result.status == \"ok\"\n    assert result.units[1].locator == \"paragraph:2\"\n    assert result.units[1].text == \"Title: Data Engineer\"\n    assert \"•\" in result.units[-1].raw\n    assert result.units[-1].text.startswith(\"- \")\n\n\ndef test_docx_table(corpus):\n    result = extract(corpus / \"R06.docx\")\n    assert \"table_order_review\" in result.flags\n    assert result.units[4].locator == \"table:5/row:1/cell:1/paragraph:1\"\n    assert \"Kubernetes\" in result.units[4].text\n\n\n@pytest.mark.parametrize(\"name, flag\", [\n    (\"blank.pdf\", \"no_text\"),\n    (\"empty.docx\", \"no_text\"),\n    (\"scanned.pdf\", \"image_only_or_scanned\"),\n    (\"corrupt.pdf\", \"unreadable_or_encrypted\"),\n    (\"corrupt.docx\", \"unreadable_or_encrypted\"),\n    (\"missing.pdf\", \"unreadable_or_encrypted\"),\n    (\"file.txt\", \"unsupported_format\"),\n])\ndef test_invalid(corpus, name, flag):\n    result = extract(corpus / name)\n    assert result.status == \"invalid\"\n    assert flag in result.flags\n    assert not any(unit.text for unit in result.units)\n",
      "highlight": [
        [
          101,
          107
        ]
      ],
      "goal": "Assert invalid results without guessed text",
      "mentor": [
        "Finish the failure-case table and verify each result. A malformed, absent or unextractable document must be marked invalid and must not yield invented evidence."
      ],
      "check": "What does the invalid-case test forbid?",
      "links": [
        100
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:101"
    },
    {
      "id": 102,
      "title": "Prevent corpus overwrite",
      "phase": "Verify extraction",
      "path": "tests/test_extract.py",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n\n\ndef test_pdf_page_evidence(corpus):\n    result = extract(corpus / \"R01.pdf\")\n    assert result.status == \"ok\"\n    assert result.units[0].locator == \"page:1\"\n    assert \"Python Developer\" in result.units[0].raw\n\n\ndef test_multipage(corpus):\n    result = extract(corpus / \"R03.pdf\")\n    assert [unit.locator for unit in result.units] == [\"page:1\", \"page:2\"]\n    assert \"Backend Engineer\" in result.units[0].text\n    assert \"Skills: Python, REST, Docker\" in result.units[1].text\n\n\ndef test_two_columns(corpus):\n    result = extract(corpus / \"R05.pdf\")\n    assert result.status == \"review\"\n    assert \"possible_columns_review\" in result.flags\n    assert \"Analytics Engineer\" in result.units[0].text\n    assert \"SQL, Python, Pandas\" in result.units[0].text\n\n\ndef test_docx_paragraphs(corpus):\n    result = extract(corpus / \"R02.docx\")\n    assert result.status == \"ok\"\n    assert result.units[1].locator == \"paragraph:2\"\n    assert result.units[1].text == \"Title: Data Engineer\"\n    assert \"•\" in result.units[-1].raw\n    assert result.units[-1].text.startswith(\"- \")\n\n\ndef test_docx_table(corpus):\n    result = extract(corpus / \"R06.docx\")\n    assert \"table_order_review\" in result.flags\n    assert result.units[4].locator == \"table:5/row:1/cell:1/paragraph:1\"\n    assert \"Kubernetes\" in result.units[4].text\n\n\n@pytest.mark.parametrize(\"name, flag\", [\n    (\"blank.pdf\", \"no_text\"),\n    (\"empty.docx\", \"no_text\"),\n    (\"scanned.pdf\", \"image_only_or_scanned\"),\n    (\"corrupt.pdf\", \"unreadable_or_encrypted\"),\n    (\"corrupt.docx\", \"unreadable_or_encrypted\"),\n    (\"missing.pdf\", \"unreadable_or_encrypted\"),\n    (\"file.txt\", \"unsupported_format\"),\n])\ndef test_invalid(corpus, name, flag):\n    result = extract(corpus / name)\n    assert result.status == \"invalid\"\n    assert flag in result.flags\n    assert not any(unit.text for unit in result.units)\n\n\ndef test_generate_no_overwrite(corpus):\n    with pytest.raises(FileExistsError):\n        generate(ROOT / \"data/profiles.tsv\", corpus)\n",
      "highlight": [
        [
          110,
          112
        ]
      ],
      "goal": "Prevent corpus overwrite",
      "mentor": [
        "Failure handling covers existing files and invalid documents. Verify that trying to generate into an existing corpus folder fails rather than overwriting previously generated resume files."
      ],
      "check": "What exception should repeated corpus generation raise?",
      "links": [
        101
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:102"
    },
    {
      "id": 103,
      "title": "Reject untrusted filename identifiers",
      "phase": "Verify extraction",
      "path": "tests/test_extract.py",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n\n\ndef test_pdf_page_evidence(corpus):\n    result = extract(corpus / \"R01.pdf\")\n    assert result.status == \"ok\"\n    assert result.units[0].locator == \"page:1\"\n    assert \"Python Developer\" in result.units[0].raw\n\n\ndef test_multipage(corpus):\n    result = extract(corpus / \"R03.pdf\")\n    assert [unit.locator for unit in result.units] == [\"page:1\", \"page:2\"]\n    assert \"Backend Engineer\" in result.units[0].text\n    assert \"Skills: Python, REST, Docker\" in result.units[1].text\n\n\ndef test_two_columns(corpus):\n    result = extract(corpus / \"R05.pdf\")\n    assert result.status == \"review\"\n    assert \"possible_columns_review\" in result.flags\n    assert \"Analytics Engineer\" in result.units[0].text\n    assert \"SQL, Python, Pandas\" in result.units[0].text\n\n\ndef test_docx_paragraphs(corpus):\n    result = extract(corpus / \"R02.docx\")\n    assert result.status == \"ok\"\n    assert result.units[1].locator == \"paragraph:2\"\n    assert result.units[1].text == \"Title: Data Engineer\"\n    assert \"•\" in result.units[-1].raw\n    assert result.units[-1].text.startswith(\"- \")\n\n\ndef test_docx_table(corpus):\n    result = extract(corpus / \"R06.docx\")\n    assert \"table_order_review\" in result.flags\n    assert result.units[4].locator == \"table:5/row:1/cell:1/paragraph:1\"\n    assert \"Kubernetes\" in result.units[4].text\n\n\n@pytest.mark.parametrize(\"name, flag\", [\n    (\"blank.pdf\", \"no_text\"),\n    (\"empty.docx\", \"no_text\"),\n    (\"scanned.pdf\", \"image_only_or_scanned\"),\n    (\"corrupt.pdf\", \"unreadable_or_encrypted\"),\n    (\"corrupt.docx\", \"unreadable_or_encrypted\"),\n    (\"missing.pdf\", \"unreadable_or_encrypted\"),\n    (\"file.txt\", \"unsupported_format\"),\n])\ndef test_invalid(corpus, name, flag):\n    result = extract(corpus / name)\n    assert result.status == \"invalid\"\n    assert flag in result.flags\n    assert not any(unit.text for unit in result.units)\n\n\ndef test_generate_no_overwrite(corpus):\n    with pytest.raises(FileExistsError):\n        generate(ROOT / \"data/profiles.tsv\", corpus)\n\n\ndef test_reject_unsafe_id(tmp_path):\n    source = tmp_path / \"bad.tsv\"\n    text = (ROOT / \"data/profiles.tsv\").read_text()\n    source.write_text(text.replace(\"R01\", \"../escape\"))\n    output = tmp_path / \"safe\"\n    with pytest.raises(ValueError):\n        generate(source, output)\n    assert not output.exists()\n",
      "highlight": [
        [
          115,
          122
        ]
      ],
      "goal": "Reject untrusted filename identifiers",
      "mentor": [
        "One final safety test changes a synthetic profile identifier into a parent-directory path. Verify that input validation stops the generator before it creates an output folder."
      ],
      "check": "Why test an identifier containing ../?",
      "links": [
        102
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:103"
    },
    {
      "id": 104,
      "title": "Import and prepare the real upstream contract test",
      "phase": "Verify extraction",
      "path": "tests/test_extract.py",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n\n\ndef test_pdf_page_evidence(corpus):\n    result = extract(corpus / \"R01.pdf\")\n    assert result.status == \"ok\"\n    assert result.units[0].locator == \"page:1\"\n    assert \"Python Developer\" in result.units[0].raw\n\n\ndef test_multipage(corpus):\n    result = extract(corpus / \"R03.pdf\")\n    assert [unit.locator for unit in result.units] == [\"page:1\", \"page:2\"]\n    assert \"Backend Engineer\" in result.units[0].text\n    assert \"Skills: Python, REST, Docker\" in result.units[1].text\n\n\ndef test_two_columns(corpus):\n    result = extract(corpus / \"R05.pdf\")\n    assert result.status == \"review\"\n    assert \"possible_columns_review\" in result.flags\n    assert \"Analytics Engineer\" in result.units[0].text\n    assert \"SQL, Python, Pandas\" in result.units[0].text\n\n\ndef test_docx_paragraphs(corpus):\n    result = extract(corpus / \"R02.docx\")\n    assert result.status == \"ok\"\n    assert result.units[1].locator == \"paragraph:2\"\n    assert result.units[1].text == \"Title: Data Engineer\"\n    assert \"•\" in result.units[-1].raw\n    assert result.units[-1].text.startswith(\"- \")\n\n\ndef test_docx_table(corpus):\n    result = extract(corpus / \"R06.docx\")\n    assert \"table_order_review\" in result.flags\n    assert result.units[4].locator == \"table:5/row:1/cell:1/paragraph:1\"\n    assert \"Kubernetes\" in result.units[4].text\n\n\n@pytest.mark.parametrize(\"name, flag\", [\n    (\"blank.pdf\", \"no_text\"),\n    (\"empty.docx\", \"no_text\"),\n    (\"scanned.pdf\", \"image_only_or_scanned\"),\n    (\"corrupt.pdf\", \"unreadable_or_encrypted\"),\n    (\"corrupt.docx\", \"unreadable_or_encrypted\"),\n    (\"missing.pdf\", \"unreadable_or_encrypted\"),\n    (\"file.txt\", \"unsupported_format\"),\n])\ndef test_invalid(corpus, name, flag):\n    result = extract(corpus / name)\n    assert result.status == \"invalid\"\n    assert flag in result.flags\n    assert not any(unit.text for unit in result.units)\n\n\ndef test_generate_no_overwrite(corpus):\n    with pytest.raises(FileExistsError):\n        generate(ROOT / \"data/profiles.tsv\", corpus)\n\n\ndef test_reject_unsafe_id(tmp_path):\n    source = tmp_path / \"bad.tsv\"\n    text = (ROOT / \"data/profiles.tsv\").read_text()\n    source.write_text(text.replace(\"R01\", \"../escape\"))\n    output = tmp_path / \"safe\"\n    with pytest.raises(ValueError):\n        generate(source, output)\n    assert not output.exists()\n\n\ndef test_upstream_page_contract(corpus):\n    from page_ingest.extract import extract_pages\n    from pypdf import PdfReader\n",
      "highlight": [
        [
          125,
          127
        ]
      ],
      "goal": "Import and prepare the real upstream contract test",
      "mentor": [
        "The extractor relies on the earlier page reader rather than a mock or copied implementation. Import that public function and prepare a real PDF for comparison."
      ],
      "check": "What does this integration test import?",
      "links": [
        103
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:104"
    },
    {
      "id": 105,
      "title": "Verify upstream raw evidence and physical page IDs",
      "phase": "Verify extraction",
      "path": "tests/test_extract.py",
      "snapshot": "import csv\nfrom pathlib import Path\n\nimport pytest\n\nfrom resume_extract.extract import extract, normalize\nfrom resume_extract.fixtures import generate, read_profiles\n\nROOT = Path(__file__).resolve().parents[1]\n\n\n@pytest.fixture(scope=\"module\")\ndef corpus(tmp_path_factory):\n    folder = tmp_path_factory.mktemp(\"corpus\") / \"resumes\"\n    assert generate(ROOT / \"data/profiles.tsv\", folder) == 20\n    return folder\n\n\ndef test_normalize():\n    assert normalize(\"  Hello\\u00a0 world\\n\\n • item\\t here \") == \"Hello world\\n- item here\"\n\n\ndef test_corpus_and_labels(corpus):\n    rows = read_profiles(ROOT / \"data/profiles.tsv\")\n    assert len(rows) == len({row[\"id\"] for row in rows}) == 20\n    assert {row[\"level\"] for row in rows} == {\"Junior\", \"Mid\", \"Senior\"}\n    assert {row[\"layout\"] for row in rows} == {\"single\", \"columns\", \"table\", \"multipage\"}\n    assert len(list(corpus.glob(\"R*.pdf\"))) == 10\n    assert len(list(corpus.glob(\"R*.docx\"))) == 10\n    for row in rows:\n        result = extract(corpus / f\"{row['id']}.{row['format']}\")\n        assert result.status in {\"ok\", \"review\"}\n        assert result.units and all(unit.locator for unit in result.units)\n        assert all(unit.text == normalize(unit.raw) for unit in result.units)\n    with (ROOT / \"evals/gold.tsv\").open() as handle:\n        gold = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    assert len(gold) == len({row[\"id\"] for row in gold}) == 15\n    for record in gold:\n        path = next(corpus.glob(record[\"id\"] + \".*\"))\n        text = \"\\n\".join(unit.text for unit in extract(path).units)\n        for field in (\"title\", \"company\", \"start\", \"end\"):\n            assert record[field] in text\n        assert all(skill in text for skill in record[\"skills\"].split(\";\"))\n\n\ndef test_manual_order_and_jds():\n    with (ROOT / \"evals/manual-fit.tsv\").open() as handle:\n        order = list(csv.DictReader(handle, delimiter=\"\\t\"))\n    ids = {row[\"id\"] for row in read_profiles(ROOT / \"data/profiles.tsv\")}\n    assert [int(row[\"position\"]) for row in order] == list(range(1, 11))\n    assert len({row[\"id\"] for row in order}) == 10\n    assert all(row[\"id\"] in ids and row[\"rationale\"] for row in order)\n    assert len(list((ROOT / \"data\").glob(\"jd-*.txt\"))) == 2\n\n\ndef test_pdf_page_evidence(corpus):\n    result = extract(corpus / \"R01.pdf\")\n    assert result.status == \"ok\"\n    assert result.units[0].locator == \"page:1\"\n    assert \"Python Developer\" in result.units[0].raw\n\n\ndef test_multipage(corpus):\n    result = extract(corpus / \"R03.pdf\")\n    assert [unit.locator for unit in result.units] == [\"page:1\", \"page:2\"]\n    assert \"Backend Engineer\" in result.units[0].text\n    assert \"Skills: Python, REST, Docker\" in result.units[1].text\n\n\ndef test_two_columns(corpus):\n    result = extract(corpus / \"R05.pdf\")\n    assert result.status == \"review\"\n    assert \"possible_columns_review\" in result.flags\n    assert \"Analytics Engineer\" in result.units[0].text\n    assert \"SQL, Python, Pandas\" in result.units[0].text\n\n\ndef test_docx_paragraphs(corpus):\n    result = extract(corpus / \"R02.docx\")\n    assert result.status == \"ok\"\n    assert result.units[1].locator == \"paragraph:2\"\n    assert result.units[1].text == \"Title: Data Engineer\"\n    assert \"•\" in result.units[-1].raw\n    assert result.units[-1].text.startswith(\"- \")\n\n\ndef test_docx_table(corpus):\n    result = extract(corpus / \"R06.docx\")\n    assert \"table_order_review\" in result.flags\n    assert result.units[4].locator == \"table:5/row:1/cell:1/paragraph:1\"\n    assert \"Kubernetes\" in result.units[4].text\n\n\n@pytest.mark.parametrize(\"name, flag\", [\n    (\"blank.pdf\", \"no_text\"),\n    (\"empty.docx\", \"no_text\"),\n    (\"scanned.pdf\", \"image_only_or_scanned\"),\n    (\"corrupt.pdf\", \"unreadable_or_encrypted\"),\n    (\"corrupt.docx\", \"unreadable_or_encrypted\"),\n    (\"missing.pdf\", \"unreadable_or_encrypted\"),\n    (\"file.txt\", \"unsupported_format\"),\n])\ndef test_invalid(corpus, name, flag):\n    result = extract(corpus / name)\n    assert result.status == \"invalid\"\n    assert flag in result.flags\n    assert not any(unit.text for unit in result.units)\n\n\ndef test_generate_no_overwrite(corpus):\n    with pytest.raises(FileExistsError):\n        generate(ROOT / \"data/profiles.tsv\", corpus)\n\n\ndef test_reject_unsafe_id(tmp_path):\n    source = tmp_path / \"bad.tsv\"\n    text = (ROOT / \"data/profiles.tsv\").read_text()\n    source.write_text(text.replace(\"R01\", \"../escape\"))\n    output = tmp_path / \"safe\"\n    with pytest.raises(ValueError):\n        generate(source, output)\n    assert not output.exists()\n\n\ndef test_upstream_page_contract(corpus):\n    from page_ingest.extract import extract_pages\n    from pypdf import PdfReader\n\n    path = corpus / \"R03.pdf\"\n    upstream = extract_pages(path.name, PdfReader(path, strict=True))\n    result = extract(path)\n    assert [unit.raw for unit in result.units] == [row.raw_text for row in upstream]\n    assert [unit.locator for unit in result.units] == [f\"page:{row.page}\" for row in upstream]\n",
      "highlight": [
        [
          129,
          133
        ]
      ],
      "goal": "Verify upstream raw evidence and physical page IDs",
      "mentor": [
        "Call the upstream reader and our resume adapter on the identical multi-page file. Verify that both raw strings and physical page identities agree without any fabricated text."
      ],
      "check": "How do we verify the adapter preserves upstream provenance?",
      "links": [
        104
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:105"
    },
    {
      "id": 106,
      "title": "Run the real automated tests",
      "phase": "Verify extraction",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the real automated tests",
      "mentor": [
        "All fixture and failure checks are in place. Run pytest in the locked environment to verify text extraction, corpus counts, evidence provenance and safe generation together."
      ],
      "check": "What does a passing test suite establish here?",
      "links": [
        105
      ],
      "command": "uv run --locked pytest -q",
      "output": ".................. [100%]\n18 passed",
      "focus": null,
      "eventId": "step:106"
    }
  ],
  "result": {
    "id": 107,
    "title": "Your finished local resume extractor",
    "description": "Recorded installed-CLI outputs from real, synthetic PDF and DOCX files. The extracted units preserve page/paragraph locators, raw text, normalized text and flags.",
    "examples": [
      {
        "title": "Inspect a single-page PDF",
        "url": "uv run --locked resume-extract inspect generated/resumes/R01.pdf",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"file\": \"R01.pdf\",\n  \"status\": \"ok\",\n  \"units\": [\n    {\n      \"locator\": \"page:1\",\n      \"raw\": \"SYNTHETIC RESUME R01 | Junior\\nTitle: Python Developer\\nCompany: Example Studio\\nDates: 2024-01 to 2025-06\\nSkills: Python, SQL\\n- Built a local inventory query tool.\\n\",\n      \"text\": \"SYNTHETIC RESUME R01 | Junior\\nTitle: Python Developer\\nCompany: Example Studio\\nDates: 2024-01 to 2025-06\\nSkills: Python, SQL\\n- Built a local inventory query tool.\",\n      \"flags\": []\n    }\n  ],\n  \"flags\": []\n}",
        "bodyLabel": "stdout · JSON",
        "step": 81
      },
      {
        "title": "Inspect a two-column PDF",
        "url": "uv run --locked resume-extract inspect generated/resumes/R05.pdf",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"file\": \"R05.pdf\",\n  \"status\": \"review\",\n  \"units\": [\n    {\n      \"locator\": \"page:1\",\n      \"raw\": \"SYNTHETIC RESUME R05 | Mid\\nTitle: Analytics Engineer\\nCompany: Demo Metrics\\nDates: 2022-01 to 2025-09\\nSkills: SQL, Python, Pandas\\n- Created reproducible reports.\\n\",\n      \"text\": \"SYNTHETIC RESUME R05 | Mid\\nTitle: Analytics Engineer\\nCompany: Demo Metrics\\nDates: 2022-01 to 2025-09\\nSkills: SQL, Python, Pandas\\n- Created reproducible reports.\",\n      \"flags\": [\n        \"possible_columns_review\"\n      ]\n    }\n  ],\n  \"flags\": [\n    \"possible_columns_review\"\n  ]\n}",
        "bodyLabel": "stdout · JSON",
        "step": 82
      },
      {
        "title": "Inspect Word paragraph evidence",
        "url": "uv run --locked resume-extract inspect generated/resumes/R02.docx",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"file\": \"R02.docx\",\n  \"status\": \"ok\",\n  \"units\": [\n    {\n      \"locator\": \"paragraph:1\",\n      \"raw\": \"SYNTHETIC RESUME R02 | Mid\",\n      \"text\": \"SYNTHETIC RESUME R02 | Mid\",\n      \"flags\": []\n    },\n    {\n      \"locator\": \"paragraph:2\",\n      \"raw\": \"Title: Data Engineer\",\n      \"text\": \"Title: Data Engineer\",\n      \"flags\": []\n    },\n    {\n      \"locator\": \"paragraph:3\",\n      \"raw\": \"Company: Demo Pipeline Co\",\n      \"text\": \"Company: Demo Pipeline Co\",\n      \"flags\": []\n    },\n    {\n      \"locator\": \"paragraph:4\",\n      \"raw\": \"Dates: 2021-03 to 2025-04\",\n      \"text\": \"Dates: 2021-03 to 2025-04\",\n      \"flags\": []\n    },\n    {\n      \"locator\": \"paragraph:5\",\n      \"raw\": \"Skills: Python, SQL, Docker\",\n      \"text\": \"Skills: Python, SQL, Docker\",\n      \"flags\": []\n    },\n    {\n      \"locator\": \"paragraph:6\",\n      \"raw\": \"• Maintained batch data pipelines.\",\n      \"text\": \"- Maintained batch data pipelines.\",\n      \"flags\": []\n    }\n  ],\n  \"flags\": []\n}",
        "bodyLabel": "stdout · JSON",
        "step": 83
      },
      {
        "title": "Flag an image-only scanned PDF",
        "url": "uv run --locked resume-extract inspect generated/resumes/scanned.pdf",
        "method": "CLI",
        "status": "Exit 1",
        "body": "{\n  \"file\": \"scanned.pdf\",\n  \"status\": \"invalid\",\n  \"units\": [\n    {\n      \"locator\": \"page:1\",\n      \"raw\": \"\",\n      \"text\": \"\",\n      \"flags\": [\n        \"image_only_or_scanned\"\n      ]\n    }\n  ],\n  \"flags\": [\n    \"image_only_or_scanned\"\n  ]\n}",
        "bodyLabel": "stdout · JSON",
        "step": 84
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 18,
      "failures": 0,
      "errors": 0,
      "result": "18 passed",
      "step": 106
    },
    "note": "20 synthetic resumes (10 PDF, 10 DOCX) and five failure fixtures generated and saved; 15 authored gold profiles, ten manual document-fit references and two synthetic JDs. Actual upstream D02-M02 package integration verified; no hiring decisions, OCR or model calls."
  },
  "review": {
    "id": 108,
    "title": "Learning and confidence checklist",
    "description": "Check what you can reproduce independently. This is a learner self-assessment, not measured mastery or a claim of universal PDF/DOCX extraction.",
    "items": [
      {
        "id": "package",
        "label": "I can install a locked Python package.",
        "step": 77
      },
      {
        "id": "dataset",
        "label": "I can distinguish synthetic records from real personal resumes.",
        "step": 21
      },
      {
        "id": "gold",
        "label": "I can keep gold labels separate from extracted output.",
        "step": 32
      },
      {
        "id": "manual",
        "label": "I can explain the pre-scoring document-fit reference order.",
        "step": 94
      },
      {
        "id": "pdf",
        "label": "I can extract selectable PDF page text with provenance.",
        "step": 63
      },
      {
        "id": "raw",
        "label": "I can preserve raw text while normalizing a separate value.",
        "step": 62
      },
      {
        "id": "scan",
        "label": "I can flag image-only PDF pages without claiming OCR.",
        "step": 84
      },
      {
        "id": "word",
        "label": "I can identify Word paragraph evidence locations.",
        "step": 67
      },
      {
        "id": "table",
        "label": "I can identify table cell evidence and explain review warnings.",
        "step": 68
      },
      {
        "id": "columns",
        "label": "I can inspect a two-column PDF and recognize its review flag.",
        "step": 82
      },
      {
        "id": "errors",
        "label": "I can distinguish ok, review and invalid document states.",
        "step": 70
      },
      {
        "id": "generator",
        "label": "I can generate a fresh document corpus without overwriting it.",
        "step": 79
      },
      {
        "id": "tests",
        "label": "I can run the automated tests and interpret their scope.",
        "step": 106
      }
    ]
  }
};
