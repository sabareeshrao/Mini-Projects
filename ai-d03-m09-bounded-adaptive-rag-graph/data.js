globalThis.MINI_PROJECT = {
  "title": "Bounded Adaptive RAG Graph and Path Tracing",
  "projectId": "ai-d03-m09-bounded-adaptive-rag-graph",
  "stack": "Python 3.12 · LangGraph 0.6.11 · LangChain · pytest",
  "files": [
    "pyproject.toml",
    "src/adaptive_rag_graph/__init__.py",
    "src/adaptive_rag_graph/state.py",
    "src/adaptive_rag_graph/budget.py",
    "src/adaptive_rag_graph/nodes.py",
    "src/adaptive_rag_graph/graph.py",
    "src/adaptive_rag_graph/fixture.py",
    "fixtures/cases.jsonl",
    "src/adaptive_rag_graph/cli.py",
    "tests/test_graph.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — bounded self-correcting RAG",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Orchestrate the actual previous components with explicit graph transitions and bounded corrective actions.",
    "mentor": [
      "Build a real typed LangGraph application joining the existing router, six-chunk local retrieval, batch relevance grader, query rewriter, web permission gate, grounded draft and independent usefulness validator. A weak or rejected result can take a bounded corrective path; the graph allows at most one search rewrite and two draft regenerations, together at most two corrective actions. Otherwise it refuses with a content-free executed node trace.",
      "Python 3.12, uv 0.13.15, LangGraph 0.6.11 (compatible with existing LangChain core 0.3.86; 1.0.5 requires incompatible core), actual D03-M01–M08 packages. D03-M07 upstream D01-M14/D02-M11 integration is still pending. Actual graph/SDK wire and fixture retrieval verified, no genuine trained models or live search; one dependency pending-deprecation warning. Browser is a guided static replay. The trace excludes question, original or rewritten query, snippets, prompts, verdict reasons and URLs; the accepted answer can contain user text, so use trace-only for diagnostics."
    ],
    "check": "Why do corrective RAG workflows need independent and global retry limits?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Bounded Adaptive RAG Graph and Path Tracing",
      "description": "Build a real typed LangGraph application joining the existing router, six-chunk local retrieval, batch relevance grader, query rewriter, web permission gate, grounded draft and independent usefulness validator. A weak or rejected result can take a bounded corrective path; the graph allows at most one search rewrite and two draft regenerations, together at most two corrective actions. Otherwise it refuses with a content-free executed node trace.",
      "flow": [
        {
          "label": "Adaptive router",
          "detail": "Local six-chunk retrieval, permission-gated web or direct"
        },
        {
          "label": "Relevance and rewrite",
          "detail": "Two relevant chunks required; at most one search rewrite"
        },
        {
          "label": "Draft + grounding and direct validation",
          "detail": "Rejected factual draft can regenerate within both caps"
        },
        {
          "label": "Usefulness judge",
          "detail": "Accept or use remaining shared rewrite credit; direct failure refuses"
        },
        {
          "label": "Finish or guard refusal",
          "detail": "Actual ordered trace; at most two corrections, recursion and chat-call caps"
        }
      ],
      "examples": [
        {
          "request": "Weak local → rewrite → good",
          "status": "accepted",
          "body": "One search rewrite; two retrieval rounds; zero regeneration."
        },
        {
          "request": "Unsupported drafts three times",
          "status": "refused",
          "body": "Two regeneration actions; correction budget exhausted."
        },
        {
          "request": "Web without permission",
          "status": "refused",
          "body": "Zero provider opens; one gate entry."
        }
      ],
      "prerequisites": "Python 3.12, uv 0.13.15, LangGraph 0.6.11 (compatible with existing LangChain core 0.3.86; 1.0.5 requires incompatible core), actual D03-M01–M08 packages. D03-M07 upstream D01-M14/D02-M11 integration is still pending. Actual graph/SDK wire and fixture retrieval verified, no genuine trained models or live search; one dependency pending-deprecation warning. Browser is a guided static replay. The trace excludes question, original or rewritten query, snippets, prompts, verdict reasons and URLs; the accepted answer can contain user text, so use trace-only for diagnostics.",
      "roadmap": [
        "Install actual prior packages and compatible LangGraph.",
        "Define typed shared state, append-only trace and independent budgets.",
        "Implement router, retrieval, relevance, rewrite and permission gate nodes.",
        "Validate draft/grounding, direct tasks and usefulness separately.",
        "Wire real conditional edges and actual recursion/model-call guards.",
        "Execute branch scenarios and independent wire, privacy and limit tests."
      ],
      "concepts": [
        {
          "name": "State",
          "description": "Typed private record passed between graph nodes."
        },
        {
          "name": "Node",
          "description": "Actual callable operation that reads state and returns partial updates."
        },
        {
          "name": "Conditional edge",
          "description": "Allowed transition selected by application outcome."
        },
        {
          "name": "Reducer",
          "description": "Appends trace events without replacing earlier events."
        },
        {
          "name": "Corrective action",
          "description": "A search rewrite or a draft regeneration; global sum at most two."
        },
        {
          "name": "Recursion limit",
          "description": "Actual framework superstep ceiling."
        },
        {
          "name": "Model call cap",
          "description": "Counts every attempted chat request before delegation, including prior retries."
        },
        {
          "name": "Trace",
          "description": "Content-free ordered executed node names, controlled outcomes and counts."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Intermediate · AI 03",
          "Typed bounded corrective RAG graph."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Typed state and runtime guards."
        ],
        [
          "Framework",
          "LangGraph 0.6.11 · LangChain core 0.3.86",
          "Real conditional graph compatible with earlier stack."
        ],
        [
          "Build tool",
          "uv 0.13.15",
          "Locked actual sibling packages."
        ],
        [
          "API/protocol",
          "Actual earlier Ollama SDK, optional web gate",
          "Intercepted wire and fixture-only default."
        ],
        [
          "Testing",
          "pytest 8.3.5 · HTTPX MockTransport",
          "Exact paths, counters and guards."
        ]
      ]
    }
  },
  "steps": [
    {
      "id": 1,
      "title": "Locate the shared repository",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate the shared repository",
      "mentor": [
        "The eight previous components can operate separately. Begin in the shared repository so our workflow can install their actual implementations and assemble them into one graph."
      ],
      "check": "What problem does a workflow graph solve?",
      "links": [],
      "command": "pwd",
      "output": "Expected: Mini-Projects repository directory.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create the bounded adaptive RAG project",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the bounded adaptive RAG project",
      "mentor": [
        "Create an independent project for the orchestration layer so earlier lessons remain untouched. The graph will connect actual earlier operations with explicit routing and strict stopping rules."
      ],
      "check": "Should this project replace the prior grader packages?",
      "links": [
        1
      ],
      "command": "mkdir -p ai-d03-m09-bounded-adaptive-rag-graph/project",
      "output": "Expected: new project directory.",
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
        "Move into the new directory before declaring dependency paths and building the environment. The following terminal examples run from this location unless otherwise explicitly stated."
      ],
      "check": "Where do relative sibling dependency paths start?",
      "links": [
        2
      ],
      "command": "cd ai-d03-m09-bounded-adaptive-rag-graph/project",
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
        "Confirm the actual runtime used by the preceding agent packages. Matching Python versions helps the installed graph framework and local modules resolve their pinned dependencies consistently."
      ],
      "check": "Which Python version is required?",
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
        "Confirm the tested package manager before writing metadata. It resolves the graph library and all actual earlier packages into one reproducible local environment and lock file."
      ],
      "check": "Why lock dependencies?",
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
      "title": "Create the orchestration package",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the orchestration package",
      "mentor": [
        "Create the importable application folder for state, node functions, edge wiring and execution. The package exposes a reusable graph runner and a standalone command for learners."
      ],
      "check": "What is a graph node?",
      "links": [
        5
      ],
      "command": "mkdir -p src/adaptive_rag_graph",
      "output": "Expected: source package directory.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create independent scenario fixtures",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create independent scenario fixtures",
      "mentor": [
        "Create a dedicated fixture directory for independent route, relevance, draft, grounding and usefulness responses. These scripted cases verify real workflow transitions without running a trained model."
      ],
      "check": "Are fixture model replies live model outputs?",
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
      "title": "Create the graph tests folder",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the graph tests folder",
      "mentor": [
        "Create a test folder to exercise actual graph execution, all meaningful branches, original question preservation, privacy-safe traces and independent model and correction counters under controlled conditions."
      ],
      "check": "Why test actual graph execution?",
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
        "Start with empty metadata and add the pinned graph runtime and actual prior package references. The workflow imports previous implementations instead of copying or rebuilding them."
      ],
      "check": "What declares dependencies and installed commands?",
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
      "title": "Pin the build backend",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Pin the build backend",
      "mentor": [
        "Reuse the existing tested setuptools build backend. The new Python package follows the same distribution and installation convention as the previous self-correcting RAG components."
      ],
      "check": "Which tool builds the package?",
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
      "title": "Declare the graph distribution",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"adaptive-rag-graph\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\n",
      "highlight": [
        [
          5,
          8
        ]
      ],
      "goal": "Declare the graph distribution",
      "mentor": [
        "Give the orchestration package a separate name and version, and pin the established Python runtime. Existing lesson distributions remain independently runnable in their own project directories."
      ],
      "check": "Which package is added by this project?",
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
      "title": "Pin actual LangGraph and previous stages",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"adaptive-rag-graph\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langgraph==0.6.11\", \"answer-usefulness==0.1.0\", \"grounded-draft==0.1.0\",\n    \"permission-gated-web-fallback==0.1.0\", \"corrective-retrieval==0.1.0\",\n    \"adaptive-router==0.1.0\", \"local-retrieval==0.1.0\",\n    \"document-grader==0.1.0\", \"switchable-llm==0.1.0\",\n    \"httpx[socks]==0.28.1\",\n]\n",
      "highlight": [
        [
          9,
          15
        ]
      ],
      "goal": "Pin actual LangGraph and previous stages",
      "mentor": [
        "Pin the real LangGraph version compatible with the earlier retrieval stack. Depend on the actual earlier router, local index, graders, rewrite and web gate."
      ],
      "check": "Is LangGraph merely simulated in this project?",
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
      "title": "Resolve the previous package source paths",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"adaptive-rag-graph\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langgraph==0.6.11\", \"answer-usefulness==0.1.0\", \"grounded-draft==0.1.0\",\n    \"permission-gated-web-fallback==0.1.0\", \"corrective-retrieval==0.1.0\",\n    \"adaptive-router==0.1.0\", \"local-retrieval==0.1.0\",\n    \"document-grader==0.1.0\", \"switchable-llm==0.1.0\",\n    \"httpx[socks]==0.28.1\",\n]\n\n[tool.uv.sources]\nanswer-usefulness = {path = \"../../ai-d03-m08-answer-usefulness-grader/project\"}\ngrounded-draft = {path = \"../../ai-d03-m07-grounded-draft-hallucination-grader/project\"}\npermission-gated-web-fallback = {path = \"../../ai-d03-m06-permission-gated-web-fallback/project\"}\ncorrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}\n",
      "highlight": [
        [
          17,
          21
        ]
      ],
      "goal": "Resolve the previous package source paths",
      "mentor": [
        "Map the actual local sibling modules explicitly. The first group includes the approved draft generator, the usefulness grader and the earlier permission and correction components."
      ],
      "check": "Why use actual source paths?",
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
      "title": "Register the remaining source paths and console script",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"adaptive-rag-graph\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langgraph==0.6.11\", \"answer-usefulness==0.1.0\", \"grounded-draft==0.1.0\",\n    \"permission-gated-web-fallback==0.1.0\", \"corrective-retrieval==0.1.0\",\n    \"adaptive-router==0.1.0\", \"local-retrieval==0.1.0\",\n    \"document-grader==0.1.0\", \"switchable-llm==0.1.0\",\n    \"httpx[socks]==0.28.1\",\n]\n\n[tool.uv.sources]\nanswer-usefulness = {path = \"../../ai-d03-m08-answer-usefulness-grader/project\"}\ngrounded-draft = {path = \"../../ai-d03-m07-grounded-draft-hallucination-grader/project\"}\npermission-gated-web-fallback = {path = \"../../ai-d03-m06-permission-gated-web-fallback/project\"}\ncorrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}\nadaptive-router = {path = \"../../ai-d03-m03-adaptive-query-router/project\"}\nlocal-retrieval = {path = \"../../ai-d03-m02-local-embedding-retrieval/project\"}\ndocument-grader = {path = \"../../ai-d03-m04-batch-document-relevance-grader/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\n\n[project.scripts]\nadaptive-rag = \"adaptive_rag_graph.cli:main\"\n",
      "highlight": [
        [
          22,
          28
        ]
      ],
      "goal": "Register the remaining source paths and console script",
      "mentor": [
        "Complete the local package mappings for classification, retrieval and model use. Then define the console entry point that runs the actual bounded graph from a question."
      ],
      "check": "Which function executes the command?",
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
      "title": "Configure package discovery and tests",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"adaptive-rag-graph\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langgraph==0.6.11\", \"answer-usefulness==0.1.0\", \"grounded-draft==0.1.0\",\n    \"permission-gated-web-fallback==0.1.0\", \"corrective-retrieval==0.1.0\",\n    \"adaptive-router==0.1.0\", \"local-retrieval==0.1.0\",\n    \"document-grader==0.1.0\", \"switchable-llm==0.1.0\",\n    \"httpx[socks]==0.28.1\",\n]\n\n[tool.uv.sources]\nanswer-usefulness = {path = \"../../ai-d03-m08-answer-usefulness-grader/project\"}\ngrounded-draft = {path = \"../../ai-d03-m07-grounded-draft-hallucination-grader/project\"}\npermission-gated-web-fallback = {path = \"../../ai-d03-m06-permission-gated-web-fallback/project\"}\ncorrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}\nadaptive-router = {path = \"../../ai-d03-m03-adaptive-query-router/project\"}\nlocal-retrieval = {path = \"../../ai-d03-m02-local-embedding-retrieval/project\"}\ndocument-grader = {path = \"../../ai-d03-m04-batch-document-relevance-grader/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\n\n[project.scripts]\nadaptive-rag = \"adaptive_rag_graph.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          30,
          33
        ]
      ],
      "goal": "Configure package discovery and tests",
      "mentor": [
        "Complete the packaging configuration by discovering modules under the source folder. Use the pinned automated test tool to verify the graph and its strict correction budget."
      ],
      "check": "Which command runs the automated checks?",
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
      "title": "Create the importable package initializer",
      "phase": "Package foundations",
      "path": "src/adaptive_rag_graph/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the importable package initializer",
      "mentor": [
        "The metadata can now find our package. Create the initializer and declare a version so the installed graph module is identifiable alongside the previous lesson packages."
      ],
      "check": "Which file identifies the Python package?",
      "links": [
        15
      ],
      "command": "touch src/adaptive_rag_graph/__init__.py",
      "output": "Expected: empty src/adaptive_rag_graph/__init__.py created.",
      "focus": null,
      "eventId": "file:src/adaptive_rag_graph/__init__.py"
    },
    {
      "id": 17,
      "title": "Expose the new package version",
      "phase": "Package foundations",
      "path": "src/adaptive_rag_graph/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Expose the new package version",
      "mentor": [
        "Declare a small public version constant. The verification script will import the installed distribution from a separate working directory to demonstrate that installation succeeded."
      ],
      "check": "Why verify imports outside the source folder?",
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
      "title": "Create typed state and execution limits",
      "phase": "Typed state and limits",
      "path": "src/adaptive_rag_graph/state.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create typed state and execution limits",
      "mentor": [
        "A state graph passes a shared record between stages. Define that record with separate original and retrieval queries, explicit correction counters, and a content-free trace."
      ],
      "check": "Why keep separate original and retrieval queries?",
      "links": [
        17
      ],
      "command": "touch src/adaptive_rag_graph/state.py",
      "output": "Expected: empty src/adaptive_rag_graph/state.py created.",
      "focus": null,
      "eventId": "file:src/adaptive_rag_graph/state.py"
    },
    {
      "id": 19,
      "title": "Import record and reducer tools",
      "phase": "Typed state and limits",
      "path": "src/adaptive_rag_graph/state.py",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, Literal, TypedDict\nfrom document_grader.schema import GradingState\nfrom grounded_draft.schema import DraftResult\nfrom local_retrieval.retrieval import SearchReply\nfrom web_fallback.schema import FallbackState\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import record and reducer tools",
      "mentor": [
        "Import the actual upstream typed records along with Python types for a graph state. An additive reducer will append safe trace events instead of replacing earlier ones."
      ],
      "check": "What does a reducer do here?",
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
      "title": "Declare independent and global ceilings",
      "phase": "Typed state and limits",
      "path": "src/adaptive_rag_graph/state.py",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, Literal, TypedDict\nfrom document_grader.schema import GradingState\nfrom grounded_draft.schema import DraftResult\nfrom local_retrieval.retrieval import SearchReply\nfrom web_fallback.schema import FallbackState\n\nMAX_RETRIES = 2\nMAX_REWRITES = 1\nMAX_REGENS = 2\nMAX_RETRIEVALS = 2\nMAX_WEB_GATES = 1\nMAX_MODEL_CALLS = 14\nRECURSION_LIMIT = 24\n",
      "highlight": [
        [
          9,
          15
        ]
      ],
      "goal": "Declare independent and global ceilings",
      "mentor": [
        "Set fixed maximums before adding graph transitions. Search rewriting is allowed once, draft regeneration twice, and their sum cannot exceed the global two-action correction budget."
      ],
      "check": "What is the difference between regeneration and rewriting?",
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
      "title": "Define the content-free trace event",
      "phase": "Typed state and limits",
      "path": "src/adaptive_rag_graph/state.py",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, Literal, TypedDict\nfrom document_grader.schema import GradingState\nfrom grounded_draft.schema import DraftResult\nfrom local_retrieval.retrieval import SearchReply\nfrom web_fallback.schema import FallbackState\n\nMAX_RETRIES = 2\nMAX_REWRITES = 1\nMAX_REGENS = 2\nMAX_RETRIEVALS = 2\nMAX_WEB_GATES = 1\nMAX_MODEL_CALLS = 14\nRECURSION_LIMIT = 24\n\n\n@dataclass(frozen=True)\nclass TraceEvent:\n    node: str\n    outcome: str\n    model_calls: int\n    relevant_count: int | None = None\n",
      "highlight": [
        [
          18,
          23
        ]
      ],
      "goal": "Define the content-free trace event",
      "mentor": [
        "Use immutable records with fixed node and outcome names, cumulative model calls and optional relevance count. Trace fields deliberately exclude questions, passage text, prompts and URLs."
      ],
      "check": "Why omit raw model reasons from the trace?",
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
      "title": "Type the input and intermediate results",
      "phase": "Typed state and limits",
      "path": "src/adaptive_rag_graph/state.py",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, Literal, TypedDict\nfrom document_grader.schema import GradingState\nfrom grounded_draft.schema import DraftResult\nfrom local_retrieval.retrieval import SearchReply\nfrom web_fallback.schema import FallbackState\n\nMAX_RETRIES = 2\nMAX_REWRITES = 1\nMAX_REGENS = 2\nMAX_RETRIEVALS = 2\nMAX_WEB_GATES = 1\nMAX_MODEL_CALLS = 14\nRECURSION_LIMIT = 24\n\n\n@dataclass(frozen=True)\nclass TraceEvent:\n    node: str\n    outcome: str\n    model_calls: int\n    relevant_count: int | None = None\n\n\nclass RagState(TypedDict):\n    question: str\n    query: str\n    route: str\n    source: FallbackState | None\n    search: SearchReply | None\n    grading: GradingState | None\n",
      "highlight": [
        [
          26,
          32
        ]
      ],
      "goal": "Type the input and intermediate results",
      "mentor": [
        "Define the shared graph state as a typed dictionary. The original question stays fixed, while retrieval terms and typed intermediate results are updated by actual nodes."
      ],
      "check": "Does the graph trace serialize this entire private state?",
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
      "title": "Type the accepted candidate and correction counters",
      "phase": "Typed state and limits",
      "path": "src/adaptive_rag_graph/state.py",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, Literal, TypedDict\nfrom document_grader.schema import GradingState\nfrom grounded_draft.schema import DraftResult\nfrom local_retrieval.retrieval import SearchReply\nfrom web_fallback.schema import FallbackState\n\nMAX_RETRIES = 2\nMAX_REWRITES = 1\nMAX_REGENS = 2\nMAX_RETRIEVALS = 2\nMAX_WEB_GATES = 1\nMAX_MODEL_CALLS = 14\nRECURSION_LIMIT = 24\n\n\n@dataclass(frozen=True)\nclass TraceEvent:\n    node: str\n    outcome: str\n    model_calls: int\n    relevant_count: int | None = None\n\n\nclass RagState(TypedDict):\n    question: str\n    query: str\n    route: str\n    source: FallbackState | None\n    search: SearchReply | None\n    grading: GradingState | None\n    draft: DraftResult | None\n    answer: str | None\n    status: Literal[\"pending\", \"accepted\", \"refused\"]\n    reason: str\n    rewrites: int\n    regenerations: int\n    retrievals: int\n    web_gates: int\n",
      "highlight": [
        [
          33,
          40
        ]
      ],
      "goal": "Type the accepted candidate and correction counters",
      "mentor": [
        "Track the candidate separately from the accepted answer. The explicit counters allow nodes to distinguish one search rewrite from two regeneration opportunities and enforce their combined limit."
      ],
      "check": "When does answer become nonempty?",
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
      "title": "Type the graph edge and append-only path",
      "phase": "Typed state and limits",
      "path": "src/adaptive_rag_graph/state.py",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, Literal, TypedDict\nfrom document_grader.schema import GradingState\nfrom grounded_draft.schema import DraftResult\nfrom local_retrieval.retrieval import SearchReply\nfrom web_fallback.schema import FallbackState\n\nMAX_RETRIES = 2\nMAX_REWRITES = 1\nMAX_REGENS = 2\nMAX_RETRIEVALS = 2\nMAX_WEB_GATES = 1\nMAX_MODEL_CALLS = 14\nRECURSION_LIMIT = 24\n\n\n@dataclass(frozen=True)\nclass TraceEvent:\n    node: str\n    outcome: str\n    model_calls: int\n    relevant_count: int | None = None\n\n\nclass RagState(TypedDict):\n    question: str\n    query: str\n    route: str\n    source: FallbackState | None\n    search: SearchReply | None\n    grading: GradingState | None\n    draft: DraftResult | None\n    answer: str | None\n    status: Literal[\"pending\", \"accepted\", \"refused\"]\n    reason: str\n    rewrites: int\n    regenerations: int\n    retrievals: int\n    web_gates: int\n    web_calls: int\n    next_node: str\n    trace: Annotated[list[TraceEvent], add]\n",
      "highlight": [
        [
          41,
          43
        ]
      ],
      "goal": "Type the graph edge and append-only path",
      "mentor": [
        "The graph will explicitly route to one allowed next node after each operation. Annotate the trace with the list reducer so individual events accumulate in execution order."
      ],
      "check": "Does a loop overwrite the previous trace events?",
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
      "title": "Initialize private state and counters",
      "phase": "Typed state and limits",
      "path": "src/adaptive_rag_graph/state.py",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, Literal, TypedDict\nfrom document_grader.schema import GradingState\nfrom grounded_draft.schema import DraftResult\nfrom local_retrieval.retrieval import SearchReply\nfrom web_fallback.schema import FallbackState\n\nMAX_RETRIES = 2\nMAX_REWRITES = 1\nMAX_REGENS = 2\nMAX_RETRIEVALS = 2\nMAX_WEB_GATES = 1\nMAX_MODEL_CALLS = 14\nRECURSION_LIMIT = 24\n\n\n@dataclass(frozen=True)\nclass TraceEvent:\n    node: str\n    outcome: str\n    model_calls: int\n    relevant_count: int | None = None\n\n\nclass RagState(TypedDict):\n    question: str\n    query: str\n    route: str\n    source: FallbackState | None\n    search: SearchReply | None\n    grading: GradingState | None\n    draft: DraftResult | None\n    answer: str | None\n    status: Literal[\"pending\", \"accepted\", \"refused\"]\n    reason: str\n    rewrites: int\n    regenerations: int\n    retrievals: int\n    web_gates: int\n    web_calls: int\n    next_node: str\n    trace: Annotated[list[TraceEvent], add]\n\n\ndef initial_state(question: str) -> RagState:\n    return dict(question=question, query=question, route=\"unrouted\", source=None,\n                search=None, grading=None, draft=None, answer=None,\n                status=\"pending\", reason=\"pending\", rewrites=0, regenerations=0,\n                retrievals=0, web_gates=0, web_calls=0, next_node=\"route\", trace=[])\n",
      "highlight": [
        [
          46,
          50
        ]
      ],
      "goal": "Initialize private state and counters",
      "mentor": [
        "Create a new state for each invocation, with the exact original question as the initial retrieval query. Begin with no evidence, no candidate and zero corrections."
      ],
      "check": "Can a previous execution silently donate additional credit?",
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
      "title": "Create per-run chat budget",
      "phase": "Typed state and limits",
      "path": "src/adaptive_rag_graph/budget.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create per-run chat budget",
      "mentor": [
        "Node limits protect the workflow structure, but prior helpers can retry model requests internally. Wrap the actual adapter to independently cap and count every attempted chat request."
      ],
      "check": "Why count actual adapter requests?",
      "links": [
        25
      ],
      "command": "touch src/adaptive_rag_graph/budget.py",
      "output": "Expected: empty src/adaptive_rag_graph/budget.py created.",
      "focus": null,
      "eventId": "file:src/adaptive_rag_graph/budget.py"
    },
    {
      "id": 27,
      "title": "Define the independent cap exception",
      "phase": "Typed state and limits",
      "path": "src/adaptive_rag_graph/budget.py",
      "snapshot": "from switchable_llm.adapter import Adapter\n\nclass ModelLimitReached(RuntimeError):\n    pass\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Define the independent cap exception",
      "mentor": [
        "Create an application exception reserved for budget exhaustion. Unlike normal provider failures, it must escape upstream model helpers and stop the graph at the execution boundary."
      ],
      "check": "Is a model limit failure ordinary malformed model output?",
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
      "title": "Wrap the actual configured model adapter",
      "phase": "Typed state and limits",
      "path": "src/adaptive_rag_graph/budget.py",
      "snapshot": "from switchable_llm.adapter import Adapter\n\nclass ModelLimitReached(RuntimeError):\n    pass\n\n\nclass BudgetedAdapter(Adapter):\n    def __init__(self, base: Adapter, limit: int):\n        super().__init__(base.settings, base.client, base.mode)\n        self.base, self.limit, self.calls = base, limit, 0\n",
      "highlight": [
        [
          7,
          10
        ]
      ],
      "goal": "Wrap the actual configured model adapter",
      "mentor": [
        "Retain the actual earlier adapter and settings while adding a mutable counter that is private to one run. The wrapper delegates every permitted request to that adapter."
      ],
      "check": "Do budgeted requests use a simulated provider automatically?",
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
      "title": "Count before each permitted request",
      "phase": "Typed state and limits",
      "path": "src/adaptive_rag_graph/budget.py",
      "snapshot": "from switchable_llm.adapter import Adapter\n\nclass ModelLimitReached(RuntimeError):\n    pass\n\n\nclass BudgetedAdapter(Adapter):\n    def __init__(self, base: Adapter, limit: int):\n        super().__init__(base.settings, base.client, base.mode)\n        self.base, self.limit, self.calls = base, limit, 0\n    def ask(self, prompt: str, structured: bool = False):\n        if self.calls >= self.limit:\n            raise ModelLimitReached()\n        self.calls += 1\n        return self.base.ask(prompt, structured=structured)\n",
      "highlight": [
        [
          11,
          15
        ]
      ],
      "goal": "Count before each permitted request",
      "mentor": [
        "Every real chat attempt passes this wrapper, including parser retries inside the router. Check remaining capacity before delegating, then charge the request before any provider response arrives."
      ],
      "check": "Do failed provider requests consume the chat budget?",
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
      "title": "Create actual graph node operations",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/nodes.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create actual graph node operations",
      "mentor": [
        "Each stage will return a small partial update and choose its next node. Import the real prior operations and define a shared correction-budget check before wiring transitions."
      ],
      "check": "What does a graph node return?",
      "links": [
        29
      ],
      "command": "touch src/adaptive_rag_graph/nodes.py",
      "output": "Expected: empty src/adaptive_rag_graph/nodes.py created.",
      "focus": null,
      "eventId": "file:src/adaptive_rag_graph/nodes.py"
    },
    {
      "id": 31,
      "title": "Import the actual previous operations",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/nodes.py",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import the actual previous operations",
      "mentor": [
        "Use the prior router, relevance grader, rewrite function, approved draft validation and usefulness grader directly. The graph coordinates these interfaces without substituting custom model heuristics."
      ],
      "check": "Which actual operation decides factual support?",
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
      "title": "Import local and web evidence interfaces",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/nodes.py",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\n",
      "highlight": [
        [
          8,
          14
        ]
      ],
      "goal": "Import local and web evidence interfaces",
      "mentor": [
        "The initial router selects local, web or direct. Load actual checked embedding and retrieval functions plus the previously implemented guarded external search and typed evidence record."
      ],
      "check": "Which prior function enforces web permission?",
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
      "title": "Centralize correction budget checks",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/nodes.py",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n",
      "highlight": [
        [
          15,
          21
        ]
      ],
      "goal": "Centralize correction budget checks",
      "mentor": [
        "The independent counters must obey the global limit as well. Define a common predicate that every corrective node uses before requesting another rewrite or draft regeneration."
      ],
      "check": "Can two regenerations be added after a rewrite?",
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
      "title": "Keep runtime dependencies private and initialize lazy index",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/nodes.py",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n",
      "highlight": [
        [
          24,
          29
        ]
      ],
      "goal": "Keep runtime dependencies private and initialize lazy index",
      "mentor": [
        "Pass the trusted adapter, corpus, checked embedding provider and search factory into a per-run node container. A direct or web-only route need not build the index."
      ],
      "check": "Why build the index lazily?",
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
      "title": "Build safe trace events and refusal updates",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/nodes.py",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n",
      "highlight": [
        [
          31,
          35
        ]
      ],
      "goal": "Build safe trace events and refusal updates",
      "mentor": [
        "Each actual operation reports a fixed code rather than model text. A helper appends one event with cumulative chat calls, while the refusal helper clears the final answer."
      ],
      "check": "What happens to a rejected candidate when refusing?",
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
      "title": "Run the actual adaptive router",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/nodes.py",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n\n    def route(self, s: RagState):\n        res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)\n        route = res.route.datasource\n        source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        if route == \"direct\":\n            source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)\n        target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]\n        return self.event(\"route\", res.reason, target, route=route, source=source)\n",
      "highlight": [
        [
          37,
          44
        ]
      ],
      "goal": "Run the actual adaptive router",
      "mentor": [
        "Invoke the prior classifier with trusted permission and actual corpus. Build a typed source state and map its original route to the appropriate graph stage without granting web permission."
      ],
      "check": "Does selecting a web route grant search permission?",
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
      "title": "Cap and execute actual local retrieval",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/nodes.py",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n\n    def route(self, s: RagState):\n        res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)\n        route = res.route.datasource\n        source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        if route == \"direct\":\n            source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)\n        target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]\n        return self.event(\"route\", res.reason, target, route=route, source=source)\n\n    def retrieve(self, s: RagState):\n        if s[\"retrievals\"] >= MAX_RETRIEVALS:\n            return self.refuse(\"retrieve\", \"retrieval_limit\")\n        count = s[\"retrievals\"] + 1\n        try:\n            if self.index is None:\n                self.index = build_index(self.chunks, self.embeddings)\n            search = retrieve(self.index, s[\"query\"], self.embeddings, self.adapter.settings)\n",
      "highlight": [
        [
          46,
          53
        ]
      ],
      "goal": "Cap and execute actual local retrieval",
      "mentor": [
        "Only local retrieval needs the index. Reserve a retrieval attempt, build the actual index once and retrieve at most six records using the current search query, not the original task."
      ],
      "check": "How many local retrieval rounds may run?",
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
      "title": "Record retrieval outcome and clear stale evidence",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/nodes.py",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n\n    def route(self, s: RagState):\n        res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)\n        route = res.route.datasource\n        source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        if route == \"direct\":\n            source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)\n        target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]\n        return self.event(\"route\", res.reason, target, route=route, source=source)\n\n    def retrieve(self, s: RagState):\n        if s[\"retrievals\"] >= MAX_RETRIEVALS:\n            return self.refuse(\"retrieve\", \"retrieval_limit\")\n        count = s[\"retrievals\"] + 1\n        try:\n            if self.index is None:\n                self.index = build_index(self.chunks, self.embeddings)\n            search = retrieve(self.index, s[\"query\"], self.embeddings, self.adapter.settings)\n        except RetrievalError:\n            return self.refuse(\"retrieve\", \"retrieval_failed\", retrievals=count)\n        source = FallbackState(\"vectorstore\", s[\"source\"].routing_reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        return self.event(\"retrieve\", \"ok\", \"grade\", retrievals=count, search=search,\n                          grading=None, draft=None, source=source)\n",
      "highlight": [
        [
          54,
          58
        ]
      ],
      "goal": "Record retrieval outcome and clear stale evidence",
      "mentor": [
        "On controlled retrieval failure, stop rather than retrying invisibly. On success store actual six-hit results and discard prior grading and draft state before the next batch grade."
      ],
      "check": "Why clear stale evidence after rewriting?",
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
      "title": "Grade retrieved passages against the original question",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/nodes.py",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n\n    def route(self, s: RagState):\n        res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)\n        route = res.route.datasource\n        source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        if route == \"direct\":\n            source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)\n        target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]\n        return self.event(\"route\", res.reason, target, route=route, source=source)\n\n    def retrieve(self, s: RagState):\n        if s[\"retrievals\"] >= MAX_RETRIEVALS:\n            return self.refuse(\"retrieve\", \"retrieval_limit\")\n        count = s[\"retrievals\"] + 1\n        try:\n            if self.index is None:\n                self.index = build_index(self.chunks, self.embeddings)\n            search = retrieve(self.index, s[\"query\"], self.embeddings, self.adapter.settings)\n        except RetrievalError:\n            return self.refuse(\"retrieve\", \"retrieval_failed\", retrievals=count)\n        source = FallbackState(\"vectorstore\", s[\"source\"].routing_reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        return self.event(\"retrieve\", \"ok\", \"grade\", retrievals=count, search=search,\n                          grading=None, draft=None, source=source)\n\n    def grade(self, s: RagState):\n        try:\n            grading = grade_documents(self.adapter, s[\"question\"], s[\"search\"])\n        except (ValueError, RetrievalError):\n            return self.refuse(\"grade\", \"invalid_grade_input\")\n        if grading.status in {\"batch_invalid\", \"backend_error\"}:\n            return self.refuse(\"grade\", \"invalid_batch_grade\", grading=grading)\n",
      "highlight": [
        [
          60,
          66
        ]
      ],
      "goal": "Grade retrieved passages against the original question",
      "mentor": [
        "Use the actual batch document relevance grader, not the rewritten search terms, to assess each retrieved passage. Refuse controlled malformed or unavailable results instead of guessing relevance."
      ],
      "check": "Why grade against the original task?",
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
      "title": "Select real source-tagged evidence and route weak cases",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/nodes.py",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n\n    def route(self, s: RagState):\n        res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)\n        route = res.route.datasource\n        source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        if route == \"direct\":\n            source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)\n        target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]\n        return self.event(\"route\", res.reason, target, route=route, source=source)\n\n    def retrieve(self, s: RagState):\n        if s[\"retrievals\"] >= MAX_RETRIEVALS:\n            return self.refuse(\"retrieve\", \"retrieval_limit\")\n        count = s[\"retrievals\"] + 1\n        try:\n            if self.index is None:\n                self.index = build_index(self.chunks, self.embeddings)\n            search = retrieve(self.index, s[\"query\"], self.embeddings, self.adapter.settings)\n        except RetrievalError:\n            return self.refuse(\"retrieve\", \"retrieval_failed\", retrievals=count)\n        source = FallbackState(\"vectorstore\", s[\"source\"].routing_reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        return self.event(\"retrieve\", \"ok\", \"grade\", retrievals=count, search=search,\n                          grading=None, draft=None, source=source)\n\n    def grade(self, s: RagState):\n        try:\n            grading = grade_documents(self.adapter, s[\"question\"], s[\"search\"])\n        except (ValueError, RetrievalError):\n            return self.refuse(\"grade\", \"invalid_grade_input\")\n        if grading.status in {\"batch_invalid\", \"backend_error\"}:\n            return self.refuse(\"grade\", \"invalid_batch_grade\", grading=grading)\n        evidence = tuple(Evidence(h.id, \"local\", h.text, file=h.file, page=h.page, score=h.score)\n                         for h in grading.relevant_hits)\n        enough = grading.relevant_count >= MIN_RELEVANT\n        source = replace(s[\"source\"], local_status=\"sufficient\" if enough else \"weak_evidence\",\n                         local_evidence=evidence, status=\"local_evidence\" if enough else \"refused\",\n                         reason=\"local_sufficient\" if enough else \"weak_evidence\")\n        target = \"draft\" if enough else \"rewrite\" if can_rewrite(s) else \"web\"\n        return self.event(\"grade\", source.reason, target, relevant=grading.relevant_count, grading=grading, source=source)\n",
      "highlight": [
        [
          67,
          74
        ]
      ],
      "goal": "Select real source-tagged evidence and route weak cases",
      "mentor": [
        "Preserve the exact original file, page and snippet metadata of relevant hits. Two or more pass to drafting; weak evidence goes to eligible rewrite or the single web gate."
      ],
      "check": "What minimum local relevance count allows drafting?",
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
      "title": "Perform at most one actual corrective rewrite",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/nodes.py",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n\n    def route(self, s: RagState):\n        res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)\n        route = res.route.datasource\n        source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        if route == \"direct\":\n            source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)\n        target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]\n        return self.event(\"route\", res.reason, target, route=route, source=source)\n\n    def retrieve(self, s: RagState):\n        if s[\"retrievals\"] >= MAX_RETRIEVALS:\n            return self.refuse(\"retrieve\", \"retrieval_limit\")\n        count = s[\"retrievals\"] + 1\n        try:\n            if self.index is None:\n                self.index = build_index(self.chunks, self.embeddings)\n            search = retrieve(self.index, s[\"query\"], self.embeddings, self.adapter.settings)\n        except RetrievalError:\n            return self.refuse(\"retrieve\", \"retrieval_failed\", retrievals=count)\n        source = FallbackState(\"vectorstore\", s[\"source\"].routing_reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        return self.event(\"retrieve\", \"ok\", \"grade\", retrievals=count, search=search,\n                          grading=None, draft=None, source=source)\n\n    def grade(self, s: RagState):\n        try:\n            grading = grade_documents(self.adapter, s[\"question\"], s[\"search\"])\n        except (ValueError, RetrievalError):\n            return self.refuse(\"grade\", \"invalid_grade_input\")\n        if grading.status in {\"batch_invalid\", \"backend_error\"}:\n            return self.refuse(\"grade\", \"invalid_batch_grade\", grading=grading)\n        evidence = tuple(Evidence(h.id, \"local\", h.text, file=h.file, page=h.page, score=h.score)\n                         for h in grading.relevant_hits)\n        enough = grading.relevant_count >= MIN_RELEVANT\n        source = replace(s[\"source\"], local_status=\"sufficient\" if enough else \"weak_evidence\",\n                         local_evidence=evidence, status=\"local_evidence\" if enough else \"refused\",\n                         reason=\"local_sufficient\" if enough else \"weak_evidence\")\n        target = \"draft\" if enough else \"rewrite\" if can_rewrite(s) else \"web\"\n        return self.event(\"grade\", source.reason, target, relevant=grading.relevant_count, grading=grading, source=source)\n\n    def rewrite(self, s: RagState):\n        if not can_rewrite(s):\n            return self.refuse(\"rewrite\", \"rewrite_credit_exhausted\")\n        proposal = rewrite_once(self.adapter, s[\"question\"], s[\"grading\"].relevant_hits)\n        count = s[\"rewrites\"] + 1\n        if proposal.query is None:\n            return self.event(\"rewrite\", \"rewrite_\" + proposal.status, \"web\", rewrites=count)\n        return self.event(\"rewrite\", \"rewrite_ok\", \"retrieve\", query=proposal.query, rewrites=count)\n",
      "highlight": [
        [
          76,
          83
        ]
      ],
      "goal": "Perform at most one actual corrective rewrite",
      "mentor": [
        "For weak evidence, verify both limits before invoking the prior rewrite function with the original question and current relevant hits. Charge the attempt even when output fails."
      ],
      "check": "Can a malformed rewrite be retried indefinitely?",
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
      "title": "Enforce one web gate entry and use the original query",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/nodes.py",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n\n    def route(self, s: RagState):\n        res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)\n        route = res.route.datasource\n        source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        if route == \"direct\":\n            source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)\n        target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]\n        return self.event(\"route\", res.reason, target, route=route, source=source)\n\n    def retrieve(self, s: RagState):\n        if s[\"retrievals\"] >= MAX_RETRIEVALS:\n            return self.refuse(\"retrieve\", \"retrieval_limit\")\n        count = s[\"retrievals\"] + 1\n        try:\n            if self.index is None:\n                self.index = build_index(self.chunks, self.embeddings)\n            search = retrieve(self.index, s[\"query\"], self.embeddings, self.adapter.settings)\n        except RetrievalError:\n            return self.refuse(\"retrieve\", \"retrieval_failed\", retrievals=count)\n        source = FallbackState(\"vectorstore\", s[\"source\"].routing_reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        return self.event(\"retrieve\", \"ok\", \"grade\", retrievals=count, search=search,\n                          grading=None, draft=None, source=source)\n\n    def grade(self, s: RagState):\n        try:\n            grading = grade_documents(self.adapter, s[\"question\"], s[\"search\"])\n        except (ValueError, RetrievalError):\n            return self.refuse(\"grade\", \"invalid_grade_input\")\n        if grading.status in {\"batch_invalid\", \"backend_error\"}:\n            return self.refuse(\"grade\", \"invalid_batch_grade\", grading=grading)\n        evidence = tuple(Evidence(h.id, \"local\", h.text, file=h.file, page=h.page, score=h.score)\n                         for h in grading.relevant_hits)\n        enough = grading.relevant_count >= MIN_RELEVANT\n        source = replace(s[\"source\"], local_status=\"sufficient\" if enough else \"weak_evidence\",\n                         local_evidence=evidence, status=\"local_evidence\" if enough else \"refused\",\n                         reason=\"local_sufficient\" if enough else \"weak_evidence\")\n        target = \"draft\" if enough else \"rewrite\" if can_rewrite(s) else \"web\"\n        return self.event(\"grade\", source.reason, target, relevant=grading.relevant_count, grading=grading, source=source)\n\n    def rewrite(self, s: RagState):\n        if not can_rewrite(s):\n            return self.refuse(\"rewrite\", \"rewrite_credit_exhausted\")\n        proposal = rewrite_once(self.adapter, s[\"question\"], s[\"grading\"].relevant_hits)\n        count = s[\"rewrites\"] + 1\n        if proposal.query is None:\n            return self.event(\"rewrite\", \"rewrite_\" + proposal.status, \"web\", rewrites=count)\n        return self.event(\"rewrite\", \"rewrite_ok\", \"retrieve\", query=proposal.query, rewrites=count)\n\n    def web(self, s: RagState):\n        if s[\"web_gates\"] >= MAX_WEB_GATES:\n            return self.refuse(\"web\", \"web_gate_exhausted\")\n        source = guarded_search(s[\"question\"], s[\"source\"], self.open_search)\n        updates = dict(source=source, web_gates=s[\"web_gates\"]+1, web_calls=source.web_calls)\n        if source.status != \"web_evidence\":\n            return self.refuse(\"web\", source.reason, **updates)\n        return self.event(\"web\", \"permitted_web_candidates\", \"draft\", **updates)\n",
      "highlight": [
        [
          85,
          92
        ]
      ],
      "goal": "Enforce one web gate entry and use the original query",
      "mentor": [
        "Never repeat external search after the same run has entered the gate. Pass the original question to the actual permission and sanitization function, never model-generated retrieval terms."
      ],
      "check": "Can a rejected web permission trigger a search retry?",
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
      "title": "Run actual independent draft validation",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/nodes.py",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n\n    def route(self, s: RagState):\n        res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)\n        route = res.route.datasource\n        source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        if route == \"direct\":\n            source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)\n        target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]\n        return self.event(\"route\", res.reason, target, route=route, source=source)\n\n    def retrieve(self, s: RagState):\n        if s[\"retrievals\"] >= MAX_RETRIEVALS:\n            return self.refuse(\"retrieve\", \"retrieval_limit\")\n        count = s[\"retrievals\"] + 1\n        try:\n            if self.index is None:\n                self.index = build_index(self.chunks, self.embeddings)\n            search = retrieve(self.index, s[\"query\"], self.embeddings, self.adapter.settings)\n        except RetrievalError:\n            return self.refuse(\"retrieve\", \"retrieval_failed\", retrievals=count)\n        source = FallbackState(\"vectorstore\", s[\"source\"].routing_reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        return self.event(\"retrieve\", \"ok\", \"grade\", retrievals=count, search=search,\n                          grading=None, draft=None, source=source)\n\n    def grade(self, s: RagState):\n        try:\n            grading = grade_documents(self.adapter, s[\"question\"], s[\"search\"])\n        except (ValueError, RetrievalError):\n            return self.refuse(\"grade\", \"invalid_grade_input\")\n        if grading.status in {\"batch_invalid\", \"backend_error\"}:\n            return self.refuse(\"grade\", \"invalid_batch_grade\", grading=grading)\n        evidence = tuple(Evidence(h.id, \"local\", h.text, file=h.file, page=h.page, score=h.score)\n                         for h in grading.relevant_hits)\n        enough = grading.relevant_count >= MIN_RELEVANT\n        source = replace(s[\"source\"], local_status=\"sufficient\" if enough else \"weak_evidence\",\n                         local_evidence=evidence, status=\"local_evidence\" if enough else \"refused\",\n                         reason=\"local_sufficient\" if enough else \"weak_evidence\")\n        target = \"draft\" if enough else \"rewrite\" if can_rewrite(s) else \"web\"\n        return self.event(\"grade\", source.reason, target, relevant=grading.relevant_count, grading=grading, source=source)\n\n    def rewrite(self, s: RagState):\n        if not can_rewrite(s):\n            return self.refuse(\"rewrite\", \"rewrite_credit_exhausted\")\n        proposal = rewrite_once(self.adapter, s[\"question\"], s[\"grading\"].relevant_hits)\n        count = s[\"rewrites\"] + 1\n        if proposal.query is None:\n            return self.event(\"rewrite\", \"rewrite_\" + proposal.status, \"web\", rewrites=count)\n        return self.event(\"rewrite\", \"rewrite_ok\", \"retrieve\", query=proposal.query, rewrites=count)\n\n    def web(self, s: RagState):\n        if s[\"web_gates\"] >= MAX_WEB_GATES:\n            return self.refuse(\"web\", \"web_gate_exhausted\")\n        source = guarded_search(s[\"question\"], s[\"source\"], self.open_search)\n        updates = dict(source=source, web_gates=s[\"web_gates\"]+1, web_calls=source.web_calls)\n        if source.status != \"web_evidence\":\n            return self.refuse(\"web\", source.reason, **updates)\n        return self.event(\"web\", \"permitted_web_candidates\", \"draft\", **updates)\n\n    def draft(self, s: RagState):\n        draft = generate_and_grade(self.adapter, s[\"question\"], s[\"source\"])\n        if draft.status in {\"grounded\", \"direct_valid\"}:\n            return self.event(\"draft\", draft.status, \"usefulness\", draft=draft)\n        if draft.status == \"invalid\" and can_regenerate(s):\n            return self.event(\"draft\", draft.reason, \"regenerate\", draft=draft)\n        reason = \"correction_budget_exhausted\" if draft.status == \"invalid\" else draft.reason\n        return self.refuse(\"draft\", reason, draft=draft)\n",
      "highlight": [
        [
          94,
          101
        ]
      ],
      "goal": "Run actual independent draft validation",
      "mentor": [
        "Use the prior generator and grounding validator together as one actual graph node. On direct routes, the same function invokes the separate direct validator rather than evidence grounding."
      ],
      "check": "Can a direct invalid transformation enter factual regeneration?",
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
      "title": "Count regeneration as its own corrective action",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/nodes.py",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n\n    def route(self, s: RagState):\n        res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)\n        route = res.route.datasource\n        source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        if route == \"direct\":\n            source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)\n        target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]\n        return self.event(\"route\", res.reason, target, route=route, source=source)\n\n    def retrieve(self, s: RagState):\n        if s[\"retrievals\"] >= MAX_RETRIEVALS:\n            return self.refuse(\"retrieve\", \"retrieval_limit\")\n        count = s[\"retrievals\"] + 1\n        try:\n            if self.index is None:\n                self.index = build_index(self.chunks, self.embeddings)\n            search = retrieve(self.index, s[\"query\"], self.embeddings, self.adapter.settings)\n        except RetrievalError:\n            return self.refuse(\"retrieve\", \"retrieval_failed\", retrievals=count)\n        source = FallbackState(\"vectorstore\", s[\"source\"].routing_reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        return self.event(\"retrieve\", \"ok\", \"grade\", retrievals=count, search=search,\n                          grading=None, draft=None, source=source)\n\n    def grade(self, s: RagState):\n        try:\n            grading = grade_documents(self.adapter, s[\"question\"], s[\"search\"])\n        except (ValueError, RetrievalError):\n            return self.refuse(\"grade\", \"invalid_grade_input\")\n        if grading.status in {\"batch_invalid\", \"backend_error\"}:\n            return self.refuse(\"grade\", \"invalid_batch_grade\", grading=grading)\n        evidence = tuple(Evidence(h.id, \"local\", h.text, file=h.file, page=h.page, score=h.score)\n                         for h in grading.relevant_hits)\n        enough = grading.relevant_count >= MIN_RELEVANT\n        source = replace(s[\"source\"], local_status=\"sufficient\" if enough else \"weak_evidence\",\n                         local_evidence=evidence, status=\"local_evidence\" if enough else \"refused\",\n                         reason=\"local_sufficient\" if enough else \"weak_evidence\")\n        target = \"draft\" if enough else \"rewrite\" if can_rewrite(s) else \"web\"\n        return self.event(\"grade\", source.reason, target, relevant=grading.relevant_count, grading=grading, source=source)\n\n    def rewrite(self, s: RagState):\n        if not can_rewrite(s):\n            return self.refuse(\"rewrite\", \"rewrite_credit_exhausted\")\n        proposal = rewrite_once(self.adapter, s[\"question\"], s[\"grading\"].relevant_hits)\n        count = s[\"rewrites\"] + 1\n        if proposal.query is None:\n            return self.event(\"rewrite\", \"rewrite_\" + proposal.status, \"web\", rewrites=count)\n        return self.event(\"rewrite\", \"rewrite_ok\", \"retrieve\", query=proposal.query, rewrites=count)\n\n    def web(self, s: RagState):\n        if s[\"web_gates\"] >= MAX_WEB_GATES:\n            return self.refuse(\"web\", \"web_gate_exhausted\")\n        source = guarded_search(s[\"question\"], s[\"source\"], self.open_search)\n        updates = dict(source=source, web_gates=s[\"web_gates\"]+1, web_calls=source.web_calls)\n        if source.status != \"web_evidence\":\n            return self.refuse(\"web\", source.reason, **updates)\n        return self.event(\"web\", \"permitted_web_candidates\", \"draft\", **updates)\n\n    def draft(self, s: RagState):\n        draft = generate_and_grade(self.adapter, s[\"question\"], s[\"source\"])\n        if draft.status in {\"grounded\", \"direct_valid\"}:\n            return self.event(\"draft\", draft.status, \"usefulness\", draft=draft)\n        if draft.status == \"invalid\" and can_regenerate(s):\n            return self.event(\"draft\", draft.reason, \"regenerate\", draft=draft)\n        reason = \"correction_budget_exhausted\" if draft.status == \"invalid\" else draft.reason\n        return self.refuse(\"draft\", reason, draft=draft)\n\n    def regenerate(self, s: RagState):\n        if not can_regenerate(s):\n            return self.refuse(\"regenerate\", \"correction_budget_exhausted\")\n        return self.event(\"regenerate\", \"regeneration_reserved\", \"draft\",\n                          regenerations=s[\"regenerations\"]+1, draft=None)\n",
      "highlight": [
        [
          103,
          107
        ]
      ],
      "goal": "Count regeneration as its own corrective action",
      "mentor": [
        "Regenerating uses the same selected evidence and original question, not a new retrieval query. Check both global and draft-specific caps before reserving the action and running the draft node."
      ],
      "check": "Is the initial draft counted as a regeneration?",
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
      "title": "Judge usefulness and share the remaining correction budget",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/nodes.py",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n\n    def route(self, s: RagState):\n        res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)\n        route = res.route.datasource\n        source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        if route == \"direct\":\n            source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)\n        target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]\n        return self.event(\"route\", res.reason, target, route=route, source=source)\n\n    def retrieve(self, s: RagState):\n        if s[\"retrievals\"] >= MAX_RETRIEVALS:\n            return self.refuse(\"retrieve\", \"retrieval_limit\")\n        count = s[\"retrievals\"] + 1\n        try:\n            if self.index is None:\n                self.index = build_index(self.chunks, self.embeddings)\n            search = retrieve(self.index, s[\"query\"], self.embeddings, self.adapter.settings)\n        except RetrievalError:\n            return self.refuse(\"retrieve\", \"retrieval_failed\", retrievals=count)\n        source = FallbackState(\"vectorstore\", s[\"source\"].routing_reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        return self.event(\"retrieve\", \"ok\", \"grade\", retrievals=count, search=search,\n                          grading=None, draft=None, source=source)\n\n    def grade(self, s: RagState):\n        try:\n            grading = grade_documents(self.adapter, s[\"question\"], s[\"search\"])\n        except (ValueError, RetrievalError):\n            return self.refuse(\"grade\", \"invalid_grade_input\")\n        if grading.status in {\"batch_invalid\", \"backend_error\"}:\n            return self.refuse(\"grade\", \"invalid_batch_grade\", grading=grading)\n        evidence = tuple(Evidence(h.id, \"local\", h.text, file=h.file, page=h.page, score=h.score)\n                         for h in grading.relevant_hits)\n        enough = grading.relevant_count >= MIN_RELEVANT\n        source = replace(s[\"source\"], local_status=\"sufficient\" if enough else \"weak_evidence\",\n                         local_evidence=evidence, status=\"local_evidence\" if enough else \"refused\",\n                         reason=\"local_sufficient\" if enough else \"weak_evidence\")\n        target = \"draft\" if enough else \"rewrite\" if can_rewrite(s) else \"web\"\n        return self.event(\"grade\", source.reason, target, relevant=grading.relevant_count, grading=grading, source=source)\n\n    def rewrite(self, s: RagState):\n        if not can_rewrite(s):\n            return self.refuse(\"rewrite\", \"rewrite_credit_exhausted\")\n        proposal = rewrite_once(self.adapter, s[\"question\"], s[\"grading\"].relevant_hits)\n        count = s[\"rewrites\"] + 1\n        if proposal.query is None:\n            return self.event(\"rewrite\", \"rewrite_\" + proposal.status, \"web\", rewrites=count)\n        return self.event(\"rewrite\", \"rewrite_ok\", \"retrieve\", query=proposal.query, rewrites=count)\n\n    def web(self, s: RagState):\n        if s[\"web_gates\"] >= MAX_WEB_GATES:\n            return self.refuse(\"web\", \"web_gate_exhausted\")\n        source = guarded_search(s[\"question\"], s[\"source\"], self.open_search)\n        updates = dict(source=source, web_gates=s[\"web_gates\"]+1, web_calls=source.web_calls)\n        if source.status != \"web_evidence\":\n            return self.refuse(\"web\", source.reason, **updates)\n        return self.event(\"web\", \"permitted_web_candidates\", \"draft\", **updates)\n\n    def draft(self, s: RagState):\n        draft = generate_and_grade(self.adapter, s[\"question\"], s[\"source\"])\n        if draft.status in {\"grounded\", \"direct_valid\"}:\n            return self.event(\"draft\", draft.status, \"usefulness\", draft=draft)\n        if draft.status == \"invalid\" and can_regenerate(s):\n            return self.event(\"draft\", draft.reason, \"regenerate\", draft=draft)\n        reason = \"correction_budget_exhausted\" if draft.status == \"invalid\" else draft.reason\n        return self.refuse(\"draft\", reason, draft=draft)\n\n    def regenerate(self, s: RagState):\n        if not can_regenerate(s):\n            return self.refuse(\"regenerate\", \"correction_budget_exhausted\")\n        return self.event(\"regenerate\", \"regeneration_reserved\", \"draft\",\n                          regenerations=s[\"regenerations\"]+1, draft=None)\n\n    def usefulness(self, s: RagState):\n        decision = grade_usefulness(self.adapter, s[\"draft\"], rewrite_credit=int(can_rewrite(s)))\n        count = s[\"rewrites\"] + decision.rewrite_attempts\n        if decision.status == \"useful\":\n            return self.event(\"usefulness\", \"useful_by_judge\", \"finish\", status=\"accepted\",\n                              reason=\"useful_by_judge\", answer=decision.answer, rewrites=count)\n        if decision.status == \"rewrite_ready\":\n            return self.event(\"usefulness\", \"unhelpful_rewrite_ready\", \"retrieve\", query=decision.rewritten_query, rewrites=count)\n",
      "highlight": [
        [
          109,
          116
        ]
      ],
      "goal": "Judge usefulness and share the remaining correction budget",
      "mentor": [
        "Invoke the actual prior separate usefulness grader using a credit derived from both limits. Record any actual rewrite attempt it makes and never accept an unhelpful candidate."
      ],
      "check": "What happens to an unhelpful grounded answer?",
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
      "title": "Handle negative and malformed usefulness and finalize",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/nodes.py",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n\n    def route(self, s: RagState):\n        res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)\n        route = res.route.datasource\n        source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        if route == \"direct\":\n            source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)\n        target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]\n        return self.event(\"route\", res.reason, target, route=route, source=source)\n\n    def retrieve(self, s: RagState):\n        if s[\"retrievals\"] >= MAX_RETRIEVALS:\n            return self.refuse(\"retrieve\", \"retrieval_limit\")\n        count = s[\"retrievals\"] + 1\n        try:\n            if self.index is None:\n                self.index = build_index(self.chunks, self.embeddings)\n            search = retrieve(self.index, s[\"query\"], self.embeddings, self.adapter.settings)\n        except RetrievalError:\n            return self.refuse(\"retrieve\", \"retrieval_failed\", retrievals=count)\n        source = FallbackState(\"vectorstore\", s[\"source\"].routing_reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        return self.event(\"retrieve\", \"ok\", \"grade\", retrievals=count, search=search,\n                          grading=None, draft=None, source=source)\n\n    def grade(self, s: RagState):\n        try:\n            grading = grade_documents(self.adapter, s[\"question\"], s[\"search\"])\n        except (ValueError, RetrievalError):\n            return self.refuse(\"grade\", \"invalid_grade_input\")\n        if grading.status in {\"batch_invalid\", \"backend_error\"}:\n            return self.refuse(\"grade\", \"invalid_batch_grade\", grading=grading)\n        evidence = tuple(Evidence(h.id, \"local\", h.text, file=h.file, page=h.page, score=h.score)\n                         for h in grading.relevant_hits)\n        enough = grading.relevant_count >= MIN_RELEVANT\n        source = replace(s[\"source\"], local_status=\"sufficient\" if enough else \"weak_evidence\",\n                         local_evidence=evidence, status=\"local_evidence\" if enough else \"refused\",\n                         reason=\"local_sufficient\" if enough else \"weak_evidence\")\n        target = \"draft\" if enough else \"rewrite\" if can_rewrite(s) else \"web\"\n        return self.event(\"grade\", source.reason, target, relevant=grading.relevant_count, grading=grading, source=source)\n\n    def rewrite(self, s: RagState):\n        if not can_rewrite(s):\n            return self.refuse(\"rewrite\", \"rewrite_credit_exhausted\")\n        proposal = rewrite_once(self.adapter, s[\"question\"], s[\"grading\"].relevant_hits)\n        count = s[\"rewrites\"] + 1\n        if proposal.query is None:\n            return self.event(\"rewrite\", \"rewrite_\" + proposal.status, \"web\", rewrites=count)\n        return self.event(\"rewrite\", \"rewrite_ok\", \"retrieve\", query=proposal.query, rewrites=count)\n\n    def web(self, s: RagState):\n        if s[\"web_gates\"] >= MAX_WEB_GATES:\n            return self.refuse(\"web\", \"web_gate_exhausted\")\n        source = guarded_search(s[\"question\"], s[\"source\"], self.open_search)\n        updates = dict(source=source, web_gates=s[\"web_gates\"]+1, web_calls=source.web_calls)\n        if source.status != \"web_evidence\":\n            return self.refuse(\"web\", source.reason, **updates)\n        return self.event(\"web\", \"permitted_web_candidates\", \"draft\", **updates)\n\n    def draft(self, s: RagState):\n        draft = generate_and_grade(self.adapter, s[\"question\"], s[\"source\"])\n        if draft.status in {\"grounded\", \"direct_valid\"}:\n            return self.event(\"draft\", draft.status, \"usefulness\", draft=draft)\n        if draft.status == \"invalid\" and can_regenerate(s):\n            return self.event(\"draft\", draft.reason, \"regenerate\", draft=draft)\n        reason = \"correction_budget_exhausted\" if draft.status == \"invalid\" else draft.reason\n        return self.refuse(\"draft\", reason, draft=draft)\n\n    def regenerate(self, s: RagState):\n        if not can_regenerate(s):\n            return self.refuse(\"regenerate\", \"correction_budget_exhausted\")\n        return self.event(\"regenerate\", \"regeneration_reserved\", \"draft\",\n                          regenerations=s[\"regenerations\"]+1, draft=None)\n\n    def usefulness(self, s: RagState):\n        decision = grade_usefulness(self.adapter, s[\"draft\"], rewrite_credit=int(can_rewrite(s)))\n        count = s[\"rewrites\"] + decision.rewrite_attempts\n        if decision.status == \"useful\":\n            return self.event(\"usefulness\", \"useful_by_judge\", \"finish\", status=\"accepted\",\n                              reason=\"useful_by_judge\", answer=decision.answer, rewrites=count)\n        if decision.status == \"rewrite_ready\":\n            return self.event(\"usefulness\", \"unhelpful_rewrite_ready\", \"retrieve\", query=decision.rewritten_query, rewrites=count)\n        return self.refuse(\"usefulness\", decision.reason, rewrites=count)\n\n    def finish(self, s: RagState):\n        return self.event(\"finish\", s[\"status\"], \"end\")\n",
      "highlight": [
        [
          117,
          120
        ]
      ],
      "goal": "Handle negative and malformed usefulness and finalize",
      "mentor": [
        "A failed or malformed usefulness decision must have no final answer. The finish node records the controlled terminal outcome without exposing private intermediate model text."
      ],
      "check": "Why record a finish event?",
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
      "title": "Create LangGraph wiring and execution",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/graph.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create LangGraph wiring and execution",
      "mentor": [
        "The node functions now implement actual prior operations and return allowed next-node names. Assemble them in the genuine StateGraph and project only safe report fields."
      ],
      "check": "What distinguishes a StateGraph from a loop drawn in a diagram?",
      "links": [
        46
      ],
      "command": "touch src/adaptive_rag_graph/graph.py",
      "output": "Expected: empty src/adaptive_rag_graph/graph.py created.",
      "focus": null,
      "eventId": "file:src/adaptive_rag_graph/graph.py"
    },
    {
      "id": 48,
      "title": "Import actual graph and guard interfaces",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/graph.py",
      "snapshot": "from dataclasses import asdict\nfrom time import perf_counter\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import BudgetedAdapter, ModelLimitReached\nfrom .nodes import Nodes\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT, RagState, TraceEvent, initial_state\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import actual graph and guard interfaces",
      "mentor": [
        "Import the pinned framework, recursion exception and tracing control. Explicitly disable external tracing because internal state may contain private queries and evidence, even though our report excludes them."
      ],
      "check": "Why disable external tracing?",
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
      "title": "Declare explicit allowed outgoing edges",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/graph.py",
      "snapshot": "from dataclasses import asdict\nfrom time import perf_counter\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import BudgetedAdapter, ModelLimitReached\nfrom .nodes import Nodes\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT, RagState, TraceEvent, initial_state\n\n\nEDGES = {\n    \"route\": (\"retrieve\", \"web\", \"draft\"),\n    \"retrieve\": (\"grade\", \"finish\"),\n    \"grade\": (\"draft\", \"rewrite\", \"web\", \"finish\"),\n    \"rewrite\": (\"retrieve\", \"web\", \"finish\"),\n    \"web\": (\"draft\", \"finish\"),\n    \"draft\": (\"usefulness\", \"regenerate\", \"finish\"),\n",
      "highlight": [
        [
          11,
          17
        ]
      ],
      "goal": "Declare explicit allowed outgoing edges",
      "mentor": [
        "Instead of arbitrary model-selected node names, list every allowed transition in code. This edge map becomes the sole routing surface used by the genuine graph engine."
      ],
      "check": "Can generated text select an arbitrary new graph node?",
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
      "title": "Complete correction and terminal edges",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/graph.py",
      "snapshot": "from dataclasses import asdict\nfrom time import perf_counter\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import BudgetedAdapter, ModelLimitReached\nfrom .nodes import Nodes\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT, RagState, TraceEvent, initial_state\n\n\nEDGES = {\n    \"route\": (\"retrieve\", \"web\", \"draft\"),\n    \"retrieve\": (\"grade\", \"finish\"),\n    \"grade\": (\"draft\", \"rewrite\", \"web\", \"finish\"),\n    \"rewrite\": (\"retrieve\", \"web\", \"finish\"),\n    \"web\": (\"draft\", \"finish\"),\n    \"draft\": (\"usefulness\", \"regenerate\", \"finish\"),\n    \"regenerate\": (\"draft\", \"finish\"),\n    \"usefulness\": (\"retrieve\", \"finish\"),\n}\n",
      "highlight": [
        [
          18,
          20
        ]
      ],
      "goal": "Complete correction and terminal edges",
      "mentor": [
        "The correction loop returns only to drafting or retrieval. Finish is the sole normal terminal node, while the framework’s recursion and model budget guards can stop execution safely."
      ],
      "check": "What edge implements a usefulness rewrite handoff?",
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
      "title": "Compile a genuine typed StateGraph",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/graph.py",
      "snapshot": "from dataclasses import asdict\nfrom time import perf_counter\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import BudgetedAdapter, ModelLimitReached\nfrom .nodes import Nodes\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT, RagState, TraceEvent, initial_state\n\n\nEDGES = {\n    \"route\": (\"retrieve\", \"web\", \"draft\"),\n    \"retrieve\": (\"grade\", \"finish\"),\n    \"grade\": (\"draft\", \"rewrite\", \"web\", \"finish\"),\n    \"rewrite\": (\"retrieve\", \"web\", \"finish\"),\n    \"web\": (\"draft\", \"finish\"),\n    \"draft\": (\"usefulness\", \"regenerate\", \"finish\"),\n    \"regenerate\": (\"draft\", \"finish\"),\n    \"usefulness\": (\"retrieve\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(RagState)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda state: state[\"next_node\"], {t:t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"route\")\n    builder.add_edge(\"finish\", END)\n",
      "highlight": [
        [
          23,
          30
        ]
      ],
      "goal": "Compile a genuine typed StateGraph",
      "mentor": [
        "Register each actual node method on the typed state builder. Use explicit conditional path maps, the start edge and final end edge so the framework executes the declared topology."
      ],
      "check": "Where does the graph begin?",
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
      "title": "Return the compiled executable graph",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/graph.py",
      "snapshot": "from dataclasses import asdict\nfrom time import perf_counter\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import BudgetedAdapter, ModelLimitReached\nfrom .nodes import Nodes\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT, RagState, TraceEvent, initial_state\n\n\nEDGES = {\n    \"route\": (\"retrieve\", \"web\", \"draft\"),\n    \"retrieve\": (\"grade\", \"finish\"),\n    \"grade\": (\"draft\", \"rewrite\", \"web\", \"finish\"),\n    \"rewrite\": (\"retrieve\", \"web\", \"finish\"),\n    \"web\": (\"draft\", \"finish\"),\n    \"draft\": (\"usefulness\", \"regenerate\", \"finish\"),\n    \"regenerate\": (\"draft\", \"finish\"),\n    \"usefulness\": (\"retrieve\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(RagState)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda state: state[\"next_node\"], {t:t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"route\")\n    builder.add_edge(\"finish\", END)\n    return builder.compile()\n",
      "highlight": [
        [
          31,
          31
        ]
      ],
      "goal": "Return the compiled executable graph",
      "mentor": [
        "Compile the registered nodes and conditional transitions into a runnable LangGraph application. Execution will stream completed state values rather than fabricating a node path from expected labels."
      ],
      "check": "Does the compiled graph guarantee semantic correctness?",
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
      "title": "Project only safe metadata and accepted answer",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/graph.py",
      "snapshot": "from dataclasses import asdict\nfrom time import perf_counter\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import BudgetedAdapter, ModelLimitReached\nfrom .nodes import Nodes\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT, RagState, TraceEvent, initial_state\n\n\nEDGES = {\n    \"route\": (\"retrieve\", \"web\", \"draft\"),\n    \"retrieve\": (\"grade\", \"finish\"),\n    \"grade\": (\"draft\", \"rewrite\", \"web\", \"finish\"),\n    \"rewrite\": (\"retrieve\", \"web\", \"finish\"),\n    \"web\": (\"draft\", \"finish\"),\n    \"draft\": (\"usefulness\", \"regenerate\", \"finish\"),\n    \"regenerate\": (\"draft\", \"finish\"),\n    \"usefulness\": (\"retrieve\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(RagState)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda state: state[\"next_node\"], {t:t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"route\")\n    builder.add_edge(\"finish\", END)\n    return builder.compile()\n\n\ndef report(state: RagState, adapter: BudgetedAdapter, elapsed: float) -> dict:\n    return dict(status=state[\"status\"], reason=state[\"reason\"], answer=state[\"answer\"],\n                route=state[\"route\"], backend=adapter.settings.backend, model_calls=adapter.calls,\n                elapsed_ms=round(elapsed*1000, 3), search_rewrites=state[\"rewrites\"],\n                draft_regenerations=state[\"regenerations\"], corrections=state[\"rewrites\"]+state[\"regenerations\"],\n                retrieval_attempts=state[\"retrievals\"], web_gate_entries=state[\"web_gates\"], web_calls=state[\"web_calls\"],\n                correction_applied=bool(state[\"rewrites\"]+state[\"regenerations\"]), trace=[asdict(t) for t in state[\"trace\"]])\n",
      "highlight": [
        [
          34,
          40
        ]
      ],
      "goal": "Project only safe metadata and accepted answer",
      "mentor": [
        "Keep private graph fields out of the report. Include accepted output intentionally, controlled reason, initial route, backend, actual elapsed time, independent model attempts and bounded correction counters."
      ],
      "check": "Does the trace contain the original question or retrieved text?",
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
      "title": "Validate run inputs and trusted guard settings",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/graph.py",
      "snapshot": "from dataclasses import asdict\nfrom time import perf_counter\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import BudgetedAdapter, ModelLimitReached\nfrom .nodes import Nodes\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT, RagState, TraceEvent, initial_state\n\n\nEDGES = {\n    \"route\": (\"retrieve\", \"web\", \"draft\"),\n    \"retrieve\": (\"grade\", \"finish\"),\n    \"grade\": (\"draft\", \"rewrite\", \"web\", \"finish\"),\n    \"rewrite\": (\"retrieve\", \"web\", \"finish\"),\n    \"web\": (\"draft\", \"finish\"),\n    \"draft\": (\"usefulness\", \"regenerate\", \"finish\"),\n    \"regenerate\": (\"draft\", \"finish\"),\n    \"usefulness\": (\"retrieve\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(RagState)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda state: state[\"next_node\"], {t:t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"route\")\n    builder.add_edge(\"finish\", END)\n    return builder.compile()\n\n\ndef report(state: RagState, adapter: BudgetedAdapter, elapsed: float) -> dict:\n    return dict(status=state[\"status\"], reason=state[\"reason\"], answer=state[\"answer\"],\n                route=state[\"route\"], backend=adapter.settings.backend, model_calls=adapter.calls,\n                elapsed_ms=round(elapsed*1000, 3), search_rewrites=state[\"rewrites\"],\n                draft_regenerations=state[\"regenerations\"], corrections=state[\"rewrites\"]+state[\"regenerations\"],\n                retrieval_attempts=state[\"retrievals\"], web_gate_entries=state[\"web_gates\"], web_calls=state[\"web_calls\"],\n                correction_applied=bool(state[\"rewrites\"]+state[\"regenerations\"]), trace=[asdict(t) for t in state[\"trace\"]])\n\n\ndef run_graph(question, chunks, adapter, embeddings, open_search, *, allow_web=False,\n              recursion_limit=RECURSION_LIMIT, model_limit=MAX_MODEL_CALLS):\n    if not isinstance(question, str) or not question.strip() or len(question) > 4000 or type(allow_web) is not bool:\n        raise ValueError(\"invalid_input\")\n    if type(recursion_limit) is not int or not 1 <= recursion_limit <= RECURSION_LIMIT:\n        raise ValueError(\"invalid_recursion_limit\")\n    if type(model_limit) is not int or not 1 <= model_limit <= MAX_MODEL_CALLS:\n        raise ValueError(\"invalid_model_limit\")\n",
      "highlight": [
        [
          43,
          50
        ]
      ],
      "goal": "Validate run inputs and trusted guard settings",
      "mentor": [
        "Accept only a bounded nonempty original question and exact Boolean web permission. Permit smaller trusted caps for safety tests, but never higher values than the fixed defaults."
      ],
      "check": "Can a caller raise the caps above the fixed maximum?",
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
      "title": "Stream actual completed graph states with tracing disabled",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/graph.py",
      "snapshot": "from dataclasses import asdict\nfrom time import perf_counter\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import BudgetedAdapter, ModelLimitReached\nfrom .nodes import Nodes\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT, RagState, TraceEvent, initial_state\n\n\nEDGES = {\n    \"route\": (\"retrieve\", \"web\", \"draft\"),\n    \"retrieve\": (\"grade\", \"finish\"),\n    \"grade\": (\"draft\", \"rewrite\", \"web\", \"finish\"),\n    \"rewrite\": (\"retrieve\", \"web\", \"finish\"),\n    \"web\": (\"draft\", \"finish\"),\n    \"draft\": (\"usefulness\", \"regenerate\", \"finish\"),\n    \"regenerate\": (\"draft\", \"finish\"),\n    \"usefulness\": (\"retrieve\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(RagState)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda state: state[\"next_node\"], {t:t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"route\")\n    builder.add_edge(\"finish\", END)\n    return builder.compile()\n\n\ndef report(state: RagState, adapter: BudgetedAdapter, elapsed: float) -> dict:\n    return dict(status=state[\"status\"], reason=state[\"reason\"], answer=state[\"answer\"],\n                route=state[\"route\"], backend=adapter.settings.backend, model_calls=adapter.calls,\n                elapsed_ms=round(elapsed*1000, 3), search_rewrites=state[\"rewrites\"],\n                draft_regenerations=state[\"regenerations\"], corrections=state[\"rewrites\"]+state[\"regenerations\"],\n                retrieval_attempts=state[\"retrievals\"], web_gate_entries=state[\"web_gates\"], web_calls=state[\"web_calls\"],\n                correction_applied=bool(state[\"rewrites\"]+state[\"regenerations\"]), trace=[asdict(t) for t in state[\"trace\"]])\n\n\ndef run_graph(question, chunks, adapter, embeddings, open_search, *, allow_web=False,\n              recursion_limit=RECURSION_LIMIT, model_limit=MAX_MODEL_CALLS):\n    if not isinstance(question, str) or not question.strip() or len(question) > 4000 or type(allow_web) is not bool:\n        raise ValueError(\"invalid_input\")\n    if type(recursion_limit) is not int or not 1 <= recursion_limit <= RECURSION_LIMIT:\n        raise ValueError(\"invalid_recursion_limit\")\n    if type(model_limit) is not int or not 1 <= model_limit <= MAX_MODEL_CALLS:\n        raise ValueError(\"invalid_model_limit\")\n    start = perf_counter()\n    bounded = BudgetedAdapter(adapter, model_limit)\n    state = initial_state(question)\n    graph = build_graph(Nodes(bounded, chunks, embeddings, open_search, allow_web))\n    try:\n        with tracing_context(enabled=False):\n            for state in graph.stream(state, config={\"recursion_limit\":recursion_limit}, stream_mode=\"values\"):\n                pass\n",
      "highlight": [
        [
          51,
          58
        ]
      ],
      "goal": "Stream actual completed graph states with tracing disabled",
      "mentor": [
        "Start a fresh counter and state, measure elapsed execution time, and stream actual completed values under the recursion limit. Disable external LangSmith tracing around graph execution."
      ],
      "check": "Why stream state instead of guessing the executed path?",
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
      "title": "Fail closed on framework or model-budget exhaustion",
      "phase": "Graph nodes and edges",
      "path": "src/adaptive_rag_graph/graph.py",
      "snapshot": "from dataclasses import asdict\nfrom time import perf_counter\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import BudgetedAdapter, ModelLimitReached\nfrom .nodes import Nodes\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT, RagState, TraceEvent, initial_state\n\n\nEDGES = {\n    \"route\": (\"retrieve\", \"web\", \"draft\"),\n    \"retrieve\": (\"grade\", \"finish\"),\n    \"grade\": (\"draft\", \"rewrite\", \"web\", \"finish\"),\n    \"rewrite\": (\"retrieve\", \"web\", \"finish\"),\n    \"web\": (\"draft\", \"finish\"),\n    \"draft\": (\"usefulness\", \"regenerate\", \"finish\"),\n    \"regenerate\": (\"draft\", \"finish\"),\n    \"usefulness\": (\"retrieve\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(RagState)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda state: state[\"next_node\"], {t:t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"route\")\n    builder.add_edge(\"finish\", END)\n    return builder.compile()\n\n\ndef report(state: RagState, adapter: BudgetedAdapter, elapsed: float) -> dict:\n    return dict(status=state[\"status\"], reason=state[\"reason\"], answer=state[\"answer\"],\n                route=state[\"route\"], backend=adapter.settings.backend, model_calls=adapter.calls,\n                elapsed_ms=round(elapsed*1000, 3), search_rewrites=state[\"rewrites\"],\n                draft_regenerations=state[\"regenerations\"], corrections=state[\"rewrites\"]+state[\"regenerations\"],\n                retrieval_attempts=state[\"retrievals\"], web_gate_entries=state[\"web_gates\"], web_calls=state[\"web_calls\"],\n                correction_applied=bool(state[\"rewrites\"]+state[\"regenerations\"]), trace=[asdict(t) for t in state[\"trace\"]])\n\n\ndef run_graph(question, chunks, adapter, embeddings, open_search, *, allow_web=False,\n              recursion_limit=RECURSION_LIMIT, model_limit=MAX_MODEL_CALLS):\n    if not isinstance(question, str) or not question.strip() or len(question) > 4000 or type(allow_web) is not bool:\n        raise ValueError(\"invalid_input\")\n    if type(recursion_limit) is not int or not 1 <= recursion_limit <= RECURSION_LIMIT:\n        raise ValueError(\"invalid_recursion_limit\")\n    if type(model_limit) is not int or not 1 <= model_limit <= MAX_MODEL_CALLS:\n        raise ValueError(\"invalid_model_limit\")\n    start = perf_counter()\n    bounded = BudgetedAdapter(adapter, model_limit)\n    state = initial_state(question)\n    graph = build_graph(Nodes(bounded, chunks, embeddings, open_search, allow_web))\n    try:\n        with tracing_context(enabled=False):\n            for state in graph.stream(state, config={\"recursion_limit\":recursion_limit}, stream_mode=\"values\"):\n                pass\n    except (GraphRecursionError, ModelLimitReached) as exc:\n        reason = \"recursion_limit\" if isinstance(exc, GraphRecursionError) else \"model_call_limit\"\n        state = dict(state, status=\"refused\", reason=reason, answer=None,\n                     trace=state[\"trace\"]+[TraceEvent(\"guard\", reason, bounded.calls)])\n    return report(state, bounded, perf_counter()-start)\n",
      "highlight": [
        [
          59,
          63
        ]
      ],
      "goal": "Fail closed on framework or model-budget exhaustion",
      "mentor": [
        "The framework recursion exception and independent model cap must never return an accepted partial draft. Preserve the last completed trace and append an explicit guard event."
      ],
      "check": "What happens when a guard stops execution?",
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
      "title": "Create independent queued model responses",
      "phase": "Execution and fixtures",
      "path": "src/adaptive_rag_graph/fixture.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create independent queued model responses",
      "mentor": [
        "A multi-step graph needs separate responses for repeated operations. Build a fixture client that consumes independent stage queues in actual invocation order and records the payloads."
      ],
      "check": "Why use response queues instead of one static reply?",
      "links": [
        56
      ],
      "command": "touch src/adaptive_rag_graph/fixture.py",
      "output": "Expected: empty src/adaptive_rag_graph/fixture.py created.",
      "focus": null,
      "eventId": "file:src/adaptive_rag_graph/fixture.py"
    },
    {
      "id": 58,
      "title": "Import strict fixture and real adapter tools",
      "phase": "Execution and fixtures",
      "path": "src/adaptive_rag_graph/fixture.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n",
      "highlight": [
        [
          1,
          6
        ]
      ],
      "goal": "Import strict fixture and real adapter tools",
      "mentor": [
        "Use the earlier duplicate-key JSON helper and genuine response object with the actual adapter. The controlled client records real serialized inputs and returns independent model replies."
      ],
      "check": "Does the fixture replace the real node functions?",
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
      "title": "Validate exact fixture shape and identity",
      "phase": "Execution and fixtures",
      "path": "src/adaptive_rag_graph/fixture.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n\n\ndef load_cases(path: Path) -> dict:\n    cases = {}\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line, object_pairs_hook=unique_keys)\n        if not isinstance(row, dict) or set(row) != {\"id\",\"question\",\"replies\"}:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"id\"], str) or not row[\"id\"].strip() or row[\"id\"] in cases:\n",
      "highlight": [
        [
          9,
          15
        ]
      ],
      "goal": "Validate exact fixture shape and identity",
      "mentor": [
        "Read independent newline-delimited cases with an ID, original question and response queues. Reject additional fields and duplicate IDs so fixture selection cannot accidentally use ambiguous records."
      ],
      "check": "Does each fixture case need a unique identifier?",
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
      "title": "Require stage response queues",
      "phase": "Execution and fixtures",
      "path": "src/adaptive_rag_graph/fixture.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n\n\ndef load_cases(path: Path) -> dict:\n    cases = {}\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line, object_pairs_hook=unique_keys)\n        if not isinstance(row, dict) or set(row) != {\"id\",\"question\",\"replies\"}:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"id\"], str) or not row[\"id\"].strip() or row[\"id\"] in cases:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"question\"], str) or not row[\"question\"].strip():\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"replies\"], dict) or not all(isinstance(v,list) for v in row[\"replies\"].values()):\n            raise ValueError(\"invalid_fixture\")\n        if set(row[\"replies\"]) - {\"route\",\"grade\",\"rewrite\",\"draft\",\"grounding\",\"direct\",\"direct_judge\",\"usefulness\"}:\n            raise ValueError(\"invalid_fixture\")\n        cases[row[\"id\"]] = row\n",
      "highlight": [
        [
          16,
          23
        ]
      ],
      "goal": "Require stage response queues",
      "mentor": [
        "Validate the original question and ensure the replies object contains lists keyed by recognized operation names. Deliberately malformed individual replies remain valid test inputs for rejection paths."
      ],
      "check": "Why allow invalid JSON strings inside queues?",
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
      "title": "Return nonempty fixture table and independent queues",
      "phase": "Execution and fixtures",
      "path": "src/adaptive_rag_graph/fixture.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n\n\ndef load_cases(path: Path) -> dict:\n    cases = {}\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line, object_pairs_hook=unique_keys)\n        if not isinstance(row, dict) or set(row) != {\"id\",\"question\",\"replies\"}:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"id\"], str) or not row[\"id\"].strip() or row[\"id\"] in cases:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"question\"], str) or not row[\"question\"].strip():\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"replies\"], dict) or not all(isinstance(v,list) for v in row[\"replies\"].values()):\n            raise ValueError(\"invalid_fixture\")\n        if set(row[\"replies\"]) - {\"route\",\"grade\",\"rewrite\",\"draft\",\"grounding\",\"direct\",\"direct_judge\",\"usefulness\"}:\n            raise ValueError(\"invalid_fixture\")\n        cases[row[\"id\"]] = row\n    if not cases:\n        raise ValueError(\"invalid_fixture\")\n    return cases\n\nclass ScenarioClient:\n    def __init__(self, case):\n        self.replies = {k:list(v) for k,v in case[\"replies\"].items()}\n        self.requests = []\n",
      "highlight": [
        [
          24,
          31
        ]
      ],
      "goal": "Return nonempty fixture table and independent queues",
      "mentor": [
        "Keep each run’s response queues independent of others. Copy each list before consumption so repeated tests and CLI runs cannot mutate the original shared scenario data."
      ],
      "check": "Why copy each response queue?",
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
      "title": "Recognize actual existing prompt markers",
      "phase": "Execution and fixtures",
      "path": "src/adaptive_rag_graph/fixture.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n\n\ndef load_cases(path: Path) -> dict:\n    cases = {}\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line, object_pairs_hook=unique_keys)\n        if not isinstance(row, dict) or set(row) != {\"id\",\"question\",\"replies\"}:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"id\"], str) or not row[\"id\"].strip() or row[\"id\"] in cases:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"question\"], str) or not row[\"question\"].strip():\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"replies\"], dict) or not all(isinstance(v,list) for v in row[\"replies\"].values()):\n            raise ValueError(\"invalid_fixture\")\n        if set(row[\"replies\"]) - {\"route\",\"grade\",\"rewrite\",\"draft\",\"grounding\",\"direct\",\"direct_judge\",\"usefulness\"}:\n            raise ValueError(\"invalid_fixture\")\n        cases[row[\"id\"]] = row\n    if not cases:\n        raise ValueError(\"invalid_fixture\")\n    return cases\n\nclass ScenarioClient:\n    def __init__(self, case):\n        self.replies = {k:list(v) for k,v in case[\"replies\"].items()}\n        self.requests = []\n\n    def invoke(self, messages):\n        text = messages[-1][1]\n        if \"\\nREWRITE_JSON\\n\" in text:\n            kind, data = \"rewrite\", json.loads(text.split(\"\\nREWRITE_JSON\\n\",1)[1])\n        elif \"\\nTASK_JSON\\n\" in text:\n            data = json.loads(text.split(\"\\nTASK_JSON\\n\",1)[1])\n            kind = data[\"kind\"]\n",
      "highlight": [
        [
          33,
          39
        ]
      ],
      "goal": "Recognize actual existing prompt markers",
      "mentor": [
        "The prior rewriter, draft and router use different structured delimiters. Determine the real operation from its serialized payload, enabling a single adapter for all earlier stages."
      ],
      "check": "Which prior prompt marker identifies rewriting?",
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
      "title": "Select routing or batch grading and record actual requests",
      "phase": "Execution and fixtures",
      "path": "src/adaptive_rag_graph/fixture.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n\n\ndef load_cases(path: Path) -> dict:\n    cases = {}\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line, object_pairs_hook=unique_keys)\n        if not isinstance(row, dict) or set(row) != {\"id\",\"question\",\"replies\"}:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"id\"], str) or not row[\"id\"].strip() or row[\"id\"] in cases:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"question\"], str) or not row[\"question\"].strip():\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"replies\"], dict) or not all(isinstance(v,list) for v in row[\"replies\"].values()):\n            raise ValueError(\"invalid_fixture\")\n        if set(row[\"replies\"]) - {\"route\",\"grade\",\"rewrite\",\"draft\",\"grounding\",\"direct\",\"direct_judge\",\"usefulness\"}:\n            raise ValueError(\"invalid_fixture\")\n        cases[row[\"id\"]] = row\n    if not cases:\n        raise ValueError(\"invalid_fixture\")\n    return cases\n\nclass ScenarioClient:\n    def __init__(self, case):\n        self.replies = {k:list(v) for k,v in case[\"replies\"].items()}\n        self.requests = []\n\n    def invoke(self, messages):\n        text = messages[-1][1]\n        if \"\\nREWRITE_JSON\\n\" in text:\n            kind, data = \"rewrite\", json.loads(text.split(\"\\nREWRITE_JSON\\n\",1)[1])\n        elif \"\\nTASK_JSON\\n\" in text:\n            data = json.loads(text.split(\"\\nTASK_JSON\\n\",1)[1])\n            kind = data[\"kind\"]\n        else:\n            data = json.loads(text.split(\"\\nINPUT_JSON\\n\",1)[1])\n            kind = \"grade\" if \"documents\" in data else \"route\"\n        self.requests.append({\"kind\":kind, **data})\n        queue = self.replies.get(kind, [])\n        if not queue:\n            raise RuntimeError(\"unexpected_fixture_call\")\n        reply = queue.pop(0)\n",
      "highlight": [
        [
          40,
          47
        ]
      ],
      "goal": "Select routing or batch grading and record actual requests",
      "mentor": [
        "The prior router and relevance grader share a delimiter but include different structured fields. Distinguish them by the actual payload, then consume exactly one scripted response."
      ],
      "check": "What indicates the relevance grader was called?",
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
      "title": "Build batch labels for the actual retrieved IDs",
      "phase": "Execution and fixtures",
      "path": "src/adaptive_rag_graph/fixture.py",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n\n\ndef load_cases(path: Path) -> dict:\n    cases = {}\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line, object_pairs_hook=unique_keys)\n        if not isinstance(row, dict) or set(row) != {\"id\",\"question\",\"replies\"}:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"id\"], str) or not row[\"id\"].strip() or row[\"id\"] in cases:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"question\"], str) or not row[\"question\"].strip():\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"replies\"], dict) or not all(isinstance(v,list) for v in row[\"replies\"].values()):\n            raise ValueError(\"invalid_fixture\")\n        if set(row[\"replies\"]) - {\"route\",\"grade\",\"rewrite\",\"draft\",\"grounding\",\"direct\",\"direct_judge\",\"usefulness\"}:\n            raise ValueError(\"invalid_fixture\")\n        cases[row[\"id\"]] = row\n    if not cases:\n        raise ValueError(\"invalid_fixture\")\n    return cases\n\nclass ScenarioClient:\n    def __init__(self, case):\n        self.replies = {k:list(v) for k,v in case[\"replies\"].items()}\n        self.requests = []\n\n    def invoke(self, messages):\n        text = messages[-1][1]\n        if \"\\nREWRITE_JSON\\n\" in text:\n            kind, data = \"rewrite\", json.loads(text.split(\"\\nREWRITE_JSON\\n\",1)[1])\n        elif \"\\nTASK_JSON\\n\" in text:\n            data = json.loads(text.split(\"\\nTASK_JSON\\n\",1)[1])\n            kind = data[\"kind\"]\n        else:\n            data = json.loads(text.split(\"\\nINPUT_JSON\\n\",1)[1])\n            kind = \"grade\" if \"documents\" in data else \"route\"\n        self.requests.append({\"kind\":kind, **data})\n        queue = self.replies.get(kind, [])\n        if not queue:\n            raise RuntimeError(\"unexpected_fixture_call\")\n        reply = queue.pop(0)\n        if kind == \"grade\" and isinstance(reply,list):\n            reply = {\"grades\":[{\"id\":d[\"id\"],\"relevant\":d[\"id\"] in reply} for d in data[\"documents\"]]}\n        return AIMessage(content=reply if isinstance(reply,str) else json.dumps(reply))\n\ndef fixture_adapter(case) -> Adapter:\n    return Adapter(load_settings(), ScenarioClient(case), \"fixture\")\n",
      "highlight": [
        [
          48,
          53
        ]
      ],
      "goal": "Build batch labels for the actual retrieved IDs",
      "mentor": [
        "For a fixture relevance label list generate one structured Boolean grade per actual retrieved document, preserving exact IDs. Other controlled responses are returned exactly as authored."
      ],
      "check": "Are the retrieved documents fictional graph results?",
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
      "title": "Create independent branch scenarios",
      "phase": "Execution and fixtures",
      "path": "fixtures/cases.jsonl",
      "snapshot": "",
      "highlight": [],
      "goal": "Create independent branch scenarios",
      "mentor": [
        "Author response sequences for successful, corrective, exhausted, permission-gated and direct routes. Each scenario is a distinct fixture that drives actual model calls rather than declaring the graph path."
      ],
      "check": "How are graph paths determined?",
      "links": [
        64
      ],
      "command": "touch fixtures/cases.jsonl",
      "output": "Expected: empty fixtures/cases.jsonl created.",
      "focus": null,
      "eventId": "file:fixtures/cases.jsonl"
    },
    {
      "id": 66,
      "title": "Label initial success and grounding regeneration",
      "phase": "Execution and fixtures",
      "path": "fixtures/cases.jsonl",
      "snapshot": "{\"id\": \"A01\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A02\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A03\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A04\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Label initial success and grounding regeneration",
      "mentor": [
        "Provide independent successful grading and candidate judgments, plus weak local recovery and unsupported claims. Sequential responses let the actual graph choose recovery or stop after exhaustion."
      ],
      "check": "Which case exercises two regeneration actions?",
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
      "title": "Label mixed correction and unhelpful answer cases",
      "phase": "Execution and fixtures",
      "path": "fixtures/cases.jsonl",
      "snapshot": "{\"id\": \"A01\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A02\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A03\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A04\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}\n{\"id\": \"A05\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}\n{\"id\": \"A06\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E1\", \"E2\", \"E8\"], [\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}, {\"useful\": true, \"reason\": \"Answers the original task.\"}], \"rewrite\": [{\"query\": \"index key mapping fast lookup narrow query relevant records\"}]}}\n{\"id\": \"A07\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}]}}\n{\"id\": \"A08\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}]}}\n",
      "highlight": [
        [
          5,
          8
        ]
      ],
      "goal": "Label mixed correction and unhelpful answer cases",
      "mentor": [
        "Mix search rewriting and failed drafting to test their shared budget. Include a supported off-topic answer, an already spent rewrite credit and explicit web recommendation."
      ],
      "check": "Why is A05 limited to one regeneration?",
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
      "title": "Label web and source-free direct outcomes",
      "phase": "Execution and fixtures",
      "path": "fixtures/cases.jsonl",
      "snapshot": "{\"id\": \"A01\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A02\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A03\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A04\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}\n{\"id\": \"A05\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}\n{\"id\": \"A06\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E1\", \"E2\", \"E8\"], [\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}, {\"useful\": true, \"reason\": \"Answers the original task.\"}], \"rewrite\": [{\"query\": \"index key mapping fast lookup narrow query relevant records\"}]}}\n{\"id\": \"A07\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}]}}\n{\"id\": \"A08\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}]}}\n{\"id\": \"A09\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}], \"draft\": [{\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A10\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"LOCAL RETRIEVAL\"}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A11\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"LOCAL RETRIEVAL\"}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}]}}\n{\"id\": \"A12\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"WRONG\"}]}}\n",
      "highlight": [
        [
          9,
          12
        ]
      ],
      "goal": "Label web and source-free direct outcomes",
      "mentor": [
        "Add permitted web support and three separate direct task paths. Direct transformations require no local evidence and should never enter a factual rewrite or regeneration loop."
      ],
      "check": "How is direct validation different from evidence grounding?",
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
      "title": "Label weak fallback and malformed judge cases",
      "phase": "Execution and fixtures",
      "path": "fixtures/cases.jsonl",
      "snapshot": "{\"id\": \"A01\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A02\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A03\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A04\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}\n{\"id\": \"A05\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}\n{\"id\": \"A06\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E1\", \"E2\", \"E8\"], [\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}, {\"useful\": true, \"reason\": \"Answers the original task.\"}], \"rewrite\": [{\"query\": \"index key mapping fast lookup narrow query relevant records\"}]}}\n{\"id\": \"A07\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}]}}\n{\"id\": \"A08\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}]}}\n{\"id\": \"A09\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}], \"draft\": [{\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A10\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"LOCAL RETRIEVAL\"}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A11\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"LOCAL RETRIEVAL\"}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}]}}\n{\"id\": \"A12\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"WRONG\"}]}}\n{\"id\": \"A13\", \"question\": \"Which backup protects data from power outages?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[], []], \"rewrite\": [{\"query\": \"backup for power outages\"}]}}\n{\"id\": \"A14\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[], []], \"rewrite\": [{\"query\": \"index vector query\"}], \"draft\": [{\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A15\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [\"not JSON\"]}}\n{\"id\": \"A16\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": \"yes\", \"reason\": \"invalid\"}]}}\n",
      "highlight": [
        [
          13,
          16
        ]
      ],
      "goal": "Label weak fallback and malformed judge cases",
      "mentor": [
        "Persistent weak evidence may reach the permission gate once after rewriting. Invalid batch or usefulness model outputs are distinct refusal cases and cannot fabricate accepted results."
      ],
      "check": "What separates a weak grade from a malformed grade?",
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
      "title": "Label invalid rewrite, repeated web guard and abstention",
      "phase": "Execution and fixtures",
      "path": "fixtures/cases.jsonl",
      "snapshot": "{\"id\": \"A01\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A02\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A03\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A04\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}\n{\"id\": \"A05\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}\n{\"id\": \"A06\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E1\", \"E2\", \"E8\"], [\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}, {\"useful\": true, \"reason\": \"Answers the original task.\"}], \"rewrite\": [{\"query\": \"index key mapping fast lookup narrow query relevant records\"}]}}\n{\"id\": \"A07\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}]}}\n{\"id\": \"A08\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}]}}\n{\"id\": \"A09\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}], \"draft\": [{\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A10\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"LOCAL RETRIEVAL\"}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A11\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"LOCAL RETRIEVAL\"}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}]}}\n{\"id\": \"A12\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"WRONG\"}]}}\n{\"id\": \"A13\", \"question\": \"Which backup protects data from power outages?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[], []], \"rewrite\": [{\"query\": \"backup for power outages\"}]}}\n{\"id\": \"A14\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[], []], \"rewrite\": [{\"query\": \"index vector query\"}], \"draft\": [{\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A15\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [\"not JSON\"]}}\n{\"id\": \"A16\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": \"yes\", \"reason\": \"invalid\"}]}}\n{\"id\": \"A17\", \"question\": \"Which backup protects data from power outages?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[]], \"rewrite\": [\"not JSON\"]}}\n{\"id\": \"A18\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}], \"draft\": [{\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}], \"rewrite\": [{\"query\": \"index vector query\"}], \"grade\": [[]]}}\n{\"id\": \"A19\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [\"not JSON\", {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A20\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": []}]}}\n",
      "highlight": [
        [
          17,
          20
        ]
      ],
      "goal": "Label invalid rewrite, repeated web guard and abstention",
      "mentor": [
        "Include a malformed local rewrite, a web result that cannot reopen the gate after local correction, malformed grounding recovery and an explicit empty draft candidate."
      ],
      "check": "Can an unhelpful web candidate trigger another web search after local rewriting?",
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
      "title": "Label failed usefulness rewrite and successful second regeneration",
      "phase": "Execution and fixtures",
      "path": "fixtures/cases.jsonl",
      "snapshot": "{\"id\": \"A01\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A02\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A03\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A04\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}\n{\"id\": \"A05\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}\n{\"id\": \"A06\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E1\", \"E2\", \"E8\"], [\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}, {\"useful\": true, \"reason\": \"Answers the original task.\"}], \"rewrite\": [{\"query\": \"index key mapping fast lookup narrow query relevant records\"}]}}\n{\"id\": \"A07\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}]}}\n{\"id\": \"A08\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}]}}\n{\"id\": \"A09\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}], \"draft\": [{\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A10\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"LOCAL RETRIEVAL\"}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A11\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"LOCAL RETRIEVAL\"}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}]}}\n{\"id\": \"A12\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"WRONG\"}]}}\n{\"id\": \"A13\", \"question\": \"Which backup protects data from power outages?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[], []], \"rewrite\": [{\"query\": \"backup for power outages\"}]}}\n{\"id\": \"A14\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[], []], \"rewrite\": [{\"query\": \"index vector query\"}], \"draft\": [{\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A15\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [\"not JSON\"]}}\n{\"id\": \"A16\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": \"yes\", \"reason\": \"invalid\"}]}}\n{\"id\": \"A17\", \"question\": \"Which backup protects data from power outages?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[]], \"rewrite\": [\"not JSON\"]}}\n{\"id\": \"A18\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}], \"draft\": [{\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}], \"rewrite\": [{\"query\": \"index vector query\"}], \"grade\": [[]]}}\n{\"id\": \"A19\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [\"not JSON\", {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A20\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": []}]}}\n{\"id\": \"A21\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E1\", \"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}], \"rewrite\": [\"not JSON\"]}}\n{\"id\": \"A22\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n",
      "highlight": [
        [
          21,
          22
        ]
      ],
      "goal": "Label failed usefulness rewrite and successful second regeneration",
      "mentor": [
        "Exercise a valid negative usefulness verdict followed by invalid rewrite output. Also verify the second bounded draft regeneration may succeed without any search rewrite action."
      ],
      "check": "Can the last allowed regeneration still be accepted?",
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
      "title": "Create the installed adaptive RAG command",
      "phase": "Execution and fixtures",
      "path": "src/adaptive_rag_graph/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the installed adaptive RAG command",
      "mentor": [
        "Connect configuration, corpus loading, checked embeddings and either actual model or independent fixture client to the graph. The command can project trace-only metadata without an answer."
      ],
      "check": "Why provide trace-only output?",
      "links": [
        71
      ],
      "command": "touch src/adaptive_rag_graph/cli.py",
      "output": "Expected: empty src/adaptive_rag_graph/cli.py created.",
      "focus": null,
      "eventId": "file:src/adaptive_rag_graph/cli.py"
    },
    {
      "id": 73,
      "title": "Import the actual runtime and config helpers",
      "phase": "Execution and fixtures",
      "path": "src/adaptive_rag_graph/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom pathlib import Path\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom switchable_llm.adapter import get_llm\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import the actual runtime and config helpers",
      "mentor": [
        "Use the prior model configuration, checked local embedding factory and controlled corpus loading. Import trusted web permission and actual provider construction without copying earlier security policy."
      ],
      "check": "Which interface constructs actual local embeddings?",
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
      "title": "Import graph, fixtures and trusted web policy",
      "phase": "Execution and fixtures",
      "path": "src/adaptive_rag_graph/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom pathlib import Path\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .graph import run_graph\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT\n",
      "highlight": [
        [
          9,
          14
        ]
      ],
      "goal": "Import graph, fixtures and trusted web policy",
      "mentor": [
        "The CLI selects one independently scripted case or genuine inference explicitly. Existing web permission remains separate from optional external chat authorization, and the default search provider is fake."
      ],
      "check": "Does selecting a provider authorize web access?",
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
      "title": "Declare original question and exclusive mode",
      "phase": "Execution and fixtures",
      "path": "src/adaptive_rag_graph/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom pathlib import Path\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .graph import run_graph\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Bounded adaptive RAG graph\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--case\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n",
      "highlight": [
        [
          17,
          23
        ]
      ],
      "goal": "Declare original question and exclusive mode",
      "mentor": [
        "The installed command requires one original question and a corpus. Require either a fixture case or genuine inference, keeping scripted examples separate from real model execution."
      ],
      "check": "Can fixture mode be combined with live mode?",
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
      "title": "Expose lowerable guards and consent options",
      "phase": "Execution and fixtures",
      "path": "src/adaptive_rag_graph/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom pathlib import Path\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .graph import run_graph\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Bounded adaptive RAG graph\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--case\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--fixtures\", type=Path, default=Path(\"fixtures/cases.jsonl\"))\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\",\"tavily\"), default=\"fake\")\n    parser.add_argument(\"--recursion-limit\", type=int, default=RECURSION_LIMIT)\n    parser.add_argument(\"--model-limit\", type=int, default=MAX_MODEL_CALLS)\n    parser.add_argument(\"--trace-only\", action=\"store_true\")\n    args = parser.parse_args()\n",
      "highlight": [
        [
          24,
          31
        ]
      ],
      "goal": "Expose lowerable guards and consent options",
      "mentor": [
        "Expose fixture path, optional deterministic embeddings and explicit API consent. The trusted caller can lower execution ceilings to demonstrate guard exhaustion but cannot raise them above defaults."
      ],
      "check": "Can a lower cap intentionally cause refusal?",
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
      "title": "Check trusted permissions and exact fixture identity",
      "phase": "Execution and fixtures",
      "path": "src/adaptive_rag_graph/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom pathlib import Path\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .graph import run_graph\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Bounded adaptive RAG graph\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--case\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--fixtures\", type=Path, default=Path(\"fixtures/cases.jsonl\"))\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\",\"tavily\"), default=\"fake\")\n    parser.add_argument(\"--recursion-limit\", type=int, default=RECURSION_LIMIT)\n    parser.add_argument(\"--model-limit\", type=int, default=MAX_MODEL_CALLS)\n    parser.add_argument(\"--trace-only\", action=\"store_true\")\n    args = parser.parse_args()\n    try:\n        allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))\n        settings = load_settings()\n        if args.live and settings.backend == \"api\" and not args.allow_api:\n            raise ValueError(\"external_chat_denied\")\n        scenario = None if args.live else load_cases(args.fixtures).get(args.case)\n        if not args.live and (scenario is None or scenario[\"question\"] != args.question):\n            raise ValueError(\"invalid_case\")\n",
      "highlight": [
        [
          32,
          39
        ]
      ],
      "goal": "Check trusted permissions and exact fixture identity",
      "mentor": [
        "Read the existing web permission and model settings before constructing providers. Reject unauthorized live external chat, and verify that the selected fixture matches the exact original input."
      ],
      "check": "Is external chat consent the same as web permission?",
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
      "title": "Execute the real graph using actual components",
      "phase": "Execution and fixtures",
      "path": "src/adaptive_rag_graph/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom pathlib import Path\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .graph import run_graph\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Bounded adaptive RAG graph\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--case\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--fixtures\", type=Path, default=Path(\"fixtures/cases.jsonl\"))\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\",\"tavily\"), default=\"fake\")\n    parser.add_argument(\"--recursion-limit\", type=int, default=RECURSION_LIMIT)\n    parser.add_argument(\"--model-limit\", type=int, default=MAX_MODEL_CALLS)\n    parser.add_argument(\"--trace-only\", action=\"store_true\")\n    args = parser.parse_args()\n    try:\n        allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))\n        settings = load_settings()\n        if args.live and settings.backend == \"api\" and not args.allow_api:\n            raise ValueError(\"external_chat_denied\")\n        scenario = None if args.live else load_cases(args.fixtures).get(args.case)\n        if not args.live and (scenario is None or scenario[\"question\"] != args.question):\n            raise ValueError(\"invalid_case\")\n        adapter = get_llm() if args.live else fixture_adapter(scenario)\n        embeddings = get_embeddings(fixture=not args.live or args.fixture_embeddings)\n        output = run_graph(args.question, load_chunks(args.corpus), adapter, embeddings,\n                           lambda: open_provider(args.provider, \"ok\"), allow_web=allow_web,\n                           recursion_limit=args.recursion_limit, model_limit=args.model_limit)\n    except (ValueError, OSError, RetrievalError, BackendError):\n        print(\"Error: invalid input, fixture or configuration.\", file=sys.stderr)\n        return 1\n",
      "highlight": [
        [
          40,
          47
        ]
      ],
      "goal": "Execute the real graph using actual components",
      "mentor": [
        "Select the genuine configured model or controlled adapter and checked embedding provider. Run the real graph against validated corpus and a lazy trusted search factory with explicit limits."
      ],
      "check": "Does the browser run this Python graph?",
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
      "title": "Suppress accepted answer when requested and print report",
      "phase": "Execution and fixtures",
      "path": "src/adaptive_rag_graph/cli.py",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom pathlib import Path\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .graph import run_graph\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Bounded adaptive RAG graph\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--case\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--fixtures\", type=Path, default=Path(\"fixtures/cases.jsonl\"))\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\",\"tavily\"), default=\"fake\")\n    parser.add_argument(\"--recursion-limit\", type=int, default=RECURSION_LIMIT)\n    parser.add_argument(\"--model-limit\", type=int, default=MAX_MODEL_CALLS)\n    parser.add_argument(\"--trace-only\", action=\"store_true\")\n    args = parser.parse_args()\n    try:\n        allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))\n        settings = load_settings()\n        if args.live and settings.backend == \"api\" and not args.allow_api:\n            raise ValueError(\"external_chat_denied\")\n        scenario = None if args.live else load_cases(args.fixtures).get(args.case)\n        if not args.live and (scenario is None or scenario[\"question\"] != args.question):\n            raise ValueError(\"invalid_case\")\n        adapter = get_llm() if args.live else fixture_adapter(scenario)\n        embeddings = get_embeddings(fixture=not args.live or args.fixture_embeddings)\n        output = run_graph(args.question, load_chunks(args.corpus), adapter, embeddings,\n                           lambda: open_provider(args.provider, \"ok\"), allow_web=allow_web,\n                           recursion_limit=args.recursion_limit, model_limit=args.model_limit)\n    except (ValueError, OSError, RetrievalError, BackendError):\n        print(\"Error: invalid input, fixture or configuration.\", file=sys.stderr)\n        return 1\n    if args.trace_only:\n        output.pop(\"answer\")\n    print(json.dumps(output, ensure_ascii=False, indent=2))\n    return 0\n",
      "highlight": [
        [
          48,
          51
        ]
      ],
      "goal": "Suppress accepted answer when requested and print report",
      "mentor": [
        "The explicit report includes no raw private intermediate state. When a learner requests trace-only mode, remove even the intentional accepted answer before serializing the remaining metadata."
      ],
      "check": "Does a controlled refusal count as a CLI execution error?",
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
      "title": "Create independent actual graph tests",
      "phase": "Contract tests",
      "path": "tests/test_graph.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create independent actual graph tests",
      "mentor": [
        "Verify the compiled graph using the real prior router, retrieval, grading, drafting and usefulness helpers. Explicit expected paths and counts must match actual independent request history."
      ],
      "check": "Why assert an exact node path?",
      "links": [
        79
      ],
      "command": "touch tests/test_graph.py",
      "output": "Expected: empty tests/test_graph.py created.",
      "focus": null,
      "eventId": "file:tests/test_graph.py"
    },
    {
      "id": 81,
      "title": "Import testing and actual model runtime",
      "phase": "Contract tests",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import testing and actual model runtime",
      "mentor": [
        "Use pytest for independent expectations and HTTPX to intercept the genuine earlier Ollama provider. The installed StateGraph and actual previous packages remain in the executed path."
      ],
      "check": "What does the mock HTTP test replace?",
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
      "title": "Import the graph and locate actual corpus",
      "phase": "Contract tests",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n",
      "highlight": [
        [
          9,
          16
        ]
      ],
      "goal": "Import the graph and locate actual corpus",
      "mentor": [
        "Load the current independent scenario table and actual earlier corpus from file-relative paths. This makes tests run after locked installation from outside the package directory."
      ],
      "check": "Does the test create fake retrieved passages?",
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
      "title": "Build an independent provider-open spy",
      "phase": "Contract tests",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n",
      "highlight": [
        [
          19,
          25
        ]
      ],
      "goal": "Build an independent provider-open spy",
      "mentor": [
        "Track actual lazy provider construction separately from the graph’s counters. Select the fake provider by default with explicit permission only for cases designed to use web evidence."
      ],
      "check": "Why count provider opens independently?",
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
      "title": "Execute the actual graph and return test observations",
      "phase": "Contract tests",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n",
      "highlight": [
        [
          26,
          29
        ]
      ],
      "goal": "Execute the actual graph and return test observations",
      "mentor": [
        "Run genuine graph nodes with real checked local embeddings and independent fixture responses. Capture actual returned report, real adapter request history and the lazy factory count."
      ],
      "check": "Does the helper choose graph edges?",
      "links": [
        83
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:84"
    },
    {
      "id": 85,
      "title": "Specify independent local and correction path expectations",
      "phase": "Contract tests",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n",
      "highlight": [
        [
          31,
          36
        ]
      ],
      "goal": "Specify independent local and correction path expectations",
      "mentor": [
        "Declare exact expected node paths and counts before running the scenario suite. The first cases contrast initial success, weak retrieval correction, draft regeneration and mixed budget exhaustion."
      ],
      "check": "Which case verifies one search rewrite plus one regeneration?",
      "links": [
        84
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:85"
    },
    {
      "id": 86,
      "title": "Specify usefulness, web, and direct path expectations",
      "phase": "Contract tests",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n",
      "highlight": [
        [
          37,
          42
        ]
      ],
      "goal": "Specify usefulness, web, and direct path expectations",
      "mentor": [
        "Check that a supported but off-topic answer follows the corrected retrieval path, while exhausted rewrite credit refuses. Explicit web and direct paths skip local stages when appropriate."
      ],
      "check": "How does the direct path differ from a local path?",
      "links": [
        85
      ],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:86"
    },
    {
      "id": 87,
      "title": "Specify persistent weak and malformed path expectations",
      "phase": "Contract tests",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n",
      "highlight": [
        [
          43,
          48
        ]
      ],
      "goal": "Specify persistent weak and malformed path expectations",
      "mentor": [
        "Exercise direct validation failure, weak local fallback under denied and permitted web permissions, malformed batch grading, malformed usefulness and an invalid initial rewrite without hidden retries."
      ],
      "check": "Which cases exercise both web gate triggers?",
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
      "title": "Specify repeat gate prevention and remaining recovery outcomes",
      "phase": "Contract tests",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n",
      "highlight": [
        [
          49,
          54
        ]
      ],
      "goal": "Specify repeat gate prevention and remaining recovery outcomes",
      "mentor": [
        "Exercise a web candidate that becomes unhelpful then falls back to weak local retrieval. Check malformed grounding recovery, explicit abstention, failed usefulness rewriting and final regeneration success."
      ],
      "check": "Does the repeat web node open the provider again?",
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
      "title": "Compare exact graph reports, paths and observed calls",
      "phase": "Contract tests",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n",
      "highlight": [
        [
          56,
          63
        ]
      ],
      "goal": "Compare exact graph reports, paths and observed calls",
      "mentor": [
        "Run every scenario through the actual installed graph and compare terminal status, controlled reason and independent counters. The recorded model history and provider opens must match the report."
      ],
      "check": "How do tests establish zero unauthorized web requests?",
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
      "title": "Assert all correction and termination invariants",
      "phase": "Contract tests",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n",
      "highlight": [
        [
          64,
          69
        ]
      ],
      "goal": "Assert all correction and termination invariants",
      "mentor": [
        "All scenarios must respect the independent and combined ceilings and finish with a safe final output. Also verify the recorded trace follows only the declared outgoing edges."
      ],
      "check": "What ensures a refused path does not publish a partial draft?",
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
      "title": "Verify the original task survives corrective retrieval",
      "phase": "Contract tests",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n\n\ndef test_original_question_and_relevance():\n    result, client, _ = run_case(\"A06\")\n    q = CASES[\"A06\"][\"question\"]\n    assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)\n    grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]\n    assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)\n    assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"\n",
      "highlight": [
        [
          72,
          78
        ]
      ],
      "goal": "Verify the original task survives corrective retrieval",
      "mentor": [
        "The usefulness correction case makes two actual local retrieval rounds. Inspect all factual, relevance and rewrite request payloads to verify they preserve the exact original question."
      ],
      "check": "Which input changes after a rewrite?",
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
      "title": "Prove direct tasks and content-free traces",
      "phase": "Contract tests",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n\n\ndef test_original_question_and_relevance():\n    result, client, _ = run_case(\"A06\")\n    q = CASES[\"A06\"][\"question\"]\n    assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)\n    grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]\n    assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)\n    assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"\n\n\ndef test_direct_and_private_trace():\n    row = {\"id\":\"private\",\"question\":'Uppercase this text: \"private-demo-phrase\"',\n           \"replies\":{\"route\":[{\"datasource\":\"direct\"}],\"direct\":[{\"text\":\"PRIVATE-DEMO-PHRASE\"}],\n                      \"usefulness\":[{\"useful\":True,\"reason\":\"private-demo-phrase\"}]}}\n    result, client, opens = run_case(\"A10\",row=row)\n    assert result[\"answer\"] == \"PRIVATE-DEMO-PHRASE\"\n    assert [p[\"kind\"] for p in client.requests] == [\"route\",\"direct\",\"usefulness\"]\n",
      "highlight": [
        [
          81,
          87
        ]
      ],
      "goal": "Prove direct tasks and content-free traces",
      "mentor": [
        "Execute an actual source-free task and ensure no retrieval or grounding requests occur. Use a fictional private literal to verify the trace never exposes question or answer content."
      ],
      "check": "Why should a private model reason be omitted from traces?",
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
      "title": "Check trace keys and absence of private content",
      "phase": "Contract tests",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n\n\ndef test_original_question_and_relevance():\n    result, client, _ = run_case(\"A06\")\n    q = CASES[\"A06\"][\"question\"]\n    assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)\n    grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]\n    assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)\n    assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"\n\n\ndef test_direct_and_private_trace():\n    row = {\"id\":\"private\",\"question\":'Uppercase this text: \"private-demo-phrase\"',\n           \"replies\":{\"route\":[{\"datasource\":\"direct\"}],\"direct\":[{\"text\":\"PRIVATE-DEMO-PHRASE\"}],\n                      \"usefulness\":[{\"useful\":True,\"reason\":\"private-demo-phrase\"}]}}\n    result, client, opens = run_case(\"A10\",row=row)\n    assert result[\"answer\"] == \"PRIVATE-DEMO-PHRASE\"\n    assert [p[\"kind\"] for p in client.requests] == [\"route\",\"direct\",\"usefulness\"]\n    assert not opens\n    assert \"private-demo-phrase\" not in json.dumps(result[\"trace\"]).lower()\n    assert all(set(t)=={\"node\",\"outcome\",\"model_calls\",\"relevant_count\"} for t in result[\"trace\"])\n    assert not {\"question\",\"query\",\"draft\",\"source\",\"search\",\"grading\"} & result.keys()\n",
      "highlight": [
        [
          88,
          91
        ]
      ],
      "goal": "Check trace keys and absence of private content",
      "mentor": [
        "The public trace is a metadata projection, not a serialized internal graph state. Verify its exact keys and ensure neither private literal nor source or rewritten query leaks."
      ],
      "check": "Which returned field may intentionally contain user text?",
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
      "title": "Exercise independent framework and model guards",
      "phase": "Contract tests",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n\n\ndef test_original_question_and_relevance():\n    result, client, _ = run_case(\"A06\")\n    q = CASES[\"A06\"][\"question\"]\n    assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)\n    grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]\n    assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)\n    assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"\n\n\ndef test_direct_and_private_trace():\n    row = {\"id\":\"private\",\"question\":'Uppercase this text: \"private-demo-phrase\"',\n           \"replies\":{\"route\":[{\"datasource\":\"direct\"}],\"direct\":[{\"text\":\"PRIVATE-DEMO-PHRASE\"}],\n                      \"usefulness\":[{\"useful\":True,\"reason\":\"private-demo-phrase\"}]}}\n    result, client, opens = run_case(\"A10\",row=row)\n    assert result[\"answer\"] == \"PRIVATE-DEMO-PHRASE\"\n    assert [p[\"kind\"] for p in client.requests] == [\"route\",\"direct\",\"usefulness\"]\n    assert not opens\n    assert \"private-demo-phrase\" not in json.dumps(result[\"trace\"]).lower()\n    assert all(set(t)=={\"node\",\"outcome\",\"model_calls\",\"relevant_count\"} for t in result[\"trace\"])\n    assert not {\"question\",\"query\",\"draft\",\"source\",\"search\",\"grading\"} & result.keys()\n\n\n@pytest.mark.parametrize(\"limits,reason\", [\n    ({\"recursion_limit\":1},\"recursion_limit\"), ({\"model_limit\":2},\"model_call_limit\")])\ndef test_guard(limits,reason):\n    result, client, opens = run_case(\"A01\",**limits)\n    assert (result[\"status\"],result[\"reason\"],result[\"answer\"]) == (\"refused\",reason,None)\n    assert result[\"trace\"][-1][\"node\"] == \"guard\"\n    assert len(client.requests)==result[\"model_calls\"] and not opens\n",
      "highlight": [
        [
          94,
          100
        ]
      ],
      "goal": "Exercise independent framework and model guards",
      "mentor": [
        "Lower the trusted caps to intentionally interrupt the real compiled graph. Test both the actual framework recursion exception and the wrapper’s independent attempted-chat budget exception."
      ],
      "check": "Why test a lower recursion limit?",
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
      "title": "Reject invalid higher or coerced caps",
      "phase": "Contract tests",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n\n\ndef test_original_question_and_relevance():\n    result, client, _ = run_case(\"A06\")\n    q = CASES[\"A06\"][\"question\"]\n    assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)\n    grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]\n    assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)\n    assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"\n\n\ndef test_direct_and_private_trace():\n    row = {\"id\":\"private\",\"question\":'Uppercase this text: \"private-demo-phrase\"',\n           \"replies\":{\"route\":[{\"datasource\":\"direct\"}],\"direct\":[{\"text\":\"PRIVATE-DEMO-PHRASE\"}],\n                      \"usefulness\":[{\"useful\":True,\"reason\":\"private-demo-phrase\"}]}}\n    result, client, opens = run_case(\"A10\",row=row)\n    assert result[\"answer\"] == \"PRIVATE-DEMO-PHRASE\"\n    assert [p[\"kind\"] for p in client.requests] == [\"route\",\"direct\",\"usefulness\"]\n    assert not opens\n    assert \"private-demo-phrase\" not in json.dumps(result[\"trace\"]).lower()\n    assert all(set(t)=={\"node\",\"outcome\",\"model_calls\",\"relevant_count\"} for t in result[\"trace\"])\n    assert not {\"question\",\"query\",\"draft\",\"source\",\"search\",\"grading\"} & result.keys()\n\n\n@pytest.mark.parametrize(\"limits,reason\", [\n    ({\"recursion_limit\":1},\"recursion_limit\"), ({\"model_limit\":2},\"model_call_limit\")])\ndef test_guard(limits,reason):\n    result, client, opens = run_case(\"A01\",**limits)\n    assert (result[\"status\"],result[\"reason\"],result[\"answer\"]) == (\"refused\",reason,None)\n    assert result[\"trace\"][-1][\"node\"] == \"guard\"\n    assert len(client.requests)==result[\"model_calls\"] and not opens\n\n\n@pytest.mark.parametrize(\"limits\", [\n    {\"recursion_limit\":25},{\"recursion_limit\":True},{\"model_limit\":15},{\"model_limit\":0}])\ndef test_invalid_caps(limits):\n    with pytest.raises(ValueError):\n        run_case(\"A01\",**limits)\n",
      "highlight": [
        [
          103,
          107
        ]
      ],
      "goal": "Reject invalid higher or coerced caps",
      "mentor": [
        "Trusted callers may reduce but never increase fixed guard settings above maximum. Verify invalid Boolean values and above-limit integers raise controlled errors before executing model requests."
      ],
      "check": "Can a Boolean true count as a numeric model limit?",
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
      "title": "Verify actual SDK serialization through graph execution",
      "phase": "Contract tests",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n\n\ndef test_original_question_and_relevance():\n    result, client, _ = run_case(\"A06\")\n    q = CASES[\"A06\"][\"question\"]\n    assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)\n    grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]\n    assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)\n    assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"\n\n\ndef test_direct_and_private_trace():\n    row = {\"id\":\"private\",\"question\":'Uppercase this text: \"private-demo-phrase\"',\n           \"replies\":{\"route\":[{\"datasource\":\"direct\"}],\"direct\":[{\"text\":\"PRIVATE-DEMO-PHRASE\"}],\n                      \"usefulness\":[{\"useful\":True,\"reason\":\"private-demo-phrase\"}]}}\n    result, client, opens = run_case(\"A10\",row=row)\n    assert result[\"answer\"] == \"PRIVATE-DEMO-PHRASE\"\n    assert [p[\"kind\"] for p in client.requests] == [\"route\",\"direct\",\"usefulness\"]\n    assert not opens\n    assert \"private-demo-phrase\" not in json.dumps(result[\"trace\"]).lower()\n    assert all(set(t)=={\"node\",\"outcome\",\"model_calls\",\"relevant_count\"} for t in result[\"trace\"])\n    assert not {\"question\",\"query\",\"draft\",\"source\",\"search\",\"grading\"} & result.keys()\n\n\n@pytest.mark.parametrize(\"limits,reason\", [\n    ({\"recursion_limit\":1},\"recursion_limit\"), ({\"model_limit\":2},\"model_call_limit\")])\ndef test_guard(limits,reason):\n    result, client, opens = run_case(\"A01\",**limits)\n    assert (result[\"status\"],result[\"reason\"],result[\"answer\"]) == (\"refused\",reason,None)\n    assert result[\"trace\"][-1][\"node\"] == \"guard\"\n    assert len(client.requests)==result[\"model_calls\"] and not opens\n\n\n@pytest.mark.parametrize(\"limits\", [\n    {\"recursion_limit\":25},{\"recursion_limit\":True},{\"model_limit\":15},{\"model_limit\":0}])\ndef test_invalid_caps(limits):\n    with pytest.raises(ValueError):\n        run_case(\"A01\",**limits)\n\n\ndef test_actual_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")\n    original = upstream.ChatOllama\n    scripted = ScenarioClient(CASES[\"A06\"])\n    def handler(request):\n        assert str(request.url)==\"http://127.0.0.1:11434/api/chat\"\n        payload=json.loads(request.content)\n",
      "highlight": [
        [
          110,
          116
        ]
      ],
      "goal": "Verify actual SDK serialization through graph execution",
      "mentor": [
        "Intercept the genuine local Ollama SDK transport and use the independently authored response queue to answer actual serialized requests. This verifies the wire path without live model inference."
      ],
      "check": "Does the wire test demonstrate real model intelligence?",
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
      "title": "Return genuine-shaped model responses through the intercepted wire",
      "phase": "Contract tests",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n\n\ndef test_original_question_and_relevance():\n    result, client, _ = run_case(\"A06\")\n    q = CASES[\"A06\"][\"question\"]\n    assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)\n    grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]\n    assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)\n    assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"\n\n\ndef test_direct_and_private_trace():\n    row = {\"id\":\"private\",\"question\":'Uppercase this text: \"private-demo-phrase\"',\n           \"replies\":{\"route\":[{\"datasource\":\"direct\"}],\"direct\":[{\"text\":\"PRIVATE-DEMO-PHRASE\"}],\n                      \"usefulness\":[{\"useful\":True,\"reason\":\"private-demo-phrase\"}]}}\n    result, client, opens = run_case(\"A10\",row=row)\n    assert result[\"answer\"] == \"PRIVATE-DEMO-PHRASE\"\n    assert [p[\"kind\"] for p in client.requests] == [\"route\",\"direct\",\"usefulness\"]\n    assert not opens\n    assert \"private-demo-phrase\" not in json.dumps(result[\"trace\"]).lower()\n    assert all(set(t)=={\"node\",\"outcome\",\"model_calls\",\"relevant_count\"} for t in result[\"trace\"])\n    assert not {\"question\",\"query\",\"draft\",\"source\",\"search\",\"grading\"} & result.keys()\n\n\n@pytest.mark.parametrize(\"limits,reason\", [\n    ({\"recursion_limit\":1},\"recursion_limit\"), ({\"model_limit\":2},\"model_call_limit\")])\ndef test_guard(limits,reason):\n    result, client, opens = run_case(\"A01\",**limits)\n    assert (result[\"status\"],result[\"reason\"],result[\"answer\"]) == (\"refused\",reason,None)\n    assert result[\"trace\"][-1][\"node\"] == \"guard\"\n    assert len(client.requests)==result[\"model_calls\"] and not opens\n\n\n@pytest.mark.parametrize(\"limits\", [\n    {\"recursion_limit\":25},{\"recursion_limit\":True},{\"model_limit\":15},{\"model_limit\":0}])\ndef test_invalid_caps(limits):\n    with pytest.raises(ValueError):\n        run_case(\"A01\",**limits)\n\n\ndef test_actual_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")\n    original = upstream.ChatOllama\n    scripted = ScenarioClient(CASES[\"A06\"])\n    def handler(request):\n        assert str(request.url)==\"http://127.0.0.1:11434/api/chat\"\n        payload=json.loads(request.content)\n        assert payload[\"model\"]==\"llama3.1:8b\" and payload[\"options\"][\"temperature\"]==0\n        response=scripted.invoke([(\"human\",payload[\"messages\"][-1][\"content\"])])\n        return httpx.Response(200,json={\"model\":\"llama3.1:8b\",\"message\":{\"role\":\"assistant\",\"content\":response.content},\"done\":True})\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"]=httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(upstream,\"ChatOllama\",factory)\n",
      "highlight": [
        [
          117,
          123
        ]
      ],
      "goal": "Return genuine-shaped model responses through the intercepted wire",
      "mentor": [
        "Use the actual serialized model name and message text to drive fixture responses. Inject the mock transport into the existing SDK constructor, leaving the original adapter intact."
      ],
      "check": "Which part of this integration is simulated?",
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
      "title": "Assert the actual complete corrective SDK sequence",
      "phase": "Contract tests",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n\n\ndef test_original_question_and_relevance():\n    result, client, _ = run_case(\"A06\")\n    q = CASES[\"A06\"][\"question\"]\n    assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)\n    grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]\n    assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)\n    assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"\n\n\ndef test_direct_and_private_trace():\n    row = {\"id\":\"private\",\"question\":'Uppercase this text: \"private-demo-phrase\"',\n           \"replies\":{\"route\":[{\"datasource\":\"direct\"}],\"direct\":[{\"text\":\"PRIVATE-DEMO-PHRASE\"}],\n                      \"usefulness\":[{\"useful\":True,\"reason\":\"private-demo-phrase\"}]}}\n    result, client, opens = run_case(\"A10\",row=row)\n    assert result[\"answer\"] == \"PRIVATE-DEMO-PHRASE\"\n    assert [p[\"kind\"] for p in client.requests] == [\"route\",\"direct\",\"usefulness\"]\n    assert not opens\n    assert \"private-demo-phrase\" not in json.dumps(result[\"trace\"]).lower()\n    assert all(set(t)=={\"node\",\"outcome\",\"model_calls\",\"relevant_count\"} for t in result[\"trace\"])\n    assert not {\"question\",\"query\",\"draft\",\"source\",\"search\",\"grading\"} & result.keys()\n\n\n@pytest.mark.parametrize(\"limits,reason\", [\n    ({\"recursion_limit\":1},\"recursion_limit\"), ({\"model_limit\":2},\"model_call_limit\")])\ndef test_guard(limits,reason):\n    result, client, opens = run_case(\"A01\",**limits)\n    assert (result[\"status\"],result[\"reason\"],result[\"answer\"]) == (\"refused\",reason,None)\n    assert result[\"trace\"][-1][\"node\"] == \"guard\"\n    assert len(client.requests)==result[\"model_calls\"] and not opens\n\n\n@pytest.mark.parametrize(\"limits\", [\n    {\"recursion_limit\":25},{\"recursion_limit\":True},{\"model_limit\":15},{\"model_limit\":0}])\ndef test_invalid_caps(limits):\n    with pytest.raises(ValueError):\n        run_case(\"A01\",**limits)\n\n\ndef test_actual_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")\n    original = upstream.ChatOllama\n    scripted = ScenarioClient(CASES[\"A06\"])\n    def handler(request):\n        assert str(request.url)==\"http://127.0.0.1:11434/api/chat\"\n        payload=json.loads(request.content)\n        assert payload[\"model\"]==\"llama3.1:8b\" and payload[\"options\"][\"temperature\"]==0\n        response=scripted.invoke([(\"human\",payload[\"messages\"][-1][\"content\"])])\n        return httpx.Response(200,json={\"model\":\"llama3.1:8b\",\"message\":{\"role\":\"assistant\",\"content\":response.content},\"done\":True})\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"]=httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(upstream,\"ChatOllama\",factory)\n    result, _, opens = run_case(\"A06\",adapter=upstream.get_llm())\n    assert result[\"status\"]==\"accepted\" and result[\"model_calls\"]==len(scripted.requests)==10\n    assert [p[\"kind\"] for p in scripted.requests]==[\"route\",\"grade\",\"draft\",\"grounding\",\"usefulness\",\"rewrite\",\"grade\",\"draft\",\"grounding\",\"usefulness\"]\n    assert not any(scripted.replies.values()) and not opens\n",
      "highlight": [
        [
          124,
          127
        ]
      ],
      "goal": "Assert the actual complete corrective SDK sequence",
      "mentor": [
        "Run the usefulness correction scenario through the genuine SDK and compare every serialized stage. The actual graph should accept after one search rewrite and two retrieval rounds."
      ],
      "check": "How many actual chat attempts does the usefulness recovery path take?",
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
      "title": "Test controlled actual retrieval failures",
      "phase": "Contract tests",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n\n\ndef test_original_question_and_relevance():\n    result, client, _ = run_case(\"A06\")\n    q = CASES[\"A06\"][\"question\"]\n    assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)\n    grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]\n    assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)\n    assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"\n\n\ndef test_direct_and_private_trace():\n    row = {\"id\":\"private\",\"question\":'Uppercase this text: \"private-demo-phrase\"',\n           \"replies\":{\"route\":[{\"datasource\":\"direct\"}],\"direct\":[{\"text\":\"PRIVATE-DEMO-PHRASE\"}],\n                      \"usefulness\":[{\"useful\":True,\"reason\":\"private-demo-phrase\"}]}}\n    result, client, opens = run_case(\"A10\",row=row)\n    assert result[\"answer\"] == \"PRIVATE-DEMO-PHRASE\"\n    assert [p[\"kind\"] for p in client.requests] == [\"route\",\"direct\",\"usefulness\"]\n    assert not opens\n    assert \"private-demo-phrase\" not in json.dumps(result[\"trace\"]).lower()\n    assert all(set(t)=={\"node\",\"outcome\",\"model_calls\",\"relevant_count\"} for t in result[\"trace\"])\n    assert not {\"question\",\"query\",\"draft\",\"source\",\"search\",\"grading\"} & result.keys()\n\n\n@pytest.mark.parametrize(\"limits,reason\", [\n    ({\"recursion_limit\":1},\"recursion_limit\"), ({\"model_limit\":2},\"model_call_limit\")])\ndef test_guard(limits,reason):\n    result, client, opens = run_case(\"A01\",**limits)\n    assert (result[\"status\"],result[\"reason\"],result[\"answer\"]) == (\"refused\",reason,None)\n    assert result[\"trace\"][-1][\"node\"] == \"guard\"\n    assert len(client.requests)==result[\"model_calls\"] and not opens\n\n\n@pytest.mark.parametrize(\"limits\", [\n    {\"recursion_limit\":25},{\"recursion_limit\":True},{\"model_limit\":15},{\"model_limit\":0}])\ndef test_invalid_caps(limits):\n    with pytest.raises(ValueError):\n        run_case(\"A01\",**limits)\n\n\ndef test_actual_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")\n    original = upstream.ChatOllama\n    scripted = ScenarioClient(CASES[\"A06\"])\n    def handler(request):\n        assert str(request.url)==\"http://127.0.0.1:11434/api/chat\"\n        payload=json.loads(request.content)\n        assert payload[\"model\"]==\"llama3.1:8b\" and payload[\"options\"][\"temperature\"]==0\n        response=scripted.invoke([(\"human\",payload[\"messages\"][-1][\"content\"])])\n        return httpx.Response(200,json={\"model\":\"llama3.1:8b\",\"message\":{\"role\":\"assistant\",\"content\":response.content},\"done\":True})\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"]=httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(upstream,\"ChatOllama\",factory)\n    result, _, opens = run_case(\"A06\",adapter=upstream.get_llm())\n    assert result[\"status\"]==\"accepted\" and result[\"model_calls\"]==len(scripted.requests)==10\n    assert [p[\"kind\"] for p in scripted.requests]==[\"route\",\"grade\",\"draft\",\"grounding\",\"usefulness\",\"rewrite\",\"grade\",\"draft\",\"grounding\",\"usefulness\"]\n    assert not any(scripted.replies.values()) and not opens\n\n\ndef test_retrieval_failure():\n    from local_retrieval.embeddings import CheckedEmbeddings\n    class BrokenEmbeddings:\n        def embed_documents(self, texts):\n            raise ConnectionError(\"fixture failure\")\n    adapter = fixture_adapter(CASES[\"A01\"])\n    result = run_graph(CASES[\"A01\"][\"question\"], load_chunks(CORPUS), adapter,\n                       CheckedEmbeddings(\"fixture:broken\",BrokenEmbeddings()), lambda:open_provider(\"fake\",\"ok\"))\n",
      "highlight": [
        [
          130,
          137
        ]
      ],
      "goal": "Test controlled actual retrieval failures",
      "mentor": [
        "An unusable local embedding provider must produce explicit retrieval refusal with one attempt, never a fabricated result or unexpected model grade. Supply an independent failing provider."
      ],
      "check": "What happens when the embedding runtime fails?",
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
      "title": "Assert retrieval failure path and independent model attempts",
      "phase": "Contract tests",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n\n\ndef test_original_question_and_relevance():\n    result, client, _ = run_case(\"A06\")\n    q = CASES[\"A06\"][\"question\"]\n    assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)\n    grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]\n    assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)\n    assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"\n\n\ndef test_direct_and_private_trace():\n    row = {\"id\":\"private\",\"question\":'Uppercase this text: \"private-demo-phrase\"',\n           \"replies\":{\"route\":[{\"datasource\":\"direct\"}],\"direct\":[{\"text\":\"PRIVATE-DEMO-PHRASE\"}],\n                      \"usefulness\":[{\"useful\":True,\"reason\":\"private-demo-phrase\"}]}}\n    result, client, opens = run_case(\"A10\",row=row)\n    assert result[\"answer\"] == \"PRIVATE-DEMO-PHRASE\"\n    assert [p[\"kind\"] for p in client.requests] == [\"route\",\"direct\",\"usefulness\"]\n    assert not opens\n    assert \"private-demo-phrase\" not in json.dumps(result[\"trace\"]).lower()\n    assert all(set(t)=={\"node\",\"outcome\",\"model_calls\",\"relevant_count\"} for t in result[\"trace\"])\n    assert not {\"question\",\"query\",\"draft\",\"source\",\"search\",\"grading\"} & result.keys()\n\n\n@pytest.mark.parametrize(\"limits,reason\", [\n    ({\"recursion_limit\":1},\"recursion_limit\"), ({\"model_limit\":2},\"model_call_limit\")])\ndef test_guard(limits,reason):\n    result, client, opens = run_case(\"A01\",**limits)\n    assert (result[\"status\"],result[\"reason\"],result[\"answer\"]) == (\"refused\",reason,None)\n    assert result[\"trace\"][-1][\"node\"] == \"guard\"\n    assert len(client.requests)==result[\"model_calls\"] and not opens\n\n\n@pytest.mark.parametrize(\"limits\", [\n    {\"recursion_limit\":25},{\"recursion_limit\":True},{\"model_limit\":15},{\"model_limit\":0}])\ndef test_invalid_caps(limits):\n    with pytest.raises(ValueError):\n        run_case(\"A01\",**limits)\n\n\ndef test_actual_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")\n    original = upstream.ChatOllama\n    scripted = ScenarioClient(CASES[\"A06\"])\n    def handler(request):\n        assert str(request.url)==\"http://127.0.0.1:11434/api/chat\"\n        payload=json.loads(request.content)\n        assert payload[\"model\"]==\"llama3.1:8b\" and payload[\"options\"][\"temperature\"]==0\n        response=scripted.invoke([(\"human\",payload[\"messages\"][-1][\"content\"])])\n        return httpx.Response(200,json={\"model\":\"llama3.1:8b\",\"message\":{\"role\":\"assistant\",\"content\":response.content},\"done\":True})\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"]=httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(upstream,\"ChatOllama\",factory)\n    result, _, opens = run_case(\"A06\",adapter=upstream.get_llm())\n    assert result[\"status\"]==\"accepted\" and result[\"model_calls\"]==len(scripted.requests)==10\n    assert [p[\"kind\"] for p in scripted.requests]==[\"route\",\"grade\",\"draft\",\"grounding\",\"usefulness\",\"rewrite\",\"grade\",\"draft\",\"grounding\",\"usefulness\"]\n    assert not any(scripted.replies.values()) and not opens\n\n\ndef test_retrieval_failure():\n    from local_retrieval.embeddings import CheckedEmbeddings\n    class BrokenEmbeddings:\n        def embed_documents(self, texts):\n            raise ConnectionError(\"fixture failure\")\n    adapter = fixture_adapter(CASES[\"A01\"])\n    result = run_graph(CASES[\"A01\"][\"question\"], load_chunks(CORPUS), adapter,\n                       CheckedEmbeddings(\"fixture:broken\",BrokenEmbeddings()), lambda:open_provider(\"fake\",\"ok\"))\n    assert result[\"reason\"]==\"retrieval_failed\" and result[\"answer\"] is None\n    assert result[\"retrieval_attempts\"]==1 and result[\"model_calls\"]==1\n    assert [t[\"node\"] for t in result[\"trace\"]]==[\"route\",\"retrieve\",\"finish\"]\n",
      "highlight": [
        [
          138,
          140
        ]
      ],
      "goal": "Assert retrieval failure path and independent model attempts",
      "mentor": [
        "Check the actual node path for the controlled retrieval failure. The prior router runs once; retrieval terminates without an extra relevance model request or external search."
      ],
      "check": "Does a failed retrieval consume a retrieval attempt?",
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
      "title": "Count actual router repair attempts separately",
      "phase": "Contract tests",
      "path": "tests/test_graph.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n\n\ndef test_original_question_and_relevance():\n    result, client, _ = run_case(\"A06\")\n    q = CASES[\"A06\"][\"question\"]\n    assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)\n    grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]\n    assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)\n    assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"\n\n\ndef test_direct_and_private_trace():\n    row = {\"id\":\"private\",\"question\":'Uppercase this text: \"private-demo-phrase\"',\n           \"replies\":{\"route\":[{\"datasource\":\"direct\"}],\"direct\":[{\"text\":\"PRIVATE-DEMO-PHRASE\"}],\n                      \"usefulness\":[{\"useful\":True,\"reason\":\"private-demo-phrase\"}]}}\n    result, client, opens = run_case(\"A10\",row=row)\n    assert result[\"answer\"] == \"PRIVATE-DEMO-PHRASE\"\n    assert [p[\"kind\"] for p in client.requests] == [\"route\",\"direct\",\"usefulness\"]\n    assert not opens\n    assert \"private-demo-phrase\" not in json.dumps(result[\"trace\"]).lower()\n    assert all(set(t)=={\"node\",\"outcome\",\"model_calls\",\"relevant_count\"} for t in result[\"trace\"])\n    assert not {\"question\",\"query\",\"draft\",\"source\",\"search\",\"grading\"} & result.keys()\n\n\n@pytest.mark.parametrize(\"limits,reason\", [\n    ({\"recursion_limit\":1},\"recursion_limit\"), ({\"model_limit\":2},\"model_call_limit\")])\ndef test_guard(limits,reason):\n    result, client, opens = run_case(\"A01\",**limits)\n    assert (result[\"status\"],result[\"reason\"],result[\"answer\"]) == (\"refused\",reason,None)\n    assert result[\"trace\"][-1][\"node\"] == \"guard\"\n    assert len(client.requests)==result[\"model_calls\"] and not opens\n\n\n@pytest.mark.parametrize(\"limits\", [\n    {\"recursion_limit\":25},{\"recursion_limit\":True},{\"model_limit\":15},{\"model_limit\":0}])\ndef test_invalid_caps(limits):\n    with pytest.raises(ValueError):\n        run_case(\"A01\",**limits)\n\n\ndef test_actual_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")\n    original = upstream.ChatOllama\n    scripted = ScenarioClient(CASES[\"A06\"])\n    def handler(request):\n        assert str(request.url)==\"http://127.0.0.1:11434/api/chat\"\n        payload=json.loads(request.content)\n        assert payload[\"model\"]==\"llama3.1:8b\" and payload[\"options\"][\"temperature\"]==0\n        response=scripted.invoke([(\"human\",payload[\"messages\"][-1][\"content\"])])\n        return httpx.Response(200,json={\"model\":\"llama3.1:8b\",\"message\":{\"role\":\"assistant\",\"content\":response.content},\"done\":True})\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"]=httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(upstream,\"ChatOllama\",factory)\n    result, _, opens = run_case(\"A06\",adapter=upstream.get_llm())\n    assert result[\"status\"]==\"accepted\" and result[\"model_calls\"]==len(scripted.requests)==10\n    assert [p[\"kind\"] for p in scripted.requests]==[\"route\",\"grade\",\"draft\",\"grounding\",\"usefulness\",\"rewrite\",\"grade\",\"draft\",\"grounding\",\"usefulness\"]\n    assert not any(scripted.replies.values()) and not opens\n\n\ndef test_retrieval_failure():\n    from local_retrieval.embeddings import CheckedEmbeddings\n    class BrokenEmbeddings:\n        def embed_documents(self, texts):\n            raise ConnectionError(\"fixture failure\")\n    adapter = fixture_adapter(CASES[\"A01\"])\n    result = run_graph(CASES[\"A01\"][\"question\"], load_chunks(CORPUS), adapter,\n                       CheckedEmbeddings(\"fixture:broken\",BrokenEmbeddings()), lambda:open_provider(\"fake\",\"ok\"))\n    assert result[\"reason\"]==\"retrieval_failed\" and result[\"answer\"] is None\n    assert result[\"retrieval_attempts\"]==1 and result[\"model_calls\"]==1\n    assert [t[\"node\"] for t in result[\"trace\"]]==[\"route\",\"retrieve\",\"finish\"]\n\n\ndef test_router_repair_count():\n    row = {\"id\":\"repair\",\"question\":CASES[\"A10\"][\"question\"],\n           \"replies\":{**CASES[\"A10\"][\"replies\"],\"route\":[\"not JSON\",{\"datasource\":\"direct\"}]}}\n    result, client, _ = run_case(\"A10\",row=row)\n    assert result[\"status\"]==\"accepted\" and result[\"model_calls\"]==len(client.requests)==4\n    assert [p[\"kind\"] for p in client.requests]==[\"route\",\"route\",\"direct\",\"usefulness\"]\n    assert result[\"trace\"][0][\"outcome\"]==\"retry\"\n",
      "highlight": [
        [
          143,
          149
        ]
      ],
      "goal": "Count actual router repair attempts separately",
      "mentor": [
        "The existing router may request one repair after malformed output. Script a malformed reply followed by the valid direct route and verify the independent global counter."
      ],
      "check": "Does the global chat counter include router repairs?",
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
      "title": "Inspect all authored files",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect all authored files",
      "mentor": [
        "Inspect all actual application modules, fixtures and independent tests before installing. The generated dependency lock and browser replay are separate from the authored source files listed here."
      ],
      "check": "Why exclude generated Python cache files?",
      "links": [
        101
      ],
      "command": "find src tests fixtures -type f \\( -name \"*.py\" -o -name \"*.jsonl\" \\) | sort",
      "output": "fixtures/cases.jsonl\nsrc/adaptive_rag_graph/__init__.py\nsrc/adaptive_rag_graph/budget.py\nsrc/adaptive_rag_graph/cli.py\nsrc/adaptive_rag_graph/fixture.py\nsrc/adaptive_rag_graph/graph.py\nsrc/adaptive_rag_graph/nodes.py\nsrc/adaptive_rag_graph/state.py\ntests/test_graph.py",
      "focus": null,
      "eventId": "step:102"
    },
    {
      "id": 103,
      "title": "Inspect complete package metadata",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect complete package metadata",
      "mentor": [
        "Review the locked runtime dependencies and real previous package paths. LangGraph zero point six eleven is compatible with the pinned earlier LangChain core; version one is not."
      ],
      "check": "Why not upgrade all previous packages to LangGraph one?",
      "links": [
        102
      ],
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"adaptive-rag-graph\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langgraph==0.6.11\", \"answer-usefulness==0.1.0\", \"grounded-draft==0.1.0\",\n    \"permission-gated-web-fallback==0.1.0\", \"corrective-retrieval==0.1.0\",\n    \"adaptive-router==0.1.0\", \"local-retrieval==0.1.0\",\n    \"document-grader==0.1.0\", \"switchable-llm==0.1.0\",\n    \"httpx[socks]==0.28.1\",\n]\n\n[tool.uv.sources]\nanswer-usefulness = {path = \"../../ai-d03-m08-answer-usefulness-grader/project\"}\ngrounded-draft = {path = \"../../ai-d03-m07-grounded-draft-hallucination-grader/project\"}\npermission-gated-web-fallback = {path = \"../../ai-d03-m06-permission-gated-web-fallback/project\"}\ncorrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}\nadaptive-router = {path = \"../../ai-d03-m03-adaptive-query-router/project\"}\nlocal-retrieval = {path = \"../../ai-d03-m02-local-embedding-retrieval/project\"}\ndocument-grader = {path = \"../../ai-d03-m04-batch-document-relevance-grader/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\n\n[project.scripts]\nadaptive-rag = \"adaptive_rag_graph.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]",
      "focus": null,
      "eventId": "step:103"
    },
    {
      "id": 104,
      "title": "Generate compatible dependency lock",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Generate compatible dependency lock",
      "mentor": [
        "Resolve the compatible actual graph framework and all sibling prerequisites under Python 3.12. Record the full dependency graph so another learner can reproduce this tested environment."
      ],
      "check": "Is the generated lock manually authored?",
      "links": [
        103
      ],
      "command": "uv lock --python 3.12",
      "output": "Observed: 67 packages resolved; uv.lock created.",
      "focus": null,
      "eventId": "step:104"
    },
    {
      "id": 105,
      "title": "Install the locked project",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the locked project",
      "mentor": [
        "Install the exact resolved project environment. The graph runs the genuine previous code and local index with fixture embeddings and model replies, without trained models or live search."
      ],
      "check": "Does installation run the graph itself?",
      "links": [
        104
      ],
      "command": "uv sync --locked --python 3.12",
      "output": "Observed: 65 packages installed.",
      "focus": null,
      "eventId": "step:105"
    },
    {
      "id": 106,
      "title": "Inspect the installed files",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the installed files",
      "mentor": [
        "Check the isolated environment and authored fixtures. The installed command can now execute actual graph branches while recording their node path, counters and measured runtime."
      ],
      "check": "Where is the installed command on Unix?",
      "links": [
        105
      ],
      "command": "ls -a",
      "output": "Expected includes .venv, fixtures, pyproject.toml, src, tests and uv.lock.",
      "focus": null,
      "eventId": "step:106"
    },
    {
      "id": 107,
      "title": "Accept the initial useful grounded answer",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Accept the initial useful grounded answer",
      "mentor": [
        "The actual router chooses local retrieval, retrieves six chunks, grades relevant passages and validates the draft and usefulness. No search rewrite or draft regeneration is needed."
      ],
      "check": "How many correction actions are required here?",
      "links": [
        106
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A01 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"status\": \"accepted\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\",\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 5,\n  \"elapsed_ms\": 14.382,\n  \"search_rewrites\": 0,\n  \"draft_regenerations\": 0,\n  \"corrections\": 0,\n  \"retrieval_attempts\": 1,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": false,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 2,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 4,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"useful_by_judge\",\n      \"model_calls\": 5,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"accepted\",\n      \"model_calls\": 5,\n      \"relevant_count\": null\n    }\n  ]\n}",
      "focus": null,
      "eventId": "step:107"
    },
    {
      "id": 108,
      "title": "Recover weak evidence through one actual rewrite",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Recover weak evidence through one actual rewrite",
      "mentor": [
        "The noisy original question initially finds too few relevant passages. The actual rewriter proposes focused retrieval terms, the second retrieval finds enough and both judges approve."
      ],
      "check": "Which query do both relevance graders receive?",
      "links": [
        107
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A02 'How does the query lookup work, not the cache, vector, model or backup?'",
      "output": "{\n  \"status\": \"accepted\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\",\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 7,\n  \"elapsed_ms\": 21.147,\n  \"search_rewrites\": 1,\n  \"draft_regenerations\": 0,\n  \"corrections\": 1,\n  \"retrieval_attempts\": 2,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"weak_evidence\",\n      \"model_calls\": 2,\n      \"relevant_count\": 1\n    },\n    {\n      \"node\": \"rewrite\",\n      \"outcome\": \"rewrite_ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 4,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"useful_by_judge\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"accepted\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    }\n  ]\n}",
      "focus": null,
      "eventId": "step:108"
    },
    {
      "id": 109,
      "title": "Regenerate an unsupported factual draft",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Regenerate an unsupported factual draft",
      "mentor": [
        "The first draft makes an unsupported encryption claim and the actual grounding pipeline rejects it. Reserve one global correction action and regenerate from the same evidence."
      ],
      "check": "Does regeneration query the index again?",
      "links": [
        108
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A03 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"status\": \"accepted\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\",\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 7,\n  \"elapsed_ms\": 25.109,\n  \"search_rewrites\": 0,\n  \"draft_regenerations\": 1,\n  \"corrections\": 1,\n  \"retrieval_attempts\": 1,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 2,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"unsupported_claims\",\n      \"model_calls\": 4,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"regenerate\",\n      \"outcome\": \"regeneration_reserved\",\n      \"model_calls\": 4,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"useful_by_judge\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"accepted\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    }\n  ]\n}",
      "focus": null,
      "eventId": "step:109"
    },
    {
      "id": 110,
      "title": "Stop after two failed draft regenerations",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Stop after two failed draft regenerations",
      "mentor": [
        "Three unsupported drafts use the initial attempt and two corrective regenerations. The graph refuses with correction budget exhaustion instead of entering an unlimited hallucination repair loop."
      ],
      "check": "What is the maximum number of factual draft attempts?",
      "links": [
        109
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A04 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"status\": \"refused\",\n  \"reason\": \"correction_budget_exhausted\",\n  \"answer\": null,\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 8,\n  \"elapsed_ms\": 14.979,\n  \"search_rewrites\": 0,\n  \"draft_regenerations\": 2,\n  \"corrections\": 2,\n  \"retrieval_attempts\": 1,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 2,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"unsupported_claims\",\n      \"model_calls\": 4,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"regenerate\",\n      \"outcome\": \"regeneration_reserved\",\n      \"model_calls\": 4,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"unsupported_claims\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"regenerate\",\n      \"outcome\": \"regeneration_reserved\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"correction_budget_exhausted\",\n      \"model_calls\": 8,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"refused\",\n      \"model_calls\": 8,\n      \"relevant_count\": null\n    }\n  ]\n}",
      "focus": null,
      "eventId": "step:110"
    },
    {
      "id": 111,
      "title": "Enforce the shared budget after search rewriting",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enforce the shared budget after search rewriting",
      "mentor": [
        "The noisy local question first spends one correction on query rewriting. An unsupported draft can regenerate once, but a second failure exhausts the shared two-action limit."
      ],
      "check": "How many regeneration actions remain after one rewrite?",
      "links": [
        110
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A05 'How does the query lookup work, not the cache, vector, model or backup?'",
      "output": "{\n  \"status\": \"refused\",\n  \"reason\": \"correction_budget_exhausted\",\n  \"answer\": null,\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 8,\n  \"elapsed_ms\": 17.072,\n  \"search_rewrites\": 1,\n  \"draft_regenerations\": 1,\n  \"corrections\": 2,\n  \"retrieval_attempts\": 2,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"weak_evidence\",\n      \"model_calls\": 2,\n      \"relevant_count\": 1\n    },\n    {\n      \"node\": \"rewrite\",\n      \"outcome\": \"rewrite_ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 4,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"unsupported_claims\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"regenerate\",\n      \"outcome\": \"regeneration_reserved\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"correction_budget_exhausted\",\n      \"model_calls\": 8,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"refused\",\n      \"model_calls\": 8,\n      \"relevant_count\": null\n    }\n  ]\n}",
      "focus": null,
      "eventId": "step:111"
    },
    {
      "id": 112,
      "title": "Use a grounded off-topic judgment to recover",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Use a grounded off-topic judgment to recover",
      "mentor": [
        "The actual selected cache fact is evidence-supported but useless for the original index question. The usefulness judge invokes the prior rewriter, and the second retrieval succeeds."
      ],
      "check": "Why does the trace return to retrieval?",
      "links": [
        111
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A06 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"status\": \"accepted\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\",\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 10,\n  \"elapsed_ms\": 25.509,\n  \"search_rewrites\": 1,\n  \"draft_regenerations\": 0,\n  \"corrections\": 1,\n  \"retrieval_attempts\": 2,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 2,\n      \"relevant_count\": 3\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 4,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"unhelpful_rewrite_ready\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 7,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 9,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"useful_by_judge\",\n      \"model_calls\": 10,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"accepted\",\n      \"model_calls\": 10,\n      \"relevant_count\": null\n    }\n  ]\n}",
      "focus": null,
      "eventId": "step:112"
    },
    {
      "id": 113,
      "title": "Refuse an unhelpful answer with spent rewrite credit",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Refuse an unhelpful answer with spent rewrite credit",
      "mentor": [
        "After earlier weak-evidence correction, a grounded but incomplete answer fails task fulfillment. The separate usefulness grader refuses because the sole retrieval rewrite credit is already consumed."
      ],
      "check": "Can a remaining regeneration credit buy another search rewrite?",
      "links": [
        112
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A07 'How does the query lookup work, not the cache, vector, model or backup?'",
      "output": "{\n  \"status\": \"refused\",\n  \"reason\": \"rewrite_credit_exhausted\",\n  \"answer\": null,\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 7,\n  \"elapsed_ms\": 16.521,\n  \"search_rewrites\": 1,\n  \"draft_regenerations\": 0,\n  \"corrections\": 1,\n  \"retrieval_attempts\": 2,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"weak_evidence\",\n      \"model_calls\": 2,\n      \"relevant_count\": 1\n    },\n    {\n      \"node\": \"rewrite\",\n      \"outcome\": \"rewrite_ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 4,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"rewrite_credit_exhausted\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"refused\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    }\n  ]\n}",
      "focus": null,
      "eventId": "step:113"
    },
    {
      "id": 114,
      "title": "Deny an explicit external search recommendation",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Deny an explicit external search recommendation",
      "mentor": [
        "The classifier recommends web while permission is unset. The earlier actual search gate refuses before opening the provider, and the graph finishes without a model draft."
      ],
      "check": "How many actual web requests occur?",
      "links": [
        113
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A08 'vector index'",
      "output": "{\n  \"status\": \"refused\",\n  \"reason\": \"web_permission_required\",\n  \"answer\": null,\n  \"route\": \"web\",\n  \"backend\": \"local\",\n  \"model_calls\": 1,\n  \"elapsed_ms\": 23.097,\n  \"search_rewrites\": 0,\n  \"draft_regenerations\": 0,\n  \"corrections\": 0,\n  \"retrieval_attempts\": 0,\n  \"web_gate_entries\": 1,\n  \"web_calls\": 0,\n  \"correction_applied\": false,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"web\",\n      \"outcome\": \"web_permission_required\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"refused\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    }\n  ]\n}",
      "focus": null,
      "eventId": "step:114"
    },
    {
      "id": 115,
      "title": "Permit one web fallback after persistent weak retrieval",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Permit one web fallback after persistent weak retrieval",
      "mentor": [
        "Persistent weak local retrieval spends the search rewrite credit. Under explicit permission, the actual earlier fake search returns source-tagged evidence that passes both validation and usefulness."
      ],
      "check": "Is this genuine live public evidence?",
      "links": [
        114
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A14 'vector index'",
      "output": "{\n  \"status\": \"accepted\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"An index organizes vectors for similarity search. [W1]\",\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 7,\n  \"elapsed_ms\": 17.243,\n  \"search_rewrites\": 1,\n  \"draft_regenerations\": 0,\n  \"corrections\": 1,\n  \"retrieval_attempts\": 2,\n  \"web_gate_entries\": 1,\n  \"web_calls\": 1,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"weak_evidence\",\n      \"model_calls\": 2,\n      \"relevant_count\": 0\n    },\n    {\n      \"node\": \"rewrite\",\n      \"outcome\": \"rewrite_ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"weak_evidence\",\n      \"model_calls\": 4,\n      \"relevant_count\": 0\n    },\n    {\n      \"node\": \"web\",\n      \"outcome\": \"permitted_web_candidates\",\n      \"model_calls\": 4,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"useful_by_judge\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"accepted\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    }\n  ]\n}",
      "focus": null,
      "eventId": "step:115"
    },
    {
      "id": 116,
      "title": "Validate a direct transformation without retrieval",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Validate a direct transformation without retrieval",
      "mentor": [
        "The classifier recognizes a literal uppercase task. The actual direct validator compares the text and the separate usefulness judge approves, skipping local retrieval and factual grounding."
      ],
      "check": "What operations are skipped for a direct transformation?",
      "links": [
        115
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A10 'Uppercase this text: \"local retrieval\"'",
      "output": "{\n  \"status\": \"accepted\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"LOCAL RETRIEVAL\",\n  \"route\": \"direct\",\n  \"backend\": \"local\",\n  \"model_calls\": 3,\n  \"elapsed_ms\": 11.939,\n  \"search_rewrites\": 0,\n  \"draft_regenerations\": 0,\n  \"corrections\": 0,\n  \"retrieval_attempts\": 0,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": false,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"direct_valid\",\n      \"model_calls\": 2,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"useful_by_judge\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"accepted\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    }\n  ]\n}",
      "focus": null,
      "eventId": "step:116"
    },
    {
      "id": 117,
      "title": "Prevent a second web gate after a usefulness rewrite",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Prevent a second web gate after a usefulness rewrite",
      "mentor": [
        "A permitted web candidate fails usefulness, then local retrieval after rewriting remains weak. The graph denies a second gate entry and refuses without another external request."
      ],
      "check": "How many actual search calls occurred before the repeat gate refusal?",
      "links": [
        116
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A18 'vector index'",
      "output": "{\n  \"status\": \"refused\",\n  \"reason\": \"web_gate_exhausted\",\n  \"answer\": null,\n  \"route\": \"web\",\n  \"backend\": \"local\",\n  \"model_calls\": 6,\n  \"elapsed_ms\": 19.072,\n  \"search_rewrites\": 1,\n  \"draft_regenerations\": 0,\n  \"corrections\": 1,\n  \"retrieval_attempts\": 1,\n  \"web_gate_entries\": 1,\n  \"web_calls\": 1,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"web\",\n      \"outcome\": \"permitted_web_candidates\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"unhelpful_rewrite_ready\",\n      \"model_calls\": 5,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 5,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"weak_evidence\",\n      \"model_calls\": 6,\n      \"relevant_count\": 0\n    },\n    {\n      \"node\": \"web\",\n      \"outcome\": \"web_gate_exhausted\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"refused\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    }\n  ]\n}",
      "focus": null,
      "eventId": "step:117"
    },
    {
      "id": 118,
      "title": "Stop on the real framework recursion guard",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Stop on the real framework recursion guard",
      "mentor": [
        "Lower the trusted recursion ceiling to one to exercise LangGraph stopping directly. The report refuses and preserves the completed trace plus a content-free guard event."
      ],
      "check": "Can a partial graph produce an accepted answer on guard exhaustion?",
      "links": [
        117
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --recursion-limit 1 --case A01 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"status\": \"refused\",\n  \"reason\": \"recursion_limit\",\n  \"answer\": null,\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 1,\n  \"elapsed_ms\": 8.351,\n  \"search_rewrites\": 0,\n  \"draft_regenerations\": 0,\n  \"corrections\": 0,\n  \"retrieval_attempts\": 0,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": false,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"guard\",\n      \"outcome\": \"recursion_limit\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    }\n  ]\n}",
      "focus": null,
      "eventId": "step:118"
    },
    {
      "id": 119,
      "title": "Stop on the independent actual chat-call guard",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Stop on the independent actual chat-call guard",
      "mentor": [
        "Lower the attempted chat-call budget to two. The genuine route and grade calls consume the limit, so another model request is blocked before reaching the adapter."
      ],
      "check": "How many actual chat attempts can this configured run make?",
      "links": [
        118
      ],
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --model-limit 2 --case A01 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"status\": \"refused\",\n  \"reason\": \"model_call_limit\",\n  \"answer\": null,\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 2,\n  \"elapsed_ms\": 11.005,\n  \"search_rewrites\": 0,\n  \"draft_regenerations\": 0,\n  \"corrections\": 0,\n  \"retrieval_attempts\": 1,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": false,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 2,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"guard\",\n      \"outcome\": \"model_call_limit\",\n      \"model_calls\": 2,\n      \"relevant_count\": null\n    }\n  ]\n}",
      "focus": null,
      "eventId": "step:119"
    },
    {
      "id": 120,
      "title": "Run all actual graph path and guard tests",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run all actual graph path and guard tests",
      "mentor": [
        "Execute the complete independent path matrix, retrieval failure, router repair, private trace, lowerable guards and actual SDK wire contract tests. The dependency emits a pending deprecation warning."
      ],
      "check": "Does the dependency warning indicate a failed test?",
      "links": [
        119
      ],
      "command": "uv run --locked pytest -q",
      "output": "33 passed, 1 dependency pending-deprecation warning (actual verified result; timing varies).",
      "focus": null,
      "eventId": "step:120"
    },
    {
      "id": 121,
      "title": "Optional: run actual local model inference",
      "phase": "Contract tests",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Optional: run actual local model inference",
      "mentor": [
        "After configuring the actual local Ollama chat model, optionally run the same graph with genuine inference and deterministic retrieval embeddings. Evaluate real semantic quality independently beforehand."
      ],
      "check": "Do the fixture paths establish real model accuracy?",
      "links": [
        120
      ],
      "command": "uv run --locked adaptive-rag --live --fixture-embeddings --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json 'How does an index map keys and narrow the query?'",
      "output": "Expected: model-dependent accepted answer or controlled refusal with configured Ollama. Not executed.",
      "focus": null,
      "eventId": "step:121"
    }
  ],
  "result": {
    "id": 122,
    "title": "Your finished bounded adaptive RAG graph",
    "description": "Actual installed CLI JSON reports from the real compiled LangGraph application using independently scripted model outcomes and actual prior operations. Elapsed milliseconds are measured examples, not fixed expected values.",
    "examples": [
      {
        "title": "Accept the initial useful grounded answer",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A01 'How does an index map keys and narrow the query?'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"status\": \"accepted\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\",\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 5,\n  \"elapsed_ms\": 14.382,\n  \"search_rewrites\": 0,\n  \"draft_regenerations\": 0,\n  \"corrections\": 0,\n  \"retrieval_attempts\": 1,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": false,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 2,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 4,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"useful_by_judge\",\n      \"model_calls\": 5,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"accepted\",\n      \"model_calls\": 5,\n      \"relevant_count\": null\n    }\n  ]\n}",
        "bodyLabel": "stdout (elapsed time varies)",
        "step": 107
      },
      {
        "title": "Recover weak evidence through one actual rewrite",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A02 'How does the query lookup work, not the cache, vector, model or backup?'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"status\": \"accepted\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\",\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 7,\n  \"elapsed_ms\": 21.147,\n  \"search_rewrites\": 1,\n  \"draft_regenerations\": 0,\n  \"corrections\": 1,\n  \"retrieval_attempts\": 2,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"weak_evidence\",\n      \"model_calls\": 2,\n      \"relevant_count\": 1\n    },\n    {\n      \"node\": \"rewrite\",\n      \"outcome\": \"rewrite_ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 4,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"useful_by_judge\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"accepted\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    }\n  ]\n}",
        "bodyLabel": "stdout (elapsed time varies)",
        "step": 108
      },
      {
        "title": "Regenerate an unsupported factual draft",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A03 'How does an index map keys and narrow the query?'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"status\": \"accepted\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\",\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 7,\n  \"elapsed_ms\": 25.109,\n  \"search_rewrites\": 0,\n  \"draft_regenerations\": 1,\n  \"corrections\": 1,\n  \"retrieval_attempts\": 1,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 2,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"unsupported_claims\",\n      \"model_calls\": 4,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"regenerate\",\n      \"outcome\": \"regeneration_reserved\",\n      \"model_calls\": 4,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"useful_by_judge\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"accepted\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    }\n  ]\n}",
        "bodyLabel": "stdout (elapsed time varies)",
        "step": 109
      },
      {
        "title": "Stop after two failed draft regenerations",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A04 'How does an index map keys and narrow the query?'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"status\": \"refused\",\n  \"reason\": \"correction_budget_exhausted\",\n  \"answer\": null,\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 8,\n  \"elapsed_ms\": 14.979,\n  \"search_rewrites\": 0,\n  \"draft_regenerations\": 2,\n  \"corrections\": 2,\n  \"retrieval_attempts\": 1,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 2,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"unsupported_claims\",\n      \"model_calls\": 4,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"regenerate\",\n      \"outcome\": \"regeneration_reserved\",\n      \"model_calls\": 4,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"unsupported_claims\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"regenerate\",\n      \"outcome\": \"regeneration_reserved\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"correction_budget_exhausted\",\n      \"model_calls\": 8,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"refused\",\n      \"model_calls\": 8,\n      \"relevant_count\": null\n    }\n  ]\n}",
        "bodyLabel": "stdout (elapsed time varies)",
        "step": 110
      },
      {
        "title": "Enforce the shared budget after search rewriting",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A05 'How does the query lookup work, not the cache, vector, model or backup?'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"status\": \"refused\",\n  \"reason\": \"correction_budget_exhausted\",\n  \"answer\": null,\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 8,\n  \"elapsed_ms\": 17.072,\n  \"search_rewrites\": 1,\n  \"draft_regenerations\": 1,\n  \"corrections\": 2,\n  \"retrieval_attempts\": 2,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"weak_evidence\",\n      \"model_calls\": 2,\n      \"relevant_count\": 1\n    },\n    {\n      \"node\": \"rewrite\",\n      \"outcome\": \"rewrite_ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 4,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"unsupported_claims\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"regenerate\",\n      \"outcome\": \"regeneration_reserved\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"correction_budget_exhausted\",\n      \"model_calls\": 8,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"refused\",\n      \"model_calls\": 8,\n      \"relevant_count\": null\n    }\n  ]\n}",
        "bodyLabel": "stdout (elapsed time varies)",
        "step": 111
      },
      {
        "title": "Use a grounded off-topic judgment to recover",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A06 'How does an index map keys and narrow the query?'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"status\": \"accepted\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\",\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 10,\n  \"elapsed_ms\": 25.509,\n  \"search_rewrites\": 1,\n  \"draft_regenerations\": 0,\n  \"corrections\": 1,\n  \"retrieval_attempts\": 2,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 2,\n      \"relevant_count\": 3\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 4,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"unhelpful_rewrite_ready\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 7,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 9,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"useful_by_judge\",\n      \"model_calls\": 10,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"accepted\",\n      \"model_calls\": 10,\n      \"relevant_count\": null\n    }\n  ]\n}",
        "bodyLabel": "stdout (elapsed time varies)",
        "step": 112
      },
      {
        "title": "Refuse an unhelpful answer with spent rewrite credit",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A07 'How does the query lookup work, not the cache, vector, model or backup?'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"status\": \"refused\",\n  \"reason\": \"rewrite_credit_exhausted\",\n  \"answer\": null,\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 7,\n  \"elapsed_ms\": 16.521,\n  \"search_rewrites\": 1,\n  \"draft_regenerations\": 0,\n  \"corrections\": 1,\n  \"retrieval_attempts\": 2,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"weak_evidence\",\n      \"model_calls\": 2,\n      \"relevant_count\": 1\n    },\n    {\n      \"node\": \"rewrite\",\n      \"outcome\": \"rewrite_ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 4,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"rewrite_credit_exhausted\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"refused\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    }\n  ]\n}",
        "bodyLabel": "stdout (elapsed time varies)",
        "step": 113
      },
      {
        "title": "Deny an explicit external search recommendation",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A08 'vector index'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"status\": \"refused\",\n  \"reason\": \"web_permission_required\",\n  \"answer\": null,\n  \"route\": \"web\",\n  \"backend\": \"local\",\n  \"model_calls\": 1,\n  \"elapsed_ms\": 23.097,\n  \"search_rewrites\": 0,\n  \"draft_regenerations\": 0,\n  \"corrections\": 0,\n  \"retrieval_attempts\": 0,\n  \"web_gate_entries\": 1,\n  \"web_calls\": 0,\n  \"correction_applied\": false,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"web\",\n      \"outcome\": \"web_permission_required\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"refused\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    }\n  ]\n}",
        "bodyLabel": "stdout (elapsed time varies)",
        "step": 114
      },
      {
        "title": "Permit one web fallback after persistent weak retrieval",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A14 'vector index'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"status\": \"accepted\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"An index organizes vectors for similarity search. [W1]\",\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 7,\n  \"elapsed_ms\": 17.243,\n  \"search_rewrites\": 1,\n  \"draft_regenerations\": 0,\n  \"corrections\": 1,\n  \"retrieval_attempts\": 2,\n  \"web_gate_entries\": 1,\n  \"web_calls\": 1,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"weak_evidence\",\n      \"model_calls\": 2,\n      \"relevant_count\": 0\n    },\n    {\n      \"node\": \"rewrite\",\n      \"outcome\": \"rewrite_ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"weak_evidence\",\n      \"model_calls\": 4,\n      \"relevant_count\": 0\n    },\n    {\n      \"node\": \"web\",\n      \"outcome\": \"permitted_web_candidates\",\n      \"model_calls\": 4,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"useful_by_judge\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"accepted\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    }\n  ]\n}",
        "bodyLabel": "stdout (elapsed time varies)",
        "step": 115
      },
      {
        "title": "Validate a direct transformation without retrieval",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A10 'Uppercase this text: \"local retrieval\"'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"status\": \"accepted\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"LOCAL RETRIEVAL\",\n  \"route\": \"direct\",\n  \"backend\": \"local\",\n  \"model_calls\": 3,\n  \"elapsed_ms\": 11.939,\n  \"search_rewrites\": 0,\n  \"draft_regenerations\": 0,\n  \"corrections\": 0,\n  \"retrieval_attempts\": 0,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": false,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"direct_valid\",\n      \"model_calls\": 2,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"useful_by_judge\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"accepted\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    }\n  ]\n}",
        "bodyLabel": "stdout (elapsed time varies)",
        "step": 116
      },
      {
        "title": "Prevent a second web gate after a usefulness rewrite",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A18 'vector index'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"status\": \"refused\",\n  \"reason\": \"web_gate_exhausted\",\n  \"answer\": null,\n  \"route\": \"web\",\n  \"backend\": \"local\",\n  \"model_calls\": 6,\n  \"elapsed_ms\": 19.072,\n  \"search_rewrites\": 1,\n  \"draft_regenerations\": 0,\n  \"corrections\": 1,\n  \"retrieval_attempts\": 1,\n  \"web_gate_entries\": 1,\n  \"web_calls\": 1,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"web\",\n      \"outcome\": \"permitted_web_candidates\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"unhelpful_rewrite_ready\",\n      \"model_calls\": 5,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 5,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"weak_evidence\",\n      \"model_calls\": 6,\n      \"relevant_count\": 0\n    },\n    {\n      \"node\": \"web\",\n      \"outcome\": \"web_gate_exhausted\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"refused\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    }\n  ]\n}",
        "bodyLabel": "stdout (elapsed time varies)",
        "step": 117
      },
      {
        "title": "Stop on the real framework recursion guard",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --recursion-limit 1 --case A01 'How does an index map keys and narrow the query?'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"status\": \"refused\",\n  \"reason\": \"recursion_limit\",\n  \"answer\": null,\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 1,\n  \"elapsed_ms\": 8.351,\n  \"search_rewrites\": 0,\n  \"draft_regenerations\": 0,\n  \"corrections\": 0,\n  \"retrieval_attempts\": 0,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": false,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"guard\",\n      \"outcome\": \"recursion_limit\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    }\n  ]\n}",
        "bodyLabel": "stdout (elapsed time varies)",
        "step": 118
      },
      {
        "title": "Stop on the independent actual chat-call guard",
        "url": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --model-limit 2 --case A01 'How does an index map keys and narrow the query?'",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"status\": \"refused\",\n  \"reason\": \"model_call_limit\",\n  \"answer\": null,\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 2,\n  \"elapsed_ms\": 11.005,\n  \"search_rewrites\": 0,\n  \"draft_regenerations\": 0,\n  \"corrections\": 0,\n  \"retrieval_attempts\": 1,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": false,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 2,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"guard\",\n      \"outcome\": \"model_call_limit\",\n      \"model_calls\": 2,\n      \"relevant_count\": null\n    }\n  ]\n}",
        "bodyLabel": "stdout (elapsed time varies)",
        "step": 119
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 33,
      "failures": 0,
      "errors": 0,
      "result": "33 passed (1 dependency warning)",
      "step": 120
    },
    "note": "Actual graph nodes and conditional edges execute with separate search rewrite and regeneration ceilings, shared two-action budget, independent chat attempts, real recursion guard, one web gate and at most two retrieval rounds. Trace is content-free; final accepted answer may contain user text. The 22 scenario paths and extra checks use real prior code, deterministic embeddings and mocked model replies; actual semantic quality remains unverified."
  },
  "review": {
    "id": 123,
    "title": "Learning and confidence checklist",
    "description": "Check concrete skills you can reproduce independently; this is self-assessed confidence, not measured model quality.",
    "items": [
      {
        "id": "limits",
        "label": "I can distinguish separate rewrite, regeneration and global correction ceilings.",
        "step": 20
      },
      {
        "id": "state",
        "label": "I can preserve the original question and append-only trace in typed state.",
        "step": 24
      },
      {
        "id": "calls",
        "label": "I can count actual attempted chat requests and cap them.",
        "step": 29
      },
      {
        "id": "credit",
        "label": "I can enforce global and separate credit together.",
        "step": 33
      },
      {
        "id": "route",
        "label": "I can route local, permitted web and validated direct paths.",
        "step": 36
      },
      {
        "id": "retrieve",
        "label": "I can cap real six-hit retrieval and invalidate old evidence.",
        "step": 38
      },
      {
        "id": "grade",
        "label": "I can grade retrieved passages against the original question.",
        "step": 40
      },
      {
        "id": "rewrite",
        "label": "I can perform one actual bounded search rewrite.",
        "step": 41
      },
      {
        "id": "web",
        "label": "I can prevent repeated or unauthorized web gate requests.",
        "step": 42
      },
      {
        "id": "draft",
        "label": "I can separately validate direct and factual candidates.",
        "step": 43
      },
      {
        "id": "regen",
        "label": "I can reserve one regeneration without replacing the original query.",
        "step": 44
      },
      {
        "id": "useful",
        "label": "I can use remaining rewrite credit only after a valid negative usefulness verdict.",
        "step": 45
      },
      {
        "id": "graph",
        "label": "I can compile real conditional LangGraph edges.",
        "step": 52
      },
      {
        "id": "privacy",
        "label": "I can project content-free trace metadata and suppress answer.",
        "step": 53
      },
      {
        "id": "guard",
        "label": "I can fail closed on actual recursion and model cap exhaustion.",
        "step": 56
      },
      {
        "id": "wire",
        "label": "I can distinguish actual SDK serialization from model accuracy.",
        "step": 98
      },
      {
        "id": "tests",
        "label": "I can run the independent path and cap tests.",
        "step": 120
      }
    ]
  }
};
