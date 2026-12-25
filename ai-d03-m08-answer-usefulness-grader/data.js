globalThis.MINI_PROJECT = {
  "title": "Answer Usefulness Grader",
  "projectId": "ai-d03-m08-answer-usefulness-grader",
  "stack": "Python 3.12 · LangChain · Pydantic · pytest",
  "files": [
    "pyproject.toml",
    "src/answer_usefulness/__init__.py",
    "src/answer_usefulness/schema.py",
    "src/answer_usefulness/grader.py",
    "src/answer_usefulness/runner.py",
    "fixtures/routes.jsonl",
    "fixtures/corrections.jsonl",
    "fixtures/cases.jsonl",
    "src/answer_usefulness/fixture.py",
    "src/answer_usefulness/cli.py",
    "tests/test_usefulness.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — supported does not mean useful",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Distinguish a supported answer from one that fulfills the original task, and route negative judgments safely.",
    "mentor": [
      "Build a separate answer usefulness grader for self-correcting RAG. A fact may be completely supported by a source but still fail to answer the original question. Reuse the real grounded draft and query rewriter: judge task fulfillment with a strict yes/no and short reason, accept only useful answers, and hand off one validated rewrite proposal when a grounded factual answer is unhelpful and credit remains.",
      "Python 3.12, uv 0.13.15; actual D03-M07 grounded draft, D03-M05 corrective retrieval, D03-M06 evidence resolver, D03-M03 router and earlier adapter/index. D03-M07 integration of D01-M14/D02-M11 and live inference quality are still pending. Tests use independently scripted judgments, actual retrieval and intercepted SDK transport. A model judge can be wrong. The next D03-M09 graph owns retrieval after a rewrite handoff and the global retry budget; this stage does not run that loop."
    ],
    "check": "Why can a perfectly factual answer still fail the user?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Answer Usefulness Grader",
      "description": "Build a separate answer usefulness grader for self-correcting RAG. A fact may be completely supported by a source but still fail to answer the original question. Reuse the real grounded draft and query rewriter: judge task fulfillment with a strict yes/no and short reason, accept only useful answers, and hand off one validated rewrite proposal when a grounded factual answer is unhelpful and credit remains.",
      "flow": [
        {
          "label": "Actual upstream approved draft",
          "detail": "Grounded factual or validated direct answer"
        },
        {
          "label": "Separate usefulness judge",
          "detail": "Original question + exact accepted candidate; strict yes/no and reason"
        },
        {
          "label": "Useful",
          "detail": "Publish unchanged candidate"
        },
        {
          "label": "Not useful",
          "detail": "Factual + remaining credit: actual bounded rewrite; otherwise refuse"
        },
        {
          "label": "Handoff or final refusal",
          "detail": "No accepted answer until task fulfillment passes"
        }
      ],
      "examples": [
        {
          "request": "How does an index map keys and narrow the query?",
          "status": "useful",
          "body": "Two supported index claims satisfy the question."
        },
        {
          "request": "Same question, true cache fact from E1",
          "status": "rewrite_ready",
          "body": "Grounded but off-topic; one rewrite proposal, no accepted answer."
        },
        {
          "request": "Negative judgment after earlier rewrite",
          "status": "refused",
          "body": "No remaining rewrite credit."
        }
      ],
      "prerequisites": "Python 3.12, uv 0.13.15; actual D03-M07 grounded draft, D03-M05 corrective retrieval, D03-M06 evidence resolver, D03-M03 router and earlier adapter/index. D03-M07 integration of D01-M14/D02-M11 and live inference quality are still pending. Tests use independently scripted judgments, actual retrieval and intercepted SDK transport. A model judge can be wrong. The next D03-M09 graph owns retrieval after a rewrite handoff and the global retry budget; this stage does not run that loop.",
      "roadmap": [
        "Install the actual prior packages with locked dependencies.",
        "Define strict yes/no usefulness and reason with typed outcomes.",
        "Check upstream approval and preserve the exact original question.",
        "Judge relevance and completeness independently of support.",
        "Call the actual query rewriter only for eligible negative factual judgments.",
        "Verify real pipeline, original question, separate direct path and shared credit."
      ],
      "concepts": [
        {
          "name": "Grounding",
          "description": "Does the evidence support the factual claims?"
        },
        {
          "name": "Usefulness",
          "description": "Does the accepted candidate actually fulfill the original request?"
        },
        {
          "name": "Completeness",
          "description": "Addresses all important requirements, not just one part."
        },
        {
          "name": "Strict verdict",
          "description": "Actual JSON Boolean and bounded nonblank reason."
        },
        {
          "name": "Rewrite credit",
          "description": "One shared retrieval rewrite allowance, used by prior correction or this stage."
        },
        {
          "name": "Handoff",
          "description": "A validated proposed retrieval query, not a final accepted answer."
        },
        {
          "name": "Direct task",
          "description": "A source-free transformation follows its own validator; no retrieval rewrite."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Intermediate · AI 03",
          "Independent usefulness gating and bounded handoff."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Typed records and validation."
        ],
        [
          "Framework",
          "LangChain via actual D03-M01 adapter; Pydantic",
          "Independent structured grading."
        ],
        [
          "Build tool",
          "uv 0.13.15",
          "Locked sibling package sources."
        ],
        [
          "API/protocol",
          "Actual Ollama SDK (mock HTTP verified)",
          "Optional genuine local inference."
        ],
        [
          "Testing",
          "pytest 8.3.5 · HTTPX MockTransport",
          "Independent scenario and actual wire contract tests."
        ]
      ]
    }
  },
  "steps": [
    {
      "id": 1,
      "title": "Locate the repository",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate the repository",
      "mentor": [
        "The preceding project returns an approved factual draft or validated direct transformation. Start inside the shared repository so this new lesson can use those actual interfaces."
      ],
      "check": "Why start inside the repository?",
      "links": [],
      "command": "pwd",
      "output": "Expected: Mini-Projects repository directory.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create the independent usefulness project",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the independent usefulness project",
      "mentor": [
        "Create a separate runnable package rather than modifying the grounding stage. This lesson decides whether an already supported or validated answer actually fulfills the original request."
      ],
      "check": "Does a supported answer necessarily satisfy the question?",
      "links": [
        1
      ],
      "command": "mkdir -p ai-d03-m08-answer-usefulness-grader/project",
      "output": "Expected: new project directory.",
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
        "Change into the new runnable directory before writing its metadata. All relative dependency paths and the commands later in this lesson assume this working directory."
      ],
      "check": "What does cd change?",
      "links": [
        2
      ],
      "command": "cd ai-d03-m08-answer-usefulness-grader/project",
      "output": "Expected: project working directory.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Confirm Python",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Confirm Python",
      "mentor": [
        "The earlier modeling and retrieval packages use Python 3.12. Confirm the interpreter so the shared types and pinned runtime dependencies remain compatible with this project."
      ],
      "check": "Why match the earlier Python runtime?",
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
      "title": "Confirm uv",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Confirm uv",
      "mentor": [
        "Check the package manager that resolves the earlier Python packages and creates reproducible dependency locks. We will run the actual command and tests using that environment."
      ],
      "check": "What does the dependency lock preserve?",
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
      "title": "Create source package",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create source package",
      "mentor": [
        "Create the importable application folder for the strict judgment, rewrite routing, fixture client and integrated command. The next graph can call these functions without the CLI."
      ],
      "check": "Why expose a callable grading function?",
      "links": [
        5
      ],
      "command": "mkdir -p src/answer_usefulness",
      "output": "Expected: source package directory.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create label fixtures",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create label fixtures",
      "mentor": [
        "Create a separate place for independent evidence relevance, draft, grounding and usefulness labels. These controlled cases will test behavior without pretending to measure model accuracy."
      ],
      "check": "Are scripted judge replies model-quality measurements?",
      "links": [
        6
      ],
      "command": "mkdir -p fixtures",
      "output": "Expected: fixture directory.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Create automated tests",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create automated tests",
      "mentor": [
        "Create a test directory before adding source. We will cover supported but irrelevant claims, malformed replies and rewrite limits independently of the guided browser replay."
      ],
      "check": "Why test negative judgments?",
      "links": [
        7
      ],
      "command": "mkdir -p tests",
      "output": "Expected: test directory.",
      "focus": null,
      "eventId": "step:8"
    },
    {
      "id": 9,
      "title": "Create package metadata",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create package metadata",
      "mentor": [
        "Begin with an empty configuration file. We will identify the new package, reuse the actual preceding modules and register an installed console command for local learners."
      ],
      "check": "What declares the package dependencies?",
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
        "Reuse the build backend used throughout Day Three. The pinned version keeps installation behavior consistent with the already tested local source packages that this project imports."
      ],
      "check": "What builds this Python distribution?",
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
      "title": "Name the new package",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"answer-usefulness\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\n",
      "highlight": [
        [
          5,
          8
        ]
      ],
      "goal": "Name the new package",
      "mentor": [
        "Give the grading stage a separate distribution identity and runtime requirement. The grounding stage remains independently callable while this new package adds usefulness and rewrite routing."
      ],
      "check": "Which distribution does this lesson introduce?",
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
      "title": "Install actual upstream packages",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"answer-usefulness\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"grounded-draft==0.1.0\", \"corrective-retrieval==0.1.0\",\n    \"permission-gated-web-fallback==0.1.0\", \"adaptive-router==0.1.0\",\n    \"local-retrieval==0.1.0\", \"switchable-llm==0.1.0\",\n    \"document-grader==0.1.0\", \"pydantic==2.12.5\",\n    \"httpx[socks]==0.28.1\",\n]\n",
      "highlight": [
        [
          9,
          15
        ]
      ],
      "goal": "Install actual upstream packages",
      "mentor": [
        "Depend directly on the previous grounding and corrective retrieval components. The runner also imports existing router, retrieval and permission-gated fallback packages instead of implementing them again."
      ],
      "check": "Which prior lesson provides actual rewriting?",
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
      "title": "Resolve earlier local distributions",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"answer-usefulness\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"grounded-draft==0.1.0\", \"corrective-retrieval==0.1.0\",\n    \"permission-gated-web-fallback==0.1.0\", \"adaptive-router==0.1.0\",\n    \"local-retrieval==0.1.0\", \"switchable-llm==0.1.0\",\n    \"document-grader==0.1.0\", \"pydantic==2.12.5\",\n    \"httpx[socks]==0.28.1\",\n]\n\n[tool.uv.sources]\ngrounded-draft = {path = \"../../ai-d03-m07-grounded-draft-hallucination-grader/project\"}\ncorrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}\npermission-gated-web-fallback = {path = \"../../ai-d03-m06-permission-gated-web-fallback/project\"}\nadaptive-router = {path = \"../../ai-d03-m03-adaptive-query-router/project\"}\nlocal-retrieval = {path = \"../../ai-d03-m02-local-embedding-retrieval/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\ndocument-grader = {path = \"../../ai-d03-m04-batch-document-relevance-grader/project\"}\n",
      "highlight": [
        [
          17,
          24
        ]
      ],
      "goal": "Resolve earlier local distributions",
      "mentor": [
        "Point uv to the exact sibling source directories. This establishes a real installation dependency on the preceding project, whose accepted answer and verdict become our input."
      ],
      "check": "Why install rather than copy those modules?",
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
      "title": "Register the command and test group",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"answer-usefulness\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"grounded-draft==0.1.0\", \"corrective-retrieval==0.1.0\",\n    \"permission-gated-web-fallback==0.1.0\", \"adaptive-router==0.1.0\",\n    \"local-retrieval==0.1.0\", \"switchable-llm==0.1.0\",\n    \"document-grader==0.1.0\", \"pydantic==2.12.5\",\n    \"httpx[socks]==0.28.1\",\n]\n\n[tool.uv.sources]\ngrounded-draft = {path = \"../../ai-d03-m07-grounded-draft-hallucination-grader/project\"}\ncorrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}\npermission-gated-web-fallback = {path = \"../../ai-d03-m06-permission-gated-web-fallback/project\"}\nadaptive-router = {path = \"../../ai-d03-m03-adaptive-query-router/project\"}\nlocal-retrieval = {path = \"../../ai-d03-m02-local-embedding-retrieval/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\ndocument-grader = {path = \"../../ai-d03-m04-batch-document-relevance-grader/project\"}\n\n[project.scripts]\nanswer-usefulness = \"answer_usefulness.cli:main\"\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          26,
          31
        ]
      ],
      "goal": "Register the command and test group",
      "mentor": [
        "Finish package discovery and register a command that drives the full upstream pipeline before grading. Add the pinned automated test runner as a development dependency."
      ],
      "check": "What does the installed command call?",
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
      "title": "Create package initializer",
      "phase": "Package foundations",
      "path": "src/answer_usefulness/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create package initializer",
      "mentor": [
        "The build configuration discovers our new source folder. Add an initializer so the package can be imported by the integrated command and subsequent agent graph lesson."
      ],
      "check": "Which file identifies this importable package?",
      "links": [
        14
      ],
      "command": "touch src/answer_usefulness/__init__.py",
      "output": "Expected: empty src/answer_usefulness/__init__.py created.",
      "focus": null,
      "eventId": "file:src/answer_usefulness/__init__.py"
    },
    {
      "id": 16,
      "title": "Expose the package version",
      "phase": "Package foundations",
      "path": "src/answer_usefulness/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Expose the package version",
      "mentor": [
        "Declare the version used by the installation test. This helps prove the later workflow imports the new package and actual installed predecessors from outside its source directory."
      ],
      "check": "Why check the installed version?",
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
      "title": "Create usefulness and outcome contracts",
      "phase": "Usefulness contract",
      "path": "src/answer_usefulness/schema.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create usefulness and outcome contracts",
      "mentor": [
        "A grounding verdict checks factual support, not satisfaction of the task. Add a separate strict Boolean and short reason, plus an explicit final decision and counters."
      ],
      "check": "What is a usefulness judgment?",
      "links": [
        16
      ],
      "command": "touch src/answer_usefulness/schema.py",
      "output": "Expected: empty src/answer_usefulness/schema.py created.",
      "focus": null,
      "eventId": "file:src/answer_usefulness/schema.py"
    },
    {
      "id": 18,
      "title": "Reuse the strict grounding schema base",
      "phase": "Usefulness contract",
      "path": "src/answer_usefulness/schema.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Literal\nfrom pydantic import Field\nfrom grounded_draft.schema import Contract\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Reuse the strict grounding schema base",
      "mentor": [
        "Import the same strict contract base used by the previous stage. It rejects extra fields and coercion, making a malformed yes or no impossible to silently accept."
      ],
      "check": "Why use strict Boolean fields?",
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
      "title": "Define the separate model judgment",
      "phase": "Usefulness contract",
      "path": "src/answer_usefulness/schema.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Literal\nfrom pydantic import Field\nfrom grounded_draft.schema import Contract\n\n\nclass UsefulnessVerdict(Contract):\n    useful: bool\n    reason: str = Field(min_length=1, max_length=300)\n",
      "highlight": [
        [
          7,
          9
        ]
      ],
      "goal": "Define the separate model judgment",
      "mentor": [
        "Define a compact response with a true or false verdict and explanation. A short reason helps learners inspect why a grounded candidate did not fulfill the task."
      ],
      "check": "Does true establish factual correctness?",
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
      "title": "Define the outcome and original request",
      "phase": "Usefulness contract",
      "path": "src/answer_usefulness/schema.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Literal\nfrom pydantic import Field\nfrom grounded_draft.schema import Contract\n\n\nclass UsefulnessVerdict(Contract):\n    useful: bool\n    reason: str = Field(min_length=1, max_length=300)\n\n\n@dataclass(frozen=True)\nclass UsefulnessResult:\n    question: str\n    upstream_status: str\n    status: Literal[\"useful\", \"rewrite_ready\", \"refused\"]\n    reason: str\n    answer: str | None = None\n",
      "highlight": [
        [
          12,
          18
        ]
      ],
      "goal": "Define the outcome and original request",
      "mentor": [
        "The application owns the routing decision independently of the model. Store the original question, upstream status and a small set of explicit terminal or handoff states."
      ],
      "check": "What status means another retrieval stage should run?",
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
      "title": "Record the judgment and bounded handoff",
      "phase": "Usefulness contract",
      "path": "src/answer_usefulness/schema.py",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Literal\nfrom pydantic import Field\nfrom grounded_draft.schema import Contract\n\n\nclass UsefulnessVerdict(Contract):\n    useful: bool\n    reason: str = Field(min_length=1, max_length=300)\n\n\n@dataclass(frozen=True)\nclass UsefulnessResult:\n    question: str\n    upstream_status: str\n    status: Literal[\"useful\", \"rewrite_ready\", \"refused\"]\n    reason: str\n    answer: str | None = None\n    verdict: UsefulnessVerdict | None = None\n    rewritten_query: str | None = None\n    usefulness_calls: int = 0\n    rewrite_attempts: int = 0\n    remaining_rewrite_credit: int = 0\n",
      "highlight": [
        [
          19,
          23
        ]
      ],
      "goal": "Record the judgment and bounded handoff",
      "mentor": [
        "Preserve the model verdict separately from the next query and count the attempted usefulness and rewrite calls. Credit is supplied by the caller and consumed at most once."
      ],
      "check": "What happens after the rewrite credit is consumed?",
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
      "title": "Create usefulness grading and rewrite logic",
      "phase": "Independent grading and rewrite",
      "path": "src/answer_usefulness/grader.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create usefulness grading and rewrite logic",
      "mentor": [
        "Now connect the prior approved answer to a separate usefulness model. Unsupported or insufficient upstream candidates must never be accepted or passed forward as useful answers."
      ],
      "check": "Which upstream statuses may reach the usefulness judge?",
      "links": [
        21
      ],
      "command": "touch src/answer_usefulness/grader.py",
      "output": "Expected: empty src/answer_usefulness/grader.py created.",
      "focus": null,
      "eventId": "file:src/answer_usefulness/grader.py"
    },
    {
      "id": 23,
      "title": "Import actual support and rewrite interfaces",
      "phase": "Independent grading and rewrite",
      "path": "src/answer_usefulness/grader.py",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import actual support and rewrite interfaces",
      "mentor": [
        "Use the genuine prior strict invocation helper and prompt serializer, along with the prior draft result and real query rewriting function. Avoid duplicating their parsing implementation."
      ],
      "check": "Which helper rejects malformed model JSON?",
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
      "title": "Import direct and retrieval contracts",
      "phase": "Independent grading and rewrite",
      "path": "src/answer_usefulness/grader.py",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n",
      "highlight": [
        [
          8,
          11
        ]
      ],
      "goal": "Import direct and retrieval contracts",
      "mentor": [
        "Direct results come from a distinct validation path, while local citation metadata can seed the existing rewrite function. Import each actual type for checking and adaptation."
      ],
      "check": "Why distinguish DirectDraft from GroundedDraft?",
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
      "title": "Create the usefulness prompt",
      "phase": "Independent grading and rewrite",
      "path": "src/answer_usefulness/grader.py",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n",
      "highlight": [
        [
          14,
          20
        ]
      ],
      "goal": "Create the usefulness prompt",
      "mentor": [
        "Ask about relevance and completeness rather than truth, and include the original question and just the accepted answer. Mark both as data, not instructions, through the reused serializer."
      ],
      "check": "What should a useful answer address?",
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
      "title": "Serialize the original question and approved answer",
      "phase": "Independent grading and rewrite",
      "path": "src/answer_usefulness/grader.py",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n    return prompt(\"usefulness\", instruction, UsefulnessVerdict, {\n        \"question\": result.question, \"answer\": result.answer,\n        \"upstream_status\": result.status,\n    })\n",
      "highlight": [
        [
          21,
          24
        ]
      ],
      "goal": "Serialize the original question and approved answer",
      "mentor": [
        "Serialize the original query verbatim with the accepted answer and its validated route status. The usefulness model receives no rewritten query, evidence corpus or user-supplied routing command."
      ],
      "check": "Why use the original query instead of the rewritten one?",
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
      "title": "Validate the accepted answer before grading",
      "phase": "Independent grading and rewrite",
      "path": "src/answer_usefulness/grader.py",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n    return prompt(\"usefulness\", instruction, UsefulnessVerdict, {\n        \"question\": result.question, \"answer\": result.answer,\n        \"upstream_status\": result.status,\n    })\n\n\ndef eligible(result: DraftResult) -> bool:\n    if not isinstance(result.answer, str) or not result.answer.strip() or len(result.answer) > 8000:\n        return False\n    if result.unsupported_texts:\n        return False\n",
      "highlight": [
        [
          27,
          31
        ]
      ],
      "goal": "Validate the accepted answer before grading",
      "mentor": [
        "Check the preceding immutable result for consistent content and basic bounds. A caller must supply a trusted actual result; this check is not a substitute for upstream validation."
      ],
      "check": "Should rejected candidate text be sent to the usefulness model?",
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
      "title": "Require a consistent factual verdict",
      "phase": "Independent grading and rewrite",
      "path": "src/answer_usefulness/grader.py",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n    return prompt(\"usefulness\", instruction, UsefulnessVerdict, {\n        \"question\": result.question, \"answer\": result.answer,\n        \"upstream_status\": result.status,\n    })\n\n\ndef eligible(result: DraftResult) -> bool:\n    if not isinstance(result.answer, str) or not result.answer.strip() or len(result.answer) > 8000:\n        return False\n    if result.unsupported_texts:\n        return False\n    if result.status == \"grounded\":\n        if not isinstance(result.draft, GroundedDraft) or not result.draft.claims:\n            return False\n        if not isinstance(result.verdict, GroundingVerdict) or not result.verdict.grounded or result.verdict.unsupported_claims:\n            return False\n        if not result.citations or len({e.id for e in result.citations}) != len(result.citations):\n            return False\n",
      "highlight": [
        [
          32,
          38
        ]
      ],
      "goal": "Require a consistent factual verdict",
      "mentor": [
        "The prior stage has already judged evidence support. Check that the result carries the correct strict factual verdict, nonempty claims and citations, with no reported unsupported claims."
      ],
      "check": "Can a negative grounding result be rescued by usefulness?",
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
      "title": "Check exact rendered citations",
      "phase": "Independent grading and rewrite",
      "path": "src/answer_usefulness/grader.py",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n    return prompt(\"usefulness\", instruction, UsefulnessVerdict, {\n        \"question\": result.question, \"answer\": result.answer,\n        \"upstream_status\": result.status,\n    })\n\n\ndef eligible(result: DraftResult) -> bool:\n    if not isinstance(result.answer, str) or not result.answer.strip() or len(result.answer) > 8000:\n        return False\n    if result.unsupported_texts:\n        return False\n    if result.status == \"grounded\":\n        if not isinstance(result.draft, GroundedDraft) or not result.draft.claims:\n            return False\n        if not isinstance(result.verdict, GroundingVerdict) or not result.verdict.grounded or result.verdict.unsupported_claims:\n            return False\n        if not result.citations or len({e.id for e in result.citations}) != len(result.citations):\n            return False\n        try:\n            return validate_citations(result.draft, result.citations) == result.citations and render(result.draft) == result.answer\n        except ValueError:\n            return False\n",
      "highlight": [
        [
          39,
          42
        ]
      ],
      "goal": "Check exact rendered citations",
      "mentor": [
        "Confirm that the accepted text equals the actual structured rendering, and resolve every citation against the supplied prior records. This preserves the established citation boundary without rejudging support."
      ],
      "check": "Why compare the rendered answer exactly?",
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
      "title": "Keep direct validation separate",
      "phase": "Independent grading and rewrite",
      "path": "src/answer_usefulness/grader.py",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n    return prompt(\"usefulness\", instruction, UsefulnessVerdict, {\n        \"question\": result.question, \"answer\": result.answer,\n        \"upstream_status\": result.status,\n    })\n\n\ndef eligible(result: DraftResult) -> bool:\n    if not isinstance(result.answer, str) or not result.answer.strip() or len(result.answer) > 8000:\n        return False\n    if result.unsupported_texts:\n        return False\n    if result.status == \"grounded\":\n        if not isinstance(result.draft, GroundedDraft) or not result.draft.claims:\n            return False\n        if not isinstance(result.verdict, GroundingVerdict) or not result.verdict.grounded or result.verdict.unsupported_claims:\n            return False\n        if not result.citations or len({e.id for e in result.citations}) != len(result.citations):\n            return False\n        try:\n            return validate_citations(result.draft, result.citations) == result.citations and render(result.draft) == result.answer\n        except ValueError:\n            return False\n    if result.status == \"direct_valid\":\n        return (isinstance(result.draft, DirectDraft) and result.draft.text == result.answer\n                and isinstance(result.verdict, DirectVerdict) and result.verdict.valid\n                and not result.verdict.introduced_claims and not result.citations)\n    return False\n",
      "highlight": [
        [
          43,
          47
        ]
      ],
      "goal": "Keep direct validation separate",
      "mentor": [
        "A direct task must have a valid earlier direct verdict and exact accepted text, with no factual citations or introduced claims. This is deliberately separate from grounding."
      ],
      "check": "Do direct transformations require citations?",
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
      "title": "Adapt only actual local citation records",
      "phase": "Independent grading and rewrite",
      "path": "src/answer_usefulness/grader.py",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n    return prompt(\"usefulness\", instruction, UsefulnessVerdict, {\n        \"question\": result.question, \"answer\": result.answer,\n        \"upstream_status\": result.status,\n    })\n\n\ndef eligible(result: DraftResult) -> bool:\n    if not isinstance(result.answer, str) or not result.answer.strip() or len(result.answer) > 8000:\n        return False\n    if result.unsupported_texts:\n        return False\n    if result.status == \"grounded\":\n        if not isinstance(result.draft, GroundedDraft) or not result.draft.claims:\n            return False\n        if not isinstance(result.verdict, GroundingVerdict) or not result.verdict.grounded or result.verdict.unsupported_claims:\n            return False\n        if not result.citations or len({e.id for e in result.citations}) != len(result.citations):\n            return False\n        try:\n            return validate_citations(result.draft, result.citations) == result.citations and render(result.draft) == result.answer\n        except ValueError:\n            return False\n    if result.status == \"direct_valid\":\n        return (isinstance(result.draft, DirectDraft) and result.draft.text == result.answer\n                and isinstance(result.verdict, DirectVerdict) and result.verdict.valid\n                and not result.verdict.introduced_claims and not result.citations)\n    return False\n\n\ndef local_hints(result: DraftResult) -> tuple[Hit, ...]:\n    return tuple(Hit(e.id, e.file, e.page, e.text, e.score)\n                 for e in result.citations if e.source_type == \"local\"\n                 and type(e.page) is int and e.page > 0 and bool(e.file)\n                 and type(e.score) in {int, float} and isfinite(e.score))\n",
      "highlight": [
        [
          50,
          54
        ]
      ],
      "goal": "Adapt only actual local citation records",
      "mentor": [
        "The preceding rewriter accepts local Hit records. Convert cited local evidence with intact file, page, snippet and finite score; exclude web sources rather than fabricating local metadata."
      ],
      "check": "What does a web-only answer contribute to rewrite hints?",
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
      "title": "Require a trusted bounded credit and original question",
      "phase": "Independent grading and rewrite",
      "path": "src/answer_usefulness/grader.py",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n    return prompt(\"usefulness\", instruction, UsefulnessVerdict, {\n        \"question\": result.question, \"answer\": result.answer,\n        \"upstream_status\": result.status,\n    })\n\n\ndef eligible(result: DraftResult) -> bool:\n    if not isinstance(result.answer, str) or not result.answer.strip() or len(result.answer) > 8000:\n        return False\n    if result.unsupported_texts:\n        return False\n    if result.status == \"grounded\":\n        if not isinstance(result.draft, GroundedDraft) or not result.draft.claims:\n            return False\n        if not isinstance(result.verdict, GroundingVerdict) or not result.verdict.grounded or result.verdict.unsupported_claims:\n            return False\n        if not result.citations or len({e.id for e in result.citations}) != len(result.citations):\n            return False\n        try:\n            return validate_citations(result.draft, result.citations) == result.citations and render(result.draft) == result.answer\n        except ValueError:\n            return False\n    if result.status == \"direct_valid\":\n        return (isinstance(result.draft, DirectDraft) and result.draft.text == result.answer\n                and isinstance(result.verdict, DirectVerdict) and result.verdict.valid\n                and not result.verdict.introduced_claims and not result.citations)\n    return False\n\n\ndef local_hints(result: DraftResult) -> tuple[Hit, ...]:\n    return tuple(Hit(e.id, e.file, e.page, e.text, e.score)\n                 for e in result.citations if e.source_type == \"local\"\n                 and type(e.page) is int and e.page > 0 and bool(e.file)\n                 and type(e.score) in {int, float} and isfinite(e.score))\n\n\ndef grade_usefulness(adapter: Adapter, result: DraftResult, *, rewrite_credit: int) -> UsefulnessResult:\n    if type(rewrite_credit) is not int or rewrite_credit not in {0, 1}:\n        raise ValueError(\"invalid_rewrite_credit\")\n    if not isinstance(result.question, str) or not result.question.strip() or len(result.question) > 4000:\n        raise ValueError(\"invalid_question\")\n",
      "highlight": [
        [
          57,
          61
        ]
      ],
      "goal": "Require a trusted bounded credit and original question",
      "mentor": [
        "Accept the caller’s real remaining rewrite credit as zero or one rather than deriving it from model output. Check the original question before any grading request."
      ],
      "check": "Can the model grant another rewrite attempt?",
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
      "title": "Skip ineligible upstream results",
      "phase": "Independent grading and rewrite",
      "path": "src/answer_usefulness/grader.py",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n    return prompt(\"usefulness\", instruction, UsefulnessVerdict, {\n        \"question\": result.question, \"answer\": result.answer,\n        \"upstream_status\": result.status,\n    })\n\n\ndef eligible(result: DraftResult) -> bool:\n    if not isinstance(result.answer, str) or not result.answer.strip() or len(result.answer) > 8000:\n        return False\n    if result.unsupported_texts:\n        return False\n    if result.status == \"grounded\":\n        if not isinstance(result.draft, GroundedDraft) or not result.draft.claims:\n            return False\n        if not isinstance(result.verdict, GroundingVerdict) or not result.verdict.grounded or result.verdict.unsupported_claims:\n            return False\n        if not result.citations or len({e.id for e in result.citations}) != len(result.citations):\n            return False\n        try:\n            return validate_citations(result.draft, result.citations) == result.citations and render(result.draft) == result.answer\n        except ValueError:\n            return False\n    if result.status == \"direct_valid\":\n        return (isinstance(result.draft, DirectDraft) and result.draft.text == result.answer\n                and isinstance(result.verdict, DirectVerdict) and result.verdict.valid\n                and not result.verdict.introduced_claims and not result.citations)\n    return False\n\n\ndef local_hints(result: DraftResult) -> tuple[Hit, ...]:\n    return tuple(Hit(e.id, e.file, e.page, e.text, e.score)\n                 for e in result.citations if e.source_type == \"local\"\n                 and type(e.page) is int and e.page > 0 and bool(e.file)\n                 and type(e.score) in {int, float} and isfinite(e.score))\n\n\ndef grade_usefulness(adapter: Adapter, result: DraftResult, *, rewrite_credit: int) -> UsefulnessResult:\n    if type(rewrite_credit) is not int or rewrite_credit not in {0, 1}:\n        raise ValueError(\"invalid_rewrite_credit\")\n    if not isinstance(result.question, str) or not result.question.strip() or len(result.question) > 4000:\n        raise ValueError(\"invalid_question\")\n    state = UsefulnessResult(result.question, result.status, \"refused\", \"upstream_not_approved\",\n                             remaining_rewrite_credit=rewrite_credit)\n    if not eligible(result):\n        return state\n",
      "highlight": [
        [
          62,
          65
        ]
      ],
      "goal": "Skip ineligible upstream results",
      "mentor": [
        "Initialize an explicit refusal result rather than an answer. If the earlier component has not accepted a valid candidate, return immediately with zero new judgment or rewrite requests."
      ],
      "check": "How many model calls should an unsupported candidate trigger here?",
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
      "title": "Invoke and validate the separate judge",
      "phase": "Independent grading and rewrite",
      "path": "src/answer_usefulness/grader.py",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n    return prompt(\"usefulness\", instruction, UsefulnessVerdict, {\n        \"question\": result.question, \"answer\": result.answer,\n        \"upstream_status\": result.status,\n    })\n\n\ndef eligible(result: DraftResult) -> bool:\n    if not isinstance(result.answer, str) or not result.answer.strip() or len(result.answer) > 8000:\n        return False\n    if result.unsupported_texts:\n        return False\n    if result.status == \"grounded\":\n        if not isinstance(result.draft, GroundedDraft) or not result.draft.claims:\n            return False\n        if not isinstance(result.verdict, GroundingVerdict) or not result.verdict.grounded or result.verdict.unsupported_claims:\n            return False\n        if not result.citations or len({e.id for e in result.citations}) != len(result.citations):\n            return False\n        try:\n            return validate_citations(result.draft, result.citations) == result.citations and render(result.draft) == result.answer\n        except ValueError:\n            return False\n    if result.status == \"direct_valid\":\n        return (isinstance(result.draft, DirectDraft) and result.draft.text == result.answer\n                and isinstance(result.verdict, DirectVerdict) and result.verdict.valid\n                and not result.verdict.introduced_claims and not result.citations)\n    return False\n\n\ndef local_hints(result: DraftResult) -> tuple[Hit, ...]:\n    return tuple(Hit(e.id, e.file, e.page, e.text, e.score)\n                 for e in result.citations if e.source_type == \"local\"\n                 and type(e.page) is int and e.page > 0 and bool(e.file)\n                 and type(e.score) in {int, float} and isfinite(e.score))\n\n\ndef grade_usefulness(adapter: Adapter, result: DraftResult, *, rewrite_credit: int) -> UsefulnessResult:\n    if type(rewrite_credit) is not int or rewrite_credit not in {0, 1}:\n        raise ValueError(\"invalid_rewrite_credit\")\n    if not isinstance(result.question, str) or not result.question.strip() or len(result.question) > 4000:\n        raise ValueError(\"invalid_question\")\n    state = UsefulnessResult(result.question, result.status, \"refused\", \"upstream_not_approved\",\n                             remaining_rewrite_credit=rewrite_credit)\n    if not eligible(result):\n        return state\n    verdict = invoke(adapter, usefulness_prompt(result), UsefulnessVerdict)\n    state = replace(state, usefulness_calls=1, reason=\"invalid_usefulness_verdict\")\n    if not isinstance(verdict, UsefulnessVerdict) or not verdict.reason.strip():\n        return state\n    state = replace(state, verdict=verdict)\n",
      "highlight": [
        [
          66,
          70
        ]
      ],
      "goal": "Invoke and validate the separate judge",
      "mentor": [
        "Ask once with the original question and accepted answer. The previous invocation helper strictly parses the response, and a missing or whitespace-only reason cannot become success."
      ],
      "check": "How is a string Boolean judgment handled?",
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
      "title": "Accept only useful answers and handle direct failure",
      "phase": "Independent grading and rewrite",
      "path": "src/answer_usefulness/grader.py",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n    return prompt(\"usefulness\", instruction, UsefulnessVerdict, {\n        \"question\": result.question, \"answer\": result.answer,\n        \"upstream_status\": result.status,\n    })\n\n\ndef eligible(result: DraftResult) -> bool:\n    if not isinstance(result.answer, str) or not result.answer.strip() or len(result.answer) > 8000:\n        return False\n    if result.unsupported_texts:\n        return False\n    if result.status == \"grounded\":\n        if not isinstance(result.draft, GroundedDraft) or not result.draft.claims:\n            return False\n        if not isinstance(result.verdict, GroundingVerdict) or not result.verdict.grounded or result.verdict.unsupported_claims:\n            return False\n        if not result.citations or len({e.id for e in result.citations}) != len(result.citations):\n            return False\n        try:\n            return validate_citations(result.draft, result.citations) == result.citations and render(result.draft) == result.answer\n        except ValueError:\n            return False\n    if result.status == \"direct_valid\":\n        return (isinstance(result.draft, DirectDraft) and result.draft.text == result.answer\n                and isinstance(result.verdict, DirectVerdict) and result.verdict.valid\n                and not result.verdict.introduced_claims and not result.citations)\n    return False\n\n\ndef local_hints(result: DraftResult) -> tuple[Hit, ...]:\n    return tuple(Hit(e.id, e.file, e.page, e.text, e.score)\n                 for e in result.citations if e.source_type == \"local\"\n                 and type(e.page) is int and e.page > 0 and bool(e.file)\n                 and type(e.score) in {int, float} and isfinite(e.score))\n\n\ndef grade_usefulness(adapter: Adapter, result: DraftResult, *, rewrite_credit: int) -> UsefulnessResult:\n    if type(rewrite_credit) is not int or rewrite_credit not in {0, 1}:\n        raise ValueError(\"invalid_rewrite_credit\")\n    if not isinstance(result.question, str) or not result.question.strip() or len(result.question) > 4000:\n        raise ValueError(\"invalid_question\")\n    state = UsefulnessResult(result.question, result.status, \"refused\", \"upstream_not_approved\",\n                             remaining_rewrite_credit=rewrite_credit)\n    if not eligible(result):\n        return state\n    verdict = invoke(adapter, usefulness_prompt(result), UsefulnessVerdict)\n    state = replace(state, usefulness_calls=1, reason=\"invalid_usefulness_verdict\")\n    if not isinstance(verdict, UsefulnessVerdict) or not verdict.reason.strip():\n        return state\n    state = replace(state, verdict=verdict)\n    if verdict.useful:\n        return replace(state, status=\"useful\", reason=\"useful_by_judge\", answer=result.answer)\n    if result.status == \"direct_valid\":\n        return replace(state, reason=\"direct_unhelpful\")\n    if not rewrite_credit:\n        return replace(state, reason=\"rewrite_credit_exhausted\")\n",
      "highlight": [
        [
          71,
          76
        ]
      ],
      "goal": "Accept only useful answers and handle direct failure",
      "mentor": [
        "A positive structured verdict promotes the previously approved answer without changing it. An unhelpful direct task is refused; retrieval query rewriting cannot fix a source-free transformation."
      ],
      "check": "Why not rewrite a direct uppercase task as a retrieval query?",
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
      "title": "Route a negative factual judgment through actual rewriting",
      "phase": "Independent grading and rewrite",
      "path": "src/answer_usefulness/grader.py",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n    return prompt(\"usefulness\", instruction, UsefulnessVerdict, {\n        \"question\": result.question, \"answer\": result.answer,\n        \"upstream_status\": result.status,\n    })\n\n\ndef eligible(result: DraftResult) -> bool:\n    if not isinstance(result.answer, str) or not result.answer.strip() or len(result.answer) > 8000:\n        return False\n    if result.unsupported_texts:\n        return False\n    if result.status == \"grounded\":\n        if not isinstance(result.draft, GroundedDraft) or not result.draft.claims:\n            return False\n        if not isinstance(result.verdict, GroundingVerdict) or not result.verdict.grounded or result.verdict.unsupported_claims:\n            return False\n        if not result.citations or len({e.id for e in result.citations}) != len(result.citations):\n            return False\n        try:\n            return validate_citations(result.draft, result.citations) == result.citations and render(result.draft) == result.answer\n        except ValueError:\n            return False\n    if result.status == \"direct_valid\":\n        return (isinstance(result.draft, DirectDraft) and result.draft.text == result.answer\n                and isinstance(result.verdict, DirectVerdict) and result.verdict.valid\n                and not result.verdict.introduced_claims and not result.citations)\n    return False\n\n\ndef local_hints(result: DraftResult) -> tuple[Hit, ...]:\n    return tuple(Hit(e.id, e.file, e.page, e.text, e.score)\n                 for e in result.citations if e.source_type == \"local\"\n                 and type(e.page) is int and e.page > 0 and bool(e.file)\n                 and type(e.score) in {int, float} and isfinite(e.score))\n\n\ndef grade_usefulness(adapter: Adapter, result: DraftResult, *, rewrite_credit: int) -> UsefulnessResult:\n    if type(rewrite_credit) is not int or rewrite_credit not in {0, 1}:\n        raise ValueError(\"invalid_rewrite_credit\")\n    if not isinstance(result.question, str) or not result.question.strip() or len(result.question) > 4000:\n        raise ValueError(\"invalid_question\")\n    state = UsefulnessResult(result.question, result.status, \"refused\", \"upstream_not_approved\",\n                             remaining_rewrite_credit=rewrite_credit)\n    if not eligible(result):\n        return state\n    verdict = invoke(adapter, usefulness_prompt(result), UsefulnessVerdict)\n    state = replace(state, usefulness_calls=1, reason=\"invalid_usefulness_verdict\")\n    if not isinstance(verdict, UsefulnessVerdict) or not verdict.reason.strip():\n        return state\n    state = replace(state, verdict=verdict)\n    if verdict.useful:\n        return replace(state, status=\"useful\", reason=\"useful_by_judge\", answer=result.answer)\n    if result.status == \"direct_valid\":\n        return replace(state, reason=\"direct_unhelpful\")\n    if not rewrite_credit:\n        return replace(state, reason=\"rewrite_credit_exhausted\")\n    proposal = rewrite_once(adapter, result.question, local_hints(result))\n    state = replace(state, rewrite_attempts=1, remaining_rewrite_credit=0)\n    if proposal.query is None:\n        return replace(state, reason=\"rewrite_\" + proposal.status)\n    return replace(state, status=\"rewrite_ready\", reason=\"unhelpful_rewrite_ready\", rewritten_query=proposal.query)\n",
      "highlight": [
        [
          77,
          81
        ]
      ],
      "goal": "Route a negative factual judgment through actual rewriting",
      "mentor": [
        "Only a grounded but unhelpful answer with available credit reaches the existing rewriter. Consume the attempt even when the proposal is unchanged, malformed or unavailable."
      ],
      "check": "Does this function execute a second retrieval round?",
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
      "title": "Create integrated pipeline runner",
      "phase": "Integrated runner and fixtures",
      "path": "src/answer_usefulness/runner.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create integrated pipeline runner",
      "mentor": [
        "The grader now handles a trusted prior result. Connect it to the actual evidence resolver and grounded draft pipeline, capturing the earlier correction credit rather than resetting it."
      ],
      "check": "Why must the runner remember earlier correction?",
      "links": [
        36
      ],
      "command": "touch src/answer_usefulness/runner.py",
      "output": "Expected: empty src/answer_usefulness/runner.py created.",
      "focus": null,
      "eventId": "file:src/answer_usefulness/runner.py"
    },
    {
      "id": 38,
      "title": "Import the real upstream orchestration functions",
      "phase": "Integrated runner and fixtures",
      "path": "src/answer_usefulness/runner.py",
      "snapshot": "from collections.abc import Callable\nfrom corrective_retrieval.schema import CorrectionState\nfrom grounded_draft.pipeline import generate_and_grade\nfrom grounded_draft.schema import DraftResult\nfrom local_retrieval.records import Chunk\nfrom switchable_llm.adapter import Adapter\nfrom web_fallback.gate import ProviderFactory\nfrom web_fallback.pipeline import resolve_evidence\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import the real upstream orchestration functions",
      "mentor": [
        "Use the existing typed chunks, adapter, provider and correction state to compose the actual earlier resolver and generator with this lesson’s independent grading stage."
      ],
      "check": "What does the upstream resolver return?",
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
      "title": "Declare the runner interface",
      "phase": "Integrated runner and fixtures",
      "path": "src/answer_usefulness/runner.py",
      "snapshot": "from collections.abc import Callable\nfrom corrective_retrieval.schema import CorrectionState\nfrom grounded_draft.pipeline import generate_and_grade\nfrom grounded_draft.schema import DraftResult\nfrom local_retrieval.records import Chunk\nfrom switchable_llm.adapter import Adapter\nfrom web_fallback.gate import ProviderFactory\nfrom web_fallback.pipeline import resolve_evidence\nfrom .grader import grade_usefulness\nfrom .schema import UsefulnessResult\n\ndef run_pipeline(question: str, chunks: tuple[Chunk, ...], router: Adapter,\n                 judge: Adapter, correct: Callable[[str], CorrectionState],\n                 open_search: ProviderFactory, *, allow_web: bool = False\n                 ) -> tuple[DraftResult, UsefulnessResult, int]:\n",
      "highlight": [
        [
          9,
          15
        ]
      ],
      "goal": "Declare the runner interface",
      "mentor": [
        "Expose independent adapter arguments for routing and judging, plus a lazy correction callback. Tests can supply controlled adapters while production uses the genuine configured backend."
      ],
      "check": "Why pass the search provider as a factory?",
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
      "title": "Capture actual remaining correction budget",
      "phase": "Integrated runner and fixtures",
      "path": "src/answer_usefulness/runner.py",
      "snapshot": "from collections.abc import Callable\nfrom corrective_retrieval.schema import CorrectionState\nfrom grounded_draft.pipeline import generate_and_grade\nfrom grounded_draft.schema import DraftResult\nfrom local_retrieval.records import Chunk\nfrom switchable_llm.adapter import Adapter\nfrom web_fallback.gate import ProviderFactory\nfrom web_fallback.pipeline import resolve_evidence\nfrom .grader import grade_usefulness\nfrom .schema import UsefulnessResult\n\ndef run_pipeline(question: str, chunks: tuple[Chunk, ...], router: Adapter,\n                 judge: Adapter, correct: Callable[[str], CorrectionState],\n                 open_search: ProviderFactory, *, allow_web: bool = False\n                 ) -> tuple[DraftResult, UsefulnessResult, int]:\n    credit, previous_attempts = 1, 0\n    def capture(q):\n        nonlocal credit, previous_attempts\n        state = correct(q)\n        credit, previous_attempts = state.correction_credit, state.rewrite_attempts\n        return state\n",
      "highlight": [
        [
          16,
          21
        ]
      ],
      "goal": "Capture actual remaining correction budget",
      "mentor": [
        "Start with the one allowed rewrite credit. The resolver calls the wrapped correction function only on local routes; record its real returned credit and attempt count."
      ],
      "check": "What if initial local correction already rewrote the query?",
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
      "title": "Compose the stages without starting a retry loop",
      "phase": "Integrated runner and fixtures",
      "path": "src/answer_usefulness/runner.py",
      "snapshot": "from collections.abc import Callable\nfrom corrective_retrieval.schema import CorrectionState\nfrom grounded_draft.pipeline import generate_and_grade\nfrom grounded_draft.schema import DraftResult\nfrom local_retrieval.records import Chunk\nfrom switchable_llm.adapter import Adapter\nfrom web_fallback.gate import ProviderFactory\nfrom web_fallback.pipeline import resolve_evidence\nfrom .grader import grade_usefulness\nfrom .schema import UsefulnessResult\n\ndef run_pipeline(question: str, chunks: tuple[Chunk, ...], router: Adapter,\n                 judge: Adapter, correct: Callable[[str], CorrectionState],\n                 open_search: ProviderFactory, *, allow_web: bool = False\n                 ) -> tuple[DraftResult, UsefulnessResult, int]:\n    credit, previous_attempts = 1, 0\n    def capture(q):\n        nonlocal credit, previous_attempts\n        state = correct(q)\n        credit, previous_attempts = state.correction_credit, state.rewrite_attempts\n        return state\n    source = resolve_evidence(question, chunks, router, capture, open_search, allow_web=allow_web)\n    draft = generate_and_grade(judge, question, source)\n    decision = grade_usefulness(judge, draft, rewrite_credit=credit)\n    return draft, decision, previous_attempts\n",
      "highlight": [
        [
          22,
          25
        ]
      ],
      "goal": "Compose the stages without starting a retry loop",
      "mentor": [
        "Pass the original question through evidence resolution and support validation, then the separate usefulness judge. Return the possible rewrite handoff for the next lesson to execute."
      ],
      "check": "What stays unchanged through these stages?",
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
      "title": "Create independent route labels",
      "phase": "Integrated runner and fixtures",
      "path": "fixtures/routes.jsonl",
      "snapshot": "",
      "highlight": [],
      "goal": "Create independent route labels",
      "mentor": [
        "Define deterministic route outcomes for our selected original questions. The actual router reads these labels; they do not bypass its eligibility checks or the search permission gate."
      ],
      "check": "What does a fixture route label simulate?",
      "links": [
        41
      ],
      "command": "touch fixtures/routes.jsonl",
      "output": "Expected: empty fixtures/routes.jsonl created.",
      "focus": null,
      "eventId": "file:fixtures/routes.jsonl"
    },
    {
      "id": 43,
      "title": "Label factual, direct and web routing examples",
      "phase": "Integrated runner and fixtures",
      "path": "fixtures/routes.jsonl",
      "snapshot": "{\"id\": \"R1\", \"question\": \"How does an index map keys and narrow the query?\", \"datasource\": \"vectorstore\"}\n{\"id\": \"R2\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"datasource\": \"vectorstore\"}\n{\"id\": \"R3\", \"question\": \"Which backup protects data from power outages?\", \"datasource\": \"vectorstore\"}\n{\"id\": \"R4\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"datasource\": \"direct\"}\n{\"id\": \"R5\", \"question\": \"vector index\", \"datasource\": \"web\"}\n",
      "highlight": [
        [
          1,
          5
        ]
      ],
      "goal": "Label factual, direct and web routing examples",
      "mentor": [
        "Record the original question strings and their independent router predictions. The second question intentionally starts noisy, allowing real upstream local correction to consume the available rewrite credit."
      ],
      "check": "Which case exercises earlier rewrite consumption?",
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
      "title": "Create independent relevance and correction labels",
      "phase": "Integrated runner and fixtures",
      "path": "fixtures/corrections.jsonl",
      "snapshot": "",
      "highlight": [],
      "goal": "Create independent relevance and correction labels",
      "mentor": [
        "Use the actual earlier correction fixture format. Deliberately overselect a cache passage for the index question to demonstrate how a supported but irrelevant claim can survive grounding."
      ],
      "check": "Why deliberately include one irrelevant passage?",
      "links": [
        43
      ],
      "command": "touch fixtures/corrections.jsonl",
      "output": "Expected: empty fixtures/corrections.jsonl created.",
      "focus": null,
      "eventId": "file:fixtures/corrections.jsonl"
    },
    {
      "id": 45,
      "title": "Label over-inclusive retrieval and exhausted credit",
      "phase": "Integrated runner and fixtures",
      "path": "fixtures/corrections.jsonl",
      "snapshot": "{\"id\": \"C01\", \"question\": \"How does an index map keys and narrow the query?\", \"rewrite\": null, \"relevant_ids\": [\"E1\", \"E2\", \"E8\"]}\n{\"id\": \"C02\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"rewrite\": \"How does an index map keys and narrow the query?\", \"relevant_ids\": [\"E2\", \"E8\"]}\n{\"id\": \"C03\", \"question\": \"Which backup protects data from power outages?\", \"rewrite\": \"Which backup system protects against power outages?\", \"relevant_ids\": []}\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Label over-inclusive retrieval and exhausted credit",
      "mentor": [
        "Attach independent relevance labels to the original questions. The focused retrieval returns cache and index passages; the noisy query needs an actual prior rewrite to find enough."
      ],
      "check": "Is every selected passage guaranteed to answer the question?",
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
      "title": "Create independent model-response scenarios",
      "phase": "Integrated runner and fixtures",
      "path": "fixtures/cases.jsonl",
      "snapshot": "",
      "highlight": [],
      "goal": "Create independent model-response scenarios",
      "mentor": [
        "Define separate draft, grounding, usefulness and rewrite responses for each scenario. The application consumes these responses through actual adapter calls; no fixture names are production routing rules."
      ],
      "check": "What makes the labels independent?",
      "links": [
        45
      ],
      "command": "touch fixtures/cases.jsonl",
      "output": "Expected: empty fixtures/cases.jsonl created.",
      "focus": null,
      "eventId": "file:fixtures/cases.jsonl"
    },
    {
      "id": 47,
      "title": "Label useful, off-topic, malformed and unsupported cases",
      "phase": "Integrated runner and fixtures",
      "path": "fixtures/cases.jsonl",
      "snapshot": "{\"id\": \"U01\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": true, \"reason\": \"Answers both requested parts.\"}, \"rewrite\": null}\n{\"id\": \"U02\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": false, \"reason\": \"Describes caching rather than the requested index lookup.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U03\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": \"false\", \"reason\": \"Off topic.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U04\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, \"verdict\": {\"grounded\": false, \"unsupported_claims\": [1]}, \"usefulness\": {\"useful\": true, \"reason\": \"Answers both requested parts.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Label useful, off-topic, malformed and unsupported cases",
      "mentor": [
        "Use the same original factual question with different controlled replies. A genuinely supported cache fact is off topic; strict parsing and earlier support failure exercise separate refusals."
      ],
      "check": "Which case proves grounding alone is insufficient?",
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
      "title": "Label exhausted credit and source-free tasks",
      "phase": "Integrated runner and fixtures",
      "path": "fixtures/cases.jsonl",
      "snapshot": "{\"id\": \"U01\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": true, \"reason\": \"Answers both requested parts.\"}, \"rewrite\": null}\n{\"id\": \"U02\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": false, \"reason\": \"Describes caching rather than the requested index lookup.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U03\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": \"false\", \"reason\": \"Off topic.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U04\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, \"verdict\": {\"grounded\": false, \"unsupported_claims\": [1]}, \"usefulness\": {\"useful\": true, \"reason\": \"Answers both requested parts.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U05\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"draft\": {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": false, \"reason\": \"Omits how lookup narrows the query.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U06\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"draft\": {\"text\": \"LOCAL RETRIEVAL\"}, \"verdict\": null, \"usefulness\": {\"useful\": true, \"reason\": \"Performs the requested uppercase transformation.\"}, \"rewrite\": null}\n{\"id\": \"U07\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"draft\": {\"text\": \"LOCAL RETRIEVAL\"}, \"verdict\": null, \"usefulness\": {\"useful\": false, \"reason\": \"Scripted negative direct judgment.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U08\", \"question\": \"Which backup protects data from power outages?\", \"draft\": null, \"verdict\": null, \"usefulness\": {\"useful\": true, \"reason\": \"Answers both requested parts.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n",
      "highlight": [
        [
          5,
          8
        ]
      ],
      "goal": "Label exhausted credit and source-free tasks",
      "mentor": [
        "Use the existing noisy retrieval case to exhaust credit before a negative usefulness verdict. Include approved and unhelpful direct tasks plus an upstream insufficient-evidence result."
      ],
      "check": "Why script a negative judgment for otherwise exact uppercase?",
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
      "title": "Label rejected rewrite and allowed web examples",
      "phase": "Integrated runner and fixtures",
      "path": "fixtures/cases.jsonl",
      "snapshot": "{\"id\": \"U01\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": true, \"reason\": \"Answers both requested parts.\"}, \"rewrite\": null}\n{\"id\": \"U02\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": false, \"reason\": \"Describes caching rather than the requested index lookup.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U03\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": \"false\", \"reason\": \"Off topic.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U04\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, \"verdict\": {\"grounded\": false, \"unsupported_claims\": [1]}, \"usefulness\": {\"useful\": true, \"reason\": \"Answers both requested parts.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U05\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"draft\": {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": false, \"reason\": \"Omits how lookup narrows the query.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U06\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"draft\": {\"text\": \"LOCAL RETRIEVAL\"}, \"verdict\": null, \"usefulness\": {\"useful\": true, \"reason\": \"Performs the requested uppercase transformation.\"}, \"rewrite\": null}\n{\"id\": \"U07\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"draft\": {\"text\": \"LOCAL RETRIEVAL\"}, \"verdict\": null, \"usefulness\": {\"useful\": false, \"reason\": \"Scripted negative direct judgment.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U08\", \"question\": \"Which backup protects data from power outages?\", \"draft\": null, \"verdict\": null, \"usefulness\": {\"useful\": true, \"reason\": \"Answers both requested parts.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U09\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": false, \"reason\": \"Describes caching rather than the requested index lookup.\"}, \"rewrite\": {\"query\": \"How does an index map keys and narrow the query?\"}}\n{\"id\": \"U10\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": false, \"reason\": \"Describes caching rather than the requested index lookup.\"}, \"rewrite\": \"not JSON\"}\n{\"id\": \"U11\", \"question\": \"vector index\", \"draft\": {\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": true, \"reason\": \"Explains the vector index concept.\"}, \"rewrite\": null}\n",
      "highlight": [
        [
          9,
          11
        ]
      ],
      "goal": "Label rejected rewrite and allowed web examples",
      "mentor": [
        "An unchanged query and malformed rewrite must consume the one attempt without creating a handoff. The permitted web case tests useful factual answers using actual fake-provider evidence."
      ],
      "check": "Does an unchanged rewrite create another retrieval handoff?",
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
      "title": "Create a controlled adapter client",
      "phase": "Integrated runner and fixtures",
      "path": "src/answer_usefulness/fixture.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create a controlled adapter client",
      "mentor": [
        "Implement one small fixture client that returns independent replies for the actual draft, support, usefulness and rewriting requests. Record the serialized payloads for tests to inspect."
      ],
      "check": "Why record serialized request payloads?",
      "links": [
        49
      ],
      "command": "touch src/answer_usefulness/fixture.py",
      "output": "Expected: empty src/answer_usefulness/fixture.py created.",
      "focus": null,
      "eventId": "file:src/answer_usefulness/fixture.py"
    },
    {
      "id": 51,
      "title": "Import fixture and actual adapter tools",
      "phase": "Integrated runner and fixtures",
      "path": "src/answer_usefulness/fixture.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n",
      "highlight": [
        [
          1,
          6
        ]
      ],
      "goal": "Import fixture and actual adapter tools",
      "mentor": [
        "Use the prior duplicate-key JSON parser and real chat adapter. The fixture produces the same message type expected by the adapter without calling a live service."
      ],
      "check": "Do fixture replies bypass the adapter?",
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
      "title": "Validate each fixture row",
      "phase": "Integrated runner and fixtures",
      "path": "src/answer_usefulness/fixture.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n\n\ndef load_cases(path: Path) -> dict:\n    cases = {}\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line, object_pairs_hook=unique_keys)\n        if not isinstance(row, dict) or set(row) != {\"id\", \"question\", \"draft\", \"verdict\", \"usefulness\", \"rewrite\"}:\n            raise ValueError(\"invalid_fixture\")\n",
      "highlight": [
        [
          9,
          14
        ]
      ],
      "goal": "Validate each fixture row",
      "mentor": [
        "Load the separately authored scenario records and reject duplicate IDs, unexpected fields and missing questions. Malformed model responses remain possible intentionally so the pipeline can test refusal."
      ],
      "check": "Why retain deliberately malformed model response strings?",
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
      "title": "Validate identity and return unique cases",
      "phase": "Integrated runner and fixtures",
      "path": "src/answer_usefulness/fixture.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n\n\ndef load_cases(path: Path) -> dict:\n    cases = {}\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line, object_pairs_hook=unique_keys)\n        if not isinstance(row, dict) or set(row) != {\"id\", \"question\", \"draft\", \"verdict\", \"usefulness\", \"rewrite\"}:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"id\"], str) or not row[\"id\"].strip() or row[\"id\"] in cases:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"question\"], str) or not row[\"question\"].strip():\n            raise ValueError(\"invalid_fixture\")\n        cases[row[\"id\"]] = row\n    if not cases:\n        raise ValueError(\"invalid_fixture\")\n    return cases\n",
      "highlight": [
        [
          15,
          22
        ]
      ],
      "goal": "Validate identity and return unique cases",
      "mentor": [
        "Ensure fixture IDs and questions are nonempty strings before indexing scenarios. Accept multiple scenarios for one question so only model responses differ during the usefulness comparison."
      ],
      "check": "May two cases share the same original question?",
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
      "title": "Parse and record the actual rewrite requests",
      "phase": "Integrated runner and fixtures",
      "path": "src/answer_usefulness/fixture.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n\n\ndef load_cases(path: Path) -> dict:\n    cases = {}\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line, object_pairs_hook=unique_keys)\n        if not isinstance(row, dict) or set(row) != {\"id\", \"question\", \"draft\", \"verdict\", \"usefulness\", \"rewrite\"}:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"id\"], str) or not row[\"id\"].strip() or row[\"id\"] in cases:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"question\"], str) or not row[\"question\"].strip():\n            raise ValueError(\"invalid_fixture\")\n        cases[row[\"id\"]] = row\n    if not cases:\n        raise ValueError(\"invalid_fixture\")\n    return cases\n\n\nclass FixtureClient:\n    def __init__(self, case: dict):\n        self.case, self.requests = case, []\n\n    def invoke(self, messages):\n        text = messages[-1][1]\n        if \"\\nREWRITE_JSON\\n\" in text:\n            data = {\"kind\": \"rewrite\", **json.loads(text.split(\"\\nREWRITE_JSON\\n\", 1)[1])}\n",
      "highlight": [
        [
          25,
          32
        ]
      ],
      "goal": "Parse and record the actual rewrite requests",
      "mentor": [
        "The earlier rewriter uses a distinct structured request marker. Recognize it and record the original question and preceding local evidence hints before returning its independently scripted response."
      ],
      "check": "Which field does the earlier rewrite function use for the original question?",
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
      "title": "Select independent responses for each stage",
      "phase": "Integrated runner and fixtures",
      "path": "src/answer_usefulness/fixture.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n\n\ndef load_cases(path: Path) -> dict:\n    cases = {}\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line, object_pairs_hook=unique_keys)\n        if not isinstance(row, dict) or set(row) != {\"id\", \"question\", \"draft\", \"verdict\", \"usefulness\", \"rewrite\"}:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"id\"], str) or not row[\"id\"].strip() or row[\"id\"] in cases:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"question\"], str) or not row[\"question\"].strip():\n            raise ValueError(\"invalid_fixture\")\n        cases[row[\"id\"]] = row\n    if not cases:\n        raise ValueError(\"invalid_fixture\")\n    return cases\n\n\nclass FixtureClient:\n    def __init__(self, case: dict):\n        self.case, self.requests = case, []\n\n    def invoke(self, messages):\n        text = messages[-1][1]\n        if \"\\nREWRITE_JSON\\n\" in text:\n            data = {\"kind\": \"rewrite\", **json.loads(text.split(\"\\nREWRITE_JSON\\n\", 1)[1])}\n        else:\n            data = json.loads(text.split(\"\\nTASK_JSON\\n\", 1)[1])\n        self.requests.append(data)\n        key = {\"draft\": \"draft\", \"grounding\": \"verdict\", \"direct\": \"draft\",\n               \"direct_judge\": \"verdict\", \"usefulness\": \"usefulness\", \"rewrite\": \"rewrite\"}[data[\"kind\"]]\n        response = self.case[key]\n        return AIMessage(content=response if isinstance(response, str) else json.dumps(response))\n",
      "highlight": [
        [
          33,
          39
        ]
      ],
      "goal": "Select independent responses for each stage",
      "mentor": [
        "Every other model call uses the previous structured task marker. Dispatch by the actual operation rather than case identity, then keep the parsed payload and return reply text."
      ],
      "check": "Does a positive usefulness label itself cause success?",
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
      "title": "Wrap fixture client in the existing adapter",
      "phase": "Integrated runner and fixtures",
      "path": "src/answer_usefulness/fixture.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n\n\ndef load_cases(path: Path) -> dict:\n    cases = {}\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line, object_pairs_hook=unique_keys)\n        if not isinstance(row, dict) or set(row) != {\"id\", \"question\", \"draft\", \"verdict\", \"usefulness\", \"rewrite\"}:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"id\"], str) or not row[\"id\"].strip() or row[\"id\"] in cases:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"question\"], str) or not row[\"question\"].strip():\n            raise ValueError(\"invalid_fixture\")\n        cases[row[\"id\"]] = row\n    if not cases:\n        raise ValueError(\"invalid_fixture\")\n    return cases\n\n\nclass FixtureClient:\n    def __init__(self, case: dict):\n        self.case, self.requests = case, []\n\n    def invoke(self, messages):\n        text = messages[-1][1]\n        if \"\\nREWRITE_JSON\\n\" in text:\n            data = {\"kind\": \"rewrite\", **json.loads(text.split(\"\\nREWRITE_JSON\\n\", 1)[1])}\n        else:\n            data = json.loads(text.split(\"\\nTASK_JSON\\n\", 1)[1])\n        self.requests.append(data)\n        key = {\"draft\": \"draft\", \"grounding\": \"verdict\", \"direct\": \"draft\",\n               \"direct_judge\": \"verdict\", \"usefulness\": \"usefulness\", \"rewrite\": \"rewrite\"}[data[\"kind\"]]\n        response = self.case[key]\n        return AIMessage(content=response if isinstance(response, str) else json.dumps(response))\n\n\ndef fixture_adapter(case: dict) -> Adapter:\n    return Adapter(load_settings(), FixtureClient(case), \"fixture\")\n",
      "highlight": [
        [
          42,
          43
        ]
      ],
      "goal": "Wrap fixture client in the existing adapter",
      "mentor": [
        "Create the normal adapter with fixture mode and configured settings. Actual upstream generation, usefulness and rewrite functions can all invoke it through the same public interface."
      ],
      "check": "Which production interface does the test fixture implement?",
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
      "title": "Create the installed console interface",
      "phase": "Integrated runner and fixtures",
      "path": "src/answer_usefulness/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the installed console interface",
      "mentor": [
        "Connect actual route and correction adapters, local corpus and controlled or live judgment responses to the reusable runner. Keep external model and web consent distinct."
      ],
      "check": "What does the CLI add on top of the grading function?",
      "links": [
        56
      ],
      "command": "touch src/answer_usefulness/cli.py",
      "output": "Expected: empty src/answer_usefulness/cli.py created.",
      "focus": null,
      "eventId": "file:src/answer_usefulness/cli.py"
    },
    {
      "id": 58,
      "title": "Import configuration and fixture adapters",
      "phase": "Integrated runner and fixtures",
      "path": "src/answer_usefulness/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import configuration and fixture adapters",
      "mentor": [
        "Start with argument parsing, JSON output and trusted environment settings. Reuse the router and correction fixture factories from the completed lessons instead of copying their behavior."
      ],
      "check": "Where are model route and relevance labels loaded?",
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
      "title": "Import prior local retrieval and provider interfaces",
      "phase": "Integrated runner and fixtures",
      "path": "src/answer_usefulness/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\n",
      "highlight": [
        [
          9,
          16
        ]
      ],
      "goal": "Import prior local retrieval and provider interfaces",
      "mentor": [
        "The CLI uses the actual previous correction pipeline and local index with checked embeddings. Import their interfaces alongside model settings and permission-gated provider creation for optional use."
      ],
      "check": "What enables real web requests?",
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
      "title": "Declare command input and mode",
      "phase": "Integrated runner and fixtures",
      "path": "src/answer_usefulness/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .runner import run_pipeline\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Answer usefulness grader\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n",
      "highlight": [
        [
          17,
          24
        ]
      ],
      "goal": "Declare command input and mode",
      "mentor": [
        "The new command accepts the original question and required corpus. Choose exactly one deterministic fixture case or actual inference mode, ensuring the learner can reproduce every scenario."
      ],
      "check": "Can fixture and live mode both be selected?",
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
      "title": "Expose optional fixture and authorization flags",
      "phase": "Integrated runner and fixtures",
      "path": "src/answer_usefulness/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .runner import run_pipeline\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Answer usefulness grader\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--case\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--fixtures\", type=Path, default=Path(\"fixtures/cases.jsonl\"))\n    parser.add_argument(\"--route-labels\", type=Path, default=Path(\"fixtures/routes.jsonl\"))\n    parser.add_argument(\"--correction-cases\", type=Path, default=Path(\"fixtures/corrections.jsonl\"))\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n",
      "highlight": [
        [
          25,
          32
        ]
      ],
      "goal": "Expose optional fixture and authorization flags",
      "mentor": [
        "Allow the caller to select fixture files or live inference, including optional local synthetic embeddings. Explicit permission for hosted chat is independent from the prior search gate."
      ],
      "check": "Does selecting live mode automatically authorize external chat?",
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
      "title": "Validate configuration and select actual adapters",
      "phase": "Integrated runner and fixtures",
      "path": "src/answer_usefulness/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .runner import run_pipeline\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Answer usefulness grader\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--case\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--fixtures\", type=Path, default=Path(\"fixtures/cases.jsonl\"))\n    parser.add_argument(\"--route-labels\", type=Path, default=Path(\"fixtures/routes.jsonl\"))\n    parser.add_argument(\"--correction-cases\", type=Path, default=Path(\"fixtures/corrections.jsonl\"))\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    args = parser.parse_args()\n    try:\n        allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))\n        settings = load_settings()\n        if args.live and settings.backend == \"api\" and not args.allow_api:\n            raise ValueError(\"external_chat_denied\")\n        scenario = None if args.live else load_cases(args.fixtures).get(args.case)\n        if not args.live and (scenario is None or scenario[\"question\"] != args.question):\n",
      "highlight": [
        [
          33,
          40
        ]
      ],
      "goal": "Validate configuration and select actual adapters",
      "mentor": [
        "Parse the trusted web permission and backend settings before constructing remote clients. In fixture mode validate that the case question matches the exact original input string."
      ],
      "check": "Why reject a case/question mismatch?",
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
      "title": "Build real upstream retrieval lazily",
      "phase": "Integrated runner and fixtures",
      "path": "src/answer_usefulness/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .runner import run_pipeline\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Answer usefulness grader\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--case\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--fixtures\", type=Path, default=Path(\"fixtures/cases.jsonl\"))\n    parser.add_argument(\"--route-labels\", type=Path, default=Path(\"fixtures/routes.jsonl\"))\n    parser.add_argument(\"--correction-cases\", type=Path, default=Path(\"fixtures/corrections.jsonl\"))\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    args = parser.parse_args()\n    try:\n        allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))\n        settings = load_settings()\n        if args.live and settings.backend == \"api\" and not args.allow_api:\n            raise ValueError(\"external_chat_denied\")\n        scenario = None if args.live else load_cases(args.fixtures).get(args.case)\n        if not args.live and (scenario is None or scenario[\"question\"] != args.question):\n            raise ValueError(\"invalid_case\")\n        chunks = load_chunks(args.corpus)\n        router = get_llm() if args.live else router_fixture(args.route_labels)\n        judge = router if args.live else fixture_adapter(scenario)\n        def correct(question):\n            embedder = get_embeddings(fixture=not args.live or args.fixture_embeddings)\n            index = build_index(chunks, embedder)\n            grader = router if args.live else correction_fixture(args.correction_cases)\n",
      "highlight": [
        [
          41,
          48
        ]
      ],
      "goal": "Build real upstream retrieval lazily",
      "mentor": [
        "After validating mode and identity, load the actual corpus and routing adapter. The local correction callback builds real vector retrieval only when the prior resolver requests it."
      ],
      "check": "Is the vector index constructed for a direct task?",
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
      "title": "Run the composed stages and return controlled errors",
      "phase": "Integrated runner and fixtures",
      "path": "src/answer_usefulness/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .runner import run_pipeline\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Answer usefulness grader\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--case\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--fixtures\", type=Path, default=Path(\"fixtures/cases.jsonl\"))\n    parser.add_argument(\"--route-labels\", type=Path, default=Path(\"fixtures/routes.jsonl\"))\n    parser.add_argument(\"--correction-cases\", type=Path, default=Path(\"fixtures/corrections.jsonl\"))\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    args = parser.parse_args()\n    try:\n        allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))\n        settings = load_settings()\n        if args.live and settings.backend == \"api\" and not args.allow_api:\n            raise ValueError(\"external_chat_denied\")\n        scenario = None if args.live else load_cases(args.fixtures).get(args.case)\n        if not args.live and (scenario is None or scenario[\"question\"] != args.question):\n            raise ValueError(\"invalid_case\")\n        chunks = load_chunks(args.corpus)\n        router = get_llm() if args.live else router_fixture(args.route_labels)\n        judge = router if args.live else fixture_adapter(scenario)\n        def correct(question):\n            embedder = get_embeddings(fixture=not args.live or args.fixture_embeddings)\n            index = build_index(chunks, embedder)\n            grader = router if args.live else correction_fixture(args.correction_cases)\n            return corrective_retrieve(grader, question, index, embedder)\n        draft, result, previous = run_pipeline(args.question, chunks, router, judge, correct,\n                                              lambda: open_provider(args.provider, \"ok\"), allow_web=allow_web)\n    except (ValueError, OSError, RetrievalError, BackendError):\n        print(\"Error: invalid input, fixture or configuration.\", file=sys.stderr)\n        return 1\n",
      "highlight": [
        [
          49,
          54
        ]
      ],
      "goal": "Run the composed stages and return controlled errors",
      "mentor": [
        "Invoke the existing correction function and the integrated runner with the original question, actual permission and lazy provider. Report invalid inputs or backend setup through a controlled exit."
      ],
      "check": "Does a refused answer necessarily produce a nonzero command exit?",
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
      "title": "Serialize final decision separately from upstream diagnostics",
      "phase": "Integrated runner and fixtures",
      "path": "src/answer_usefulness/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .runner import run_pipeline\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Answer usefulness grader\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--case\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--fixtures\", type=Path, default=Path(\"fixtures/cases.jsonl\"))\n    parser.add_argument(\"--route-labels\", type=Path, default=Path(\"fixtures/routes.jsonl\"))\n    parser.add_argument(\"--correction-cases\", type=Path, default=Path(\"fixtures/corrections.jsonl\"))\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    args = parser.parse_args()\n    try:\n        allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))\n        settings = load_settings()\n        if args.live and settings.backend == \"api\" and not args.allow_api:\n            raise ValueError(\"external_chat_denied\")\n        scenario = None if args.live else load_cases(args.fixtures).get(args.case)\n        if not args.live and (scenario is None or scenario[\"question\"] != args.question):\n            raise ValueError(\"invalid_case\")\n        chunks = load_chunks(args.corpus)\n        router = get_llm() if args.live else router_fixture(args.route_labels)\n        judge = router if args.live else fixture_adapter(scenario)\n        def correct(question):\n            embedder = get_embeddings(fixture=not args.live or args.fixture_embeddings)\n            index = build_index(chunks, embedder)\n            grader = router if args.live else correction_fixture(args.correction_cases)\n            return corrective_retrieve(grader, question, index, embedder)\n        draft, result, previous = run_pipeline(args.question, chunks, router, judge, correct,\n                                              lambda: open_provider(args.provider, \"ok\"), allow_web=allow_web)\n    except (ValueError, OSError, RetrievalError, BackendError):\n        print(\"Error: invalid input, fixture or configuration.\", file=sys.stderr)\n        return 1\n    payload = asdict(result)\n    payload[\"verdict\"] = result.verdict.model_dump() if result.verdict is not None else None\n    payload[\"upstream_candidate\"] = draft.answer\n    payload[\"upstream_supported\"] = draft.status == \"grounded\"\n    payload[\"upstream_model_calls\"] = draft.model_calls\n    payload[\"previous_rewrite_attempts\"] = previous\n    print(json.dumps(payload, ensure_ascii=False, indent=2))\n    return 0\n",
      "highlight": [
        [
          55,
          62
        ]
      ],
      "goal": "Serialize final decision separately from upstream diagnostics",
      "mentor": [
        "The final result owns the accepted answer field. Keep earlier approved text as a diagnostic candidate and upstream model call count separately, with the previous rewrite attempt count."
      ],
      "check": "Which field should a client display as the final answer?",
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
      "title": "Create independent integration tests",
      "phase": "Contract tests",
      "path": "tests/test_usefulness.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create independent integration tests",
      "mentor": [
        "Use real earlier retrieval, routing and grounding pipelines with independently scripted model outcomes. Add tests that inspect the actual judge and rewrite request payloads and call counts."
      ],
      "check": "Why run the real prior pipeline in tests?",
      "links": [
        65
      ],
      "command": "touch tests/test_usefulness.py",
      "output": "Expected: empty tests/test_usefulness.py created.",
      "focus": null,
      "eventId": "file:tests/test_usefulness.py"
    },
    {
      "id": 67,
      "title": "Import integrated testing tools",
      "phase": "Contract tests",
      "path": "tests/test_usefulness.py",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import integrated testing tools",
      "mentor": [
        "Import the actual previous model adapter, retrieval and routing helpers with pytest and HTTPX. The SDK wire test will intercept its outgoing HTTP request without live inference."
      ],
      "check": "Which library intercepts the real SDK HTTP path?",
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
      "title": "Import actual engine and locate test fixtures",
      "phase": "Contract tests",
      "path": "tests/test_usefulness.py",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\n",
      "highlight": [
        [
          9,
          16
        ]
      ],
      "goal": "Import actual engine and locate test fixtures",
      "mentor": [
        "Locate the repository corpus and this project’s independent labels using file-relative paths. This supports running the tests from another working directory after installing the locked package."
      ],
      "check": "What fixture still uses an actual similarity index?",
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
      "title": "Resolve paths and prepare a real local correction callback",
      "phase": "Contract tests",
      "path": "tests/test_usefulness.py",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n",
      "highlight": [
        [
          17,
          24
        ]
      ],
      "goal": "Resolve paths and prepare a real local correction callback",
      "mentor": [
        "Load the cases and actual preceding corpus, then define a helper running the integrated workflow. It builds a real local index on deterministic embeddings when requested."
      ],
      "check": "Can the negative tests substitute malformed responses?",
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
      "title": "Execute all earlier stages through installed packages",
      "phase": "Contract tests",
      "path": "tests/test_usefulness.py",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n",
      "highlight": [
        [
          25,
          31
        ]
      ],
      "goal": "Execute all earlier stages through installed packages",
      "mentor": [
        "Supply actual correction and router fixtures, the fake search provider and either the test adapter or genuine SDK. Return the actual upstream result, final decision and client."
      ],
      "check": "Does the test stub out grade_usefulness?",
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
      "title": "Specify independent expected outcome matrix",
      "phase": "Contract tests",
      "path": "tests/test_usefulness.py",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n",
      "highlight": [
        [
          33,
          40
        ]
      ],
      "goal": "Specify independent expected outcome matrix",
      "mentor": [
        "Declare expected decisions and model counts before executing scenarios. Cover useful grounded answers, off-topic supported claims, malformed judgments, unsupported drafts, exhausted credit and source-free transformations."
      ],
      "check": "Which branch must consume no new rewrite credit?",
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
      "title": "Assert outcome, request count and shared rewrite limit",
      "phase": "Contract tests",
      "path": "tests/test_usefulness.py",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n",
      "highlight": [
        [
          41,
          48
        ]
      ],
      "goal": "Assert outcome, request count and shared rewrite limit",
      "mentor": [
        "Add missing evidence, unchanged and malformed rewrite and permitted web scenarios. Compare exact statuses, call counts and prior attempts while ensuring no rejected answer becomes final."
      ],
      "check": "Does one failed rewrite restore the consumed credit?",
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
      "title": "Check final accepted answer and original question",
      "phase": "Contract tests",
      "path": "tests/test_usefulness.py",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n    assert len(client.requests) == draft.model_calls + calls + rewrites\n    assert result.remaining_rewrite_credit == 1 - previous - rewrites\n    assert result.question == draft.question == CASES[id][\"question\"]\n    assert result.answer == (draft.answer if status == \"useful\" else None)\n    assert bool(result.rewritten_query) == (status == \"rewrite_ready\")\n",
      "highlight": [
        [
          49,
          53
        ]
      ],
      "goal": "Check final accepted answer and original question",
      "mentor": [
        "Verify the actual recorded requests independently of counters, and make sure the previous and current rewrite counts never exceed one. Preserve the input question exactly throughout."
      ],
      "check": "What proves the counters are not merely printed fixture labels?",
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
      "title": "Prove support does not imply usefulness",
      "phase": "Contract tests",
      "path": "tests/test_usefulness.py",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n    assert len(client.requests) == draft.model_calls + calls + rewrites\n    assert result.remaining_rewrite_credit == 1 - previous - rewrites\n    assert result.question == draft.question == CASES[id][\"question\"]\n    assert result.answer == (draft.answer if status == \"useful\" else None)\n    assert bool(result.rewritten_query) == (status == \"rewrite_ready\")\n\n\ndef test_grounded_but_unhelpful():\n    draft, result, previous, client = run_case(\"U02\")\n    assert draft.verdict.grounded is True and draft.citations[0].id == \"E1\"\n    assert draft.draft.claims[0].text == draft.citations[0].text\n    assert result.verdict.useful is False and result.answer is None\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n",
      "highlight": [
        [
          56,
          61
        ]
      ],
      "goal": "Prove support does not imply usefulness",
      "mentor": [
        "Inspect the actual off-topic candidate and show that the cited cache fact is identical to its real source. Verify the independent usefulness judge rejects it despite grounding approval."
      ],
      "check": "Why is the cache claim factually supported?",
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
      "title": "Inspect exact usefulness and rewrite payloads",
      "phase": "Contract tests",
      "path": "tests/test_usefulness.py",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n    assert len(client.requests) == draft.model_calls + calls + rewrites\n    assert result.remaining_rewrite_credit == 1 - previous - rewrites\n    assert result.question == draft.question == CASES[id][\"question\"]\n    assert result.answer == (draft.answer if status == \"useful\" else None)\n    assert bool(result.rewritten_query) == (status == \"rewrite_ready\")\n\n\ndef test_grounded_but_unhelpful():\n    draft, result, previous, client = run_case(\"U02\")\n    assert draft.verdict.grounded is True and draft.citations[0].id == \"E1\"\n    assert draft.draft.claims[0].text == draft.citations[0].text\n    assert result.verdict.useful is False and result.answer is None\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n    judge, rewrite = client.requests[-2:]\n    assert judge == {\"kind\":\"usefulness\",\"question\":draft.question,\"answer\":draft.answer,\"upstream_status\":\"grounded\"}\n    assert rewrite[\"original_question\"] == draft.question\n    assert rewrite[\"previous_relevant\"] == [{\"id\":\"E1\",\"text\":draft.citations[0].text}]\n    assert result.rewritten_query == CASES[\"U02\"][\"rewrite\"][\"query\"]\n    assert previous == 0\n",
      "highlight": [
        [
          62,
          67
        ]
      ],
      "goal": "Inspect exact usefulness and rewrite payloads",
      "mentor": [
        "Check that usefulness receives only the original question and approved candidate, while the actual rewrite payload preserves the same original question and actual local citation context."
      ],
      "check": "Does the usefulness reason replace the question?",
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
      "title": "Reject malformed judgment variants",
      "phase": "Contract tests",
      "path": "tests/test_usefulness.py",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n    assert len(client.requests) == draft.model_calls + calls + rewrites\n    assert result.remaining_rewrite_credit == 1 - previous - rewrites\n    assert result.question == draft.question == CASES[id][\"question\"]\n    assert result.answer == (draft.answer if status == \"useful\" else None)\n    assert bool(result.rewritten_query) == (status == \"rewrite_ready\")\n\n\ndef test_grounded_but_unhelpful():\n    draft, result, previous, client = run_case(\"U02\")\n    assert draft.verdict.grounded is True and draft.citations[0].id == \"E1\"\n    assert draft.draft.claims[0].text == draft.citations[0].text\n    assert result.verdict.useful is False and result.answer is None\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n    judge, rewrite = client.requests[-2:]\n    assert judge == {\"kind\":\"usefulness\",\"question\":draft.question,\"answer\":draft.answer,\"upstream_status\":\"grounded\"}\n    assert rewrite[\"original_question\"] == draft.question\n    assert rewrite[\"previous_relevant\"] == [{\"id\":\"E1\",\"text\":draft.citations[0].text}]\n    assert result.rewritten_query == CASES[\"U02\"][\"rewrite\"][\"query\"]\n    assert previous == 0\n\n@pytest.mark.parametrize(\"bad\", [\n    \"not JSON\", {\"useful\":\"true\",\"reason\":\"yes\"}, {\"useful\":1,\"reason\":\"yes\"},\n    {\"useful\":True,\"reason\":\" \"}, {\"useful\":True}, {\"useful\":True,\"reason\":\"yes\",\"extra\":0},\n    '{\"useful\":true,\"useful\":false,\"reason\":\"conflict\"}', {\"useful\":True,\"reason\":\"x\"*301}])\ndef test_malformed(bad):\n    row = {**CASES[\"U01\"], \"usefulness\": bad}\n    _, result, _, client = run_case(\"U01\", case=row)\n",
      "highlight": [
        [
          69,
          75
        ]
      ],
      "goal": "Reject malformed judgment variants",
      "mentor": [
        "The strict helper rejects invalid JSON, non-Boolean fields, duplicates, missing or extra fields, and empty reasons. Every malformed outcome must fail closed without making a rewrite request."
      ],
      "check": "What must an invalid judge reply never do?",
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
      "title": "Assert every malformed reply refuses without rewriting",
      "phase": "Contract tests",
      "path": "tests/test_usefulness.py",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n    assert len(client.requests) == draft.model_calls + calls + rewrites\n    assert result.remaining_rewrite_credit == 1 - previous - rewrites\n    assert result.question == draft.question == CASES[id][\"question\"]\n    assert result.answer == (draft.answer if status == \"useful\" else None)\n    assert bool(result.rewritten_query) == (status == \"rewrite_ready\")\n\n\ndef test_grounded_but_unhelpful():\n    draft, result, previous, client = run_case(\"U02\")\n    assert draft.verdict.grounded is True and draft.citations[0].id == \"E1\"\n    assert draft.draft.claims[0].text == draft.citations[0].text\n    assert result.verdict.useful is False and result.answer is None\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n    judge, rewrite = client.requests[-2:]\n    assert judge == {\"kind\":\"usefulness\",\"question\":draft.question,\"answer\":draft.answer,\"upstream_status\":\"grounded\"}\n    assert rewrite[\"original_question\"] == draft.question\n    assert rewrite[\"previous_relevant\"] == [{\"id\":\"E1\",\"text\":draft.citations[0].text}]\n    assert result.rewritten_query == CASES[\"U02\"][\"rewrite\"][\"query\"]\n    assert previous == 0\n\n@pytest.mark.parametrize(\"bad\", [\n    \"not JSON\", {\"useful\":\"true\",\"reason\":\"yes\"}, {\"useful\":1,\"reason\":\"yes\"},\n    {\"useful\":True,\"reason\":\" \"}, {\"useful\":True}, {\"useful\":True,\"reason\":\"yes\",\"extra\":0},\n    '{\"useful\":true,\"useful\":false,\"reason\":\"conflict\"}', {\"useful\":True,\"reason\":\"x\"*301}])\ndef test_malformed(bad):\n    row = {**CASES[\"U01\"], \"usefulness\": bad}\n    _, result, _, client = run_case(\"U01\", case=row)\n    assert (result.status,result.reason,result.answer) == (\"refused\",\"invalid_usefulness_verdict\",None)\n    assert result.verdict is None and result.rewrite_attempts == 0\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\"]\n",
      "highlight": [
        [
          76,
          78
        ]
      ],
      "goal": "Assert every malformed reply refuses without rewriting",
      "mentor": [
        "A malformed response is not a valid negative judgment. Verify the output contains no accepted answer, no valid verdict and no rewrite, alongside the actual request sequence."
      ],
      "check": "Why not retry automatically on malformed output?",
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
      "title": "Verify invalid credit and inconsistent approved output",
      "phase": "Contract tests",
      "path": "tests/test_usefulness.py",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n    assert len(client.requests) == draft.model_calls + calls + rewrites\n    assert result.remaining_rewrite_credit == 1 - previous - rewrites\n    assert result.question == draft.question == CASES[id][\"question\"]\n    assert result.answer == (draft.answer if status == \"useful\" else None)\n    assert bool(result.rewritten_query) == (status == \"rewrite_ready\")\n\n\ndef test_grounded_but_unhelpful():\n    draft, result, previous, client = run_case(\"U02\")\n    assert draft.verdict.grounded is True and draft.citations[0].id == \"E1\"\n    assert draft.draft.claims[0].text == draft.citations[0].text\n    assert result.verdict.useful is False and result.answer is None\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n    judge, rewrite = client.requests[-2:]\n    assert judge == {\"kind\":\"usefulness\",\"question\":draft.question,\"answer\":draft.answer,\"upstream_status\":\"grounded\"}\n    assert rewrite[\"original_question\"] == draft.question\n    assert rewrite[\"previous_relevant\"] == [{\"id\":\"E1\",\"text\":draft.citations[0].text}]\n    assert result.rewritten_query == CASES[\"U02\"][\"rewrite\"][\"query\"]\n    assert previous == 0\n\n@pytest.mark.parametrize(\"bad\", [\n    \"not JSON\", {\"useful\":\"true\",\"reason\":\"yes\"}, {\"useful\":1,\"reason\":\"yes\"},\n    {\"useful\":True,\"reason\":\" \"}, {\"useful\":True}, {\"useful\":True,\"reason\":\"yes\",\"extra\":0},\n    '{\"useful\":true,\"useful\":false,\"reason\":\"conflict\"}', {\"useful\":True,\"reason\":\"x\"*301}])\ndef test_malformed(bad):\n    row = {**CASES[\"U01\"], \"usefulness\": bad}\n    _, result, _, client = run_case(\"U01\", case=row)\n    assert (result.status,result.reason,result.answer) == (\"refused\",\"invalid_usefulness_verdict\",None)\n    assert result.verdict is None and result.rewrite_attempts == 0\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\"]\n\n\ndef test_invalid_credit_and_tampering():\n    draft, _, _, _ = run_case(\"U01\")\n    adapter = fixture_adapter(CASES[\"U01\"])\n    for credit in (True, -1, 2, \"1\"):\n        with pytest.raises(ValueError, match=\"invalid_rewrite_credit\"):\n            grade_usefulness(adapter, draft, rewrite_credit=credit)\n    bad = replace(draft, answer=\"unvalidated text\")\n",
      "highlight": [
        [
          81,
          87
        ]
      ],
      "goal": "Verify invalid credit and inconsistent approved output",
      "mentor": [
        "Protect the caller’s rewrite budget from accidental Boolean or oversized integer values. Also change only approved answer text on an actual upstream result to test consistency."
      ],
      "check": "Is true accepted as integer credit one?",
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
      "title": "Verify the ineligible result never reaches a model",
      "phase": "Contract tests",
      "path": "tests/test_usefulness.py",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n    assert len(client.requests) == draft.model_calls + calls + rewrites\n    assert result.remaining_rewrite_credit == 1 - previous - rewrites\n    assert result.question == draft.question == CASES[id][\"question\"]\n    assert result.answer == (draft.answer if status == \"useful\" else None)\n    assert bool(result.rewritten_query) == (status == \"rewrite_ready\")\n\n\ndef test_grounded_but_unhelpful():\n    draft, result, previous, client = run_case(\"U02\")\n    assert draft.verdict.grounded is True and draft.citations[0].id == \"E1\"\n    assert draft.draft.claims[0].text == draft.citations[0].text\n    assert result.verdict.useful is False and result.answer is None\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n    judge, rewrite = client.requests[-2:]\n    assert judge == {\"kind\":\"usefulness\",\"question\":draft.question,\"answer\":draft.answer,\"upstream_status\":\"grounded\"}\n    assert rewrite[\"original_question\"] == draft.question\n    assert rewrite[\"previous_relevant\"] == [{\"id\":\"E1\",\"text\":draft.citations[0].text}]\n    assert result.rewritten_query == CASES[\"U02\"][\"rewrite\"][\"query\"]\n    assert previous == 0\n\n@pytest.mark.parametrize(\"bad\", [\n    \"not JSON\", {\"useful\":\"true\",\"reason\":\"yes\"}, {\"useful\":1,\"reason\":\"yes\"},\n    {\"useful\":True,\"reason\":\" \"}, {\"useful\":True}, {\"useful\":True,\"reason\":\"yes\",\"extra\":0},\n    '{\"useful\":true,\"useful\":false,\"reason\":\"conflict\"}', {\"useful\":True,\"reason\":\"x\"*301}])\ndef test_malformed(bad):\n    row = {**CASES[\"U01\"], \"usefulness\": bad}\n    _, result, _, client = run_case(\"U01\", case=row)\n    assert (result.status,result.reason,result.answer) == (\"refused\",\"invalid_usefulness_verdict\",None)\n    assert result.verdict is None and result.rewrite_attempts == 0\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\"]\n\n\ndef test_invalid_credit_and_tampering():\n    draft, _, _, _ = run_case(\"U01\")\n    adapter = fixture_adapter(CASES[\"U01\"])\n    for credit in (True, -1, 2, \"1\"):\n        with pytest.raises(ValueError, match=\"invalid_rewrite_credit\"):\n            grade_usefulness(adapter, draft, rewrite_credit=credit)\n    bad = replace(draft, answer=\"unvalidated text\")\n    result = grade_usefulness(adapter, bad, rewrite_credit=1)\n    assert result.reason == \"upstream_not_approved\" and result.answer is None\n    assert not adapter.client.requests\n    draft, result, _, client = run_case(\"U11\", allow_web=False)\n    assert draft.status == \"insufficient_evidence\" and result.usefulness_calls == 0\n    assert not client.requests\n",
      "highlight": [
        [
          88,
          93
        ]
      ],
      "goal": "Verify the ineligible result never reaches a model",
      "mentor": [
        "Check that modified accepted text is not the earlier rendered structured draft. The deterministic eligibility gate rejects it before any usefulness or rewriting request can occur."
      ],
      "check": "Can denied web evidence reach the usefulness judge?",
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
      "title": "Intercept real SDK requests without inference",
      "phase": "Contract tests",
      "path": "tests/test_usefulness.py",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n    assert len(client.requests) == draft.model_calls + calls + rewrites\n    assert result.remaining_rewrite_credit == 1 - previous - rewrites\n    assert result.question == draft.question == CASES[id][\"question\"]\n    assert result.answer == (draft.answer if status == \"useful\" else None)\n    assert bool(result.rewritten_query) == (status == \"rewrite_ready\")\n\n\ndef test_grounded_but_unhelpful():\n    draft, result, previous, client = run_case(\"U02\")\n    assert draft.verdict.grounded is True and draft.citations[0].id == \"E1\"\n    assert draft.draft.claims[0].text == draft.citations[0].text\n    assert result.verdict.useful is False and result.answer is None\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n    judge, rewrite = client.requests[-2:]\n    assert judge == {\"kind\":\"usefulness\",\"question\":draft.question,\"answer\":draft.answer,\"upstream_status\":\"grounded\"}\n    assert rewrite[\"original_question\"] == draft.question\n    assert rewrite[\"previous_relevant\"] == [{\"id\":\"E1\",\"text\":draft.citations[0].text}]\n    assert result.rewritten_query == CASES[\"U02\"][\"rewrite\"][\"query\"]\n    assert previous == 0\n\n@pytest.mark.parametrize(\"bad\", [\n    \"not JSON\", {\"useful\":\"true\",\"reason\":\"yes\"}, {\"useful\":1,\"reason\":\"yes\"},\n    {\"useful\":True,\"reason\":\" \"}, {\"useful\":True}, {\"useful\":True,\"reason\":\"yes\",\"extra\":0},\n    '{\"useful\":true,\"useful\":false,\"reason\":\"conflict\"}', {\"useful\":True,\"reason\":\"x\"*301}])\ndef test_malformed(bad):\n    row = {**CASES[\"U01\"], \"usefulness\": bad}\n    _, result, _, client = run_case(\"U01\", case=row)\n    assert (result.status,result.reason,result.answer) == (\"refused\",\"invalid_usefulness_verdict\",None)\n    assert result.verdict is None and result.rewrite_attempts == 0\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\"]\n\n\ndef test_invalid_credit_and_tampering():\n    draft, _, _, _ = run_case(\"U01\")\n    adapter = fixture_adapter(CASES[\"U01\"])\n    for credit in (True, -1, 2, \"1\"):\n        with pytest.raises(ValueError, match=\"invalid_rewrite_credit\"):\n            grade_usefulness(adapter, draft, rewrite_credit=credit)\n    bad = replace(draft, answer=\"unvalidated text\")\n    result = grade_usefulness(adapter, bad, rewrite_credit=1)\n    assert result.reason == \"upstream_not_approved\" and result.answer is None\n    assert not adapter.client.requests\n    draft, result, _, client = run_case(\"U11\", allow_web=False)\n    assert draft.status == \"insufficient_evidence\" and result.usefulness_calls == 0\n    assert not client.requests\n\n\ndef test_actual_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    original = upstream.ChatOllama\n    requests = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        data = json.loads(request.content)\n        assert data[\"model\"] == \"llama3.1:8b\" and data[\"options\"][\"temperature\"] == 0\n",
      "highlight": [
        [
          96,
          103
        ]
      ],
      "goal": "Intercept real SDK requests without inference",
      "mentor": [
        "Use the actual earlier Ollama SDK factory with an intercepted HTTP transport. A fixture handler checks the genuine serialized model selection and extracts each operation-specific structured payload."
      ],
      "check": "Does the HTTP mock prove the real model makes accurate judgments?",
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
      "title": "Respond independently to each actual serialized operation",
      "phase": "Contract tests",
      "path": "tests/test_usefulness.py",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n    assert len(client.requests) == draft.model_calls + calls + rewrites\n    assert result.remaining_rewrite_credit == 1 - previous - rewrites\n    assert result.question == draft.question == CASES[id][\"question\"]\n    assert result.answer == (draft.answer if status == \"useful\" else None)\n    assert bool(result.rewritten_query) == (status == \"rewrite_ready\")\n\n\ndef test_grounded_but_unhelpful():\n    draft, result, previous, client = run_case(\"U02\")\n    assert draft.verdict.grounded is True and draft.citations[0].id == \"E1\"\n    assert draft.draft.claims[0].text == draft.citations[0].text\n    assert result.verdict.useful is False and result.answer is None\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n    judge, rewrite = client.requests[-2:]\n    assert judge == {\"kind\":\"usefulness\",\"question\":draft.question,\"answer\":draft.answer,\"upstream_status\":\"grounded\"}\n    assert rewrite[\"original_question\"] == draft.question\n    assert rewrite[\"previous_relevant\"] == [{\"id\":\"E1\",\"text\":draft.citations[0].text}]\n    assert result.rewritten_query == CASES[\"U02\"][\"rewrite\"][\"query\"]\n    assert previous == 0\n\n@pytest.mark.parametrize(\"bad\", [\n    \"not JSON\", {\"useful\":\"true\",\"reason\":\"yes\"}, {\"useful\":1,\"reason\":\"yes\"},\n    {\"useful\":True,\"reason\":\" \"}, {\"useful\":True}, {\"useful\":True,\"reason\":\"yes\",\"extra\":0},\n    '{\"useful\":true,\"useful\":false,\"reason\":\"conflict\"}', {\"useful\":True,\"reason\":\"x\"*301}])\ndef test_malformed(bad):\n    row = {**CASES[\"U01\"], \"usefulness\": bad}\n    _, result, _, client = run_case(\"U01\", case=row)\n    assert (result.status,result.reason,result.answer) == (\"refused\",\"invalid_usefulness_verdict\",None)\n    assert result.verdict is None and result.rewrite_attempts == 0\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\"]\n\n\ndef test_invalid_credit_and_tampering():\n    draft, _, _, _ = run_case(\"U01\")\n    adapter = fixture_adapter(CASES[\"U01\"])\n    for credit in (True, -1, 2, \"1\"):\n        with pytest.raises(ValueError, match=\"invalid_rewrite_credit\"):\n            grade_usefulness(adapter, draft, rewrite_credit=credit)\n    bad = replace(draft, answer=\"unvalidated text\")\n    result = grade_usefulness(adapter, bad, rewrite_credit=1)\n    assert result.reason == \"upstream_not_approved\" and result.answer is None\n    assert not adapter.client.requests\n    draft, result, _, client = run_case(\"U11\", allow_web=False)\n    assert draft.status == \"insufficient_evidence\" and result.usefulness_calls == 0\n    assert not client.requests\n\n\ndef test_actual_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    original = upstream.ChatOllama\n    requests = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        data = json.loads(request.content)\n        assert data[\"model\"] == \"llama3.1:8b\" and data[\"options\"][\"temperature\"] == 0\n        text = data[\"messages\"][-1][\"content\"]\n        if \"\\nREWRITE_JSON\\n\" in text:\n            payload = {\"kind\":\"rewrite\", **json.loads(text.split(\"\\nREWRITE_JSON\\n\",1)[1])}\n        else:\n            payload = json.loads(text.split(\"\\nTASK_JSON\\n\",1)[1])\n        requests.append(payload)\n        key = {\"draft\":\"draft\",\"grounding\":\"verdict\",\"usefulness\":\"usefulness\",\"rewrite\":\"rewrite\"}[payload[\"kind\"]]\n        reply = json.dumps(CASES[\"U02\"][key])\n",
      "highlight": [
        [
          104,
          111
        ]
      ],
      "goal": "Respond independently to each actual serialized operation",
      "mentor": [
        "Handle the real rewrite marker separately from earlier structured task requests. Record each parsed payload and return independent response labels using the real provider response format."
      ],
      "check": "What distinguishes a rewrite request on the wire?",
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
      "title": "Exercise real model adapter and bounded handoff",
      "phase": "Contract tests",
      "path": "tests/test_usefulness.py",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n    assert len(client.requests) == draft.model_calls + calls + rewrites\n    assert result.remaining_rewrite_credit == 1 - previous - rewrites\n    assert result.question == draft.question == CASES[id][\"question\"]\n    assert result.answer == (draft.answer if status == \"useful\" else None)\n    assert bool(result.rewritten_query) == (status == \"rewrite_ready\")\n\n\ndef test_grounded_but_unhelpful():\n    draft, result, previous, client = run_case(\"U02\")\n    assert draft.verdict.grounded is True and draft.citations[0].id == \"E1\"\n    assert draft.draft.claims[0].text == draft.citations[0].text\n    assert result.verdict.useful is False and result.answer is None\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n    judge, rewrite = client.requests[-2:]\n    assert judge == {\"kind\":\"usefulness\",\"question\":draft.question,\"answer\":draft.answer,\"upstream_status\":\"grounded\"}\n    assert rewrite[\"original_question\"] == draft.question\n    assert rewrite[\"previous_relevant\"] == [{\"id\":\"E1\",\"text\":draft.citations[0].text}]\n    assert result.rewritten_query == CASES[\"U02\"][\"rewrite\"][\"query\"]\n    assert previous == 0\n\n@pytest.mark.parametrize(\"bad\", [\n    \"not JSON\", {\"useful\":\"true\",\"reason\":\"yes\"}, {\"useful\":1,\"reason\":\"yes\"},\n    {\"useful\":True,\"reason\":\" \"}, {\"useful\":True}, {\"useful\":True,\"reason\":\"yes\",\"extra\":0},\n    '{\"useful\":true,\"useful\":false,\"reason\":\"conflict\"}', {\"useful\":True,\"reason\":\"x\"*301}])\ndef test_malformed(bad):\n    row = {**CASES[\"U01\"], \"usefulness\": bad}\n    _, result, _, client = run_case(\"U01\", case=row)\n    assert (result.status,result.reason,result.answer) == (\"refused\",\"invalid_usefulness_verdict\",None)\n    assert result.verdict is None and result.rewrite_attempts == 0\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\"]\n\n\ndef test_invalid_credit_and_tampering():\n    draft, _, _, _ = run_case(\"U01\")\n    adapter = fixture_adapter(CASES[\"U01\"])\n    for credit in (True, -1, 2, \"1\"):\n        with pytest.raises(ValueError, match=\"invalid_rewrite_credit\"):\n            grade_usefulness(adapter, draft, rewrite_credit=credit)\n    bad = replace(draft, answer=\"unvalidated text\")\n    result = grade_usefulness(adapter, bad, rewrite_credit=1)\n    assert result.reason == \"upstream_not_approved\" and result.answer is None\n    assert not adapter.client.requests\n    draft, result, _, client = run_case(\"U11\", allow_web=False)\n    assert draft.status == \"insufficient_evidence\" and result.usefulness_calls == 0\n    assert not client.requests\n\n\ndef test_actual_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    original = upstream.ChatOllama\n    requests = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        data = json.loads(request.content)\n        assert data[\"model\"] == \"llama3.1:8b\" and data[\"options\"][\"temperature\"] == 0\n        text = data[\"messages\"][-1][\"content\"]\n        if \"\\nREWRITE_JSON\\n\" in text:\n            payload = {\"kind\":\"rewrite\", **json.loads(text.split(\"\\nREWRITE_JSON\\n\",1)[1])}\n        else:\n            payload = json.loads(text.split(\"\\nTASK_JSON\\n\",1)[1])\n        requests.append(payload)\n        key = {\"draft\":\"draft\",\"grounding\":\"verdict\",\"usefulness\":\"usefulness\",\"rewrite\":\"rewrite\"}[payload[\"kind\"]]\n        reply = json.dumps(CASES[\"U02\"][key])\n        return httpx.Response(200, json={\"model\":\"llama3.1:8b\",\"message\":{\"role\":\"assistant\",\"content\":reply},\"done\":True})\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(upstream, \"ChatOllama\", factory)\n    draft, result, _, _ = run_case(\"U02\", adapter=upstream.get_llm())\n    assert result.status == \"rewrite_ready\" and result.answer is None\n    assert [p[\"kind\"] for p in requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n",
      "highlight": [
        [
          112,
          119
        ]
      ],
      "goal": "Exercise real model adapter and bounded handoff",
      "mentor": [
        "Inject the mock transport into the genuine SDK constructor, not the application grader. Run the full workflow and verify four actual requests and the negative usefulness handoff."
      ],
      "check": "How many actual serialized model requests are expected on this path?",
      "links": [
        81
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:82"
    },
    {
      "id": 83,
      "title": "Verify original question across the actual wire sequence",
      "phase": "Contract tests",
      "path": "tests/test_usefulness.py",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n    assert len(client.requests) == draft.model_calls + calls + rewrites\n    assert result.remaining_rewrite_credit == 1 - previous - rewrites\n    assert result.question == draft.question == CASES[id][\"question\"]\n    assert result.answer == (draft.answer if status == \"useful\" else None)\n    assert bool(result.rewritten_query) == (status == \"rewrite_ready\")\n\n\ndef test_grounded_but_unhelpful():\n    draft, result, previous, client = run_case(\"U02\")\n    assert draft.verdict.grounded is True and draft.citations[0].id == \"E1\"\n    assert draft.draft.claims[0].text == draft.citations[0].text\n    assert result.verdict.useful is False and result.answer is None\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n    judge, rewrite = client.requests[-2:]\n    assert judge == {\"kind\":\"usefulness\",\"question\":draft.question,\"answer\":draft.answer,\"upstream_status\":\"grounded\"}\n    assert rewrite[\"original_question\"] == draft.question\n    assert rewrite[\"previous_relevant\"] == [{\"id\":\"E1\",\"text\":draft.citations[0].text}]\n    assert result.rewritten_query == CASES[\"U02\"][\"rewrite\"][\"query\"]\n    assert previous == 0\n\n@pytest.mark.parametrize(\"bad\", [\n    \"not JSON\", {\"useful\":\"true\",\"reason\":\"yes\"}, {\"useful\":1,\"reason\":\"yes\"},\n    {\"useful\":True,\"reason\":\" \"}, {\"useful\":True}, {\"useful\":True,\"reason\":\"yes\",\"extra\":0},\n    '{\"useful\":true,\"useful\":false,\"reason\":\"conflict\"}', {\"useful\":True,\"reason\":\"x\"*301}])\ndef test_malformed(bad):\n    row = {**CASES[\"U01\"], \"usefulness\": bad}\n    _, result, _, client = run_case(\"U01\", case=row)\n    assert (result.status,result.reason,result.answer) == (\"refused\",\"invalid_usefulness_verdict\",None)\n    assert result.verdict is None and result.rewrite_attempts == 0\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\"]\n\n\ndef test_invalid_credit_and_tampering():\n    draft, _, _, _ = run_case(\"U01\")\n    adapter = fixture_adapter(CASES[\"U01\"])\n    for credit in (True, -1, 2, \"1\"):\n        with pytest.raises(ValueError, match=\"invalid_rewrite_credit\"):\n            grade_usefulness(adapter, draft, rewrite_credit=credit)\n    bad = replace(draft, answer=\"unvalidated text\")\n    result = grade_usefulness(adapter, bad, rewrite_credit=1)\n    assert result.reason == \"upstream_not_approved\" and result.answer is None\n    assert not adapter.client.requests\n    draft, result, _, client = run_case(\"U11\", allow_web=False)\n    assert draft.status == \"insufficient_evidence\" and result.usefulness_calls == 0\n    assert not client.requests\n\n\ndef test_actual_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    original = upstream.ChatOllama\n    requests = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        data = json.loads(request.content)\n        assert data[\"model\"] == \"llama3.1:8b\" and data[\"options\"][\"temperature\"] == 0\n        text = data[\"messages\"][-1][\"content\"]\n        if \"\\nREWRITE_JSON\\n\" in text:\n            payload = {\"kind\":\"rewrite\", **json.loads(text.split(\"\\nREWRITE_JSON\\n\",1)[1])}\n        else:\n            payload = json.loads(text.split(\"\\nTASK_JSON\\n\",1)[1])\n        requests.append(payload)\n        key = {\"draft\":\"draft\",\"grounding\":\"verdict\",\"usefulness\":\"usefulness\",\"rewrite\":\"rewrite\"}[payload[\"kind\"]]\n        reply = json.dumps(CASES[\"U02\"][key])\n        return httpx.Response(200, json={\"model\":\"llama3.1:8b\",\"message\":{\"role\":\"assistant\",\"content\":reply},\"done\":True})\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(upstream, \"ChatOllama\", factory)\n    draft, result, _, _ = run_case(\"U02\", adapter=upstream.get_llm())\n    assert result.status == \"rewrite_ready\" and result.answer is None\n    assert [p[\"kind\"] for p in requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n    assert all(p[\"question\"] == draft.question for p in requests[:-1])\n    assert requests[-1][\"original_question\"] == draft.question\n    assert result.rewritten_query == CASES[\"U02\"][\"rewrite\"][\"query\"]\n",
      "highlight": [
        [
          120,
          122
        ]
      ],
      "goal": "Verify original question across the actual wire sequence",
      "mentor": [
        "Check that every model request maintains the same original question, including the existing rewrite function’s separate property. The rewrite candidate must be the exact validated proposal."
      ],
      "check": "Is the model allowed to replace the original task in state?",
      "links": [
        82
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:83"
    },
    {
      "id": 84,
      "title": "Inspect authored files",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect authored files",
      "mentor": [
        "The implementation and independent fixtures are now authored. Inspect the exact file paths before installation; generated caches and the replay assets are not part of this source listing."
      ],
      "check": "Why exclude generated cache files?",
      "links": [
        83
      ],
      "command": "find src tests fixtures -type f \\( -name \"*.py\" -o -name \"*.jsonl\" \\) | sort",
      "output": "fixtures/cases.jsonl\nfixtures/corrections.jsonl\nfixtures/routes.jsonl\nsrc/answer_usefulness/__init__.py\nsrc/answer_usefulness/cli.py\nsrc/answer_usefulness/fixture.py\nsrc/answer_usefulness/grader.py\nsrc/answer_usefulness/runner.py\nsrc/answer_usefulness/schema.py\ntests/test_usefulness.py",
      "focus": null,
      "eventId": "step:84"
    },
    {
      "id": 85,
      "title": "Inspect the complete metadata",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the complete metadata",
      "mentor": [
        "Review the completed metadata before installing. Confirm the local dependency mappings point to actual previous packages, and verify the command and pinned development dependency are registered."
      ],
      "check": "Which command invokes the package?",
      "links": [
        84
      ],
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"answer-usefulness\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"grounded-draft==0.1.0\", \"corrective-retrieval==0.1.0\",\n    \"permission-gated-web-fallback==0.1.0\", \"adaptive-router==0.1.0\",\n    \"local-retrieval==0.1.0\", \"switchable-llm==0.1.0\",\n    \"document-grader==0.1.0\", \"pydantic==2.12.5\",\n    \"httpx[socks]==0.28.1\",\n]\n\n[tool.uv.sources]\ngrounded-draft = {path = \"../../ai-d03-m07-grounded-draft-hallucination-grader/project\"}\ncorrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}\npermission-gated-web-fallback = {path = \"../../ai-d03-m06-permission-gated-web-fallback/project\"}\nadaptive-router = {path = \"../../ai-d03-m03-adaptive-query-router/project\"}\nlocal-retrieval = {path = \"../../ai-d03-m02-local-embedding-retrieval/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\ndocument-grader = {path = \"../../ai-d03-m04-batch-document-relevance-grader/project\"}\n\n[project.scripts]\nanswer-usefulness = \"answer_usefulness.cli:main\"\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]",
      "focus": null,
      "eventId": "step:85"
    },
    {
      "id": 86,
      "title": "Lock the dependency graph",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Lock the dependency graph",
      "mentor": [
        "Generate the complete resolved dependency graph under Python 3.12. This dependency lock preserves all the actual sibling package paths and exact versions needed for repeatable installation."
      ],
      "check": "Who generates the lock file?",
      "links": [
        85
      ],
      "command": "uv lock --python 3.12",
      "output": "Observed: 60 packages resolved; uv.lock created.",
      "focus": null,
      "eventId": "step:86"
    },
    {
      "id": 87,
      "title": "Install the locked environment",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the locked environment",
      "mentor": [
        "Install the locked package graph including the grounding and corrective retrieval modules. The deterministic tests require no trained model or live search, only these local dependencies."
      ],
      "check": "Why install with --locked?",
      "links": [
        86
      ],
      "command": "uv sync --locked --python 3.12",
      "output": "Observed: locked environment installed.",
      "focus": null,
      "eventId": "step:87"
    },
    {
      "id": 88,
      "title": "Inspect the installed project directory",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the installed project directory",
      "mentor": [
        "Check that the isolated environment, source and fixture folders and dependency lock are present. The actual installed command can now execute all stages with independent fixture labels."
      ],
      "check": "Where is the installed console script on Unix?",
      "links": [
        87
      ],
      "command": "ls -a",
      "output": "Expected includes .venv, fixtures, pyproject.toml, src, tests and uv.lock.",
      "focus": null,
      "eventId": "step:88"
    },
    {
      "id": 89,
      "title": "Accept a genuinely useful grounded answer",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Accept a genuinely useful grounded answer",
      "mentor": [
        "The index question receives two supported claims answering both requested parts. The separate usefulness judge approves the unchanged accepted answer and no new rewrite credit is consumed."
      ],
      "check": "Why is the approved answer promoted unchanged?",
      "links": [
        88
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U01 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"question\": \"How does an index map keys and narrow the query?\",\n  \"upstream_status\": \"grounded\",\n  \"status\": \"useful\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\",\n  \"verdict\": {\n    \"useful\": true,\n    \"reason\": \"Answers both requested parts.\"\n  },\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 1,\n  \"upstream_candidate\": \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\",\n  \"upstream_supported\": true,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 0\n}",
      "focus": null,
      "eventId": "step:89"
    },
    {
      "id": 90,
      "title": "Route a supported but off-topic answer to rewriting",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Route a supported but off-topic answer to rewriting",
      "mentor": [
        "The earlier overinclusive relevance fixture supplies a real cache passage. Its exact claim passes grounding, but the usefulness verdict rejects it and requests one real query rewrite."
      ],
      "check": "What is wrong with this grounded cache answer?",
      "links": [
        89
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U02 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"question\": \"How does an index map keys and narrow the query?\",\n  \"upstream_status\": \"grounded\",\n  \"status\": \"rewrite_ready\",\n  \"reason\": \"unhelpful_rewrite_ready\",\n  \"answer\": null,\n  \"verdict\": {\n    \"useful\": false,\n    \"reason\": \"Describes caching rather than the requested index lookup.\"\n  },\n  \"rewritten_query\": \"index key mapping fast lookup narrow query relevant records\",\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 1,\n  \"remaining_rewrite_credit\": 0,\n  \"upstream_candidate\": \"Cache stores repeated query results in memory. [E1]\",\n  \"upstream_supported\": true,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 0\n}",
      "focus": null,
      "eventId": "step:90"
    },
    {
      "id": 91,
      "title": "Reject an invalid usefulness Boolean",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Reject an invalid usefulness Boolean",
      "mentor": [
        "A string false is not the required JSON Boolean. The strict parsing helper rejects it, so the candidate does not become final and no rewrite request is authorized."
      ],
      "check": "What does an invalid judgment return?",
      "links": [
        90
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U03 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"question\": \"How does an index map keys and narrow the query?\",\n  \"upstream_status\": \"grounded\",\n  \"status\": \"refused\",\n  \"reason\": \"invalid_usefulness_verdict\",\n  \"answer\": null,\n  \"verdict\": null,\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 1,\n  \"upstream_candidate\": \"Cache stores repeated query results in memory. [E1]\",\n  \"upstream_supported\": true,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 0\n}",
      "focus": null,
      "eventId": "step:91"
    },
    {
      "id": 92,
      "title": "Skip unsupported factual claims",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Skip unsupported factual claims",
      "mentor": [
        "The prior grounding judge rejects an encryption claim. Even though the usefulness fixture contains a positive judgment, this stage never requests it because upstream approval was absent."
      ],
      "check": "Can usefulness override an unsupported-claim result?",
      "links": [
        91
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U04 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"question\": \"How does an index map keys and narrow the query?\",\n  \"upstream_status\": \"invalid\",\n  \"status\": \"refused\",\n  \"reason\": \"upstream_not_approved\",\n  \"answer\": null,\n  \"verdict\": null,\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 0,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 1,\n  \"upstream_candidate\": null,\n  \"upstream_supported\": false,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 0\n}",
      "focus": null,
      "eventId": "step:92"
    },
    {
      "id": 93,
      "title": "Refuse when earlier correction already used the rewrite credit",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Refuse when earlier correction already used the rewrite credit",
      "mentor": [
        "The actual noisy question triggers earlier corrective retrieval, consuming its only rewrite credit. The resulting incomplete but grounded answer fails usefulness, and another rewrite is prohibited."
      ],
      "check": "Which counter records the earlier rewrite?",
      "links": [
        92
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U05 'How does the query lookup work, not the cache, vector, model or backup?'",
      "output": "{\n  \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\",\n  \"upstream_status\": \"grounded\",\n  \"status\": \"refused\",\n  \"reason\": \"rewrite_credit_exhausted\",\n  \"answer\": null,\n  \"verdict\": {\n    \"useful\": false,\n    \"reason\": \"Omits how lookup narrows the query.\"\n  },\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 0,\n  \"upstream_candidate\": \"Index maps keys to fast lookup. [E2]\",\n  \"upstream_supported\": true,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 1\n}",
      "focus": null,
      "eventId": "step:93"
    },
    {
      "id": 94,
      "title": "Accept an independently validated direct task",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Accept an independently validated direct task",
      "mentor": [
        "The earlier deterministic uppercase validation approves the literal transformation. The usefulness judge separately confirms that it fulfills the original request without factual source checks or query rewriting."
      ],
      "check": "What is the final accepted direct text?",
      "links": [
        93
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U06 'Uppercase this text: \"local retrieval\"'",
      "output": "{\n  \"question\": \"Uppercase this text: \\\"local retrieval\\\"\",\n  \"upstream_status\": \"direct_valid\",\n  \"status\": \"useful\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"LOCAL RETRIEVAL\",\n  \"verdict\": {\n    \"useful\": true,\n    \"reason\": \"Performs the requested uppercase transformation.\"\n  },\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 1,\n  \"upstream_candidate\": \"LOCAL RETRIEVAL\",\n  \"upstream_supported\": false,\n  \"upstream_model_calls\": 1,\n  \"previous_rewrite_attempts\": 0\n}",
      "focus": null,
      "eventId": "step:94"
    },
    {
      "id": 95,
      "title": "Refuse a direct task on negative usefulness",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Refuse a direct task on negative usefulness",
      "mentor": [
        "Use a scripted negative judge verdict on the valid direct transformation to exercise the safe control path. The application refuses without using retrieval rewrite credit."
      ],
      "check": "What would be wrong with routing uppercase failure to search?",
      "links": [
        94
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U07 'Uppercase this text: \"local retrieval\"'",
      "output": "{\n  \"question\": \"Uppercase this text: \\\"local retrieval\\\"\",\n  \"upstream_status\": \"direct_valid\",\n  \"status\": \"refused\",\n  \"reason\": \"direct_unhelpful\",\n  \"answer\": null,\n  \"verdict\": {\n    \"useful\": false,\n    \"reason\": \"Scripted negative direct judgment.\"\n  },\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 1,\n  \"upstream_candidate\": \"LOCAL RETRIEVAL\",\n  \"upstream_supported\": false,\n  \"upstream_model_calls\": 1,\n  \"previous_rewrite_attempts\": 0\n}",
      "focus": null,
      "eventId": "step:95"
    },
    {
      "id": 96,
      "title": "Skip insufficient evidence",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Skip insufficient evidence",
      "mentor": [
        "The weak backup query uses bounded correction, then the previous denied web gate refuses evidence. No draft or usefulness request can invent a final factual answer."
      ],
      "check": "How many usefulness model calls occur here?",
      "links": [
        95
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U08 'Which backup protects data from power outages?'",
      "output": "{\n  \"question\": \"Which backup protects data from power outages?\",\n  \"upstream_status\": \"insufficient_evidence\",\n  \"status\": \"refused\",\n  \"reason\": \"upstream_not_approved\",\n  \"answer\": null,\n  \"verdict\": null,\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 0,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 0,\n  \"upstream_candidate\": null,\n  \"upstream_supported\": false,\n  \"upstream_model_calls\": 0,\n  \"previous_rewrite_attempts\": 1\n}",
      "focus": null,
      "eventId": "step:96"
    },
    {
      "id": 97,
      "title": "Consume credit on an unchanged rewrite",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Consume credit on an unchanged rewrite",
      "mentor": [
        "A negative usefulness judgment reaches the actual rewriter, but its scripted proposal repeats the original question. The previous validator rejects unchanged text and the credit remains spent."
      ],
      "check": "Can an unchanged proposal be passed to another search?",
      "links": [
        96
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U09 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"question\": \"How does an index map keys and narrow the query?\",\n  \"upstream_status\": \"grounded\",\n  \"status\": \"refused\",\n  \"reason\": \"rewrite_unchanged\",\n  \"answer\": null,\n  \"verdict\": {\n    \"useful\": false,\n    \"reason\": \"Describes caching rather than the requested index lookup.\"\n  },\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 1,\n  \"remaining_rewrite_credit\": 0,\n  \"upstream_candidate\": \"Cache stores repeated query results in memory. [E1]\",\n  \"upstream_supported\": true,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 0\n}",
      "focus": null,
      "eventId": "step:97"
    },
    {
      "id": 98,
      "title": "Consume credit on malformed rewrite output",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Consume credit on malformed rewrite output",
      "mentor": [
        "The independent usefulness judgment is a valid no, but rewriting returns malformed JSON. The actual prior function rejects the proposal and no approved result or handoff remains."
      ],
      "check": "Does malformed rewrite output restore the credit?",
      "links": [
        97
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U10 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"question\": \"How does an index map keys and narrow the query?\",\n  \"upstream_status\": \"grounded\",\n  \"status\": \"refused\",\n  \"reason\": \"rewrite_invalid_output\",\n  \"answer\": null,\n  \"verdict\": {\n    \"useful\": false,\n    \"reason\": \"Describes caching rather than the requested index lookup.\"\n  },\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 1,\n  \"remaining_rewrite_credit\": 0,\n  \"upstream_candidate\": \"Cache stores repeated query results in memory. [E1]\",\n  \"upstream_supported\": true,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 0\n}",
      "focus": null,
      "eventId": "step:98"
    },
    {
      "id": 99,
      "title": "Accept a useful permitted web answer",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Accept a useful permitted web answer",
      "mentor": [
        "Explicit web permission allows the genuine earlier fake provider to return tagged evidence. Its supported vector index explanation then passes the distinct usefulness judgment without rewriting."
      ],
      "check": "Are these real verified public web sources?",
      "links": [
        98
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U11 'vector index'",
      "output": "{\n  \"question\": \"vector index\",\n  \"upstream_status\": \"grounded\",\n  \"status\": \"useful\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"An index organizes vectors for similarity search. [W1]\",\n  \"verdict\": {\n    \"useful\": true,\n    \"reason\": \"Explains the vector index concept.\"\n  },\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 1,\n  \"upstream_candidate\": \"An index organizes vectors for similarity search. [W1]\",\n  \"upstream_supported\": true,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 0\n}",
      "focus": null,
      "eventId": "step:99"
    },
    {
      "id": 100,
      "title": "Run the independent usefulness and rewrite contract tests",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the independent usefulness and rewrite contract tests",
      "mentor": [
        "Execute the complete tests of prior actual grounding, distinct usefulness judgments, shared rewrite credit, malformed output and genuine model SDK requests intercepted through mock HTTP transport."
      ],
      "check": "What is the difference between wire verification and model evaluation?",
      "links": [
        99
      ],
      "command": "uv run --locked pytest -q",
      "output": "22 passed (actual verified result; timing varies).",
      "focus": null,
      "eventId": "step:100"
    },
    {
      "id": 101,
      "title": "Optional: run actual configured local inference",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Optional: run actual configured local inference",
      "mentor": [
        "After configuring the earlier local models, optionally use genuine inference with deterministic embeddings. Evaluate actual usefulness and rewrite quality separately using independent labeled examples and human review."
      ],
      "check": "Does the fixture suite prove live usefulness accuracy?",
      "links": [
        100
      ],
      "command": "uv run --locked answer-usefulness --live --fixture-embeddings --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json 'How does an index map keys and narrow the query?'",
      "output": "Expected: actual model-dependent result or controlled refusal with configured Ollama. Not executed.",
      "focus": null,
      "eventId": "step:101"
    }
  ],
  "result": {
    "id": 102,
    "title": "Your finished answer usefulness grader",
    "description": "Observed installed CLI outcomes from the actual prior router, retrieval, evidence resolver, grounded draft and independent usefulness model-response fixtures.",
    "examples": [
      {
        "title": "Accept a genuinely useful grounded answer",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U01 'How does an index map keys and narrow the query?'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"question\": \"How does an index map keys and narrow the query?\",\n  \"upstream_status\": \"grounded\",\n  \"status\": \"useful\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\",\n  \"verdict\": {\n    \"useful\": true,\n    \"reason\": \"Answers both requested parts.\"\n  },\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 1,\n  \"upstream_candidate\": \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\",\n  \"upstream_supported\": true,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 0\n}",
        "bodyLabel": "stdout",
        "step": 89
      },
      {
        "title": "Route a supported but off-topic answer to rewriting",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U02 'How does an index map keys and narrow the query?'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"question\": \"How does an index map keys and narrow the query?\",\n  \"upstream_status\": \"grounded\",\n  \"status\": \"rewrite_ready\",\n  \"reason\": \"unhelpful_rewrite_ready\",\n  \"answer\": null,\n  \"verdict\": {\n    \"useful\": false,\n    \"reason\": \"Describes caching rather than the requested index lookup.\"\n  },\n  \"rewritten_query\": \"index key mapping fast lookup narrow query relevant records\",\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 1,\n  \"remaining_rewrite_credit\": 0,\n  \"upstream_candidate\": \"Cache stores repeated query results in memory. [E1]\",\n  \"upstream_supported\": true,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 0\n}",
        "bodyLabel": "stdout",
        "step": 90
      },
      {
        "title": "Reject an invalid usefulness Boolean",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U03 'How does an index map keys and narrow the query?'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"question\": \"How does an index map keys and narrow the query?\",\n  \"upstream_status\": \"grounded\",\n  \"status\": \"refused\",\n  \"reason\": \"invalid_usefulness_verdict\",\n  \"answer\": null,\n  \"verdict\": null,\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 1,\n  \"upstream_candidate\": \"Cache stores repeated query results in memory. [E1]\",\n  \"upstream_supported\": true,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 0\n}",
        "bodyLabel": "stdout",
        "step": 91
      },
      {
        "title": "Skip unsupported factual claims",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U04 'How does an index map keys and narrow the query?'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"question\": \"How does an index map keys and narrow the query?\",\n  \"upstream_status\": \"invalid\",\n  \"status\": \"refused\",\n  \"reason\": \"upstream_not_approved\",\n  \"answer\": null,\n  \"verdict\": null,\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 0,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 1,\n  \"upstream_candidate\": null,\n  \"upstream_supported\": false,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 0\n}",
        "bodyLabel": "stdout",
        "step": 92
      },
      {
        "title": "Refuse when earlier correction already used the rewrite credit",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U05 'How does the query lookup work, not the cache, vector, model or backup?'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\",\n  \"upstream_status\": \"grounded\",\n  \"status\": \"refused\",\n  \"reason\": \"rewrite_credit_exhausted\",\n  \"answer\": null,\n  \"verdict\": {\n    \"useful\": false,\n    \"reason\": \"Omits how lookup narrows the query.\"\n  },\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 0,\n  \"upstream_candidate\": \"Index maps keys to fast lookup. [E2]\",\n  \"upstream_supported\": true,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 1\n}",
        "bodyLabel": "stdout",
        "step": 93
      },
      {
        "title": "Accept an independently validated direct task",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U06 'Uppercase this text: \"local retrieval\"'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"question\": \"Uppercase this text: \\\"local retrieval\\\"\",\n  \"upstream_status\": \"direct_valid\",\n  \"status\": \"useful\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"LOCAL RETRIEVAL\",\n  \"verdict\": {\n    \"useful\": true,\n    \"reason\": \"Performs the requested uppercase transformation.\"\n  },\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 1,\n  \"upstream_candidate\": \"LOCAL RETRIEVAL\",\n  \"upstream_supported\": false,\n  \"upstream_model_calls\": 1,\n  \"previous_rewrite_attempts\": 0\n}",
        "bodyLabel": "stdout",
        "step": 94
      },
      {
        "title": "Refuse a direct task on negative usefulness",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U07 'Uppercase this text: \"local retrieval\"'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"question\": \"Uppercase this text: \\\"local retrieval\\\"\",\n  \"upstream_status\": \"direct_valid\",\n  \"status\": \"refused\",\n  \"reason\": \"direct_unhelpful\",\n  \"answer\": null,\n  \"verdict\": {\n    \"useful\": false,\n    \"reason\": \"Scripted negative direct judgment.\"\n  },\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 1,\n  \"upstream_candidate\": \"LOCAL RETRIEVAL\",\n  \"upstream_supported\": false,\n  \"upstream_model_calls\": 1,\n  \"previous_rewrite_attempts\": 0\n}",
        "bodyLabel": "stdout",
        "step": 95
      },
      {
        "title": "Skip insufficient evidence",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U08 'Which backup protects data from power outages?'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"question\": \"Which backup protects data from power outages?\",\n  \"upstream_status\": \"insufficient_evidence\",\n  \"status\": \"refused\",\n  \"reason\": \"upstream_not_approved\",\n  \"answer\": null,\n  \"verdict\": null,\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 0,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 0,\n  \"upstream_candidate\": null,\n  \"upstream_supported\": false,\n  \"upstream_model_calls\": 0,\n  \"previous_rewrite_attempts\": 1\n}",
        "bodyLabel": "stdout",
        "step": 96
      },
      {
        "title": "Consume credit on an unchanged rewrite",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U09 'How does an index map keys and narrow the query?'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"question\": \"How does an index map keys and narrow the query?\",\n  \"upstream_status\": \"grounded\",\n  \"status\": \"refused\",\n  \"reason\": \"rewrite_unchanged\",\n  \"answer\": null,\n  \"verdict\": {\n    \"useful\": false,\n    \"reason\": \"Describes caching rather than the requested index lookup.\"\n  },\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 1,\n  \"remaining_rewrite_credit\": 0,\n  \"upstream_candidate\": \"Cache stores repeated query results in memory. [E1]\",\n  \"upstream_supported\": true,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 0\n}",
        "bodyLabel": "stdout",
        "step": 97
      },
      {
        "title": "Consume credit on malformed rewrite output",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U10 'How does an index map keys and narrow the query?'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"question\": \"How does an index map keys and narrow the query?\",\n  \"upstream_status\": \"grounded\",\n  \"status\": \"refused\",\n  \"reason\": \"rewrite_invalid_output\",\n  \"answer\": null,\n  \"verdict\": {\n    \"useful\": false,\n    \"reason\": \"Describes caching rather than the requested index lookup.\"\n  },\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 1,\n  \"remaining_rewrite_credit\": 0,\n  \"upstream_candidate\": \"Cache stores repeated query results in memory. [E1]\",\n  \"upstream_supported\": true,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 0\n}",
        "bodyLabel": "stdout",
        "step": 98
      },
      {
        "title": "Accept a useful permitted web answer",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U11 'vector index'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"question\": \"vector index\",\n  \"upstream_status\": \"grounded\",\n  \"status\": \"useful\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"An index organizes vectors for similarity search. [W1]\",\n  \"verdict\": {\n    \"useful\": true,\n    \"reason\": \"Explains the vector index concept.\"\n  },\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 1,\n  \"upstream_candidate\": \"An index organizes vectors for similarity search. [W1]\",\n  \"upstream_supported\": true,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 0\n}",
        "bodyLabel": "stdout",
        "step": 99
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 22,
      "failures": 0,
      "errors": 0,
      "result": "22 passed",
      "step": 100
    },
    "note": "A real E1 cache passage supports the off-topic candidate, but the separate negative judgment results in one actual validated rewrite proposal rather than acceptance. Earlier correction and this stage share one rewrite credit. Direct negative and malformed judgments refuse; no second retrieval is run here. Scripted model outputs and mock HTTP verify mechanics only, not live model quality."
  },
  "review": {
    "id": 103,
    "title": "Learning and confidence checklist",
    "description": "Check the concrete skills you can reproduce independently; this is a learner self-assessment, not measured model quality.",
    "items": [
      {
        "id": "verdict",
        "label": "I can define a strict yes/no usefulness verdict with a short reason.",
        "step": 19
      },
      {
        "id": "outcome",
        "label": "I can preserve original question, final answer and rewrite handoff separately.",
        "step": 21
      },
      {
        "id": "prompt",
        "label": "I can judge the original request rather than a rewritten retrieval query.",
        "step": 26
      },
      {
        "id": "factual",
        "label": "I can require prior factual approval before usefulness grading.",
        "step": 28
      },
      {
        "id": "citations",
        "label": "I can verify that accepted text matches the upstream rendered citations.",
        "step": 29
      },
      {
        "id": "direct",
        "label": "I can keep source-free validation separate.",
        "step": 30
      },
      {
        "id": "hints",
        "label": "I can adapt real local citation metadata to rewriter hints.",
        "step": 31
      },
      {
        "id": "credit",
        "label": "I can validate the trusted remaining rewrite credit.",
        "step": 32
      },
      {
        "id": "gate",
        "label": "I can skip unapproved drafts without model requests.",
        "step": 33
      },
      {
        "id": "judge",
        "label": "I can reject malformed or blank judgments.",
        "step": 34
      },
      {
        "id": "decision",
        "label": "I can accept useful answers and refuse unhelpful direct tasks.",
        "step": 35
      },
      {
        "id": "rewrite",
        "label": "I can invoke actual rewriting only with available credit.",
        "step": 36
      },
      {
        "id": "capture",
        "label": "I can carry earlier correction usage into this stage.",
        "step": 40
      },
      {
        "id": "context",
        "label": "I can inspect the exact original question and local hint payload.",
        "step": 75
      },
      {
        "id": "tests",
        "label": "I can rerun the locked tests and distinguish fixture from live quality.",
        "step": 100
      }
    ]
  }
};
