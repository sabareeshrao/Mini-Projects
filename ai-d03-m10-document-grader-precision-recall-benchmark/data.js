globalThis.MINI_PROJECT = {
  "title": "Document Grader Precision and Recall Benchmark",
  "projectId": "ai-d03-m10-document-grader-precision-recall-benchmark",
  "stack": "Python 3.12 · LangChain · Ollama · pytest",
  "files": [
    "pyproject.toml",
    "src/grader_benchmark/__init__.py",
    "fixtures/gold.jsonl",
    "fixtures/predictions.jsonl",
    "src/grader_benchmark/schema.py",
    "src/grader_benchmark/metrics.py",
    "src/grader_benchmark/benchmark.py",
    "src/grader_benchmark/clients.py",
    "src/grader_benchmark/cli.py",
    "tests/test_benchmark.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — document grader precision and recall",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Independently measure relevance predictions, confusion metrics and prediction validity.",
    "mentor": [
      "Evaluate the actual previous batch document relevance grader with 40 manually authored synthetic reference judgments across ten questions. Run an independent scripted fixture to verify confusion arithmetic, measure actual local lexical scoring at two thresholds, review every error and track malformed decisions separately. Optional live inference goes through the real Ollama or expressly permitted hosted SDK.",
      "Python 3.12, uv 0.13.15, actual D03-M04 and D03-M01 packages. D01-M25 metrics prerequisite is still pending; this project implements required binary metrics locally. Labels are assistant-authored provisional judgments, not human-reviewed. Genuine local trained inference and human review remain pending; Ollama connection refused here. API experiments explicitly non-private and opt-in; no actual hosted calls. Browser is a guided static replay."
    ],
    "check": "Why must evaluation labels never be sent to the model?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Document Grader Precision and Recall Benchmark",
      "description": "Evaluate the actual previous batch document relevance grader with 40 manually authored synthetic reference judgments across ten questions. Run an independent scripted fixture to verify confusion arithmetic, measure actual local lexical scoring at two thresholds, review every error and track malformed decisions separately. Optional live inference goes through the real Ollama or expressly permitted hosted SDK.",
      "flow": [
        {
          "label": "40 reference pairs",
          "detail": "Ten questions, four passages each; human review pending"
        },
        {
          "label": "Actual batch grader",
          "detail": "Only question, passage text and stable ID"
        },
        {
          "label": "Align independent decisions",
          "detail": "Stable ID and accepted/missing/invalid status"
        },
        {
          "label": "Confusion matrix",
          "detail": "TP, FP, FN, TN; precision, recall, F1, accuracy"
        },
        {
          "label": "Review and compare",
          "detail": "Error passages; fixture vs lexical vs optional live"
        }
      ],
      "examples": [
        {
          "request": "Scripted fixture",
          "status": "15 TP · 3 FP · 5 FN · 17 TN",
          "body": "83.33% precision; 75% recall; not model performance."
        },
        {
          "request": "Actual local lexical overlap, 0.4",
          "status": "6 TP · 5 FP · 14 FN · 15 TN",
          "body": "54.55% precision; 30% recall."
        },
        {
          "request": "Actual local lexical overlap, 0.65",
          "status": "2 TP · 0 FP · 18 FN · 20 TN",
          "body": "100% precision; 10% recall."
        }
      ],
      "prerequisites": "Python 3.12, uv 0.13.15, actual D03-M04 and D03-M01 packages. D01-M25 metrics prerequisite is still pending; this project implements required binary metrics locally. Labels are assistant-authored provisional judgments, not human-reviewed. Genuine local trained inference and human review remain pending; Ollama connection refused here. API experiments explicitly non-private and opt-in; no actual hosted calls. Browser is a guided static replay.",
      "roadmap": [
        "Install the actual previous grader and adapter.",
        "Author 40 provisional reference pairs and separate scripted decisions.",
        "Validate exact identifier alignment and calculate confusion metrics.",
        "Run the actual grader and audit accepted decisions and errors.",
        "Compare locally computed overlap thresholds; configure optional live models.",
        "Verify fixture counts, parser coverage, label isolation and SDK privacy boundary."
      ],
      "concepts": [
        {
          "name": "Reference judgment",
          "description": "An independently assigned label; this dataset awaits human review."
        },
        {
          "name": "True positive",
          "description": "Relevant passage retained."
        },
        {
          "name": "False positive",
          "description": "Irrelevant passage retained."
        },
        {
          "name": "False negative",
          "description": "Relevant passage discarded."
        },
        {
          "name": "True negative",
          "description": "Irrelevant passage discarded."
        },
        {
          "name": "Precision",
          "description": "TP / (TP + FP), null when undefined."
        },
        {
          "name": "Recall",
          "description": "TP / (TP + FN), null when undefined."
        },
        {
          "name": "Decision coverage",
          "description": "Fraction of predictions actually accepted by the existing parser."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Intermediate · AI 03",
          "Independent RAG grader evaluation."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Strict data, actual runner, metrics."
        ],
        [
          "Framework",
          "Actual LangChain adapter · Ollama",
          "Real earlier document grader; optional live model."
        ],
        [
          "Build tool",
          "uv 0.13.15",
          "Locked sibling prerequisites."
        ],
        [
          "API/protocol",
          "Local loopback or explicit non-private API",
          "No hosted calls executed."
        ],
        [
          "Testing",
          "pytest 8.3.5 · HTTPX MockTransport",
          "Fixture matrix, lexical scores and actual SDK wire."
        ]
      ]
    }
  },
  "steps": [
    {
      "id": 1,
      "title": "Locate the project repository",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate the project repository",
      "mentor": [
        "Start inside the shared repository where the existing document grader and its dependent runtime packages live. This benchmark imports the real grader instead of implementing its own parser."
      ],
      "check": "Why reuse the prior grader?",
      "links": [],
      "command": "pwd",
      "output": "Expected: Mini-Projects repository.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create an independent benchmark project",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create an independent benchmark project",
      "mentor": [
        "Create a separate project to measure relevance classification without changing the prior grader or adaptive graph. Keep benchmark data, model responses and report logic independently reproducible."
      ],
      "check": "Does the benchmark modify the grader?",
      "links": [
        1
      ],
      "command": "mkdir -p ai-d03-m10-document-grader-precision-recall-benchmark/project",
      "output": "Expected: project directory.",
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
        "Enter the new project before creating files. All dependency paths and subsequent terminal commands refer to this location unless otherwise specified in the project tutorial."
      ],
      "check": "Where do dependency paths resolve?",
      "links": [
        2
      ],
      "command": "cd ai-d03-m10-document-grader-precision-recall-benchmark/project",
      "output": "Expected: project working directory.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Check the Python runtime",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check the Python runtime",
      "mentor": [
        "Use the tested Python version shared by the previous agent projects. The existing document grader depends on this runtime and the matching modern LangChain packages."
      ],
      "check": "Which Python family does this benchmark use?",
      "links": [
        3
      ],
      "command": "python --version",
      "output": "Python 3.12.16 (verified).",
      "focus": null,
      "eventId": "step:4"
    },
    {
      "id": 5,
      "title": "Check the package manager",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check the package manager",
      "mentor": [
        "The pinned package manager creates an isolated environment and deterministic dependency lock. It resolves the actual previous lesson packages alongside the new benchmark package and tests."
      ],
      "check": "What does the lock capture?",
      "links": [
        4
      ],
      "command": "uv --version",
      "output": "uv 0.13.15 (verified).",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create the source package",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the source package",
      "mentor": [
        "Create the source package for independently measured relevance decisions, explicit classification metrics, model selection and report construction. Install it as a Python distribution for repeatable evaluation."
      ],
      "check": "Why use a separate installed package?",
      "links": [
        5
      ],
      "command": "mkdir -p src/grader_benchmark",
      "output": "Expected: src/grader_benchmark directory.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create evaluation fixtures",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create evaluation fixtures",
      "mentor": [
        "Separate the manually authored reference judgments from independent scripted fixture outputs. Never include the reference labels or explanations in the payload sent to a model."
      ],
      "check": "Why separate reference judgments from predictions?",
      "links": [
        6
      ],
      "command": "mkdir -p fixtures",
      "output": "Expected: fixtures directory.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Create contract tests",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create contract tests",
      "mentor": [
        "Create automated checks that independently verify the confusion matrix, strict data validation, actual previous grader execution, malformed output coverage and optional model selection boundaries."
      ],
      "check": "Why verify the expected confusion matrix independently?",
      "links": [
        7
      ],
      "command": "mkdir -p tests",
      "output": "Expected: tests directory.",
      "focus": null,
      "eventId": "step:8"
    },
    {
      "id": 9,
      "title": "Create package configuration",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create package configuration",
      "mentor": [
        "Start with empty project metadata. Declare the new package, Python version, existing document grader and its actual local dependencies without duplicating their source in this benchmark."
      ],
      "check": "Which file declares the package?",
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
      "title": "Pin package build tools",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Pin package build tools",
      "mentor": [
        "Use the same tested setuptools version as the previous projects. A matching build tool reduces unrelated changes while the benchmark focuses on measuring relevance classifications."
      ],
      "check": "Which build backend creates the package?",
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
      "title": "Declare distribution and runtime",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"document-grader-benchmark\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"document-grader==0.1.0\", \"switchable-llm==0.1.0\", \"httpx[socks]==0.28.1\"]\n",
      "highlight": [
        [
          5,
          9
        ]
      ],
      "goal": "Declare distribution and runtime",
      "mentor": [
        "Give the project its own distribution name and version. Require Python three point twelve and pin the actual earlier document grader and supporting model SDK interface."
      ],
      "check": "Which dependency owns relevance response validation?",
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
      "title": "Resolve real sibling packages",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"document-grader-benchmark\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"document-grader==0.1.0\", \"switchable-llm==0.1.0\", \"httpx[socks]==0.28.1\"]\n\n[tool.uv.sources]\ndocument-grader = {path = \"../../ai-d03-m04-batch-document-relevance-grader/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\n",
      "highlight": [
        [
          11,
          13
        ]
      ],
      "goal": "Resolve real sibling packages",
      "mentor": [
        "Declare repository relative paths for the dependencies. The previous grader already resolves retrieval and structured output transitively, so use those actual implementations rather than duplicating code."
      ],
      "check": "Why reference sibling packages?",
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
      "title": "Expose CLI and test dependency",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"document-grader-benchmark\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"document-grader==0.1.0\", \"switchable-llm==0.1.0\", \"httpx[socks]==0.28.1\"]\n\n[tool.uv.sources]\ndocument-grader = {path = \"../../ai-d03-m04-batch-document-relevance-grader/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\n\n[project.scripts]\nbenchmark-grader = \"grader_benchmark.cli:main\"\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          15,
          20
        ]
      ],
      "goal": "Expose CLI and test dependency",
      "mentor": [
        "Install a named console command and discover source packages under the usual directory. Pin pytest so the metric and operational relevance checks are reproducible in automation."
      ],
      "check": "How can a learner run the benchmark?",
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
      "title": "Create the Python package",
      "phase": "Package foundations",
      "path": "src/grader_benchmark/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the Python package",
      "mentor": [
        "Add the importable package initializer before implementing reference data and metrics. Its separate version identifies the installed evaluation project independently of the existing relevance grader."
      ],
      "check": "What marks this directory as a Python package?",
      "links": [
        13
      ],
      "command": "touch src/grader_benchmark/__init__.py",
      "output": "Expected: empty src/grader_benchmark/__init__.py created.",
      "focus": null,
      "eventId": "file:src/grader_benchmark/__init__.py"
    },
    {
      "id": 15,
      "title": "Set the benchmark version",
      "phase": "Package foundations",
      "path": "src/grader_benchmark/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Set the benchmark version",
      "mentor": [
        "Expose the benchmark package version for downstream users and installation checks. Evaluation scores are separate data and must never be encoded directly into package version metadata."
      ],
      "check": "Where should the evaluation scores be computed?",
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
      "title": "Create independent reference judgments",
      "phase": "Labeled evaluation data",
      "path": "fixtures/gold.jsonl",
      "snapshot": "",
      "highlight": [],
      "goal": "Create independent reference judgments",
      "mentor": [
        "Author forty synthetic question and passage pairs with explicit relevance judgments and explanations. These are assistant-authored provisional reference judgments requiring human review, not a human-labeled benchmark."
      ],
      "check": "Are these forty judgments human verified?",
      "links": [
        15
      ],
      "command": "touch fixtures/gold.jsonl",
      "output": "Expected: empty fixtures/gold.jsonl created.",
      "focus": null,
      "eventId": "file:fixtures/gold.jsonl"
    },
    {
      "id": 17,
      "title": "Label question 1: What does a cache store in memory",
      "phase": "Labeled evaluation data",
      "path": "fixtures/gold.jsonl",
      "snapshot": "{\"id\": \"P01\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache stores copies of frequently accessed data in fast memory.\", \"relevant\": true, \"reason\": \"Directly identifies the stored data.\"}\n{\"id\": \"P02\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache eviction policy decides which entry to remove when capacity is reached.\", \"relevant\": false, \"reason\": \"Describes eviction rather than what is stored.\"}\n{\"id\": \"P03\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\", \"relevant\": true, \"reason\": \"Paraphrases what is retained.\"}\n{\"id\": \"P04\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A database index maps lookup keys to record locations.\", \"relevant\": false, \"reason\": \"Describes a different structure.\"}\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Label question 1: What does a cache store in memory",
      "mentor": [
        "Author four independent judgments for this question: What does a cache store in memory? Include two helpful passages and two distractors so keyword overlap alone cannot guarantee a correct classification."
      ],
      "check": "Why is pair P04 marked false?",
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
      "title": "Label question 2: How does an embedding represent text",
      "phase": "Labeled evaluation data",
      "path": "fixtures/gold.jsonl",
      "snapshot": "{\"id\": \"P01\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache stores copies of frequently accessed data in fast memory.\", \"relevant\": true, \"reason\": \"Directly identifies the stored data.\"}\n{\"id\": \"P02\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache eviction policy decides which entry to remove when capacity is reached.\", \"relevant\": false, \"reason\": \"Describes eviction rather than what is stored.\"}\n{\"id\": \"P03\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\", \"relevant\": true, \"reason\": \"Paraphrases what is retained.\"}\n{\"id\": \"P04\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A database index maps lookup keys to record locations.\", \"relevant\": false, \"reason\": \"Describes a different structure.\"}\n{\"id\": \"P05\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding model version should be recorded in the index metadata.\", \"relevant\": false, \"reason\": \"Version recording does not explain representation.\"}\n{\"id\": \"P06\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding encodes a sentence as a numerical vector.\", \"relevant\": true, \"reason\": \"Direct numerical representation.\"}\n{\"id\": \"P07\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\", \"relevant\": true, \"reason\": \"Equivalent semantic vector description.\"}\n{\"id\": \"P08\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding search service returns a list of document identifiers.\", \"relevant\": false, \"reason\": \"Search return values are not text representation.\"}\n",
      "highlight": [
        [
          5,
          8
        ]
      ],
      "goal": "Label question 2: How does an embedding represent text",
      "mentor": [
        "Author four independent judgments for this question: How does an embedding represent text? Include two helpful passages and two distractors so keyword overlap alone cannot guarantee a correct classification."
      ],
      "check": "Why is pair P08 marked false?",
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
      "title": "Label question 3: Why must the query embedding use the same model as the index",
      "phase": "Labeled evaluation data",
      "path": "fixtures/gold.jsonl",
      "snapshot": "{\"id\": \"P01\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache stores copies of frequently accessed data in fast memory.\", \"relevant\": true, \"reason\": \"Directly identifies the stored data.\"}\n{\"id\": \"P02\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache eviction policy decides which entry to remove when capacity is reached.\", \"relevant\": false, \"reason\": \"Describes eviction rather than what is stored.\"}\n{\"id\": \"P03\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\", \"relevant\": true, \"reason\": \"Paraphrases what is retained.\"}\n{\"id\": \"P04\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A database index maps lookup keys to record locations.\", \"relevant\": false, \"reason\": \"Describes a different structure.\"}\n{\"id\": \"P05\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding model version should be recorded in the index metadata.\", \"relevant\": false, \"reason\": \"Version recording does not explain representation.\"}\n{\"id\": \"P06\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding encodes a sentence as a numerical vector.\", \"relevant\": true, \"reason\": \"Direct numerical representation.\"}\n{\"id\": \"P07\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\", \"relevant\": true, \"reason\": \"Equivalent semantic vector description.\"}\n{\"id\": \"P08\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding search service returns a list of document identifiers.\", \"relevant\": false, \"reason\": \"Search return values are not text representation.\"}\n{\"id\": \"P09\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\", \"relevant\": true, \"reason\": \"Explains the comparable geometry.\"}\n{\"id\": \"P10\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"The generation model writes the final answer after retrieval.\", \"relevant\": false, \"reason\": \"Generation model is unrelated to embedding compatibility.\"}\n{\"id\": \"P11\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\", \"relevant\": true, \"reason\": \"Explains prevention of incompatible vector comparisons.\"}\n{\"id\": \"P12\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"A query embedding is produced whenever a user submits text.\", \"relevant\": false, \"reason\": \"Does not explain model compatibility.\"}\n",
      "highlight": [
        [
          9,
          12
        ]
      ],
      "goal": "Label question 3: Why must the query embedding use the same model as the index",
      "mentor": [
        "Author four independent judgments for this question: Why must the query embedding use the same model as the index? Include two helpful passages and two distractors so keyword overlap alone cannot guarantee a correct classification."
      ],
      "check": "Why is pair P12 marked false?",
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
      "title": "Label question 4: How does a page reference identify the origin of a retrieved passage",
      "phase": "Labeled evaluation data",
      "path": "fixtures/gold.jsonl",
      "snapshot": "{\"id\": \"P01\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache stores copies of frequently accessed data in fast memory.\", \"relevant\": true, \"reason\": \"Directly identifies the stored data.\"}\n{\"id\": \"P02\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache eviction policy decides which entry to remove when capacity is reached.\", \"relevant\": false, \"reason\": \"Describes eviction rather than what is stored.\"}\n{\"id\": \"P03\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\", \"relevant\": true, \"reason\": \"Paraphrases what is retained.\"}\n{\"id\": \"P04\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A database index maps lookup keys to record locations.\", \"relevant\": false, \"reason\": \"Describes a different structure.\"}\n{\"id\": \"P05\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding model version should be recorded in the index metadata.\", \"relevant\": false, \"reason\": \"Version recording does not explain representation.\"}\n{\"id\": \"P06\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding encodes a sentence as a numerical vector.\", \"relevant\": true, \"reason\": \"Direct numerical representation.\"}\n{\"id\": \"P07\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\", \"relevant\": true, \"reason\": \"Equivalent semantic vector description.\"}\n{\"id\": \"P08\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding search service returns a list of document identifiers.\", \"relevant\": false, \"reason\": \"Search return values are not text representation.\"}\n{\"id\": \"P09\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\", \"relevant\": true, \"reason\": \"Explains the comparable geometry.\"}\n{\"id\": \"P10\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"The generation model writes the final answer after retrieval.\", \"relevant\": false, \"reason\": \"Generation model is unrelated to embedding compatibility.\"}\n{\"id\": \"P11\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\", \"relevant\": true, \"reason\": \"Explains prevention of incompatible vector comparisons.\"}\n{\"id\": \"P12\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"A query embedding is produced whenever a user submits text.\", \"relevant\": false, \"reason\": \"Does not explain model compatibility.\"}\n{\"id\": \"P13\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page cache retains recently viewed website responses.\", \"relevant\": false, \"reason\": \"Unrelated use of page and cache.\"}\n{\"id\": \"P14\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"The citation records the source document filename and page number.\", \"relevant\": true, \"reason\": \"Identifies document and location.\"}\n{\"id\": \"P15\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\", \"relevant\": true, \"reason\": \"Explains provenance carried with the passage.\"}\n{\"id\": \"P16\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page reference can be displayed in a smaller font.\", \"relevant\": false, \"reason\": \"Formatting does not identify the source.\"}\n",
      "highlight": [
        [
          13,
          16
        ]
      ],
      "goal": "Label question 4: How does a page reference identify the origin of a retrieved passage",
      "mentor": [
        "Author four independent judgments for this question: How does a page reference identify the origin of a retrieved passage? Include two helpful passages and two distractors so keyword overlap alone cannot guarantee a correct classification."
      ],
      "check": "Why is pair P16 marked false?",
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
      "title": "Label question 5: How does vector search choose similar documents",
      "phase": "Labeled evaluation data",
      "path": "fixtures/gold.jsonl",
      "snapshot": "{\"id\": \"P01\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache stores copies of frequently accessed data in fast memory.\", \"relevant\": true, \"reason\": \"Directly identifies the stored data.\"}\n{\"id\": \"P02\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache eviction policy decides which entry to remove when capacity is reached.\", \"relevant\": false, \"reason\": \"Describes eviction rather than what is stored.\"}\n{\"id\": \"P03\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\", \"relevant\": true, \"reason\": \"Paraphrases what is retained.\"}\n{\"id\": \"P04\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A database index maps lookup keys to record locations.\", \"relevant\": false, \"reason\": \"Describes a different structure.\"}\n{\"id\": \"P05\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding model version should be recorded in the index metadata.\", \"relevant\": false, \"reason\": \"Version recording does not explain representation.\"}\n{\"id\": \"P06\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding encodes a sentence as a numerical vector.\", \"relevant\": true, \"reason\": \"Direct numerical representation.\"}\n{\"id\": \"P07\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\", \"relevant\": true, \"reason\": \"Equivalent semantic vector description.\"}\n{\"id\": \"P08\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding search service returns a list of document identifiers.\", \"relevant\": false, \"reason\": \"Search return values are not text representation.\"}\n{\"id\": \"P09\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\", \"relevant\": true, \"reason\": \"Explains the comparable geometry.\"}\n{\"id\": \"P10\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"The generation model writes the final answer after retrieval.\", \"relevant\": false, \"reason\": \"Generation model is unrelated to embedding compatibility.\"}\n{\"id\": \"P11\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\", \"relevant\": true, \"reason\": \"Explains prevention of incompatible vector comparisons.\"}\n{\"id\": \"P12\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"A query embedding is produced whenever a user submits text.\", \"relevant\": false, \"reason\": \"Does not explain model compatibility.\"}\n{\"id\": \"P13\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page cache retains recently viewed website responses.\", \"relevant\": false, \"reason\": \"Unrelated use of page and cache.\"}\n{\"id\": \"P14\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"The citation records the source document filename and page number.\", \"relevant\": true, \"reason\": \"Identifies document and location.\"}\n{\"id\": \"P15\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\", \"relevant\": true, \"reason\": \"Explains provenance carried with the passage.\"}\n{\"id\": \"P16\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page reference can be displayed in a smaller font.\", \"relevant\": false, \"reason\": \"Formatting does not identify the source.\"}\n{\"id\": \"P17\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search ranks candidate documents by cosine similarity to the query vector.\", \"relevant\": true, \"reason\": \"Describes similarity ranking.\"}\n{\"id\": \"P18\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search can persist a collection on disk.\", \"relevant\": false, \"reason\": \"Storage is unrelated to ranking.\"}\n{\"id\": \"P19\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"A nearest-neighbor lookup selects passages close to the request representation.\", \"relevant\": true, \"reason\": \"Paraphrases nearest-neighbor selection.\"}\n{\"id\": \"P20\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Documents are assigned unique identifiers before ingestion.\", \"relevant\": false, \"reason\": \"Identifiers alone do not select similar documents.\"}\n",
      "highlight": [
        [
          17,
          20
        ]
      ],
      "goal": "Label question 5: How does vector search choose similar documents",
      "mentor": [
        "Author four independent judgments for this question: How does vector search choose similar documents? Include two helpful passages and two distractors so keyword overlap alone cannot guarantee a correct classification."
      ],
      "check": "Why is pair P20 marked false?",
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
      "title": "Label question 6: How do backup copies help recover accidentally deleted data",
      "phase": "Labeled evaluation data",
      "path": "fixtures/gold.jsonl",
      "snapshot": "{\"id\": \"P01\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache stores copies of frequently accessed data in fast memory.\", \"relevant\": true, \"reason\": \"Directly identifies the stored data.\"}\n{\"id\": \"P02\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache eviction policy decides which entry to remove when capacity is reached.\", \"relevant\": false, \"reason\": \"Describes eviction rather than what is stored.\"}\n{\"id\": \"P03\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\", \"relevant\": true, \"reason\": \"Paraphrases what is retained.\"}\n{\"id\": \"P04\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A database index maps lookup keys to record locations.\", \"relevant\": false, \"reason\": \"Describes a different structure.\"}\n{\"id\": \"P05\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding model version should be recorded in the index metadata.\", \"relevant\": false, \"reason\": \"Version recording does not explain representation.\"}\n{\"id\": \"P06\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding encodes a sentence as a numerical vector.\", \"relevant\": true, \"reason\": \"Direct numerical representation.\"}\n{\"id\": \"P07\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\", \"relevant\": true, \"reason\": \"Equivalent semantic vector description.\"}\n{\"id\": \"P08\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding search service returns a list of document identifiers.\", \"relevant\": false, \"reason\": \"Search return values are not text representation.\"}\n{\"id\": \"P09\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\", \"relevant\": true, \"reason\": \"Explains the comparable geometry.\"}\n{\"id\": \"P10\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"The generation model writes the final answer after retrieval.\", \"relevant\": false, \"reason\": \"Generation model is unrelated to embedding compatibility.\"}\n{\"id\": \"P11\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\", \"relevant\": true, \"reason\": \"Explains prevention of incompatible vector comparisons.\"}\n{\"id\": \"P12\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"A query embedding is produced whenever a user submits text.\", \"relevant\": false, \"reason\": \"Does not explain model compatibility.\"}\n{\"id\": \"P13\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page cache retains recently viewed website responses.\", \"relevant\": false, \"reason\": \"Unrelated use of page and cache.\"}\n{\"id\": \"P14\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"The citation records the source document filename and page number.\", \"relevant\": true, \"reason\": \"Identifies document and location.\"}\n{\"id\": \"P15\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\", \"relevant\": true, \"reason\": \"Explains provenance carried with the passage.\"}\n{\"id\": \"P16\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page reference can be displayed in a smaller font.\", \"relevant\": false, \"reason\": \"Formatting does not identify the source.\"}\n{\"id\": \"P17\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search ranks candidate documents by cosine similarity to the query vector.\", \"relevant\": true, \"reason\": \"Describes similarity ranking.\"}\n{\"id\": \"P18\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search can persist a collection on disk.\", \"relevant\": false, \"reason\": \"Storage is unrelated to ranking.\"}\n{\"id\": \"P19\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"A nearest-neighbor lookup selects passages close to the request representation.\", \"relevant\": true, \"reason\": \"Paraphrases nearest-neighbor selection.\"}\n{\"id\": \"P20\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Documents are assigned unique identifiers before ingestion.\", \"relevant\": false, \"reason\": \"Identifiers alone do not select similar documents.\"}\n{\"id\": \"P21\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"A backup can be encrypted before it is uploaded to storage.\", \"relevant\": false, \"reason\": \"Encryption does not explain recovery.\"}\n{\"id\": \"P22\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"Restore the deleted file from a previously saved copy.\", \"relevant\": true, \"reason\": \"Direct recovery procedure.\"}\n{\"id\": \"P23\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"Surge protection helps equipment survive sudden voltage changes.\", \"relevant\": false, \"reason\": \"Unrelated recovery mechanism.\"}\n{\"id\": \"P24\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"A snapshot preserves an earlier version that can be reinstated after a loss.\", \"relevant\": true, \"reason\": \"Explains recovery using retained versions.\"}\n",
      "highlight": [
        [
          21,
          24
        ]
      ],
      "goal": "Label question 6: How do backup copies help recover accidentally deleted data",
      "mentor": [
        "Author four independent judgments for this question: How do backup copies help recover accidentally deleted data? Include two helpful passages and two distractors so keyword overlap alone cannot guarantee a correct classification."
      ],
      "check": "Why is pair P24 marked true?",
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
      "title": "Label question 7: When should a factual RAG agent refuse to answer",
      "phase": "Labeled evaluation data",
      "path": "fixtures/gold.jsonl",
      "snapshot": "{\"id\": \"P01\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache stores copies of frequently accessed data in fast memory.\", \"relevant\": true, \"reason\": \"Directly identifies the stored data.\"}\n{\"id\": \"P02\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache eviction policy decides which entry to remove when capacity is reached.\", \"relevant\": false, \"reason\": \"Describes eviction rather than what is stored.\"}\n{\"id\": \"P03\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\", \"relevant\": true, \"reason\": \"Paraphrases what is retained.\"}\n{\"id\": \"P04\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A database index maps lookup keys to record locations.\", \"relevant\": false, \"reason\": \"Describes a different structure.\"}\n{\"id\": \"P05\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding model version should be recorded in the index metadata.\", \"relevant\": false, \"reason\": \"Version recording does not explain representation.\"}\n{\"id\": \"P06\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding encodes a sentence as a numerical vector.\", \"relevant\": true, \"reason\": \"Direct numerical representation.\"}\n{\"id\": \"P07\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\", \"relevant\": true, \"reason\": \"Equivalent semantic vector description.\"}\n{\"id\": \"P08\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding search service returns a list of document identifiers.\", \"relevant\": false, \"reason\": \"Search return values are not text representation.\"}\n{\"id\": \"P09\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\", \"relevant\": true, \"reason\": \"Explains the comparable geometry.\"}\n{\"id\": \"P10\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"The generation model writes the final answer after retrieval.\", \"relevant\": false, \"reason\": \"Generation model is unrelated to embedding compatibility.\"}\n{\"id\": \"P11\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\", \"relevant\": true, \"reason\": \"Explains prevention of incompatible vector comparisons.\"}\n{\"id\": \"P12\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"A query embedding is produced whenever a user submits text.\", \"relevant\": false, \"reason\": \"Does not explain model compatibility.\"}\n{\"id\": \"P13\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page cache retains recently viewed website responses.\", \"relevant\": false, \"reason\": \"Unrelated use of page and cache.\"}\n{\"id\": \"P14\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"The citation records the source document filename and page number.\", \"relevant\": true, \"reason\": \"Identifies document and location.\"}\n{\"id\": \"P15\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\", \"relevant\": true, \"reason\": \"Explains provenance carried with the passage.\"}\n{\"id\": \"P16\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page reference can be displayed in a smaller font.\", \"relevant\": false, \"reason\": \"Formatting does not identify the source.\"}\n{\"id\": \"P17\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search ranks candidate documents by cosine similarity to the query vector.\", \"relevant\": true, \"reason\": \"Describes similarity ranking.\"}\n{\"id\": \"P18\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search can persist a collection on disk.\", \"relevant\": false, \"reason\": \"Storage is unrelated to ranking.\"}\n{\"id\": \"P19\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"A nearest-neighbor lookup selects passages close to the request representation.\", \"relevant\": true, \"reason\": \"Paraphrases nearest-neighbor selection.\"}\n{\"id\": \"P20\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Documents are assigned unique identifiers before ingestion.\", \"relevant\": false, \"reason\": \"Identifiers alone do not select similar documents.\"}\n{\"id\": \"P21\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"A backup can be encrypted before it is uploaded to storage.\", \"relevant\": false, \"reason\": \"Encryption does not explain recovery.\"}\n{\"id\": \"P22\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"Restore the deleted file from a previously saved copy.\", \"relevant\": true, \"reason\": \"Direct recovery procedure.\"}\n{\"id\": \"P23\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"Surge protection helps equipment survive sudden voltage changes.\", \"relevant\": false, \"reason\": \"Unrelated recovery mechanism.\"}\n{\"id\": \"P24\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"A snapshot preserves an earlier version that can be reinstated after a loss.\", \"relevant\": true, \"reason\": \"Explains recovery using retained versions.\"}\n{\"id\": \"P25\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"Refuse when the retrieved passages do not contain sufficient evidence for the requested facts.\", \"relevant\": true, \"reason\": \"States the evidence condition.\"}\n{\"id\": \"P26\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"The factual RAG agent can run a route classifier before retrieving passages.\", \"relevant\": false, \"reason\": \"Routing alone does not define refusal.\"}\n{\"id\": \"P27\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"If the remaining sources cannot substantiate an answer, abstain rather than invent details.\", \"relevant\": true, \"reason\": \"Paraphrases evidence-based refusal.\"}\n{\"id\": \"P28\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"A RAG agent may explain how its index was built.\", \"relevant\": false, \"reason\": \"Describes possible subject matter, not refusal criteria.\"}\n",
      "highlight": [
        [
          25,
          28
        ]
      ],
      "goal": "Label question 7: When should a factual RAG agent refuse to answer",
      "mentor": [
        "Author four independent judgments for this question: When should a factual RAG agent refuse to answer? Include two helpful passages and two distractors so keyword overlap alone cannot guarantee a correct classification."
      ],
      "check": "Why is pair P28 marked false?",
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
      "title": "Label question 8: When may an agent send a query to web search",
      "phase": "Labeled evaluation data",
      "path": "fixtures/gold.jsonl",
      "snapshot": "{\"id\": \"P01\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache stores copies of frequently accessed data in fast memory.\", \"relevant\": true, \"reason\": \"Directly identifies the stored data.\"}\n{\"id\": \"P02\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache eviction policy decides which entry to remove when capacity is reached.\", \"relevant\": false, \"reason\": \"Describes eviction rather than what is stored.\"}\n{\"id\": \"P03\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\", \"relevant\": true, \"reason\": \"Paraphrases what is retained.\"}\n{\"id\": \"P04\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A database index maps lookup keys to record locations.\", \"relevant\": false, \"reason\": \"Describes a different structure.\"}\n{\"id\": \"P05\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding model version should be recorded in the index metadata.\", \"relevant\": false, \"reason\": \"Version recording does not explain representation.\"}\n{\"id\": \"P06\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding encodes a sentence as a numerical vector.\", \"relevant\": true, \"reason\": \"Direct numerical representation.\"}\n{\"id\": \"P07\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\", \"relevant\": true, \"reason\": \"Equivalent semantic vector description.\"}\n{\"id\": \"P08\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding search service returns a list of document identifiers.\", \"relevant\": false, \"reason\": \"Search return values are not text representation.\"}\n{\"id\": \"P09\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\", \"relevant\": true, \"reason\": \"Explains the comparable geometry.\"}\n{\"id\": \"P10\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"The generation model writes the final answer after retrieval.\", \"relevant\": false, \"reason\": \"Generation model is unrelated to embedding compatibility.\"}\n{\"id\": \"P11\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\", \"relevant\": true, \"reason\": \"Explains prevention of incompatible vector comparisons.\"}\n{\"id\": \"P12\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"A query embedding is produced whenever a user submits text.\", \"relevant\": false, \"reason\": \"Does not explain model compatibility.\"}\n{\"id\": \"P13\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page cache retains recently viewed website responses.\", \"relevant\": false, \"reason\": \"Unrelated use of page and cache.\"}\n{\"id\": \"P14\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"The citation records the source document filename and page number.\", \"relevant\": true, \"reason\": \"Identifies document and location.\"}\n{\"id\": \"P15\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\", \"relevant\": true, \"reason\": \"Explains provenance carried with the passage.\"}\n{\"id\": \"P16\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page reference can be displayed in a smaller font.\", \"relevant\": false, \"reason\": \"Formatting does not identify the source.\"}\n{\"id\": \"P17\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search ranks candidate documents by cosine similarity to the query vector.\", \"relevant\": true, \"reason\": \"Describes similarity ranking.\"}\n{\"id\": \"P18\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search can persist a collection on disk.\", \"relevant\": false, \"reason\": \"Storage is unrelated to ranking.\"}\n{\"id\": \"P19\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"A nearest-neighbor lookup selects passages close to the request representation.\", \"relevant\": true, \"reason\": \"Paraphrases nearest-neighbor selection.\"}\n{\"id\": \"P20\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Documents are assigned unique identifiers before ingestion.\", \"relevant\": false, \"reason\": \"Identifiers alone do not select similar documents.\"}\n{\"id\": \"P21\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"A backup can be encrypted before it is uploaded to storage.\", \"relevant\": false, \"reason\": \"Encryption does not explain recovery.\"}\n{\"id\": \"P22\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"Restore the deleted file from a previously saved copy.\", \"relevant\": true, \"reason\": \"Direct recovery procedure.\"}\n{\"id\": \"P23\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"Surge protection helps equipment survive sudden voltage changes.\", \"relevant\": false, \"reason\": \"Unrelated recovery mechanism.\"}\n{\"id\": \"P24\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"A snapshot preserves an earlier version that can be reinstated after a loss.\", \"relevant\": true, \"reason\": \"Explains recovery using retained versions.\"}\n{\"id\": \"P25\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"Refuse when the retrieved passages do not contain sufficient evidence for the requested facts.\", \"relevant\": true, \"reason\": \"States the evidence condition.\"}\n{\"id\": \"P26\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"The factual RAG agent can run a route classifier before retrieving passages.\", \"relevant\": false, \"reason\": \"Routing alone does not define refusal.\"}\n{\"id\": \"P27\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"If the remaining sources cannot substantiate an answer, abstain rather than invent details.\", \"relevant\": true, \"reason\": \"Paraphrases evidence-based refusal.\"}\n{\"id\": \"P28\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"A RAG agent may explain how its index was built.\", \"relevant\": false, \"reason\": \"Describes possible subject matter, not refusal criteria.\"}\n{\"id\": \"P29\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"A web search recommendation is only a routing suggestion, not permission.\", \"relevant\": true, \"reason\": \"Clarifies the recommendation is insufficient.\"}\n{\"id\": \"P30\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"A web search result may contain a title and URL.\", \"relevant\": false, \"reason\": \"Describes response fields.\"}\n{\"id\": \"P31\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"A web request requires explicit authorization and a query that passes the privacy gate.\", \"relevant\": true, \"reason\": \"States authorization and sanitization conditions.\"}\n{\"id\": \"P32\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"The agent can always retrieve passages from its local index.\", \"relevant\": false, \"reason\": \"Local retrieval does not authorize web search.\"}\n",
      "highlight": [
        [
          29,
          32
        ]
      ],
      "goal": "Label question 8: When may an agent send a query to web search",
      "mentor": [
        "Author four independent judgments for this question: When may an agent send a query to web search? Include two helpful passages and two distractors so keyword overlap alone cannot guarantee a correct classification."
      ],
      "check": "Why is pair P32 marked false?",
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
      "title": "Label question 9: How does a relevance grader differ from grounding",
      "phase": "Labeled evaluation data",
      "path": "fixtures/gold.jsonl",
      "snapshot": "{\"id\": \"P01\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache stores copies of frequently accessed data in fast memory.\", \"relevant\": true, \"reason\": \"Directly identifies the stored data.\"}\n{\"id\": \"P02\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache eviction policy decides which entry to remove when capacity is reached.\", \"relevant\": false, \"reason\": \"Describes eviction rather than what is stored.\"}\n{\"id\": \"P03\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\", \"relevant\": true, \"reason\": \"Paraphrases what is retained.\"}\n{\"id\": \"P04\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A database index maps lookup keys to record locations.\", \"relevant\": false, \"reason\": \"Describes a different structure.\"}\n{\"id\": \"P05\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding model version should be recorded in the index metadata.\", \"relevant\": false, \"reason\": \"Version recording does not explain representation.\"}\n{\"id\": \"P06\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding encodes a sentence as a numerical vector.\", \"relevant\": true, \"reason\": \"Direct numerical representation.\"}\n{\"id\": \"P07\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\", \"relevant\": true, \"reason\": \"Equivalent semantic vector description.\"}\n{\"id\": \"P08\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding search service returns a list of document identifiers.\", \"relevant\": false, \"reason\": \"Search return values are not text representation.\"}\n{\"id\": \"P09\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\", \"relevant\": true, \"reason\": \"Explains the comparable geometry.\"}\n{\"id\": \"P10\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"The generation model writes the final answer after retrieval.\", \"relevant\": false, \"reason\": \"Generation model is unrelated to embedding compatibility.\"}\n{\"id\": \"P11\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\", \"relevant\": true, \"reason\": \"Explains prevention of incompatible vector comparisons.\"}\n{\"id\": \"P12\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"A query embedding is produced whenever a user submits text.\", \"relevant\": false, \"reason\": \"Does not explain model compatibility.\"}\n{\"id\": \"P13\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page cache retains recently viewed website responses.\", \"relevant\": false, \"reason\": \"Unrelated use of page and cache.\"}\n{\"id\": \"P14\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"The citation records the source document filename and page number.\", \"relevant\": true, \"reason\": \"Identifies document and location.\"}\n{\"id\": \"P15\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\", \"relevant\": true, \"reason\": \"Explains provenance carried with the passage.\"}\n{\"id\": \"P16\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page reference can be displayed in a smaller font.\", \"relevant\": false, \"reason\": \"Formatting does not identify the source.\"}\n{\"id\": \"P17\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search ranks candidate documents by cosine similarity to the query vector.\", \"relevant\": true, \"reason\": \"Describes similarity ranking.\"}\n{\"id\": \"P18\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search can persist a collection on disk.\", \"relevant\": false, \"reason\": \"Storage is unrelated to ranking.\"}\n{\"id\": \"P19\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"A nearest-neighbor lookup selects passages close to the request representation.\", \"relevant\": true, \"reason\": \"Paraphrases nearest-neighbor selection.\"}\n{\"id\": \"P20\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Documents are assigned unique identifiers before ingestion.\", \"relevant\": false, \"reason\": \"Identifiers alone do not select similar documents.\"}\n{\"id\": \"P21\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"A backup can be encrypted before it is uploaded to storage.\", \"relevant\": false, \"reason\": \"Encryption does not explain recovery.\"}\n{\"id\": \"P22\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"Restore the deleted file from a previously saved copy.\", \"relevant\": true, \"reason\": \"Direct recovery procedure.\"}\n{\"id\": \"P23\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"Surge protection helps equipment survive sudden voltage changes.\", \"relevant\": false, \"reason\": \"Unrelated recovery mechanism.\"}\n{\"id\": \"P24\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"A snapshot preserves an earlier version that can be reinstated after a loss.\", \"relevant\": true, \"reason\": \"Explains recovery using retained versions.\"}\n{\"id\": \"P25\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"Refuse when the retrieved passages do not contain sufficient evidence for the requested facts.\", \"relevant\": true, \"reason\": \"States the evidence condition.\"}\n{\"id\": \"P26\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"The factual RAG agent can run a route classifier before retrieving passages.\", \"relevant\": false, \"reason\": \"Routing alone does not define refusal.\"}\n{\"id\": \"P27\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"If the remaining sources cannot substantiate an answer, abstain rather than invent details.\", \"relevant\": true, \"reason\": \"Paraphrases evidence-based refusal.\"}\n{\"id\": \"P28\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"A RAG agent may explain how its index was built.\", \"relevant\": false, \"reason\": \"Describes possible subject matter, not refusal criteria.\"}\n{\"id\": \"P29\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"A web search recommendation is only a routing suggestion, not permission.\", \"relevant\": true, \"reason\": \"Clarifies the recommendation is insufficient.\"}\n{\"id\": \"P30\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"A web search result may contain a title and URL.\", \"relevant\": false, \"reason\": \"Describes response fields.\"}\n{\"id\": \"P31\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"A web request requires explicit authorization and a query that passes the privacy gate.\", \"relevant\": true, \"reason\": \"States authorization and sanitization conditions.\"}\n{\"id\": \"P32\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"The agent can always retrieve passages from its local index.\", \"relevant\": false, \"reason\": \"Local retrieval does not authorize web search.\"}\n{\"id\": \"P33\", \"question\": \"How does a relevance grader differ from grounding?\", \"chunk\": \"A relevance grader judges whether a passage helps answer the question; grounding checks whether an answer's claims have evidence.\", \"relevant\": true, \"reason\": \"Direct comparison.\"}\n{\"id\": \"P34\", \"question\": \"How does a relevance grader differ from grounding?\", \"chunk\": \"A relevance grader may receive four passages in one request.\", \"relevant\": false, \"reason\": \"Batching does not distinguish the concepts.\"}\n{\"id\": \"P35\", \"question\": \"How does a relevance grader differ from grounding?\", \"chunk\": \"Grounding compares the proposed assertion to source facts, while relevance filters candidate evidence before drafting.\", \"relevant\": true, \"reason\": \"Explains different objects of judgment.\"}\n{\"id\": \"P36\", \"question\": \"How does a relevance grader differ from grounding?\", \"chunk\": \"An embedding vector is used for retrieval.\", \"relevant\": false, \"reason\": \"Does not compare relevance and grounding.\"}\n",
      "highlight": [
        [
          33,
          36
        ]
      ],
      "goal": "Label question 9: How does a relevance grader differ from grounding",
      "mentor": [
        "Author four independent judgments for this question: How does a relevance grader differ from grounding? Include two helpful passages and two distractors so keyword overlap alone cannot guarantee a correct classification."
      ],
      "check": "Why is pair P36 marked false?",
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
      "title": "Label question 10: What should a RAG usefulness judge evaluate",
      "phase": "Labeled evaluation data",
      "path": "fixtures/gold.jsonl",
      "snapshot": "{\"id\": \"P01\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache stores copies of frequently accessed data in fast memory.\", \"relevant\": true, \"reason\": \"Directly identifies the stored data.\"}\n{\"id\": \"P02\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache eviction policy decides which entry to remove when capacity is reached.\", \"relevant\": false, \"reason\": \"Describes eviction rather than what is stored.\"}\n{\"id\": \"P03\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\", \"relevant\": true, \"reason\": \"Paraphrases what is retained.\"}\n{\"id\": \"P04\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A database index maps lookup keys to record locations.\", \"relevant\": false, \"reason\": \"Describes a different structure.\"}\n{\"id\": \"P05\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding model version should be recorded in the index metadata.\", \"relevant\": false, \"reason\": \"Version recording does not explain representation.\"}\n{\"id\": \"P06\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding encodes a sentence as a numerical vector.\", \"relevant\": true, \"reason\": \"Direct numerical representation.\"}\n{\"id\": \"P07\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\", \"relevant\": true, \"reason\": \"Equivalent semantic vector description.\"}\n{\"id\": \"P08\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding search service returns a list of document identifiers.\", \"relevant\": false, \"reason\": \"Search return values are not text representation.\"}\n{\"id\": \"P09\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\", \"relevant\": true, \"reason\": \"Explains the comparable geometry.\"}\n{\"id\": \"P10\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"The generation model writes the final answer after retrieval.\", \"relevant\": false, \"reason\": \"Generation model is unrelated to embedding compatibility.\"}\n{\"id\": \"P11\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\", \"relevant\": true, \"reason\": \"Explains prevention of incompatible vector comparisons.\"}\n{\"id\": \"P12\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"A query embedding is produced whenever a user submits text.\", \"relevant\": false, \"reason\": \"Does not explain model compatibility.\"}\n{\"id\": \"P13\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page cache retains recently viewed website responses.\", \"relevant\": false, \"reason\": \"Unrelated use of page and cache.\"}\n{\"id\": \"P14\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"The citation records the source document filename and page number.\", \"relevant\": true, \"reason\": \"Identifies document and location.\"}\n{\"id\": \"P15\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\", \"relevant\": true, \"reason\": \"Explains provenance carried with the passage.\"}\n{\"id\": \"P16\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page reference can be displayed in a smaller font.\", \"relevant\": false, \"reason\": \"Formatting does not identify the source.\"}\n{\"id\": \"P17\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search ranks candidate documents by cosine similarity to the query vector.\", \"relevant\": true, \"reason\": \"Describes similarity ranking.\"}\n{\"id\": \"P18\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search can persist a collection on disk.\", \"relevant\": false, \"reason\": \"Storage is unrelated to ranking.\"}\n{\"id\": \"P19\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"A nearest-neighbor lookup selects passages close to the request representation.\", \"relevant\": true, \"reason\": \"Paraphrases nearest-neighbor selection.\"}\n{\"id\": \"P20\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Documents are assigned unique identifiers before ingestion.\", \"relevant\": false, \"reason\": \"Identifiers alone do not select similar documents.\"}\n{\"id\": \"P21\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"A backup can be encrypted before it is uploaded to storage.\", \"relevant\": false, \"reason\": \"Encryption does not explain recovery.\"}\n{\"id\": \"P22\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"Restore the deleted file from a previously saved copy.\", \"relevant\": true, \"reason\": \"Direct recovery procedure.\"}\n{\"id\": \"P23\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"Surge protection helps equipment survive sudden voltage changes.\", \"relevant\": false, \"reason\": \"Unrelated recovery mechanism.\"}\n{\"id\": \"P24\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"A snapshot preserves an earlier version that can be reinstated after a loss.\", \"relevant\": true, \"reason\": \"Explains recovery using retained versions.\"}\n{\"id\": \"P25\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"Refuse when the retrieved passages do not contain sufficient evidence for the requested facts.\", \"relevant\": true, \"reason\": \"States the evidence condition.\"}\n{\"id\": \"P26\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"The factual RAG agent can run a route classifier before retrieving passages.\", \"relevant\": false, \"reason\": \"Routing alone does not define refusal.\"}\n{\"id\": \"P27\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"If the remaining sources cannot substantiate an answer, abstain rather than invent details.\", \"relevant\": true, \"reason\": \"Paraphrases evidence-based refusal.\"}\n{\"id\": \"P28\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"A RAG agent may explain how its index was built.\", \"relevant\": false, \"reason\": \"Describes possible subject matter, not refusal criteria.\"}\n{\"id\": \"P29\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"A web search recommendation is only a routing suggestion, not permission.\", \"relevant\": true, \"reason\": \"Clarifies the recommendation is insufficient.\"}\n{\"id\": \"P30\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"A web search result may contain a title and URL.\", \"relevant\": false, \"reason\": \"Describes response fields.\"}\n{\"id\": \"P31\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"A web request requires explicit authorization and a query that passes the privacy gate.\", \"relevant\": true, \"reason\": \"States authorization and sanitization conditions.\"}\n{\"id\": \"P32\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"The agent can always retrieve passages from its local index.\", \"relevant\": false, \"reason\": \"Local retrieval does not authorize web search.\"}\n{\"id\": \"P33\", \"question\": \"How does a relevance grader differ from grounding?\", \"chunk\": \"A relevance grader judges whether a passage helps answer the question; grounding checks whether an answer's claims have evidence.\", \"relevant\": true, \"reason\": \"Direct comparison.\"}\n{\"id\": \"P34\", \"question\": \"How does a relevance grader differ from grounding?\", \"chunk\": \"A relevance grader may receive four passages in one request.\", \"relevant\": false, \"reason\": \"Batching does not distinguish the concepts.\"}\n{\"id\": \"P35\", \"question\": \"How does a relevance grader differ from grounding?\", \"chunk\": \"Grounding compares the proposed assertion to source facts, while relevance filters candidate evidence before drafting.\", \"relevant\": true, \"reason\": \"Explains different objects of judgment.\"}\n{\"id\": \"P36\", \"question\": \"How does a relevance grader differ from grounding?\", \"chunk\": \"An embedding vector is used for retrieval.\", \"relevant\": false, \"reason\": \"Does not compare relevance and grounding.\"}\n{\"id\": \"P37\", \"question\": \"What should a RAG usefulness judge evaluate?\", \"chunk\": \"The judge can record elapsed milliseconds for an answer.\", \"relevant\": false, \"reason\": \"Latency does not measure task fulfillment.\"}\n{\"id\": \"P38\", \"question\": \"What should a RAG usefulness judge evaluate?\", \"chunk\": \"It should check whether the answer directly satisfies the original task and covers its important requirements.\", \"relevant\": true, \"reason\": \"Defines usefulness by task fulfillment.\"}\n{\"id\": \"P39\", \"question\": \"What should a RAG usefulness judge evaluate?\", \"chunk\": \"Grounding alone checks whether the facts are supported by the source.\", \"relevant\": false, \"reason\": \"Does not specify the usefulness criteria.\"}\n{\"id\": \"P40\", \"question\": \"What should a RAG usefulness judge evaluate?\", \"chunk\": \"An answer can be accurate but incomplete; usefulness requires answering what the person actually asked.\", \"relevant\": true, \"reason\": \"Explains completeness and original intent.\"}\n",
      "highlight": [
        [
          37,
          40
        ]
      ],
      "goal": "Label question 10: What should a RAG usefulness judge evaluate",
      "mentor": [
        "Author four independent judgments for this question: What should a RAG usefulness judge evaluate? Include two helpful passages and two distractors so keyword overlap alone cannot guarantee a correct classification."
      ],
      "check": "Why is pair P40 marked true?",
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
      "title": "Create separate controlled predictions",
      "phase": "Labeled evaluation data",
      "path": "fixtures/predictions.jsonl",
      "snapshot": "",
      "highlight": [],
      "goal": "Create separate controlled predictions",
      "mentor": [
        "Write a fixed prediction file that intentionally differs from the reference labels. Its expected confusion matrix is independently chosen and verifies arithmetic instead of claiming model accuracy."
      ],
      "check": "Does the scripted fixture measure semantic inference?",
      "links": [
        26
      ],
      "command": "touch fixtures/predictions.jsonl",
      "output": "Expected: empty fixtures/predictions.jsonl created.",
      "focus": null,
      "eventId": "file:fixtures/predictions.jsonl"
    },
    {
      "id": 28,
      "title": "Write controlled predictions 01–08",
      "phase": "Labeled evaluation data",
      "path": "fixtures/predictions.jsonl",
      "snapshot": "{\"id\": \"P01\", \"predicted\": true}\n{\"id\": \"P02\", \"predicted\": false}\n{\"id\": \"P03\", \"predicted\": true}\n{\"id\": \"P04\", \"predicted\": true}\n{\"id\": \"P05\", \"predicted\": false}\n{\"id\": \"P06\", \"predicted\": true}\n{\"id\": \"P07\", \"predicted\": false}\n{\"id\": \"P08\", \"predicted\": false}\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Write controlled predictions 01–08",
      "mentor": [
        "Add eight stable pair decisions to the independent fixture. These booleans deliberately include errors to make false positives and false negatives observable in the resulting report."
      ],
      "check": "What prediction is scripted for P01?",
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
      "title": "Write controlled predictions 09–16",
      "phase": "Labeled evaluation data",
      "path": "fixtures/predictions.jsonl",
      "snapshot": "{\"id\": \"P01\", \"predicted\": true}\n{\"id\": \"P02\", \"predicted\": false}\n{\"id\": \"P03\", \"predicted\": true}\n{\"id\": \"P04\", \"predicted\": true}\n{\"id\": \"P05\", \"predicted\": false}\n{\"id\": \"P06\", \"predicted\": true}\n{\"id\": \"P07\", \"predicted\": false}\n{\"id\": \"P08\", \"predicted\": false}\n{\"id\": \"P09\", \"predicted\": true}\n{\"id\": \"P10\", \"predicted\": false}\n{\"id\": \"P11\", \"predicted\": true}\n{\"id\": \"P12\", \"predicted\": false}\n{\"id\": \"P13\", \"predicted\": false}\n{\"id\": \"P14\", \"predicted\": true}\n{\"id\": \"P15\", \"predicted\": false}\n{\"id\": \"P16\", \"predicted\": true}\n",
      "highlight": [
        [
          9,
          16
        ]
      ],
      "goal": "Write controlled predictions 09–16",
      "mentor": [
        "Add eight stable pair decisions to the independent fixture. These booleans deliberately include errors to make false positives and false negatives observable in the resulting report."
      ],
      "check": "What prediction is scripted for P09?",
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
      "title": "Write controlled predictions 17–24",
      "phase": "Labeled evaluation data",
      "path": "fixtures/predictions.jsonl",
      "snapshot": "{\"id\": \"P01\", \"predicted\": true}\n{\"id\": \"P02\", \"predicted\": false}\n{\"id\": \"P03\", \"predicted\": true}\n{\"id\": \"P04\", \"predicted\": true}\n{\"id\": \"P05\", \"predicted\": false}\n{\"id\": \"P06\", \"predicted\": true}\n{\"id\": \"P07\", \"predicted\": false}\n{\"id\": \"P08\", \"predicted\": false}\n{\"id\": \"P09\", \"predicted\": true}\n{\"id\": \"P10\", \"predicted\": false}\n{\"id\": \"P11\", \"predicted\": true}\n{\"id\": \"P12\", \"predicted\": false}\n{\"id\": \"P13\", \"predicted\": false}\n{\"id\": \"P14\", \"predicted\": true}\n{\"id\": \"P15\", \"predicted\": false}\n{\"id\": \"P16\", \"predicted\": true}\n{\"id\": \"P17\", \"predicted\": true}\n{\"id\": \"P18\", \"predicted\": false}\n{\"id\": \"P19\", \"predicted\": true}\n{\"id\": \"P20\", \"predicted\": false}\n{\"id\": \"P21\", \"predicted\": false}\n{\"id\": \"P22\", \"predicted\": true}\n{\"id\": \"P23\", \"predicted\": false}\n{\"id\": \"P24\", \"predicted\": false}\n",
      "highlight": [
        [
          17,
          24
        ]
      ],
      "goal": "Write controlled predictions 17–24",
      "mentor": [
        "Add eight stable pair decisions to the independent fixture. These booleans deliberately include errors to make false positives and false negatives observable in the resulting report."
      ],
      "check": "What prediction is scripted for P17?",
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
      "title": "Write controlled predictions 25–32",
      "phase": "Labeled evaluation data",
      "path": "fixtures/predictions.jsonl",
      "snapshot": "{\"id\": \"P01\", \"predicted\": true}\n{\"id\": \"P02\", \"predicted\": false}\n{\"id\": \"P03\", \"predicted\": true}\n{\"id\": \"P04\", \"predicted\": true}\n{\"id\": \"P05\", \"predicted\": false}\n{\"id\": \"P06\", \"predicted\": true}\n{\"id\": \"P07\", \"predicted\": false}\n{\"id\": \"P08\", \"predicted\": false}\n{\"id\": \"P09\", \"predicted\": true}\n{\"id\": \"P10\", \"predicted\": false}\n{\"id\": \"P11\", \"predicted\": true}\n{\"id\": \"P12\", \"predicted\": false}\n{\"id\": \"P13\", \"predicted\": false}\n{\"id\": \"P14\", \"predicted\": true}\n{\"id\": \"P15\", \"predicted\": false}\n{\"id\": \"P16\", \"predicted\": true}\n{\"id\": \"P17\", \"predicted\": true}\n{\"id\": \"P18\", \"predicted\": false}\n{\"id\": \"P19\", \"predicted\": true}\n{\"id\": \"P20\", \"predicted\": false}\n{\"id\": \"P21\", \"predicted\": false}\n{\"id\": \"P22\", \"predicted\": true}\n{\"id\": \"P23\", \"predicted\": false}\n{\"id\": \"P24\", \"predicted\": false}\n{\"id\": \"P25\", \"predicted\": true}\n{\"id\": \"P26\", \"predicted\": false}\n{\"id\": \"P27\", \"predicted\": true}\n{\"id\": \"P28\", \"predicted\": false}\n{\"id\": \"P29\", \"predicted\": true}\n{\"id\": \"P30\", \"predicted\": false}\n{\"id\": \"P31\", \"predicted\": false}\n{\"id\": \"P32\", \"predicted\": false}\n",
      "highlight": [
        [
          25,
          32
        ]
      ],
      "goal": "Write controlled predictions 25–32",
      "mentor": [
        "Add eight stable pair decisions to the independent fixture. These booleans deliberately include errors to make false positives and false negatives observable in the resulting report."
      ],
      "check": "What prediction is scripted for P25?",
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
      "title": "Write controlled predictions 33–40",
      "phase": "Labeled evaluation data",
      "path": "fixtures/predictions.jsonl",
      "snapshot": "{\"id\": \"P01\", \"predicted\": true}\n{\"id\": \"P02\", \"predicted\": false}\n{\"id\": \"P03\", \"predicted\": true}\n{\"id\": \"P04\", \"predicted\": true}\n{\"id\": \"P05\", \"predicted\": false}\n{\"id\": \"P06\", \"predicted\": true}\n{\"id\": \"P07\", \"predicted\": false}\n{\"id\": \"P08\", \"predicted\": false}\n{\"id\": \"P09\", \"predicted\": true}\n{\"id\": \"P10\", \"predicted\": false}\n{\"id\": \"P11\", \"predicted\": true}\n{\"id\": \"P12\", \"predicted\": false}\n{\"id\": \"P13\", \"predicted\": false}\n{\"id\": \"P14\", \"predicted\": true}\n{\"id\": \"P15\", \"predicted\": false}\n{\"id\": \"P16\", \"predicted\": true}\n{\"id\": \"P17\", \"predicted\": true}\n{\"id\": \"P18\", \"predicted\": false}\n{\"id\": \"P19\", \"predicted\": true}\n{\"id\": \"P20\", \"predicted\": false}\n{\"id\": \"P21\", \"predicted\": false}\n{\"id\": \"P22\", \"predicted\": true}\n{\"id\": \"P23\", \"predicted\": false}\n{\"id\": \"P24\", \"predicted\": false}\n{\"id\": \"P25\", \"predicted\": true}\n{\"id\": \"P26\", \"predicted\": false}\n{\"id\": \"P27\", \"predicted\": true}\n{\"id\": \"P28\", \"predicted\": false}\n{\"id\": \"P29\", \"predicted\": true}\n{\"id\": \"P30\", \"predicted\": false}\n{\"id\": \"P31\", \"predicted\": false}\n{\"id\": \"P32\", \"predicted\": false}\n{\"id\": \"P33\", \"predicted\": true}\n{\"id\": \"P34\", \"predicted\": false}\n{\"id\": \"P35\", \"predicted\": true}\n{\"id\": \"P36\", \"predicted\": false}\n{\"id\": \"P37\", \"predicted\": false}\n{\"id\": \"P38\", \"predicted\": true}\n{\"id\": \"P39\", \"predicted\": true}\n{\"id\": \"P40\", \"predicted\": false}\n",
      "highlight": [
        [
          33,
          40
        ]
      ],
      "goal": "Write controlled predictions 33–40",
      "mentor": [
        "Add eight stable pair decisions to the independent fixture. These booleans deliberately include errors to make false positives and false negatives observable in the resulting report."
      ],
      "check": "What prediction is scripted for P33?",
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
      "title": "Create strict evaluation records",
      "phase": "Labeled evaluation data",
      "path": "src/grader_benchmark/schema.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create strict evaluation records",
      "mentor": [
        "Define the independent reference and prediction formats before computing metrics. Reject unknown fields, wrong types, duplicate identifiers and incomplete pair sets rather than silently calculating on misaligned rows."
      ],
      "check": "Why reject string booleans?",
      "links": [
        32
      ],
      "command": "touch src/grader_benchmark/schema.py",
      "output": "Expected: empty src/grader_benchmark/schema.py created.",
      "focus": null,
      "eventId": "file:src/grader_benchmark/schema.py"
    },
    {
      "id": 34,
      "title": "Import typed validation and JSON parsing",
      "phase": "Labeled evaluation data",
      "path": "src/grader_benchmark/schema.py",
      "snapshot": "import json\nfrom collections import Counter\nfrom pathlib import Path\nfrom pydantic import BaseModel, ConfigDict, Field\nfrom document_grader.validation import unique_keys\n",
      "highlight": [
        [
          1,
          5
        ]
      ],
      "goal": "Import typed validation and JSON parsing",
      "mentor": [
        "Use the earlier grader duplicate-key validator and its strict grade record as building blocks. The reference record additionally contains a synthetic question, passage and labeling explanation."
      ],
      "check": "Why import unique_keys?",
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
      "title": "Define a strict labeled pair",
      "phase": "Labeled evaluation data",
      "path": "src/grader_benchmark/schema.py",
      "snapshot": "import json\nfrom collections import Counter\nfrom pathlib import Path\nfrom pydantic import BaseModel, ConfigDict, Field\nfrom document_grader.validation import unique_keys\n\nclass Pair(BaseModel):\n    model_config = ConfigDict(strict=True, extra=\"forbid\", frozen=True, str_strip_whitespace=True)\n    id: str = Field(pattern=r\"^P[0-9]{2}$\")\n    question: str = Field(min_length=1, max_length=4000)\n    chunk: str = Field(min_length=1, max_length=4000)\n    relevant: bool\n    reason: str = Field(min_length=1)\n",
      "highlight": [
        [
          7,
          13
        ]
      ],
      "goal": "Define a strict labeled pair",
      "mentor": [
        "Reference entries represent independent pair judgments, with bounded text and boolean labels. The labeling explanation is retained for error analysis, not for the prompt that evaluates relevance."
      ],
      "check": "Which fields must stay outside the model prompt?",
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
      "title": "Define a strict fixture decision",
      "phase": "Labeled evaluation data",
      "path": "src/grader_benchmark/schema.py",
      "snapshot": "import json\nfrom collections import Counter\nfrom pathlib import Path\nfrom pydantic import BaseModel, ConfigDict, Field\nfrom document_grader.validation import unique_keys\n\nclass Pair(BaseModel):\n    model_config = ConfigDict(strict=True, extra=\"forbid\", frozen=True, str_strip_whitespace=True)\n    id: str = Field(pattern=r\"^P[0-9]{2}$\")\n    question: str = Field(min_length=1, max_length=4000)\n    chunk: str = Field(min_length=1, max_length=4000)\n    relevant: bool\n    reason: str = Field(min_length=1)\n\nclass Prediction(BaseModel):\n    model_config = ConfigDict(strict=True, extra=\"forbid\", frozen=True)\n    id: str = Field(pattern=r\"^P[0-9]{2}$\")\n    predicted: bool\n",
      "highlight": [
        [
          15,
          18
        ]
      ],
      "goal": "Define a strict fixture decision",
      "mentor": [
        "Keep the independent prediction fixture deliberately smaller than the reference dataset. It contains just the stable pair ID and a real boolean that simulates a returned decision."
      ],
      "check": "Can the prediction fixture contain the reference explanation?",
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
      "title": "Parse every record and reject repeated identifiers",
      "phase": "Labeled evaluation data",
      "path": "src/grader_benchmark/schema.py",
      "snapshot": "import json\nfrom collections import Counter\nfrom pathlib import Path\nfrom pydantic import BaseModel, ConfigDict, Field\nfrom document_grader.validation import unique_keys\n\nclass Pair(BaseModel):\n    model_config = ConfigDict(strict=True, extra=\"forbid\", frozen=True, str_strip_whitespace=True)\n    id: str = Field(pattern=r\"^P[0-9]{2}$\")\n    question: str = Field(min_length=1, max_length=4000)\n    chunk: str = Field(min_length=1, max_length=4000)\n    relevant: bool\n    reason: str = Field(min_length=1)\n\nclass Prediction(BaseModel):\n    model_config = ConfigDict(strict=True, extra=\"forbid\", frozen=True)\n    id: str = Field(pattern=r\"^P[0-9]{2}$\")\n    predicted: bool\n\ndef read_rows(path: Path, schema):\n    rows = [schema.model_validate(json.loads(line, object_pairs_hook=unique_keys))\n            for line in path.read_text(encoding=\"utf-8\").splitlines() if line.strip()]\n    if len({row.id for row in rows}) != len(rows):\n        raise ValueError(\"Duplicate pair ID.\")\n    return rows\n",
      "highlight": [
        [
          20,
          25
        ]
      ],
      "goal": "Parse every record and reject repeated identifiers",
      "mentor": [
        "Read JSON lines independently with duplicate-key rejection. Validate each row before computing anything, then make sure an identifier cannot appear twice and silently overwrite a prior judgment."
      ],
      "check": "Why not simply insert all rows into a dictionary?",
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
      "title": "Enforce the forty-pair evaluation contract",
      "phase": "Labeled evaluation data",
      "path": "src/grader_benchmark/schema.py",
      "snapshot": "import json\nfrom collections import Counter\nfrom pathlib import Path\nfrom pydantic import BaseModel, ConfigDict, Field\nfrom document_grader.validation import unique_keys\n\nclass Pair(BaseModel):\n    model_config = ConfigDict(strict=True, extra=\"forbid\", frozen=True, str_strip_whitespace=True)\n    id: str = Field(pattern=r\"^P[0-9]{2}$\")\n    question: str = Field(min_length=1, max_length=4000)\n    chunk: str = Field(min_length=1, max_length=4000)\n    relevant: bool\n    reason: str = Field(min_length=1)\n\nclass Prediction(BaseModel):\n    model_config = ConfigDict(strict=True, extra=\"forbid\", frozen=True)\n    id: str = Field(pattern=r\"^P[0-9]{2}$\")\n    predicted: bool\n\ndef read_rows(path: Path, schema):\n    rows = [schema.model_validate(json.loads(line, object_pairs_hook=unique_keys))\n            for line in path.read_text(encoding=\"utf-8\").splitlines() if line.strip()]\n    if len({row.id for row in rows}) != len(rows):\n        raise ValueError(\"Duplicate pair ID.\")\n    return rows\n\ndef load_gold(path: Path) -> list[Pair]:\n    rows = read_rows(path, Pair)\n    groups = Counter(row.question for row in rows)\n    if {row.id for row in rows} != {f\"P{i:02d}\" for i in range(1, 41)} or sorted(groups.values()) != [4]*10:\n        raise ValueError(\"Expected forty unique pairs in ten four-passage questions.\")\n    if len({(r.question, r.chunk) for r in rows}) != 40 or sum(r.relevant for r in rows) != 20:\n        raise ValueError(\"Expected unique passages and twenty positive labels.\")\n    return rows\n",
      "highlight": [
        [
          27,
          34
        ]
      ],
      "goal": "Enforce the forty-pair evaluation contract",
      "mentor": [
        "Require all forty stable pair identifiers and ten questions with four passages each. Reject repeated passage text within a question and ensure the reference set contains both classes."
      ],
      "check": "Why require a stable population?",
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
      "title": "Require a perfectly aligned fixture prediction set",
      "phase": "Labeled evaluation data",
      "path": "src/grader_benchmark/schema.py",
      "snapshot": "import json\nfrom collections import Counter\nfrom pathlib import Path\nfrom pydantic import BaseModel, ConfigDict, Field\nfrom document_grader.validation import unique_keys\n\nclass Pair(BaseModel):\n    model_config = ConfigDict(strict=True, extra=\"forbid\", frozen=True, str_strip_whitespace=True)\n    id: str = Field(pattern=r\"^P[0-9]{2}$\")\n    question: str = Field(min_length=1, max_length=4000)\n    chunk: str = Field(min_length=1, max_length=4000)\n    relevant: bool\n    reason: str = Field(min_length=1)\n\nclass Prediction(BaseModel):\n    model_config = ConfigDict(strict=True, extra=\"forbid\", frozen=True)\n    id: str = Field(pattern=r\"^P[0-9]{2}$\")\n    predicted: bool\n\ndef read_rows(path: Path, schema):\n    rows = [schema.model_validate(json.loads(line, object_pairs_hook=unique_keys))\n            for line in path.read_text(encoding=\"utf-8\").splitlines() if line.strip()]\n    if len({row.id for row in rows}) != len(rows):\n        raise ValueError(\"Duplicate pair ID.\")\n    return rows\n\ndef load_gold(path: Path) -> list[Pair]:\n    rows = read_rows(path, Pair)\n    groups = Counter(row.question for row in rows)\n    if {row.id for row in rows} != {f\"P{i:02d}\" for i in range(1, 41)} or sorted(groups.values()) != [4]*10:\n        raise ValueError(\"Expected forty unique pairs in ten four-passage questions.\")\n    if len({(r.question, r.chunk) for r in rows}) != 40 or sum(r.relevant for r in rows) != 20:\n        raise ValueError(\"Expected unique passages and twenty positive labels.\")\n    return rows\n\ndef load_predictions(path: Path, ids: set[str]) -> dict[str, bool]:\n    rows = read_rows(path, Prediction)\n    result = {r.id: r.predicted for r in rows}\n    if result.keys() != ids:\n        raise ValueError(\"Prediction IDs must exactly match reference IDs.\")\n    return result\n",
      "highlight": [
        [
          36,
          41
        ]
      ],
      "goal": "Require a perfectly aligned fixture prediction set",
      "mentor": [
        "Load the independent predictions and check the exact reference identifier set. The benchmark joins decisions by identifier rather than assuming that files share the same row ordering."
      ],
      "check": "Does the prediction file need identical row order?",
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
      "title": "Create independent binary metric calculations",
      "phase": "Metrics and benchmark",
      "path": "src/grader_benchmark/metrics.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create independent binary metric calculations",
      "mentor": [
        "The earlier evaluation metrics prerequisite is not yet implemented in this repository. Calculate the required confusion counts locally and test known results with explicit denominator behavior."
      ],
      "check": "What is the confusion matrix?",
      "links": [
        39
      ],
      "command": "touch src/grader_benchmark/metrics.py",
      "output": "Expected: empty src/grader_benchmark/metrics.py created.",
      "focus": null,
      "eventId": "file:src/grader_benchmark/metrics.py"
    },
    {
      "id": 41,
      "title": "Validate inputs and compute all four confusion cells",
      "phase": "Metrics and benchmark",
      "path": "src/grader_benchmark/metrics.py",
      "snapshot": "\ndef confusion(expected: dict[str, bool], predicted: dict[str, bool]) -> dict:\n    if expected.keys() != predicted.keys() or any(type(v) is not bool for v in [*expected.values(), *predicted.values()]):\n        raise ValueError(\"Expected matching IDs and strict booleans.\")\n    tp = sum(expected[k] and predicted[k] for k in expected)\n    fp = sum(not expected[k] and predicted[k] for k in expected)\n    fn = sum(expected[k] and not predicted[k] for k in expected)\n    tn = sum(not expected[k] and not predicted[k] for k in expected)\n    return dict(tp=tp, fp=fp, fn=fn, tn=tn)\n",
      "highlight": [
        [
          2,
          9
        ]
      ],
      "goal": "Validate inputs and compute all four confusion cells",
      "mentor": [
        "Join predictions to expected labels by stable pair ID. Count each mutually exclusive outcome explicitly and require full coverage before deriving precision, recall and harmonic mean."
      ],
      "check": "Which mistake can discard evidence needed for a correct answer?",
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
      "title": "Compute precision recall and F1 with undefined ratios",
      "phase": "Metrics and benchmark",
      "path": "src/grader_benchmark/metrics.py",
      "snapshot": "\ndef confusion(expected: dict[str, bool], predicted: dict[str, bool]) -> dict:\n    if expected.keys() != predicted.keys() or any(type(v) is not bool for v in [*expected.values(), *predicted.values()]):\n        raise ValueError(\"Expected matching IDs and strict booleans.\")\n    tp = sum(expected[k] and predicted[k] for k in expected)\n    fp = sum(not expected[k] and predicted[k] for k in expected)\n    fn = sum(expected[k] and not predicted[k] for k in expected)\n    tn = sum(not expected[k] and not predicted[k] for k in expected)\n    return dict(tp=tp, fp=fp, fn=fn, tn=tn)\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\ndef metrics(expected: dict[str, bool], predicted: dict[str, bool]) -> dict:\n    counts = confusion(expected, predicted)\n    tp, fp, fn = (counts[k] for k in (\"tp\", \"fp\", \"fn\"))\n    return dict(**counts, precision=ratio(tp, tp+fp), recall=ratio(tp, tp+fn),\n                f1=ratio(2*tp, 2*tp+fp+fn), accuracy=ratio(tp+counts[\"tn\"], len(expected)))\n",
      "highlight": [
        [
          11,
          18
        ]
      ],
      "goal": "Compute precision recall and F1 with undefined ratios",
      "mentor": [
        "Precision asks how many retained passages are relevant; recall asks how many relevant passages survive. Compute F1 directly from counts and return null for undefined denominators."
      ],
      "check": "What is precision if no passages are predicted relevant?",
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
      "title": "Create the real grader evaluation runner",
      "phase": "Metrics and benchmark",
      "path": "src/grader_benchmark/benchmark.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the real grader evaluation runner",
      "mentor": [
        "The benchmark measures relevance only, so fixed passages replace vector retrieval while the actual earlier grader remains unchanged. Build typed retrieval-shaped input without exposing label metadata."
      ],
      "check": "Is this a retrieval recall benchmark?",
      "links": [
        42
      ],
      "command": "touch src/grader_benchmark/benchmark.py",
      "output": "Expected: empty src/grader_benchmark/benchmark.py created.",
      "focus": null,
      "eventId": "file:src/grader_benchmark/benchmark.py"
    },
    {
      "id": 44,
      "title": "Import the real grader and input contracts",
      "phase": "Metrics and benchmark",
      "path": "src/grader_benchmark/benchmark.py",
      "snapshot": "from collections import defaultdict\nimport hashlib\nimport json\nfrom document_grader.grader import grade_documents\nfrom local_retrieval.retrieval import Hit, SearchReply\nfrom switchable_llm.adapter import Adapter\nfrom .schema import Pair\nfrom .metrics import metrics\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import the real grader and input contracts",
      "mentor": [
        "Bring in the actual upstream grader, typed hit and search response classes, and real adapter interface. Group the reference questions and calculate a stable content fingerprint."
      ],
      "check": "What actual function is under test?",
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
      "title": "Create grouped passages without leaking labels",
      "phase": "Metrics and benchmark",
      "path": "src/grader_benchmark/benchmark.py",
      "snapshot": "from collections import defaultdict\nimport hashlib\nimport json\nfrom document_grader.grader import grade_documents\nfrom local_retrieval.retrieval import Hit, SearchReply\nfrom switchable_llm.adapter import Adapter\nfrom .schema import Pair\nfrom .metrics import metrics\n\ndef evaluate(rows: list[Pair], adapter: Adapter) -> dict:\n    grouped = defaultdict(list)\n    payload = [(r.id, r.question, r.chunk) for r in rows]\n    fingerprint = hashlib.sha256(json.dumps(payload, ensure_ascii=False).encode()).hexdigest()\n    for row in rows:\n        grouped[row.question].append(row)\n    decisions, calls, issues = {}, 0, 0\n",
      "highlight": [
        [
          10,
          16
        ]
      ],
      "goal": "Create grouped passages without leaking labels",
      "mentor": [
        "Group reference records by the original exact question and compute the input fingerprint from only ID, question and passage text. Reference judgments never enter the inference input."
      ],
      "check": "Are reference judgments included in the input fingerprint?",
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
      "title": "Run the actual batch grader once per question",
      "phase": "Metrics and benchmark",
      "path": "src/grader_benchmark/benchmark.py",
      "snapshot": "from collections import defaultdict\nimport hashlib\nimport json\nfrom document_grader.grader import grade_documents\nfrom local_retrieval.retrieval import Hit, SearchReply\nfrom switchable_llm.adapter import Adapter\nfrom .schema import Pair\nfrom .metrics import metrics\n\ndef evaluate(rows: list[Pair], adapter: Adapter) -> dict:\n    grouped = defaultdict(list)\n    payload = [(r.id, r.question, r.chunk) for r in rows]\n    fingerprint = hashlib.sha256(json.dumps(payload, ensure_ascii=False).encode()).hexdigest()\n    for row in rows:\n        grouped[row.question].append(row)\n    decisions, calls, issues = {}, 0, 0\n\n    for question, batch in grouped.items():\n        hits = tuple(Hit(r.id, \"evaluation-fixtures\", 1, r.chunk, 0.0) for r in batch)\n        search = SearchReply(adapter.settings.backend, \"benchmark:fixed-chunks\", 1, fingerprint, hits)\n        result = grade_documents(adapter, question, search)\n        decisions.update({g.id: g for g in result.grades})\n        calls += result.model_calls\n        issues += len(result.issues)\n",
      "highlight": [
        [
          18,
          24
        ]
      ],
      "goal": "Run the actual batch grader once per question",
      "mentor": [
        "Create four fixed synthetic retrieval hits with the actual typed interface. The synthetic metadata deliberately identifies fixed inputs rather than claiming a vector search was executed."
      ],
      "check": "Why does the benchmark use four hits per model request?",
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
      "title": "Collect per-pair decisions and operational failures",
      "phase": "Metrics and benchmark",
      "path": "src/grader_benchmark/benchmark.py",
      "snapshot": "from collections import defaultdict\nimport hashlib\nimport json\nfrom document_grader.grader import grade_documents\nfrom local_retrieval.retrieval import Hit, SearchReply\nfrom switchable_llm.adapter import Adapter\nfrom .schema import Pair\nfrom .metrics import metrics\n\ndef evaluate(rows: list[Pair], adapter: Adapter) -> dict:\n    grouped = defaultdict(list)\n    payload = [(r.id, r.question, r.chunk) for r in rows]\n    fingerprint = hashlib.sha256(json.dumps(payload, ensure_ascii=False).encode()).hexdigest()\n    for row in rows:\n        grouped[row.question].append(row)\n    decisions, calls, issues = {}, 0, 0\n\n    for question, batch in grouped.items():\n        hits = tuple(Hit(r.id, \"evaluation-fixtures\", 1, r.chunk, 0.0) for r in batch)\n        search = SearchReply(adapter.settings.backend, \"benchmark:fixed-chunks\", 1, fingerprint, hits)\n        result = grade_documents(adapter, question, search)\n        decisions.update({g.id: g for g in result.grades})\n        calls += result.model_calls\n        issues += len(result.issues)\n\n    expected = {r.id: r.relevant for r in rows}\n    predicted = {k: g.relevant for k, g in decisions.items()}\n    scores = metrics(expected, predicted)\n    details = []\n    for r in rows:\n        g = decisions[r.id]\n        outcome = (\"tp\" if g.relevant else \"fn\") if r.relevant else (\"fp\" if g.relevant else \"tn\")\n        details.append(dict(id=r.id, expected=r.relevant, predicted=g.relevant, status=g.status, outcome=outcome))\n",
      "highlight": [
        [
          26,
          33
        ]
      ],
      "goal": "Collect per-pair decisions and operational failures",
      "mentor": [
        "Create a detailed row for every pair after inference. The prior grader fails closed for invalid or missing decisions, so separately track validity and the resulting binary outcome."
      ],
      "check": "Can an invalid response be counted as a true negative?",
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
      "title": "Expose concrete error examples and validity coverage",
      "phase": "Metrics and benchmark",
      "path": "src/grader_benchmark/benchmark.py",
      "snapshot": "from collections import defaultdict\nimport hashlib\nimport json\nfrom document_grader.grader import grade_documents\nfrom local_retrieval.retrieval import Hit, SearchReply\nfrom switchable_llm.adapter import Adapter\nfrom .schema import Pair\nfrom .metrics import metrics\n\ndef evaluate(rows: list[Pair], adapter: Adapter) -> dict:\n    grouped = defaultdict(list)\n    payload = [(r.id, r.question, r.chunk) for r in rows]\n    fingerprint = hashlib.sha256(json.dumps(payload, ensure_ascii=False).encode()).hexdigest()\n    for row in rows:\n        grouped[row.question].append(row)\n    decisions, calls, issues = {}, 0, 0\n\n    for question, batch in grouped.items():\n        hits = tuple(Hit(r.id, \"evaluation-fixtures\", 1, r.chunk, 0.0) for r in batch)\n        search = SearchReply(adapter.settings.backend, \"benchmark:fixed-chunks\", 1, fingerprint, hits)\n        result = grade_documents(adapter, question, search)\n        decisions.update({g.id: g for g in result.grades})\n        calls += result.model_calls\n        issues += len(result.issues)\n\n    expected = {r.id: r.relevant for r in rows}\n    predicted = {k: g.relevant for k, g in decisions.items()}\n    scores = metrics(expected, predicted)\n    details = []\n    for r in rows:\n        g = decisions[r.id]\n        outcome = (\"tp\" if g.relevant else \"fn\") if r.relevant else (\"fp\" if g.relevant else \"tn\")\n        details.append(dict(id=r.id, expected=r.relevant, predicted=g.relevant, status=g.status, outcome=outcome))\n\n    errors = [dict(**d, question=r.question, chunk=r.chunk, reason=r.reason)\n              for r, d in zip(rows, details) if d[\"outcome\"] in (\"fp\", \"fn\")]\n    accepted = sum(d[\"status\"] == \"accepted\" for d in details)\n    privacy = \"non_private_api\" if adapter.settings.backend == \"api\" else \"local_only\"\n    return dict(mode=adapter.mode, backend=adapter.settings.backend, model=adapter.settings.model,\n                privacy=privacy, label_origin=\"assistant_authored_provisional_human_review_pending\",\n                pair_count=len(rows), batches=len(grouped), model_calls=calls, input_sha256=fingerprint,\n",
      "highlight": [
        [
          35,
          41
        ]
      ],
      "goal": "Expose concrete error examples and validity coverage",
      "mentor": [
        "Build an error review containing the source passage, original question and reference rationale for each incorrect decision. Separately count accepted decisions so failed parsing cannot masquerade as accuracy."
      ],
      "check": "Why retain the wrong chunks in the error review?",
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
      "title": "Report coverage and verify all decisions were accepted",
      "phase": "Metrics and benchmark",
      "path": "src/grader_benchmark/benchmark.py",
      "snapshot": "from collections import defaultdict\nimport hashlib\nimport json\nfrom document_grader.grader import grade_documents\nfrom local_retrieval.retrieval import Hit, SearchReply\nfrom switchable_llm.adapter import Adapter\nfrom .schema import Pair\nfrom .metrics import metrics\n\ndef evaluate(rows: list[Pair], adapter: Adapter) -> dict:\n    grouped = defaultdict(list)\n    payload = [(r.id, r.question, r.chunk) for r in rows]\n    fingerprint = hashlib.sha256(json.dumps(payload, ensure_ascii=False).encode()).hexdigest()\n    for row in rows:\n        grouped[row.question].append(row)\n    decisions, calls, issues = {}, 0, 0\n\n    for question, batch in grouped.items():\n        hits = tuple(Hit(r.id, \"evaluation-fixtures\", 1, r.chunk, 0.0) for r in batch)\n        search = SearchReply(adapter.settings.backend, \"benchmark:fixed-chunks\", 1, fingerprint, hits)\n        result = grade_documents(adapter, question, search)\n        decisions.update({g.id: g for g in result.grades})\n        calls += result.model_calls\n        issues += len(result.issues)\n\n    expected = {r.id: r.relevant for r in rows}\n    predicted = {k: g.relevant for k, g in decisions.items()}\n    scores = metrics(expected, predicted)\n    details = []\n    for r in rows:\n        g = decisions[r.id]\n        outcome = (\"tp\" if g.relevant else \"fn\") if r.relevant else (\"fp\" if g.relevant else \"tn\")\n        details.append(dict(id=r.id, expected=r.relevant, predicted=g.relevant, status=g.status, outcome=outcome))\n\n    errors = [dict(**d, question=r.question, chunk=r.chunk, reason=r.reason)\n              for r, d in zip(rows, details) if d[\"outcome\"] in (\"fp\", \"fn\")]\n    accepted = sum(d[\"status\"] == \"accepted\" for d in details)\n    privacy = \"non_private_api\" if adapter.settings.backend == \"api\" else \"local_only\"\n    return dict(mode=adapter.mode, backend=adapter.settings.backend, model=adapter.settings.model,\n                privacy=privacy, label_origin=\"assistant_authored_provisional_human_review_pending\",\n                pair_count=len(rows), batches=len(grouped), model_calls=calls, input_sha256=fingerprint,\n                valid_predictions=accepted, invalid_predictions=len(rows)-accepted,\n                decision_coverage=accepted/len(rows) if rows else None,\n                validation_issues=issues, complete=accepted==len(rows), metrics=scores,\n                rows=details, errors=errors)\n",
      "highlight": [
        [
          42,
          45
        ]
      ],
      "goal": "Report coverage and verify all decisions were accepted",
      "mentor": [
        "Finish the report with validation issue counts, decision coverage, metrics and every pair. A complete valid decision set is required before interpreting the scores as model performance."
      ],
      "check": "Should a report with zero accepted decisions establish model quality?",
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
      "title": "Create independent benchmark model choices",
      "phase": "Model clients and CLI",
      "path": "src/grader_benchmark/clients.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create independent benchmark model choices",
      "mentor": [
        "Provide a controlled fixture client and an actual deterministic lexical baseline. Both pass through the earlier adapter and grade parser; optional live models use genuine SDKs."
      ],
      "check": "How does the lexical baseline differ from the fixture?",
      "links": [
        49
      ],
      "command": "touch src/grader_benchmark/clients.py",
      "output": "Expected: empty src/grader_benchmark/clients.py created.",
      "focus": null,
      "eventId": "file:src/grader_benchmark/clients.py"
    },
    {
      "id": 51,
      "title": "Import actual SDK and tokenizer tools",
      "phase": "Model clients and CLI",
      "path": "src/grader_benchmark/clients.py",
      "snapshot": "import json\nimport re\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, load_settings\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import actual SDK and tokenizer tools",
      "mentor": [
        "The benchmark uses the previous adapter with independent client implementations. Import the real Ollama and OpenAI clients so optional live experiments can run through the same grade pipeline."
      ],
      "check": "What transports live Ollama requests?",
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
      "title": "Parse actual prior grader payloads safely",
      "phase": "Model clients and CLI",
      "path": "src/grader_benchmark/clients.py",
      "snapshot": "import json\nimport re\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, load_settings\n\ndef payload(messages):\n    return json.loads(messages[-1][1].split(\"\\nINPUT_JSON\\n\", 1)[1])\n\ndef response(grades):\n    return AIMessage(content=json.dumps(dict(grades=grades)))\n",
      "highlight": [
        [
          9,
          13
        ]
      ],
      "goal": "Parse actual prior grader payloads safely",
      "mentor": [
        "The fixture and baseline inspect only the prior grader input payload. Returning the actual JSON response format exercises the previous model adapter and strict relevance output parser."
      ],
      "check": "What envelope must the earlier parser receive?",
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
      "title": "Replay controlled predictions independently of gold",
      "phase": "Model clients and CLI",
      "path": "src/grader_benchmark/clients.py",
      "snapshot": "import json\nimport re\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, load_settings\n\ndef payload(messages):\n    return json.loads(messages[-1][1].split(\"\\nINPUT_JSON\\n\", 1)[1])\n\ndef response(grades):\n    return AIMessage(content=json.dumps(dict(grades=grades)))\n\nclass FixtureClient:\n    def __init__(self, predictions):\n        self.predictions, self.requests = predictions, []\n\n    def invoke(self, messages):\n        p = payload(messages)\n        self.requests.append(p)\n        return response([dict(id=d[\"id\"], relevant=self.predictions[d[\"id\"]]) for d in p[\"documents\"]])\n",
      "highlight": [
        [
          15,
          22
        ]
      ],
      "goal": "Replay controlled predictions independently of gold",
      "mentor": [
        "The fixed responses are deliberately not inferred from the gold labels at runtime. Record every sent question and document list so tests can confirm that no answer leaks."
      ],
      "check": "What provides the fixture decisions?",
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
      "title": "Define a transparent lexical baseline",
      "phase": "Model clients and CLI",
      "path": "src/grader_benchmark/clients.py",
      "snapshot": "import json\nimport re\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, load_settings\n\ndef payload(messages):\n    return json.loads(messages[-1][1].split(\"\\nINPUT_JSON\\n\", 1)[1])\n\ndef response(grades):\n    return AIMessage(content=json.dumps(dict(grades=grades)))\n\nclass FixtureClient:\n    def __init__(self, predictions):\n        self.predictions, self.requests = predictions, []\n\n    def invoke(self, messages):\n        p = payload(messages)\n        self.requests.append(p)\n        return response([dict(id=d[\"id\"], relevant=self.predictions[d[\"id\"]]) for d in p[\"documents\"]])\n\nSTOP = set(\"a an the is are was were be been can may should must why how what when which where to of in on at for from as by and or it its that this does do with not\".split())\n\ndef tokens(text: str) -> set[str]:\n    return set(re.findall(r\"[a-z0-9]+\", text.lower())) - STOP\n\ndef lexical_score(question: str, chunk: str) -> float:\n    q = tokens(question)\n    return len(q & tokens(chunk))/len(q) if q else 0.0\n",
      "highlight": [
        [
          24,
          31
        ]
      ],
      "goal": "Define a transparent lexical baseline",
      "mentor": [
        "Remove common question and grammar words then measure exact overlap of remaining query terms with passage terms. This local heuristic is deliberately simple and is not trained inference."
      ],
      "check": "Why can exact word overlap miss relevant passages?",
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
      "title": "Run the baseline on every actual passage",
      "phase": "Model clients and CLI",
      "path": "src/grader_benchmark/clients.py",
      "snapshot": "import json\nimport re\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, load_settings\n\ndef payload(messages):\n    return json.loads(messages[-1][1].split(\"\\nINPUT_JSON\\n\", 1)[1])\n\ndef response(grades):\n    return AIMessage(content=json.dumps(dict(grades=grades)))\n\nclass FixtureClient:\n    def __init__(self, predictions):\n        self.predictions, self.requests = predictions, []\n\n    def invoke(self, messages):\n        p = payload(messages)\n        self.requests.append(p)\n        return response([dict(id=d[\"id\"], relevant=self.predictions[d[\"id\"]]) for d in p[\"documents\"]])\n\nSTOP = set(\"a an the is are was were be been can may should must why how what when which where to of in on at for from as by and or it its that this does do with not\".split())\n\ndef tokens(text: str) -> set[str]:\n    return set(re.findall(r\"[a-z0-9]+\", text.lower())) - STOP\n\ndef lexical_score(question: str, chunk: str) -> float:\n    q = tokens(question)\n    return len(q & tokens(chunk))/len(q) if q else 0.0\n\nclass LexicalClient:\n    def __init__(self, threshold: float):\n        self.threshold = threshold\n\n    def invoke(self, messages):\n        p = payload(messages)\n        return response([dict(id=d[\"id\"], relevant=lexical_score(p[\"question\"], d[\"text\"]) >= self.threshold)\n                         for d in p[\"documents\"]])\n",
      "highlight": [
        [
          33,
          40
        ]
      ],
      "goal": "Run the baseline on every actual passage",
      "mentor": [
        "Compute a binary decision from text similarity with one externally selected fixed threshold. The baseline sees the same question and passage payload as the live model does."
      ],
      "check": "Should threshold selection use the final benchmark gold labels?",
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
      "title": "Select an explicit live model and enforce the external gate",
      "phase": "Model clients and CLI",
      "path": "src/grader_benchmark/clients.py",
      "snapshot": "import json\nimport re\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, load_settings\n\ndef payload(messages):\n    return json.loads(messages[-1][1].split(\"\\nINPUT_JSON\\n\", 1)[1])\n\ndef response(grades):\n    return AIMessage(content=json.dumps(dict(grades=grades)))\n\nclass FixtureClient:\n    def __init__(self, predictions):\n        self.predictions, self.requests = predictions, []\n\n    def invoke(self, messages):\n        p = payload(messages)\n        self.requests.append(p)\n        return response([dict(id=d[\"id\"], relevant=self.predictions[d[\"id\"]]) for d in p[\"documents\"]])\n\nSTOP = set(\"a an the is are was were be been can may should must why how what when which where to of in on at for from as by and or it its that this does do with not\".split())\n\ndef tokens(text: str) -> set[str]:\n    return set(re.findall(r\"[a-z0-9]+\", text.lower())) - STOP\n\ndef lexical_score(question: str, chunk: str) -> float:\n    q = tokens(question)\n    return len(q & tokens(chunk))/len(q) if q else 0.0\n\nclass LexicalClient:\n    def __init__(self, threshold: float):\n        self.threshold = threshold\n\n    def invoke(self, messages):\n        p = payload(messages)\n        return response([dict(id=d[\"id\"], relevant=lexical_score(p[\"question\"], d[\"text\"]) >= self.threshold)\n                         for d in p[\"documents\"]])\n\ndef live_adapter(allow_api: bool, local_model: str | None) -> Adapter:\n    settings = load_settings()\n    if settings.backend == \"api\":\n        if not allow_api or local_model:\n            raise ValueError(\"API runs are non-private; require --allow-api and no --local-model.\")\n        client = ChatOpenAI(model=settings.model, api_key=settings.api_key,\n                            base_url=\"https://api.openai.com/v1\", temperature=0,\n                            max_tokens=600, max_retries=0, timeout=30)\n",
      "highlight": [
        [
          42,
          49
        ]
      ],
      "goal": "Select an explicit live model and enforce the external gate",
      "mentor": [
        "Read the preceding backend configuration. Block API experiments unless explicitly authorized and refuse an alternate local model name when an API backend is selected for the run."
      ],
      "check": "What is required before a hosted model receives passages?",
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
      "title": "Configure alternate local models on loopback only",
      "phase": "Model clients and CLI",
      "path": "src/grader_benchmark/clients.py",
      "snapshot": "import json\nimport re\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, load_settings\n\ndef payload(messages):\n    return json.loads(messages[-1][1].split(\"\\nINPUT_JSON\\n\", 1)[1])\n\ndef response(grades):\n    return AIMessage(content=json.dumps(dict(grades=grades)))\n\nclass FixtureClient:\n    def __init__(self, predictions):\n        self.predictions, self.requests = predictions, []\n\n    def invoke(self, messages):\n        p = payload(messages)\n        self.requests.append(p)\n        return response([dict(id=d[\"id\"], relevant=self.predictions[d[\"id\"]]) for d in p[\"documents\"]])\n\nSTOP = set(\"a an the is are was were be been can may should must why how what when which where to of in on at for from as by and or it its that this does do with not\".split())\n\ndef tokens(text: str) -> set[str]:\n    return set(re.findall(r\"[a-z0-9]+\", text.lower())) - STOP\n\ndef lexical_score(question: str, chunk: str) -> float:\n    q = tokens(question)\n    return len(q & tokens(chunk))/len(q) if q else 0.0\n\nclass LexicalClient:\n    def __init__(self, threshold: float):\n        self.threshold = threshold\n\n    def invoke(self, messages):\n        p = payload(messages)\n        return response([dict(id=d[\"id\"], relevant=lexical_score(p[\"question\"], d[\"text\"]) >= self.threshold)\n                         for d in p[\"documents\"]])\n\ndef live_adapter(allow_api: bool, local_model: str | None) -> Adapter:\n    settings = load_settings()\n    if settings.backend == \"api\":\n        if not allow_api or local_model:\n            raise ValueError(\"API runs are non-private; require --allow-api and no --local-model.\")\n        client = ChatOpenAI(model=settings.model, api_key=settings.api_key,\n                            base_url=\"https://api.openai.com/v1\", temperature=0,\n                            max_tokens=600, max_retries=0, timeout=30)\n    else:\n        settings = Settings(\"local\", local_model or settings.model)\n        client = ChatOllama(model=settings.model, temperature=0, num_predict=600,\n                            base_url=\"http://127.0.0.1:11434\",\n                            client_kwargs={\"timeout\": 30, \"trust_env\": False})\n    return Adapter(settings, client, \"live\")\n",
      "highlight": [
        [
          50,
          55
        ]
      ],
      "goal": "Configure alternate local models on loopback only",
      "mentor": [
        "Keep local inference on the fixed loopback Ollama endpoint with environment proxies disabled. Allow an alternate installed local model for a later live comparison without changing evaluation data."
      ],
      "check": "Can --local-model redirect to a remote server?",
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
      "title": "Create command line benchmark control",
      "phase": "Model clients and CLI",
      "path": "src/grader_benchmark/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create command line benchmark control",
      "mentor": [
        "Expose three distinct execution modes: scripted fixture, locally computed lexical decisions and optional genuine model inference. Each mode produces correctly qualified scores and explicit privacy metadata."
      ],
      "check": "Which execution mode runs by default?",
      "links": [
        57
      ],
      "command": "touch src/grader_benchmark/cli.py",
      "output": "Expected: empty src/grader_benchmark/cli.py created.",
      "focus": null,
      "eventId": "file:src/grader_benchmark/cli.py"
    },
    {
      "id": 59,
      "title": "Import argument parsing and real evaluator",
      "phase": "Model clients and CLI",
      "path": "src/grader_benchmark/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, BackendError\nfrom .schema import load_gold, load_predictions\nfrom .clients import FixtureClient, LexicalClient, live_adapter\nfrom .benchmark import evaluate\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import argument parsing and real evaluator",
      "mentor": [
        "The CLI needs only standard argument handling, the validated loaders, the real evaluator and the separate model choices. Use a single report format for comparable configurations."
      ],
      "check": "Where is report arithmetic implemented?",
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
      "title": "Expose fixed data and mode options",
      "phase": "Model clients and CLI",
      "path": "src/grader_benchmark/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, BackendError\nfrom .schema import load_gold, load_predictions\nfrom .clients import FixtureClient, LexicalClient, live_adapter\nfrom .benchmark import evaluate\n\ndef main(argv=None) -> int:\n    parser = argparse.ArgumentParser(description=\"Evaluate the actual batch relevance grader.\")\n    parser.add_argument(\"--gold\", type=Path, default=Path(\"fixtures/gold.jsonl\"))\n    parser.add_argument(\"--predictions\", type=Path, default=Path(\"fixtures/predictions.jsonl\"))\n    parser.add_argument(\"--mode\", choices=[\"fixture\", \"lexical\", \"live\"], default=\"fixture\")\n    parser.add_argument(\"--threshold\", type=float, default=0.4)\n    parser.add_argument(\"--local-model\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n",
      "highlight": [
        [
          10,
          17
        ]
      ],
      "goal": "Expose fixed data and mode options",
      "mentor": [
        "Select fixture, lexical or live mode explicitly. Accept independent reference and fixture files, fixed lexical threshold, optional local model name and explicit authorization for non-private API experiments."
      ],
      "check": "How can a learner compare lexical thresholds?",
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
      "title": "Reject incompatible experiments before loading any model",
      "phase": "Model clients and CLI",
      "path": "src/grader_benchmark/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, BackendError\nfrom .schema import load_gold, load_predictions\nfrom .clients import FixtureClient, LexicalClient, live_adapter\nfrom .benchmark import evaluate\n\ndef main(argv=None) -> int:\n    parser = argparse.ArgumentParser(description=\"Evaluate the actual batch relevance grader.\")\n    parser.add_argument(\"--gold\", type=Path, default=Path(\"fixtures/gold.jsonl\"))\n    parser.add_argument(\"--predictions\", type=Path, default=Path(\"fixtures/predictions.jsonl\"))\n    parser.add_argument(\"--mode\", choices=[\"fixture\", \"lexical\", \"live\"], default=\"fixture\")\n    parser.add_argument(\"--threshold\", type=float, default=0.4)\n    parser.add_argument(\"--local-model\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    args = parser.parse_args(argv)\n    if not 0 < args.threshold <= 1:\n        parser.error(\"Threshold must lie in (0, 1].\")\n    if args.mode != \"live\" and (args.allow_api or args.local_model):\n        parser.error(\"API permission and local model selection require live mode.\")\n    try:\n        rows = load_gold(args.gold)\n",
      "highlight": [
        [
          18,
          24
        ]
      ],
      "goal": "Reject incompatible experiments before loading any model",
      "mentor": [
        "Validate the threshold and scope live-only options. This prevents an accidental API flag or model override from misleading a controlled local experiment or implying genuine model inference."
      ],
      "check": "Can fixture mode accidentally send an API request?",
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
      "title": "Construct only the selected adapter",
      "phase": "Model clients and CLI",
      "path": "src/grader_benchmark/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, BackendError\nfrom .schema import load_gold, load_predictions\nfrom .clients import FixtureClient, LexicalClient, live_adapter\nfrom .benchmark import evaluate\n\ndef main(argv=None) -> int:\n    parser = argparse.ArgumentParser(description=\"Evaluate the actual batch relevance grader.\")\n    parser.add_argument(\"--gold\", type=Path, default=Path(\"fixtures/gold.jsonl\"))\n    parser.add_argument(\"--predictions\", type=Path, default=Path(\"fixtures/predictions.jsonl\"))\n    parser.add_argument(\"--mode\", choices=[\"fixture\", \"lexical\", \"live\"], default=\"fixture\")\n    parser.add_argument(\"--threshold\", type=float, default=0.4)\n    parser.add_argument(\"--local-model\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    args = parser.parse_args(argv)\n    if not 0 < args.threshold <= 1:\n        parser.error(\"Threshold must lie in (0, 1].\")\n    if args.mode != \"live\" and (args.allow_api or args.local_model):\n        parser.error(\"API permission and local model selection require live mode.\")\n    try:\n        rows = load_gold(args.gold)\n        if args.mode == \"fixture\":\n            client = FixtureClient(load_predictions(args.predictions, {r.id for r in rows}))\n            adapter = Adapter(Settings(\"local\", \"scripted-fixture\"), client, \"fixture\")\n        elif args.mode == \"lexical\":\n            client = LexicalClient(args.threshold)\n            adapter = Adapter(Settings(\"local\", f\"lexical-overlap:{args.threshold:g}\"), client, \"lexical\")\n        else:\n            adapter = live_adapter(args.allow_api, args.local_model)\n",
      "highlight": [
        [
          25,
          32
        ]
      ],
      "goal": "Construct only the selected adapter",
      "mentor": [
        "Choose the independent fixture or locally computed baseline without reading hosted API settings. Genuine live execution alone constructs the SDK adapter with the explicitly selected local model or API permission."
      ],
      "check": "Which modes are actual inference from text?",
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
      "title": "Print complete actual output and fail incomplete runs",
      "phase": "Model clients and CLI",
      "path": "src/grader_benchmark/cli.py",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, BackendError\nfrom .schema import load_gold, load_predictions\nfrom .clients import FixtureClient, LexicalClient, live_adapter\nfrom .benchmark import evaluate\n\ndef main(argv=None) -> int:\n    parser = argparse.ArgumentParser(description=\"Evaluate the actual batch relevance grader.\")\n    parser.add_argument(\"--gold\", type=Path, default=Path(\"fixtures/gold.jsonl\"))\n    parser.add_argument(\"--predictions\", type=Path, default=Path(\"fixtures/predictions.jsonl\"))\n    parser.add_argument(\"--mode\", choices=[\"fixture\", \"lexical\", \"live\"], default=\"fixture\")\n    parser.add_argument(\"--threshold\", type=float, default=0.4)\n    parser.add_argument(\"--local-model\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    args = parser.parse_args(argv)\n    if not 0 < args.threshold <= 1:\n        parser.error(\"Threshold must lie in (0, 1].\")\n    if args.mode != \"live\" and (args.allow_api or args.local_model):\n        parser.error(\"API permission and local model selection require live mode.\")\n    try:\n        rows = load_gold(args.gold)\n        if args.mode == \"fixture\":\n            client = FixtureClient(load_predictions(args.predictions, {r.id for r in rows}))\n            adapter = Adapter(Settings(\"local\", \"scripted-fixture\"), client, \"fixture\")\n        elif args.mode == \"lexical\":\n            client = LexicalClient(args.threshold)\n            adapter = Adapter(Settings(\"local\", f\"lexical-overlap:{args.threshold:g}\"), client, \"lexical\")\n        else:\n            adapter = live_adapter(args.allow_api, args.local_model)\n        report = evaluate(rows, adapter)\n    except (ValueError, OSError, BackendError) as exc:\n        parser.error(str(exc))\n    print(json.dumps(report, indent=2, ensure_ascii=False))\n    return 0 if report[\"complete\"] and not report[\"validation_issues\"] else 2\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "highlight": [
        [
          33,
          40
        ]
      ],
      "goal": "Print complete actual output and fail incomplete runs",
      "mentor": [
        "Run the genuine grader for each fixed batch and print the measured report as JSON. Return nonzero for incomplete model decisions or invalid configuration to prevent false success."
      ],
      "check": "When does the benchmark return exit status two?",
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
      "title": "Create independent evaluation tests",
      "phase": "Contract tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create independent evaluation tests",
      "mentor": [
        "Exercise independently known fixture counts, strict data integrity and actual adapter requests, plus the failure semantics of the existing grader. Test the live boundary without sending external information."
      ],
      "check": "Why inspect the actual model messages?",
      "links": [
        63
      ],
      "command": "touch tests/test_benchmark.py",
      "output": "Expected: empty tests/test_benchmark.py created.",
      "focus": null,
      "eventId": "file:tests/test_benchmark.py"
    },
    {
      "id": 65,
      "title": "Import benchmark and actual SDK test interfaces",
      "phase": "Contract tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import benchmark and actual SDK test interfaces",
      "mentor": [
        "Use the installed application modules rather than alternative testing implementations. Import the earlier adapter and its settings so fixture requests execute the same production relevance grader path."
      ],
      "check": "Why import the installed evaluation module?",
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
      "title": "Load stable independent test data",
      "phase": "Contract tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n",
      "highlight": [
        [
          9,
          16
        ]
      ],
      "goal": "Load stable independent test data",
      "mentor": [
        "Read the included forty reference rows and their independently scripted predictions. Declare the fixture confusion counts explicitly in a test rather than deriving expected values from the metric code."
      ],
      "check": "What is the source of expected decisions?",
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
      "title": "Assert the independently known confusion cells",
      "phase": "Contract tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n",
      "highlight": [
        [
          18,
          25
        ]
      ],
      "goal": "Assert the independently known confusion cells",
      "mentor": [
        "Run all forty pairs through ten real upstream grade calls. Assert the predefined matrix and the derived precision and recall instead of simply comparing output to itself."
      ],
      "check": "What precision and recall should this scripted fixture yield?",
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
      "title": "Verify coverage error review and label isolation",
      "phase": "Contract tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n",
      "highlight": [
        [
          26,
          32
        ]
      ],
      "goal": "Verify coverage error review and label isolation",
      "mentor": [
        "Check ten actual calls, every accepted decision and all eight error examples. Assert that the captured model payload never contains reference labels, reasons or additional gold metadata."
      ],
      "check": "Do any gold explanations reach the grader?",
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
      "title": "Exercise all undefined metric denominators",
      "phase": "Contract tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n",
      "highlight": [
        [
          34,
          41
        ]
      ],
      "goal": "Exercise all undefined metric denominators",
      "mentor": [
        "Test the all-negative and all-missed extreme cases independently of the forty pair fixture. Precision or recall is null when its corresponding denominator does not exist."
      ],
      "check": "Is an undefined precision always the same as zero precision?",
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
      "title": "Reject incoherent metric inputs and invalid datasets",
      "phase": "Contract tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n",
      "highlight": [
        [
          43,
          50
        ]
      ],
      "goal": "Reject incoherent metric inputs and invalid datasets",
      "mentor": [
        "The measure must fail when IDs or label types do not match. Independently perturb the validated data and confirm that duplicate IDs or string booleans are rejected."
      ],
      "check": "Why fail on unmatched predicted IDs?",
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
      "title": "Apply four independent reference corruptions",
      "phase": "Contract tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n    if kind==\"duplicate\": lines.append(lines[0])\n    if kind==\"missing\": lines.pop()\n    if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')\n    if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')\n    path = tmp_path/\"bad.jsonl\"\n    path.write_text(\"\\n\".join(lines))\n    with pytest.raises(ValueError):\n        load_gold(path)\n",
      "highlight": [
        [
          51,
          58
        ]
      ],
      "goal": "Apply four independent reference corruptions",
      "mentor": [
        "Generate test-specific broken files without editing the original. This exercises strict key, type, pair population and uniqueness checks using the exact loader used by the CLI."
      ],
      "check": "Can JSON duplicate keys change the label unnoticed?",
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
      "title": "Validate independent prediction identifier alignment",
      "phase": "Contract tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n    if kind==\"duplicate\": lines.append(lines[0])\n    if kind==\"missing\": lines.pop()\n    if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')\n    if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')\n    path = tmp_path/\"bad.jsonl\"\n    path.write_text(\"\\n\".join(lines))\n    with pytest.raises(ValueError):\n        load_gold(path)\n\ndef test_prediction_alignment(tmp_path):\n    path = tmp_path/\"pred.jsonl\"\n    lines = PRED.read_text().splitlines()[::-1]\n    path.write_text(\"\\n\".join(lines))\n    assert load_predictions(path,set(DECISIONS)) == DECISIONS\n    path.write_text(\"\\n\".join(lines[:-1]))\n    with pytest.raises(ValueError):\n        load_predictions(path,set(DECISIONS))\n",
      "highlight": [
        [
          60,
          67
        ]
      ],
      "goal": "Validate independent prediction identifier alignment",
      "mentor": [
        "Reverse the fixture order and check that stable IDs preserve decisions. Then remove one decision and verify exact set validation refuses an incomplete fixture rather than changing the denominator."
      ],
      "check": "What happens when one fixture prediction is absent?",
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
      "title": "Verify the lexical score without using reference labels",
      "phase": "Contract tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n    if kind==\"duplicate\": lines.append(lines[0])\n    if kind==\"missing\": lines.pop()\n    if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')\n    if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')\n    path = tmp_path/\"bad.jsonl\"\n    path.write_text(\"\\n\".join(lines))\n    with pytest.raises(ValueError):\n        load_gold(path)\n\ndef test_prediction_alignment(tmp_path):\n    path = tmp_path/\"pred.jsonl\"\n    lines = PRED.read_text().splitlines()[::-1]\n    path.write_text(\"\\n\".join(lines))\n    assert load_predictions(path,set(DECISIONS)) == DECISIONS\n    path.write_text(\"\\n\".join(lines[:-1]))\n    with pytest.raises(ValueError):\n        load_predictions(path,set(DECISIONS))\n\ndef test_lexical_score():\n    assert lexical_score(\"What is a cache?\", \"A cache is fast.\") == 1\n    assert lexical_score(\"What is a cache?\", \"An index maps keys.\") == 0\n\n@pytest.mark.parametrize(\"threshold\",[0.4,0.65])\ndef test_lexical_reports(threshold):\n    report = evaluate(ROWS, Adapter(Settings(\"local\",\"lexical\"), LexicalClient(threshold),\"lexical\"))\n    assert report[\"complete\"] and report[\"valid_predictions\"] == 40\n",
      "highlight": [
        [
          69,
          76
        ]
      ],
      "goal": "Verify the lexical score without using reference labels",
      "mentor": [
        "Check two simple text pairs with independently known term overlap. Then run both preselected thresholds through the actual grader, ensuring all forty decisions are valid and computed."
      ],
      "check": "Does lexical mode require a running Ollama process?",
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
      "title": "Match actual decisions to independent token-set calculation",
      "phase": "Contract tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n    if kind==\"duplicate\": lines.append(lines[0])\n    if kind==\"missing\": lines.pop()\n    if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')\n    if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')\n    path = tmp_path/\"bad.jsonl\"\n    path.write_text(\"\\n\".join(lines))\n    with pytest.raises(ValueError):\n        load_gold(path)\n\ndef test_prediction_alignment(tmp_path):\n    path = tmp_path/\"pred.jsonl\"\n    lines = PRED.read_text().splitlines()[::-1]\n    path.write_text(\"\\n\".join(lines))\n    assert load_predictions(path,set(DECISIONS)) == DECISIONS\n    path.write_text(\"\\n\".join(lines[:-1]))\n    with pytest.raises(ValueError):\n        load_predictions(path,set(DECISIONS))\n\ndef test_lexical_score():\n    assert lexical_score(\"What is a cache?\", \"A cache is fast.\") == 1\n    assert lexical_score(\"What is a cache?\", \"An index maps keys.\") == 0\n\n@pytest.mark.parametrize(\"threshold\",[0.4,0.65])\ndef test_lexical_reports(threshold):\n    report = evaluate(ROWS, Adapter(Settings(\"local\",\"lexical\"), LexicalClient(threshold),\"lexical\"))\n    assert report[\"complete\"] and report[\"valid_predictions\"] == 40\n    import re\n    from grader_benchmark.clients import STOP\n    def terms(t): return set(re.findall(\"[a-z0-9]+\",t.lower()))-STOP\n    expected = {r.id: len(terms(r.question)&terms(r.chunk))/max(len(terms(r.question)),1)>=threshold for r in ROWS}\n    assert {r[\"id\"]:r[\"predicted\"] for r in report[\"rows\"]} == expected\n    assert sum(report[\"metrics\"][k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")) == 40\n    assert report[\"privacy\"]==\"local_only\" and report[\"mode\"]==\"lexical\"\n",
      "highlight": [
        [
          77,
          83
        ]
      ],
      "goal": "Match actual decisions to independent token-set calculation",
      "mentor": [
        "Recompute the threshold result using a simple independent reference expression in the test. Verify every observed decision and all forty confusion outcomes from the real parser."
      ],
      "check": "Can the computed lexical predictions differ from the scripted fixture?",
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
      "title": "Exercise operational failure and partial decision coverage",
      "phase": "Contract tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n    if kind==\"duplicate\": lines.append(lines[0])\n    if kind==\"missing\": lines.pop()\n    if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')\n    if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')\n    path = tmp_path/\"bad.jsonl\"\n    path.write_text(\"\\n\".join(lines))\n    with pytest.raises(ValueError):\n        load_gold(path)\n\ndef test_prediction_alignment(tmp_path):\n    path = tmp_path/\"pred.jsonl\"\n    lines = PRED.read_text().splitlines()[::-1]\n    path.write_text(\"\\n\".join(lines))\n    assert load_predictions(path,set(DECISIONS)) == DECISIONS\n    path.write_text(\"\\n\".join(lines[:-1]))\n    with pytest.raises(ValueError):\n        load_predictions(path,set(DECISIONS))\n\ndef test_lexical_score():\n    assert lexical_score(\"What is a cache?\", \"A cache is fast.\") == 1\n    assert lexical_score(\"What is a cache?\", \"An index maps keys.\") == 0\n\n@pytest.mark.parametrize(\"threshold\",[0.4,0.65])\ndef test_lexical_reports(threshold):\n    report = evaluate(ROWS, Adapter(Settings(\"local\",\"lexical\"), LexicalClient(threshold),\"lexical\"))\n    assert report[\"complete\"] and report[\"valid_predictions\"] == 40\n    import re\n    from grader_benchmark.clients import STOP\n    def terms(t): return set(re.findall(\"[a-z0-9]+\",t.lower()))-STOP\n    expected = {r.id: len(terms(r.question)&terms(r.chunk))/max(len(terms(r.question)),1)>=threshold for r in ROWS}\n    assert {r[\"id\"]:r[\"predicted\"] for r in report[\"rows\"]} == expected\n    assert sum(report[\"metrics\"][k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")) == 40\n    assert report[\"privacy\"]==\"local_only\" and report[\"mode\"]==\"lexical\"\n\n@pytest.mark.parametrize(\"reply\",[\"not-json\",'{\"grades\": []}'])\ndef test_invalid_decisions(reply):\n    class Broken:\n        def invoke(self,messages): return AIMessage(content=reply)\n    report = evaluate(ROWS,Adapter(Settings(\"local\",\"broken\"),Broken(),\"live\"))\n    assert report[\"invalid_predictions\"] == 40 and report[\"decision_coverage\"] == 0\n    assert not report[\"complete\"] and report[\"metrics\"][\"fn\"] == report[\"metrics\"][\"tn\"] == 20\n    assert report[\"validation_issues\"] > 0\n",
      "highlight": [
        [
          85,
          92
        ]
      ],
      "goal": "Exercise operational failure and partial decision coverage",
      "mentor": [
        "Return a malformed response or a valid envelope with missing grades through the actual model interface. The earlier grader must reject missing decisions and report zero accepted coverage."
      ],
      "check": "Why could a broken model still have twenty true negatives?",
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
      "title": "Prevent unauthorized API experiments",
      "phase": "Contract tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n    if kind==\"duplicate\": lines.append(lines[0])\n    if kind==\"missing\": lines.pop()\n    if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')\n    if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')\n    path = tmp_path/\"bad.jsonl\"\n    path.write_text(\"\\n\".join(lines))\n    with pytest.raises(ValueError):\n        load_gold(path)\n\ndef test_prediction_alignment(tmp_path):\n    path = tmp_path/\"pred.jsonl\"\n    lines = PRED.read_text().splitlines()[::-1]\n    path.write_text(\"\\n\".join(lines))\n    assert load_predictions(path,set(DECISIONS)) == DECISIONS\n    path.write_text(\"\\n\".join(lines[:-1]))\n    with pytest.raises(ValueError):\n        load_predictions(path,set(DECISIONS))\n\ndef test_lexical_score():\n    assert lexical_score(\"What is a cache?\", \"A cache is fast.\") == 1\n    assert lexical_score(\"What is a cache?\", \"An index maps keys.\") == 0\n\n@pytest.mark.parametrize(\"threshold\",[0.4,0.65])\ndef test_lexical_reports(threshold):\n    report = evaluate(ROWS, Adapter(Settings(\"local\",\"lexical\"), LexicalClient(threshold),\"lexical\"))\n    assert report[\"complete\"] and report[\"valid_predictions\"] == 40\n    import re\n    from grader_benchmark.clients import STOP\n    def terms(t): return set(re.findall(\"[a-z0-9]+\",t.lower()))-STOP\n    expected = {r.id: len(terms(r.question)&terms(r.chunk))/max(len(terms(r.question)),1)>=threshold for r in ROWS}\n    assert {r[\"id\"]:r[\"predicted\"] for r in report[\"rows\"]} == expected\n    assert sum(report[\"metrics\"][k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")) == 40\n    assert report[\"privacy\"]==\"local_only\" and report[\"mode\"]==\"lexical\"\n\n@pytest.mark.parametrize(\"reply\",[\"not-json\",'{\"grades\": []}'])\ndef test_invalid_decisions(reply):\n    class Broken:\n        def invoke(self,messages): return AIMessage(content=reply)\n    report = evaluate(ROWS,Adapter(Settings(\"local\",\"broken\"),Broken(),\"live\"))\n    assert report[\"invalid_predictions\"] == 40 and report[\"decision_coverage\"] == 0\n    assert not report[\"complete\"] and report[\"metrics\"][\"fn\"] == report[\"metrics\"][\"tn\"] == 20\n    assert report[\"validation_issues\"] > 0\n\ndef test_api_requires_consent(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"api\")\n    monkeypatch.setenv(\"API_MODEL\",\"test-only\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\",\"test-only\")\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(False,None)\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(True,\"alternative\")\n",
      "highlight": [
        [
          94,
          101
        ]
      ],
      "goal": "Prevent unauthorized API experiments",
      "mentor": [
        "Set synthetic hosted configuration values in an isolated test environment. Verify the explicit authorization gate refuses before constructing an API client or making any external request."
      ],
      "check": "Is a configured API key alone sufficient authorization?",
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
      "title": "Verify actual SDK loopback request serialization",
      "phase": "Contract tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n    if kind==\"duplicate\": lines.append(lines[0])\n    if kind==\"missing\": lines.pop()\n    if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')\n    if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')\n    path = tmp_path/\"bad.jsonl\"\n    path.write_text(\"\\n\".join(lines))\n    with pytest.raises(ValueError):\n        load_gold(path)\n\ndef test_prediction_alignment(tmp_path):\n    path = tmp_path/\"pred.jsonl\"\n    lines = PRED.read_text().splitlines()[::-1]\n    path.write_text(\"\\n\".join(lines))\n    assert load_predictions(path,set(DECISIONS)) == DECISIONS\n    path.write_text(\"\\n\".join(lines[:-1]))\n    with pytest.raises(ValueError):\n        load_predictions(path,set(DECISIONS))\n\ndef test_lexical_score():\n    assert lexical_score(\"What is a cache?\", \"A cache is fast.\") == 1\n    assert lexical_score(\"What is a cache?\", \"An index maps keys.\") == 0\n\n@pytest.mark.parametrize(\"threshold\",[0.4,0.65])\ndef test_lexical_reports(threshold):\n    report = evaluate(ROWS, Adapter(Settings(\"local\",\"lexical\"), LexicalClient(threshold),\"lexical\"))\n    assert report[\"complete\"] and report[\"valid_predictions\"] == 40\n    import re\n    from grader_benchmark.clients import STOP\n    def terms(t): return set(re.findall(\"[a-z0-9]+\",t.lower()))-STOP\n    expected = {r.id: len(terms(r.question)&terms(r.chunk))/max(len(terms(r.question)),1)>=threshold for r in ROWS}\n    assert {r[\"id\"]:r[\"predicted\"] for r in report[\"rows\"]} == expected\n    assert sum(report[\"metrics\"][k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")) == 40\n    assert report[\"privacy\"]==\"local_only\" and report[\"mode\"]==\"lexical\"\n\n@pytest.mark.parametrize(\"reply\",[\"not-json\",'{\"grades\": []}'])\ndef test_invalid_decisions(reply):\n    class Broken:\n        def invoke(self,messages): return AIMessage(content=reply)\n    report = evaluate(ROWS,Adapter(Settings(\"local\",\"broken\"),Broken(),\"live\"))\n    assert report[\"invalid_predictions\"] == 40 and report[\"decision_coverage\"] == 0\n    assert not report[\"complete\"] and report[\"metrics\"][\"fn\"] == report[\"metrics\"][\"tn\"] == 20\n    assert report[\"validation_issues\"] > 0\n\ndef test_api_requires_consent(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"api\")\n    monkeypatch.setenv(\"API_MODEL\",\"test-only\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\",\"test-only\")\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(False,None)\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(True,\"alternative\")\n\ndef test_live_sdk_wire(monkeypatch):\n    import httpx\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")\n    import grader_benchmark.clients as clients\n    original = clients.ChatOllama\n    calls = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n",
      "highlight": [
        [
          103,
          110
        ]
      ],
      "goal": "Verify actual SDK loopback request serialization",
      "mentor": [
        "Use an HTTPX mock transport on the real ChatOllama SDK. Inspect the exact outgoing endpoint and prompt payload and return model-shaped grades without making a live request."
      ],
      "check": "Does this wire test contact an installed trained model?",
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
      "title": "Inspect actual model and unlabeled wire payload",
      "phase": "Contract tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n    if kind==\"duplicate\": lines.append(lines[0])\n    if kind==\"missing\": lines.pop()\n    if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')\n    if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')\n    path = tmp_path/\"bad.jsonl\"\n    path.write_text(\"\\n\".join(lines))\n    with pytest.raises(ValueError):\n        load_gold(path)\n\ndef test_prediction_alignment(tmp_path):\n    path = tmp_path/\"pred.jsonl\"\n    lines = PRED.read_text().splitlines()[::-1]\n    path.write_text(\"\\n\".join(lines))\n    assert load_predictions(path,set(DECISIONS)) == DECISIONS\n    path.write_text(\"\\n\".join(lines[:-1]))\n    with pytest.raises(ValueError):\n        load_predictions(path,set(DECISIONS))\n\ndef test_lexical_score():\n    assert lexical_score(\"What is a cache?\", \"A cache is fast.\") == 1\n    assert lexical_score(\"What is a cache?\", \"An index maps keys.\") == 0\n\n@pytest.mark.parametrize(\"threshold\",[0.4,0.65])\ndef test_lexical_reports(threshold):\n    report = evaluate(ROWS, Adapter(Settings(\"local\",\"lexical\"), LexicalClient(threshold),\"lexical\"))\n    assert report[\"complete\"] and report[\"valid_predictions\"] == 40\n    import re\n    from grader_benchmark.clients import STOP\n    def terms(t): return set(re.findall(\"[a-z0-9]+\",t.lower()))-STOP\n    expected = {r.id: len(terms(r.question)&terms(r.chunk))/max(len(terms(r.question)),1)>=threshold for r in ROWS}\n    assert {r[\"id\"]:r[\"predicted\"] for r in report[\"rows\"]} == expected\n    assert sum(report[\"metrics\"][k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")) == 40\n    assert report[\"privacy\"]==\"local_only\" and report[\"mode\"]==\"lexical\"\n\n@pytest.mark.parametrize(\"reply\",[\"not-json\",'{\"grades\": []}'])\ndef test_invalid_decisions(reply):\n    class Broken:\n        def invoke(self,messages): return AIMessage(content=reply)\n    report = evaluate(ROWS,Adapter(Settings(\"local\",\"broken\"),Broken(),\"live\"))\n    assert report[\"invalid_predictions\"] == 40 and report[\"decision_coverage\"] == 0\n    assert not report[\"complete\"] and report[\"metrics\"][\"fn\"] == report[\"metrics\"][\"tn\"] == 20\n    assert report[\"validation_issues\"] > 0\n\ndef test_api_requires_consent(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"api\")\n    monkeypatch.setenv(\"API_MODEL\",\"test-only\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\",\"test-only\")\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(False,None)\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(True,\"alternative\")\n\ndef test_live_sdk_wire(monkeypatch):\n    import httpx\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")\n    import grader_benchmark.clients as clients\n    original = clients.ChatOllama\n    calls = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        body = json.loads(request.content)\n        assert body[\"model\"]==\"alternate-test-model\"\n        p = json.loads(body[\"messages\"][-1][\"content\"].split(\"\\nINPUT_JSON\\n\",1)[1])\n        assert all(set(d)=={\"id\",\"text\"} for d in p[\"documents\"])\n        calls.append(p)\n        grades = [dict(id=d[\"id\"],relevant=DECISIONS[d[\"id\"]]) for d in p[\"documents\"]]\n        return httpx.Response(200,json={\"model\":body[\"model\"],\"message\":{\"role\":\"assistant\",\n            \"content\":json.dumps({\"grades\":grades})},\"done\":True})\n",
      "highlight": [
        [
          111,
          118
        ]
      ],
      "goal": "Inspect actual model and unlabeled wire payload",
      "mentor": [
        "Check the alternate model name and decode exactly the same prior grader payload from the serialized SDK message. Produce a valid envelope with independent fixture answers."
      ],
      "check": "What does the wire contract prove?",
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
      "title": "Assert ten genuine SDK calls and report distinction",
      "phase": "Contract tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n    if kind==\"duplicate\": lines.append(lines[0])\n    if kind==\"missing\": lines.pop()\n    if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')\n    if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')\n    path = tmp_path/\"bad.jsonl\"\n    path.write_text(\"\\n\".join(lines))\n    with pytest.raises(ValueError):\n        load_gold(path)\n\ndef test_prediction_alignment(tmp_path):\n    path = tmp_path/\"pred.jsonl\"\n    lines = PRED.read_text().splitlines()[::-1]\n    path.write_text(\"\\n\".join(lines))\n    assert load_predictions(path,set(DECISIONS)) == DECISIONS\n    path.write_text(\"\\n\".join(lines[:-1]))\n    with pytest.raises(ValueError):\n        load_predictions(path,set(DECISIONS))\n\ndef test_lexical_score():\n    assert lexical_score(\"What is a cache?\", \"A cache is fast.\") == 1\n    assert lexical_score(\"What is a cache?\", \"An index maps keys.\") == 0\n\n@pytest.mark.parametrize(\"threshold\",[0.4,0.65])\ndef test_lexical_reports(threshold):\n    report = evaluate(ROWS, Adapter(Settings(\"local\",\"lexical\"), LexicalClient(threshold),\"lexical\"))\n    assert report[\"complete\"] and report[\"valid_predictions\"] == 40\n    import re\n    from grader_benchmark.clients import STOP\n    def terms(t): return set(re.findall(\"[a-z0-9]+\",t.lower()))-STOP\n    expected = {r.id: len(terms(r.question)&terms(r.chunk))/max(len(terms(r.question)),1)>=threshold for r in ROWS}\n    assert {r[\"id\"]:r[\"predicted\"] for r in report[\"rows\"]} == expected\n    assert sum(report[\"metrics\"][k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")) == 40\n    assert report[\"privacy\"]==\"local_only\" and report[\"mode\"]==\"lexical\"\n\n@pytest.mark.parametrize(\"reply\",[\"not-json\",'{\"grades\": []}'])\ndef test_invalid_decisions(reply):\n    class Broken:\n        def invoke(self,messages): return AIMessage(content=reply)\n    report = evaluate(ROWS,Adapter(Settings(\"local\",\"broken\"),Broken(),\"live\"))\n    assert report[\"invalid_predictions\"] == 40 and report[\"decision_coverage\"] == 0\n    assert not report[\"complete\"] and report[\"metrics\"][\"fn\"] == report[\"metrics\"][\"tn\"] == 20\n    assert report[\"validation_issues\"] > 0\n\ndef test_api_requires_consent(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"api\")\n    monkeypatch.setenv(\"API_MODEL\",\"test-only\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\",\"test-only\")\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(False,None)\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(True,\"alternative\")\n\ndef test_live_sdk_wire(monkeypatch):\n    import httpx\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")\n    import grader_benchmark.clients as clients\n    original = clients.ChatOllama\n    calls = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        body = json.loads(request.content)\n        assert body[\"model\"]==\"alternate-test-model\"\n        p = json.loads(body[\"messages\"][-1][\"content\"].split(\"\\nINPUT_JSON\\n\",1)[1])\n        assert all(set(d)=={\"id\",\"text\"} for d in p[\"documents\"])\n        calls.append(p)\n        grades = [dict(id=d[\"id\"],relevant=DECISIONS[d[\"id\"]]) for d in p[\"documents\"]]\n        return httpx.Response(200,json={\"model\":body[\"model\"],\"message\":{\"role\":\"assistant\",\n            \"content\":json.dumps({\"grades\":grades})},\"done\":True})\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(clients,\"ChatOllama\",factory)\n    report = evaluate(ROWS,live_adapter(False,\"alternate-test-model\"))\n    assert report[\"complete\"] and report[\"model_calls\"]==len(calls)==10\n    assert report[\"model\"]==\"alternate-test-model\" and report[\"privacy\"]==\"local_only\"\n    assert report[\"metrics\"][\"tp\"]==15\n",
      "highlight": [
        [
          119,
          126
        ]
      ],
      "goal": "Assert ten genuine SDK calls and report distinction",
      "mentor": [
        "Attach the mock transport to the SDK underlying HTTP client. Execute all ten actual grade requests and ensure the resulting report records the alternate model and local privacy."
      ],
      "check": "What does the alternate test model accuracy represent?",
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
      "title": "Verify runnable CLI report and explicit mode isolation",
      "phase": "Contract tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n    if kind==\"duplicate\": lines.append(lines[0])\n    if kind==\"missing\": lines.pop()\n    if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')\n    if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')\n    path = tmp_path/\"bad.jsonl\"\n    path.write_text(\"\\n\".join(lines))\n    with pytest.raises(ValueError):\n        load_gold(path)\n\ndef test_prediction_alignment(tmp_path):\n    path = tmp_path/\"pred.jsonl\"\n    lines = PRED.read_text().splitlines()[::-1]\n    path.write_text(\"\\n\".join(lines))\n    assert load_predictions(path,set(DECISIONS)) == DECISIONS\n    path.write_text(\"\\n\".join(lines[:-1]))\n    with pytest.raises(ValueError):\n        load_predictions(path,set(DECISIONS))\n\ndef test_lexical_score():\n    assert lexical_score(\"What is a cache?\", \"A cache is fast.\") == 1\n    assert lexical_score(\"What is a cache?\", \"An index maps keys.\") == 0\n\n@pytest.mark.parametrize(\"threshold\",[0.4,0.65])\ndef test_lexical_reports(threshold):\n    report = evaluate(ROWS, Adapter(Settings(\"local\",\"lexical\"), LexicalClient(threshold),\"lexical\"))\n    assert report[\"complete\"] and report[\"valid_predictions\"] == 40\n    import re\n    from grader_benchmark.clients import STOP\n    def terms(t): return set(re.findall(\"[a-z0-9]+\",t.lower()))-STOP\n    expected = {r.id: len(terms(r.question)&terms(r.chunk))/max(len(terms(r.question)),1)>=threshold for r in ROWS}\n    assert {r[\"id\"]:r[\"predicted\"] for r in report[\"rows\"]} == expected\n    assert sum(report[\"metrics\"][k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")) == 40\n    assert report[\"privacy\"]==\"local_only\" and report[\"mode\"]==\"lexical\"\n\n@pytest.mark.parametrize(\"reply\",[\"not-json\",'{\"grades\": []}'])\ndef test_invalid_decisions(reply):\n    class Broken:\n        def invoke(self,messages): return AIMessage(content=reply)\n    report = evaluate(ROWS,Adapter(Settings(\"local\",\"broken\"),Broken(),\"live\"))\n    assert report[\"invalid_predictions\"] == 40 and report[\"decision_coverage\"] == 0\n    assert not report[\"complete\"] and report[\"metrics\"][\"fn\"] == report[\"metrics\"][\"tn\"] == 20\n    assert report[\"validation_issues\"] > 0\n\ndef test_api_requires_consent(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"api\")\n    monkeypatch.setenv(\"API_MODEL\",\"test-only\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\",\"test-only\")\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(False,None)\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(True,\"alternative\")\n\ndef test_live_sdk_wire(monkeypatch):\n    import httpx\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")\n    import grader_benchmark.clients as clients\n    original = clients.ChatOllama\n    calls = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        body = json.loads(request.content)\n        assert body[\"model\"]==\"alternate-test-model\"\n        p = json.loads(body[\"messages\"][-1][\"content\"].split(\"\\nINPUT_JSON\\n\",1)[1])\n        assert all(set(d)=={\"id\",\"text\"} for d in p[\"documents\"])\n        calls.append(p)\n        grades = [dict(id=d[\"id\"],relevant=DECISIONS[d[\"id\"]]) for d in p[\"documents\"]]\n        return httpx.Response(200,json={\"model\":body[\"model\"],\"message\":{\"role\":\"assistant\",\n            \"content\":json.dumps({\"grades\":grades})},\"done\":True})\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(clients,\"ChatOllama\",factory)\n    report = evaluate(ROWS,live_adapter(False,\"alternate-test-model\"))\n    assert report[\"complete\"] and report[\"model_calls\"]==len(calls)==10\n    assert report[\"model\"]==\"alternate-test-model\" and report[\"privacy\"]==\"local_only\"\n    assert report[\"metrics\"][\"tp\"]==15\n\ndef test_cli_isolation(capsys,monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"api\")\n    assert main([])==0\n    report=json.loads(capsys.readouterr().out)\n    assert report[\"mode\"]==\"fixture\" and report[\"privacy\"]==\"local_only\"\n    with pytest.raises(SystemExit) as exc:\n        main([\"--allow-api\"])\n    assert exc.value.code==2\n",
      "highlight": [
        [
          128,
          135
        ]
      ],
      "goal": "Verify runnable CLI report and explicit mode isolation",
      "mentor": [
        "Invoke the actual console entry point with synthetic fixtures while a hosted setting is present. Default fixture mode remains local, and incompatible consent flags are rejected."
      ],
      "check": "Does a hosted environment setting change default fixture execution?",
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
      "title": "Mark authorized API reports non-private",
      "phase": "Contract tests",
      "path": "tests/test_benchmark.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n    if kind==\"duplicate\": lines.append(lines[0])\n    if kind==\"missing\": lines.pop()\n    if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')\n    if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')\n    path = tmp_path/\"bad.jsonl\"\n    path.write_text(\"\\n\".join(lines))\n    with pytest.raises(ValueError):\n        load_gold(path)\n\ndef test_prediction_alignment(tmp_path):\n    path = tmp_path/\"pred.jsonl\"\n    lines = PRED.read_text().splitlines()[::-1]\n    path.write_text(\"\\n\".join(lines))\n    assert load_predictions(path,set(DECISIONS)) == DECISIONS\n    path.write_text(\"\\n\".join(lines[:-1]))\n    with pytest.raises(ValueError):\n        load_predictions(path,set(DECISIONS))\n\ndef test_lexical_score():\n    assert lexical_score(\"What is a cache?\", \"A cache is fast.\") == 1\n    assert lexical_score(\"What is a cache?\", \"An index maps keys.\") == 0\n\n@pytest.mark.parametrize(\"threshold\",[0.4,0.65])\ndef test_lexical_reports(threshold):\n    report = evaluate(ROWS, Adapter(Settings(\"local\",\"lexical\"), LexicalClient(threshold),\"lexical\"))\n    assert report[\"complete\"] and report[\"valid_predictions\"] == 40\n    import re\n    from grader_benchmark.clients import STOP\n    def terms(t): return set(re.findall(\"[a-z0-9]+\",t.lower()))-STOP\n    expected = {r.id: len(terms(r.question)&terms(r.chunk))/max(len(terms(r.question)),1)>=threshold for r in ROWS}\n    assert {r[\"id\"]:r[\"predicted\"] for r in report[\"rows\"]} == expected\n    assert sum(report[\"metrics\"][k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")) == 40\n    assert report[\"privacy\"]==\"local_only\" and report[\"mode\"]==\"lexical\"\n\n@pytest.mark.parametrize(\"reply\",[\"not-json\",'{\"grades\": []}'])\ndef test_invalid_decisions(reply):\n    class Broken:\n        def invoke(self,messages): return AIMessage(content=reply)\n    report = evaluate(ROWS,Adapter(Settings(\"local\",\"broken\"),Broken(),\"live\"))\n    assert report[\"invalid_predictions\"] == 40 and report[\"decision_coverage\"] == 0\n    assert not report[\"complete\"] and report[\"metrics\"][\"fn\"] == report[\"metrics\"][\"tn\"] == 20\n    assert report[\"validation_issues\"] > 0\n\ndef test_api_requires_consent(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"api\")\n    monkeypatch.setenv(\"API_MODEL\",\"test-only\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\",\"test-only\")\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(False,None)\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(True,\"alternative\")\n\ndef test_live_sdk_wire(monkeypatch):\n    import httpx\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")\n    import grader_benchmark.clients as clients\n    original = clients.ChatOllama\n    calls = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        body = json.loads(request.content)\n        assert body[\"model\"]==\"alternate-test-model\"\n        p = json.loads(body[\"messages\"][-1][\"content\"].split(\"\\nINPUT_JSON\\n\",1)[1])\n        assert all(set(d)=={\"id\",\"text\"} for d in p[\"documents\"])\n        calls.append(p)\n        grades = [dict(id=d[\"id\"],relevant=DECISIONS[d[\"id\"]]) for d in p[\"documents\"]]\n        return httpx.Response(200,json={\"model\":body[\"model\"],\"message\":{\"role\":\"assistant\",\n            \"content\":json.dumps({\"grades\":grades})},\"done\":True})\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(clients,\"ChatOllama\",factory)\n    report = evaluate(ROWS,live_adapter(False,\"alternate-test-model\"))\n    assert report[\"complete\"] and report[\"model_calls\"]==len(calls)==10\n    assert report[\"model\"]==\"alternate-test-model\" and report[\"privacy\"]==\"local_only\"\n    assert report[\"metrics\"][\"tp\"]==15\n\ndef test_cli_isolation(capsys,monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"api\")\n    assert main([])==0\n    report=json.loads(capsys.readouterr().out)\n    assert report[\"mode\"]==\"fixture\" and report[\"privacy\"]==\"local_only\"\n    with pytest.raises(SystemExit) as exc:\n        main([\"--allow-api\"])\n    assert exc.value.code==2\n\ndef test_api_privacy_marker():\n    client = FixtureClient(DECISIONS)\n    report = evaluate(ROWS,Adapter(Settings(\"api\",\"mock-hosted\"),client,\"fixture\"))\n    assert report[\"backend\"]==\"api\" and report[\"privacy\"]==\"non_private_api\"\n    assert report[\"mode\"]==\"fixture\" and report[\"model_calls\"]==10\n",
      "highlight": [
        [
          137,
          141
        ]
      ],
      "goal": "Mark authorized API reports non-private",
      "mentor": [
        "Use an intercepted fixture client with API settings to exercise the provenance projection without connecting to a hosted service. Every API backend report explicitly identifies its non-private boundary."
      ],
      "check": "Does the API marker test send data outside the machine?",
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
      "title": "Inspect actual authored files",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect actual authored files",
      "mentor": [
        "Inspect all authored application modules, synthetic data and independent test files. Generated dependency locks and browser replay artifacts are separate from these files used by Python."
      ],
      "check": "Why exclude cache folders from source control?",
      "links": [
        81
      ],
      "command": "find src tests fixtures -type f \\( -name \"*.py\" -o -name \"*.jsonl\" \\) | sort",
      "output": "fixtures/gold.jsonl\nfixtures/predictions.jsonl\nsrc/grader_benchmark/__init__.py\nsrc/grader_benchmark/benchmark.py\nsrc/grader_benchmark/cli.py\nsrc/grader_benchmark/clients.py\nsrc/grader_benchmark/metrics.py\nsrc/grader_benchmark/schema.py\ntests/test_benchmark.py",
      "focus": null,
      "eventId": "step:82"
    },
    {
      "id": 83,
      "title": "Inspect the package definition",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the package definition",
      "mentor": [
        "Review the actual pinned package definition before installation. It links to the existing grader and model adapter so the benchmark is not merely a standalone simulated calculation."
      ],
      "check": "What package provides the installed benchmark command?",
      "links": [
        82
      ],
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"document-grader-benchmark\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"document-grader==0.1.0\", \"switchable-llm==0.1.0\", \"httpx[socks]==0.28.1\"]\n\n[tool.uv.sources]\ndocument-grader = {path = \"../../ai-d03-m04-batch-document-relevance-grader/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\n\n[project.scripts]\nbenchmark-grader = \"grader_benchmark.cli:main\"\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]",
      "focus": null,
      "eventId": "step:83"
    },
    {
      "id": 84,
      "title": "Resolve dependencies",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Resolve dependencies",
      "mentor": [
        "Resolve actual previous packages into a locked environment using the tested version of Python. The generated lock records the exact complete dependency graph for future runs."
      ],
      "check": "How should the lock be regenerated?",
      "links": [
        83
      ],
      "command": "uv lock --python 3.12",
      "output": "Observed: 53 packages resolved; uv.lock created.",
      "focus": null,
      "eventId": "step:84"
    },
    {
      "id": 85,
      "title": "Install the locked dependencies",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the locked dependencies",
      "mentor": [
        "Install the exact dependency graph before executing the benchmark. This creates a console command that imports the genuine earlier relevance grader and uses its real validation behavior."
      ],
      "check": "What does --locked prevent?",
      "links": [
        84
      ],
      "command": "uv sync --locked --python 3.12",
      "output": "Observed: 51 packages installed.",
      "focus": null,
      "eventId": "step:85"
    },
    {
      "id": 86,
      "title": "Run the independent known confusion matrix",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the independent known confusion matrix",
      "mentor": [
        "Execute all forty reference pairs through the actual earlier grader using the controlled response file. The independently expected confusion counts are fifteen, three, five and seventeen."
      ],
      "check": "What does this experiment verify?",
      "links": [
        85
      ],
      "command": "uv run --locked benchmark-grader --mode fixture",
      "output": "{\n  \"mode\": \"fixture\",\n  \"backend\": \"local\",\n  \"model\": \"scripted-fixture\",\n  \"privacy\": \"local_only\",\n  \"label_origin\": \"assistant_authored_provisional_human_review_pending\",\n  \"pair_count\": 40,\n  \"batches\": 10,\n  \"model_calls\": 10,\n  \"input_sha256\": \"de227a19d09e459d8d6a128d0df781f1782441445d09acd1b51b1ff48b56613c\",\n  \"valid_predictions\": 40,\n  \"invalid_predictions\": 0,\n  \"decision_coverage\": 1.0,\n  \"validation_issues\": 0,\n  \"complete\": true,\n  \"metrics\": {\n    \"tp\": 15,\n    \"fp\": 3,\n    \"fn\": 5,\n    \"tn\": 17,\n    \"precision\": 0.8333333333333334,\n    \"recall\": 0.75,\n    \"f1\": 0.7894736842105263,\n    \"accuracy\": 0.8\n  },\n  \"rows\": [\n    {\n      \"id\": \"P01\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P02\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P03\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P04\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P05\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P06\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P07\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P08\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P09\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P10\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P11\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P12\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P13\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P14\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P15\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P16\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P17\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P18\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P19\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P20\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P21\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P22\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P23\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P24\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P25\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P26\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P27\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P28\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P29\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P30\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P31\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P32\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P33\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P34\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P35\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P36\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P37\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P38\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P39\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P40\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    }\n  ],\n  \"errors\": [\n    {\n      \"id\": \"P04\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"What does a cache store in memory?\",\n      \"chunk\": \"A database index maps lookup keys to record locations.\",\n      \"reason\": \"Describes a different structure.\"\n    },\n    {\n      \"id\": \"P07\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does an embedding represent text?\",\n      \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\",\n      \"reason\": \"Equivalent semantic vector description.\"\n    },\n    {\n      \"id\": \"P15\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does a page reference identify the origin of a retrieved passage?\",\n      \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\",\n      \"reason\": \"Explains provenance carried with the passage.\"\n    },\n    {\n      \"id\": \"P16\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"How does a page reference identify the origin of a retrieved passage?\",\n      \"chunk\": \"A page reference can be displayed in a smaller font.\",\n      \"reason\": \"Formatting does not identify the source.\"\n    },\n    {\n      \"id\": \"P24\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How do backup copies help recover accidentally deleted data?\",\n      \"chunk\": \"A snapshot preserves an earlier version that can be reinstated after a loss.\",\n      \"reason\": \"Explains recovery using retained versions.\"\n    },\n    {\n      \"id\": \"P31\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"When may an agent send a query to web search?\",\n      \"chunk\": \"A web request requires explicit authorization and a query that passes the privacy gate.\",\n      \"reason\": \"States authorization and sanitization conditions.\"\n    },\n    {\n      \"id\": \"P39\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"What should a RAG usefulness judge evaluate?\",\n      \"chunk\": \"Grounding alone checks whether the facts are supported by the source.\",\n      \"reason\": \"Does not specify the usefulness criteria.\"\n    },\n    {\n      \"id\": \"P40\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"What should a RAG usefulness judge evaluate?\",\n      \"chunk\": \"An answer can be accurate but incomplete; usefulness requires answering what the person actually asked.\",\n      \"reason\": \"Explains completeness and original intent.\"\n    }\n  ]\n}",
      "focus": null,
      "eventId": "step:86"
    },
    {
      "id": 87,
      "title": "Measure actual local lexical baseline at threshold 0.4",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Measure actual local lexical baseline at threshold 0.4",
      "mentor": [
        "Run the simple actual local overlap scorer on every passage. Unlike scripted fixture responses, these predictions are computed from text alone; inspect the false negatives and positives."
      ],
      "check": "What explains poor recall in this lexical test?",
      "links": [
        86
      ],
      "command": "uv run --locked benchmark-grader --mode lexical --threshold 0.4",
      "output": "{\n  \"mode\": \"lexical\",\n  \"backend\": \"local\",\n  \"model\": \"lexical-overlap:0.4\",\n  \"privacy\": \"local_only\",\n  \"label_origin\": \"assistant_authored_provisional_human_review_pending\",\n  \"pair_count\": 40,\n  \"batches\": 10,\n  \"model_calls\": 10,\n  \"input_sha256\": \"de227a19d09e459d8d6a128d0df781f1782441445d09acd1b51b1ff48b56613c\",\n  \"valid_predictions\": 40,\n  \"invalid_predictions\": 0,\n  \"decision_coverage\": 1.0,\n  \"validation_issues\": 0,\n  \"complete\": true,\n  \"metrics\": {\n    \"tp\": 6,\n    \"fp\": 5,\n    \"fn\": 14,\n    \"tn\": 15,\n    \"precision\": 0.5454545454545454,\n    \"recall\": 0.3,\n    \"f1\": 0.3870967741935484,\n    \"accuracy\": 0.525\n  },\n  \"rows\": [\n    {\n      \"id\": \"P01\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P02\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P03\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P04\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P05\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P06\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P07\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P08\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P09\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P10\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P11\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P12\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P13\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P14\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P15\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P16\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P17\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P18\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P19\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P20\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P21\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P22\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P23\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P24\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P25\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P26\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P27\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P28\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P29\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P30\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P31\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P32\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P33\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P34\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P35\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P36\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P37\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P38\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P39\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P40\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    }\n  ],\n  \"errors\": [\n    {\n      \"id\": \"P03\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"What does a cache store in memory?\",\n      \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\",\n      \"reason\": \"Paraphrases what is retained.\"\n    },\n    {\n      \"id\": \"P06\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does an embedding represent text?\",\n      \"chunk\": \"An embedding encodes a sentence as a numerical vector.\",\n      \"reason\": \"Direct numerical representation.\"\n    },\n    {\n      \"id\": \"P07\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does an embedding represent text?\",\n      \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\",\n      \"reason\": \"Equivalent semantic vector description.\"\n    },\n    {\n      \"id\": \"P09\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"Why must the query embedding use the same model as the index?\",\n      \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\",\n      \"reason\": \"Explains the comparable geometry.\"\n    },\n    {\n      \"id\": \"P11\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"Why must the query embedding use the same model as the index?\",\n      \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\",\n      \"reason\": \"Explains prevention of incompatible vector comparisons.\"\n    },\n    {\n      \"id\": \"P14\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does a page reference identify the origin of a retrieved passage?\",\n      \"chunk\": \"The citation records the source document filename and page number.\",\n      \"reason\": \"Identifies document and location.\"\n    },\n    {\n      \"id\": \"P15\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does a page reference identify the origin of a retrieved passage?\",\n      \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\",\n      \"reason\": \"Explains provenance carried with the passage.\"\n    },\n    {\n      \"id\": \"P18\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"How does vector search choose similar documents?\",\n      \"chunk\": \"Vector search can persist a collection on disk.\",\n      \"reason\": \"Storage is unrelated to ranking.\"\n    },\n    {\n      \"id\": \"P19\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does vector search choose similar documents?\",\n      \"chunk\": \"A nearest-neighbor lookup selects passages close to the request representation.\",\n      \"reason\": \"Paraphrases nearest-neighbor selection.\"\n    },\n    {\n      \"id\": \"P22\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How do backup copies help recover accidentally deleted data?\",\n      \"chunk\": \"Restore the deleted file from a previously saved copy.\",\n      \"reason\": \"Direct recovery procedure.\"\n    },\n    {\n      \"id\": \"P24\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How do backup copies help recover accidentally deleted data?\",\n      \"chunk\": \"A snapshot preserves an earlier version that can be reinstated after a loss.\",\n      \"reason\": \"Explains recovery using retained versions.\"\n    },\n    {\n      \"id\": \"P25\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"When should a factual RAG agent refuse to answer?\",\n      \"chunk\": \"Refuse when the retrieved passages do not contain sufficient evidence for the requested facts.\",\n      \"reason\": \"States the evidence condition.\"\n    },\n    {\n      \"id\": \"P26\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"When should a factual RAG agent refuse to answer?\",\n      \"chunk\": \"The factual RAG agent can run a route classifier before retrieving passages.\",\n      \"reason\": \"Routing alone does not define refusal.\"\n    },\n    {\n      \"id\": \"P27\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"When should a factual RAG agent refuse to answer?\",\n      \"chunk\": \"If the remaining sources cannot substantiate an answer, abstain rather than invent details.\",\n      \"reason\": \"Paraphrases evidence-based refusal.\"\n    },\n    {\n      \"id\": \"P28\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"When should a factual RAG agent refuse to answer?\",\n      \"chunk\": \"A RAG agent may explain how its index was built.\",\n      \"reason\": \"Describes possible subject matter, not refusal criteria.\"\n    },\n    {\n      \"id\": \"P30\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"When may an agent send a query to web search?\",\n      \"chunk\": \"A web search result may contain a title and URL.\",\n      \"reason\": \"Describes response fields.\"\n    },\n    {\n      \"id\": \"P34\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"How does a relevance grader differ from grounding?\",\n      \"chunk\": \"A relevance grader may receive four passages in one request.\",\n      \"reason\": \"Batching does not distinguish the concepts.\"\n    },\n    {\n      \"id\": \"P38\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"What should a RAG usefulness judge evaluate?\",\n      \"chunk\": \"It should check whether the answer directly satisfies the original task and covers its important requirements.\",\n      \"reason\": \"Defines usefulness by task fulfillment.\"\n    },\n    {\n      \"id\": \"P40\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"What should a RAG usefulness judge evaluate?\",\n      \"chunk\": \"An answer can be accurate but incomplete; usefulness requires answering what the person actually asked.\",\n      \"reason\": \"Explains completeness and original intent.\"\n    }\n  ]\n}",
      "focus": null,
      "eventId": "step:87"
    },
    {
      "id": 88,
      "title": "Compare the stricter local threshold 0.65",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Compare the stricter local threshold 0.65",
      "mentor": [
        "Run the same actual text-based baseline with a stricter fixed threshold. Observe how retaining fewer passages removes false positives while discarding many relevant ones on this dataset."
      ],
      "check": "Why does perfect precision not guarantee a useful grader?",
      "links": [
        87
      ],
      "command": "uv run --locked benchmark-grader --mode lexical --threshold 0.65",
      "output": "{\n  \"mode\": \"lexical\",\n  \"backend\": \"local\",\n  \"model\": \"lexical-overlap:0.65\",\n  \"privacy\": \"local_only\",\n  \"label_origin\": \"assistant_authored_provisional_human_review_pending\",\n  \"pair_count\": 40,\n  \"batches\": 10,\n  \"model_calls\": 10,\n  \"input_sha256\": \"de227a19d09e459d8d6a128d0df781f1782441445d09acd1b51b1ff48b56613c\",\n  \"valid_predictions\": 40,\n  \"invalid_predictions\": 0,\n  \"decision_coverage\": 1.0,\n  \"validation_issues\": 0,\n  \"complete\": true,\n  \"metrics\": {\n    \"tp\": 2,\n    \"fp\": 0,\n    \"fn\": 18,\n    \"tn\": 20,\n    \"precision\": 1.0,\n    \"recall\": 0.1,\n    \"f1\": 0.18181818181818182,\n    \"accuracy\": 0.55\n  },\n  \"rows\": [\n    {\n      \"id\": \"P01\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P02\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P03\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P04\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P05\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P06\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P07\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P08\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P09\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P10\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P11\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P12\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P13\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P14\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P15\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P16\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P17\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P18\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P19\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P20\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P21\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P22\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P23\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P24\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P25\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P26\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P27\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P28\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P29\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P30\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P31\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P32\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P33\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P34\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P35\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P36\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P37\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P38\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P39\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P40\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    }\n  ],\n  \"errors\": [\n    {\n      \"id\": \"P03\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"What does a cache store in memory?\",\n      \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\",\n      \"reason\": \"Paraphrases what is retained.\"\n    },\n    {\n      \"id\": \"P06\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does an embedding represent text?\",\n      \"chunk\": \"An embedding encodes a sentence as a numerical vector.\",\n      \"reason\": \"Direct numerical representation.\"\n    },\n    {\n      \"id\": \"P07\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does an embedding represent text?\",\n      \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\",\n      \"reason\": \"Equivalent semantic vector description.\"\n    },\n    {\n      \"id\": \"P09\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"Why must the query embedding use the same model as the index?\",\n      \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\",\n      \"reason\": \"Explains the comparable geometry.\"\n    },\n    {\n      \"id\": \"P11\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"Why must the query embedding use the same model as the index?\",\n      \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\",\n      \"reason\": \"Explains prevention of incompatible vector comparisons.\"\n    },\n    {\n      \"id\": \"P14\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does a page reference identify the origin of a retrieved passage?\",\n      \"chunk\": \"The citation records the source document filename and page number.\",\n      \"reason\": \"Identifies document and location.\"\n    },\n    {\n      \"id\": \"P15\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does a page reference identify the origin of a retrieved passage?\",\n      \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\",\n      \"reason\": \"Explains provenance carried with the passage.\"\n    },\n    {\n      \"id\": \"P17\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does vector search choose similar documents?\",\n      \"chunk\": \"Vector search ranks candidate documents by cosine similarity to the query vector.\",\n      \"reason\": \"Describes similarity ranking.\"\n    },\n    {\n      \"id\": \"P19\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does vector search choose similar documents?\",\n      \"chunk\": \"A nearest-neighbor lookup selects passages close to the request representation.\",\n      \"reason\": \"Paraphrases nearest-neighbor selection.\"\n    },\n    {\n      \"id\": \"P22\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How do backup copies help recover accidentally deleted data?\",\n      \"chunk\": \"Restore the deleted file from a previously saved copy.\",\n      \"reason\": \"Direct recovery procedure.\"\n    },\n    {\n      \"id\": \"P24\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How do backup copies help recover accidentally deleted data?\",\n      \"chunk\": \"A snapshot preserves an earlier version that can be reinstated after a loss.\",\n      \"reason\": \"Explains recovery using retained versions.\"\n    },\n    {\n      \"id\": \"P25\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"When should a factual RAG agent refuse to answer?\",\n      \"chunk\": \"Refuse when the retrieved passages do not contain sufficient evidence for the requested facts.\",\n      \"reason\": \"States the evidence condition.\"\n    },\n    {\n      \"id\": \"P27\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"When should a factual RAG agent refuse to answer?\",\n      \"chunk\": \"If the remaining sources cannot substantiate an answer, abstain rather than invent details.\",\n      \"reason\": \"Paraphrases evidence-based refusal.\"\n    },\n    {\n      \"id\": \"P29\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"When may an agent send a query to web search?\",\n      \"chunk\": \"A web search recommendation is only a routing suggestion, not permission.\",\n      \"reason\": \"Clarifies the recommendation is insufficient.\"\n    },\n    {\n      \"id\": \"P31\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"When may an agent send a query to web search?\",\n      \"chunk\": \"A web request requires explicit authorization and a query that passes the privacy gate.\",\n      \"reason\": \"States authorization and sanitization conditions.\"\n    },\n    {\n      \"id\": \"P35\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does a relevance grader differ from grounding?\",\n      \"chunk\": \"Grounding compares the proposed assertion to source facts, while relevance filters candidate evidence before drafting.\",\n      \"reason\": \"Explains different objects of judgment.\"\n    },\n    {\n      \"id\": \"P38\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"What should a RAG usefulness judge evaluate?\",\n      \"chunk\": \"It should check whether the answer directly satisfies the original task and covers its important requirements.\",\n      \"reason\": \"Defines usefulness by task fulfillment.\"\n    },\n    {\n      \"id\": \"P40\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"What should a RAG usefulness judge evaluate?\",\n      \"chunk\": \"An answer can be accurate but incomplete; usefulness requires answering what the person actually asked.\",\n      \"reason\": \"Explains completeness and original intent.\"\n    }\n  ]\n}",
      "focus": null,
      "eventId": "step:88"
    },
    {
      "id": 89,
      "title": "Run independent benchmark contract checks",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run independent benchmark contract checks",
      "mentor": [
        "Run independent confusion counts, strict data contracts, lexical prediction checks, operational failure reporting, privacy gates and intercepted actual SDK serialization. These checks do not imply trained model accuracy."
      ],
      "check": "Do simulated model replies prove a trained model is accurate?",
      "links": [
        88
      ],
      "command": "uv run --locked pytest -q",
      "output": "21 passed (actual verified result; timing varies).",
      "focus": null,
      "eventId": "step:89"
    },
    {
      "id": 90,
      "title": "Check whether actual local inference is available",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check whether actual local inference is available",
      "mentor": [
        "Check the loopback service before requesting genuine model predictions. No Ollama runtime or model was available here, so do not report fixture or lexical scores as trained inference."
      ],
      "check": "Why is real local language model quality still pending?",
      "links": [
        89
      ],
      "command": "curl --max-time 2 http://127.0.0.1:11434/api/tags",
      "output": "Observed: connection refused. Ollama not available here.",
      "focus": null,
      "eventId": "step:90"
    },
    {
      "id": 91,
      "title": "Run the default installed local model when available",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the default installed local model when available",
      "mentor": [
        "Once an installed Ollama model is running, measure actual live relevance on the same reference pairs. Compare precision and recall only when all decisions are valid."
      ],
      "check": "When can the live metrics be interpreted as complete?",
      "links": [
        90
      ],
      "command": "uv run --locked benchmark-grader --mode live --local-model llama3.1:8b",
      "output": "Expected: model-dependent actual report, not executed here.",
      "focus": null,
      "eventId": "step:91"
    },
    {
      "id": 92,
      "title": "Compare an alternate installed local model",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Compare an alternate installed local model",
      "mentor": [
        "If the initial live model performs poorly, compare a separately installed alternate local model using the exact same dataset. This command requires that model to be installed."
      ],
      "check": "Should a different model use different test examples?",
      "links": [
        91
      ],
      "command": "uv run --locked benchmark-grader --mode live --local-model qwen2.5:7b",
      "output": "Expected: model-dependent actual report, not executed here.",
      "focus": null,
      "eventId": "step:92"
    }
  ],
  "result": {
    "id": 93,
    "title": "Your finished document grader benchmark",
    "description": "Actual captured CLI reports for the scripted matrix and two locally computed lexical thresholds. Inspect each pair decision, validation coverage, metric and full error context. No trained model output was captured.",
    "examples": [
      {
        "title": "Run the independent known confusion matrix",
        "url": "uv run --locked benchmark-grader --mode fixture",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"mode\": \"fixture\",\n  \"backend\": \"local\",\n  \"model\": \"scripted-fixture\",\n  \"privacy\": \"local_only\",\n  \"label_origin\": \"assistant_authored_provisional_human_review_pending\",\n  \"pair_count\": 40,\n  \"batches\": 10,\n  \"model_calls\": 10,\n  \"input_sha256\": \"de227a19d09e459d8d6a128d0df781f1782441445d09acd1b51b1ff48b56613c\",\n  \"valid_predictions\": 40,\n  \"invalid_predictions\": 0,\n  \"decision_coverage\": 1.0,\n  \"validation_issues\": 0,\n  \"complete\": true,\n  \"metrics\": {\n    \"tp\": 15,\n    \"fp\": 3,\n    \"fn\": 5,\n    \"tn\": 17,\n    \"precision\": 0.8333333333333334,\n    \"recall\": 0.75,\n    \"f1\": 0.7894736842105263,\n    \"accuracy\": 0.8\n  },\n  \"rows\": [\n    {\n      \"id\": \"P01\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P02\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P03\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P04\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P05\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P06\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P07\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P08\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P09\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P10\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P11\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P12\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P13\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P14\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P15\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P16\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P17\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P18\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P19\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P20\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P21\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P22\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P23\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P24\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P25\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P26\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P27\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P28\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P29\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P30\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P31\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P32\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P33\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P34\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P35\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P36\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P37\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P38\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P39\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P40\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    }\n  ],\n  \"errors\": [\n    {\n      \"id\": \"P04\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"What does a cache store in memory?\",\n      \"chunk\": \"A database index maps lookup keys to record locations.\",\n      \"reason\": \"Describes a different structure.\"\n    },\n    {\n      \"id\": \"P07\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does an embedding represent text?\",\n      \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\",\n      \"reason\": \"Equivalent semantic vector description.\"\n    },\n    {\n      \"id\": \"P15\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does a page reference identify the origin of a retrieved passage?\",\n      \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\",\n      \"reason\": \"Explains provenance carried with the passage.\"\n    },\n    {\n      \"id\": \"P16\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"How does a page reference identify the origin of a retrieved passage?\",\n      \"chunk\": \"A page reference can be displayed in a smaller font.\",\n      \"reason\": \"Formatting does not identify the source.\"\n    },\n    {\n      \"id\": \"P24\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How do backup copies help recover accidentally deleted data?\",\n      \"chunk\": \"A snapshot preserves an earlier version that can be reinstated after a loss.\",\n      \"reason\": \"Explains recovery using retained versions.\"\n    },\n    {\n      \"id\": \"P31\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"When may an agent send a query to web search?\",\n      \"chunk\": \"A web request requires explicit authorization and a query that passes the privacy gate.\",\n      \"reason\": \"States authorization and sanitization conditions.\"\n    },\n    {\n      \"id\": \"P39\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"What should a RAG usefulness judge evaluate?\",\n      \"chunk\": \"Grounding alone checks whether the facts are supported by the source.\",\n      \"reason\": \"Does not specify the usefulness criteria.\"\n    },\n    {\n      \"id\": \"P40\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"What should a RAG usefulness judge evaluate?\",\n      \"chunk\": \"An answer can be accurate but incomplete; usefulness requires answering what the person actually asked.\",\n      \"reason\": \"Explains completeness and original intent.\"\n    }\n  ]\n}",
        "bodyLabel": "Observed stdout (full per-pair results and errors)",
        "step": 86
      },
      {
        "title": "Measure actual local lexical baseline at threshold 0.4",
        "url": "uv run --locked benchmark-grader --mode lexical --threshold 0.4",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"mode\": \"lexical\",\n  \"backend\": \"local\",\n  \"model\": \"lexical-overlap:0.4\",\n  \"privacy\": \"local_only\",\n  \"label_origin\": \"assistant_authored_provisional_human_review_pending\",\n  \"pair_count\": 40,\n  \"batches\": 10,\n  \"model_calls\": 10,\n  \"input_sha256\": \"de227a19d09e459d8d6a128d0df781f1782441445d09acd1b51b1ff48b56613c\",\n  \"valid_predictions\": 40,\n  \"invalid_predictions\": 0,\n  \"decision_coverage\": 1.0,\n  \"validation_issues\": 0,\n  \"complete\": true,\n  \"metrics\": {\n    \"tp\": 6,\n    \"fp\": 5,\n    \"fn\": 14,\n    \"tn\": 15,\n    \"precision\": 0.5454545454545454,\n    \"recall\": 0.3,\n    \"f1\": 0.3870967741935484,\n    \"accuracy\": 0.525\n  },\n  \"rows\": [\n    {\n      \"id\": \"P01\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P02\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P03\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P04\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P05\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P06\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P07\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P08\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P09\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P10\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P11\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P12\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P13\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P14\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P15\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P16\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P17\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P18\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P19\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P20\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P21\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P22\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P23\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P24\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P25\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P26\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P27\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P28\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P29\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P30\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P31\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P32\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P33\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P34\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P35\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P36\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P37\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P38\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P39\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P40\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    }\n  ],\n  \"errors\": [\n    {\n      \"id\": \"P03\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"What does a cache store in memory?\",\n      \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\",\n      \"reason\": \"Paraphrases what is retained.\"\n    },\n    {\n      \"id\": \"P06\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does an embedding represent text?\",\n      \"chunk\": \"An embedding encodes a sentence as a numerical vector.\",\n      \"reason\": \"Direct numerical representation.\"\n    },\n    {\n      \"id\": \"P07\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does an embedding represent text?\",\n      \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\",\n      \"reason\": \"Equivalent semantic vector description.\"\n    },\n    {\n      \"id\": \"P09\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"Why must the query embedding use the same model as the index?\",\n      \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\",\n      \"reason\": \"Explains the comparable geometry.\"\n    },\n    {\n      \"id\": \"P11\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"Why must the query embedding use the same model as the index?\",\n      \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\",\n      \"reason\": \"Explains prevention of incompatible vector comparisons.\"\n    },\n    {\n      \"id\": \"P14\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does a page reference identify the origin of a retrieved passage?\",\n      \"chunk\": \"The citation records the source document filename and page number.\",\n      \"reason\": \"Identifies document and location.\"\n    },\n    {\n      \"id\": \"P15\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does a page reference identify the origin of a retrieved passage?\",\n      \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\",\n      \"reason\": \"Explains provenance carried with the passage.\"\n    },\n    {\n      \"id\": \"P18\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"How does vector search choose similar documents?\",\n      \"chunk\": \"Vector search can persist a collection on disk.\",\n      \"reason\": \"Storage is unrelated to ranking.\"\n    },\n    {\n      \"id\": \"P19\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does vector search choose similar documents?\",\n      \"chunk\": \"A nearest-neighbor lookup selects passages close to the request representation.\",\n      \"reason\": \"Paraphrases nearest-neighbor selection.\"\n    },\n    {\n      \"id\": \"P22\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How do backup copies help recover accidentally deleted data?\",\n      \"chunk\": \"Restore the deleted file from a previously saved copy.\",\n      \"reason\": \"Direct recovery procedure.\"\n    },\n    {\n      \"id\": \"P24\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How do backup copies help recover accidentally deleted data?\",\n      \"chunk\": \"A snapshot preserves an earlier version that can be reinstated after a loss.\",\n      \"reason\": \"Explains recovery using retained versions.\"\n    },\n    {\n      \"id\": \"P25\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"When should a factual RAG agent refuse to answer?\",\n      \"chunk\": \"Refuse when the retrieved passages do not contain sufficient evidence for the requested facts.\",\n      \"reason\": \"States the evidence condition.\"\n    },\n    {\n      \"id\": \"P26\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"When should a factual RAG agent refuse to answer?\",\n      \"chunk\": \"The factual RAG agent can run a route classifier before retrieving passages.\",\n      \"reason\": \"Routing alone does not define refusal.\"\n    },\n    {\n      \"id\": \"P27\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"When should a factual RAG agent refuse to answer?\",\n      \"chunk\": \"If the remaining sources cannot substantiate an answer, abstain rather than invent details.\",\n      \"reason\": \"Paraphrases evidence-based refusal.\"\n    },\n    {\n      \"id\": \"P28\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"When should a factual RAG agent refuse to answer?\",\n      \"chunk\": \"A RAG agent may explain how its index was built.\",\n      \"reason\": \"Describes possible subject matter, not refusal criteria.\"\n    },\n    {\n      \"id\": \"P30\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"When may an agent send a query to web search?\",\n      \"chunk\": \"A web search result may contain a title and URL.\",\n      \"reason\": \"Describes response fields.\"\n    },\n    {\n      \"id\": \"P34\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"How does a relevance grader differ from grounding?\",\n      \"chunk\": \"A relevance grader may receive four passages in one request.\",\n      \"reason\": \"Batching does not distinguish the concepts.\"\n    },\n    {\n      \"id\": \"P38\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"What should a RAG usefulness judge evaluate?\",\n      \"chunk\": \"It should check whether the answer directly satisfies the original task and covers its important requirements.\",\n      \"reason\": \"Defines usefulness by task fulfillment.\"\n    },\n    {\n      \"id\": \"P40\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"What should a RAG usefulness judge evaluate?\",\n      \"chunk\": \"An answer can be accurate but incomplete; usefulness requires answering what the person actually asked.\",\n      \"reason\": \"Explains completeness and original intent.\"\n    }\n  ]\n}",
        "bodyLabel": "Observed stdout (full per-pair results and errors)",
        "step": 87
      },
      {
        "title": "Compare the stricter local threshold 0.65",
        "url": "uv run --locked benchmark-grader --mode lexical --threshold 0.65",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"mode\": \"lexical\",\n  \"backend\": \"local\",\n  \"model\": \"lexical-overlap:0.65\",\n  \"privacy\": \"local_only\",\n  \"label_origin\": \"assistant_authored_provisional_human_review_pending\",\n  \"pair_count\": 40,\n  \"batches\": 10,\n  \"model_calls\": 10,\n  \"input_sha256\": \"de227a19d09e459d8d6a128d0df781f1782441445d09acd1b51b1ff48b56613c\",\n  \"valid_predictions\": 40,\n  \"invalid_predictions\": 0,\n  \"decision_coverage\": 1.0,\n  \"validation_issues\": 0,\n  \"complete\": true,\n  \"metrics\": {\n    \"tp\": 2,\n    \"fp\": 0,\n    \"fn\": 18,\n    \"tn\": 20,\n    \"precision\": 1.0,\n    \"recall\": 0.1,\n    \"f1\": 0.18181818181818182,\n    \"accuracy\": 0.55\n  },\n  \"rows\": [\n    {\n      \"id\": \"P01\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P02\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P03\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P04\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P05\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P06\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P07\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P08\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P09\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P10\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P11\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P12\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P13\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P14\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P15\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P16\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P17\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P18\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P19\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P20\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P21\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P22\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P23\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P24\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P25\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P26\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P27\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P28\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P29\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P30\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P31\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P32\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P33\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P34\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P35\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P36\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P37\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P38\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P39\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P40\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    }\n  ],\n  \"errors\": [\n    {\n      \"id\": \"P03\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"What does a cache store in memory?\",\n      \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\",\n      \"reason\": \"Paraphrases what is retained.\"\n    },\n    {\n      \"id\": \"P06\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does an embedding represent text?\",\n      \"chunk\": \"An embedding encodes a sentence as a numerical vector.\",\n      \"reason\": \"Direct numerical representation.\"\n    },\n    {\n      \"id\": \"P07\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does an embedding represent text?\",\n      \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\",\n      \"reason\": \"Equivalent semantic vector description.\"\n    },\n    {\n      \"id\": \"P09\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"Why must the query embedding use the same model as the index?\",\n      \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\",\n      \"reason\": \"Explains the comparable geometry.\"\n    },\n    {\n      \"id\": \"P11\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"Why must the query embedding use the same model as the index?\",\n      \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\",\n      \"reason\": \"Explains prevention of incompatible vector comparisons.\"\n    },\n    {\n      \"id\": \"P14\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does a page reference identify the origin of a retrieved passage?\",\n      \"chunk\": \"The citation records the source document filename and page number.\",\n      \"reason\": \"Identifies document and location.\"\n    },\n    {\n      \"id\": \"P15\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does a page reference identify the origin of a retrieved passage?\",\n      \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\",\n      \"reason\": \"Explains provenance carried with the passage.\"\n    },\n    {\n      \"id\": \"P17\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does vector search choose similar documents?\",\n      \"chunk\": \"Vector search ranks candidate documents by cosine similarity to the query vector.\",\n      \"reason\": \"Describes similarity ranking.\"\n    },\n    {\n      \"id\": \"P19\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does vector search choose similar documents?\",\n      \"chunk\": \"A nearest-neighbor lookup selects passages close to the request representation.\",\n      \"reason\": \"Paraphrases nearest-neighbor selection.\"\n    },\n    {\n      \"id\": \"P22\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How do backup copies help recover accidentally deleted data?\",\n      \"chunk\": \"Restore the deleted file from a previously saved copy.\",\n      \"reason\": \"Direct recovery procedure.\"\n    },\n    {\n      \"id\": \"P24\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How do backup copies help recover accidentally deleted data?\",\n      \"chunk\": \"A snapshot preserves an earlier version that can be reinstated after a loss.\",\n      \"reason\": \"Explains recovery using retained versions.\"\n    },\n    {\n      \"id\": \"P25\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"When should a factual RAG agent refuse to answer?\",\n      \"chunk\": \"Refuse when the retrieved passages do not contain sufficient evidence for the requested facts.\",\n      \"reason\": \"States the evidence condition.\"\n    },\n    {\n      \"id\": \"P27\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"When should a factual RAG agent refuse to answer?\",\n      \"chunk\": \"If the remaining sources cannot substantiate an answer, abstain rather than invent details.\",\n      \"reason\": \"Paraphrases evidence-based refusal.\"\n    },\n    {\n      \"id\": \"P29\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"When may an agent send a query to web search?\",\n      \"chunk\": \"A web search recommendation is only a routing suggestion, not permission.\",\n      \"reason\": \"Clarifies the recommendation is insufficient.\"\n    },\n    {\n      \"id\": \"P31\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"When may an agent send a query to web search?\",\n      \"chunk\": \"A web request requires explicit authorization and a query that passes the privacy gate.\",\n      \"reason\": \"States authorization and sanitization conditions.\"\n    },\n    {\n      \"id\": \"P35\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does a relevance grader differ from grounding?\",\n      \"chunk\": \"Grounding compares the proposed assertion to source facts, while relevance filters candidate evidence before drafting.\",\n      \"reason\": \"Explains different objects of judgment.\"\n    },\n    {\n      \"id\": \"P38\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"What should a RAG usefulness judge evaluate?\",\n      \"chunk\": \"It should check whether the answer directly satisfies the original task and covers its important requirements.\",\n      \"reason\": \"Defines usefulness by task fulfillment.\"\n    },\n    {\n      \"id\": \"P40\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"What should a RAG usefulness judge evaluate?\",\n      \"chunk\": \"An answer can be accurate but incomplete; usefulness requires answering what the person actually asked.\",\n      \"reason\": \"Explains completeness and original intent.\"\n    }\n  ]\n}",
        "bodyLabel": "Observed stdout (full per-pair results and errors)",
        "step": 88
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 21,
      "failures": 0,
      "errors": 0,
      "result": "21 passed",
      "step": 89
    },
    "note": "The fixed fixture is a correctness check, not model quality. Actual lexical baseline threshold 0.4 has precision 54.55% and recall 30%; threshold 0.65 has precision 100% and recall 10%. Live trained model and independent human review remain pending. API experiments must be explicitly opted in and labeled non-private."
  },
  "review": {
    "id": 94,
    "title": "Learning and confidence checklist",
    "description": "Check concrete skills you can reproduce independently; this self-review does not certify trained model performance.",
    "items": [
      {
        "id": "gold",
        "label": "I can create independently reviewed reference labels and avoid label leakage.",
        "step": 17
      },
      {
        "id": "fixture",
        "label": "I can distinguish independently scripted responses from actual inference.",
        "step": 28
      },
      {
        "id": "align",
        "label": "I can align all predictions by exact stable identifier.",
        "step": 39
      },
      {
        "id": "confusion",
        "label": "I can calculate each of the four confusion cells.",
        "step": 41
      },
      {
        "id": "metrics",
        "label": "I can calculate precision, recall and F1 with null denominators.",
        "step": 42
      },
      {
        "id": "batch",
        "label": "I can execute the actual prior grader on fixed passage batches.",
        "step": 46
      },
      {
        "id": "errors",
        "label": "I can inspect wrong passages and labeling rationales.",
        "step": 48
      },
      {
        "id": "coverage",
        "label": "I can separate invalid decisions from accepted decisions.",
        "step": 49
      },
      {
        "id": "lexical",
        "label": "I can compute a genuinely local lexical baseline and explain threshold tradeoffs.",
        "step": 54
      },
      {
        "id": "privacy",
        "label": "I can enforce explicit consent for non-private API evaluation.",
        "step": 56
      },
      {
        "id": "local",
        "label": "I can choose an alternate installed local model at loopback.",
        "step": 57
      },
      {
        "id": "wire",
        "label": "I can distinguish actual SDK serialization from trained inference.",
        "step": 77
      },
      {
        "id": "verification",
        "label": "I can run independent benchmark tests.",
        "step": 89
      }
    ]
  }
};
