globalThis.MINI_PROJECT={
  "title": "Deterministic Citation Validator",
  "projectId": "ai-d01-m13-deterministic-citation-validator",
  "stack": [
    "Python 3.12",
    "Regex",
    "M06 / M12 / M25",
    "uv",
    "pytest"
  ],
  "files": [
    "pyproject.toml",
    "src/citation_validator/__init__.py",
    "src/citation_validator/parsing.py",
    "src/citation_validator/validator.py",
    "src/citation_validator/cli.py",
    "tests/test_validator.py"
  ],
  "steps": [
    {
      "id": 1,
      "title": "Find the cloned repository",
      "phase": "Connect prior packages",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Find the cloned repository",
      "mentor": [
        "Begin from the repository root because this lesson imports packages from existing sibling mini-projects. Keeping the same directory structure preserves those checked paths."
      ],
      "check": "Why start from the repository root?",
      "links": [],
      "command": "pwd",
      "output": "Expected: path to the Mini-Projects repository.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Make the validator directory",
      "phase": "Connect prior packages",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Make the validator directory",
      "mentor": [
        "Keep the next lesson isolated in its own directory. This creates a place for the new validator without editing the previous report writer source."
      ],
      "check": "What does mkdir -p do?",
      "links": [],
      "command": "mkdir -p ai-d01-m13-deterministic-citation-validator/project",
      "output": "Expected: directory created; no output.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the new directory",
      "phase": "Connect prior packages",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the new directory",
      "mentor": [
        "Enter the source directory before using relative paths. From here the package manager can resolve the other mini-projects using their documented sibling locations."
      ],
      "check": "What does cd change here?",
      "links": [],
      "command": "cd ai-d01-m13-deterministic-citation-validator/project",
      "output": "Expected: current directory is ai-d01-m13-deterministic-citation-validator/project.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Verify Python",
      "phase": "Connect prior packages",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Verify Python",
      "mentor": [
        "The earlier agent packages and this validator share Python three point twelve. Confirm its installed version before creating the new reproducible environment."
      ],
      "check": "Which Python series must match the earlier projects?",
      "links": [],
      "command": "python --version",
      "output": "Verified: Python 3.12.16",
      "focus": null,
      "eventId": "step:4"
    },
    {
      "id": 5,
      "title": "Verify uv",
      "phase": "Connect prior packages",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Verify uv",
      "mentor": [
        "We use the same dependency manager as previous agent projects to install exact local package versions and prepare an environment for the citation tests."
      ],
      "check": "Why use the same package manager?",
      "links": [],
      "command": "uv --version",
      "output": "Verified: uv 0.13.15",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create the package folder",
      "phase": "Connect prior packages",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the package folder",
      "mentor": [
        "Create a folder for the importable validator code. The src layout keeps implementation, tests and package metadata separate while supporting later reuse by agents."
      ],
      "check": "What is the purpose of the src folder?",
      "links": [],
      "command": "mkdir -p src/citation_validator",
      "output": "Expected: directory created.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create a separate test folder",
      "phase": "Connect prior packages",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create a separate test folder",
      "mentor": [
        "Set aside a folder for checks that run the new parser and actual earlier writer. Tests belong outside the application so they can verify contracts independently."
      ],
      "check": "Why keep test source separate?",
      "links": [],
      "command": "mkdir -p tests",
      "output": "Expected: directory created.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Create pyproject.toml",
      "phase": "Connect prior packages",
      "path": "pyproject.toml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create pyproject.toml",
      "mentor": [
        "Create the empty file for this part of the citation validator before adding content, so the explorer tracks its real creation step."
      ],
      "check": "Which command creates pyproject.toml before editing?",
      "links": [],
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created.",
      "focus": null,
      "eventId": "file:pyproject.toml"
    },
    {
      "id": 9,
      "title": "Select the pinned build backend",
      "phase": "Connect prior packages",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Select the pinned build backend",
      "mentor": [
        "Start with the reproducible setuptools backend used throughout Day One. This tells uv how to turn the new source directory into an installable package."
      ],
      "check": "Which backend builds the package?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:9"
    },
    {
      "id": 10,
      "title": "Require the actual sibling interfaces",
      "phase": "Connect prior packages",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"deterministic-citation-validator\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"citation-aware-report-writer==0.1.0\",\n                \"search-evidence-store==0.1.0\", \"evaluation-metrics==0.1.0\"]\n\n",
      "highlight": [
        [
          5,
          10
        ]
      ],
      "goal": "Require the actual sibling interfaces",
      "mentor": [
        "Declare our three direct dependencies instead of copying their code. They supply the source registry, earlier writer output and the safe ratio calculation."
      ],
      "check": "Why depend on evaluation-metrics?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Register the validator command",
      "phase": "Connect prior packages",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"deterministic-citation-validator\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"citation-aware-report-writer==0.1.0\",\n                \"search-evidence-store==0.1.0\", \"evaluation-metrics==0.1.0\"]\n\n[project.scripts]\nvalidate-citations = \"citation_validator.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n",
      "highlight": [
        [
          12,
          16
        ]
      ],
      "goal": "Register the validator command",
      "mentor": [
        "Expose a console command entry point so a user can run the validator after installation. Then tell setuptools where its importable Python package lives."
      ],
      "check": "Which function is called by validate-citations?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 12,
      "title": "Resolve earlier research packages",
      "phase": "Connect prior packages",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"deterministic-citation-validator\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"citation-aware-report-writer==0.1.0\",\n                \"search-evidence-store==0.1.0\", \"evaluation-metrics==0.1.0\"]\n\n[project.scripts]\nvalidate-citations = \"citation_validator.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nbounded-research-loop = { path = \"../../ai-d01-m11-bounded-research-loop/project\" }\nparallel-researchers = { path = \"../../ai-d01-m10-parallel-researchers/project\" }\nresearch-question-planner = { path = \"../../ai-d01-m09-research-question-planner/project\" }\nlanggraph-state-reducers = { path = \"../../ai-d01-m08-langgraph-state-reducers/project\" }\ngrounded-claim-extraction = { path = \"../../ai-d01-m07-grounded-claim-extraction/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nsearch-evidence-store = { path = \"../../ai-d01-m06-search-evidence-store/project\" }\n",
      "highlight": [
        [
          18,
          25
        ]
      ],
      "goal": "Resolve earlier research packages",
      "mentor": [
        "The report writer depends on the earlier research graph and evidence extraction packages. Point uv at those existing source directories so the actual implementation is used."
      ],
      "check": "Why map transitive sibling packages?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Connect the registry writer and metrics",
      "phase": "Connect prior packages",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"deterministic-citation-validator\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"citation-aware-report-writer==0.1.0\",\n                \"search-evidence-store==0.1.0\", \"evaluation-metrics==0.1.0\"]\n\n[project.scripts]\nvalidate-citations = \"citation_validator.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nbounded-research-loop = { path = \"../../ai-d01-m11-bounded-research-loop/project\" }\nparallel-researchers = { path = \"../../ai-d01-m10-parallel-researchers/project\" }\nresearch-question-planner = { path = \"../../ai-d01-m09-research-question-planner/project\" }\nlanggraph-state-reducers = { path = \"../../ai-d01-m08-langgraph-state-reducers/project\" }\ngrounded-claim-extraction = { path = \"../../ai-d01-m07-grounded-claim-extraction/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nsearch-evidence-store = { path = \"../../ai-d01-m06-search-evidence-store/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\nweb-search-tool = { path = \"../../ai-d01-m03-web-search-tool/project\" }\nhttp-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\ncitation-aware-report-writer = { path = \"../../ai-d01-m12-citation-aware-report-writer/project\" }\nevaluation-metrics = { path = \"../../ai-d01-m25-evaluation-metrics/project\" }\n\n",
      "highlight": [
        [
          26,
          31
        ]
      ],
      "goal": "Connect the registry writer and metrics",
      "mentor": [
        "Complete the local path mappings for supporting model, search, HTTP and record packages. The final two paths point directly to our earlier writer and metric utilities."
      ],
      "check": "What must stay stable when reusing these paths?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 14,
      "title": "Pin pytest for this project",
      "phase": "Connect prior packages",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"deterministic-citation-validator\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"citation-aware-report-writer==0.1.0\",\n                \"search-evidence-store==0.1.0\", \"evaluation-metrics==0.1.0\"]\n\n[project.scripts]\nvalidate-citations = \"citation_validator.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nbounded-research-loop = { path = \"../../ai-d01-m11-bounded-research-loop/project\" }\nparallel-researchers = { path = \"../../ai-d01-m10-parallel-researchers/project\" }\nresearch-question-planner = { path = \"../../ai-d01-m09-research-question-planner/project\" }\nlanggraph-state-reducers = { path = \"../../ai-d01-m08-langgraph-state-reducers/project\" }\ngrounded-claim-extraction = { path = \"../../ai-d01-m07-grounded-claim-extraction/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nsearch-evidence-store = { path = \"../../ai-d01-m06-search-evidence-store/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\nweb-search-tool = { path = \"../../ai-d01-m03-web-search-tool/project\" }\nhttp-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\ncitation-aware-report-writer = { path = \"../../ai-d01-m12-citation-aware-report-writer/project\" }\nevaluation-metrics = { path = \"../../ai-d01-m25-evaluation-metrics/project\" }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          33,
          34
        ]
      ],
      "goal": "Pin pytest for this project",
      "mentor": [
        "Add a reproducible development test runner while keeping the production dependency list limited to the existing packages that the validator actually uses for its behavior."
      ],
      "check": "Why add pytest separately?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:14"
    },
    {
      "id": 15,
      "title": "Create src/citation_validator/__init__.py",
      "phase": "Connect prior packages",
      "path": "src/citation_validator/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/citation_validator/__init__.py",
      "mentor": [
        "Create the empty file for this part of the citation validator before adding content, so the explorer tracks its real creation step."
      ],
      "check": "Which command creates src/citation_validator/__init__.py before editing?",
      "links": [],
      "command": "touch src/citation_validator/__init__.py",
      "output": "Expected: empty src/citation_validator/__init__.py created.",
      "focus": null,
      "eventId": "file:src/citation_validator/__init__.py"
    },
    {
      "id": 16,
      "title": "Expose the validator package version",
      "phase": "Connect prior packages",
      "path": "src/citation_validator/__init__.py",
      "snapshot": "\"\"\"Deterministic, versioned citation validation.\"\"\"\n__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          2
        ]
      ],
      "goal": "Expose the validator package version",
      "mentor": [
        "Publish the first interface version of this new build so later semantic validation and rewrite gates can depend on the actual package, not duplicated code."
      ],
      "check": "What is the validator version?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:16"
    },
    {
      "id": 17,
      "title": "Read the pinned configuration",
      "phase": "Connect prior packages",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Read the pinned configuration",
      "mentor": [
        "Inspect the package settings before writing more logic. The dependency paths reveal how the new project fits into the actual sequence of earlier reusable components."
      ],
      "check": "What does cat show?",
      "links": [],
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"deterministic-citation-validator\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"citation-aware-report-writer==0.1.0\",\n                \"search-evidence-store==0.1.0\", \"evaluation-metrics==0.1.0\"]\n\n[project.scripts]\nvalidate-citations = \"citation_validator.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nbounded-research-loop = { path = \"../../ai-d01-m11-bounded-research-loop/project\" }\nparallel-researchers = { path = \"../../ai-d01-m10-parallel-researchers/project\" }\nresearch-question-planner = { path = \"../../ai-d01-m09-research-question-planner/project\" }\nlanggraph-state-reducers = { path = \"../../ai-d01-m08-langgraph-state-reducers/project\" }\ngrounded-claim-extraction = { path = \"../../ai-d01-m07-grounded-claim-extraction/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nsearch-evidence-store = { path = \"../../ai-d01-m06-search-evidence-store/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\nweb-search-tool = { path = \"../../ai-d01-m03-web-search-tool/project\" }\nhttp-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\ncitation-aware-report-writer = { path = \"../../ai-d01-m12-citation-aware-report-writer/project\" }\nevaluation-metrics = { path = \"../../ai-d01-m25-evaluation-metrics/project\" }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]",
      "focus": null,
      "eventId": "step:17"
    },
    {
      "id": 18,
      "title": "Create src/citation_validator/parsing.py",
      "phase": "Parse citation markers",
      "path": "src/citation_validator/parsing.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/citation_validator/parsing.py",
      "mentor": [
        "Create the empty file for this part of the citation validator before adding content, so the explorer tracks its real creation step."
      ],
      "check": "Which command creates src/citation_validator/parsing.py before editing?",
      "links": [],
      "command": "touch src/citation_validator/parsing.py",
      "output": "Expected: empty src/citation_validator/parsing.py created.",
      "focus": null,
      "eventId": "file:src/citation_validator/parsing.py"
    },
    {
      "id": 19,
      "title": "Import regular expression tools",
      "phase": "Parse citation markers",
      "path": "src/citation_validator/parsing.py",
      "snapshot": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"\nimport re\nfrom dataclasses import dataclass\n\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Import regular expression tools",
      "mentor": [
        "Regular expressions are small text patterns used to find structured fragments. Import Python's built-in pattern module and dataclass decorator to describe each detected marker."
      ],
      "check": "What does the re module provide?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Define the marker and sentence grammar",
      "phase": "Parse citation markers",
      "path": "src/citation_validator/parsing.py",
      "snapshot": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"\nimport re\nfrom dataclasses import dataclass\n\n# A backslash escapes its next character; other unescaped brackets are reserved.\nTOKEN = re.compile(r\"\\\\.|\\[[^\\[\\]\\n]*(?:\\]|(?=\\[|$))|\\]\")\nNUMBER = re.compile(r\"\\[([1-9][0-9]{0,8})\\]\")\nEND = re.compile(r\"[.!?](?=\\s|$)\")\nBULLET = re.compile(r\"^\\s*(?:[-*+]\\s+|[0-9]+\\.\\s+)\")\n\n\n",
      "highlight": [
        [
          5,
          9
        ]
      ],
      "goal": "Define the marker and sentence grammar",
      "mentor": [
        "Only bracketed positive integer markers are accepted. A separate token pattern also finds malformed brackets and escaped characters, while sentence boundaries and bullets use their own patterns."
      ],
      "check": "Why detect malformed brackets separately from valid ones?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Create a typed marker record",
      "phase": "Parse citation markers",
      "path": "src/citation_validator/parsing.py",
      "snapshot": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"\nimport re\nfrom dataclasses import dataclass\n\n# A backslash escapes its next character; other unescaped brackets are reserved.\nTOKEN = re.compile(r\"\\\\.|\\[[^\\[\\]\\n]*(?:\\]|(?=\\[|$))|\\]\")\nNUMBER = re.compile(r\"\\[([1-9][0-9]{0,8})\\]\")\nEND = re.compile(r\"[.!?](?=\\s|$)\")\nBULLET = re.compile(r\"^\\s*(?:[-*+]\\s+|[0-9]+\\.\\s+)\")\n\n\n@dataclass(frozen=True)\nclass Marker:\n    start: int\n    end: int\n    raw: str\n    source_id: int | None\n\n\n",
      "highlight": [
        [
          12,
          17
        ]
      ],
      "goal": "Create a typed marker record",
      "mentor": [
        "Record each citation candidate's starting position, ending position and original spelling. A valid numeric reference stores an integer; a malformed candidate stores no numeric ID."
      ],
      "check": "Why keep both raw and parsed marker values?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Find candidates while honoring escapes",
      "phase": "Parse citation markers",
      "path": "src/citation_validator/parsing.py",
      "snapshot": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"\nimport re\nfrom dataclasses import dataclass\n\n# A backslash escapes its next character; other unescaped brackets are reserved.\nTOKEN = re.compile(r\"\\\\.|\\[[^\\[\\]\\n]*(?:\\]|(?=\\[|$))|\\]\")\nNUMBER = re.compile(r\"\\[([1-9][0-9]{0,8})\\]\")\nEND = re.compile(r\"[.!?](?=\\s|$)\")\nBULLET = re.compile(r\"^\\s*(?:[-*+]\\s+|[0-9]+\\.\\s+)\")\n\n\n@dataclass(frozen=True)\nclass Marker:\n    start: int\n    end: int\n    raw: str\n    source_id: int | None\n\n\ndef markers(text: str) -> list[Marker]:\n    result = []\n    for token in TOKEN.finditer(text):\n        raw = token.group()\n        if raw.startswith(\"\\\\\"):\n            continue\n",
      "highlight": [
        [
          20,
          25
        ]
      ],
      "goal": "Find candidates while honoring escapes",
      "mentor": [
        "Scan text from left to right using the candidate expression. Ignore backslash-escaped characters so literal square brackets in report content are not mistaken for actual citations."
      ],
      "check": "What is an escaped bracket?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Accept only canonical numeric markers",
      "phase": "Parse citation markers",
      "path": "src/citation_validator/parsing.py",
      "snapshot": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"\nimport re\nfrom dataclasses import dataclass\n\n# A backslash escapes its next character; other unescaped brackets are reserved.\nTOKEN = re.compile(r\"\\\\.|\\[[^\\[\\]\\n]*(?:\\]|(?=\\[|$))|\\]\")\nNUMBER = re.compile(r\"\\[([1-9][0-9]{0,8})\\]\")\nEND = re.compile(r\"[.!?](?=\\s|$)\")\nBULLET = re.compile(r\"^\\s*(?:[-*+]\\s+|[0-9]+\\.\\s+)\")\n\n\n@dataclass(frozen=True)\nclass Marker:\n    start: int\n    end: int\n    raw: str\n    source_id: int | None\n\n\ndef markers(text: str) -> list[Marker]:\n    result = []\n    for token in TOKEN.finditer(text):\n        raw = token.group()\n        if raw.startswith(\"\\\\\"):\n            continue\n        match = NUMBER.fullmatch(raw)\n        number = int(match.group(1)) if match else None\n        result.append(Marker(token.start(), token.end(), raw, number))\n    return result\n\n\n",
      "highlight": [
        [
          26,
          29
        ]
      ],
      "goal": "Accept only canonical numeric markers",
      "mentor": [
        "For each remaining candidate, check the complete token against the numeric expression. Convert a successful match to an integer and preserve malformed tokens with None."
      ],
      "check": "Why use fullmatch instead of search?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Prepare sentence splitting",
      "phase": "Parse citation markers",
      "path": "src/citation_validator/parsing.py",
      "snapshot": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"\nimport re\nfrom dataclasses import dataclass\n\n# A backslash escapes its next character; other unescaped brackets are reserved.\nTOKEN = re.compile(r\"\\\\.|\\[[^\\[\\]\\n]*(?:\\]|(?=\\[|$))|\\]\")\nNUMBER = re.compile(r\"\\[([1-9][0-9]{0,8})\\]\")\nEND = re.compile(r\"[.!?](?=\\s|$)\")\nBULLET = re.compile(r\"^\\s*(?:[-*+]\\s+|[0-9]+\\.\\s+)\")\n\n\n@dataclass(frozen=True)\nclass Marker:\n    start: int\n    end: int\n    raw: str\n    source_id: int | None\n\n\ndef markers(text: str) -> list[Marker]:\n    result = []\n    for token in TOKEN.finditer(text):\n        raw = token.group()\n        if raw.startswith(\"\\\\\"):\n            continue\n        match = NUMBER.fullmatch(raw)\n        number = int(match.group(1)) if match else None\n        result.append(Marker(token.start(), token.end(), raw, number))\n    return result\n\n\ndef sentence_units(line: str) -> list[str]:\n    \"\"\"Split at punctuation outside markers; attach trailing citations left.\"\"\"\n    text = BULLET.sub(\"\", line).strip()\n    found = markers(text)\n    masked = list(text)\n    starts = {}\n",
      "highlight": [
        [
          32,
          37
        ]
      ],
      "goal": "Prepare sentence splitting",
      "mentor": [
        "Remove ordinary list prefixes before examining punctuation. Build a mutable character list and a lookup map so punctuation inside citation tokens cannot create false sentence breaks."
      ],
      "check": "Why mask markers before sentence splitting?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 25,
      "title": "Mask tokens and scan boundaries",
      "phase": "Parse citation markers",
      "path": "src/citation_validator/parsing.py",
      "snapshot": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"\nimport re\nfrom dataclasses import dataclass\n\n# A backslash escapes its next character; other unescaped brackets are reserved.\nTOKEN = re.compile(r\"\\\\.|\\[[^\\[\\]\\n]*(?:\\]|(?=\\[|$))|\\]\")\nNUMBER = re.compile(r\"\\[([1-9][0-9]{0,8})\\]\")\nEND = re.compile(r\"[.!?](?=\\s|$)\")\nBULLET = re.compile(r\"^\\s*(?:[-*+]\\s+|[0-9]+\\.\\s+)\")\n\n\n@dataclass(frozen=True)\nclass Marker:\n    start: int\n    end: int\n    raw: str\n    source_id: int | None\n\n\ndef markers(text: str) -> list[Marker]:\n    result = []\n    for token in TOKEN.finditer(text):\n        raw = token.group()\n        if raw.startswith(\"\\\\\"):\n            continue\n        match = NUMBER.fullmatch(raw)\n        number = int(match.group(1)) if match else None\n        result.append(Marker(token.start(), token.end(), raw, number))\n    return result\n\n\ndef sentence_units(line: str) -> list[str]:\n    \"\"\"Split at punctuation outside markers; attach trailing citations left.\"\"\"\n    text = BULLET.sub(\"\", line).strip()\n    found = markers(text)\n    masked = list(text)\n    starts = {}\n    for marker in found:\n        masked[marker.start:marker.end] = \" \" * (marker.end - marker.start)\n        starts[marker.start] = marker.end\n    result = []\n    start = 0\n    for boundary in END.finditer(\"\".join(masked)):\n        if boundary.end() <= start:\n            continue\n",
      "highlight": [
        [
          38,
          45
        ]
      ],
      "goal": "Mask tokens and scan boundaries",
      "mentor": [
        "Replace candidate characters with spaces while retaining their original positions. Then scan the masked text for punctuation boundaries and skip any already consumed by a previous sentence."
      ],
      "check": "Why preserve character offsets during masking?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Attach trailing citations to the prior sentence",
      "phase": "Parse citation markers",
      "path": "src/citation_validator/parsing.py",
      "snapshot": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"\nimport re\nfrom dataclasses import dataclass\n\n# A backslash escapes its next character; other unescaped brackets are reserved.\nTOKEN = re.compile(r\"\\\\.|\\[[^\\[\\]\\n]*(?:\\]|(?=\\[|$))|\\]\")\nNUMBER = re.compile(r\"\\[([1-9][0-9]{0,8})\\]\")\nEND = re.compile(r\"[.!?](?=\\s|$)\")\nBULLET = re.compile(r\"^\\s*(?:[-*+]\\s+|[0-9]+\\.\\s+)\")\n\n\n@dataclass(frozen=True)\nclass Marker:\n    start: int\n    end: int\n    raw: str\n    source_id: int | None\n\n\ndef markers(text: str) -> list[Marker]:\n    result = []\n    for token in TOKEN.finditer(text):\n        raw = token.group()\n        if raw.startswith(\"\\\\\"):\n            continue\n        match = NUMBER.fullmatch(raw)\n        number = int(match.group(1)) if match else None\n        result.append(Marker(token.start(), token.end(), raw, number))\n    return result\n\n\ndef sentence_units(line: str) -> list[str]:\n    \"\"\"Split at punctuation outside markers; attach trailing citations left.\"\"\"\n    text = BULLET.sub(\"\", line).strip()\n    found = markers(text)\n    masked = list(text)\n    starts = {}\n    for marker in found:\n        masked[marker.start:marker.end] = \" \" * (marker.end - marker.start)\n        starts[marker.start] = marker.end\n    result = []\n    start = 0\n    for boundary in END.finditer(\"\".join(masked)):\n        if boundary.end() <= start:\n            continue\n        stop = boundary.end()\n        while stop < len(text):\n            if text[stop].isspace():\n                stop += 1\n            elif stop in starts:\n                stop = starts[stop]\n            else:\n                break\n",
      "highlight": [
        [
          46,
          53
        ]
      ],
      "goal": "Attach trailing citations to the prior sentence",
      "mentor": [
        "After terminal punctuation, advance over spaces and consecutive citation markers. Stop when the next ordinary character begins so a writer citation after punctuation stays with its claim."
      ],
      "check": "Where does a reference after a period belong?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Preserve each original sentence unit",
      "phase": "Parse citation markers",
      "path": "src/citation_validator/parsing.py",
      "snapshot": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"\nimport re\nfrom dataclasses import dataclass\n\n# A backslash escapes its next character; other unescaped brackets are reserved.\nTOKEN = re.compile(r\"\\\\.|\\[[^\\[\\]\\n]*(?:\\]|(?=\\[|$))|\\]\")\nNUMBER = re.compile(r\"\\[([1-9][0-9]{0,8})\\]\")\nEND = re.compile(r\"[.!?](?=\\s|$)\")\nBULLET = re.compile(r\"^\\s*(?:[-*+]\\s+|[0-9]+\\.\\s+)\")\n\n\n@dataclass(frozen=True)\nclass Marker:\n    start: int\n    end: int\n    raw: str\n    source_id: int | None\n\n\ndef markers(text: str) -> list[Marker]:\n    result = []\n    for token in TOKEN.finditer(text):\n        raw = token.group()\n        if raw.startswith(\"\\\\\"):\n            continue\n        match = NUMBER.fullmatch(raw)\n        number = int(match.group(1)) if match else None\n        result.append(Marker(token.start(), token.end(), raw, number))\n    return result\n\n\ndef sentence_units(line: str) -> list[str]:\n    \"\"\"Split at punctuation outside markers; attach trailing citations left.\"\"\"\n    text = BULLET.sub(\"\", line).strip()\n    found = markers(text)\n    masked = list(text)\n    starts = {}\n    for marker in found:\n        masked[marker.start:marker.end] = \" \" * (marker.end - marker.start)\n        starts[marker.start] = marker.end\n    result = []\n    start = 0\n    for boundary in END.finditer(\"\".join(masked)):\n        if boundary.end() <= start:\n            continue\n        stop = boundary.end()\n        while stop < len(text):\n            if text[stop].isspace():\n                stop += 1\n            elif stop in starts:\n                stop = starts[stop]\n            else:\n                break\n        result.append(text[start:stop].strip())\n        start = stop\n    if text[start:].strip():\n        result.append(text[start:].strip())\n    return result\n\n\n",
      "highlight": [
        [
          54,
          58
        ]
      ],
      "goal": "Preserve each original sentence unit",
      "mentor": [
        "Append the original unmasked slice, then move to the next segment. Any final fragment without terminal punctuation is still returned because a draft may omit a period."
      ],
      "check": "Why preserve a final fragment without punctuation?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Remove references from claim text",
      "phase": "Parse citation markers",
      "path": "src/citation_validator/parsing.py",
      "snapshot": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"\nimport re\nfrom dataclasses import dataclass\n\n# A backslash escapes its next character; other unescaped brackets are reserved.\nTOKEN = re.compile(r\"\\\\.|\\[[^\\[\\]\\n]*(?:\\]|(?=\\[|$))|\\]\")\nNUMBER = re.compile(r\"\\[([1-9][0-9]{0,8})\\]\")\nEND = re.compile(r\"[.!?](?=\\s|$)\")\nBULLET = re.compile(r\"^\\s*(?:[-*+]\\s+|[0-9]+\\.\\s+)\")\n\n\n@dataclass(frozen=True)\nclass Marker:\n    start: int\n    end: int\n    raw: str\n    source_id: int | None\n\n\ndef markers(text: str) -> list[Marker]:\n    result = []\n    for token in TOKEN.finditer(text):\n        raw = token.group()\n        if raw.startswith(\"\\\\\"):\n            continue\n        match = NUMBER.fullmatch(raw)\n        number = int(match.group(1)) if match else None\n        result.append(Marker(token.start(), token.end(), raw, number))\n    return result\n\n\ndef sentence_units(line: str) -> list[str]:\n    \"\"\"Split at punctuation outside markers; attach trailing citations left.\"\"\"\n    text = BULLET.sub(\"\", line).strip()\n    found = markers(text)\n    masked = list(text)\n    starts = {}\n    for marker in found:\n        masked[marker.start:marker.end] = \" \" * (marker.end - marker.start)\n        starts[marker.start] = marker.end\n    result = []\n    start = 0\n    for boundary in END.finditer(\"\".join(masked)):\n        if boundary.end() <= start:\n            continue\n        stop = boundary.end()\n        while stop < len(text):\n            if text[stop].isspace():\n                stop += 1\n            elif stop in starts:\n                stop = starts[stop]\n            else:\n                break\n        result.append(text[start:stop].strip())\n        start = stop\n    if text[start:].strip():\n        result.append(text[start:].strip())\n    return result\n\n\ndef claim_text(unit: str, references: list[Marker]) -> str:\n    \"\"\"Remove markers, not punctuation or escaped brackets.\"\"\"\n    parts = []\n    start = 0\n    for marker in references:\n        parts.append(unit[start:marker.start])\n        start = marker.end\n    parts.append(unit[start:])\n",
      "highlight": [
        [
          61,
          68
        ]
      ],
      "goal": "Remove references from claim text",
      "mentor": [
        "For semantic checking later, retain the original words around each marker. Collect text slices between reference spans instead of deleting unrelated punctuation or literal escaped brackets."
      ],
      "check": "Why extract claim text separately from references?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Normalize whitespace and punctuation",
      "phase": "Parse citation markers",
      "path": "src/citation_validator/parsing.py",
      "snapshot": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"\nimport re\nfrom dataclasses import dataclass\n\n# A backslash escapes its next character; other unescaped brackets are reserved.\nTOKEN = re.compile(r\"\\\\.|\\[[^\\[\\]\\n]*(?:\\]|(?=\\[|$))|\\]\")\nNUMBER = re.compile(r\"\\[([1-9][0-9]{0,8})\\]\")\nEND = re.compile(r\"[.!?](?=\\s|$)\")\nBULLET = re.compile(r\"^\\s*(?:[-*+]\\s+|[0-9]+\\.\\s+)\")\n\n\n@dataclass(frozen=True)\nclass Marker:\n    start: int\n    end: int\n    raw: str\n    source_id: int | None\n\n\ndef markers(text: str) -> list[Marker]:\n    result = []\n    for token in TOKEN.finditer(text):\n        raw = token.group()\n        if raw.startswith(\"\\\\\"):\n            continue\n        match = NUMBER.fullmatch(raw)\n        number = int(match.group(1)) if match else None\n        result.append(Marker(token.start(), token.end(), raw, number))\n    return result\n\n\ndef sentence_units(line: str) -> list[str]:\n    \"\"\"Split at punctuation outside markers; attach trailing citations left.\"\"\"\n    text = BULLET.sub(\"\", line).strip()\n    found = markers(text)\n    masked = list(text)\n    starts = {}\n    for marker in found:\n        masked[marker.start:marker.end] = \" \" * (marker.end - marker.start)\n        starts[marker.start] = marker.end\n    result = []\n    start = 0\n    for boundary in END.finditer(\"\".join(masked)):\n        if boundary.end() <= start:\n            continue\n        stop = boundary.end()\n        while stop < len(text):\n            if text[stop].isspace():\n                stop += 1\n            elif stop in starts:\n                stop = starts[stop]\n            else:\n                break\n        result.append(text[start:stop].strip())\n        start = stop\n    if text[start:].strip():\n        result.append(text[start:].strip())\n    return result\n\n\ndef claim_text(unit: str, references: list[Marker]) -> str:\n    \"\"\"Remove markers, not punctuation or escaped brackets.\"\"\"\n    parts = []\n    start = 0\n    for marker in references:\n        parts.append(unit[start:marker.start])\n        start = marker.end\n    parts.append(unit[start:])\n    clean = \" \".join(\"\".join(parts).split())\n    return re.sub(r\"\\s+([.!?,;:])\", r\"\\1\", clean)\n",
      "highlight": [
        [
          69,
          70
        ]
      ],
      "goal": "Normalize whitespace and punctuation",
      "mentor": [
        "After removing numeric markers, normalize whitespace and remove spaces immediately before punctuation. This produces readable claim text while preserving the original statement's words and literal escapes."
      ],
      "check": "Why remove spaces before punctuation after extracting a marker?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Create src/citation_validator/validator.py",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/citation_validator/validator.py",
      "mentor": [
        "Create the empty file for this part of the citation validator before adding content, so the explorer tracks its real creation step."
      ],
      "check": "Which command creates src/citation_validator/validator.py before editing?",
      "links": [],
      "command": "touch src/citation_validator/validator.py",
      "output": "Expected: empty src/citation_validator/validator.py created.",
      "focus": null,
      "eventId": "file:src/citation_validator/validator.py"
    },
    {
      "id": 31,
      "title": "Import the actual prior interfaces",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import the actual prior interfaces",
      "mentor": [
        "Connect the new parser to previously tested registry contracts and the shared ratio helper. The validator relies on those actual libraries rather than reinventing their behavior."
      ],
      "check": "Which earlier module supplies ratio?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Recognize canonical writer sections",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n",
      "highlight": [
        [
          10,
          12
        ]
      ],
      "goal": "Recognize canonical writer sections",
      "mentor": [
        "A report from D01-M12 has specific section headings and a source-list format. Declare those fixed markers and the exact message used when evidence was insufficient."
      ],
      "check": "Why recognize the writer's source section separately?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Model a validation issue",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n",
      "highlight": [
        [
          15,
          20
        ]
      ],
      "goal": "Model a validation issue",
      "mentor": [
        "A structured error must state what failed and where it failed. Capture the physical line, sentence index and offending marker rather than returning only an unexplained Boolean."
      ],
      "check": "Why return a line and sentence number?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Model a factual candidate",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n",
      "highlight": [
        [
          23,
          28
        ]
      ],
      "goal": "Model a factual candidate",
      "mentor": [
        "Retain the extracted claim text with its original location and known numeric source IDs. Those IDs can later be resolved into source snippets for semantic checking."
      ],
      "check": "What does source_ids contain?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Expose report counts",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n",
      "highlight": [
        [
          31,
          38
        ]
      ],
      "goal": "Expose report counts",
      "mentor": [
        "A useful evaluation report keeps raw counts alongside rates. Count factual candidates, cited candidates, registered-cited candidates and every reference occurrence before computing any metric."
      ],
      "check": "Why return reference counts as well as rates?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 36,
      "title": "Expose rates and pass status",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\n",
      "highlight": [
        [
          39,
          47
        ]
      ],
      "goal": "Expose rates and pass status",
      "mentor": [
        "Store the unknown and malformed counts separately, then allow undefined metrics when their denominators are empty. The validity property simply indicates whether structural issues remain."
      ],
      "check": "Can citation coverage be undefined?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Adapt the actual search registry",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\n",
      "highlight": [
        [
          50,
          53
        ]
      ],
      "goal": "Adapt the actual search registry",
      "mentor": [
        "M06 assigns numbers in ingestion order, but M12 numbers a finalized URL registry deterministically. Convert the snapshot by URL using M12's actual numbered-registry function before drafting."
      ],
      "check": "Why not use M06 numeric IDs directly for writer references?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Locate unique expected headings",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n",
      "highlight": [
        [
          56,
          62
        ]
      ],
      "goal": "Locate unique expected headings",
      "mentor": [
        "The canonical writer report must include three known section headings exactly once. Search the physical lines and reject missing or repeated headings instead of guessing scope."
      ],
      "check": "Why reject repeated Findings headings?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Require the expected section order",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\n",
      "highlight": [
        [
          63,
          65
        ]
      ],
      "goal": "Require the expected section order",
      "mentor": [
        "After locating each heading, compare their order with ascending line positions. This ensures findings come before unknowns and the source list follows both of them."
      ],
      "check": "Why check the section order?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Validate the input and registry",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n",
      "highlight": [
        [
          68,
          75
        ]
      ],
      "goal": "Validate the input and registry",
      "mentor": [
        "Before scanning a draft, cap the text length and reject unsupported modes. Then call the existing M12 evidence index to validate the actual source registry contract."
      ],
      "check": "Why call the prior evidence-index validator?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Prepare auditable result counters",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n",
      "highlight": [
        [
          76,
          83
        ]
      ],
      "goal": "Prepare auditable result counters",
      "mentor": [
        "Initialize claim and issue collections alongside independent reference, coverage and source-list counts. Keeping these distinct prevents a source-list entry from artificially increasing the measured citation coverage."
      ],
      "check": "Why separate used and listed source ID sets?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Preserve explicit insufficiency",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n",
      "highlight": [
        [
          84,
          91
        ]
      ],
      "goal": "Preserve explicit insufficiency",
      "mentor": [
        "Locate actual writer sections and identify the exact insufficient status. A genuine insufficient report must preserve its no-findings message rather than disguising empty or malformed findings as success."
      ],
      "check": "When can an empty writer report be structurally valid?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Walk each physical report line",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n\n    for index, original in enumerate(lines):\n        line = original.strip()\n        number = index + 1\n        if not line:\n            continue\n        if mode == \"writer\" and index > sources:\n",
      "highlight": [
        [
          93,
          98
        ]
      ],
      "goal": "Walk each physical report line",
      "mentor": [
        "Iterate source text with one-based line numbers for diagnostics. Skip blank lines, then route canonical source-list entries into a separate branch so they are checked without counting as claims."
      ],
      "check": "Why skip blank lines?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Parse source entries separately",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n\n    for index, original in enumerate(lines):\n        line = original.strip()\n        number = index + 1\n        if not line:\n            continue\n        if mode == \"writer\" and index > sources:\n            if line == \"No sources cited.\":\n                empty_source_lines += 1\n                continue\n            match = SOURCE_LINE.fullmatch(line)\n            if not match:\n                issues.append(Issue(\"malformed_source_entry\", number, 0, line))\n                continue\n",
      "highlight": [
        [
          99,
          105
        ]
      ],
      "goal": "Parse source entries separately",
      "mentor": [
        "A source section either contains its explicit empty message or real numbered entries. Validate the whole source entry against the canonical pattern and flag malformed metadata lines."
      ],
      "check": "What is the only accepted empty source-list message?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Detect duplicate source entries",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n\n    for index, original in enumerate(lines):\n        line = original.strip()\n        number = index + 1\n        if not line:\n            continue\n        if mode == \"writer\" and index > sources:\n            if line == \"No sources cited.\":\n                empty_source_lines += 1\n                continue\n            match = SOURCE_LINE.fullmatch(line)\n            if not match:\n                issues.append(Issue(\"malformed_source_entry\", number, 0, line))\n                continue\n            source_id = int(NUMBER.fullmatch(match.group(1)).group(1))\n            source = registry.get(source_id)\n            if source_id in listed:\n                issues.append(Issue(\"duplicate_source_entry\", number, 0, match.group(1)))\n            listed.add(source_id)\n",
      "highlight": [
        [
          106,
          110
        ]
      ],
      "goal": "Detect duplicate source entries",
      "mentor": [
        "Extract the numeric source ID from the matched entry, look up the real registry record and check whether that ID has already appeared within the source list."
      ],
      "check": "Why flag a duplicate source entry?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 46,
      "title": "Compare the source metadata",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n\n    for index, original in enumerate(lines):\n        line = original.strip()\n        number = index + 1\n        if not line:\n            continue\n        if mode == \"writer\" and index > sources:\n            if line == \"No sources cited.\":\n                empty_source_lines += 1\n                continue\n            match = SOURCE_LINE.fullmatch(line)\n            if not match:\n                issues.append(Issue(\"malformed_source_entry\", number, 0, line))\n                continue\n            source_id = int(NUMBER.fullmatch(match.group(1)).group(1))\n            source = registry.get(source_id)\n            if source_id in listed:\n                issues.append(Issue(\"duplicate_source_entry\", number, 0, match.group(1)))\n            listed.add(source_id)\n            if source is None:\n                issues.append(Issue(\"unknown_source_entry\", number, 0, match.group(1)))\n            elif (escape(source.title), source.url) != match.group(2, 3):\n                issues.append(Issue(\"source_metadata_mismatch\", number, 0, match.group(1)))\n            continue\n\n",
      "highlight": [
        [
          111,
          115
        ]
      ],
      "goal": "Compare the source metadata",
      "mentor": [
        "A referenced number alone cannot establish a valid source-list entry. Compare the title and URL against the actual registered source using the writer's existing escaping contract."
      ],
      "check": "What if a known ID has a different URL?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Select factual candidates and citation tokens",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n\n    for index, original in enumerate(lines):\n        line = original.strip()\n        number = index + 1\n        if not line:\n            continue\n        if mode == \"writer\" and index > sources:\n            if line == \"No sources cited.\":\n                empty_source_lines += 1\n                continue\n            match = SOURCE_LINE.fullmatch(line)\n            if not match:\n                issues.append(Issue(\"malformed_source_entry\", number, 0, line))\n                continue\n            source_id = int(NUMBER.fullmatch(match.group(1)).group(1))\n            source = registry.get(source_id)\n            if source_id in listed:\n                issues.append(Issue(\"duplicate_source_entry\", number, 0, match.group(1)))\n            listed.add(source_id)\n            if source is None:\n                issues.append(Issue(\"unknown_source_entry\", number, 0, match.group(1)))\n            elif (escape(source.title), source.url) != match.group(2, 3):\n                issues.append(Issue(\"source_metadata_mismatch\", number, 0, match.group(1)))\n            continue\n\n        factual_scope = findings < index < unknowns and not line.startswith(\"#\")\n        if mode == \"writer\" and insufficient and line == EMPTY_FINDINGS:\n            factual_scope = False\n        for sentence, unit in enumerate(sentence_units(line), 1):\n            found = markers(unit)\n            guesses = []\n            valid_ids = []\n",
      "highlight": [
        [
          117,
          123
        ]
      ],
      "goal": "Select factual candidates and citation tokens",
      "mentor": [
        "Coverage uses all prose lines in plain mode or only Findings in writer mode, excluding headings and the exact insufficient message. Inline markers are still scanned for errors."
      ],
      "check": "Why exclude the writer's Unknowns section from coverage?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Count malformed and valid numeric markers",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n\n    for index, original in enumerate(lines):\n        line = original.strip()\n        number = index + 1\n        if not line:\n            continue\n        if mode == \"writer\" and index > sources:\n            if line == \"No sources cited.\":\n                empty_source_lines += 1\n                continue\n            match = SOURCE_LINE.fullmatch(line)\n            if not match:\n                issues.append(Issue(\"malformed_source_entry\", number, 0, line))\n                continue\n            source_id = int(NUMBER.fullmatch(match.group(1)).group(1))\n            source = registry.get(source_id)\n            if source_id in listed:\n                issues.append(Issue(\"duplicate_source_entry\", number, 0, match.group(1)))\n            listed.add(source_id)\n            if source is None:\n                issues.append(Issue(\"unknown_source_entry\", number, 0, match.group(1)))\n            elif (escape(source.title), source.url) != match.group(2, 3):\n                issues.append(Issue(\"source_metadata_mismatch\", number, 0, match.group(1)))\n            continue\n\n        factual_scope = findings < index < unknowns and not line.startswith(\"#\")\n        if mode == \"writer\" and insufficient and line == EMPTY_FINDINGS:\n            factual_scope = False\n        for sentence, unit in enumerate(sentence_units(line), 1):\n            found = markers(unit)\n            guesses = []\n            valid_ids = []\n            for marker in found:\n                refs += 1\n                source_id = marker.source_id\n                if source_id is None:\n                    malformed += 1\n                    issues.append(Issue(\"malformed_marker\", number, sentence, marker.raw))\n                else:\n                    guesses.append(source_id)\n",
      "highlight": [
        [
          124,
          131
        ]
      ],
      "goal": "Count malformed and valid numeric markers",
      "mentor": [
        "Examine each candidate exactly once and count it in the inline denominator. Separate malformed syntax from well-formed numeric guesses before checking those guesses against the source registry."
      ],
      "check": "Does a malformed marker enter the reference denominator?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 49,
      "title": "Check each guessed ID against the registry",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n\n    for index, original in enumerate(lines):\n        line = original.strip()\n        number = index + 1\n        if not line:\n            continue\n        if mode == \"writer\" and index > sources:\n            if line == \"No sources cited.\":\n                empty_source_lines += 1\n                continue\n            match = SOURCE_LINE.fullmatch(line)\n            if not match:\n                issues.append(Issue(\"malformed_source_entry\", number, 0, line))\n                continue\n            source_id = int(NUMBER.fullmatch(match.group(1)).group(1))\n            source = registry.get(source_id)\n            if source_id in listed:\n                issues.append(Issue(\"duplicate_source_entry\", number, 0, match.group(1)))\n            listed.add(source_id)\n            if source is None:\n                issues.append(Issue(\"unknown_source_entry\", number, 0, match.group(1)))\n            elif (escape(source.title), source.url) != match.group(2, 3):\n                issues.append(Issue(\"source_metadata_mismatch\", number, 0, match.group(1)))\n            continue\n\n        factual_scope = findings < index < unknowns and not line.startswith(\"#\")\n        if mode == \"writer\" and insufficient and line == EMPTY_FINDINGS:\n            factual_scope = False\n        for sentence, unit in enumerate(sentence_units(line), 1):\n            found = markers(unit)\n            guesses = []\n            valid_ids = []\n            for marker in found:\n                refs += 1\n                source_id = marker.source_id\n                if source_id is None:\n                    malformed += 1\n                    issues.append(Issue(\"malformed_marker\", number, sentence, marker.raw))\n                else:\n                    guesses.append(source_id)\n                    if source_id not in registry:\n                        unknown += 1\n                        issues.append(Issue(\"unknown_id\", number, sentence, marker.raw))\n                    else:\n                        valid_ids.append(source_id)\n                        used.add(source_id)\n",
      "highlight": [
        [
          132,
          137
        ]
      ],
      "goal": "Check each guessed ID against the registry",
      "mentor": [
        "A well-formed number may still be unregistered. Count unknown references separately and retain only registered IDs for the later semantic validation step and source-list comparison."
      ],
      "check": "Does an unknown ID count as registered coverage?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 50,
      "title": "Extract claim and reject orphan markers",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n\n    for index, original in enumerate(lines):\n        line = original.strip()\n        number = index + 1\n        if not line:\n            continue\n        if mode == \"writer\" and index > sources:\n            if line == \"No sources cited.\":\n                empty_source_lines += 1\n                continue\n            match = SOURCE_LINE.fullmatch(line)\n            if not match:\n                issues.append(Issue(\"malformed_source_entry\", number, 0, line))\n                continue\n            source_id = int(NUMBER.fullmatch(match.group(1)).group(1))\n            source = registry.get(source_id)\n            if source_id in listed:\n                issues.append(Issue(\"duplicate_source_entry\", number, 0, match.group(1)))\n            listed.add(source_id)\n            if source is None:\n                issues.append(Issue(\"unknown_source_entry\", number, 0, match.group(1)))\n            elif (escape(source.title), source.url) != match.group(2, 3):\n                issues.append(Issue(\"source_metadata_mismatch\", number, 0, match.group(1)))\n            continue\n\n        factual_scope = findings < index < unknowns and not line.startswith(\"#\")\n        if mode == \"writer\" and insufficient and line == EMPTY_FINDINGS:\n            factual_scope = False\n        for sentence, unit in enumerate(sentence_units(line), 1):\n            found = markers(unit)\n            guesses = []\n            valid_ids = []\n            for marker in found:\n                refs += 1\n                source_id = marker.source_id\n                if source_id is None:\n                    malformed += 1\n                    issues.append(Issue(\"malformed_marker\", number, sentence, marker.raw))\n                else:\n                    guesses.append(source_id)\n                    if source_id not in registry:\n                        unknown += 1\n                        issues.append(Issue(\"unknown_id\", number, sentence, marker.raw))\n                    else:\n                        valid_ids.append(source_id)\n                        used.add(source_id)\n            text = claim_text(unit, found)\n            if found and not any(char.isalnum() for char in text):\n                issues.append(Issue(\"orphan_marker\", number, sentence, unit))\n            if not factual_scope or not any(char.isalnum() for char in text):\n                continue\n            claims.append(Claim(number, sentence, text, tuple(dict.fromkeys(valid_ids))))\n",
      "highlight": [
        [
          138,
          143
        ]
      ],
      "goal": "Extract claim and reject orphan markers",
      "mentor": [
        "Remove citations from the unit and check for real text. A reference without an alphanumeric claim is orphaned, while nonfactual-scope text does not count toward coverage."
      ],
      "check": "What is an orphan marker?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 51,
      "title": "Measure both forms of coverage",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n\n    for index, original in enumerate(lines):\n        line = original.strip()\n        number = index + 1\n        if not line:\n            continue\n        if mode == \"writer\" and index > sources:\n            if line == \"No sources cited.\":\n                empty_source_lines += 1\n                continue\n            match = SOURCE_LINE.fullmatch(line)\n            if not match:\n                issues.append(Issue(\"malformed_source_entry\", number, 0, line))\n                continue\n            source_id = int(NUMBER.fullmatch(match.group(1)).group(1))\n            source = registry.get(source_id)\n            if source_id in listed:\n                issues.append(Issue(\"duplicate_source_entry\", number, 0, match.group(1)))\n            listed.add(source_id)\n            if source is None:\n                issues.append(Issue(\"unknown_source_entry\", number, 0, match.group(1)))\n            elif (escape(source.title), source.url) != match.group(2, 3):\n                issues.append(Issue(\"source_metadata_mismatch\", number, 0, match.group(1)))\n            continue\n\n        factual_scope = findings < index < unknowns and not line.startswith(\"#\")\n        if mode == \"writer\" and insufficient and line == EMPTY_FINDINGS:\n            factual_scope = False\n        for sentence, unit in enumerate(sentence_units(line), 1):\n            found = markers(unit)\n            guesses = []\n            valid_ids = []\n            for marker in found:\n                refs += 1\n                source_id = marker.source_id\n                if source_id is None:\n                    malformed += 1\n                    issues.append(Issue(\"malformed_marker\", number, sentence, marker.raw))\n                else:\n                    guesses.append(source_id)\n                    if source_id not in registry:\n                        unknown += 1\n                        issues.append(Issue(\"unknown_id\", number, sentence, marker.raw))\n                    else:\n                        valid_ids.append(source_id)\n                        used.add(source_id)\n            text = claim_text(unit, found)\n            if found and not any(char.isalnum() for char in text):\n                issues.append(Issue(\"orphan_marker\", number, sentence, unit))\n            if not factual_scope or not any(char.isalnum() for char in text):\n                continue\n            claims.append(Claim(number, sentence, text, tuple(dict.fromkeys(valid_ids))))\n            cited += bool(guesses)\n            registered += bool(valid_ids)\n            if not guesses:\n                issues.append(Issue(\"uncited_assertion\", number, sentence))\n\n",
      "highlight": [
        [
          144,
          147
        ]
      ],
      "goal": "Measure both forms of coverage",
      "mentor": [
        "Count each factual sentence once when it has a numeric citation and once when it has a registered citation. Flag missing numeric references without double-counting repeats."
      ],
      "check": "Why report both coverage rates?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 52,
      "title": "Check the complete source list",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n\n    for index, original in enumerate(lines):\n        line = original.strip()\n        number = index + 1\n        if not line:\n            continue\n        if mode == \"writer\" and index > sources:\n            if line == \"No sources cited.\":\n                empty_source_lines += 1\n                continue\n            match = SOURCE_LINE.fullmatch(line)\n            if not match:\n                issues.append(Issue(\"malformed_source_entry\", number, 0, line))\n                continue\n            source_id = int(NUMBER.fullmatch(match.group(1)).group(1))\n            source = registry.get(source_id)\n            if source_id in listed:\n                issues.append(Issue(\"duplicate_source_entry\", number, 0, match.group(1)))\n            listed.add(source_id)\n            if source is None:\n                issues.append(Issue(\"unknown_source_entry\", number, 0, match.group(1)))\n            elif (escape(source.title), source.url) != match.group(2, 3):\n                issues.append(Issue(\"source_metadata_mismatch\", number, 0, match.group(1)))\n            continue\n\n        factual_scope = findings < index < unknowns and not line.startswith(\"#\")\n        if mode == \"writer\" and insufficient and line == EMPTY_FINDINGS:\n            factual_scope = False\n        for sentence, unit in enumerate(sentence_units(line), 1):\n            found = markers(unit)\n            guesses = []\n            valid_ids = []\n            for marker in found:\n                refs += 1\n                source_id = marker.source_id\n                if source_id is None:\n                    malformed += 1\n                    issues.append(Issue(\"malformed_marker\", number, sentence, marker.raw))\n                else:\n                    guesses.append(source_id)\n                    if source_id not in registry:\n                        unknown += 1\n                        issues.append(Issue(\"unknown_id\", number, sentence, marker.raw))\n                    else:\n                        valid_ids.append(source_id)\n                        used.add(source_id)\n            text = claim_text(unit, found)\n            if found and not any(char.isalnum() for char in text):\n                issues.append(Issue(\"orphan_marker\", number, sentence, unit))\n            if not factual_scope or not any(char.isalnum() for char in text):\n                continue\n            claims.append(Claim(number, sentence, text, tuple(dict.fromkeys(valid_ids))))\n            cited += bool(guesses)\n            registered += bool(valid_ids)\n            if not guesses:\n                issues.append(Issue(\"uncited_assertion\", number, sentence))\n\n    if mode == \"writer\" and used != listed:\n        issues.append(Issue(\"source_list_mismatch\", sources + 1, 0))\n    if mode == \"writer\" and (empty_source_lines != int(not listed)):\n        issues.append(Issue(\"invalid_empty_source_list\", sources + 1, 0))\n    if not claims and not (mode == \"writer\" and insufficient):\n        issues.append(Issue(\"empty_claims\", 0, 0))\n",
      "highlight": [
        [
          149,
          154
        ]
      ],
      "goal": "Check the complete source list",
      "mentor": [
        "Compare the used and listed ID sets, validate the explicit empty-source convention, and reject drafts without factual candidates unless the writer declares genuine insufficiency."
      ],
      "check": "Why compare source ID sets at the end?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "Return metrics with real denominators",
      "phase": "Validate citations",
      "path": "src/citation_validator/validator.py",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n\n    for index, original in enumerate(lines):\n        line = original.strip()\n        number = index + 1\n        if not line:\n            continue\n        if mode == \"writer\" and index > sources:\n            if line == \"No sources cited.\":\n                empty_source_lines += 1\n                continue\n            match = SOURCE_LINE.fullmatch(line)\n            if not match:\n                issues.append(Issue(\"malformed_source_entry\", number, 0, line))\n                continue\n            source_id = int(NUMBER.fullmatch(match.group(1)).group(1))\n            source = registry.get(source_id)\n            if source_id in listed:\n                issues.append(Issue(\"duplicate_source_entry\", number, 0, match.group(1)))\n            listed.add(source_id)\n            if source is None:\n                issues.append(Issue(\"unknown_source_entry\", number, 0, match.group(1)))\n            elif (escape(source.title), source.url) != match.group(2, 3):\n                issues.append(Issue(\"source_metadata_mismatch\", number, 0, match.group(1)))\n            continue\n\n        factual_scope = findings < index < unknowns and not line.startswith(\"#\")\n        if mode == \"writer\" and insufficient and line == EMPTY_FINDINGS:\n            factual_scope = False\n        for sentence, unit in enumerate(sentence_units(line), 1):\n            found = markers(unit)\n            guesses = []\n            valid_ids = []\n            for marker in found:\n                refs += 1\n                source_id = marker.source_id\n                if source_id is None:\n                    malformed += 1\n                    issues.append(Issue(\"malformed_marker\", number, sentence, marker.raw))\n                else:\n                    guesses.append(source_id)\n                    if source_id not in registry:\n                        unknown += 1\n                        issues.append(Issue(\"unknown_id\", number, sentence, marker.raw))\n                    else:\n                        valid_ids.append(source_id)\n                        used.add(source_id)\n            text = claim_text(unit, found)\n            if found and not any(char.isalnum() for char in text):\n                issues.append(Issue(\"orphan_marker\", number, sentence, unit))\n            if not factual_scope or not any(char.isalnum() for char in text):\n                continue\n            claims.append(Claim(number, sentence, text, tuple(dict.fromkeys(valid_ids))))\n            cited += bool(guesses)\n            registered += bool(valid_ids)\n            if not guesses:\n                issues.append(Issue(\"uncited_assertion\", number, sentence))\n\n    if mode == \"writer\" and used != listed:\n        issues.append(Issue(\"source_list_mismatch\", sources + 1, 0))\n    if mode == \"writer\" and (empty_source_lines != int(not listed)):\n        issues.append(Issue(\"invalid_empty_source_list\", sources + 1, 0))\n    if not claims and not (mode == \"writer\" and insufficient):\n        issues.append(Issue(\"empty_claims\", 0, 0))\n    return Validation(tuple(claims), tuple(issues), len(claims), cited, registered,\n                      refs, unknown, malformed, ratio(cited, len(claims)),\n                      ratio(registered, len(claims)), ratio(unknown + malformed, refs))\n",
      "highlight": [
        [
          155,
          157
        ]
      ],
      "goal": "Return metrics with real denominators",
      "mentor": [
        "Return an immutable validation report with all claim and issue records. Calculate coverage and broken-reference rate using the actual earlier ratio function so zero denominators stay undefined."
      ],
      "check": "What is the broken-reference rate in this validator?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 54,
      "title": "Create src/citation_validator/cli.py",
      "phase": "Integrate real reports",
      "path": "src/citation_validator/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/citation_validator/cli.py",
      "mentor": [
        "Create the empty file for this part of the citation validator before adding content, so the explorer tracks its real creation step."
      ],
      "check": "Which command creates src/citation_validator/cli.py before editing?",
      "links": [],
      "command": "touch src/citation_validator/cli.py",
      "output": "Expected: empty src/citation_validator/cli.py created.",
      "focus": null,
      "eventId": "file:src/citation_validator/cli.py"
    },
    {
      "id": 55,
      "title": "Import the actual offline writer",
      "phase": "Integrate real reports",
      "path": "src/citation_validator/cli.py",
      "snapshot": "\"\"\"Demonstrate real upstream packages using offline fixtures.\"\"\"\nimport argparse\nimport asyncio\nimport json\nfrom dataclasses import asdict\nfrom cited_report.contracts import numbered_registry\nfrom cited_report.fixture import FixtureWriter, research_fixture\nfrom cited_report.writer import report_from_state\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import the actual offline writer",
      "mentor": [
        "Set up a command-line demonstration using actual earlier fixture components. The fixture runs existing LangGraph and writer code without calling a live model or search service."
      ],
      "check": "Why use an actual prior writer fixture?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Connect the real registry and validator",
      "phase": "Integrate real reports",
      "path": "src/citation_validator/cli.py",
      "snapshot": "\"\"\"Demonstrate real upstream packages using offline fixtures.\"\"\"\nimport argparse\nimport asyncio\nimport json\nfrom dataclasses import asdict\nfrom cited_report.contracts import numbered_registry\nfrom cited_report.fixture import FixtureWriter, research_fixture\nfrom cited_report.writer import report_from_state\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom .validator import registry_from_store, validate\n\n\n",
      "highlight": [
        [
          9,
          11
        ]
      ],
      "goal": "Connect the real registry and validator",
      "mentor": [
        "Bring in the previously implemented EvidenceStore and its typed search hit. Import our new adapter so fixture data becomes real registered sources before validation starts."
      ],
      "check": "What creates stable source records in this example?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Create the requested broken draft",
      "phase": "Integrate real reports",
      "path": "src/citation_validator/cli.py",
      "snapshot": "\"\"\"Demonstrate real upstream packages using offline fixtures.\"\"\"\nimport argparse\nimport asyncio\nimport json\nfrom dataclasses import asdict\nfrom cited_report.contracts import numbered_registry\nfrom cited_report.fixture import FixtureWriter, research_fixture\nfrom cited_report.writer import report_from_state\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom .validator import registry_from_store, validate\n\n\ndef demo():\n    store = EvidenceStore()\n    store.ingest([SearchHit(\"Local fixture\", \"https://fixture.example/one\",\n                            \"This synthetic snippet contains one example claim.\")])\n    return \"Claim [1]. Unsupported sentence. Another [99].\", registry_from_store(store)\n\n\n",
      "highlight": [
        [
          14,
          18
        ]
      ],
      "goal": "Create the requested broken draft",
      "mentor": [
        "Insert a single synthetic search hit through the real source registry, then return the three candidate statements from the brief, including missing and unregistered reference cases."
      ],
      "check": "Which example ID is deliberately unregistered?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 58,
      "title": "Run the real writer and inject a failure",
      "phase": "Integrate real reports",
      "path": "src/citation_validator/cli.py",
      "snapshot": "\"\"\"Demonstrate real upstream packages using offline fixtures.\"\"\"\nimport argparse\nimport asyncio\nimport json\nfrom dataclasses import asdict\nfrom cited_report.contracts import numbered_registry\nfrom cited_report.fixture import FixtureWriter, research_fixture\nfrom cited_report.writer import report_from_state\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom .validator import registry_from_store, validate\n\n\ndef demo():\n    store = EvidenceStore()\n    store.ingest([SearchHit(\"Local fixture\", \"https://fixture.example/one\",\n                            \"This synthetic snippet contains one example claim.\")])\n    return \"Claim [1]. Unsupported sentence. Another [99].\", registry_from_store(store)\n\n\nasync def upstream(case: str):\n    state = await research_fixture(\"empty\" if case == \"empty\" else \"early\")\n    result = report_from_state(FixtureWriter(), state)\n    markdown = result[\"markdown\"]\n    if case == \"tampered\":\n        markdown = markdown.replace(\"[1]\", \"[99]\", 1)\n    return markdown, numbered_registry(state[\"sources\"])\n\n",
      "highlight": [
        [
          21,
          27
        ]
      ],
      "goal": "Run the real writer and inject a failure",
      "mentor": [
        "Generate Markdown using the actual earlier research fixture and report writer, then optionally corrupt the first citation. Return the original final registry used to number the report."
      ],
      "check": "Why leave the registry unchanged when tampering?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Expose explicit CLI scenarios",
      "phase": "Integrate real reports",
      "path": "src/citation_validator/cli.py",
      "snapshot": "\"\"\"Demonstrate real upstream packages using offline fixtures.\"\"\"\nimport argparse\nimport asyncio\nimport json\nfrom dataclasses import asdict\nfrom cited_report.contracts import numbered_registry\nfrom cited_report.fixture import FixtureWriter, research_fixture\nfrom cited_report.writer import report_from_state\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom .validator import registry_from_store, validate\n\n\ndef demo():\n    store = EvidenceStore()\n    store.ingest([SearchHit(\"Local fixture\", \"https://fixture.example/one\",\n                            \"This synthetic snippet contains one example claim.\")])\n    return \"Claim [1]. Unsupported sentence. Another [99].\", registry_from_store(store)\n\n\nasync def upstream(case: str):\n    state = await research_fixture(\"empty\" if case == \"empty\" else \"early\")\n    result = report_from_state(FixtureWriter(), state)\n    markdown = result[\"markdown\"]\n    if case == \"tampered\":\n        markdown = markdown.replace(\"[1]\", \"[99]\", 1)\n    return markdown, numbered_registry(state[\"sources\"])\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate citation mechanics\")\n    parser.add_argument(\"--case\", choices=(\"demo\", \"writer\", \"tampered\", \"empty\"),\n                        default=\"demo\")\n    args = parser.parse_args()\n",
      "highlight": [
        [
          30,
          34
        ]
      ],
      "goal": "Expose explicit CLI scenarios",
      "mentor": [
        "Create a console command with a choice of four known fixture scenarios. The user can compare valid, invalid, tampered and insufficient reports without supplying credentials."
      ],
      "check": "Which case uses the original three-sentence draft?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Select plain or canonical writer mode",
      "phase": "Integrate real reports",
      "path": "src/citation_validator/cli.py",
      "snapshot": "\"\"\"Demonstrate real upstream packages using offline fixtures.\"\"\"\nimport argparse\nimport asyncio\nimport json\nfrom dataclasses import asdict\nfrom cited_report.contracts import numbered_registry\nfrom cited_report.fixture import FixtureWriter, research_fixture\nfrom cited_report.writer import report_from_state\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom .validator import registry_from_store, validate\n\n\ndef demo():\n    store = EvidenceStore()\n    store.ingest([SearchHit(\"Local fixture\", \"https://fixture.example/one\",\n                            \"This synthetic snippet contains one example claim.\")])\n    return \"Claim [1]. Unsupported sentence. Another [99].\", registry_from_store(store)\n\n\nasync def upstream(case: str):\n    state = await research_fixture(\"empty\" if case == \"empty\" else \"early\")\n    result = report_from_state(FixtureWriter(), state)\n    markdown = result[\"markdown\"]\n    if case == \"tampered\":\n        markdown = markdown.replace(\"[1]\", \"[99]\", 1)\n    return markdown, numbered_registry(state[\"sources\"])\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate citation mechanics\")\n    parser.add_argument(\"--case\", choices=(\"demo\", \"writer\", \"tampered\", \"empty\"),\n                        default=\"demo\")\n    args = parser.parse_args()\n    if args.case == \"demo\":\n        markdown, registry = demo()\n        mode = \"plain\"\n    else:\n        markdown, registry = asyncio.run(upstream(args.case))\n        mode = \"writer\"\n",
      "highlight": [
        [
          35,
          40
        ]
      ],
      "goal": "Select plain or canonical writer mode",
      "mentor": [
        "The three-sentence test uses plain grammar. All other cases call the real writer fixture and explicitly choose canonical writer mode, rather than inferring report grammar from text."
      ],
      "check": "Why choose the validation mode explicitly?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Print the structured report and exit status",
      "phase": "Integrate real reports",
      "path": "src/citation_validator/cli.py",
      "snapshot": "\"\"\"Demonstrate real upstream packages using offline fixtures.\"\"\"\nimport argparse\nimport asyncio\nimport json\nfrom dataclasses import asdict\nfrom cited_report.contracts import numbered_registry\nfrom cited_report.fixture import FixtureWriter, research_fixture\nfrom cited_report.writer import report_from_state\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom .validator import registry_from_store, validate\n\n\ndef demo():\n    store = EvidenceStore()\n    store.ingest([SearchHit(\"Local fixture\", \"https://fixture.example/one\",\n                            \"This synthetic snippet contains one example claim.\")])\n    return \"Claim [1]. Unsupported sentence. Another [99].\", registry_from_store(store)\n\n\nasync def upstream(case: str):\n    state = await research_fixture(\"empty\" if case == \"empty\" else \"early\")\n    result = report_from_state(FixtureWriter(), state)\n    markdown = result[\"markdown\"]\n    if case == \"tampered\":\n        markdown = markdown.replace(\"[1]\", \"[99]\", 1)\n    return markdown, numbered_registry(state[\"sources\"])\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate citation mechanics\")\n    parser.add_argument(\"--case\", choices=(\"demo\", \"writer\", \"tampered\", \"empty\"),\n                        default=\"demo\")\n    args = parser.parse_args()\n    if args.case == \"demo\":\n        markdown, registry = demo()\n        mode = \"plain\"\n    else:\n        markdown, registry = asyncio.run(upstream(args.case))\n        mode = \"writer\"\n    result = validate(markdown, registry, mode=mode)\n    print(json.dumps({\"valid\": result.valid, **asdict(result)}, indent=2))\n    return 0 if result.valid else 1\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "highlight": [
        [
          41,
          47
        ]
      ],
      "goal": "Print the structured report and exit status",
      "mentor": [
        "Call the validator and serialize all structured counts and error records as JSON. Return nonzero on a structural failure so a later agent can route to rewriting."
      ],
      "check": "What exit code signals a structurally invalid draft?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Create tests/test_validator.py",
      "phase": "Test and verify",
      "path": "tests/test_validator.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create tests/test_validator.py",
      "mentor": [
        "Create the empty file for this part of the citation validator before adding content, so the explorer tracks its real creation step."
      ],
      "check": "Which command creates tests/test_validator.py before editing?",
      "links": [],
      "command": "touch tests/test_validator.py",
      "output": "Expected: empty tests/test_validator.py created.",
      "focus": null,
      "eventId": "file:tests/test_validator.py"
    },
    {
      "id": 63,
      "title": "Set up parser and actual integration tests",
      "phase": "Test and verify",
      "path": "tests/test_validator.py",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Set up parser and actual integration tests",
      "mentor": [
        "Import pytest and the real prior packages used by our CLI. Tests will check parsing helpers, registry conversion and real generated report behavior, not only isolated mocks."
      ],
      "check": "Why import the earlier Source type?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Share a tiny registry and issue helper",
      "phase": "Test and verify",
      "path": "tests/test_validator.py",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\n",
      "highlight": [
        [
          10,
          14
        ]
      ],
      "goal": "Share a tiny registry and issue helper",
      "mentor": [
        "Define a known source number with local fixture metadata. A helper extracts machine-readable issue codes from results so tests can compare expected errors without repetitive loops."
      ],
      "check": "What registry ID exists in this fixture?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:64"
    },
    {
      "id": 65,
      "title": "Verify the requested three-sentence example",
      "phase": "Test and verify",
      "path": "tests/test_validator.py",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n",
      "highlight": [
        [
          17,
          24
        ]
      ],
      "goal": "Verify the requested three-sentence example",
      "mentor": [
        "Use the actual demo fixture and check exact expected errors, counts and coverage rates. This independently confirms the arithmetic and the location of registered claim data."
      ],
      "check": "What rates are expected for the requested draft?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Verify reference attachment before or after punctuation",
      "phase": "Test and verify",
      "path": "tests/test_validator.py",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n",
      "highlight": [
        [
          27,
          34
        ]
      ],
      "goal": "Verify reference attachment before or after punctuation",
      "mentor": [
        "Parameterize four valid drafting styles with markers before and after periods, adjacent markers and bullet prefixes. They should all produce correct coverage with no broken references."
      ],
      "check": "Why test a reference immediately after a period?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Reject malformed bracket formats",
      "phase": "Test and verify",
      "path": "tests/test_validator.py",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n",
      "highlight": [
        [
          37,
          42
        ]
      ],
      "goal": "Reject malformed bracket formats",
      "mentor": [
        "Exercise invalid marker syntax including letters, zero, leading zeros, comma-separated numbers and unmatched brackets. Each detected bad token must increase the broken-rate numerator without adding coverage."
      ],
      "check": "Does a marker like [1,2] pass this grammar?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Count repeated and unknown references correctly",
      "phase": "Test and verify",
      "path": "tests/test_validator.py",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n",
      "highlight": [
        [
          45,
          50
        ]
      ],
      "goal": "Count repeated and unknown references correctly",
      "mentor": [
        "A sentence can cite the same registered source more than once and also contain an unknown ID. Each occurrence enters the rate denominator but claim IDs remain deduplicated."
      ],
      "check": "If three occurrences include one unknown ID, what is the broken rate?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:68"
    },
    {
      "id": 69,
      "title": "Honor escaped literal brackets",
      "phase": "Test and verify",
      "path": "tests/test_validator.py",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n\ndef test_escaped_brackets():\n    r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)\n    assert r.valid and r.reference_count == 1\n    assert r.claims[0].text == r\"Array \\[99\\] is literal.\"\n\n\n",
      "highlight": [
        [
          53,
          56
        ]
      ],
      "goal": "Honor escaped literal brackets",
      "mentor": [
        "Validate a statement containing escaped square brackets and one actual numeric reference. Literal bracket contents must stay in claim text without becoming a fabricated citation error."
      ],
      "check": "How are literal brackets represented by the writer?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Test undefined coverage denominators",
      "phase": "Test and verify",
      "path": "tests/test_validator.py",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n\ndef test_escaped_brackets():\n    r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)\n    assert r.valid and r.reference_count == 1\n    assert r.claims[0].text == r\"Array \\[99\\] is literal.\"\n\n\ndef test_missing_and_empty_denominators():\n    r = validate(\"Uncited assertion.\", REGISTRY)\n    assert r.citation_coverage == 0 and r.broken_citation_rate is None\n    r = validate(\"\", REGISTRY)\n    assert codes(r) == [\"empty_claims\"]\n    assert r.citation_coverage is None and r.broken_citation_rate is None\n\n\n",
      "highlight": [
        [
          59,
          64
        ]
      ],
      "goal": "Test undefined coverage denominators",
      "mentor": [
        "Exercise an uncited statement and an entirely empty draft separately. Check that a meaningful zero coverage differs from a null rate when no eligible cases exist."
      ],
      "check": "What distinguishes zero coverage from null coverage?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Reject unsupported orphan references",
      "phase": "Test and verify",
      "path": "tests/test_validator.py",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n\ndef test_escaped_brackets():\n    r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)\n    assert r.valid and r.reference_count == 1\n    assert r.claims[0].text == r\"Array \\[99\\] is literal.\"\n\n\ndef test_missing_and_empty_denominators():\n    r = validate(\"Uncited assertion.\", REGISTRY)\n    assert r.citation_coverage == 0 and r.broken_citation_rate is None\n    r = validate(\"\", REGISTRY)\n    assert codes(r) == [\"empty_claims\"]\n    assert r.citation_coverage is None and r.broken_citation_rate is None\n\n\ndef test_orphan_marker():\n    r = validate(\"[1]\", REGISTRY)\n    assert \"orphan_marker\" in codes(r)\n    assert r.factual_sentences == 0 and not r.valid\n\n\n",
      "highlight": [
        [
          67,
          70
        ]
      ],
      "goal": "Reject unsupported orphan references",
      "mentor": [
        "A numeric token without a statement does not prove a factual sentence was cited. Verify orphan detection and the zero factual candidate count in that case."
      ],
      "check": "Does a lone [1] count as a factual candidate?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Exercise actual ID remapping",
      "phase": "Test and verify",
      "path": "tests/test_validator.py",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n\ndef test_escaped_brackets():\n    r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)\n    assert r.valid and r.reference_count == 1\n    assert r.claims[0].text == r\"Array \\[99\\] is literal.\"\n\n\ndef test_missing_and_empty_denominators():\n    r = validate(\"Uncited assertion.\", REGISTRY)\n    assert r.citation_coverage == 0 and r.broken_citation_rate is None\n    r = validate(\"\", REGISTRY)\n    assert codes(r) == [\"empty_claims\"]\n    assert r.citation_coverage is None and r.broken_citation_rate is None\n\n\ndef test_orphan_marker():\n    r = validate(\"[1]\", REGISTRY)\n    assert \"orphan_marker\" in codes(r)\n    assert r.factual_sentences == 0 and not r.valid\n\n\ndef test_source_registry_validation_and_remapping():\n    store = EvidenceStore()\n    hits = [SearchHit(\"Z\", \"https://fixture.example/z\", \"Z fixture evidence with adequate length.\"),\n            SearchHit(\"A\", \"https://fixture.example/a\", \"A fixture evidence with adequate length.\")]\n    assert store.ingest(hits)[\"accepted\"] == 2\n    assert store.snapshot()[\"sources\"][1][\"url\"].endswith(\"/z\")\n    mapped = registry_from_store(store)\n    assert mapped[1].url.endswith(\"/a\") and mapped[2].url.endswith(\"/z\")\n",
      "highlight": [
        [
          73,
          80
        ]
      ],
      "goal": "Exercise actual ID remapping",
      "mentor": [
        "Insert two source hits in reverse alphabetical URL order through the existing M06 store. Check insertion numbering, then convert to the M12 sorted registry before validation."
      ],
      "check": "Why use two reversed source URLs?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:72"
    },
    {
      "id": 73,
      "title": "Check strict registry source contracts",
      "phase": "Test and verify",
      "path": "tests/test_validator.py",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n\ndef test_escaped_brackets():\n    r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)\n    assert r.valid and r.reference_count == 1\n    assert r.claims[0].text == r\"Array \\[99\\] is literal.\"\n\n\ndef test_missing_and_empty_denominators():\n    r = validate(\"Uncited assertion.\", REGISTRY)\n    assert r.citation_coverage == 0 and r.broken_citation_rate is None\n    r = validate(\"\", REGISTRY)\n    assert codes(r) == [\"empty_claims\"]\n    assert r.citation_coverage is None and r.broken_citation_rate is None\n\n\ndef test_orphan_marker():\n    r = validate(\"[1]\", REGISTRY)\n    assert \"orphan_marker\" in codes(r)\n    assert r.factual_sentences == 0 and not r.valid\n\n\ndef test_source_registry_validation_and_remapping():\n    store = EvidenceStore()\n    hits = [SearchHit(\"Z\", \"https://fixture.example/z\", \"Z fixture evidence with adequate length.\"),\n            SearchHit(\"A\", \"https://fixture.example/a\", \"A fixture evidence with adequate length.\")]\n    assert store.ingest(hits)[\"accepted\"] == 2\n    assert store.snapshot()[\"sources\"][1][\"url\"].endswith(\"/z\")\n    mapped = registry_from_store(store)\n    assert mapped[1].url.endswith(\"/a\") and mapped[2].url.endswith(\"/z\")\n    assert validate(\"Claim [1].\", mapped).valid\n    with pytest.raises(ValueError, match=\"invalid_source_id\"):\n        validate(\"Claim [1].\", {True: REGISTRY[1]})\n\n\n",
      "highlight": [
        [
          81,
          83
        ]
      ],
      "goal": "Check strict registry source contracts",
      "mentor": [
        "Use a real converted registry to accept a valid reference, then pass a Boolean identifier deliberately. This verifies reuse of M12's strict invalid-source-ID handling."
      ],
      "check": "Why reject True as a registry ID?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "Run the actual writer fixture scenarios",
      "phase": "Test and verify",
      "path": "tests/test_validator.py",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n\ndef test_escaped_brackets():\n    r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)\n    assert r.valid and r.reference_count == 1\n    assert r.claims[0].text == r\"Array \\[99\\] is literal.\"\n\n\ndef test_missing_and_empty_denominators():\n    r = validate(\"Uncited assertion.\", REGISTRY)\n    assert r.citation_coverage == 0 and r.broken_citation_rate is None\n    r = validate(\"\", REGISTRY)\n    assert codes(r) == [\"empty_claims\"]\n    assert r.citation_coverage is None and r.broken_citation_rate is None\n\n\ndef test_orphan_marker():\n    r = validate(\"[1]\", REGISTRY)\n    assert \"orphan_marker\" in codes(r)\n    assert r.factual_sentences == 0 and not r.valid\n\n\ndef test_source_registry_validation_and_remapping():\n    store = EvidenceStore()\n    hits = [SearchHit(\"Z\", \"https://fixture.example/z\", \"Z fixture evidence with adequate length.\"),\n            SearchHit(\"A\", \"https://fixture.example/a\", \"A fixture evidence with adequate length.\")]\n    assert store.ingest(hits)[\"accepted\"] == 2\n    assert store.snapshot()[\"sources\"][1][\"url\"].endswith(\"/z\")\n    mapped = registry_from_store(store)\n    assert mapped[1].url.endswith(\"/a\") and mapped[2].url.endswith(\"/z\")\n    assert validate(\"Claim [1].\", mapped).valid\n    with pytest.raises(ValueError, match=\"invalid_source_id\"):\n        validate(\"Claim [1].\", {True: REGISTRY[1]})\n\n\n@pytest.mark.parametrize(\"case,valid,count\", [\n    (\"writer\", True, 6), (\"tampered\", False, 6), (\"empty\", True, 0),\n])\ndef test_actual_upstream_writer(case, valid, count):\n    markdown, registry = asyncio.run(upstream(case))\n    r = validate(markdown, registry, mode=\"writer\")\n",
      "highlight": [
        [
          86,
          91
        ]
      ],
      "goal": "Run the actual writer fixture scenarios",
      "mentor": [
        "Parameterize the normal, deliberately tampered and explicit empty cases. Run each through the real earlier fixture and report writer before invoking the new structural validator."
      ],
      "check": "How many findings are expected in the normal writer fixture?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:74"
    },
    {
      "id": 75,
      "title": "Assert real writer validation results",
      "phase": "Test and verify",
      "path": "tests/test_validator.py",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n\ndef test_escaped_brackets():\n    r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)\n    assert r.valid and r.reference_count == 1\n    assert r.claims[0].text == r\"Array \\[99\\] is literal.\"\n\n\ndef test_missing_and_empty_denominators():\n    r = validate(\"Uncited assertion.\", REGISTRY)\n    assert r.citation_coverage == 0 and r.broken_citation_rate is None\n    r = validate(\"\", REGISTRY)\n    assert codes(r) == [\"empty_claims\"]\n    assert r.citation_coverage is None and r.broken_citation_rate is None\n\n\ndef test_orphan_marker():\n    r = validate(\"[1]\", REGISTRY)\n    assert \"orphan_marker\" in codes(r)\n    assert r.factual_sentences == 0 and not r.valid\n\n\ndef test_source_registry_validation_and_remapping():\n    store = EvidenceStore()\n    hits = [SearchHit(\"Z\", \"https://fixture.example/z\", \"Z fixture evidence with adequate length.\"),\n            SearchHit(\"A\", \"https://fixture.example/a\", \"A fixture evidence with adequate length.\")]\n    assert store.ingest(hits)[\"accepted\"] == 2\n    assert store.snapshot()[\"sources\"][1][\"url\"].endswith(\"/z\")\n    mapped = registry_from_store(store)\n    assert mapped[1].url.endswith(\"/a\") and mapped[2].url.endswith(\"/z\")\n    assert validate(\"Claim [1].\", mapped).valid\n    with pytest.raises(ValueError, match=\"invalid_source_id\"):\n        validate(\"Claim [1].\", {True: REGISTRY[1]})\n\n\n@pytest.mark.parametrize(\"case,valid,count\", [\n    (\"writer\", True, 6), (\"tampered\", False, 6), (\"empty\", True, 0),\n])\ndef test_actual_upstream_writer(case, valid, count):\n    markdown, registry = asyncio.run(upstream(case))\n    r = validate(markdown, registry, mode=\"writer\")\n    assert r.valid is valid and r.factual_sentences == count\n    if case == \"writer\":\n        assert r.registered_coverage == 1 and r.broken_citation_rate == 0\n    elif case == \"tampered\":\n        assert \"unknown_id\" in codes(r) and \"source_list_mismatch\" in codes(r)\n    else:\n        assert r.citation_coverage is None and r.reference_count == 0\n\n\n",
      "highlight": [
        [
          92,
          98
        ]
      ],
      "goal": "Assert real writer validation results",
      "mentor": [
        "Check each case-specific outcome: normal output has complete registered coverage, tampered output reports unknown ID and source mismatch, and genuine insufficiency produces no invented rates."
      ],
      "check": "What should happen when a writer citation is changed to 99?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:75"
    },
    {
      "id": 76,
      "title": "Exclude source metadata from coverage",
      "phase": "Test and verify",
      "path": "tests/test_validator.py",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n\ndef test_escaped_brackets():\n    r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)\n    assert r.valid and r.reference_count == 1\n    assert r.claims[0].text == r\"Array \\[99\\] is literal.\"\n\n\ndef test_missing_and_empty_denominators():\n    r = validate(\"Uncited assertion.\", REGISTRY)\n    assert r.citation_coverage == 0 and r.broken_citation_rate is None\n    r = validate(\"\", REGISTRY)\n    assert codes(r) == [\"empty_claims\"]\n    assert r.citation_coverage is None and r.broken_citation_rate is None\n\n\ndef test_orphan_marker():\n    r = validate(\"[1]\", REGISTRY)\n    assert \"orphan_marker\" in codes(r)\n    assert r.factual_sentences == 0 and not r.valid\n\n\ndef test_source_registry_validation_and_remapping():\n    store = EvidenceStore()\n    hits = [SearchHit(\"Z\", \"https://fixture.example/z\", \"Z fixture evidence with adequate length.\"),\n            SearchHit(\"A\", \"https://fixture.example/a\", \"A fixture evidence with adequate length.\")]\n    assert store.ingest(hits)[\"accepted\"] == 2\n    assert store.snapshot()[\"sources\"][1][\"url\"].endswith(\"/z\")\n    mapped = registry_from_store(store)\n    assert mapped[1].url.endswith(\"/a\") and mapped[2].url.endswith(\"/z\")\n    assert validate(\"Claim [1].\", mapped).valid\n    with pytest.raises(ValueError, match=\"invalid_source_id\"):\n        validate(\"Claim [1].\", {True: REGISTRY[1]})\n\n\n@pytest.mark.parametrize(\"case,valid,count\", [\n    (\"writer\", True, 6), (\"tampered\", False, 6), (\"empty\", True, 0),\n])\ndef test_actual_upstream_writer(case, valid, count):\n    markdown, registry = asyncio.run(upstream(case))\n    r = validate(markdown, registry, mode=\"writer\")\n    assert r.valid is valid and r.factual_sentences == count\n    if case == \"writer\":\n        assert r.registered_coverage == 1 and r.broken_citation_rate == 0\n    elif case == \"tampered\":\n        assert \"unknown_id\" in codes(r) and \"source_list_mismatch\" in codes(r)\n    else:\n        assert r.citation_coverage is None and r.reference_count == 0\n\n\ndef test_source_list_not_counted_as_evidence():\n    markdown = (\"# Research brief\\n## Findings\\nClaim.\\n## What we don't know\\n\"\n                \"Unverified information.\\n## Sources\\n- [1] Example — `https://fixture.example/one`\")\n    r = validate(markdown, REGISTRY, mode=\"writer\")\n    assert r.reference_count == 0 and r.registered_coverage == 0\n    assert codes(r) == [\"uncited_assertion\", \"source_list_mismatch\"]\n\n\n",
      "highlight": [
        [
          101,
          106
        ]
      ],
      "goal": "Exclude source metadata from coverage",
      "mentor": [
        "Construct a canonical-shaped report with an uncited statement and a source entry. This catches an implementation that mistakenly uses the sources list as evidence for the uncited claim."
      ],
      "check": "Can a source-list entry fix an uncited assertion?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:76"
    },
    {
      "id": 77,
      "title": "Detect duplicate and mismatched source metadata",
      "phase": "Test and verify",
      "path": "tests/test_validator.py",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n\ndef test_escaped_brackets():\n    r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)\n    assert r.valid and r.reference_count == 1\n    assert r.claims[0].text == r\"Array \\[99\\] is literal.\"\n\n\ndef test_missing_and_empty_denominators():\n    r = validate(\"Uncited assertion.\", REGISTRY)\n    assert r.citation_coverage == 0 and r.broken_citation_rate is None\n    r = validate(\"\", REGISTRY)\n    assert codes(r) == [\"empty_claims\"]\n    assert r.citation_coverage is None and r.broken_citation_rate is None\n\n\ndef test_orphan_marker():\n    r = validate(\"[1]\", REGISTRY)\n    assert \"orphan_marker\" in codes(r)\n    assert r.factual_sentences == 0 and not r.valid\n\n\ndef test_source_registry_validation_and_remapping():\n    store = EvidenceStore()\n    hits = [SearchHit(\"Z\", \"https://fixture.example/z\", \"Z fixture evidence with adequate length.\"),\n            SearchHit(\"A\", \"https://fixture.example/a\", \"A fixture evidence with adequate length.\")]\n    assert store.ingest(hits)[\"accepted\"] == 2\n    assert store.snapshot()[\"sources\"][1][\"url\"].endswith(\"/z\")\n    mapped = registry_from_store(store)\n    assert mapped[1].url.endswith(\"/a\") and mapped[2].url.endswith(\"/z\")\n    assert validate(\"Claim [1].\", mapped).valid\n    with pytest.raises(ValueError, match=\"invalid_source_id\"):\n        validate(\"Claim [1].\", {True: REGISTRY[1]})\n\n\n@pytest.mark.parametrize(\"case,valid,count\", [\n    (\"writer\", True, 6), (\"tampered\", False, 6), (\"empty\", True, 0),\n])\ndef test_actual_upstream_writer(case, valid, count):\n    markdown, registry = asyncio.run(upstream(case))\n    r = validate(markdown, registry, mode=\"writer\")\n    assert r.valid is valid and r.factual_sentences == count\n    if case == \"writer\":\n        assert r.registered_coverage == 1 and r.broken_citation_rate == 0\n    elif case == \"tampered\":\n        assert \"unknown_id\" in codes(r) and \"source_list_mismatch\" in codes(r)\n    else:\n        assert r.citation_coverage is None and r.reference_count == 0\n\n\ndef test_source_list_not_counted_as_evidence():\n    markdown = (\"# Research brief\\n## Findings\\nClaim.\\n## What we don't know\\n\"\n                \"Unverified information.\\n## Sources\\n- [1] Example — `https://fixture.example/one`\")\n    r = validate(markdown, REGISTRY, mode=\"writer\")\n    assert r.reference_count == 0 and r.registered_coverage == 0\n    assert codes(r) == [\"uncited_assertion\", \"source_list_mismatch\"]\n\n\ndef test_source_metadata_and_duplicate():\n    markdown = (\"## Findings\\nClaim. [1]\\n## What we don't know\\n## Sources\\n\"\n                \"- [1] Wrong — `https://fixture.example/one`\\n\"\n                \"- [1] Example — `https://fixture.example/one`\")\n    r = validate(markdown, REGISTRY, mode=\"writer\")\n    assert codes(r) == [\"source_metadata_mismatch\", \"duplicate_source_entry\"]\n    assert not r.valid\n\n\n",
      "highlight": [
        [
          109,
          115
        ]
      ],
      "goal": "Detect duplicate and mismatched source metadata",
      "mentor": [
        "Create a report containing a valid inline citation but two source entries, one with the wrong title. The structural validator should identify both source-list contract violations."
      ],
      "check": "Can an existing source ID still be an invalid metadata entry?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:77"
    },
    {
      "id": 78,
      "title": "Refuse an empty or structurally malformed writer draft",
      "phase": "Test and verify",
      "path": "tests/test_validator.py",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n\ndef test_escaped_brackets():\n    r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)\n    assert r.valid and r.reference_count == 1\n    assert r.claims[0].text == r\"Array \\[99\\] is literal.\"\n\n\ndef test_missing_and_empty_denominators():\n    r = validate(\"Uncited assertion.\", REGISTRY)\n    assert r.citation_coverage == 0 and r.broken_citation_rate is None\n    r = validate(\"\", REGISTRY)\n    assert codes(r) == [\"empty_claims\"]\n    assert r.citation_coverage is None and r.broken_citation_rate is None\n\n\ndef test_orphan_marker():\n    r = validate(\"[1]\", REGISTRY)\n    assert \"orphan_marker\" in codes(r)\n    assert r.factual_sentences == 0 and not r.valid\n\n\ndef test_source_registry_validation_and_remapping():\n    store = EvidenceStore()\n    hits = [SearchHit(\"Z\", \"https://fixture.example/z\", \"Z fixture evidence with adequate length.\"),\n            SearchHit(\"A\", \"https://fixture.example/a\", \"A fixture evidence with adequate length.\")]\n    assert store.ingest(hits)[\"accepted\"] == 2\n    assert store.snapshot()[\"sources\"][1][\"url\"].endswith(\"/z\")\n    mapped = registry_from_store(store)\n    assert mapped[1].url.endswith(\"/a\") and mapped[2].url.endswith(\"/z\")\n    assert validate(\"Claim [1].\", mapped).valid\n    with pytest.raises(ValueError, match=\"invalid_source_id\"):\n        validate(\"Claim [1].\", {True: REGISTRY[1]})\n\n\n@pytest.mark.parametrize(\"case,valid,count\", [\n    (\"writer\", True, 6), (\"tampered\", False, 6), (\"empty\", True, 0),\n])\ndef test_actual_upstream_writer(case, valid, count):\n    markdown, registry = asyncio.run(upstream(case))\n    r = validate(markdown, registry, mode=\"writer\")\n    assert r.valid is valid and r.factual_sentences == count\n    if case == \"writer\":\n        assert r.registered_coverage == 1 and r.broken_citation_rate == 0\n    elif case == \"tampered\":\n        assert \"unknown_id\" in codes(r) and \"source_list_mismatch\" in codes(r)\n    else:\n        assert r.citation_coverage is None and r.reference_count == 0\n\n\ndef test_source_list_not_counted_as_evidence():\n    markdown = (\"# Research brief\\n## Findings\\nClaim.\\n## What we don't know\\n\"\n                \"Unverified information.\\n## Sources\\n- [1] Example — `https://fixture.example/one`\")\n    r = validate(markdown, REGISTRY, mode=\"writer\")\n    assert r.reference_count == 0 and r.registered_coverage == 0\n    assert codes(r) == [\"uncited_assertion\", \"source_list_mismatch\"]\n\n\ndef test_source_metadata_and_duplicate():\n    markdown = (\"## Findings\\nClaim. [1]\\n## What we don't know\\n## Sources\\n\"\n                \"- [1] Wrong — `https://fixture.example/one`\\n\"\n                \"- [1] Example — `https://fixture.example/one`\")\n    r = validate(markdown, REGISTRY, mode=\"writer\")\n    assert codes(r) == [\"source_metadata_mismatch\", \"duplicate_source_entry\"]\n    assert not r.valid\n\n\ndef test_writer_empty_attempt_and_no_sources():\n    report = \"## Findings\\n## What we don't know\\n## Sources\\nNo sources cited.\"\n    assert codes(validate(report, {}, mode=\"writer\")) == [\"empty_claims\"]\n    bad = \"**Evidence status:** insufficient\\n\" + report\n    assert \"invalid_insufficient_findings\" in codes(validate(bad, {}, mode=\"writer\"))\n    with pytest.raises(ValueError, match=\"writer_section_missing_or_repeated\"):\n        validate(\"## Findings\\n## Findings\", {}, mode=\"writer\")\n\n\n",
      "highlight": [
        [
          118,
          124
        ]
      ],
      "goal": "Refuse an empty or structurally malformed writer draft",
      "mentor": [
        "Check an empty findings section, a falsely insufficient report and a missing or repeated heading. The expected valid no-evidence message must not be silently replaced with nothing."
      ],
      "check": "Why reject an empty Findings section without clear insufficiency?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:78"
    },
    {
      "id": 79,
      "title": "Test parsing boundaries directly",
      "phase": "Test and verify",
      "path": "tests/test_validator.py",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n\ndef test_escaped_brackets():\n    r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)\n    assert r.valid and r.reference_count == 1\n    assert r.claims[0].text == r\"Array \\[99\\] is literal.\"\n\n\ndef test_missing_and_empty_denominators():\n    r = validate(\"Uncited assertion.\", REGISTRY)\n    assert r.citation_coverage == 0 and r.broken_citation_rate is None\n    r = validate(\"\", REGISTRY)\n    assert codes(r) == [\"empty_claims\"]\n    assert r.citation_coverage is None and r.broken_citation_rate is None\n\n\ndef test_orphan_marker():\n    r = validate(\"[1]\", REGISTRY)\n    assert \"orphan_marker\" in codes(r)\n    assert r.factual_sentences == 0 and not r.valid\n\n\ndef test_source_registry_validation_and_remapping():\n    store = EvidenceStore()\n    hits = [SearchHit(\"Z\", \"https://fixture.example/z\", \"Z fixture evidence with adequate length.\"),\n            SearchHit(\"A\", \"https://fixture.example/a\", \"A fixture evidence with adequate length.\")]\n    assert store.ingest(hits)[\"accepted\"] == 2\n    assert store.snapshot()[\"sources\"][1][\"url\"].endswith(\"/z\")\n    mapped = registry_from_store(store)\n    assert mapped[1].url.endswith(\"/a\") and mapped[2].url.endswith(\"/z\")\n    assert validate(\"Claim [1].\", mapped).valid\n    with pytest.raises(ValueError, match=\"invalid_source_id\"):\n        validate(\"Claim [1].\", {True: REGISTRY[1]})\n\n\n@pytest.mark.parametrize(\"case,valid,count\", [\n    (\"writer\", True, 6), (\"tampered\", False, 6), (\"empty\", True, 0),\n])\ndef test_actual_upstream_writer(case, valid, count):\n    markdown, registry = asyncio.run(upstream(case))\n    r = validate(markdown, registry, mode=\"writer\")\n    assert r.valid is valid and r.factual_sentences == count\n    if case == \"writer\":\n        assert r.registered_coverage == 1 and r.broken_citation_rate == 0\n    elif case == \"tampered\":\n        assert \"unknown_id\" in codes(r) and \"source_list_mismatch\" in codes(r)\n    else:\n        assert r.citation_coverage is None and r.reference_count == 0\n\n\ndef test_source_list_not_counted_as_evidence():\n    markdown = (\"# Research brief\\n## Findings\\nClaim.\\n## What we don't know\\n\"\n                \"Unverified information.\\n## Sources\\n- [1] Example — `https://fixture.example/one`\")\n    r = validate(markdown, REGISTRY, mode=\"writer\")\n    assert r.reference_count == 0 and r.registered_coverage == 0\n    assert codes(r) == [\"uncited_assertion\", \"source_list_mismatch\"]\n\n\ndef test_source_metadata_and_duplicate():\n    markdown = (\"## Findings\\nClaim. [1]\\n## What we don't know\\n## Sources\\n\"\n                \"- [1] Wrong — `https://fixture.example/one`\\n\"\n                \"- [1] Example — `https://fixture.example/one`\")\n    r = validate(markdown, REGISTRY, mode=\"writer\")\n    assert codes(r) == [\"source_metadata_mismatch\", \"duplicate_source_entry\"]\n    assert not r.valid\n\n\ndef test_writer_empty_attempt_and_no_sources():\n    report = \"## Findings\\n## What we don't know\\n## Sources\\nNo sources cited.\"\n    assert codes(validate(report, {}, mode=\"writer\")) == [\"empty_claims\"]\n    bad = \"**Evidence status:** insufficient\\n\" + report\n    assert \"invalid_insufficient_findings\" in codes(validate(bad, {}, mode=\"writer\"))\n    with pytest.raises(ValueError, match=\"writer_section_missing_or_repeated\"):\n        validate(\"## Findings\\n## Findings\", {}, mode=\"writer\")\n\n\ndef test_parse_boundaries():\n    assert sentence_units(\"Claim. [1] Next [2].\") == [\"Claim. [1]\", \"Next [2].\"]\n    assert sentence_units(\"Value 3.14 [1].\") == [\"Value 3.14 [1].\"]\n    tokens = markers(\"[1] [2]\")\n    assert [item.source_id for item in tokens] == [1, 2]\n    assert claim_text(\"Claim [1].\", markers(\"Claim [1].\")) == \"Claim.\"\n",
      "highlight": [
        [
          127,
          132
        ]
      ],
      "goal": "Test parsing boundaries directly",
      "mentor": [
        "Verify a trailing citation attaches left and a decimal value remains within its sentence. Then inspect exact parsed numeric IDs and normalized claim text from the helper functions."
      ],
      "check": "Why keep the decimal value 3.14 together?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:79"
    },
    {
      "id": 80,
      "title": "Inspect the source tree",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the source tree",
      "mentor": [
        "Inspect the newly created code and test modules before installing the package. Every file is visible because the replay tracks its actual creation and authored content."
      ],
      "check": "What does find list?",
      "links": [],
      "command": "find src tests -type f",
      "output": "Expected paths (order may vary):\nsrc/citation_validator/__init__.py\nsrc/citation_validator/parsing.py\nsrc/citation_validator/validator.py\nsrc/citation_validator/cli.py\ntests/test_validator.py",
      "focus": null,
      "eventId": "step:80"
    },
    {
      "id": 81,
      "title": "Inspect the project root",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the project root",
      "mentor": [
        "Confirm the project's root contains the package metadata and the source and test directories. The next command will create a reproducible dependency lock for them."
      ],
      "check": "What does ls show in this directory?",
      "links": [],
      "command": "ls",
      "output": "Expected: pyproject.toml  src  tests",
      "focus": null,
      "eventId": "step:81"
    },
    {
      "id": 82,
      "title": "Lock real sibling dependencies",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Lock real sibling dependencies",
      "mentor": [
        "Resolve the actual sibling packages and their third-party dependencies into an exact lockfile. This preserves the tested dependency graph used for the new validator."
      ],
      "check": "Why lock transitive dependencies too?",
      "links": [],
      "command": "uv lock --python 3.12",
      "output": "Verified: resolved 64 packages; generated uv.lock.",
      "focus": null,
      "eventId": "step:82"
    },
    {
      "id": 83,
      "title": "Install the verified environment",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the verified environment",
      "mentor": [
        "Use the generated lockfile to install the new package and all actual dependencies. This is a real Python environment, not a browser simulation of package installation."
      ],
      "check": "What does uv sync --locked refuse?",
      "links": [],
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: 62 packages installed including the actual D01-M06, D01-M12, D01-M25 and pytest.",
      "focus": null,
      "eventId": "step:83"
    },
    {
      "id": 84,
      "title": "Run the three-sentence broken draft",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the three-sentence broken draft",
      "mentor": [
        "Run the requested example through the real evidence registry and the new plain parser. Compare the coverage denominators and the two precisely reported issues by hand."
      ],
      "check": "What is the registered coverage in the demo?",
      "links": [],
      "command": "uv run --locked validate-citations --case demo",
      "output": "{\n  \"valid\": false,\n  \"claims\": [\n    {\n      \"line\": 1,\n      \"sentence\": 1,\n      \"text\": \"Claim.\",\n      \"source_ids\": [\n        1\n      ]\n    },\n    {\n      \"line\": 1,\n      \"sentence\": 2,\n      \"text\": \"Unsupported sentence.\",\n      \"source_ids\": []\n    },\n    {\n      \"line\": 1,\n      \"sentence\": 3,\n      \"text\": \"Another.\",\n      \"source_ids\": []\n    }\n  ],\n  \"issues\": [\n    {\n      \"code\": \"uncited_assertion\",\n      \"line\": 1,\n      \"sentence\": 2,\n      \"marker\": \"\"\n    },\n    {\n      \"code\": \"unknown_id\",\n      \"line\": 1,\n      \"sentence\": 3,\n      \"marker\": \"[99]\"\n    }\n  ],\n  \"factual_sentences\": 3,\n  \"cited_sentences\": 2,\n  \"registered_cited_sentences\": 1,\n  \"reference_count\": 2,\n  \"unknown_count\": 1,\n  \"malformed_count\": 0,\n  \"citation_coverage\": 0.6666666666666666,\n  \"registered_coverage\": 0.3333333333333333,\n  \"broken_citation_rate\": 0.5\n}\nExit: 1",
      "focus": null,
      "eventId": "step:84"
    },
    {
      "id": 85,
      "title": "Validate an actual writer report",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Validate an actual writer report",
      "mentor": [
        "Generate an original research report using real prior bounded graph and writer fixtures, then validate the canonical Markdown with its actual source registry and list."
      ],
      "check": "What is the valid writer fixture's broken-citation rate?",
      "links": [],
      "command": "uv run --locked validate-citations --case writer",
      "output": "{\n  \"valid\": true,\n  \"claims\": [\n    {\n      \"line\": 11,\n      \"sentence\": 1,\n      \"text\": \"Pricing example assumes fewer trips at congested times.\",\n      \"source_ids\": [\n        1\n      ]\n    },\n    {\n      \"line\": 12,\n      \"sentence\": 1,\n      \"text\": \"Pricing example assumes some drivers change their travel time.\",\n      \"source_ids\": [\n        2\n      ]\n    },\n    {\n      \"line\": 16,\n      \"sentence\": 1,\n      \"text\": \"Transit example considers more frequent service on busy routes.\",\n      \"source_ids\": [\n        3\n      ]\n    },\n    {\n      \"line\": 17,\n      \"sentence\": 1,\n      \"text\": \"Transit example considers shorter waiting times for riders.\",\n      \"source_ids\": [\n        4\n      ]\n    },\n    {\n      \"line\": 21,\n      \"sentence\": 1,\n      \"text\": \"Distribution example considers exemptions for households with limited options.\",\n      \"source_ids\": [\n        6\n      ]\n    },\n    {\n      \"line\": 22,\n      \"sentence\": 1,\n      \"text\": \"Distribution example considers fees affecting low-income drivers.\",\n      \"source_ids\": [\n        5\n      ]\n    }\n  ],\n  \"issues\": [],\n  \"factual_sentences\": 6,\n  \"cited_sentences\": 6,\n  \"registered_cited_sentences\": 6,\n  \"reference_count\": 6,\n  \"unknown_count\": 0,\n  \"malformed_count\": 0,\n  \"citation_coverage\": 1.0,\n  \"registered_coverage\": 1.0,\n  \"broken_citation_rate\": 0.0\n}\nExit: 0",
      "focus": null,
      "eventId": "step:85"
    },
    {
      "id": 86,
      "title": "Reject a deliberately altered report",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Reject a deliberately altered report",
      "mentor": [
        "Run the same real writer fixture but replace one inline source number with an unknown number. The validator must catch that tampering and the source-list mismatch."
      ],
      "check": "What causes the tampered writer report to fail?",
      "links": [],
      "command": "uv run --locked validate-citations --case tampered",
      "output": "{\n  \"valid\": false,\n  \"claims\": [\n    {\n      \"line\": 11,\n      \"sentence\": 1,\n      \"text\": \"Pricing example assumes fewer trips at congested times.\",\n      \"source_ids\": []\n    },\n    {\n      \"line\": 12,\n      \"sentence\": 1,\n      \"text\": \"Pricing example assumes some drivers change their travel time.\",\n      \"source_ids\": [\n        2\n      ]\n    },\n    {\n      \"line\": 16,\n      \"sentence\": 1,\n      \"text\": \"Transit example considers more frequent service on busy routes.\",\n      \"source_ids\": [\n        3\n      ]\n    },\n    {\n      \"line\": 17,\n      \"sentence\": 1,\n      \"text\": \"Transit example considers shorter waiting times for riders.\",\n      \"source_ids\": [\n        4\n      ]\n    },\n    {\n      \"line\": 21,\n      \"sentence\": 1,\n      \"text\": \"Distribution example considers exemptions for households with limited options.\",\n      \"source_ids\": [\n        6\n      ]\n    },\n    {\n      \"line\": 22,\n      \"sentence\": 1,\n      \"text\": \"Distribution example considers fees affecting low-income drivers.\",\n      \"source_ids\": [\n        5\n      ]\n    }\n  ],\n  \"issues\": [\n    {\n      \"code\": \"unknown_id\",\n      \"line\": 11,\n      \"sentence\": 1,\n      \"marker\": \"[99]\"\n    },\n    {\n      \"code\": \"source_list_mismatch\",\n      \"line\": 28,\n      \"sentence\": 0,\n      \"marker\": \"\"\n    }\n  ],\n  \"factual_sentences\": 6,\n  \"cited_sentences\": 6,\n  \"registered_cited_sentences\": 5,\n  \"reference_count\": 6,\n  \"unknown_count\": 1,\n  \"malformed_count\": 0,\n  \"citation_coverage\": 1.0,\n  \"registered_coverage\": 0.8333333333333334,\n  \"broken_citation_rate\": 0.16666666666666666\n}\nExit: 1",
      "focus": null,
      "eventId": "step:86"
    },
    {
      "id": 87,
      "title": "Preserve insufficient evidence",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Preserve insufficient evidence",
      "mentor": [
        "Generate the prior writer's insufficient result with no facts and no citations. Structure can be valid while coverage and broken-reference statistics remain undefined for lack of examples."
      ],
      "check": "Is an insufficient report proof of research success?",
      "links": [],
      "command": "uv run --locked validate-citations --case empty",
      "output": "{\n  \"valid\": true,\n  \"claims\": [],\n  \"issues\": [],\n  \"factual_sentences\": 0,\n  \"cited_sentences\": 0,\n  \"registered_cited_sentences\": 0,\n  \"reference_count\": 0,\n  \"unknown_count\": 0,\n  \"malformed_count\": 0,\n  \"citation_coverage\": null,\n  \"registered_coverage\": null,\n  \"broken_citation_rate\": null\n}\nExit: 0",
      "focus": null,
      "eventId": "step:87"
    },
    {
      "id": 88,
      "title": "Run the actual validation tests",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the actual validation tests",
      "mentor": [
        "Execute all parser, grammar, denominator, registry and source-list regression cases with the real upstream fixtures. One known deprecation warning comes from the earlier LangGraph dependency."
      ],
      "check": "What does the upstream warning mean here?",
      "links": [],
      "command": "uv run --locked pytest -q",
      "output": "........................ [100%]\n24 passed, 1 warning (duration varies)\nLangChainPendingDeprecationWarning: upstream serializer default will change.",
      "focus": null,
      "eventId": "step:88"
    }
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — deterministic citation validator",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "A research report can contain polished statements with invented citation numbers. Build a deterministic validator that parses [n] references, checks them against the actual source registry, flags uncited candidate sentences and produces explicit counts, coverage and errors. Structural correctness is not semantic truth.",
    "mentor": [
      "A research report can contain polished statements with invented citation numbers. Build a deterministic validator that parses [n] references, checks them against the actual source registry, flags uncited candidate sentences and produces explicit counts, coverage and errors. Structural correctness is not semantic truth.",
      "Complete D01-M06, D01-M12 and D01-M25. Use Python 3.12, uv and the actual earlier sibling packages. No external model, web search, paid calls or credentials. The browser is a static teaching replay; commands and tests run in Python separately. Scope is the deliberately restricted citation grammar, not all Markdown or factual inference."
    ],
    "check": "Why validate citation references before semantic support?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Deterministic Citation Validator",
      "description": "A research report can contain polished statements with invented citation numbers. Build a deterministic validator that parses [n] references, checks them against the actual source registry, flags uncited candidate sentences and produces explicit counts, coverage and errors. Structural correctness is not semantic truth.",
      "flow": [
        {
          "label": "Research draft",
          "detail": "Raw prose or canonical writer Markdown"
        },
        {
          "label": "Citation parser",
          "detail": "Regex marker spans and candidate sentences"
        },
        {
          "label": "Registry checks",
          "detail": "Known IDs, missing references and source metadata"
        },
        {
          "label": "Validation report",
          "detail": "Claims, issues, counts and three explicit rates"
        }
      ],
      "examples": [
        {
          "request": "Claim [1]. Unsupported sentence. Another [99].",
          "status": "Rejected",
          "body": "2/3 numeric coverage, 1/3 registered coverage, 1/2 broken rate."
        },
        {
          "request": "Actual M12 writer report",
          "status": "Valid",
          "body": "Six cited findings and consistent source list."
        },
        {
          "request": "Tampered writer report",
          "status": "Rejected",
          "body": "Unknown ID and source-list mismatch."
        },
        {
          "request": "Insufficient writer report",
          "status": "Structurally valid",
          "body": "Zero claims and undefined rates."
        }
      ],
      "prerequisites": "Complete D01-M06, D01-M12 and D01-M25. Use Python 3.12, uv and the actual earlier sibling packages. No external model, web search, paid calls or credentials. The browser is a static teaching replay; commands and tests run in Python separately. Scope is the deliberately restricted citation grammar, not all Markdown or factual inference.",
      "roadmap": [
        "Pin actual earlier source registry, report writer and metrics packages.",
        "Recognize valid numeric markers and malformed candidates.",
        "Split prose while attaching trailing markers to their claims.",
        "Check registry membership, report coverage and source-list integrity.",
        "Run actual valid, tampered and insufficient report fixtures and all tests."
      ],
      "concepts": [
        {
          "name": "Reference marker",
          "description": "A numeric source reference such as [1]."
        },
        {
          "name": "Registry",
          "description": "Known source IDs mapped to source titles and URLs."
        },
        {
          "name": "Regular expression",
          "description": "A text pattern used to identify markers and boundaries."
        },
        {
          "name": "Factual candidate",
          "description": "A prose unit with text under the documented coverage rule, not a verified fact."
        },
        {
          "name": "Numeric vs registered coverage",
          "description": "Separate syntax coverage from coverage of real registered sources."
        },
        {
          "name": "Broken citation rate",
          "description": "Unknown and malformed inline tokens divided by all candidates."
        },
        {
          "name": "Semantic support",
          "description": "A distinct later check: does a source snippet support the statement?"
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · AI 01 · D01-M13",
          "Learning-order position 19."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Regex parsing and typed reports."
        ],
        [
          "Prior components",
          "M06 / M12 / M25 v0.1.0",
          "Actual registry, writer and ratio contracts."
        ],
        [
          "Framework",
          "LangGraph 1.0.5",
          "Only through actual prior offline writer fixture."
        ],
        [
          "Build tool",
          "uv · setuptools",
          "Locked versioned sibling packages."
        ],
        [
          "Testing",
          "pytest 8.3.5",
          "24 actual cases."
        ],
        [
          "Terminal",
          "Bash",
          "Commands and Python tests run locally."
        ],
        [
          "Infrastructure",
          "Offline local fixtures",
          "No paid API calls."
        ]
      ]
    }
  },
  "result": {
    "id": 89,
    "title": "Your finished citation validator",
    "description": "Actual Python CLI outputs from local fixtures and real prior package integration. Valid means mechanically valid under the documented grammar; it does not prove any statement true.",
    "examples": [
      {
        "title": "Run the three-sentence broken draft",
        "url": "uv run --locked validate-citations --case demo",
        "method": "CLI",
        "status": "Exit 1 · rejected",
        "body": "{\n  \"valid\": false,\n  \"claims\": [\n    {\n      \"line\": 1,\n      \"sentence\": 1,\n      \"text\": \"Claim.\",\n      \"source_ids\": [\n        1\n      ]\n    },\n    {\n      \"line\": 1,\n      \"sentence\": 2,\n      \"text\": \"Unsupported sentence.\",\n      \"source_ids\": []\n    },\n    {\n      \"line\": 1,\n      \"sentence\": 3,\n      \"text\": \"Another.\",\n      \"source_ids\": []\n    }\n  ],\n  \"issues\": [\n    {\n      \"code\": \"uncited_assertion\",\n      \"line\": 1,\n      \"sentence\": 2,\n      \"marker\": \"\"\n    },\n    {\n      \"code\": \"unknown_id\",\n      \"line\": 1,\n      \"sentence\": 3,\n      \"marker\": \"[99]\"\n    }\n  ],\n  \"factual_sentences\": 3,\n  \"cited_sentences\": 2,\n  \"registered_cited_sentences\": 1,\n  \"reference_count\": 2,\n  \"unknown_count\": 1,\n  \"malformed_count\": 0,\n  \"citation_coverage\": 0.6666666666666666,\n  \"registered_coverage\": 0.3333333333333333,\n  \"broken_citation_rate\": 0.5\n}",
        "bodyLabel": "stdout · actual validation JSON",
        "step": 84
      },
      {
        "title": "Validate an actual writer report",
        "url": "uv run --locked validate-citations --case writer",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"valid\": true,\n  \"claims\": [\n    {\n      \"line\": 11,\n      \"sentence\": 1,\n      \"text\": \"Pricing example assumes fewer trips at congested times.\",\n      \"source_ids\": [\n        1\n      ]\n    },\n    {\n      \"line\": 12,\n      \"sentence\": 1,\n      \"text\": \"Pricing example assumes some drivers change their travel time.\",\n      \"source_ids\": [\n        2\n      ]\n    },\n    {\n      \"line\": 16,\n      \"sentence\": 1,\n      \"text\": \"Transit example considers more frequent service on busy routes.\",\n      \"source_ids\": [\n        3\n      ]\n    },\n    {\n      \"line\": 17,\n      \"sentence\": 1,\n      \"text\": \"Transit example considers shorter waiting times for riders.\",\n      \"source_ids\": [\n        4\n      ]\n    },\n    {\n      \"line\": 21,\n      \"sentence\": 1,\n      \"text\": \"Distribution example considers exemptions for households with limited options.\",\n      \"source_ids\": [\n        6\n      ]\n    },\n    {\n      \"line\": 22,\n      \"sentence\": 1,\n      \"text\": \"Distribution example considers fees affecting low-income drivers.\",\n      \"source_ids\": [\n        5\n      ]\n    }\n  ],\n  \"issues\": [],\n  \"factual_sentences\": 6,\n  \"cited_sentences\": 6,\n  \"registered_cited_sentences\": 6,\n  \"reference_count\": 6,\n  \"unknown_count\": 0,\n  \"malformed_count\": 0,\n  \"citation_coverage\": 1.0,\n  \"registered_coverage\": 1.0,\n  \"broken_citation_rate\": 0.0\n}",
        "bodyLabel": "stdout · actual validation JSON",
        "step": 85
      },
      {
        "title": "Reject a deliberately altered report",
        "url": "uv run --locked validate-citations --case tampered",
        "method": "CLI",
        "status": "Exit 1 · rejected",
        "body": "{\n  \"valid\": false,\n  \"claims\": [\n    {\n      \"line\": 11,\n      \"sentence\": 1,\n      \"text\": \"Pricing example assumes fewer trips at congested times.\",\n      \"source_ids\": []\n    },\n    {\n      \"line\": 12,\n      \"sentence\": 1,\n      \"text\": \"Pricing example assumes some drivers change their travel time.\",\n      \"source_ids\": [\n        2\n      ]\n    },\n    {\n      \"line\": 16,\n      \"sentence\": 1,\n      \"text\": \"Transit example considers more frequent service on busy routes.\",\n      \"source_ids\": [\n        3\n      ]\n    },\n    {\n      \"line\": 17,\n      \"sentence\": 1,\n      \"text\": \"Transit example considers shorter waiting times for riders.\",\n      \"source_ids\": [\n        4\n      ]\n    },\n    {\n      \"line\": 21,\n      \"sentence\": 1,\n      \"text\": \"Distribution example considers exemptions for households with limited options.\",\n      \"source_ids\": [\n        6\n      ]\n    },\n    {\n      \"line\": 22,\n      \"sentence\": 1,\n      \"text\": \"Distribution example considers fees affecting low-income drivers.\",\n      \"source_ids\": [\n        5\n      ]\n    }\n  ],\n  \"issues\": [\n    {\n      \"code\": \"unknown_id\",\n      \"line\": 11,\n      \"sentence\": 1,\n      \"marker\": \"[99]\"\n    },\n    {\n      \"code\": \"source_list_mismatch\",\n      \"line\": 28,\n      \"sentence\": 0,\n      \"marker\": \"\"\n    }\n  ],\n  \"factual_sentences\": 6,\n  \"cited_sentences\": 6,\n  \"registered_cited_sentences\": 5,\n  \"reference_count\": 6,\n  \"unknown_count\": 1,\n  \"malformed_count\": 0,\n  \"citation_coverage\": 1.0,\n  \"registered_coverage\": 0.8333333333333334,\n  \"broken_citation_rate\": 0.16666666666666666\n}",
        "bodyLabel": "stdout · actual validation JSON",
        "step": 86
      },
      {
        "title": "Preserve insufficient evidence",
        "url": "uv run --locked validate-citations --case empty",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"valid\": true,\n  \"claims\": [],\n  \"issues\": [],\n  \"factual_sentences\": 0,\n  \"cited_sentences\": 0,\n  \"registered_cited_sentences\": 0,\n  \"reference_count\": 0,\n  \"unknown_count\": 0,\n  \"malformed_count\": 0,\n  \"citation_coverage\": null,\n  \"registered_coverage\": null,\n  \"broken_citation_rate\": null\n}",
        "bodyLabel": "stdout · actual validation JSON",
        "step": 87
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 24,
      "failures": 0,
      "errors": 0,
      "result": "24 passed, 1 upstream warning",
      "step": 88
    },
    "note": "The example draft yields 2/3 numeric coverage, 1/3 registered coverage and 1/2 broken rate. A real M12 report has six claims and zero broken references; tampering is rejected; insufficiency remains explicit."
  },
  "review": {
    "id": 90,
    "title": "Learning and confidence checklist",
    "description": "Check skills you can reproduce without help.",
    "items": [
      {
        "id": "grammar",
        "label": "I can define a valid numeric citation marker.",
        "step": 20
      },
      {
        "id": "tokens",
        "label": "I can extract malformed and escaped candidates.",
        "step": 22
      },
      {
        "id": "sentences",
        "label": "I can attach trailing citations to their proper claim.",
        "step": 26
      },
      {
        "id": "registry",
        "label": "I can convert prior source records to the actual writer numbering.",
        "step": 37
      },
      {
        "id": "membership",
        "label": "I can reject unknown references.",
        "step": 49
      },
      {
        "id": "coverage",
        "label": "I can calculate numeric and registered coverage separately.",
        "step": 51
      },
      {
        "id": "source",
        "label": "I can detect inconsistent source entries.",
        "step": 46
      },
      {
        "id": "writer",
        "label": "I can validate a real earlier writer report and a tampered version.",
        "step": 58
      },
      {
        "id": "tests",
        "label": "I can run the actual parser and integration tests.",
        "step": 88
      }
    ]
  }
};
