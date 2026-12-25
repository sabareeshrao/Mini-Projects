globalThis.MINI_PROJECT={
  "title": "Local Resume Contact Separation and Anonymization",
  "projectId": "ai-d05-m02-resume-anonymization",
  "stack": [
    "Python 3.12",
    "uv",
    "resume-extract 0.1.0",
    "pytest"
  ],
  "files": [
    "pyproject.toml",
    "src/resume_privacy/__init__.py",
    "src/resume_privacy/models.py",
    "src/resume_privacy/redact.py",
    "src/resume_privacy/demo.py",
    "src/resume_privacy/cli.py",
    "tests/test_privacy.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — build a privacy boundary before extraction",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Separate private contact information from evidence before any model call.",
    "mentor": [
      "Before sending a resume to a future model, separate private contact details from job-relevant evidence locally. This lesson reuses the previous real PDF/DOCX extractor, removes supported identity text and requires a human review before constructing a downstream payload.",
      "Python 3.12, uv 0.13.15, Bash or Git Bash. Clone the whole Mini-Projects repository to resolve D05-M01 resume-extract 0.1.0 and its Day 02 sibling dependencies. Use only fictional or authorized local documents. Initial dependency installation needs the package registry; processing needs no network or model. The browser is a static coding replay. Rules are limited to supported labeled English fixtures; review is always required."
    ],
    "check": "Why should contact details never enter a downstream scoring payload?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Local Resume Contact Separation and Anonymization",
      "description": "Before sending a resume to a future model, separate private contact details from job-relevant evidence locally. This lesson reuses the previous real PDF/DOCX extractor, removes supported identity text and requires a human review before constructing a downstream payload.",
      "flow": [
        {
          "label": "Local PDF / DOCX",
          "detail": "D05-M01 actual text extraction"
        },
        {
          "label": "Private ContactInfo",
          "detail": "Names, emails, phones and addresses stay local"
        },
        {
          "label": "Redacted evidence",
          "detail": "Original structural locator + sanitized text; unknown input blocked"
        },
        {
          "label": "Explicit local review",
          "detail": "Only evidence may be exported after review; no model calls"
        }
      ],
      "examples": [
        {
          "request": "Name and phone, title and role history",
          "status": "review_required",
          "body": "Title: Python Developer · Dates: 2022-01 to 2025-06"
        },
        {
          "request": "Unknown heading or unreadable input",
          "status": "blocked",
          "body": "No evidence is released."
        }
      ],
      "prerequisites": "Python 3.12, uv 0.13.15, Bash or Git Bash. Clone the whole Mini-Projects repository to resolve D05-M01 resume-extract 0.1.0 and its Day 02 sibling dependencies. Use only fictional or authorized local documents. Initial dependency installation needs the package registry; processing needs no network or model. The browser is a static coding replay. Rules are limited to supported labeled English fixtures; review is always required.",
      "roadmap": [
        "Install a locked package that depends on the actual prior reader.",
        "Define separate private contact and evidence records.",
        "Collect contacts first, mask repeated values and preserve role dates.",
        "Require explicit review and verify sanitized evidence quotes.",
        "Run local demo commands and real integration/privacy tests."
      ],
      "concepts": [
        {
          "name": "Personal identifying information",
          "description": "Data such as a person's name, email, telephone or address."
        },
        {
          "name": "Redaction",
          "description": "Replace or omit sensitive text without inventing experience."
        },
        {
          "name": "Dataclass",
          "description": "A Python record with explicit named fields."
        },
        {
          "name": "Allowlist",
          "description": "A list of supported line shapes; everything unknown is withheld."
        },
        {
          "name": "Evidence locator",
          "description": "The structural page, paragraph or table position inherited from the reader."
        },
        {
          "name": "Review gate",
          "description": "A separate explicit local review before a downstream payload is produced."
        },
        {
          "name": "Exact quote check",
          "description": "Find the literal quote at its original locator in the redacted evidence, not raw text."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner–intermediate · Agentic AI 05",
          "Local privacy preprocessing, no scoring."
        ],
        [
          "Language",
          "Python 3.12",
          "Typed records, regular expressions and local CLI."
        ],
        [
          "Upstream package",
          "resume-extract 0.1.0",
          "Actual D05-M01 reader for PDF and DOCX."
        ],
        [
          "Build tool",
          "uv 0.13.15 · setuptools 80.9.0",
          "Reproducible local install with sibling packages."
        ],
        [
          "Testing",
          "pytest 8.3.5",
          "Real documents, privacy boundary and command diagnostics."
        ],
        [
          "Infrastructure",
          "Local filesystem; no inference",
          "No keys or paid services."
        ]
      ]
    }
  },
  "steps": [
    {
      "id": 1,
      "title": "Locate your practice checkout",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate your practice checkout",
      "mentor": [
        "Begin in the root of your practice Mini-Projects checkout. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell."
      ],
      "check": "What does pwd display?",
      "links": [],
      "command": "pwd",
      "output": "Expected: path to your practice Mini-Projects checkout.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create the project folder",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the project folder",
      "mentor": [
        "Prepare a separate location for this mini-project. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell."
      ],
      "check": "Why use a separate folder?",
      "links": [
        1
      ],
      "command": "mkdir -p ai-d05-m02-resume-anonymization/project",
      "output": "Expected: directory created.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the project folder",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the project folder",
      "mentor": [
        "Move into the new project while keeping sibling packages accessible. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell."
      ],
      "check": "What does cd change?",
      "links": [
        2
      ],
      "command": "cd ai-d05-m02-resume-anonymization/project",
      "output": "Expected: inside ai-d05-m02-resume-anonymization/project.",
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
        "Confirm the interpreter matches the supported Python version. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell."
      ],
      "check": "Which Python series is required?",
      "links": [
        3
      ],
      "command": "python --version",
      "output": "Python 3.12.16 (verified locally; patch versions may differ).",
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
        "Confirm the package manager is available before resolving dependencies. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell."
      ],
      "check": "Why use uv here?",
      "links": [
        4
      ],
      "command": "uv --version",
      "output": "uv 0.13.15 (tested version; see README).",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Inspect the empty workspace",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the empty workspace",
      "mentor": [
        "List the new directory before adding files. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell."
      ],
      "check": "What does ls -a include?",
      "links": [
        5
      ],
      "command": "ls -a",
      "output": "Expected: .  ..",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create pyproject.toml",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create pyproject.toml",
      "mentor": [
        "Create the empty file before inserting any source code. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell."
      ],
      "check": "Why create pyproject.toml before editing?",
      "links": [
        6
      ],
      "command": "touch pyproject.toml",
      "output": "Expected: empty file created.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Select the package builder",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Select the package builder",
      "mentor": [
        "Pin the same build backend used by the earlier Python lesson. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "What is a build backend?",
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
      "title": "Pin the reader dependency",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-privacy\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"resume-extract==0.1.0\"]\n\n",
      "highlight": [
        [
          5,
          9
        ]
      ],
      "goal": "Pin the reader dependency",
      "mentor": [
        "Name our package and depend on the actual prior resume reader. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why pin resume-extract?",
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
      "title": "Register a command",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-privacy\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"resume-extract==0.1.0\"]\n\n[project.scripts]\nresume-privacy = \"resume_privacy.cli:main\"\n\n",
      "highlight": [
        [
          11,
          12
        ]
      ],
      "goal": "Register a command",
      "mentor": [
        "Expose one local command for a privacy preview. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "What happens when resume-privacy runs?",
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
      "title": "Find packages under src",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-privacy\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"resume-extract==0.1.0\"]\n\n[project.scripts]\nresume-privacy = \"resume_privacy.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n",
      "highlight": [
        [
          14,
          15
        ]
      ],
      "goal": "Find packages under src",
      "mentor": [
        "Use the established modular Python source layout. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why place packages under src?",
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
      "title": "Resolve sibling packages",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-privacy\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"resume-extract==0.1.0\"]\n\n[project.scripts]\nresume-privacy = \"resume_privacy.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nresume-extract = { path = \"../../ai-d05-m01-resume-dataset-extractor/project\", editable = true }\npage-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n\n",
      "highlight": [
        [
          17,
          20
        ]
      ],
      "goal": "Resolve sibling packages",
      "mentor": [
        "Locate the existing editable packages without copying their code. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why include the Day 02 paths?",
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
      "title": "Pin the test dependency",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-privacy\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"resume-extract==0.1.0\"]\n\n[project.scripts]\nresume-privacy = \"resume_privacy.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nresume-extract = { path = \"../../ai-d05-m01-resume-dataset-extractor/project\", editable = true }\npage-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          22,
          23
        ]
      ],
      "goal": "Pin the test dependency",
      "mentor": [
        "Add the test runner only to the development dependency group. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why is pytest a development dependency?",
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
      "title": "Create the Python package directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the Python package directory",
      "mentor": [
        "Prepare the importable local package named resume_privacy. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell."
      ],
      "check": "What does mkdir -p do?",
      "links": [
        13
      ],
      "command": "mkdir -p src/resume_privacy",
      "output": "Expected: source directory created.",
      "focus": null,
      "eventId": "step:14"
    },
    {
      "id": 15,
      "title": "Create __init__.py",
      "phase": "Package foundations",
      "path": "src/resume_privacy/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create __init__.py",
      "mentor": [
        "Create the empty file before inserting any source code. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell."
      ],
      "check": "Why create __init__.py before editing?",
      "links": [
        14
      ],
      "command": "touch src/resume_privacy/__init__.py",
      "output": "Expected: empty file created.",
      "focus": null,
      "eventId": "step:15"
    },
    {
      "id": 16,
      "title": "Record the package version",
      "phase": "Package foundations",
      "path": "src/resume_privacy/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Record the package version",
      "mentor": [
        "Mark the small public contract with its initial version identifier. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "What does __version__ communicate?",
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
      "title": "Create models.py",
      "phase": "Separate the data models",
      "path": "src/resume_privacy/models.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create models.py",
      "mentor": [
        "Create the empty file before inserting any source code. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell."
      ],
      "check": "Why create models.py before editing?",
      "links": [
        16
      ],
      "command": "touch src/resume_privacy/models.py",
      "output": "Expected: empty file created.",
      "focus": null,
      "eventId": "step:17"
    },
    {
      "id": 18,
      "title": "Import dataclass",
      "phase": "Separate the data models",
      "path": "src/resume_privacy/models.py",
      "snapshot": "from dataclasses import dataclass\n\n\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Import dataclass",
      "mentor": [
        "Choose a standard-library way to group typed fields into records. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "What is a dataclass?",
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
      "title": "Define private contact fields",
      "phase": "Separate the data models",
      "path": "src/resume_privacy/models.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True, repr=False)\nclass ContactInfo:\n    names: tuple[str, ...] = ()\n    emails: tuple[str, ...] = ()\n    phones: tuple[str, ...] = ()\n    addresses: tuple[str, ...] = ()\n\n\n",
      "highlight": [
        [
          4,
          9
        ]
      ],
      "goal": "Define private contact fields",
      "mentor": [
        "Separate sensitive contact details from every future evidence object. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why disable the generated repr?",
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
      "title": "Define redacted evidence",
      "phase": "Separate the data models",
      "path": "src/resume_privacy/models.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True, repr=False)\nclass ContactInfo:\n    names: tuple[str, ...] = ()\n    emails: tuple[str, ...] = ()\n    phones: tuple[str, ...] = ()\n    addresses: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass RedactedEvidence:\n    locator: str\n    text: str\n\n\n",
      "highlight": [
        [
          12,
          15
        ]
      ],
      "goal": "Define redacted evidence",
      "mentor": [
        "Model each sanitized text unit separately from the original raw document. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why retain a locator?",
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
      "title": "Bundle the local result",
      "phase": "Separate the data models",
      "path": "src/resume_privacy/models.py",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True, repr=False)\nclass ContactInfo:\n    names: tuple[str, ...] = ()\n    emails: tuple[str, ...] = ()\n    phones: tuple[str, ...] = ()\n    addresses: tuple[str, ...] = ()\n\n\n@dataclass(frozen=True)\nclass RedactedEvidence:\n    locator: str\n    text: str\n\n\n@dataclass(frozen=True, repr=False)\nclass Separation:\n    contact: ContactInfo\n    evidence: tuple[RedactedEvidence, ...]\n    status: str\n",
      "highlight": [
        [
          18,
          22
        ]
      ],
      "goal": "Bundle the local result",
      "mentor": [
        "Keep private data and the restricted evidence view together only in memory. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Should this entire object enter a model request?",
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
      "title": "Create redact.py",
      "phase": "Recognize and redact identity",
      "path": "src/resume_privacy/redact.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create redact.py",
      "mentor": [
        "Create the empty file before inserting any source code. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell."
      ],
      "check": "Why create redact.py before editing?",
      "links": [
        21
      ],
      "command": "touch src/resume_privacy/redact.py",
      "output": "Expected: empty file created.",
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Import the upstream contract",
      "phase": "Recognize and redact identity",
      "path": "src/resume_privacy/redact.py",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\n",
      "highlight": [
        [
          1,
          3
        ],
        [
          5,
          6
        ]
      ],
      "goal": "Import the upstream contract",
      "mentor": [
        "Use the earlier Extraction record and our separate local records. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why import Extraction rather than redefine it?",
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
      "title": "Recognize labeled contact details",
      "phase": "Recognize and redact identity",
      "path": "src/resume_privacy/redact.py",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\n",
      "highlight": [
        [
          9,
          12
        ]
      ],
      "goal": "Recognize labeled contact details",
      "mentor": [
        "Compile reusable text patterns for common contact fields and links. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "What is a regular expression?",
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
      "title": "Recognize identity and education",
      "phase": "Recognize and redact identity",
      "path": "src/resume_privacy/redact.py",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\n",
      "highlight": [
        [
          13,
          17
        ]
      ],
      "goal": "Recognize identity and education",
      "mentor": [
        "Identify gendered wording and education years without deleting role dates. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why use a separate education pattern?",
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
      "title": "Allow only known source shapes",
      "phase": "Recognize and redact identity",
      "path": "src/resume_privacy/redact.py",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\n",
      "highlight": [
        [
          18,
          20
        ]
      ],
      "goal": "Allow only known source shapes",
      "mentor": [
        "Restrict evidence lines and source pointers to the supported document format. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "What happens to an unknown line?",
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
      "title": "Distinguish phones from dates",
      "phase": "Recognize and redact identity",
      "path": "src/resume_privacy/redact.py",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\n",
      "highlight": [
        [
          23,
          26
        ]
      ],
      "goal": "Distinguish phones from dates",
      "mentor": [
        "Filter broad phone patterns by digit count and exclude full role dates. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why exclude ISO dates?",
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
      "title": "Normalize Unicode for matching",
      "phase": "Recognize and redact identity",
      "path": "src/resume_privacy/redact.py",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\n",
      "highlight": [
        [
          29,
          30
        ]
      ],
      "goal": "Normalize Unicode for matching",
      "mentor": [
        "Make equivalent compatibility characters consistent before applying local text rules. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "What does NFKC normalize?",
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
      "title": "Collect contact fields first",
      "phase": "Recognize and redact identity",
      "path": "src/resume_privacy/redact.py",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n",
      "highlight": [
        [
          33,
          38
        ]
      ],
      "goal": "Collect contact fields first",
      "mentor": [
        "Scan the whole input for labelled contacts before redacting any unit. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why collect all private fields first?",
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
      "title": "Deduplicate the contact record",
      "phase": "Recognize and redact identity",
      "path": "src/resume_privacy/redact.py",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n            key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",\n                   \"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]\n            fields[key].append(value)\n        fields[\"emails\"].extend(EMAIL.findall(line))\n        fields[\"phones\"].extend(phone_matches(line))\n    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})\n\n\n",
      "highlight": [
        [
          39,
          44
        ]
      ],
      "goal": "Deduplicate the contact record",
      "mentor": [
        "Map field labels to their categories and gather inline contacts. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why deduplicate contact values?",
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
      "title": "Mask repeated known values",
      "phase": "Recognize and redact identity",
      "path": "src/resume_privacy/redact.py",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n            key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",\n                   \"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]\n            fields[key].append(value)\n        fields[\"emails\"].extend(EMAIL.findall(line))\n        fields[\"phones\"].extend(phone_matches(line))\n    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})\n\n\ndef replace_known(text: str, contact: ContactInfo) -> str:\n    values = list(contact.names + contact.emails + contact.phones + contact.addresses)\n    values.extend(part for name in contact.names for part in re.findall(r\"[^\\W\\d_]+\", name)\n                  if len(part) > 1)\n    for value in sorted(set(values), key=len, reverse=True):\n        text = re.sub(r\"(?<!\\w)\" + re.escape(value) + r\"(?!\\w)\", \"[redacted]\", text, flags=re.I)\n    return text\n\n\n",
      "highlight": [
        [
          47,
          53
        ]
      ],
      "goal": "Mask repeated known values",
      "mentor": [
        "Use collected names and contact values to redact references in allowed text. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why escape values before matching?",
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
      "title": "Mask inline identity patterns",
      "phase": "Recognize and redact identity",
      "path": "src/resume_privacy/redact.py",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n            key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",\n                   \"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]\n            fields[key].append(value)\n        fields[\"emails\"].extend(EMAIL.findall(line))\n        fields[\"phones\"].extend(phone_matches(line))\n    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})\n\n\ndef replace_known(text: str, contact: ContactInfo) -> str:\n    values = list(contact.names + contact.emails + contact.phones + contact.addresses)\n    values.extend(part for name in contact.names for part in re.findall(r\"[^\\W\\d_]+\", name)\n                  if len(part) > 1)\n    for value in sorted(set(values), key=len, reverse=True):\n        text = re.sub(r\"(?<!\\w)\" + re.escape(value) + r\"(?!\\w)\", \"[redacted]\", text, flags=re.I)\n    return text\n\n\ndef redact_line(line: str, contact: ContactInfo) -> str:\n    line = replace_known(line, contact)\n    line = EMAIL.sub(\"[redacted]\", line)\n    for phone in phone_matches(line):\n        line = line.replace(phone, \"[redacted]\")\n    line = LINK.sub(\"[redacted]\", line)\n    line = IDENTITY.sub(\"[redacted]\", line)\n",
      "highlight": [
        [
          56,
          62
        ]
      ],
      "goal": "Mask inline identity patterns",
      "mentor": [
        "Apply contact and pronoun patterns even if the text contains no label. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why replace every recognized pronoun with one placeholder?",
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
      "title": "Remove education years selectively",
      "phase": "Recognize and redact identity",
      "path": "src/resume_privacy/redact.py",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n            key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",\n                   \"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]\n            fields[key].append(value)\n        fields[\"emails\"].extend(EMAIL.findall(line))\n        fields[\"phones\"].extend(phone_matches(line))\n    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})\n\n\ndef replace_known(text: str, contact: ContactInfo) -> str:\n    values = list(contact.names + contact.emails + contact.phones + contact.addresses)\n    values.extend(part for name in contact.names for part in re.findall(r\"[^\\W\\d_]+\", name)\n                  if len(part) > 1)\n    for value in sorted(set(values), key=len, reverse=True):\n        text = re.sub(r\"(?<!\\w)\" + re.escape(value) + r\"(?!\\w)\", \"[redacted]\", text, flags=re.I)\n    return text\n\n\ndef redact_line(line: str, contact: ContactInfo) -> str:\n    line = replace_known(line, contact)\n    line = EMAIL.sub(\"[redacted]\", line)\n    for phone in phone_matches(line):\n        line = line.replace(phone, \"[redacted]\")\n    line = LINK.sub(\"[redacted]\", line)\n    line = IDENTITY.sub(\"[redacted]\", line)\n    if EDUCATION.match(line):\n        line = YEAR.sub(\"[redacted]\", line)\n    return line\n\n\n",
      "highlight": [
        [
          63,
          65
        ]
      ],
      "goal": "Remove education years selectively",
      "mentor": [
        "Limit graduation-year removal to education lines instead of deleting every date. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Which dates stay in ordinary role history?",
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
      "title": "Begin the two-pass separation",
      "phase": "Recognize and redact identity",
      "path": "src/resume_privacy/redact.py",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n            key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",\n                   \"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]\n            fields[key].append(value)\n        fields[\"emails\"].extend(EMAIL.findall(line))\n        fields[\"phones\"].extend(phone_matches(line))\n    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})\n\n\ndef replace_known(text: str, contact: ContactInfo) -> str:\n    values = list(contact.names + contact.emails + contact.phones + contact.addresses)\n    values.extend(part for name in contact.names for part in re.findall(r\"[^\\W\\d_]+\", name)\n                  if len(part) > 1)\n    for value in sorted(set(values), key=len, reverse=True):\n        text = re.sub(r\"(?<!\\w)\" + re.escape(value) + r\"(?!\\w)\", \"[redacted]\", text, flags=re.I)\n    return text\n\n\ndef redact_line(line: str, contact: ContactInfo) -> str:\n    line = replace_known(line, contact)\n    line = EMAIL.sub(\"[redacted]\", line)\n    for phone in phone_matches(line):\n        line = line.replace(phone, \"[redacted]\")\n    line = LINK.sub(\"[redacted]\", line)\n    line = IDENTITY.sub(\"[redacted]\", line)\n    if EDUCATION.match(line):\n        line = YEAR.sub(\"[redacted]\", line)\n    return line\n\n\ndef separate(extraction: Extraction) -> Separation:\n    units = [(unit.locator, canonical(unit.text).splitlines()) for unit in extraction.units]\n    lines = [line.strip() for _, group in units for line in group if line.strip()]\n    contact = collect(lines)\n    if extraction.status not in {\"ok\", \"review\"}:\n        return Separation(contact, (), \"blocked\")\n    evidence = []\n",
      "highlight": [
        [
          68,
          74
        ]
      ],
      "goal": "Begin the two-pass separation",
      "mentor": [
        "Build a normalized view while preserving the stable upstream source locations. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why reject an invalid extraction?",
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
      "title": "Validate locations and skip headers",
      "phase": "Recognize and redact identity",
      "path": "src/resume_privacy/redact.py",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n            key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",\n                   \"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]\n            fields[key].append(value)\n        fields[\"emails\"].extend(EMAIL.findall(line))\n        fields[\"phones\"].extend(phone_matches(line))\n    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})\n\n\ndef replace_known(text: str, contact: ContactInfo) -> str:\n    values = list(contact.names + contact.emails + contact.phones + contact.addresses)\n    values.extend(part for name in contact.names for part in re.findall(r\"[^\\W\\d_]+\", name)\n                  if len(part) > 1)\n    for value in sorted(set(values), key=len, reverse=True):\n        text = re.sub(r\"(?<!\\w)\" + re.escape(value) + r\"(?!\\w)\", \"[redacted]\", text, flags=re.I)\n    return text\n\n\ndef redact_line(line: str, contact: ContactInfo) -> str:\n    line = replace_known(line, contact)\n    line = EMAIL.sub(\"[redacted]\", line)\n    for phone in phone_matches(line):\n        line = line.replace(phone, \"[redacted]\")\n    line = LINK.sub(\"[redacted]\", line)\n    line = IDENTITY.sub(\"[redacted]\", line)\n    if EDUCATION.match(line):\n        line = YEAR.sub(\"[redacted]\", line)\n    return line\n\n\ndef separate(extraction: Extraction) -> Separation:\n    units = [(unit.locator, canonical(unit.text).splitlines()) for unit in extraction.units]\n    lines = [line.strip() for _, group in units for line in group if line.strip()]\n    contact = collect(lines)\n    if extraction.status not in {\"ok\", \"review\"}:\n        return Separation(contact, (), \"blocked\")\n    evidence = []\n    for locator, group in units:\n        if not LOCATOR.fullmatch(locator):\n            return Separation(contact, (), \"blocked\")\n        allowed = []\n        for line in map(str.strip, group):\n            if not line or SYNTHETIC.fullmatch(line):\n                continue\n",
      "highlight": [
        [
          75,
          81
        ]
      ],
      "goal": "Validate locations and skip headers",
      "mentor": [
        "Validate source pointers before considering text for the public view. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why validate locators rather than copy filenames?",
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
      "title": "Reject unsupported lines",
      "phase": "Recognize and redact identity",
      "path": "src/resume_privacy/redact.py",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n            key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",\n                   \"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]\n            fields[key].append(value)\n        fields[\"emails\"].extend(EMAIL.findall(line))\n        fields[\"phones\"].extend(phone_matches(line))\n    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})\n\n\ndef replace_known(text: str, contact: ContactInfo) -> str:\n    values = list(contact.names + contact.emails + contact.phones + contact.addresses)\n    values.extend(part for name in contact.names for part in re.findall(r\"[^\\W\\d_]+\", name)\n                  if len(part) > 1)\n    for value in sorted(set(values), key=len, reverse=True):\n        text = re.sub(r\"(?<!\\w)\" + re.escape(value) + r\"(?!\\w)\", \"[redacted]\", text, flags=re.I)\n    return text\n\n\ndef redact_line(line: str, contact: ContactInfo) -> str:\n    line = replace_known(line, contact)\n    line = EMAIL.sub(\"[redacted]\", line)\n    for phone in phone_matches(line):\n        line = line.replace(phone, \"[redacted]\")\n    line = LINK.sub(\"[redacted]\", line)\n    line = IDENTITY.sub(\"[redacted]\", line)\n    if EDUCATION.match(line):\n        line = YEAR.sub(\"[redacted]\", line)\n    return line\n\n\ndef separate(extraction: Extraction) -> Separation:\n    units = [(unit.locator, canonical(unit.text).splitlines()) for unit in extraction.units]\n    lines = [line.strip() for _, group in units for line in group if line.strip()]\n    contact = collect(lines)\n    if extraction.status not in {\"ok\", \"review\"}:\n        return Separation(contact, (), \"blocked\")\n    evidence = []\n    for locator, group in units:\n        if not LOCATOR.fullmatch(locator):\n            return Separation(contact, (), \"blocked\")\n        allowed = []\n        for line in map(str.strip, group):\n            if not line or SYNTHETIC.fullmatch(line):\n                continue\n            if CONTACT.fullmatch(line) or DROP.match(line):\n                continue\n            if EMAIL.fullmatch(line) or line in phone_matches(line) or LINK.fullmatch(line):\n                continue\n            if not PUBLIC.match(line) or any(unicodedata.category(c).startswith(\"C\") for c in line):\n                return Separation(contact, (), \"blocked\")\n            if re.search(r\"\\b(?:photo|picture|gender|graduation|graduated|class of|address)\\b\", line, re.I):\n                continue\n",
      "highlight": [
        [
          82,
          89
        ]
      ],
      "goal": "Reject unsupported lines",
      "mentor": [
        "Never turn an unknown header or hidden control character into model evidence. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "What does fail closed mean here?",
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
      "title": "Create the redacted evidence view",
      "phase": "Recognize and redact identity",
      "path": "src/resume_privacy/redact.py",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n            key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",\n                   \"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]\n            fields[key].append(value)\n        fields[\"emails\"].extend(EMAIL.findall(line))\n        fields[\"phones\"].extend(phone_matches(line))\n    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})\n\n\ndef replace_known(text: str, contact: ContactInfo) -> str:\n    values = list(contact.names + contact.emails + contact.phones + contact.addresses)\n    values.extend(part for name in contact.names for part in re.findall(r\"[^\\W\\d_]+\", name)\n                  if len(part) > 1)\n    for value in sorted(set(values), key=len, reverse=True):\n        text = re.sub(r\"(?<!\\w)\" + re.escape(value) + r\"(?!\\w)\", \"[redacted]\", text, flags=re.I)\n    return text\n\n\ndef redact_line(line: str, contact: ContactInfo) -> str:\n    line = replace_known(line, contact)\n    line = EMAIL.sub(\"[redacted]\", line)\n    for phone in phone_matches(line):\n        line = line.replace(phone, \"[redacted]\")\n    line = LINK.sub(\"[redacted]\", line)\n    line = IDENTITY.sub(\"[redacted]\", line)\n    if EDUCATION.match(line):\n        line = YEAR.sub(\"[redacted]\", line)\n    return line\n\n\ndef separate(extraction: Extraction) -> Separation:\n    units = [(unit.locator, canonical(unit.text).splitlines()) for unit in extraction.units]\n    lines = [line.strip() for _, group in units for line in group if line.strip()]\n    contact = collect(lines)\n    if extraction.status not in {\"ok\", \"review\"}:\n        return Separation(contact, (), \"blocked\")\n    evidence = []\n    for locator, group in units:\n        if not LOCATOR.fullmatch(locator):\n            return Separation(contact, (), \"blocked\")\n        allowed = []\n        for line in map(str.strip, group):\n            if not line or SYNTHETIC.fullmatch(line):\n                continue\n            if CONTACT.fullmatch(line) or DROP.match(line):\n                continue\n            if EMAIL.fullmatch(line) or line in phone_matches(line) or LINK.fullmatch(line):\n                continue\n            if not PUBLIC.match(line) or any(unicodedata.category(c).startswith(\"C\") for c in line):\n                return Separation(contact, (), \"blocked\")\n            if re.search(r\"\\b(?:photo|picture|gender|graduation|graduated|class of|address)\\b\", line, re.I):\n                continue\n            clean = redact_line(line, contact)\n            allowed.append(clean)\n        if allowed:\n            evidence.append(RedactedEvidence(locator, \"\\n\".join(allowed)))\n    if not evidence:\n        return Separation(contact, (), \"blocked\")\n    return Separation(contact, tuple(evidence), \"review_required\")\n\n\n",
      "highlight": [
        [
          90,
          96
        ]
      ],
      "goal": "Create the redacted evidence view",
      "mentor": [
        "Store only transformed text and require review even when patterns succeed. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Does review_required mean the text is safe to send?",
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
      "title": "Build a restricted preview",
      "phase": "Recognize and redact identity",
      "path": "src/resume_privacy/redact.py",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n            key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",\n                   \"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]\n            fields[key].append(value)\n        fields[\"emails\"].extend(EMAIL.findall(line))\n        fields[\"phones\"].extend(phone_matches(line))\n    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})\n\n\ndef replace_known(text: str, contact: ContactInfo) -> str:\n    values = list(contact.names + contact.emails + contact.phones + contact.addresses)\n    values.extend(part for name in contact.names for part in re.findall(r\"[^\\W\\d_]+\", name)\n                  if len(part) > 1)\n    for value in sorted(set(values), key=len, reverse=True):\n        text = re.sub(r\"(?<!\\w)\" + re.escape(value) + r\"(?!\\w)\", \"[redacted]\", text, flags=re.I)\n    return text\n\n\ndef redact_line(line: str, contact: ContactInfo) -> str:\n    line = replace_known(line, contact)\n    line = EMAIL.sub(\"[redacted]\", line)\n    for phone in phone_matches(line):\n        line = line.replace(phone, \"[redacted]\")\n    line = LINK.sub(\"[redacted]\", line)\n    line = IDENTITY.sub(\"[redacted]\", line)\n    if EDUCATION.match(line):\n        line = YEAR.sub(\"[redacted]\", line)\n    return line\n\n\ndef separate(extraction: Extraction) -> Separation:\n    units = [(unit.locator, canonical(unit.text).splitlines()) for unit in extraction.units]\n    lines = [line.strip() for _, group in units for line in group if line.strip()]\n    contact = collect(lines)\n    if extraction.status not in {\"ok\", \"review\"}:\n        return Separation(contact, (), \"blocked\")\n    evidence = []\n    for locator, group in units:\n        if not LOCATOR.fullmatch(locator):\n            return Separation(contact, (), \"blocked\")\n        allowed = []\n        for line in map(str.strip, group):\n            if not line or SYNTHETIC.fullmatch(line):\n                continue\n            if CONTACT.fullmatch(line) or DROP.match(line):\n                continue\n            if EMAIL.fullmatch(line) or line in phone_matches(line) or LINK.fullmatch(line):\n                continue\n            if not PUBLIC.match(line) or any(unicodedata.category(c).startswith(\"C\") for c in line):\n                return Separation(contact, (), \"blocked\")\n            if re.search(r\"\\b(?:photo|picture|gender|graduation|graduated|class of|address)\\b\", line, re.I):\n                continue\n            clean = redact_line(line, contact)\n            allowed.append(clean)\n        if allowed:\n            evidence.append(RedactedEvidence(locator, \"\\n\".join(allowed)))\n    if not evidence:\n        return Separation(contact, (), \"blocked\")\n    return Separation(contact, tuple(evidence), \"review_required\")\n\n\ndef preview(result: Separation) -> dict:\n    return {\"status\": result.status, \"evidence\": [asdict(item) for item in result.evidence]}\n\n\n",
      "highlight": [
        [
          99,
          100
        ]
      ],
      "goal": "Build a restricted preview",
      "mentor": [
        "Serialize only the status and redacted evidence, not the whole local record. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why not call asdict on Separation?",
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
      "title": "Require local review before export",
      "phase": "Recognize and redact identity",
      "path": "src/resume_privacy/redact.py",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n            key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",\n                   \"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]\n            fields[key].append(value)\n        fields[\"emails\"].extend(EMAIL.findall(line))\n        fields[\"phones\"].extend(phone_matches(line))\n    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})\n\n\ndef replace_known(text: str, contact: ContactInfo) -> str:\n    values = list(contact.names + contact.emails + contact.phones + contact.addresses)\n    values.extend(part for name in contact.names for part in re.findall(r\"[^\\W\\d_]+\", name)\n                  if len(part) > 1)\n    for value in sorted(set(values), key=len, reverse=True):\n        text = re.sub(r\"(?<!\\w)\" + re.escape(value) + r\"(?!\\w)\", \"[redacted]\", text, flags=re.I)\n    return text\n\n\ndef redact_line(line: str, contact: ContactInfo) -> str:\n    line = replace_known(line, contact)\n    line = EMAIL.sub(\"[redacted]\", line)\n    for phone in phone_matches(line):\n        line = line.replace(phone, \"[redacted]\")\n    line = LINK.sub(\"[redacted]\", line)\n    line = IDENTITY.sub(\"[redacted]\", line)\n    if EDUCATION.match(line):\n        line = YEAR.sub(\"[redacted]\", line)\n    return line\n\n\ndef separate(extraction: Extraction) -> Separation:\n    units = [(unit.locator, canonical(unit.text).splitlines()) for unit in extraction.units]\n    lines = [line.strip() for _, group in units for line in group if line.strip()]\n    contact = collect(lines)\n    if extraction.status not in {\"ok\", \"review\"}:\n        return Separation(contact, (), \"blocked\")\n    evidence = []\n    for locator, group in units:\n        if not LOCATOR.fullmatch(locator):\n            return Separation(contact, (), \"blocked\")\n        allowed = []\n        for line in map(str.strip, group):\n            if not line or SYNTHETIC.fullmatch(line):\n                continue\n            if CONTACT.fullmatch(line) or DROP.match(line):\n                continue\n            if EMAIL.fullmatch(line) or line in phone_matches(line) or LINK.fullmatch(line):\n                continue\n            if not PUBLIC.match(line) or any(unicodedata.category(c).startswith(\"C\") for c in line):\n                return Separation(contact, (), \"blocked\")\n            if re.search(r\"\\b(?:photo|picture|gender|graduation|graduated|class of|address)\\b\", line, re.I):\n                continue\n            clean = redact_line(line, contact)\n            allowed.append(clean)\n        if allowed:\n            evidence.append(RedactedEvidence(locator, \"\\n\".join(allowed)))\n    if not evidence:\n        return Separation(contact, (), \"blocked\")\n    return Separation(contact, tuple(evidence), \"review_required\")\n\n\ndef preview(result: Separation) -> dict:\n    return {\"status\": result.status, \"evidence\": [asdict(item) for item in result.evidence]}\n\n\ndef approved_payload(result: Separation, *, reviewed: bool = False) -> dict:\n    if result.status != \"review_required\" or reviewed is not True:\n        raise ValueError(\"Local privacy review required.\")\n    return {\"evidence\": [asdict(item) for item in result.evidence]}\n\n\n",
      "highlight": [
        [
          103,
          106
        ]
      ],
      "goal": "Require local review before export",
      "mentor": [
        "Expose a separate approval-gated payload for later model integration. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "What happens if reviewed is omitted?",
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
      "title": "Check a quote at its locator",
      "phase": "Recognize and redact identity",
      "path": "src/resume_privacy/redact.py",
      "snapshot": "import re\nimport unicodedata\nfrom dataclasses import asdict\n\nfrom resume_extract.extract import Extraction\nfrom .models import ContactInfo, RedactedEvidence, Separation\n\n\nCONTACT = re.compile(r\"^(name|e-?mail|phone|mobile|address)\\s*:\\s*(.+)$\", re.I)\nEMAIL = re.compile(r\"[\\w.+%'-]+@[\\w.-]+\\.[a-z]{2,}\", re.I)\nPHONE = re.compile(r\"(?<!\\w)(?:\\+?\\d[\\d ().-]{5,}\\d)(?!\\w)\")\nLINK = re.compile(r\"(?:https?://|www\\.)\\S+|\\b(?:linkedin|github)\\.com/\\S+\", re.I)\nIDENTITY = re.compile(r\"\\b(?:he|she|him|her|his|hers|himself|herself|mr|mrs|ms|miss)\\b\", re.I)\nDROP = re.compile(r\"^(?:pronouns?|gender|sex|photo|picture|image|graduation(?:\\s+year)?|graduated|class of|date of birth|dob)\\b\", re.I)\nEDUCATION = re.compile(r\"^education\\s*:\", re.I)\nYEAR = re.compile(r\"\\b(?:19|20)\\d{2}(?:[-/]\\d{1,2}){0,2}\\b\")\nISO_DATE = re.compile(r\"(?:19|20)\\d{2}[-/]\\d{2}[-/]\\d{2}\")\nPUBLIC = re.compile(r\"^(?:title|company|dates|skills|education|certifications?|experience|projects?)\\s*:|^-\\s\", re.I)\nLOCATOR = re.compile(r\"(?:page|paragraph):[1-9]\\d*|table:[1-9]\\d*/row:[1-9]\\d*/cell:[1-9]\\d*/paragraph:[1-9]\\d*\")\nSYNTHETIC = re.compile(r\"^SYNTHETIC RESUME R\\d{2,3} \\| (?:Junior|Mid|Senior)$\")\n\n\ndef phone_matches(text: str) -> list[str]:\n    return [m.group() for m in PHONE.finditer(text)\n            if 7 <= sum(c.isdigit() for c in m.group()) <= 15\n            and not ISO_DATE.fullmatch(m.group())]\n\n\ndef canonical(text: str) -> str:\n    return unicodedata.normalize(\"NFKC\", text)\n\n\ndef collect(lines: list[str]) -> ContactInfo:\n    fields: dict[str, list[str]] = {k: [] for k in (\"names\", \"emails\", \"phones\", \"addresses\")}\n    for line in lines:\n        entry = CONTACT.fullmatch(line)\n        if entry:\n            label, value = entry.groups()\n            key = {\"name\": \"names\", \"email\": \"emails\", \"phone\": \"phones\",\n                   \"mobile\": \"phones\", \"address\": \"addresses\"}[label.lower().replace(\"-\", \"\")]\n            fields[key].append(value)\n        fields[\"emails\"].extend(EMAIL.findall(line))\n        fields[\"phones\"].extend(phone_matches(line))\n    return ContactInfo(**{key: tuple(dict.fromkeys(values)) for key, values in fields.items()})\n\n\ndef replace_known(text: str, contact: ContactInfo) -> str:\n    values = list(contact.names + contact.emails + contact.phones + contact.addresses)\n    values.extend(part for name in contact.names for part in re.findall(r\"[^\\W\\d_]+\", name)\n                  if len(part) > 1)\n    for value in sorted(set(values), key=len, reverse=True):\n        text = re.sub(r\"(?<!\\w)\" + re.escape(value) + r\"(?!\\w)\", \"[redacted]\", text, flags=re.I)\n    return text\n\n\ndef redact_line(line: str, contact: ContactInfo) -> str:\n    line = replace_known(line, contact)\n    line = EMAIL.sub(\"[redacted]\", line)\n    for phone in phone_matches(line):\n        line = line.replace(phone, \"[redacted]\")\n    line = LINK.sub(\"[redacted]\", line)\n    line = IDENTITY.sub(\"[redacted]\", line)\n    if EDUCATION.match(line):\n        line = YEAR.sub(\"[redacted]\", line)\n    return line\n\n\ndef separate(extraction: Extraction) -> Separation:\n    units = [(unit.locator, canonical(unit.text).splitlines()) for unit in extraction.units]\n    lines = [line.strip() for _, group in units for line in group if line.strip()]\n    contact = collect(lines)\n    if extraction.status not in {\"ok\", \"review\"}:\n        return Separation(contact, (), \"blocked\")\n    evidence = []\n    for locator, group in units:\n        if not LOCATOR.fullmatch(locator):\n            return Separation(contact, (), \"blocked\")\n        allowed = []\n        for line in map(str.strip, group):\n            if not line or SYNTHETIC.fullmatch(line):\n                continue\n            if CONTACT.fullmatch(line) or DROP.match(line):\n                continue\n            if EMAIL.fullmatch(line) or line in phone_matches(line) or LINK.fullmatch(line):\n                continue\n            if not PUBLIC.match(line) or any(unicodedata.category(c).startswith(\"C\") for c in line):\n                return Separation(contact, (), \"blocked\")\n            if re.search(r\"\\b(?:photo|picture|gender|graduation|graduated|class of|address)\\b\", line, re.I):\n                continue\n            clean = redact_line(line, contact)\n            allowed.append(clean)\n        if allowed:\n            evidence.append(RedactedEvidence(locator, \"\\n\".join(allowed)))\n    if not evidence:\n        return Separation(contact, (), \"blocked\")\n    return Separation(contact, tuple(evidence), \"review_required\")\n\n\ndef preview(result: Separation) -> dict:\n    return {\"status\": result.status, \"evidence\": [asdict(item) for item in result.evidence]}\n\n\ndef approved_payload(result: Separation, *, reviewed: bool = False) -> dict:\n    if result.status != \"review_required\" or reviewed is not True:\n        raise ValueError(\"Local privacy review required.\")\n    return {\"evidence\": [asdict(item) for item in result.evidence]}\n\n\ndef quote_exists(payload: dict, locator: str, quote: str) -> bool:\n    return bool(quote.strip()) and any(\n        item[\"locator\"] == locator and quote in item[\"text\"]\n        for item in payload[\"evidence\"]\n    )\n",
      "highlight": [
        [
          109,
          113
        ]
      ],
      "goal": "Check a quote at its locator",
      "mentor": [
        "Validate a later claim against the exact sanitized evidence text. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why check both locator and substring?",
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
      "title": "Create demo.py",
      "phase": "Build controlled resume fixtures",
      "path": "src/resume_privacy/demo.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create demo.py",
      "mentor": [
        "Create the empty file before inserting any source code. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell."
      ],
      "check": "Why create demo.py before editing?",
      "links": [
        40
      ],
      "command": "touch src/resume_privacy/demo.py",
      "output": "Expected: empty file created.",
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Reuse the real fixture writers",
      "phase": "Build controlled resume fixtures",
      "path": "src/resume_privacy/demo.py",
      "snapshot": "from pathlib import Path\n\nfrom resume_extract.fixtures import write_docx, write_pdf\n\n\n",
      "highlight": [
        [
          1,
          1
        ],
        [
          3,
          3
        ]
      ],
      "goal": "Reuse the real fixture writers",
      "mentor": [
        "Generate contact-bearing documents with the already tested fixture code. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why reuse the fixture writers?",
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
      "title": "Author fictional private data",
      "phase": "Build controlled resume fixtures",
      "path": "src/resume_privacy/demo.py",
      "snapshot": "from pathlib import Path\n\nfrom resume_extract.fixtures import write_docx, write_pdf\n\n\nLINES = [\n    \"Name: Avery Example\",\n    \"Email: avery@example.invalid\",\n    \"Phone: +1 (512) 555-0100\",\n    \"Address: 42 Fiction Lane\",\n    \"Pronouns: she/her\",\n    \"Photo: portrait of a woman\",\n    \"Title: Python Developer\",\n",
      "highlight": [
        [
          6,
          13
        ]
      ],
      "goal": "Author fictional private data",
      "mentor": [
        "Use a fully fictional identity to demonstrate what stays local. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why use example.invalid for email?",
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
      "title": "Add career evidence",
      "phase": "Build controlled resume fixtures",
      "path": "src/resume_privacy/demo.py",
      "snapshot": "from pathlib import Path\n\nfrom resume_extract.fixtures import write_docx, write_pdf\n\n\nLINES = [\n    \"Name: Avery Example\",\n    \"Email: avery@example.invalid\",\n    \"Phone: +1 (512) 555-0100\",\n    \"Address: 42 Fiction Lane\",\n    \"Pronouns: she/her\",\n    \"Photo: portrait of a woman\",\n    \"Title: Python Developer\",\n    \"Company: Demo Studio\",\n    \"Dates: 2022-01 to 2025-06\",\n    \"Skills: Python, SQL\",\n    \"Education: Demo College, 2019\",\n    \"- She built an inventory tool.\",\n    \"- Contact avery@example.invalid for details.\",\n]\n\n\n",
      "highlight": [
        [
          14,
          20
        ]
      ],
      "goal": "Add career evidence",
      "mentor": [
        "Add ordinary role dates, skills and repeated identity references to test filtering. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Which evidence should survive?",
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
      "title": "Generate a real or blocked fixture",
      "phase": "Build controlled resume fixtures",
      "path": "src/resume_privacy/demo.py",
      "snapshot": "from pathlib import Path\n\nfrom resume_extract.fixtures import write_docx, write_pdf\n\n\nLINES = [\n    \"Name: Avery Example\",\n    \"Email: avery@example.invalid\",\n    \"Phone: +1 (512) 555-0100\",\n    \"Address: 42 Fiction Lane\",\n    \"Pronouns: she/her\",\n    \"Photo: portrait of a woman\",\n    \"Title: Python Developer\",\n    \"Company: Demo Studio\",\n    \"Dates: 2022-01 to 2025-06\",\n    \"Skills: Python, SQL\",\n    \"Education: Demo College, 2019\",\n    \"- She built an inventory tool.\",\n    \"- Contact avery@example.invalid for details.\",\n]\n\n\ndef make_demo(path: Path, blocked: bool = False) -> None:\n    lines = LINES + ([\"Unrecognized private heading\"] if blocked else [])\n    if path.suffix == \".pdf\":\n        write_pdf(path, lines)\n    else:\n        write_docx(path, lines)\n",
      "highlight": [
        [
          23,
          28
        ]
      ],
      "goal": "Generate a real or blocked fixture",
      "mentor": [
        "Create an actual document in the requested format and optionally insert unknown text. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "How does the blocked demo differ?",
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
      "title": "Create cli.py",
      "phase": "Expose a privacy-safe CLI",
      "path": "src/resume_privacy/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create cli.py",
      "mentor": [
        "Create the empty file before inserting any source code. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell."
      ],
      "check": "Why create cli.py before editing?",
      "links": [
        45
      ],
      "command": "touch src/resume_privacy/cli.py",
      "output": "Expected: empty file created.",
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Import CLI and privacy utilities",
      "phase": "Expose a privacy-safe CLI",
      "path": "src/resume_privacy/cli.py",
      "snapshot": "import argparse\nimport contextlib\nimport io\nimport json\nimport logging\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import CLI and privacy utilities",
      "mentor": [
        "Prepare argument parsing, temporary files, JSON output and controlled diagnostics. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why use a temporary directory?",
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
      "title": "Connect the local pipeline",
      "phase": "Expose a privacy-safe CLI",
      "path": "src/resume_privacy/cli.py",
      "snapshot": "import argparse\nimport contextlib\nimport io\nimport json\nimport logging\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom resume_extract.extract import extract\nfrom .demo import make_demo\nfrom .redact import preview, separate\n\n\n",
      "highlight": [
        [
          9,
          11
        ]
      ],
      "goal": "Connect the local pipeline",
      "mentor": [
        "Connect the previous extractor to the new privacy boundary. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Where does text enter our CLI?",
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
      "title": "Avoid echoing invalid arguments",
      "phase": "Expose a privacy-safe CLI",
      "path": "src/resume_privacy/cli.py",
      "snapshot": "import argparse\nimport contextlib\nimport io\nimport json\nimport logging\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom resume_extract.extract import extract\nfrom .demo import make_demo\nfrom .redact import preview, separate\n\n\nclass PrivateParser(argparse.ArgumentParser):\n    def error(self, message):\n        self.exit(2, \"Invalid command. Use --help.\\n\")\n\n\n",
      "highlight": [
        [
          14,
          16
        ]
      ],
      "goal": "Avoid echoing invalid arguments",
      "mentor": [
        "Replace default parser errors with a fixed message to avoid echoing names. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why not display the parser’s original error?",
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
      "title": "Read documents without raw diagnostics",
      "phase": "Expose a privacy-safe CLI",
      "path": "src/resume_privacy/cli.py",
      "snapshot": "import argparse\nimport contextlib\nimport io\nimport json\nimport logging\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom resume_extract.extract import extract\nfrom .demo import make_demo\nfrom .redact import preview, separate\n\n\nclass PrivateParser(argparse.ArgumentParser):\n    def error(self, message):\n        self.exit(2, \"Invalid command. Use --help.\\n\")\n\n\ndef inspect(path: Path) -> dict:\n    # Suppress extractor diagnostics that may include private paths or text.\n    previous = logging.root.manager.disable\n    try:\n        logging.disable(logging.CRITICAL)\n        with contextlib.redirect_stderr(io.StringIO()), contextlib.redirect_stdout(io.StringIO()):\n            result = separate(extract(path))\n",
      "highlight": [
        [
          19,
          25
        ]
      ],
      "goal": "Read documents without raw diagnostics",
      "mentor": [
        "Prevent extractor messages from appearing in the single-process CLI output. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why suppress extractor diagnostics during parsing?",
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
      "title": "Return only bounded errors",
      "phase": "Expose a privacy-safe CLI",
      "path": "src/resume_privacy/cli.py",
      "snapshot": "import argparse\nimport contextlib\nimport io\nimport json\nimport logging\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom resume_extract.extract import extract\nfrom .demo import make_demo\nfrom .redact import preview, separate\n\n\nclass PrivateParser(argparse.ArgumentParser):\n    def error(self, message):\n        self.exit(2, \"Invalid command. Use --help.\\n\")\n\n\ndef inspect(path: Path) -> dict:\n    # Suppress extractor diagnostics that may include private paths or text.\n    previous = logging.root.manager.disable\n    try:\n        logging.disable(logging.CRITICAL)\n        with contextlib.redirect_stderr(io.StringIO()), contextlib.redirect_stdout(io.StringIO()):\n            result = separate(extract(path))\n    except Exception:\n        return {\"status\": \"blocked\", \"evidence\": []}\n    finally:\n        logging.disable(previous)\n    return preview(result)\n\n\n",
      "highlight": [
        [
          26,
          30
        ]
      ],
      "goal": "Return only bounded errors",
      "mentor": [
        "Convert unexpected extraction errors to fixed status and restore logging afterward. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why restore logging in finally?",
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
      "title": "Define local CLI subcommands",
      "phase": "Expose a privacy-safe CLI",
      "path": "src/resume_privacy/cli.py",
      "snapshot": "import argparse\nimport contextlib\nimport io\nimport json\nimport logging\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom resume_extract.extract import extract\nfrom .demo import make_demo\nfrom .redact import preview, separate\n\n\nclass PrivateParser(argparse.ArgumentParser):\n    def error(self, message):\n        self.exit(2, \"Invalid command. Use --help.\\n\")\n\n\ndef inspect(path: Path) -> dict:\n    # Suppress extractor diagnostics that may include private paths or text.\n    previous = logging.root.manager.disable\n    try:\n        logging.disable(logging.CRITICAL)\n        with contextlib.redirect_stderr(io.StringIO()), contextlib.redirect_stdout(io.StringIO()):\n            result = separate(extract(path))\n    except Exception:\n        return {\"status\": \"blocked\", \"evidence\": []}\n    finally:\n        logging.disable(previous)\n    return preview(result)\n\n\ndef main() -> int:\n    parser = PrivateParser(description=\"Local resume privacy preview; never sends data.\")\n    sub = parser.add_subparsers(dest=\"command\", required=True)\n    file = sub.add_parser(\"preview\")\n    file.add_argument(\"path\", type=Path)\n    demo = sub.add_parser(\"demo\")\n    demo.add_argument(\"format\", choices=[\"pdf\", \"docx\", \"blocked\"])\n    args = parser.parse_args()\n",
      "highlight": [
        [
          33,
          40
        ]
      ],
      "goal": "Define local CLI subcommands",
      "mentor": [
        "Provide preview and synthetic demo commands without adding a model client. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "What does the demo subcommand accept?",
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
      "title": "Choose the source document",
      "phase": "Expose a privacy-safe CLI",
      "path": "src/resume_privacy/cli.py",
      "snapshot": "import argparse\nimport contextlib\nimport io\nimport json\nimport logging\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom resume_extract.extract import extract\nfrom .demo import make_demo\nfrom .redact import preview, separate\n\n\nclass PrivateParser(argparse.ArgumentParser):\n    def error(self, message):\n        self.exit(2, \"Invalid command. Use --help.\\n\")\n\n\ndef inspect(path: Path) -> dict:\n    # Suppress extractor diagnostics that may include private paths or text.\n    previous = logging.root.manager.disable\n    try:\n        logging.disable(logging.CRITICAL)\n        with contextlib.redirect_stderr(io.StringIO()), contextlib.redirect_stdout(io.StringIO()):\n            result = separate(extract(path))\n    except Exception:\n        return {\"status\": \"blocked\", \"evidence\": []}\n    finally:\n        logging.disable(previous)\n    return preview(result)\n\n\ndef main() -> int:\n    parser = PrivateParser(description=\"Local resume privacy preview; never sends data.\")\n    sub = parser.add_subparsers(dest=\"command\", required=True)\n    file = sub.add_parser(\"preview\")\n    file.add_argument(\"path\", type=Path)\n    demo = sub.add_parser(\"demo\")\n    demo.add_argument(\"format\", choices=[\"pdf\", \"docx\", \"blocked\"])\n    args = parser.parse_args()\n    if args.command == \"preview\":\n        output = inspect(args.path)\n    else:\n        with TemporaryDirectory() as folder:\n            suffix = \"pdf\" if args.format == \"pdf\" else \"docx\"\n            path = Path(folder) / f\"fixture.{suffix}\"\n            make_demo(path, blocked=args.format == \"blocked\")\n            output = inspect(path)\n",
      "highlight": [
        [
          41,
          48
        ]
      ],
      "goal": "Choose the source document",
      "mentor": [
        "Inspect an authorized supplied file or generate a temporary synthetic example. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why not save demos permanently?",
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
      "title": "Emit safe status and JSON",
      "phase": "Expose a privacy-safe CLI",
      "path": "src/resume_privacy/cli.py",
      "snapshot": "import argparse\nimport contextlib\nimport io\nimport json\nimport logging\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom resume_extract.extract import extract\nfrom .demo import make_demo\nfrom .redact import preview, separate\n\n\nclass PrivateParser(argparse.ArgumentParser):\n    def error(self, message):\n        self.exit(2, \"Invalid command. Use --help.\\n\")\n\n\ndef inspect(path: Path) -> dict:\n    # Suppress extractor diagnostics that may include private paths or text.\n    previous = logging.root.manager.disable\n    try:\n        logging.disable(logging.CRITICAL)\n        with contextlib.redirect_stderr(io.StringIO()), contextlib.redirect_stdout(io.StringIO()):\n            result = separate(extract(path))\n    except Exception:\n        return {\"status\": \"blocked\", \"evidence\": []}\n    finally:\n        logging.disable(previous)\n    return preview(result)\n\n\ndef main() -> int:\n    parser = PrivateParser(description=\"Local resume privacy preview; never sends data.\")\n    sub = parser.add_subparsers(dest=\"command\", required=True)\n    file = sub.add_parser(\"preview\")\n    file.add_argument(\"path\", type=Path)\n    demo = sub.add_parser(\"demo\")\n    demo.add_argument(\"format\", choices=[\"pdf\", \"docx\", \"blocked\"])\n    args = parser.parse_args()\n    if args.command == \"preview\":\n        output = inspect(args.path)\n    else:\n        with TemporaryDirectory() as folder:\n            suffix = \"pdf\" if args.format == \"pdf\" else \"docx\"\n            path = Path(folder) / f\"fixture.{suffix}\"\n            make_demo(path, blocked=args.format == \"blocked\")\n            output = inspect(path)\n    print(json.dumps(output, indent=2, ensure_ascii=False))\n    logging.warning(\"Local preview status: %s\", output[\"status\"])\n    return 1 if output[\"status\"] == \"blocked\" else 0\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "highlight": [
        [
          49,
          51
        ],
        [
          54,
          55
        ]
      ],
      "goal": "Emit safe status and JSON",
      "mentor": [
        "Print the restricted view and a fixed diagnostic without exporting private records. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "What exit status indicates a blocked preview?",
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
      "title": "Install the pinned package",
      "phase": "Expose a privacy-safe CLI",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the pinned package",
      "mentor": [
        "Install both this package and its versioned sibling dependencies. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell."
      ],
      "check": "What does --locked enforce?",
      "links": [
        54
      ],
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: installed resume-privacy 0.1.0, resume-extract 0.1.0 and locked dependencies.",
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Inspect the package configuration",
      "phase": "Expose a privacy-safe CLI",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the package configuration",
      "mentor": [
        "Read the actual local dependency and entry-point configuration. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell."
      ],
      "check": "What does cat do with a file?",
      "links": [
        55
      ],
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"resume-privacy\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"resume-extract==0.1.0\"]\n\n[project.scripts]\nresume-privacy = \"resume_privacy.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nresume-extract = { path = \"../../ai-d05-m01-resume-dataset-extractor/project\", editable = true }\npage-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]",
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Find the Python source files",
      "phase": "Expose a privacy-safe CLI",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Find the Python source files",
      "mentor": [
        "Inspect the real source hierarchy before running the examples. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell."
      ],
      "check": "What does find search recursively?",
      "links": [
        56
      ],
      "command": "find src -name \"*.py\"",
      "output": "Expected:\nsrc/resume_privacy/__init__.py\nsrc/resume_privacy/models.py\nsrc/resume_privacy/redact.py\nsrc/resume_privacy/demo.py\nsrc/resume_privacy/cli.py",
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 58,
      "title": "Preview a contact-bearing PDF",
      "phase": "Expose a privacy-safe CLI",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Preview a contact-bearing PDF",
      "mentor": [
        "Run the installed command against a real, generated fictional document. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell."
      ],
      "check": "What does the pdf demo return?",
      "links": [
        57
      ],
      "command": "uv run --locked resume-privacy demo pdf",
      "output": "{\n  \"status\": \"review_required\",\n  \"evidence\": [\n    {\n      \"locator\": \"page:1\",\n      \"text\": \"Title: Python Developer\\nCompany: Demo Studio\\nDates: 2022-01 to 2025-06\\nSkills: Python, SQL\\nEducation: Demo College, [redacted]\\n- [redacted] built an inventory tool.\\n- Contact [redacted] for details.\"\n    }\n  ]\n}\nWARNING:root:Local preview status: review_required\nExit 0",
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Preview contact-bearing Word paragraphs",
      "phase": "Expose a privacy-safe CLI",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Preview contact-bearing Word paragraphs",
      "mentor": [
        "Run the installed command against a real, generated fictional document. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell."
      ],
      "check": "What does the docx demo return?",
      "links": [
        58
      ],
      "command": "uv run --locked resume-privacy demo docx",
      "output": "{\n  \"status\": \"review_required\",\n  \"evidence\": [\n    {\n      \"locator\": \"paragraph:7\",\n      \"text\": \"Title: Python Developer\"\n    },\n    {\n      \"locator\": \"paragraph:8\",\n      \"text\": \"Company: Demo Studio\"\n    },\n    {\n      \"locator\": \"paragraph:9\",\n      \"text\": \"Dates: 2022-01 to 2025-06\"\n    },\n    {\n      \"locator\": \"paragraph:10\",\n      \"text\": \"Skills: Python, SQL\"\n    },\n    {\n      \"locator\": \"paragraph:11\",\n      \"text\": \"Education: Demo College, [redacted]\"\n    },\n    {\n      \"locator\": \"paragraph:12\",\n      \"text\": \"- [redacted] built an inventory tool.\"\n    },\n    {\n      \"locator\": \"paragraph:13\",\n      \"text\": \"- Contact [redacted] for details.\"\n    }\n  ]\n}\nWARNING:root:Local preview status: review_required\nExit 0",
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Withhold an unsupported document",
      "phase": "Expose a privacy-safe CLI",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Withhold an unsupported document",
      "mentor": [
        "Run the installed command against a real, generated fictional document. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell."
      ],
      "check": "What does the blocked demo return?",
      "links": [
        59
      ],
      "command": "uv run --locked resume-privacy demo blocked",
      "output": "{\n  \"status\": \"blocked\",\n  \"evidence\": []\n}\nWARNING:root:Local preview status: blocked\nExit 1",
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Create a tests directory",
      "phase": "Verify the privacy boundary",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create a tests directory",
      "mentor": [
        "Prepare a separate directory for the project’s automated checks. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell."
      ],
      "check": "Why keep tests outside src?",
      "links": [
        60
      ],
      "command": "mkdir -p tests",
      "output": "Expected: tests directory created.",
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Create test_privacy.py",
      "phase": "Verify the privacy boundary",
      "path": "tests/test_privacy.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create test_privacy.py",
      "mentor": [
        "Create the empty file before inserting any source code. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell."
      ],
      "check": "Why create test_privacy.py before editing?",
      "links": [
        61
      ],
      "command": "touch tests/test_privacy.py",
      "output": "Expected: empty file created.",
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Import testing and real contracts",
      "phase": "Verify the privacy boundary",
      "path": "tests/test_privacy.py",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\n",
      "highlight": [
        [
          1,
          3
        ],
        [
          5,
          8
        ]
      ],
      "goal": "Import testing and real contracts",
      "mentor": [
        "Use pytest together with actual upstream extraction and local separation functions. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why test actual imports?",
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
      "title": "Define the protected fixture strings",
      "phase": "Verify the privacy boundary",
      "path": "tests/test_privacy.py",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\n",
      "highlight": [
        [
          11,
          13
        ]
      ],
      "goal": "Define the protected fixture strings",
      "mentor": [
        "Point to the actual prior corpus and list sensitive fictional values for assertions. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why list forbidden strings explicitly?",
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
      "title": "Construct small typed fixtures",
      "phase": "Verify the privacy boundary",
      "path": "tests/test_privacy.py",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n",
      "highlight": [
        [
          16,
          18
        ]
      ],
      "goal": "Construct small typed fixtures",
      "mentor": [
        "Make in-memory extraction records for focused edge cases without creating new documents. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "What is a focused test fixture?",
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
      "title": "Test actual contact-bearing files",
      "phase": "Verify the privacy boundary",
      "path": "tests/test_privacy.py",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n",
      "highlight": [
        [
          21,
          26
        ]
      ],
      "goal": "Test actual contact-bearing files",
      "mentor": [
        "Run PDF and DOCX through the real reader and verify the private record. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why test both file formats?",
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
      "title": "Verify the remaining private contact fields",
      "phase": "Verify the privacy boundary",
      "path": "tests/test_privacy.py",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n",
      "highlight": [
        [
          27,
          29
        ]
      ],
      "goal": "Verify the remaining private contact fields",
      "mentor": [
        "Check contact information is captured separately in the private typed record. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Where are the address, email and phone stored?",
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
      "title": "Assert the downstream shape",
      "phase": "Verify the privacy boundary",
      "path": "tests/test_privacy.py",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n",
      "highlight": [
        [
          30,
          35
        ]
      ],
      "goal": "Assert the downstream shape",
      "mentor": [
        "Check that an approved payload excludes private strings but retains career evidence. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Which output keys are permitted?",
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
      "title": "Reuse all previous resumes",
      "phase": "Verify the privacy boundary",
      "path": "tests/test_privacy.py",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n",
      "highlight": [
        [
          38,
          44
        ]
      ],
      "goal": "Reuse all previous resumes",
      "mentor": [
        "Run the current privacy layer against every existing synthetic resume file. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why reuse the previous corpus?",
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
      "title": "Block previous invalid documents",
      "phase": "Verify the privacy boundary",
      "path": "tests/test_privacy.py",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\n",
      "highlight": [
        [
          47,
          49
        ]
      ],
      "goal": "Block previous invalid documents",
      "mentor": [
        "Exercise the same blank, scanned and corrupt samples as the first lesson. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "What should an invalid document produce?",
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
      "title": "Test repeated personal references",
      "phase": "Verify the privacy boundary",
      "path": "tests/test_privacy.py",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\ndef test_inline_references_removed():\n    result = separate(record(*LINES, \"- Avery assisted her team.\",\n                             \"- See https://example.invalid/avery and 512-555-0100.\"))\n    payload = json.dumps(approved_payload(result, reviewed=True))\n    assert \"Avery\" not in payload and \"avery\" not in payload\n    assert \"512-555-0100\" not in payload and \" her \" not in payload\n\n\n",
      "highlight": [
        [
          52,
          57
        ]
      ],
      "goal": "Test repeated personal references",
      "mentor": [
        "Prove that contact values repeated inside bullets are masked in fixture output. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why test a name inside a bullet?",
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
      "title": "Distinguish dates in tests",
      "phase": "Verify the privacy boundary",
      "path": "tests/test_privacy.py",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\ndef test_inline_references_removed():\n    result = separate(record(*LINES, \"- Avery assisted her team.\",\n                             \"- See https://example.invalid/avery and 512-555-0100.\"))\n    payload = json.dumps(approved_payload(result, reviewed=True))\n    assert \"Avery\" not in payload and \"avery\" not in payload\n    assert \"512-555-0100\" not in payload and \" her \" not in payload\n\n\ndef test_dates_remain_and_education_years_removed():\n    result = separate(record(\"Dates: 2020-01-01 to 2025-06-30\",\n                             \"Education: BSc 2018-05-01\", \"Graduation year: 2018\"))\n    text = json.dumps(preview(result))\n    assert \"2020-01-01 to 2025-06-30\" in text\n    assert \"2018\" not in text\n\n\n",
      "highlight": [
        [
          60,
          65
        ]
      ],
      "goal": "Distinguish dates in tests",
      "mentor": [
        "Check full employment dates and remove education years in the same record. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why test full dates instead of only years?",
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
      "title": "Compare identity-only variants",
      "phase": "Verify the privacy boundary",
      "path": "tests/test_privacy.py",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\ndef test_inline_references_removed():\n    result = separate(record(*LINES, \"- Avery assisted her team.\",\n                             \"- See https://example.invalid/avery and 512-555-0100.\"))\n    payload = json.dumps(approved_payload(result, reviewed=True))\n    assert \"Avery\" not in payload and \"avery\" not in payload\n    assert \"512-555-0100\" not in payload and \" her \" not in payload\n\n\ndef test_dates_remain_and_education_years_removed():\n    result = separate(record(\"Dates: 2020-01-01 to 2025-06-30\",\n                             \"Education: BSc 2018-05-01\", \"Graduation year: 2018\"))\n    text = json.dumps(preview(result))\n    assert \"2020-01-01 to 2025-06-30\" in text\n    assert \"2018\" not in text\n\n\ndef test_identity_only_variants():\n    first = separate(record(\"Name: Avery Example\", \"Pronouns: she/her\", \"- She built SQL tools.\"))\n    second = separate(record(\"Name: Morgan Fiction\", \"Pronouns: he/him\", \"- He built SQL tools.\"))\n    assert preview(first) == preview(second)\n\n\n",
      "highlight": [
        [
          68,
          71
        ]
      ],
      "goal": "Compare identity-only variants",
      "mentor": [
        "Verify a narrow controlled identity change does not alter redacted preview evidence. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Does this prove overall fairness?",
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
      "title": "Test the fail-closed policy",
      "phase": "Verify the privacy boundary",
      "path": "tests/test_privacy.py",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\ndef test_inline_references_removed():\n    result = separate(record(*LINES, \"- Avery assisted her team.\",\n                             \"- See https://example.invalid/avery and 512-555-0100.\"))\n    payload = json.dumps(approved_payload(result, reviewed=True))\n    assert \"Avery\" not in payload and \"avery\" not in payload\n    assert \"512-555-0100\" not in payload and \" her \" not in payload\n\n\ndef test_dates_remain_and_education_years_removed():\n    result = separate(record(\"Dates: 2020-01-01 to 2025-06-30\",\n                             \"Education: BSc 2018-05-01\", \"Graduation year: 2018\"))\n    text = json.dumps(preview(result))\n    assert \"2020-01-01 to 2025-06-30\" in text\n    assert \"2018\" not in text\n\n\ndef test_identity_only_variants():\n    first = separate(record(\"Name: Avery Example\", \"Pronouns: she/her\", \"- She built SQL tools.\"))\n    second = separate(record(\"Name: Morgan Fiction\", \"Pronouns: he/him\", \"- He built SQL tools.\"))\n    assert preview(first) == preview(second)\n\n\n@pytest.mark.parametrize(\"line\", [\"Unlabeled Person\", \"Unknown address 123\", \"Name:\",\n                                 \"Skills: Python\\u200b\", \"No recognized section\"])\ndef test_unknown_lines_block_entire_view(line):\n    result = separate(record(\"Skills: SQL\", line))\n    assert preview(result) == {\"status\": \"blocked\", \"evidence\": []}\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result, reviewed=True)\n\n\n",
      "highlight": [
        [
          74,
          80
        ]
      ],
      "goal": "Test the fail-closed policy",
      "mentor": [
        "Use unsupported headings, malformed labels and hidden controls to verify withholding. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Can a blocked result be approved?",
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
      "title": "Test approval and provenance",
      "phase": "Verify the privacy boundary",
      "path": "tests/test_privacy.py",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\ndef test_inline_references_removed():\n    result = separate(record(*LINES, \"- Avery assisted her team.\",\n                             \"- See https://example.invalid/avery and 512-555-0100.\"))\n    payload = json.dumps(approved_payload(result, reviewed=True))\n    assert \"Avery\" not in payload and \"avery\" not in payload\n    assert \"512-555-0100\" not in payload and \" her \" not in payload\n\n\ndef test_dates_remain_and_education_years_removed():\n    result = separate(record(\"Dates: 2020-01-01 to 2025-06-30\",\n                             \"Education: BSc 2018-05-01\", \"Graduation year: 2018\"))\n    text = json.dumps(preview(result))\n    assert \"2020-01-01 to 2025-06-30\" in text\n    assert \"2018\" not in text\n\n\ndef test_identity_only_variants():\n    first = separate(record(\"Name: Avery Example\", \"Pronouns: she/her\", \"- She built SQL tools.\"))\n    second = separate(record(\"Name: Morgan Fiction\", \"Pronouns: he/him\", \"- He built SQL tools.\"))\n    assert preview(first) == preview(second)\n\n\n@pytest.mark.parametrize(\"line\", [\"Unlabeled Person\", \"Unknown address 123\", \"Name:\",\n                                 \"Skills: Python\\u200b\", \"No recognized section\"])\ndef test_unknown_lines_block_entire_view(line):\n    result = separate(record(\"Skills: SQL\", line))\n    assert preview(result) == {\"status\": \"blocked\", \"evidence\": []}\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result, reviewed=True)\n\n\ndef test_approval_gate_and_quote():\n    result = separate(record(\"Name: Avery Example\", \"- She built SQL tools.\"))\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result)\n    payload = approved_payload(result, reviewed=True)\n",
      "highlight": [
        [
          83,
          87
        ]
      ],
      "goal": "Test approval and provenance",
      "mentor": [
        "Test the separate review gate and exact quote validation at a real locator. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why reject a quote containing the original pronoun?",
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
      "title": "Validate exact evidence quotes",
      "phase": "Verify the privacy boundary",
      "path": "tests/test_privacy.py",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\ndef test_inline_references_removed():\n    result = separate(record(*LINES, \"- Avery assisted her team.\",\n                             \"- See https://example.invalid/avery and 512-555-0100.\"))\n    payload = json.dumps(approved_payload(result, reviewed=True))\n    assert \"Avery\" not in payload and \"avery\" not in payload\n    assert \"512-555-0100\" not in payload and \" her \" not in payload\n\n\ndef test_dates_remain_and_education_years_removed():\n    result = separate(record(\"Dates: 2020-01-01 to 2025-06-30\",\n                             \"Education: BSc 2018-05-01\", \"Graduation year: 2018\"))\n    text = json.dumps(preview(result))\n    assert \"2020-01-01 to 2025-06-30\" in text\n    assert \"2018\" not in text\n\n\ndef test_identity_only_variants():\n    first = separate(record(\"Name: Avery Example\", \"Pronouns: she/her\", \"- She built SQL tools.\"))\n    second = separate(record(\"Name: Morgan Fiction\", \"Pronouns: he/him\", \"- He built SQL tools.\"))\n    assert preview(first) == preview(second)\n\n\n@pytest.mark.parametrize(\"line\", [\"Unlabeled Person\", \"Unknown address 123\", \"Name:\",\n                                 \"Skills: Python\\u200b\", \"No recognized section\"])\ndef test_unknown_lines_block_entire_view(line):\n    result = separate(record(\"Skills: SQL\", line))\n    assert preview(result) == {\"status\": \"blocked\", \"evidence\": []}\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result, reviewed=True)\n\n\ndef test_approval_gate_and_quote():\n    result = separate(record(\"Name: Avery Example\", \"- She built SQL tools.\"))\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result)\n    payload = approved_payload(result, reviewed=True)\n    assert quote_exists(payload, \"page:1\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:2\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \"She built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \" \")\n\n\n",
      "highlight": [
        [
          88,
          91
        ]
      ],
      "goal": "Validate exact evidence quotes",
      "mentor": [
        "Use the approved test payload to check both authentic and invalid quotes. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Can an empty string count as valid evidence?",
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
      "title": "Test private debug representations",
      "phase": "Verify the privacy boundary",
      "path": "tests/test_privacy.py",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\ndef test_inline_references_removed():\n    result = separate(record(*LINES, \"- Avery assisted her team.\",\n                             \"- See https://example.invalid/avery and 512-555-0100.\"))\n    payload = json.dumps(approved_payload(result, reviewed=True))\n    assert \"Avery\" not in payload and \"avery\" not in payload\n    assert \"512-555-0100\" not in payload and \" her \" not in payload\n\n\ndef test_dates_remain_and_education_years_removed():\n    result = separate(record(\"Dates: 2020-01-01 to 2025-06-30\",\n                             \"Education: BSc 2018-05-01\", \"Graduation year: 2018\"))\n    text = json.dumps(preview(result))\n    assert \"2020-01-01 to 2025-06-30\" in text\n    assert \"2018\" not in text\n\n\ndef test_identity_only_variants():\n    first = separate(record(\"Name: Avery Example\", \"Pronouns: she/her\", \"- She built SQL tools.\"))\n    second = separate(record(\"Name: Morgan Fiction\", \"Pronouns: he/him\", \"- He built SQL tools.\"))\n    assert preview(first) == preview(second)\n\n\n@pytest.mark.parametrize(\"line\", [\"Unlabeled Person\", \"Unknown address 123\", \"Name:\",\n                                 \"Skills: Python\\u200b\", \"No recognized section\"])\ndef test_unknown_lines_block_entire_view(line):\n    result = separate(record(\"Skills: SQL\", line))\n    assert preview(result) == {\"status\": \"blocked\", \"evidence\": []}\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result, reviewed=True)\n\n\ndef test_approval_gate_and_quote():\n    result = separate(record(\"Name: Avery Example\", \"- She built SQL tools.\"))\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result)\n    payload = approved_payload(result, reviewed=True)\n    assert quote_exists(payload, \"page:1\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:2\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \"She built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \" \")\n\n\ndef test_private_record_repr():\n    result = separate(record(*LINES))\n    assert \"Avery\" not in repr(result)\n    assert \"Avery\" not in repr(result.contact)\n\n\n",
      "highlight": [
        [
          94,
          97
        ]
      ],
      "goal": "Test private debug representations",
      "mentor": [
        "Check that ordinary record repr does not accidentally expose known values. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "What does repr=False protect against?",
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
      "title": "Test structural locator validation",
      "phase": "Verify the privacy boundary",
      "path": "tests/test_privacy.py",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\ndef test_inline_references_removed():\n    result = separate(record(*LINES, \"- Avery assisted her team.\",\n                             \"- See https://example.invalid/avery and 512-555-0100.\"))\n    payload = json.dumps(approved_payload(result, reviewed=True))\n    assert \"Avery\" not in payload and \"avery\" not in payload\n    assert \"512-555-0100\" not in payload and \" her \" not in payload\n\n\ndef test_dates_remain_and_education_years_removed():\n    result = separate(record(\"Dates: 2020-01-01 to 2025-06-30\",\n                             \"Education: BSc 2018-05-01\", \"Graduation year: 2018\"))\n    text = json.dumps(preview(result))\n    assert \"2020-01-01 to 2025-06-30\" in text\n    assert \"2018\" not in text\n\n\ndef test_identity_only_variants():\n    first = separate(record(\"Name: Avery Example\", \"Pronouns: she/her\", \"- She built SQL tools.\"))\n    second = separate(record(\"Name: Morgan Fiction\", \"Pronouns: he/him\", \"- He built SQL tools.\"))\n    assert preview(first) == preview(second)\n\n\n@pytest.mark.parametrize(\"line\", [\"Unlabeled Person\", \"Unknown address 123\", \"Name:\",\n                                 \"Skills: Python\\u200b\", \"No recognized section\"])\ndef test_unknown_lines_block_entire_view(line):\n    result = separate(record(\"Skills: SQL\", line))\n    assert preview(result) == {\"status\": \"blocked\", \"evidence\": []}\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result, reviewed=True)\n\n\ndef test_approval_gate_and_quote():\n    result = separate(record(\"Name: Avery Example\", \"- She built SQL tools.\"))\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result)\n    payload = approved_payload(result, reviewed=True)\n    assert quote_exists(payload, \"page:1\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:2\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \"She built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \" \")\n\n\ndef test_private_record_repr():\n    result = separate(record(*LINES))\n    assert \"Avery\" not in repr(result)\n    assert \"Avery\" not in repr(result.contact)\n\n\ndef test_untrusted_locator_blocked():\n    result = separate(record(\"Skills: Python\", locator=\"Avery Example\"))\n    assert result.status == \"blocked\"\n\n\n",
      "highlight": [
        [
          100,
          102
        ]
      ],
      "goal": "Test structural locator validation",
      "mentor": [
        "Reject an identifying string that has been placed into an evidence locator. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why validate a locator from upstream?",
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
      "title": "Test invalid-file CLI diagnostics",
      "phase": "Verify the privacy boundary",
      "path": "tests/test_privacy.py",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\ndef test_inline_references_removed():\n    result = separate(record(*LINES, \"- Avery assisted her team.\",\n                             \"- See https://example.invalid/avery and 512-555-0100.\"))\n    payload = json.dumps(approved_payload(result, reviewed=True))\n    assert \"Avery\" not in payload and \"avery\" not in payload\n    assert \"512-555-0100\" not in payload and \" her \" not in payload\n\n\ndef test_dates_remain_and_education_years_removed():\n    result = separate(record(\"Dates: 2020-01-01 to 2025-06-30\",\n                             \"Education: BSc 2018-05-01\", \"Graduation year: 2018\"))\n    text = json.dumps(preview(result))\n    assert \"2020-01-01 to 2025-06-30\" in text\n    assert \"2018\" not in text\n\n\ndef test_identity_only_variants():\n    first = separate(record(\"Name: Avery Example\", \"Pronouns: she/her\", \"- She built SQL tools.\"))\n    second = separate(record(\"Name: Morgan Fiction\", \"Pronouns: he/him\", \"- He built SQL tools.\"))\n    assert preview(first) == preview(second)\n\n\n@pytest.mark.parametrize(\"line\", [\"Unlabeled Person\", \"Unknown address 123\", \"Name:\",\n                                 \"Skills: Python\\u200b\", \"No recognized section\"])\ndef test_unknown_lines_block_entire_view(line):\n    result = separate(record(\"Skills: SQL\", line))\n    assert preview(result) == {\"status\": \"blocked\", \"evidence\": []}\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result, reviewed=True)\n\n\ndef test_approval_gate_and_quote():\n    result = separate(record(\"Name: Avery Example\", \"- She built SQL tools.\"))\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result)\n    payload = approved_payload(result, reviewed=True)\n    assert quote_exists(payload, \"page:1\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:2\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \"She built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \" \")\n\n\ndef test_private_record_repr():\n    result = separate(record(*LINES))\n    assert \"Avery\" not in repr(result)\n    assert \"Avery\" not in repr(result.contact)\n\n\ndef test_untrusted_locator_blocked():\n    result = separate(record(\"Skills: Python\", locator=\"Avery Example\"))\n    assert result.status == \"blocked\"\n\n\ndef test_cli_no_private_diagnostics(tmp_path):\n    path = tmp_path / \"Avery Example.pdf\"\n    path.write_bytes(b\"Not a PDF; Avery Example, avery@example.invalid\")\n    process = subprocess.run([\"resume-privacy\", \"preview\", str(path)],\n                             capture_output=True, text=True, check=False)\n    assert process.returncode == 1\n    assert json.loads(process.stdout) == {\"status\": \"blocked\", \"evidence\": []}\n    assert all(term.lower() not in (process.stdout + process.stderr).lower() for term in PRIVATE)\n\n\n",
      "highlight": [
        [
          105,
          112
        ]
      ],
      "goal": "Test invalid-file CLI diagnostics",
      "mentor": [
        "Run the actual installed command with a corrupt document containing private details. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "Why capture stderr as well as stdout?",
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
      "title": "Test successful CLI output",
      "phase": "Verify the privacy boundary",
      "path": "tests/test_privacy.py",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\ndef test_inline_references_removed():\n    result = separate(record(*LINES, \"- Avery assisted her team.\",\n                             \"- See https://example.invalid/avery and 512-555-0100.\"))\n    payload = json.dumps(approved_payload(result, reviewed=True))\n    assert \"Avery\" not in payload and \"avery\" not in payload\n    assert \"512-555-0100\" not in payload and \" her \" not in payload\n\n\ndef test_dates_remain_and_education_years_removed():\n    result = separate(record(\"Dates: 2020-01-01 to 2025-06-30\",\n                             \"Education: BSc 2018-05-01\", \"Graduation year: 2018\"))\n    text = json.dumps(preview(result))\n    assert \"2020-01-01 to 2025-06-30\" in text\n    assert \"2018\" not in text\n\n\ndef test_identity_only_variants():\n    first = separate(record(\"Name: Avery Example\", \"Pronouns: she/her\", \"- She built SQL tools.\"))\n    second = separate(record(\"Name: Morgan Fiction\", \"Pronouns: he/him\", \"- He built SQL tools.\"))\n    assert preview(first) == preview(second)\n\n\n@pytest.mark.parametrize(\"line\", [\"Unlabeled Person\", \"Unknown address 123\", \"Name:\",\n                                 \"Skills: Python\\u200b\", \"No recognized section\"])\ndef test_unknown_lines_block_entire_view(line):\n    result = separate(record(\"Skills: SQL\", line))\n    assert preview(result) == {\"status\": \"blocked\", \"evidence\": []}\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result, reviewed=True)\n\n\ndef test_approval_gate_and_quote():\n    result = separate(record(\"Name: Avery Example\", \"- She built SQL tools.\"))\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result)\n    payload = approved_payload(result, reviewed=True)\n    assert quote_exists(payload, \"page:1\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:2\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \"She built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \" \")\n\n\ndef test_private_record_repr():\n    result = separate(record(*LINES))\n    assert \"Avery\" not in repr(result)\n    assert \"Avery\" not in repr(result.contact)\n\n\ndef test_untrusted_locator_blocked():\n    result = separate(record(\"Skills: Python\", locator=\"Avery Example\"))\n    assert result.status == \"blocked\"\n\n\ndef test_cli_no_private_diagnostics(tmp_path):\n    path = tmp_path / \"Avery Example.pdf\"\n    path.write_bytes(b\"Not a PDF; Avery Example, avery@example.invalid\")\n    process = subprocess.run([\"resume-privacy\", \"preview\", str(path)],\n                             capture_output=True, text=True, check=False)\n    assert process.returncode == 1\n    assert json.loads(process.stdout) == {\"status\": \"blocked\", \"evidence\": []}\n    assert all(term.lower() not in (process.stdout + process.stderr).lower() for term in PRIVATE)\n\n\ndef test_cli_only_allowlisted_output(tmp_path):\n    path = tmp_path / \"Avery Example.docx\"\n    make_demo(path)\n    process = subprocess.run([\"resume-privacy\", \"preview\", str(path)],\n                             capture_output=True, text=True, check=True)\n    assert all(term.lower() not in (process.stdout + process.stderr).lower() for term in PRIVATE)\n    assert \"Local preview status: review_required\" in process.stderr\n    assert set(json.loads(process.stdout)) == {\"status\", \"evidence\"}\n\n\n",
      "highlight": [
        [
          115,
          122
        ]
      ],
      "goal": "Test successful CLI output",
      "mentor": [
        "Verify the CLI sends only the intended preview and constant status diagnostic. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "What should successful stderr contain?",
      "links": [
        79
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:80"
    },
    {
      "id": 81,
      "title": "Test malformed command arguments",
      "phase": "Verify the privacy boundary",
      "path": "tests/test_privacy.py",
      "snapshot": "import json\nimport subprocess\nfrom pathlib import Path\n\nimport pytest\nfrom resume_extract.extract import Evidence, Extraction, extract\nfrom resume_privacy.demo import LINES, make_demo\nfrom resume_privacy.redact import approved_payload, preview, quote_exists, separate\n\n\nUPSTREAM = Path(__file__).resolve().parents[3] / \"ai-d05-m01-resume-dataset-extractor/project/data/resumes\"\nPRIVATE = (\"Avery\", \"Example\", \"avery@example.invalid\", \"555-0100\", \"Fiction Lane\",\n           \"portrait of a woman\", \"2019\", \"she/her\")\n\n\ndef record(*lines: str, status: str = \"ok\", locator: str = \"page:1\") -> Extraction:\n    text = \"\\n\".join(lines)\n    return Extraction(\"Avery Example.pdf\", status, (Evidence(locator, text, text),))\n\n\n@pytest.mark.parametrize(\"suffix\", [\"pdf\", \"docx\"])\ndef test_real_documents(tmp_path, suffix):\n    path = tmp_path / f\"Avery Example.{suffix}\"\n    make_demo(path)\n    result = separate(extract(path))\n    assert result.contact.names == (\"Avery Example\",)\n    assert result.contact.addresses == (\"42 Fiction Lane\",)\n    assert \"avery@example.invalid\" in result.contact.emails\n    assert \"+1 (512) 555-0100\" in result.contact.phones\n    data = approved_payload(result, reviewed=True)\n    assert all(term.lower() not in json.dumps(data).lower() for term in PRIVATE)\n    assert \"2022-01 to 2025-06\" in json.dumps(data)\n    assert \"Python, SQL\" in json.dumps(data)\n    assert set(data) == {\"evidence\"}\n    assert all(set(unit) == {\"locator\", \"text\"} for unit in data[\"evidence\"])\n\n\n@pytest.mark.parametrize(\"path\", sorted(UPSTREAM.glob(\"R*\")))\ndef test_existing_corpus(path):\n    result = separate(extract(path))\n    assert result.status == \"review_required\"\n    payload = approved_payload(result, reviewed=True)\n    assert \"Dates:\" in json.dumps(payload)\n    assert \"SYNTHETIC RESUME\" not in json.dumps(payload)\n\n\n@pytest.mark.parametrize(\"name\", [\"blank.pdf\", \"empty.docx\", \"scanned.pdf\", \"corrupt.pdf\", \"corrupt.docx\"])\ndef test_existing_invalid(name):\n    assert preview(separate(extract(UPSTREAM / name))) == {\"status\": \"blocked\", \"evidence\": []}\n\n\ndef test_inline_references_removed():\n    result = separate(record(*LINES, \"- Avery assisted her team.\",\n                             \"- See https://example.invalid/avery and 512-555-0100.\"))\n    payload = json.dumps(approved_payload(result, reviewed=True))\n    assert \"Avery\" not in payload and \"avery\" not in payload\n    assert \"512-555-0100\" not in payload and \" her \" not in payload\n\n\ndef test_dates_remain_and_education_years_removed():\n    result = separate(record(\"Dates: 2020-01-01 to 2025-06-30\",\n                             \"Education: BSc 2018-05-01\", \"Graduation year: 2018\"))\n    text = json.dumps(preview(result))\n    assert \"2020-01-01 to 2025-06-30\" in text\n    assert \"2018\" not in text\n\n\ndef test_identity_only_variants():\n    first = separate(record(\"Name: Avery Example\", \"Pronouns: she/her\", \"- She built SQL tools.\"))\n    second = separate(record(\"Name: Morgan Fiction\", \"Pronouns: he/him\", \"- He built SQL tools.\"))\n    assert preview(first) == preview(second)\n\n\n@pytest.mark.parametrize(\"line\", [\"Unlabeled Person\", \"Unknown address 123\", \"Name:\",\n                                 \"Skills: Python\\u200b\", \"No recognized section\"])\ndef test_unknown_lines_block_entire_view(line):\n    result = separate(record(\"Skills: SQL\", line))\n    assert preview(result) == {\"status\": \"blocked\", \"evidence\": []}\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result, reviewed=True)\n\n\ndef test_approval_gate_and_quote():\n    result = separate(record(\"Name: Avery Example\", \"- She built SQL tools.\"))\n    with pytest.raises(ValueError, match=\"privacy review\"):\n        approved_payload(result)\n    payload = approved_payload(result, reviewed=True)\n    assert quote_exists(payload, \"page:1\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:2\", \"built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \"She built SQL tools.\")\n    assert not quote_exists(payload, \"page:1\", \" \")\n\n\ndef test_private_record_repr():\n    result = separate(record(*LINES))\n    assert \"Avery\" not in repr(result)\n    assert \"Avery\" not in repr(result.contact)\n\n\ndef test_untrusted_locator_blocked():\n    result = separate(record(\"Skills: Python\", locator=\"Avery Example\"))\n    assert result.status == \"blocked\"\n\n\ndef test_cli_no_private_diagnostics(tmp_path):\n    path = tmp_path / \"Avery Example.pdf\"\n    path.write_bytes(b\"Not a PDF; Avery Example, avery@example.invalid\")\n    process = subprocess.run([\"resume-privacy\", \"preview\", str(path)],\n                             capture_output=True, text=True, check=False)\n    assert process.returncode == 1\n    assert json.loads(process.stdout) == {\"status\": \"blocked\", \"evidence\": []}\n    assert all(term.lower() not in (process.stdout + process.stderr).lower() for term in PRIVATE)\n\n\ndef test_cli_only_allowlisted_output(tmp_path):\n    path = tmp_path / \"Avery Example.docx\"\n    make_demo(path)\n    process = subprocess.run([\"resume-privacy\", \"preview\", str(path)],\n                             capture_output=True, text=True, check=True)\n    assert all(term.lower() not in (process.stdout + process.stderr).lower() for term in PRIVATE)\n    assert \"Local preview status: review_required\" in process.stderr\n    assert set(json.loads(process.stdout)) == {\"status\", \"evidence\"}\n\n\ndef test_cli_invalid_argument_never_echoed():\n    process = subprocess.run([\"resume-privacy\", \"Avery Example\"], capture_output=True, text=True)\n    assert process.returncode == 2\n    assert \"Avery\" not in process.stderr\n",
      "highlight": [
        [
          125,
          128
        ]
      ],
      "goal": "Test malformed command arguments",
      "mentor": [
        "Verify invalid command arguments cannot be echoed through parser diagnostics. We add this focused change to the existing file so the learner can understand the behavior before moving to the next part."
      ],
      "check": "What is CLI exit code 2 here?",
      "links": [
        80
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:81"
    },
    {
      "id": 82,
      "title": "Run the complete privacy test suite",
      "phase": "Verify the privacy boundary",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the complete privacy test suite",
      "mentor": [
        "Run all real file, contract, privacy and CLI tests together. This terminal action belongs to the local learning workflow; the browser shows an expected or captured transcript, not a live shell."
      ],
      "check": "What did these 41 passing tests establish?",
      "links": [
        81
      ],
      "command": "uv run --locked pytest -q",
      "output": ".........................................                                [100%]\n41 passed in 1.43s",
      "focus": null,
      "eventId": "step:82"
    }
  ],
  "result": {
    "id": 83,
    "title": "Your finished local resume privacy boundary",
    "description": "Captured JSON from the installed CLI running on actual fictional PDF and DOCX files, plus the fail-closed case. Review-required output is a local preview, not permission to send.",
    "examples": [
      {
        "title": "Preview a contact-bearing PDF",
        "url": "uv run --locked resume-privacy demo pdf",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"status\": \"review_required\",\n  \"evidence\": [\n    {\n      \"locator\": \"page:1\",\n      \"text\": \"Title: Python Developer\\nCompany: Demo Studio\\nDates: 2022-01 to 2025-06\\nSkills: Python, SQL\\nEducation: Demo College, [redacted]\\n- [redacted] built an inventory tool.\\n- Contact [redacted] for details.\"\n    }\n  ]\n}",
        "bodyLabel": "Captured stdout · JSON",
        "step": 58
      },
      {
        "title": "Preview contact-bearing Word paragraphs",
        "url": "uv run --locked resume-privacy demo docx",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"status\": \"review_required\",\n  \"evidence\": [\n    {\n      \"locator\": \"paragraph:7\",\n      \"text\": \"Title: Python Developer\"\n    },\n    {\n      \"locator\": \"paragraph:8\",\n      \"text\": \"Company: Demo Studio\"\n    },\n    {\n      \"locator\": \"paragraph:9\",\n      \"text\": \"Dates: 2022-01 to 2025-06\"\n    },\n    {\n      \"locator\": \"paragraph:10\",\n      \"text\": \"Skills: Python, SQL\"\n    },\n    {\n      \"locator\": \"paragraph:11\",\n      \"text\": \"Education: Demo College, [redacted]\"\n    },\n    {\n      \"locator\": \"paragraph:12\",\n      \"text\": \"- [redacted] built an inventory tool.\"\n    },\n    {\n      \"locator\": \"paragraph:13\",\n      \"text\": \"- Contact [redacted] for details.\"\n    }\n  ]\n}",
        "bodyLabel": "Captured stdout · JSON",
        "step": 59
      },
      {
        "title": "Withhold an unsupported document",
        "url": "uv run --locked resume-privacy demo blocked",
        "method": "CLI",
        "status": "Exit 1",
        "body": "{\n  \"status\": \"blocked\",\n  \"evidence\": []\n}",
        "bodyLabel": "Captured stdout · JSON",
        "step": 60
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 41,
      "failures": 0,
      "errors": 0,
      "result": "41 passed",
      "step": 82
    },
    "note": "41 automated cases include the 20 real synthetic resumes and five invalid files from D05-M01. No model calls. Explicit manual privacy review remains necessary; heuristic redaction is not universal anonymity."
  },
  "review": {
    "id": 84,
    "title": "Learning and confidence checklist",
    "description": "Choose the skills you can reproduce independently. This is a local self-assessment, not measured privacy or fairness performance.",
    "items": [
      {
        "id": "install",
        "label": "I can install the package with its actual previous extractor.",
        "step": 55
      },
      {
        "id": "private",
        "label": "I can keep private ContactInfo out of model payloads.",
        "step": 19
      },
      {
        "id": "locator",
        "label": "I can retain source locators without forwarding filenames.",
        "step": 35
      },
      {
        "id": "collect",
        "label": "I can collect contact values from the whole document before redacting.",
        "step": 29
      },
      {
        "id": "dates",
        "label": "I can retain role dates while masking education years.",
        "step": 33
      },
      {
        "id": "repeat",
        "label": "I can remove repeated known private values in supported text.",
        "step": 31
      },
      {
        "id": "block",
        "label": "I can explain why unsupported lines block the complete preview.",
        "step": 36
      },
      {
        "id": "preview",
        "label": "I can serialize only redacted evidence and status.",
        "step": 38
      },
      {
        "id": "approval",
        "label": "I can require explicit review before a downstream payload is constructed.",
        "step": 39
      },
      {
        "id": "quote",
        "label": "I can check exact evidence quotes by locator.",
        "step": 76
      },
      {
        "id": "logs",
        "label": "I can test stdout and stderr for synthetic private values.",
        "step": 79
      },
      {
        "id": "limitations",
        "label": "I can explain why two identity variants do not establish overall fairness.",
        "step": 73
      },
      {
        "id": "tests",
        "label": "I can run the full test suite and explain what it verifies.",
        "step": 82
      }
    ]
  }
};
