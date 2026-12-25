globalThis.MINI_PROJECT={
  "title": "Parallel Researchers with LangGraph Send",
  "projectId": "ai-d01-m10-parallel-researchers",
  "stack": [
    "Python 3.12",
    "LangGraph 1.0.5",
    "asyncio",
    "uv",
    "pytest",
    "Offline fixture"
  ],
  "files": [
    "pyproject.toml",
    "src/parallel_research/__init__.py",
    "src/parallel_research/graph.py",
    "src/parallel_research/fixture.py",
    "src/parallel_research/cli.py",
    "tests/test_parallel.py"
  ],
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
        "Start in the root of your cloned Mini Projects repository. Keeping the same directory structure lets uv locate the already implemented planner and evidence packages."
      ],
      "check": "What does pwd report?",
      "links": [],
      "command": "pwd",
      "output": "Expected: path ending in Mini-Projects.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create a separate project",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create a separate project",
      "mentor": [
        "With the repository root located, make a directory for the new lesson. Keep its source separate so the earlier projects remain intact and independently usable."
      ],
      "check": "Why use a separate project directory?",
      "links": [],
      "command": "mkdir -p ai-d01-m10-parallel-researchers/project",
      "output": "Expected: directory created; no output on success.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the source directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the source directory",
      "mentor": [
        "The new directory now exists. Move into its project subdirectory so all subsequent relative paths, package commands and source edits affect only this mini-project."
      ],
      "check": "What does cd change?",
      "links": [],
      "command": "cd ai-d01-m10-parallel-researchers/project",
      "output": "Expected: current directory is ai-d01-m10-parallel-researchers/project.",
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
        "Before authoring any code, confirm that the Python interpreter matches the earlier modular Python lesson. The package declares Python 3.12 so the environment is reproducible."
      ],
      "check": "Which Python series is required here?",
      "links": [],
      "command": "python --version",
      "output": "Verified environment: Python 3.12.16",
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
        "The interpreter is ready. Next confirm uv is present because it resolves the dependency graph, creates an isolated environment and installs our previously verified local package."
      ],
      "check": "What does uv manage?",
      "links": [],
      "command": "uv --version",
      "output": "Verified environment: uv 0.13.15",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create the package folder",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the package folder",
      "mentor": [
        "Reuse the src layout from D01-M21 instead of writing another packaging tutorial. This directory will hold the new typed fan-out graph, local fixture and command entry point."
      ],
      "check": "What belongs in the src directory?",
      "links": [],
      "command": "mkdir -p src/parallel_research",
      "output": "Expected: directory created.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create the test folder",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the test folder",
      "mentor": [
        "Keep tests separate from application code, as in the earlier Python projects. These files will verify both branch merging, failure isolation and bounded retries."
      ],
      "check": "Why keep test files separate?",
      "links": [],
      "command": "mkdir -p tests",
      "output": "Expected: directory created.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Inspect the starting folders",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the starting folders",
      "mentor": [
        "The package and test directories are ready. List their names to confirm you are at the source root before adding the package metadata and source files."
      ],
      "check": "What does ls display?",
      "links": [],
      "command": "ls",
      "output": "Expected: src  tests",
      "focus": null,
      "eventId": "step:8"
    },
    {
      "id": 9,
      "title": "Create pyproject.toml",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create pyproject.toml",
      "mentor": [
        "Create the metadata file in an isolated project directory. The new lesson installs and reuses the previous actual planning, graph state and evidence components without changing them."
      ],
      "check": "Why create pyproject.toml before editing?",
      "links": [],
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created.",
      "focus": null,
      "eventId": "file:pyproject.toml"
    },
    {
      "id": 10,
      "title": "Pin the existing build system",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Pin the existing build system",
      "mentor": [
        "Reuse the setuptools build backend from the preceding Python lessons. Pin the build requirement so the new graph application can be installed without changing earlier source packages."
      ],
      "check": "What is the build backend used here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Declare the dynamic graph package",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"parallel-researchers\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"research-question-planner==0.1.0\", \"langgraph==1.0.5\"]\n",
      "highlight": [
        [
          5,
          9
        ]
      ],
      "goal": "Declare the dynamic graph package",
      "mentor": [
        "Name this release and restrict it to Python 3.12. Pin the actual validated research planner and LangGraph version, whose Send feature will schedule the dynamic branches."
      ],
      "check": "Which LangGraph version is pinned?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 12,
      "title": "Register the installed command",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"parallel-researchers\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"research-question-planner==0.1.0\", \"langgraph==1.0.5\"]\n\n[project.scripts]\nparallel-research = \"parallel_research.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "highlight": [
        [
          11,
          15
        ]
      ],
      "goal": "Register the installed command",
      "mentor": [
        "Register a console command for the graph demo. Package discovery uses the established source directory layout so code can be imported from an isolated working directory."
      ],
      "check": "Which function handles the new CLI?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Resolve actual earlier research packages",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"parallel-researchers\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"research-question-planner==0.1.0\", \"langgraph==1.0.5\"]\n\n[project.scripts]\nparallel-research = \"parallel_research.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nresearch-question-planner = { path = \"../../ai-d01-m09-research-question-planner/project\" }\nlanggraph-state-reducers = { path = \"../../ai-d01-m08-langgraph-state-reducers/project\" }\ngrounded-claim-extraction = { path = \"../../ai-d01-m07-grounded-claim-extraction/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nsearch-evidence-store = { path = \"../../ai-d01-m06-search-evidence-store/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\nweb-search-tool = { path = \"../../ai-d01-m03-web-search-tool/project\" }\n",
      "highlight": [
        [
          17,
          24
        ]
      ],
      "goal": "Resolve actual earlier research packages",
      "mentor": [
        "Map the adjacent package sources for planner, graph state, grounded extraction, schema validation, evidence, prompts and search. This installs genuine reused implementations rather than copying their lessons."
      ],
      "check": "Why include transitive local package paths?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 14,
      "title": "Pin remaining contracts and tests",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"parallel-researchers\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"research-question-planner==0.1.0\", \"langgraph==1.0.5\"]\n\n[project.scripts]\nparallel-research = \"parallel_research.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nresearch-question-planner = { path = \"../../ai-d01-m09-research-question-planner/project\" }\nlanggraph-state-reducers = { path = \"../../ai-d01-m08-langgraph-state-reducers/project\" }\ngrounded-claim-extraction = { path = \"../../ai-d01-m07-grounded-claim-extraction/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nsearch-evidence-store = { path = \"../../ai-d01-m06-search-evidence-store/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\nweb-search-tool = { path = \"../../ai-d01-m03-web-search-tool/project\" }\nhttp-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          25,
          29
        ]
      ],
      "goal": "Pin remaining contracts and tests",
      "mentor": [
        "Finish mapping previous HTTP errors and typed source records, then pin pytest. All branch integration checks will execute against the same installed package versions as the CLI."
      ],
      "check": "Why pin pytest?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:14"
    },
    {
      "id": 15,
      "title": "Inspect dependency metadata",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect dependency metadata",
      "mentor": [
        "Read the completed metadata to confirm the project command and actual prior package sources. These dependencies connect the new graph to the earlier learner implementations."
      ],
      "check": "What does cat display?",
      "links": [],
      "command": "cat pyproject.toml",
      "output": "Expected:\n[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"parallel-researchers\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"research-question-planner==0.1.0\", \"langgraph==1.0.5\"]\n\n[project.scripts]\nparallel-research = \"parallel_research.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nresearch-question-planner = { path = \"../../ai-d01-m09-research-question-planner/project\" }\nlanggraph-state-reducers = { path = \"../../ai-d01-m08-langgraph-state-reducers/project\" }\ngrounded-claim-extraction = { path = \"../../ai-d01-m07-grounded-claim-extraction/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nsearch-evidence-store = { path = \"../../ai-d01-m06-search-evidence-store/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\nweb-search-tool = { path = \"../../ai-d01-m03-web-search-tool/project\" }\nhttp-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]",
      "focus": null,
      "eventId": "step:15"
    },
    {
      "id": 16,
      "title": "Create src/parallel_research/__init__.py",
      "phase": "Package foundations",
      "path": "src/parallel_research/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/parallel_research/__init__.py",
      "mentor": [
        "Create the package initializer before the graph implementation. A simple version establishes which release consumers are importing without running a model or research operation on import."
      ],
      "check": "Why create __init__.py before editing?",
      "links": [],
      "command": "touch src/parallel_research/__init__.py",
      "output": "Expected: empty src/parallel_research/__init__.py created.",
      "focus": null,
      "eventId": "file:src/parallel_research/__init__.py"
    },
    {
      "id": 17,
      "title": "Expose the package version",
      "phase": "Package foundations",
      "path": "src/parallel_research/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Expose the package version",
      "mentor": [
        "Declare the package version matching the metadata. Importing this file should make the version available without building the graph, scheduling researchers, or contacting a remote provider."
      ],
      "check": "Does importing the initializer start research?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:17"
    },
    {
      "id": 18,
      "title": "Create src/parallel_research/graph.py",
      "phase": "Typed branch state and Send",
      "path": "src/parallel_research/graph.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/parallel_research/graph.py",
      "mentor": [
        "Create the module that will define branch inputs, graph state and the actual LangGraph operations. Every dynamic branch needs its own identity and independent evidence store."
      ],
      "check": "Why create graph.py before editing?",
      "links": [],
      "command": "touch src/parallel_research/graph.py",
      "output": "Expected: empty src/parallel_research/graph.py created.",
      "focus": null,
      "eventId": "file:src/parallel_research/graph.py"
    },
    {
      "id": 19,
      "title": "Import asynchronous and typed state utilities",
      "phase": "Typed branch state and Send",
      "path": "src/parallel_research/graph.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n",
      "highlight": [
        [
          1,
          6
        ]
      ],
      "goal": "Import asynchronous and typed state utilities",
      "mentor": [
        "Import standard library tools for asynchronous waiting, typed callables, the execution meter, validated bounds and list addition. These reuse concepts from the previous bounded task concurrency lesson."
      ],
      "check": "Why import the add operator?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Import real graph and previously built components",
      "phase": "Typed branch state and Send",
      "path": "src/parallel_research/graph.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\n",
      "highlight": [
        [
          8,
          15
        ]
      ],
      "goal": "Import real graph and previously built components",
      "mentor": [
        "Import actual LangGraph StateGraph and Send, trace control, earlier evidence store, grounded extractor, typed client errors, research state, validated planner for the new graph branch implementation."
      ],
      "check": "Which object requests a dynamic worker invocation?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Define a typed branch input",
      "phase": "Typed branch state and Send",
      "path": "src/parallel_research/graph.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n",
      "highlight": [
        [
          16,
          21
        ]
      ],
      "goal": "Define a typed branch input",
      "mentor": [
        "Import the earlier SearchHit contract and create a minimal branch input containing a stable ID and sub-question. Send packets will carry this input to the researcher."
      ],
      "check": "Why send only these fields?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Define independent branch outcomes",
      "phase": "Typed branch state and Send",
      "path": "src/parallel_research/graph.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n",
      "highlight": [
        [
          24,
          29
        ]
      ],
      "goal": "Define independent branch outcomes",
      "mentor": [
        "Extend each input with a status, attempt count, optional error, cleaned evidence snapshot and accepted claim list. Even an unsuccessful researcher returns its own structured outcome record."
      ],
      "check": "Which fields retain branch provenance?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Extend the prior state with a reducer",
      "phase": "Typed branch state and Send",
      "path": "src/parallel_research/graph.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n",
      "highlight": [
        [
          32,
          38
        ]
      ],
      "goal": "Extend the prior state with a reducer",
      "mentor": [
        "Retain the earlier ResearchState findings reducer and add an independent list reducer for branch records. Keep the measured peak and completion history as single values written by merge."
      ],
      "check": "Why need a reducer on branches too?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Measure active researchers and finishing order",
      "phase": "Typed branch state and Send",
      "path": "src/parallel_research/graph.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n",
      "highlight": [
        [
          41,
          45
        ]
      ],
      "goal": "Measure active researchers and finishing order",
      "mentor": [
        "Add a per-invocation meter containing current active workers, maximum active workers and a completion list. Each graph run creates its own meter, preventing stale telemetry between runs."
      ],
      "check": "What does peak measure?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 25,
      "title": "Generate one Send packet per question",
      "phase": "Typed branch state and Send",
      "path": "src/parallel_research/graph.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n",
      "highlight": [
        [
          48,
          51
        ]
      ],
      "goal": "Generate one Send packet per question",
      "mentor": [
        "Build dynamic Send packets from the actual validated sub-question list. Each packet invokes the same researcher node with an ID incorporating the round and the question position."
      ],
      "check": "How many Send packets will a five-question plan create?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Verify exact branch coverage before merging",
      "phase": "Typed branch state and Send",
      "path": "src/parallel_research/graph.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n",
      "highlight": [
        [
          54,
          58
        ]
      ],
      "goal": "Verify exact branch coverage before merging",
      "mentor": [
        "At the join, compute expected IDs from the same Send routing rule and sort the returned branch records for deterministic processing. Reject missing or repeated branch IDs."
      ],
      "check": "Why compare both the set and the count?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Merge sources without overwriting and classify the batch",
      "phase": "Typed branch state and Send",
      "path": "src/parallel_research/graph.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n",
      "highlight": [
        [
          59,
          66
        ]
      ],
      "goal": "Merge sources without overwriting and classify the batch",
      "mentor": [
        "Copy the existing URL-title registry, add each harvested evidence URL without overwriting prior titles, and classify the batch based on successful branch outcomes. Return measured telemetry."
      ],
      "check": "Does partial verdict mean all findings were lost?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Wrap the actual validated planner",
      "phase": "Bound researchers and merge",
      "path": "src/parallel_research/graph.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n",
      "highlight": [
        [
          69,
          72
        ]
      ],
      "goal": "Wrap the actual validated planner",
      "mentor": [
        "Build the graph with injected model, search operation and extractor factory. The planning node invokes the earlier plan_node, which validates the result and updates only sub-questions."
      ],
      "check": "Which actual prior function validates the plan?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Initialize independent researcher state",
      "phase": "Bound researchers and merge",
      "path": "src/parallel_research/graph.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n\n    async def researcher(job: BranchInput) -> dict:\n        store = EvidenceStore()\n        attempts = 0\n        findings: list[Finding] = []\n        claims: list[dict] = []\n        status, error = \"error\", \"search_failed\"\n        meter.active += 1\n        meter.peak = max(meter.peak, meter.active)\n",
      "highlight": [
        [
          74,
          81
        ]
      ],
      "goal": "Initialize independent researcher state",
      "mentor": [
        "Start an async researcher using the branch input mapping. Allocate a fresh evidence store and result lists for each invocation, then record the active concurrency count."
      ],
      "check": "Why create a new EvidenceStore inside each worker?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Await search under one admitted deadline",
      "phase": "Bound researchers and merge",
      "path": "src/parallel_research/graph.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n\n    async def researcher(job: BranchInput) -> dict:\n        store = EvidenceStore()\n        attempts = 0\n        findings: list[Finding] = []\n        claims: list[dict] = []\n        status, error = \"error\", \"search_failed\"\n        meter.active += 1\n        meter.peak = max(meter.peak, meter.active)\n        try:\n            async with asyncio.timeout(timeout):\n                for attempts in range(1, 3):\n                    try:\n                        hits = await searcher(job, attempts)\n                        break\n",
      "highlight": [
        [
          82,
          87
        ]
      ],
      "goal": "Await search under one admitted deadline",
      "mentor": [
        "Begin protected execution with a cooperative timeout around search and retries. Attempt the injected search operation at most twice, await I/O and stop retrying on the first success."
      ],
      "check": "Why await the searcher?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 31,
      "title": "Retry only transient HTTP failures",
      "phase": "Bound researchers and merge",
      "path": "src/parallel_research/graph.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n\n    async def researcher(job: BranchInput) -> dict:\n        store = EvidenceStore()\n        attempts = 0\n        findings: list[Finding] = []\n        claims: list[dict] = []\n        status, error = \"error\", \"search_failed\"\n        meter.active += 1\n        meter.peak = max(meter.peak, meter.active)\n        try:\n            async with asyncio.timeout(timeout):\n                for attempts in range(1, 3):\n                    try:\n                        hits = await searcher(job, attempts)\n                        break\n                    except ClientError as exc:\n                        if exc.category != \"transient_http\" or attempts == 2:\n                            raise\n                        await asyncio.sleep(backoff)\n",
      "highlight": [
        [
          88,
          91
        ]
      ],
      "goal": "Retry only transient HTTP failures",
      "mentor": [
        "Catch the earlier typed client error and retry only its temporary HTTP category when another attempt remains. A fixed asynchronous pause avoids an immediate retry loop."
      ],
      "check": "What happens on a permanent client error?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Clean evidence and validate the extracted findings",
      "phase": "Bound researchers and merge",
      "path": "src/parallel_research/graph.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n\n    async def researcher(job: BranchInput) -> dict:\n        store = EvidenceStore()\n        attempts = 0\n        findings: list[Finding] = []\n        claims: list[dict] = []\n        status, error = \"error\", \"search_failed\"\n        meter.active += 1\n        meter.peak = max(meter.peak, meter.active)\n        try:\n            async with asyncio.timeout(timeout):\n                for attempts in range(1, 3):\n                    try:\n                        hits = await searcher(job, attempts)\n                        break\n                    except ClientError as exc:\n                        if exc.category != \"transient_http\" or attempts == 2:\n                            raise\n                        await asyncio.sleep(backoff)\n                store.ingest(hits)\n                error = \"extraction_rejected\"\n                raw = extract(extractor_factory(job), job[\"sub_question\"], store)\n                claims = raw[\"findings\"]\n                findings = [Finding.model_validate({\n                    key: item[key] for key in Finding.model_fields}) for item in claims]\n                status, error = raw[\"status\"], None\n",
      "highlight": [
        [
          92,
          98
        ]
      ],
      "goal": "Clean evidence and validate the extracted findings",
      "mentor": [
        "Ingest returned hits through the actual previous evidence store, then call the prior grounded extractor with an isolated fixture client. Convert verified claim dictionaries back into Finding objects."
      ],
      "check": "Why convert each accepted claim to Finding?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Isolate branch errors and release active count",
      "phase": "Bound researchers and merge",
      "path": "src/parallel_research/graph.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n\n    async def researcher(job: BranchInput) -> dict:\n        store = EvidenceStore()\n        attempts = 0\n        findings: list[Finding] = []\n        claims: list[dict] = []\n        status, error = \"error\", \"search_failed\"\n        meter.active += 1\n        meter.peak = max(meter.peak, meter.active)\n        try:\n            async with asyncio.timeout(timeout):\n                for attempts in range(1, 3):\n                    try:\n                        hits = await searcher(job, attempts)\n                        break\n                    except ClientError as exc:\n                        if exc.category != \"transient_http\" or attempts == 2:\n                            raise\n                        await asyncio.sleep(backoff)\n                store.ingest(hits)\n                error = \"extraction_rejected\"\n                raw = extract(extractor_factory(job), job[\"sub_question\"], store)\n                claims = raw[\"findings\"]\n                findings = [Finding.model_validate({\n                    key: item[key] for key in Finding.model_fields}) for item in claims]\n                status, error = raw[\"status\"], None\n        except ClientError as exc:\n            error = exc.category if exc.category in (\"transient_http\", \"client_http\") else \"search_failed\"\n        except TimeoutError:\n            status, error = \"timeout\", \"timeout\"\n        except Exception:\n            pass\n        finally:\n            meter.active -= 1\n",
      "highlight": [
        [
          99,
          106
        ]
      ],
      "goal": "Isolate branch errors and release active count",
      "mentor": [
        "Translate known client failures and timeouts to controlled branch outcomes, retaining the extraction-stage error for validation failures. Always release the active counter, including when cancellation propagates."
      ],
      "check": "Why does this boundary not catch cancellation?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Return additive updates rather than full state",
      "phase": "Bound researchers and merge",
      "path": "src/parallel_research/graph.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n\n    async def researcher(job: BranchInput) -> dict:\n        store = EvidenceStore()\n        attempts = 0\n        findings: list[Finding] = []\n        claims: list[dict] = []\n        status, error = \"error\", \"search_failed\"\n        meter.active += 1\n        meter.peak = max(meter.peak, meter.active)\n        try:\n            async with asyncio.timeout(timeout):\n                for attempts in range(1, 3):\n                    try:\n                        hits = await searcher(job, attempts)\n                        break\n                    except ClientError as exc:\n                        if exc.category != \"transient_http\" or attempts == 2:\n                            raise\n                        await asyncio.sleep(backoff)\n                store.ingest(hits)\n                error = \"extraction_rejected\"\n                raw = extract(extractor_factory(job), job[\"sub_question\"], store)\n                claims = raw[\"findings\"]\n                findings = [Finding.model_validate({\n                    key: item[key] for key in Finding.model_fields}) for item in claims]\n                status, error = raw[\"status\"], None\n        except ClientError as exc:\n            error = exc.category if exc.category in (\"transient_http\", \"client_http\") else \"search_failed\"\n        except TimeoutError:\n            status, error = \"timeout\", \"timeout\"\n        except Exception:\n            pass\n        finally:\n            meter.active -= 1\n        meter.completed.append(job[\"id\"])\n        result: BranchResult = {**job, \"status\": status, \"attempts\": attempts,\n                                \"error\": error, \"evidence\": store.snapshot(), \"claims\": claims}\n        return {\"branches\": [result], \"findings\": findings}\n",
      "highlight": [
        [
          107,
          110
        ]
      ],
      "goal": "Return additive updates rather than full state",
      "mentor": [
        "Record the finished branch ID and assemble its own status, attempts, evidence and accepted claims. Return one list of branch results and the new findings only."
      ],
      "check": "Why return only these two update fields?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Register planner researcher and merge nodes",
      "phase": "Bound researchers and merge",
      "path": "src/parallel_research/graph.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n\n    async def researcher(job: BranchInput) -> dict:\n        store = EvidenceStore()\n        attempts = 0\n        findings: list[Finding] = []\n        claims: list[dict] = []\n        status, error = \"error\", \"search_failed\"\n        meter.active += 1\n        meter.peak = max(meter.peak, meter.active)\n        try:\n            async with asyncio.timeout(timeout):\n                for attempts in range(1, 3):\n                    try:\n                        hits = await searcher(job, attempts)\n                        break\n                    except ClientError as exc:\n                        if exc.category != \"transient_http\" or attempts == 2:\n                            raise\n                        await asyncio.sleep(backoff)\n                store.ingest(hits)\n                error = \"extraction_rejected\"\n                raw = extract(extractor_factory(job), job[\"sub_question\"], store)\n                claims = raw[\"findings\"]\n                findings = [Finding.model_validate({\n                    key: item[key] for key in Finding.model_fields}) for item in claims]\n                status, error = raw[\"status\"], None\n        except ClientError as exc:\n            error = exc.category if exc.category in (\"transient_http\", \"client_http\") else \"search_failed\"\n        except TimeoutError:\n            status, error = \"timeout\", \"timeout\"\n        except Exception:\n            pass\n        finally:\n            meter.active -= 1\n        meter.completed.append(job[\"id\"])\n        result: BranchResult = {**job, \"status\": status, \"attempts\": attempts,\n                                \"error\": error, \"evidence\": store.snapshot(), \"claims\": claims}\n        return {\"branches\": [result], \"findings\": findings}\n\n    def merge(state: ParallelState) -> dict:\n        return finish(state, meter)\n\n    builder = StateGraph(ParallelState)\n    builder.add_node(\"plan\", plan)\n    builder.add_node(\"researcher\", researcher, input_schema=BranchInput)\n    builder.add_node(\"merge\", merge)\n",
      "highlight": [
        [
          112,
          118
        ]
      ],
      "goal": "Register planner researcher and merge nodes",
      "mentor": [
        "Connect the merge wrapper to the verified finish function, then instantiate the real StateGraph. Register a single reusable researcher node whose input schema matches Send packets."
      ],
      "check": "Does each sub-question require a separately named graph node?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 36,
      "title": "Connect dynamic fan-out and join",
      "phase": "Bound researchers and merge",
      "path": "src/parallel_research/graph.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n\n    async def researcher(job: BranchInput) -> dict:\n        store = EvidenceStore()\n        attempts = 0\n        findings: list[Finding] = []\n        claims: list[dict] = []\n        status, error = \"error\", \"search_failed\"\n        meter.active += 1\n        meter.peak = max(meter.peak, meter.active)\n        try:\n            async with asyncio.timeout(timeout):\n                for attempts in range(1, 3):\n                    try:\n                        hits = await searcher(job, attempts)\n                        break\n                    except ClientError as exc:\n                        if exc.category != \"transient_http\" or attempts == 2:\n                            raise\n                        await asyncio.sleep(backoff)\n                store.ingest(hits)\n                error = \"extraction_rejected\"\n                raw = extract(extractor_factory(job), job[\"sub_question\"], store)\n                claims = raw[\"findings\"]\n                findings = [Finding.model_validate({\n                    key: item[key] for key in Finding.model_fields}) for item in claims]\n                status, error = raw[\"status\"], None\n        except ClientError as exc:\n            error = exc.category if exc.category in (\"transient_http\", \"client_http\") else \"search_failed\"\n        except TimeoutError:\n            status, error = \"timeout\", \"timeout\"\n        except Exception:\n            pass\n        finally:\n            meter.active -= 1\n        meter.completed.append(job[\"id\"])\n        result: BranchResult = {**job, \"status\": status, \"attempts\": attempts,\n                                \"error\": error, \"evidence\": store.snapshot(), \"claims\": claims}\n        return {\"branches\": [result], \"findings\": findings}\n\n    def merge(state: ParallelState) -> dict:\n        return finish(state, meter)\n\n    builder = StateGraph(ParallelState)\n    builder.add_node(\"plan\", plan)\n    builder.add_node(\"researcher\", researcher, input_schema=BranchInput)\n    builder.add_node(\"merge\", merge)\n    builder.add_edge(START, \"plan\")\n    builder.add_conditional_edges(\"plan\", send_researchers, [\"researcher\"])\n    builder.add_edge(\"researcher\", \"merge\")\n    builder.add_edge(\"merge\", END)\n    return builder.compile()\n",
      "highlight": [
        [
          119,
          123
        ]
      ],
      "goal": "Connect dynamic fan-out and join",
      "mentor": [
        "Wire the graph from START to plan, then use conditional edges to dispatch Send packets. Connect all researcher updates to merge and terminate the graph at END."
      ],
      "check": "What does add_conditional_edges do here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Validate runtime bounds before graph execution",
      "phase": "Bound researchers and merge",
      "path": "src/parallel_research/graph.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n\n    async def researcher(job: BranchInput) -> dict:\n        store = EvidenceStore()\n        attempts = 0\n        findings: list[Finding] = []\n        claims: list[dict] = []\n        status, error = \"error\", \"search_failed\"\n        meter.active += 1\n        meter.peak = max(meter.peak, meter.active)\n        try:\n            async with asyncio.timeout(timeout):\n                for attempts in range(1, 3):\n                    try:\n                        hits = await searcher(job, attempts)\n                        break\n                    except ClientError as exc:\n                        if exc.category != \"transient_http\" or attempts == 2:\n                            raise\n                        await asyncio.sleep(backoff)\n                store.ingest(hits)\n                error = \"extraction_rejected\"\n                raw = extract(extractor_factory(job), job[\"sub_question\"], store)\n                claims = raw[\"findings\"]\n                findings = [Finding.model_validate({\n                    key: item[key] for key in Finding.model_fields}) for item in claims]\n                status, error = raw[\"status\"], None\n        except ClientError as exc:\n            error = exc.category if exc.category in (\"transient_http\", \"client_http\") else \"search_failed\"\n        except TimeoutError:\n            status, error = \"timeout\", \"timeout\"\n        except Exception:\n            pass\n        finally:\n            meter.active -= 1\n        meter.completed.append(job[\"id\"])\n        result: BranchResult = {**job, \"status\": status, \"attempts\": attempts,\n                                \"error\": error, \"evidence\": store.snapshot(), \"claims\": claims}\n        return {\"branches\": [result], \"findings\": findings}\n\n    def merge(state: ParallelState) -> dict:\n        return finish(state, meter)\n\n    builder = StateGraph(ParallelState)\n    builder.add_node(\"plan\", plan)\n    builder.add_node(\"researcher\", researcher, input_schema=BranchInput)\n    builder.add_node(\"merge\", merge)\n    builder.add_edge(START, \"plan\")\n    builder.add_conditional_edges(\"plan\", send_researchers, [\"researcher\"])\n    builder.add_edge(\"researcher\", \"merge\")\n    builder.add_edge(\"merge\", END)\n    return builder.compile()\n\n\nasync def run_parallel(state: ResearchState, model, searcher: Search, extractor_factory: Callable,\n                       *, limit: int = 2, backoff: float = 0.01,\n                       timeout: float = 0.5) -> ParallelState:\n    if type(limit) is not int or not 1 <= limit <= 5:\n        raise ValueError(\"invalid_concurrency_limit\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"invalid_backoff\")\n    if not isfinite(timeout) or timeout <= 0:\n",
      "highlight": [
        [
          126,
          133
        ]
      ],
      "goal": "Validate runtime bounds before graph execution",
      "mentor": [
        "Expose an asynchronous runner that accepts earlier research state and injected components. Validate concurrency, fixed backoff and cooperative timeout settings before constructing the actual graph or performing research."
      ],
      "check": "What is the supported concurrency range?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Invoke LangGraph with a real concurrency limit",
      "phase": "Bound researchers and merge",
      "path": "src/parallel_research/graph.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n\n    async def researcher(job: BranchInput) -> dict:\n        store = EvidenceStore()\n        attempts = 0\n        findings: list[Finding] = []\n        claims: list[dict] = []\n        status, error = \"error\", \"search_failed\"\n        meter.active += 1\n        meter.peak = max(meter.peak, meter.active)\n        try:\n            async with asyncio.timeout(timeout):\n                for attempts in range(1, 3):\n                    try:\n                        hits = await searcher(job, attempts)\n                        break\n                    except ClientError as exc:\n                        if exc.category != \"transient_http\" or attempts == 2:\n                            raise\n                        await asyncio.sleep(backoff)\n                store.ingest(hits)\n                error = \"extraction_rejected\"\n                raw = extract(extractor_factory(job), job[\"sub_question\"], store)\n                claims = raw[\"findings\"]\n                findings = [Finding.model_validate({\n                    key: item[key] for key in Finding.model_fields}) for item in claims]\n                status, error = raw[\"status\"], None\n        except ClientError as exc:\n            error = exc.category if exc.category in (\"transient_http\", \"client_http\") else \"search_failed\"\n        except TimeoutError:\n            status, error = \"timeout\", \"timeout\"\n        except Exception:\n            pass\n        finally:\n            meter.active -= 1\n        meter.completed.append(job[\"id\"])\n        result: BranchResult = {**job, \"status\": status, \"attempts\": attempts,\n                                \"error\": error, \"evidence\": store.snapshot(), \"claims\": claims}\n        return {\"branches\": [result], \"findings\": findings}\n\n    def merge(state: ParallelState) -> dict:\n        return finish(state, meter)\n\n    builder = StateGraph(ParallelState)\n    builder.add_node(\"plan\", plan)\n    builder.add_node(\"researcher\", researcher, input_schema=BranchInput)\n    builder.add_node(\"merge\", merge)\n    builder.add_edge(START, \"plan\")\n    builder.add_conditional_edges(\"plan\", send_researchers, [\"researcher\"])\n    builder.add_edge(\"researcher\", \"merge\")\n    builder.add_edge(\"merge\", END)\n    return builder.compile()\n\n\nasync def run_parallel(state: ResearchState, model, searcher: Search, extractor_factory: Callable,\n                       *, limit: int = 2, backoff: float = 0.01,\n                       timeout: float = 0.5) -> ParallelState:\n    if type(limit) is not int or not 1 <= limit <= 5:\n        raise ValueError(\"invalid_concurrency_limit\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"invalid_backoff\")\n    if not isfinite(timeout) or timeout <= 0:\n        raise ValueError(\"invalid_timeout\")\n    meter = Meter()\n    graph = build_graph(model, searcher, extractor_factory,\n                        backoff=backoff, timeout=timeout, meter=meter)\n    with tracing_context(enabled=False):\n        result = await graph.ainvoke({**state, \"branches\": []},\n                                     config={\"max_concurrency\": limit, \"recursion_limit\": 8})\n",
      "highlight": [
        [
          134,
          140
        ]
      ],
      "goal": "Invoke LangGraph with a real concurrency limit",
      "mentor": [
        "Complete timeout validation, create a fresh meter and compile the graph with the injected components. Disable tracing and await actual LangGraph execution with its configured scheduler capacity."
      ],
      "check": "Which graph config option bounds concurrent researchers?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Assert the observed concurrency invariant",
      "phase": "Bound researchers and merge",
      "path": "src/parallel_research/graph.py",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n\n    async def researcher(job: BranchInput) -> dict:\n        store = EvidenceStore()\n        attempts = 0\n        findings: list[Finding] = []\n        claims: list[dict] = []\n        status, error = \"error\", \"search_failed\"\n        meter.active += 1\n        meter.peak = max(meter.peak, meter.active)\n        try:\n            async with asyncio.timeout(timeout):\n                for attempts in range(1, 3):\n                    try:\n                        hits = await searcher(job, attempts)\n                        break\n                    except ClientError as exc:\n                        if exc.category != \"transient_http\" or attempts == 2:\n                            raise\n                        await asyncio.sleep(backoff)\n                store.ingest(hits)\n                error = \"extraction_rejected\"\n                raw = extract(extractor_factory(job), job[\"sub_question\"], store)\n                claims = raw[\"findings\"]\n                findings = [Finding.model_validate({\n                    key: item[key] for key in Finding.model_fields}) for item in claims]\n                status, error = raw[\"status\"], None\n        except ClientError as exc:\n            error = exc.category if exc.category in (\"transient_http\", \"client_http\") else \"search_failed\"\n        except TimeoutError:\n            status, error = \"timeout\", \"timeout\"\n        except Exception:\n            pass\n        finally:\n            meter.active -= 1\n        meter.completed.append(job[\"id\"])\n        result: BranchResult = {**job, \"status\": status, \"attempts\": attempts,\n                                \"error\": error, \"evidence\": store.snapshot(), \"claims\": claims}\n        return {\"branches\": [result], \"findings\": findings}\n\n    def merge(state: ParallelState) -> dict:\n        return finish(state, meter)\n\n    builder = StateGraph(ParallelState)\n    builder.add_node(\"plan\", plan)\n    builder.add_node(\"researcher\", researcher, input_schema=BranchInput)\n    builder.add_node(\"merge\", merge)\n    builder.add_edge(START, \"plan\")\n    builder.add_conditional_edges(\"plan\", send_researchers, [\"researcher\"])\n    builder.add_edge(\"researcher\", \"merge\")\n    builder.add_edge(\"merge\", END)\n    return builder.compile()\n\n\nasync def run_parallel(state: ResearchState, model, searcher: Search, extractor_factory: Callable,\n                       *, limit: int = 2, backoff: float = 0.01,\n                       timeout: float = 0.5) -> ParallelState:\n    if type(limit) is not int or not 1 <= limit <= 5:\n        raise ValueError(\"invalid_concurrency_limit\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"invalid_backoff\")\n    if not isfinite(timeout) or timeout <= 0:\n        raise ValueError(\"invalid_timeout\")\n    meter = Meter()\n    graph = build_graph(model, searcher, extractor_factory,\n                        backoff=backoff, timeout=timeout, meter=meter)\n    with tracing_context(enabled=False):\n        result = await graph.ainvoke({**state, \"branches\": []},\n                                     config={\"max_concurrency\": limit, \"recursion_limit\": 8})\n    if meter.active != 0 or meter.peak > limit:\n        raise RuntimeError(\"concurrency_invariant\")\n    return result\n",
      "highlight": [
        [
          141,
          143
        ]
      ],
      "goal": "Assert the observed concurrency invariant",
      "mentor": [
        "After the graph finishes, ensure all researchers have left their active sections and measured peak stayed within the requested limit. Return the actual graph result only after checking."
      ],
      "check": "Why verify peak after invoking the graph?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Create src/parallel_research/fixture.py",
      "phase": "Script local search and extraction",
      "path": "src/parallel_research/fixture.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/parallel_research/fixture.py",
      "mentor": [
        "Create entirely local fixture providers for both search and extraction. The interfaces plug into previous real validation code and simulate failures without making network or model requests."
      ],
      "check": "Why create fixture.py before editing?",
      "links": [],
      "command": "touch src/parallel_research/fixture.py",
      "output": "Expected: empty src/parallel_research/fixture.py created.",
      "focus": null,
      "eventId": "file:src/parallel_research/fixture.py"
    },
    {
      "id": 41,
      "title": "Import fixture and previous validation interfaces",
      "phase": "Script local search and extraction",
      "path": "src/parallel_research/fixture.py",
      "snapshot": "import asyncio\nimport json\n\nfrom grounded_claims.extract import INSUFFICIENT, sentences\nfrom http_json_client.client import Attempt, ClientError\nfrom prompt_controls.provider import Reply\nfrom research_planner.fixtures import SAMPLES\nfrom web_search_tool.search import search\n\nfrom .graph import BranchInput\n",
      "highlight": [
        [
          1,
          10
        ]
      ],
      "goal": "Import fixture and previous validation interfaces",
      "mentor": [
        "Import JSON and asynchronous waiting, previous extraction helpers, typed HTTP errors, reply data, planner examples and actual search function. These allow scripted providers to exercise the same boundaries."
      ],
      "check": "Which prior function normalizes raw search results?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Declare seven cases and traffic evidence examples",
      "phase": "Script local search and extraction",
      "path": "src/parallel_research/fixture.py",
      "snapshot": "import asyncio\nimport json\n\nfrom grounded_claims.extract import INSUFFICIENT, sentences\nfrom http_json_client.client import Attempt, ClientError\nfrom prompt_controls.provider import Reply\nfrom research_planner.fixtures import SAMPLES\nfrom web_search_tool.search import search\n\nfrom .graph import BranchInput\n\n\nCASES = (\"partial\", \"all-success\", \"retry\", \"exhausted\", \"insufficient\", \"forged\", \"timeout\")\nTRAFFIC = [\n    (\"Pricing example assumes fewer trips at congested times.\",\n     \"Pricing example assumes some drivers change their travel time.\"),\n    (\"Transit example considers more frequent service on busy routes.\",\n     \"Transit example considers shorter waiting times for riders.\"),\n    (\"Distribution example considers fees affecting low-income drivers.\",\n     \"Distribution example considers exemptions for households with limited options.\"),\n",
      "highlight": [
        [
          13,
          20
        ]
      ],
      "goal": "Declare seven cases and traffic evidence examples",
      "mentor": [
        "List the supported fixture scenarios and three pairs of invented traffic research sentences. These are illustrative examples, not empirical claims or fetched sources, and support the three-question plan."
      ],
      "check": "Are these traffic sentences real research findings?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Create one local provider per attempt",
      "phase": "Script local search and extraction",
      "path": "src/parallel_research/fixture.py",
      "snapshot": "import asyncio\nimport json\n\nfrom grounded_claims.extract import INSUFFICIENT, sentences\nfrom http_json_client.client import Attempt, ClientError\nfrom prompt_controls.provider import Reply\nfrom research_planner.fixtures import SAMPLES\nfrom web_search_tool.search import search\n\nfrom .graph import BranchInput\n\n\nCASES = (\"partial\", \"all-success\", \"retry\", \"exhausted\", \"insufficient\", \"forged\", \"timeout\")\nTRAFFIC = [\n    (\"Pricing example assumes fewer trips at congested times.\",\n     \"Pricing example assumes some drivers change their travel time.\"),\n    (\"Transit example considers more frequent service on busy routes.\",\n     \"Transit example considers shorter waiting times for riders.\"),\n    (\"Distribution example considers fees affecting low-income drivers.\",\n     \"Distribution example considers exemptions for households with limited options.\"),\n]\n\n\nclass FixtureProvider:\n    def __init__(self, index: int, case: str, attempt: int, question: str):\n        self.index, self.case, self.attempt = index, case, attempt\n        self.question = question\n",
      "highlight": [
        [
          21,
          27
        ]
      ],
      "goal": "Create one local provider per attempt",
      "mentor": [
        "Finish the fixture data list and define the injected provider that holds branch index, scenario, attempt number and exact query. New instances keep lookup state isolated across workers."
      ],
      "check": "How does the provider know which branch is executing?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Simulate permanent and rate-limit errors",
      "phase": "Script local search and extraction",
      "path": "src/parallel_research/fixture.py",
      "snapshot": "import asyncio\nimport json\n\nfrom grounded_claims.extract import INSUFFICIENT, sentences\nfrom http_json_client.client import Attempt, ClientError\nfrom prompt_controls.provider import Reply\nfrom research_planner.fixtures import SAMPLES\nfrom web_search_tool.search import search\n\nfrom .graph import BranchInput\n\n\nCASES = (\"partial\", \"all-success\", \"retry\", \"exhausted\", \"insufficient\", \"forged\", \"timeout\")\nTRAFFIC = [\n    (\"Pricing example assumes fewer trips at congested times.\",\n     \"Pricing example assumes some drivers change their travel time.\"),\n    (\"Transit example considers more frequent service on busy routes.\",\n     \"Transit example considers shorter waiting times for riders.\"),\n    (\"Distribution example considers fees affecting low-income drivers.\",\n     \"Distribution example considers exemptions for households with limited options.\"),\n]\n\n\nclass FixtureProvider:\n    def __init__(self, index: int, case: str, attempt: int, question: str):\n        self.index, self.case, self.attempt = index, case, attempt\n        self.question = question\n\n    def fetch(self, query: str, limit: int):\n        if query != self.question:\n            raise ValueError(\"unexpected_fixture_query\")\n        if self.index == 2 and self.case == \"partial\":\n            raise ClientError(\"client_http\", [Attempt(\"POST\", 400, 0.0, \"client_http\")])\n        if self.index == 2 and (self.case == \"exhausted\" or\n                                self.case == \"retry\" and self.attempt == 1):\n            raise ClientError(\"transient_http\", [Attempt(\"POST\", 429, 0.0, \"transient_http\")])\n",
      "highlight": [
        [
          29,
          36
        ]
      ],
      "goal": "Simulate permanent and rate-limit errors",
      "mentor": [
        "Implement the provider fetch method and check the assigned query. For the second branch, simulate a permanent HTTP error, transient exhaustion or one temporary rate-limit failure according to the case."
      ],
      "check": "What case simulates a 429 then success?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Return raw evidence for actual normalization",
      "phase": "Script local search and extraction",
      "path": "src/parallel_research/fixture.py",
      "snapshot": "import asyncio\nimport json\n\nfrom grounded_claims.extract import INSUFFICIENT, sentences\nfrom http_json_client.client import Attempt, ClientError\nfrom prompt_controls.provider import Reply\nfrom research_planner.fixtures import SAMPLES\nfrom web_search_tool.search import search\n\nfrom .graph import BranchInput\n\n\nCASES = (\"partial\", \"all-success\", \"retry\", \"exhausted\", \"insufficient\", \"forged\", \"timeout\")\nTRAFFIC = [\n    (\"Pricing example assumes fewer trips at congested times.\",\n     \"Pricing example assumes some drivers change their travel time.\"),\n    (\"Transit example considers more frequent service on busy routes.\",\n     \"Transit example considers shorter waiting times for riders.\"),\n    (\"Distribution example considers fees affecting low-income drivers.\",\n     \"Distribution example considers exemptions for households with limited options.\"),\n]\n\n\nclass FixtureProvider:\n    def __init__(self, index: int, case: str, attempt: int, question: str):\n        self.index, self.case, self.attempt = index, case, attempt\n        self.question = question\n\n    def fetch(self, query: str, limit: int):\n        if query != self.question:\n            raise ValueError(\"unexpected_fixture_query\")\n        if self.index == 2 and self.case == \"partial\":\n            raise ClientError(\"client_http\", [Attempt(\"POST\", 400, 0.0, \"client_http\")])\n        if self.index == 2 and (self.case == \"exhausted\" or\n                                self.case == \"retry\" and self.attempt == 1):\n            raise ClientError(\"transient_http\", [Attempt(\"POST\", 429, 0.0, \"transient_http\")])\n        snippets = TRAFFIC[self.index - 1] if self.question in [q for _, q in SAMPLES[\"traffic\"][1]] else (\n            f\"Fixture example A explores the issue: {query.rstrip('?')}.\",\n            f\"Fixture example B examines the issue: {query.rstrip('?')}.\")\n        hits = [{\"title\": f\"Local fixture {self.index}.{i}\", \"content\": snippet,\n                 \"url\": f\"https://branch-{self.index}.example/source-{i}\"}\n                for i, snippet in enumerate(snippets, 1)]\n        if self.index == 2 and self.case == \"insufficient\":\n            hits = hits[:1]\n",
      "highlight": [
        [
          37,
          44
        ]
      ],
      "goal": "Return raw evidence for actual normalization",
      "mentor": [
        "Choose topic-specific traffic examples or generic labeled fixture sentences for other planner topics, assemble raw result dictionaries, and optionally return one snippet to simulate insufficient evidence."
      ],
      "check": "Where does raw result validation happen?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 46,
      "title": "Expose the asynchronous local search adapter",
      "phase": "Script local search and extraction",
      "path": "src/parallel_research/fixture.py",
      "snapshot": "import asyncio\nimport json\n\nfrom grounded_claims.extract import INSUFFICIENT, sentences\nfrom http_json_client.client import Attempt, ClientError\nfrom prompt_controls.provider import Reply\nfrom research_planner.fixtures import SAMPLES\nfrom web_search_tool.search import search\n\nfrom .graph import BranchInput\n\n\nCASES = (\"partial\", \"all-success\", \"retry\", \"exhausted\", \"insufficient\", \"forged\", \"timeout\")\nTRAFFIC = [\n    (\"Pricing example assumes fewer trips at congested times.\",\n     \"Pricing example assumes some drivers change their travel time.\"),\n    (\"Transit example considers more frequent service on busy routes.\",\n     \"Transit example considers shorter waiting times for riders.\"),\n    (\"Distribution example considers fees affecting low-income drivers.\",\n     \"Distribution example considers exemptions for households with limited options.\"),\n]\n\n\nclass FixtureProvider:\n    def __init__(self, index: int, case: str, attempt: int, question: str):\n        self.index, self.case, self.attempt = index, case, attempt\n        self.question = question\n\n    def fetch(self, query: str, limit: int):\n        if query != self.question:\n            raise ValueError(\"unexpected_fixture_query\")\n        if self.index == 2 and self.case == \"partial\":\n            raise ClientError(\"client_http\", [Attempt(\"POST\", 400, 0.0, \"client_http\")])\n        if self.index == 2 and (self.case == \"exhausted\" or\n                                self.case == \"retry\" and self.attempt == 1):\n            raise ClientError(\"transient_http\", [Attempt(\"POST\", 429, 0.0, \"transient_http\")])\n        snippets = TRAFFIC[self.index - 1] if self.question in [q for _, q in SAMPLES[\"traffic\"][1]] else (\n            f\"Fixture example A explores the issue: {query.rstrip('?')}.\",\n            f\"Fixture example B examines the issue: {query.rstrip('?')}.\")\n        hits = [{\"title\": f\"Local fixture {self.index}.{i}\", \"content\": snippet,\n                 \"url\": f\"https://branch-{self.index}.example/source-{i}\"}\n                for i, snippet in enumerate(snippets, 1)]\n        if self.index == 2 and self.case == \"insufficient\":\n            hits = hits[:1]\n        return {\"results\": hits[:limit]}, (Attempt(\"POST\", 200, 0.0, \"success\"),)\n\n\ndef fixture_search(case: str):\n    async def lookup(job: BranchInput, attempt: int):\n        index = int(job[\"id\"].rsplit(\"q\", 1)[1])\n        await asyncio.sleep(1.0 if case == \"timeout\" and index == 2 else\n                            0.04 if index == 1 else 0.01)\n",
      "highlight": [
        [
          45,
          52
        ]
      ],
      "goal": "Expose the asynchronous local search adapter",
      "mentor": [
        "Return raw results through the existing provider schema and create an async lookup wrapper. Derive its branch position from the stable ID and simulate variable I/O delay or timeout."
      ],
      "check": "Which fixture is deliberately slower than the deadline?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Call the previous search cleaner",
      "phase": "Script local search and extraction",
      "path": "src/parallel_research/fixture.py",
      "snapshot": "import asyncio\nimport json\n\nfrom grounded_claims.extract import INSUFFICIENT, sentences\nfrom http_json_client.client import Attempt, ClientError\nfrom prompt_controls.provider import Reply\nfrom research_planner.fixtures import SAMPLES\nfrom web_search_tool.search import search\n\nfrom .graph import BranchInput\n\n\nCASES = (\"partial\", \"all-success\", \"retry\", \"exhausted\", \"insufficient\", \"forged\", \"timeout\")\nTRAFFIC = [\n    (\"Pricing example assumes fewer trips at congested times.\",\n     \"Pricing example assumes some drivers change their travel time.\"),\n    (\"Transit example considers more frequent service on busy routes.\",\n     \"Transit example considers shorter waiting times for riders.\"),\n    (\"Distribution example considers fees affecting low-income drivers.\",\n     \"Distribution example considers exemptions for households with limited options.\"),\n]\n\n\nclass FixtureProvider:\n    def __init__(self, index: int, case: str, attempt: int, question: str):\n        self.index, self.case, self.attempt = index, case, attempt\n        self.question = question\n\n    def fetch(self, query: str, limit: int):\n        if query != self.question:\n            raise ValueError(\"unexpected_fixture_query\")\n        if self.index == 2 and self.case == \"partial\":\n            raise ClientError(\"client_http\", [Attempt(\"POST\", 400, 0.0, \"client_http\")])\n        if self.index == 2 and (self.case == \"exhausted\" or\n                                self.case == \"retry\" and self.attempt == 1):\n            raise ClientError(\"transient_http\", [Attempt(\"POST\", 429, 0.0, \"transient_http\")])\n        snippets = TRAFFIC[self.index - 1] if self.question in [q for _, q in SAMPLES[\"traffic\"][1]] else (\n            f\"Fixture example A explores the issue: {query.rstrip('?')}.\",\n            f\"Fixture example B examines the issue: {query.rstrip('?')}.\")\n        hits = [{\"title\": f\"Local fixture {self.index}.{i}\", \"content\": snippet,\n                 \"url\": f\"https://branch-{self.index}.example/source-{i}\"}\n                for i, snippet in enumerate(snippets, 1)]\n        if self.index == 2 and self.case == \"insufficient\":\n            hits = hits[:1]\n        return {\"results\": hits[:limit]}, (Attempt(\"POST\", 200, 0.0, \"success\"),)\n\n\ndef fixture_search(case: str):\n    async def lookup(job: BranchInput, attempt: int):\n        index = int(job[\"id\"].rsplit(\"q\", 1)[1])\n        await asyncio.sleep(1.0 if case == \"timeout\" and index == 2 else\n                            0.04 if index == 1 else 0.01)\n        hits, _ = search(job[\"sub_question\"], FixtureProvider(\n            index, case, attempt, job[\"sub_question\"]), limit=5)\n        return hits\n\n    return lookup\n",
      "highlight": [
        [
          53,
          57
        ]
      ],
      "goal": "Call the previous search cleaner",
      "mentor": [
        "Invoke the actual previous search function with the assigned sub-question and its isolated local provider. Return validated SearchHit objects for the branch evidence store to clean further."
      ],
      "check": "Does the fixture bypass the real search cleaner?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Create a local extraction client",
      "phase": "Script local search and extraction",
      "path": "src/parallel_research/fixture.py",
      "snapshot": "import asyncio\nimport json\n\nfrom grounded_claims.extract import INSUFFICIENT, sentences\nfrom http_json_client.client import Attempt, ClientError\nfrom prompt_controls.provider import Reply\nfrom research_planner.fixtures import SAMPLES\nfrom web_search_tool.search import search\n\nfrom .graph import BranchInput\n\n\nCASES = (\"partial\", \"all-success\", \"retry\", \"exhausted\", \"insufficient\", \"forged\", \"timeout\")\nTRAFFIC = [\n    (\"Pricing example assumes fewer trips at congested times.\",\n     \"Pricing example assumes some drivers change their travel time.\"),\n    (\"Transit example considers more frequent service on busy routes.\",\n     \"Transit example considers shorter waiting times for riders.\"),\n    (\"Distribution example considers fees affecting low-income drivers.\",\n     \"Distribution example considers exemptions for households with limited options.\"),\n]\n\n\nclass FixtureProvider:\n    def __init__(self, index: int, case: str, attempt: int, question: str):\n        self.index, self.case, self.attempt = index, case, attempt\n        self.question = question\n\n    def fetch(self, query: str, limit: int):\n        if query != self.question:\n            raise ValueError(\"unexpected_fixture_query\")\n        if self.index == 2 and self.case == \"partial\":\n            raise ClientError(\"client_http\", [Attempt(\"POST\", 400, 0.0, \"client_http\")])\n        if self.index == 2 and (self.case == \"exhausted\" or\n                                self.case == \"retry\" and self.attempt == 1):\n            raise ClientError(\"transient_http\", [Attempt(\"POST\", 429, 0.0, \"transient_http\")])\n        snippets = TRAFFIC[self.index - 1] if self.question in [q for _, q in SAMPLES[\"traffic\"][1]] else (\n            f\"Fixture example A explores the issue: {query.rstrip('?')}.\",\n            f\"Fixture example B examines the issue: {query.rstrip('?')}.\")\n        hits = [{\"title\": f\"Local fixture {self.index}.{i}\", \"content\": snippet,\n                 \"url\": f\"https://branch-{self.index}.example/source-{i}\"}\n                for i, snippet in enumerate(snippets, 1)]\n        if self.index == 2 and self.case == \"insufficient\":\n            hits = hits[:1]\n        return {\"results\": hits[:limit]}, (Attempt(\"POST\", 200, 0.0, \"success\"),)\n\n\ndef fixture_search(case: str):\n    async def lookup(job: BranchInput, attempt: int):\n        index = int(job[\"id\"].rsplit(\"q\", 1)[1])\n        await asyncio.sleep(1.0 if case == \"timeout\" and index == 2 else\n                            0.04 if index == 1 else 0.01)\n        hits, _ = search(job[\"sub_question\"], FixtureProvider(\n            index, case, attempt, job[\"sub_question\"]), limit=5)\n        return hits\n\n    return lookup\n\n\nclass FixtureExtractor:\n    def __init__(self, forge: bool):\n        self.forge = forge\n        self.responses = self\n\n    def create(self, **payload) -> Reply:\n        data = json.loads(payload[\"input\"][-1][\"content\"])\n        claims, seen = [], set()\n",
      "highlight": [
        [
          60,
          67
        ]
      ],
      "goal": "Create a local extraction client",
      "mentor": [
        "Define an isolated Responses-style fixture client that reads the actual serialized user request from the previous extractor. Track claims and seen sentences before selecting grounded fixture output."
      ],
      "check": "Why read the actual submitted request?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 49,
      "title": "Build candidate claims from exact supplied snippets",
      "phase": "Script local search and extraction",
      "path": "src/parallel_research/fixture.py",
      "snapshot": "import asyncio\nimport json\n\nfrom grounded_claims.extract import INSUFFICIENT, sentences\nfrom http_json_client.client import Attempt, ClientError\nfrom prompt_controls.provider import Reply\nfrom research_planner.fixtures import SAMPLES\nfrom web_search_tool.search import search\n\nfrom .graph import BranchInput\n\n\nCASES = (\"partial\", \"all-success\", \"retry\", \"exhausted\", \"insufficient\", \"forged\", \"timeout\")\nTRAFFIC = [\n    (\"Pricing example assumes fewer trips at congested times.\",\n     \"Pricing example assumes some drivers change their travel time.\"),\n    (\"Transit example considers more frequent service on busy routes.\",\n     \"Transit example considers shorter waiting times for riders.\"),\n    (\"Distribution example considers fees affecting low-income drivers.\",\n     \"Distribution example considers exemptions for households with limited options.\"),\n]\n\n\nclass FixtureProvider:\n    def __init__(self, index: int, case: str, attempt: int, question: str):\n        self.index, self.case, self.attempt = index, case, attempt\n        self.question = question\n\n    def fetch(self, query: str, limit: int):\n        if query != self.question:\n            raise ValueError(\"unexpected_fixture_query\")\n        if self.index == 2 and self.case == \"partial\":\n            raise ClientError(\"client_http\", [Attempt(\"POST\", 400, 0.0, \"client_http\")])\n        if self.index == 2 and (self.case == \"exhausted\" or\n                                self.case == \"retry\" and self.attempt == 1):\n            raise ClientError(\"transient_http\", [Attempt(\"POST\", 429, 0.0, \"transient_http\")])\n        snippets = TRAFFIC[self.index - 1] if self.question in [q for _, q in SAMPLES[\"traffic\"][1]] else (\n            f\"Fixture example A explores the issue: {query.rstrip('?')}.\",\n            f\"Fixture example B examines the issue: {query.rstrip('?')}.\")\n        hits = [{\"title\": f\"Local fixture {self.index}.{i}\", \"content\": snippet,\n                 \"url\": f\"https://branch-{self.index}.example/source-{i}\"}\n                for i, snippet in enumerate(snippets, 1)]\n        if self.index == 2 and self.case == \"insufficient\":\n            hits = hits[:1]\n        return {\"results\": hits[:limit]}, (Attempt(\"POST\", 200, 0.0, \"success\"),)\n\n\ndef fixture_search(case: str):\n    async def lookup(job: BranchInput, attempt: int):\n        index = int(job[\"id\"].rsplit(\"q\", 1)[1])\n        await asyncio.sleep(1.0 if case == \"timeout\" and index == 2 else\n                            0.04 if index == 1 else 0.01)\n        hits, _ = search(job[\"sub_question\"], FixtureProvider(\n            index, case, attempt, job[\"sub_question\"]), limit=5)\n        return hits\n\n    return lookup\n\n\nclass FixtureExtractor:\n    def __init__(self, forge: bool):\n        self.forge = forge\n        self.responses = self\n\n    def create(self, **payload) -> Reply:\n        data = json.loads(payload[\"input\"][-1][\"content\"])\n        claims, seen = [], set()\n        for item in data[\"evidence\"]:\n            for claim in sorted(sentences(item[\"snippet\"])):\n                if claim not in seen:\n                    seen.add(claim)\n                    claims.append({\"sub_question\": data[\"sub_question\"], \"claim\": claim,\n                                   \"url\": item[\"url\"], \"supporting_snippet\": item[\"snippet\"]})\n",
      "highlight": [
        [
          68,
          73
        ]
      ],
      "goal": "Build candidate claims from exact supplied snippets",
      "mentor": [
        "Iterate the provided evidence records and distinct complete sentences, retaining each exact URL and supporting snippet. This fixture mirrors the grounded response contract without generating new research."
      ],
      "check": "Where does each claim sentence originate?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 50,
      "title": "Script insufficiency and a forged-reference rejection",
      "phase": "Script local search and extraction",
      "path": "src/parallel_research/fixture.py",
      "snapshot": "import asyncio\nimport json\n\nfrom grounded_claims.extract import INSUFFICIENT, sentences\nfrom http_json_client.client import Attempt, ClientError\nfrom prompt_controls.provider import Reply\nfrom research_planner.fixtures import SAMPLES\nfrom web_search_tool.search import search\n\nfrom .graph import BranchInput\n\n\nCASES = (\"partial\", \"all-success\", \"retry\", \"exhausted\", \"insufficient\", \"forged\", \"timeout\")\nTRAFFIC = [\n    (\"Pricing example assumes fewer trips at congested times.\",\n     \"Pricing example assumes some drivers change their travel time.\"),\n    (\"Transit example considers more frequent service on busy routes.\",\n     \"Transit example considers shorter waiting times for riders.\"),\n    (\"Distribution example considers fees affecting low-income drivers.\",\n     \"Distribution example considers exemptions for households with limited options.\"),\n]\n\n\nclass FixtureProvider:\n    def __init__(self, index: int, case: str, attempt: int, question: str):\n        self.index, self.case, self.attempt = index, case, attempt\n        self.question = question\n\n    def fetch(self, query: str, limit: int):\n        if query != self.question:\n            raise ValueError(\"unexpected_fixture_query\")\n        if self.index == 2 and self.case == \"partial\":\n            raise ClientError(\"client_http\", [Attempt(\"POST\", 400, 0.0, \"client_http\")])\n        if self.index == 2 and (self.case == \"exhausted\" or\n                                self.case == \"retry\" and self.attempt == 1):\n            raise ClientError(\"transient_http\", [Attempt(\"POST\", 429, 0.0, \"transient_http\")])\n        snippets = TRAFFIC[self.index - 1] if self.question in [q for _, q in SAMPLES[\"traffic\"][1]] else (\n            f\"Fixture example A explores the issue: {query.rstrip('?')}.\",\n            f\"Fixture example B examines the issue: {query.rstrip('?')}.\")\n        hits = [{\"title\": f\"Local fixture {self.index}.{i}\", \"content\": snippet,\n                 \"url\": f\"https://branch-{self.index}.example/source-{i}\"}\n                for i, snippet in enumerate(snippets, 1)]\n        if self.index == 2 and self.case == \"insufficient\":\n            hits = hits[:1]\n        return {\"results\": hits[:limit]}, (Attempt(\"POST\", 200, 0.0, \"success\"),)\n\n\ndef fixture_search(case: str):\n    async def lookup(job: BranchInput, attempt: int):\n        index = int(job[\"id\"].rsplit(\"q\", 1)[1])\n        await asyncio.sleep(1.0 if case == \"timeout\" and index == 2 else\n                            0.04 if index == 1 else 0.01)\n        hits, _ = search(job[\"sub_question\"], FixtureProvider(\n            index, case, attempt, job[\"sub_question\"]), limit=5)\n        return hits\n\n    return lookup\n\n\nclass FixtureExtractor:\n    def __init__(self, forge: bool):\n        self.forge = forge\n        self.responses = self\n\n    def create(self, **payload) -> Reply:\n        data = json.loads(payload[\"input\"][-1][\"content\"])\n        claims, seen = [], set()\n        for item in data[\"evidence\"]:\n            for claim in sorted(sentences(item[\"snippet\"])):\n                if claim not in seen:\n                    seen.add(claim)\n                    claims.append({\"sub_question\": data[\"sub_question\"], \"claim\": claim,\n                                   \"url\": item[\"url\"], \"supporting_snippet\": item[\"snippet\"]})\n        if len(claims) < 2:\n            raw = {\"status\": \"insufficient\", \"reason\": INSUFFICIENT, \"findings\": []}\n        else:\n            raw = {\"status\": \"findings\", \"reason\": None, \"findings\": claims[:4]}\n            if self.forge:\n                raw[\"findings\"][0][\"url\"] = \"https://invented.example/never-fetched\"\n        return Reply(json.dumps(raw), None)\n",
      "highlight": [
        [
          74,
          80
        ]
      ],
      "goal": "Script insufficiency and a forged-reference rejection",
      "mentor": [
        "Return an explicit insufficient result if fewer than two different sentences exist; otherwise return up to four candidates. The forged case deliberately changes a URL for the real validator to reject."
      ],
      "check": "Is the forged fixture accepted as evidence?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 51,
      "title": "Create a new extractor for each branch",
      "phase": "Script local search and extraction",
      "path": "src/parallel_research/fixture.py",
      "snapshot": "import asyncio\nimport json\n\nfrom grounded_claims.extract import INSUFFICIENT, sentences\nfrom http_json_client.client import Attempt, ClientError\nfrom prompt_controls.provider import Reply\nfrom research_planner.fixtures import SAMPLES\nfrom web_search_tool.search import search\n\nfrom .graph import BranchInput\n\n\nCASES = (\"partial\", \"all-success\", \"retry\", \"exhausted\", \"insufficient\", \"forged\", \"timeout\")\nTRAFFIC = [\n    (\"Pricing example assumes fewer trips at congested times.\",\n     \"Pricing example assumes some drivers change their travel time.\"),\n    (\"Transit example considers more frequent service on busy routes.\",\n     \"Transit example considers shorter waiting times for riders.\"),\n    (\"Distribution example considers fees affecting low-income drivers.\",\n     \"Distribution example considers exemptions for households with limited options.\"),\n]\n\n\nclass FixtureProvider:\n    def __init__(self, index: int, case: str, attempt: int, question: str):\n        self.index, self.case, self.attempt = index, case, attempt\n        self.question = question\n\n    def fetch(self, query: str, limit: int):\n        if query != self.question:\n            raise ValueError(\"unexpected_fixture_query\")\n        if self.index == 2 and self.case == \"partial\":\n            raise ClientError(\"client_http\", [Attempt(\"POST\", 400, 0.0, \"client_http\")])\n        if self.index == 2 and (self.case == \"exhausted\" or\n                                self.case == \"retry\" and self.attempt == 1):\n            raise ClientError(\"transient_http\", [Attempt(\"POST\", 429, 0.0, \"transient_http\")])\n        snippets = TRAFFIC[self.index - 1] if self.question in [q for _, q in SAMPLES[\"traffic\"][1]] else (\n            f\"Fixture example A explores the issue: {query.rstrip('?')}.\",\n            f\"Fixture example B examines the issue: {query.rstrip('?')}.\")\n        hits = [{\"title\": f\"Local fixture {self.index}.{i}\", \"content\": snippet,\n                 \"url\": f\"https://branch-{self.index}.example/source-{i}\"}\n                for i, snippet in enumerate(snippets, 1)]\n        if self.index == 2 and self.case == \"insufficient\":\n            hits = hits[:1]\n        return {\"results\": hits[:limit]}, (Attempt(\"POST\", 200, 0.0, \"success\"),)\n\n\ndef fixture_search(case: str):\n    async def lookup(job: BranchInput, attempt: int):\n        index = int(job[\"id\"].rsplit(\"q\", 1)[1])\n        await asyncio.sleep(1.0 if case == \"timeout\" and index == 2 else\n                            0.04 if index == 1 else 0.01)\n        hits, _ = search(job[\"sub_question\"], FixtureProvider(\n            index, case, attempt, job[\"sub_question\"]), limit=5)\n        return hits\n\n    return lookup\n\n\nclass FixtureExtractor:\n    def __init__(self, forge: bool):\n        self.forge = forge\n        self.responses = self\n\n    def create(self, **payload) -> Reply:\n        data = json.loads(payload[\"input\"][-1][\"content\"])\n        claims, seen = [], set()\n        for item in data[\"evidence\"]:\n            for claim in sorted(sentences(item[\"snippet\"])):\n                if claim not in seen:\n                    seen.add(claim)\n                    claims.append({\"sub_question\": data[\"sub_question\"], \"claim\": claim,\n                                   \"url\": item[\"url\"], \"supporting_snippet\": item[\"snippet\"]})\n        if len(claims) < 2:\n            raw = {\"status\": \"insufficient\", \"reason\": INSUFFICIENT, \"findings\": []}\n        else:\n            raw = {\"status\": \"findings\", \"reason\": None, \"findings\": claims[:4]}\n            if self.forge:\n                raw[\"findings\"][0][\"url\"] = \"https://invented.example/never-fetched\"\n        return Reply(json.dumps(raw), None)\n\n\ndef fixture_extractor(case: str):\n    return lambda job: FixtureExtractor(case == \"forged\" and job[\"id\"].endswith(\"-q2\"))\n",
      "highlight": [
        [
          83,
          84
        ]
      ],
      "goal": "Create a new extractor for each branch",
      "mentor": [
        "Expose a factory that receives the fixture scenario and creates an independent extractor for any researcher. Only the second branch receives the forged URL switch in that case."
      ],
      "check": "Why construct a new fixture client for each branch?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 52,
      "title": "Create src/parallel_research/cli.py",
      "phase": "Build the CLI",
      "path": "src/parallel_research/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/parallel_research/cli.py",
      "mentor": [
        "Create a command adapter for choosing a fixture plan, scenario and concurrency limit. It will execute the real async graph and print its complete JSON state locally."
      ],
      "check": "Why create cli.py before editing?",
      "links": [],
      "command": "touch src/parallel_research/cli.py",
      "output": "Expected: empty src/parallel_research/cli.py created.",
      "focus": null,
      "eventId": "file:src/parallel_research/cli.py"
    },
    {
      "id": 53,
      "title": "Connect the CLI to actual graph components",
      "phase": "Build the CLI",
      "path": "src/parallel_research/cli.py",
      "snapshot": "import argparse\nimport asyncio\nimport json\n\nfrom research_graph.graph import json_ready\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\n\nfrom .fixture import CASES, fixture_extractor, fixture_search\nfrom .graph import run_parallel\n",
      "highlight": [
        [
          1,
          10
        ]
      ],
      "goal": "Connect the CLI to actual graph components",
      "mentor": [
        "Import the Python command, event loop and JSON libraries, then connect to the earlier graph serializer, initial state and planner fixture along with the new graph runner."
      ],
      "check": "Why reuse json_ready from the previous graph?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 54,
      "title": "Parse fixture plan and concurrency options",
      "phase": "Build the CLI",
      "path": "src/parallel_research/cli.py",
      "snapshot": "import argparse\nimport asyncio\nimport json\n\nfrom research_graph.graph import json_ready\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\n\nfrom .fixture import CASES, fixture_extractor, fixture_search\nfrom .graph import run_parallel\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run LangGraph Send with local fixture researchers.\")\n    parser.add_argument(\"--case\", choices=CASES, default=\"partial\")\n    parser.add_argument(\"--sample\", choices=tuple(SAMPLES), default=\"traffic\")\n    parser.add_argument(\"--limit\", type=int, default=2)\n    args = parser.parse_args()\n    state = initial_state(SAMPLES[args.sample][0])\n",
      "highlight": [
        [
          13,
          19
        ]
      ],
      "goal": "Parse fixture plan and concurrency options",
      "mentor": [
        "Define the command and argument options for case, sample and concurrency. Select the original question from the earlier planner examples and initialize the previous typed research state."
      ],
      "check": "What is the default sample?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:54"
    },
    {
      "id": 55,
      "title": "Run the actual async graph and serialize state",
      "phase": "Build the CLI",
      "path": "src/parallel_research/cli.py",
      "snapshot": "import argparse\nimport asyncio\nimport json\n\nfrom research_graph.graph import json_ready\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\n\nfrom .fixture import CASES, fixture_extractor, fixture_search\nfrom .graph import run_parallel\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run LangGraph Send with local fixture researchers.\")\n    parser.add_argument(\"--case\", choices=CASES, default=\"partial\")\n    parser.add_argument(\"--sample\", choices=tuple(SAMPLES), default=\"traffic\")\n    parser.add_argument(\"--limit\", type=int, default=2)\n    args = parser.parse_args()\n    state = initial_state(SAMPLES[args.sample][0])\n    try:\n        result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(args.case),\n                                          fixture_extractor(args.case), limit=args.limit))\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps({\"mode\": \"OFFLINE FIXTURE\", **json_ready(result)}))\n    return 0\n",
      "highlight": [
        [
          20,
          26
        ]
      ],
      "goal": "Run the actual async graph and serialize state",
      "mentor": [
        "Use asyncio.run to execute the compiled LangGraph invocation with isolated search and extractor factories. Handle invalid settings through the parser and print the actual result explicitly labeled offline."
      ],
      "check": "Does the command call a live model or search service?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Expose a direct script entry point",
      "phase": "Build the CLI",
      "path": "src/parallel_research/cli.py",
      "snapshot": "import argparse\nimport asyncio\nimport json\n\nfrom research_graph.graph import json_ready\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\n\nfrom .fixture import CASES, fixture_extractor, fixture_search\nfrom .graph import run_parallel\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run LangGraph Send with local fixture researchers.\")\n    parser.add_argument(\"--case\", choices=CASES, default=\"partial\")\n    parser.add_argument(\"--sample\", choices=tuple(SAMPLES), default=\"traffic\")\n    parser.add_argument(\"--limit\", type=int, default=2)\n    args = parser.parse_args()\n    state = initial_state(SAMPLES[args.sample][0])\n    try:\n        result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(args.case),\n                                          fixture_extractor(args.case), limit=args.limit))\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps({\"mode\": \"OFFLINE FIXTURE\", **json_ready(result)}))\n    return 0\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "highlight": [
        [
          29,
          30
        ]
      ],
      "goal": "Expose a direct script entry point",
      "mentor": [
        "Add the standard Python module guard to run the command when executed directly. Importing the module for tests does not automatically start a batch or parse arguments."
      ],
      "check": "What does the module guard prevent during import?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Create tests/test_parallel.py",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create tests/test_parallel.py",
      "mentor": [
        "Create executable tests for actual Send packets, all branch outcomes, inherited state preservation and independently measured capacity. The checks will run the genuine installed graph rather than assert imagined outputs."
      ],
      "check": "Why create test_parallel.py before editing?",
      "links": [],
      "command": "touch tests/test_parallel.py",
      "output": "Expected: empty tests/test_parallel.py created.",
      "focus": null,
      "eventId": "file:tests/test_parallel.py"
    },
    {
      "id": 58,
      "title": "Import runtime and assertion utilities",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import runtime and assertion utilities",
      "mentor": [
        "Import asyncio for actual graph runs, Counter for order-independent comparisons and monotonic time for bounded backoff measurement. Reuse pytest, Finding and the earlier client error type."
      ],
      "check": "Why use Counter to compare findings?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Import real graph and fixture functions",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n",
      "highlight": [
        [
          8,
          15
        ]
      ],
      "goal": "Import real graph and fixture functions",
      "mentor": [
        "Connect the tests to actual Send packets, previous state and planner functions, typed search hits and the current runner. No substitute graph engine is used in testing."
      ],
      "check": "Are the packets real LangGraph Send objects?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Create reusable test invocation helpers",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n",
      "highlight": [
        [
          18,
          24
        ]
      ],
      "goal": "Create reusable test invocation helpers",
      "mentor": [
        "Prepare a helper for a prior sample’s original question, then a helper that executes a complete selected graph scenario. This keeps test setup focused on real application calls."
      ],
      "check": "Which helper starts the event loop from a normal test?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Test actual Send packet identity and question mapping",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n",
      "highlight": [
        [
          27,
          33
        ]
      ],
      "goal": "Test actual Send packet identity and question mapping",
      "mentor": [
        "Run the real validated planner and pass its state to the dispatch function. Check all packets target the same researcher and retain a distinct branch ID and correct question."
      ],
      "check": "How many real packets does the traffic plan produce?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Parameterize success and failure expectations",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\n",
      "highlight": [
        [
          36,
          41
        ]
      ],
      "goal": "Parameterize success and failure expectations",
      "mentor": [
        "List seven distinct fixture scenarios with expected second-branch status, total findings and attempt count. Each case exercises the real graph without requiring any service credentials or network."
      ],
      "check": "What distinguishes exhausted from recovered transient failures?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Check all branches and inherited findings survive",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n",
      "highlight": [
        [
          42,
          49
        ]
      ],
      "goal": "Check all branches and inherited findings survive",
      "mentor": [
        "Run each scenario and index the returned branch outcomes by ID. Assert complete identity coverage, exact second-branch status and attempts, merged finding count and correct batch verdict."
      ],
      "check": "What is the expected merged finding count when one branch fails?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Check every claim retains scoped source evidence",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n",
      "highlight": [
        [
          50,
          57
        ]
      ],
      "goal": "Check every claim retains scoped source evidence",
      "mentor": [
        "Verify observed completion IDs and maximum active count, then compare every branch’s claim with exact evidence URL and supporting snippet and its local claim-to-source mapping."
      ],
      "check": "Why keep branch-local source mappings?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:64"
    },
    {
      "id": 65,
      "title": "Compare merged findings as a multiset",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n",
      "highlight": [
        [
          58,
          61
        ]
      ],
      "goal": "Compare merged findings as a multiset",
      "mentor": [
        "Compare the actual inherited findings list with the multiset of accepted claims returned independently by every branch. Also require each accepted finding URL in the merged registry."
      ],
      "check": "Does this test assume which branch finishes first?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Measure actual parallelism with an independent counter",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n",
      "highlight": [
        [
          64,
          72
        ]
      ],
      "goal": "Measure actual parallelism with an independent counter",
      "mentor": [
        "Parameterize limits one, two and three for a five-question plan. Inside a separately injected observed search operation, increment its own active count and update the independent peak."
      ],
      "check": "Why measure inside an injected search as well?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Verify five-way fan-out and independently measured peak",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n",
      "highlight": [
        [
          73,
          81
        ]
      ],
      "goal": "Verify five-way fan-out and independently measured peak",
      "mentor": [
        "Update the independent peak, wait for the underlying fixture, and release its counter regardless of outcome. Run the five-question plan and assert both peaks, source count and finding count."
      ],
      "check": "How many findings does the five-way successful fixture retain?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Check every five-way finding and source",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n",
      "highlight": [
        [
          82,
          85
        ]
      ],
      "goal": "Check every five-way finding and source",
      "mentor": [
        "Complete the dynamic fan-out test by verifying five distinct branch records, ten merged findings and ten distinct source URLs for each tested capacity. Execute the async demonstration."
      ],
      "check": "How many capacity settings are independently verified?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:68"
    },
    {
      "id": 69,
      "title": "Capture retry attempt times",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n\n\ndef test_retry_backoff_is_measured_and_bounded():\n    async def demo():\n        calls = []\n        local = fixture_search(\"retry\")\n\n        async def observed(job, attempt):\n            if job[\"id\"] == \"r0-q2\":\n                calls.append((attempt, monotonic()))\n            return await local(job, attempt)\n",
      "highlight": [
        [
          88,
          96
        ]
      ],
      "goal": "Capture retry attempt times",
      "mentor": [
        "Wrap the recovery fixture and record monotonic timestamps whenever the second researcher attempts search. This test measures the actual delay between attempts rather than trusting a configured pause."
      ],
      "check": "What is a monotonic clock useful for?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Assert exactly two attempts and actual backoff",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n\n\ndef test_retry_backoff_is_measured_and_bounded():\n    async def demo():\n        calls = []\n        local = fixture_search(\"retry\")\n\n        async def observed(job, attempt):\n            if job[\"id\"] == \"r0-q2\":\n                calls.append((attempt, monotonic()))\n            return await local(job, attempt)\n\n        result = await run_parallel(seed(), FixtureModel(), observed,\n                                    fixture_extractor(\"retry\"), backoff=0.025)\n        assert [attempt for attempt, _ in calls] == [1, 2]\n        assert calls[1][1] - calls[0][1] >= 0.025\n        assert result[\"verdict\"] == \"complete\"\n\n    asyncio.run(demo())\n",
      "highlight": [
        [
          98,
          104
        ]
      ],
      "goal": "Assert exactly two attempts and actual backoff",
      "mentor": [
        "Invoke the graph with a twenty-five millisecond backoff, then check that exactly two attempt numbers were recorded and the measured separation meets the specified pause. Verify successful merge."
      ],
      "check": "What is the maximum number of attempts?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Preserve findings from an earlier round",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n\n\ndef test_retry_backoff_is_measured_and_bounded():\n    async def demo():\n        calls = []\n        local = fixture_search(\"retry\")\n\n        async def observed(job, attempt):\n            if job[\"id\"] == \"r0-q2\":\n                calls.append((attempt, monotonic()))\n            return await local(job, attempt)\n\n        result = await run_parallel(seed(), FixtureModel(), observed,\n                                    fixture_extractor(\"retry\"), backoff=0.025)\n        assert [attempt for attempt, _ in calls] == [1, 2]\n        assert calls[1][1] - calls[0][1] >= 0.025\n        assert result[\"verdict\"] == \"complete\"\n\n    asyncio.run(demo())\n\n\ndef test_seeded_findings_sources_and_round_preserved():\n    state = seed()\n    old = Finding(sub_question=\"Earlier?\", claim=\"An earlier fixture sentence.\",\n                  url=\"https://prior.example/source\", supporting_snippet=\"An earlier fixture sentence.\")\n    state.update(findings=[old], sources={old.url: \"Earlier source\"}, round=2,\n                 report=\"Earlier report\")\n    result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(\"partial\"),\n                                      fixture_extractor(\"partial\")))\n",
      "highlight": [
        [
          107,
          114
        ]
      ],
      "goal": "Preserve findings from an earlier round",
      "mentor": [
        "Seed a prior finding, source, report and round counter, then run the partial fixture. Check the existing data remains and the new branch IDs are namespaced by that round."
      ],
      "check": "Does the new fan-out reset earlier findings?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Assert old state and new branch identities coexist",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n\n\ndef test_retry_backoff_is_measured_and_bounded():\n    async def demo():\n        calls = []\n        local = fixture_search(\"retry\")\n\n        async def observed(job, attempt):\n            if job[\"id\"] == \"r0-q2\":\n                calls.append((attempt, monotonic()))\n            return await local(job, attempt)\n\n        result = await run_parallel(seed(), FixtureModel(), observed,\n                                    fixture_extractor(\"retry\"), backoff=0.025)\n        assert [attempt for attempt, _ in calls] == [1, 2]\n        assert calls[1][1] - calls[0][1] >= 0.025\n        assert result[\"verdict\"] == \"complete\"\n\n    asyncio.run(demo())\n\n\ndef test_seeded_findings_sources_and_round_preserved():\n    state = seed()\n    old = Finding(sub_question=\"Earlier?\", claim=\"An earlier fixture sentence.\",\n                  url=\"https://prior.example/source\", supporting_snippet=\"An earlier fixture sentence.\")\n    state.update(findings=[old], sources={old.url: \"Earlier source\"}, round=2,\n                 report=\"Earlier report\")\n    result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(\"partial\"),\n                                      fixture_extractor(\"partial\")))\n    assert old in result[\"findings\"] and len(result[\"findings\"]) == 5\n    assert result[\"sources\"][old.url] == \"Earlier source\"\n    assert result[\"report\"] == \"Earlier report\" and result[\"round\"] == 2\n    assert {b[\"id\"] for b in result[\"branches\"]} == {\"r2-q1\", \"r2-q2\", \"r2-q3\"}\n",
      "highlight": [
        [
          115,
          118
        ]
      ],
      "goal": "Assert old state and new branch identities coexist",
      "mentor": [
        "Check the earlier Finding survived alongside new findings, the earlier source and report remain intact, and the new outcomes use IDs tied to the supplied round number."
      ],
      "check": "Who controls the round counter in this lesson?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:72"
    },
    {
      "id": 73,
      "title": "Test shared URLs with branch-local evidence",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n\n\ndef test_retry_backoff_is_measured_and_bounded():\n    async def demo():\n        calls = []\n        local = fixture_search(\"retry\")\n\n        async def observed(job, attempt):\n            if job[\"id\"] == \"r0-q2\":\n                calls.append((attempt, monotonic()))\n            return await local(job, attempt)\n\n        result = await run_parallel(seed(), FixtureModel(), observed,\n                                    fixture_extractor(\"retry\"), backoff=0.025)\n        assert [attempt for attempt, _ in calls] == [1, 2]\n        assert calls[1][1] - calls[0][1] >= 0.025\n        assert result[\"verdict\"] == \"complete\"\n\n    asyncio.run(demo())\n\n\ndef test_seeded_findings_sources_and_round_preserved():\n    state = seed()\n    old = Finding(sub_question=\"Earlier?\", claim=\"An earlier fixture sentence.\",\n                  url=\"https://prior.example/source\", supporting_snippet=\"An earlier fixture sentence.\")\n    state.update(findings=[old], sources={old.url: \"Earlier source\"}, round=2,\n                 report=\"Earlier report\")\n    result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(\"partial\"),\n                                      fixture_extractor(\"partial\")))\n    assert old in result[\"findings\"] and len(result[\"findings\"]) == 5\n    assert result[\"sources\"][old.url] == \"Earlier source\"\n    assert result[\"report\"] == \"Earlier report\" and result[\"round\"] == 2\n    assert {b[\"id\"] for b in result[\"branches\"]} == {\"r2-q1\", \"r2-q2\", \"r2-q3\"}\n\n\ndef test_shared_url_keeps_distinct_branch_claims_and_local_ids():\n    async def lookup(job, attempt):\n        return [SearchHit(\"Shared URL\", \"https://shared.example/a\",\n                          f\"Local fixture sentence for {job['id']}.\"),\n                SearchHit(\"Other URL\", \"https://shared.example/b\",\n                          f\"Second fixture sentence for {job['id']}.\")]\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup,\n                                      fixture_extractor(\"all-success\")))\n",
      "highlight": [
        [
          121,
          129
        ]
      ],
      "goal": "Test shared URLs with branch-local evidence",
      "mentor": [
        "Inject two shared URLs whose snippet text differs per branch, then run the actual extractor and merge. This verifies the global URL registry does not collapse separate supported claims."
      ],
      "check": "Can distinct branches use the same URL?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "Check scoped IDs and distinct claims",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n\n\ndef test_retry_backoff_is_measured_and_bounded():\n    async def demo():\n        calls = []\n        local = fixture_search(\"retry\")\n\n        async def observed(job, attempt):\n            if job[\"id\"] == \"r0-q2\":\n                calls.append((attempt, monotonic()))\n            return await local(job, attempt)\n\n        result = await run_parallel(seed(), FixtureModel(), observed,\n                                    fixture_extractor(\"retry\"), backoff=0.025)\n        assert [attempt for attempt, _ in calls] == [1, 2]\n        assert calls[1][1] - calls[0][1] >= 0.025\n        assert result[\"verdict\"] == \"complete\"\n\n    asyncio.run(demo())\n\n\ndef test_seeded_findings_sources_and_round_preserved():\n    state = seed()\n    old = Finding(sub_question=\"Earlier?\", claim=\"An earlier fixture sentence.\",\n                  url=\"https://prior.example/source\", supporting_snippet=\"An earlier fixture sentence.\")\n    state.update(findings=[old], sources={old.url: \"Earlier source\"}, round=2,\n                 report=\"Earlier report\")\n    result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(\"partial\"),\n                                      fixture_extractor(\"partial\")))\n    assert old in result[\"findings\"] and len(result[\"findings\"]) == 5\n    assert result[\"sources\"][old.url] == \"Earlier source\"\n    assert result[\"report\"] == \"Earlier report\" and result[\"round\"] == 2\n    assert {b[\"id\"] for b in result[\"branches\"]} == {\"r2-q1\", \"r2-q2\", \"r2-q3\"}\n\n\ndef test_shared_url_keeps_distinct_branch_claims_and_local_ids():\n    async def lookup(job, attempt):\n        return [SearchHit(\"Shared URL\", \"https://shared.example/a\",\n                          f\"Local fixture sentence for {job['id']}.\"),\n                SearchHit(\"Other URL\", \"https://shared.example/b\",\n                          f\"Second fixture sentence for {job['id']}.\")]\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup,\n                                      fixture_extractor(\"all-success\")))\n    assert len(result[\"sources\"]) == 2 and len(result[\"findings\"]) == 6\n    assert len({c[\"claim_id\"] for b in result[\"branches\"] for c in b[\"claims\"]}) == 6\n    assert all(b[\"evidence\"][\"evidence\"][0][\"id\"] == \"E1\" for b in result[\"branches\"])\n",
      "highlight": [
        [
          130,
          132
        ]
      ],
      "goal": "Check scoped IDs and distinct claims",
      "mentor": [
        "Assert only two global URLs exist while all six branch claims survive. Numerical evidence IDs can repeat inside different branch stores because they are not global citation numbers."
      ],
      "check": "Is E1 globally unique across branch stores?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:74"
    },
    {
      "id": 75,
      "title": "Verify all failed branches are accounted for",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n\n\ndef test_retry_backoff_is_measured_and_bounded():\n    async def demo():\n        calls = []\n        local = fixture_search(\"retry\")\n\n        async def observed(job, attempt):\n            if job[\"id\"] == \"r0-q2\":\n                calls.append((attempt, monotonic()))\n            return await local(job, attempt)\n\n        result = await run_parallel(seed(), FixtureModel(), observed,\n                                    fixture_extractor(\"retry\"), backoff=0.025)\n        assert [attempt for attempt, _ in calls] == [1, 2]\n        assert calls[1][1] - calls[0][1] >= 0.025\n        assert result[\"verdict\"] == \"complete\"\n\n    asyncio.run(demo())\n\n\ndef test_seeded_findings_sources_and_round_preserved():\n    state = seed()\n    old = Finding(sub_question=\"Earlier?\", claim=\"An earlier fixture sentence.\",\n                  url=\"https://prior.example/source\", supporting_snippet=\"An earlier fixture sentence.\")\n    state.update(findings=[old], sources={old.url: \"Earlier source\"}, round=2,\n                 report=\"Earlier report\")\n    result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(\"partial\"),\n                                      fixture_extractor(\"partial\")))\n    assert old in result[\"findings\"] and len(result[\"findings\"]) == 5\n    assert result[\"sources\"][old.url] == \"Earlier source\"\n    assert result[\"report\"] == \"Earlier report\" and result[\"round\"] == 2\n    assert {b[\"id\"] for b in result[\"branches\"]} == {\"r2-q1\", \"r2-q2\", \"r2-q3\"}\n\n\ndef test_shared_url_keeps_distinct_branch_claims_and_local_ids():\n    async def lookup(job, attempt):\n        return [SearchHit(\"Shared URL\", \"https://shared.example/a\",\n                          f\"Local fixture sentence for {job['id']}.\"),\n                SearchHit(\"Other URL\", \"https://shared.example/b\",\n                          f\"Second fixture sentence for {job['id']}.\")]\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup,\n                                      fixture_extractor(\"all-success\")))\n    assert len(result[\"sources\"]) == 2 and len(result[\"findings\"]) == 6\n    assert len({c[\"claim_id\"] for b in result[\"branches\"] for c in b[\"claims\"]}) == 6\n    assert all(b[\"evidence\"][\"evidence\"][0][\"id\"] == \"E1\" for b in result[\"branches\"])\n\n\ndef test_all_failed_accounted_for():\n    async def fail(job, attempt):\n        raise ClientError(\"client_http\", [])\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), fail, fixture_extractor(\"partial\")))\n    assert result[\"verdict\"] == \"failed\" and result[\"findings\"] == []\n    assert len(result[\"branches\"]) == 3\n    assert all(b[\"attempts\"] == 1 and b[\"error\"] == \"client_http\" for b in result[\"branches\"])\n",
      "highlight": [
        [
          135,
          142
        ]
      ],
      "goal": "Verify all failed branches are accounted for",
      "mentor": [
        "Inject a permanent failure into every researcher and run the graph. The merge must report a failed batch with no findings but still retain all three branch records."
      ],
      "check": "What is returned if every branch fails?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:75"
    },
    {
      "id": 76,
      "title": "Prove fabricated references never become findings",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n\n\ndef test_retry_backoff_is_measured_and_bounded():\n    async def demo():\n        calls = []\n        local = fixture_search(\"retry\")\n\n        async def observed(job, attempt):\n            if job[\"id\"] == \"r0-q2\":\n                calls.append((attempt, monotonic()))\n            return await local(job, attempt)\n\n        result = await run_parallel(seed(), FixtureModel(), observed,\n                                    fixture_extractor(\"retry\"), backoff=0.025)\n        assert [attempt for attempt, _ in calls] == [1, 2]\n        assert calls[1][1] - calls[0][1] >= 0.025\n        assert result[\"verdict\"] == \"complete\"\n\n    asyncio.run(demo())\n\n\ndef test_seeded_findings_sources_and_round_preserved():\n    state = seed()\n    old = Finding(sub_question=\"Earlier?\", claim=\"An earlier fixture sentence.\",\n                  url=\"https://prior.example/source\", supporting_snippet=\"An earlier fixture sentence.\")\n    state.update(findings=[old], sources={old.url: \"Earlier source\"}, round=2,\n                 report=\"Earlier report\")\n    result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(\"partial\"),\n                                      fixture_extractor(\"partial\")))\n    assert old in result[\"findings\"] and len(result[\"findings\"]) == 5\n    assert result[\"sources\"][old.url] == \"Earlier source\"\n    assert result[\"report\"] == \"Earlier report\" and result[\"round\"] == 2\n    assert {b[\"id\"] for b in result[\"branches\"]} == {\"r2-q1\", \"r2-q2\", \"r2-q3\"}\n\n\ndef test_shared_url_keeps_distinct_branch_claims_and_local_ids():\n    async def lookup(job, attempt):\n        return [SearchHit(\"Shared URL\", \"https://shared.example/a\",\n                          f\"Local fixture sentence for {job['id']}.\"),\n                SearchHit(\"Other URL\", \"https://shared.example/b\",\n                          f\"Second fixture sentence for {job['id']}.\")]\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup,\n                                      fixture_extractor(\"all-success\")))\n    assert len(result[\"sources\"]) == 2 and len(result[\"findings\"]) == 6\n    assert len({c[\"claim_id\"] for b in result[\"branches\"] for c in b[\"claims\"]}) == 6\n    assert all(b[\"evidence\"][\"evidence\"][0][\"id\"] == \"E1\" for b in result[\"branches\"])\n\n\ndef test_all_failed_accounted_for():\n    async def fail(job, attempt):\n        raise ClientError(\"client_http\", [])\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), fail, fixture_extractor(\"partial\")))\n    assert result[\"verdict\"] == \"failed\" and result[\"findings\"] == []\n    assert len(result[\"branches\"]) == 3\n    assert all(b[\"attempts\"] == 1 and b[\"error\"] == \"client_http\" for b in result[\"branches\"])\n\n\ndef test_forged_reference_rejected_with_evidence_retained():\n    result = execute(\"forged\")\n    branch = next(b for b in result[\"branches\"] if b[\"id\"] == \"r0-q2\")\n    assert branch[\"error\"] == \"extraction_rejected\" and branch[\"claims\"] == []\n    assert len(branch[\"evidence\"][\"evidence\"]) == 2\n    assert not any(\"invented.example\" in url for url in result[\"sources\"])\n",
      "highlight": [
        [
          145,
          150
        ]
      ],
      "goal": "Prove fabricated references never become findings",
      "mentor": [
        "Run the deliberately forged response scenario. Inspect the second branch to verify that actual cleaned evidence remains available for diagnosis while the invalid claim and invented URL are excluded."
      ],
      "check": "Can the merged source registry include an invented response URL?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:76"
    },
    {
      "id": 77,
      "title": "Verify duplicate and too-short evidence cleanup",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n\n\ndef test_retry_backoff_is_measured_and_bounded():\n    async def demo():\n        calls = []\n        local = fixture_search(\"retry\")\n\n        async def observed(job, attempt):\n            if job[\"id\"] == \"r0-q2\":\n                calls.append((attempt, monotonic()))\n            return await local(job, attempt)\n\n        result = await run_parallel(seed(), FixtureModel(), observed,\n                                    fixture_extractor(\"retry\"), backoff=0.025)\n        assert [attempt for attempt, _ in calls] == [1, 2]\n        assert calls[1][1] - calls[0][1] >= 0.025\n        assert result[\"verdict\"] == \"complete\"\n\n    asyncio.run(demo())\n\n\ndef test_seeded_findings_sources_and_round_preserved():\n    state = seed()\n    old = Finding(sub_question=\"Earlier?\", claim=\"An earlier fixture sentence.\",\n                  url=\"https://prior.example/source\", supporting_snippet=\"An earlier fixture sentence.\")\n    state.update(findings=[old], sources={old.url: \"Earlier source\"}, round=2,\n                 report=\"Earlier report\")\n    result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(\"partial\"),\n                                      fixture_extractor(\"partial\")))\n    assert old in result[\"findings\"] and len(result[\"findings\"]) == 5\n    assert result[\"sources\"][old.url] == \"Earlier source\"\n    assert result[\"report\"] == \"Earlier report\" and result[\"round\"] == 2\n    assert {b[\"id\"] for b in result[\"branches\"]} == {\"r2-q1\", \"r2-q2\", \"r2-q3\"}\n\n\ndef test_shared_url_keeps_distinct_branch_claims_and_local_ids():\n    async def lookup(job, attempt):\n        return [SearchHit(\"Shared URL\", \"https://shared.example/a\",\n                          f\"Local fixture sentence for {job['id']}.\"),\n                SearchHit(\"Other URL\", \"https://shared.example/b\",\n                          f\"Second fixture sentence for {job['id']}.\")]\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup,\n                                      fixture_extractor(\"all-success\")))\n    assert len(result[\"sources\"]) == 2 and len(result[\"findings\"]) == 6\n    assert len({c[\"claim_id\"] for b in result[\"branches\"] for c in b[\"claims\"]}) == 6\n    assert all(b[\"evidence\"][\"evidence\"][0][\"id\"] == \"E1\" for b in result[\"branches\"])\n\n\ndef test_all_failed_accounted_for():\n    async def fail(job, attempt):\n        raise ClientError(\"client_http\", [])\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), fail, fixture_extractor(\"partial\")))\n    assert result[\"verdict\"] == \"failed\" and result[\"findings\"] == []\n    assert len(result[\"branches\"]) == 3\n    assert all(b[\"attempts\"] == 1 and b[\"error\"] == \"client_http\" for b in result[\"branches\"])\n\n\ndef test_forged_reference_rejected_with_evidence_retained():\n    result = execute(\"forged\")\n    branch = next(b for b in result[\"branches\"] if b[\"id\"] == \"r0-q2\")\n    assert branch[\"error\"] == \"extraction_rejected\" and branch[\"claims\"] == []\n    assert len(branch[\"evidence\"][\"evidence\"]) == 2\n    assert not any(\"invented.example\" in url for url in result[\"sources\"])\n\n\ndef test_cleanup_dedup_and_short_snippet_before_extraction():\n    async def lookup(job, attempt):\n        hits = await fixture_search(\"all-success\")(job, attempt)\n        return [*hits, hits[0], SearchHit(\"Too short\", \"https://short.example/a\", \"short\")]\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup, fixture_extractor(\"all-success\")))\n    assert len(result[\"sources\"]) == 6 and len(result[\"findings\"]) == 6\n    assert all(len(b[\"evidence\"][\"evidence\"]) == 2 for b in result[\"branches\"])\n",
      "highlight": [
        [
          153,
          160
        ]
      ],
      "goal": "Verify duplicate and too-short evidence cleanup",
      "mentor": [
        "Inject actual fixture hits plus a repeated URL and too-short snippet, then run the graph. The previous evidence store must reject both extras while keeping all supported findings."
      ],
      "check": "Which earlier component enforces evidence deduplication and minimum snippet size?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:77"
    },
    {
      "id": 78,
      "title": "Reject invalid scheduling settings before I/O",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n\n\ndef test_retry_backoff_is_measured_and_bounded():\n    async def demo():\n        calls = []\n        local = fixture_search(\"retry\")\n\n        async def observed(job, attempt):\n            if job[\"id\"] == \"r0-q2\":\n                calls.append((attempt, monotonic()))\n            return await local(job, attempt)\n\n        result = await run_parallel(seed(), FixtureModel(), observed,\n                                    fixture_extractor(\"retry\"), backoff=0.025)\n        assert [attempt for attempt, _ in calls] == [1, 2]\n        assert calls[1][1] - calls[0][1] >= 0.025\n        assert result[\"verdict\"] == \"complete\"\n\n    asyncio.run(demo())\n\n\ndef test_seeded_findings_sources_and_round_preserved():\n    state = seed()\n    old = Finding(sub_question=\"Earlier?\", claim=\"An earlier fixture sentence.\",\n                  url=\"https://prior.example/source\", supporting_snippet=\"An earlier fixture sentence.\")\n    state.update(findings=[old], sources={old.url: \"Earlier source\"}, round=2,\n                 report=\"Earlier report\")\n    result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(\"partial\"),\n                                      fixture_extractor(\"partial\")))\n    assert old in result[\"findings\"] and len(result[\"findings\"]) == 5\n    assert result[\"sources\"][old.url] == \"Earlier source\"\n    assert result[\"report\"] == \"Earlier report\" and result[\"round\"] == 2\n    assert {b[\"id\"] for b in result[\"branches\"]} == {\"r2-q1\", \"r2-q2\", \"r2-q3\"}\n\n\ndef test_shared_url_keeps_distinct_branch_claims_and_local_ids():\n    async def lookup(job, attempt):\n        return [SearchHit(\"Shared URL\", \"https://shared.example/a\",\n                          f\"Local fixture sentence for {job['id']}.\"),\n                SearchHit(\"Other URL\", \"https://shared.example/b\",\n                          f\"Second fixture sentence for {job['id']}.\")]\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup,\n                                      fixture_extractor(\"all-success\")))\n    assert len(result[\"sources\"]) == 2 and len(result[\"findings\"]) == 6\n    assert len({c[\"claim_id\"] for b in result[\"branches\"] for c in b[\"claims\"]}) == 6\n    assert all(b[\"evidence\"][\"evidence\"][0][\"id\"] == \"E1\" for b in result[\"branches\"])\n\n\ndef test_all_failed_accounted_for():\n    async def fail(job, attempt):\n        raise ClientError(\"client_http\", [])\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), fail, fixture_extractor(\"partial\")))\n    assert result[\"verdict\"] == \"failed\" and result[\"findings\"] == []\n    assert len(result[\"branches\"]) == 3\n    assert all(b[\"attempts\"] == 1 and b[\"error\"] == \"client_http\" for b in result[\"branches\"])\n\n\ndef test_forged_reference_rejected_with_evidence_retained():\n    result = execute(\"forged\")\n    branch = next(b for b in result[\"branches\"] if b[\"id\"] == \"r0-q2\")\n    assert branch[\"error\"] == \"extraction_rejected\" and branch[\"claims\"] == []\n    assert len(branch[\"evidence\"][\"evidence\"]) == 2\n    assert not any(\"invented.example\" in url for url in result[\"sources\"])\n\n\ndef test_cleanup_dedup_and_short_snippet_before_extraction():\n    async def lookup(job, attempt):\n        hits = await fixture_search(\"all-success\")(job, attempt)\n        return [*hits, hits[0], SearchHit(\"Too short\", \"https://short.example/a\", \"short\")]\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup, fixture_extractor(\"all-success\")))\n    assert len(result[\"sources\"]) == 6 and len(result[\"findings\"]) == 6\n    assert all(len(b[\"evidence\"][\"evidence\"]) == 2 for b in result[\"branches\"])\n\n\n@pytest.mark.parametrize(\"options\", [\n    {\"limit\": 0}, {\"limit\": True}, {\"limit\": 6},\n    {\"backoff\": -1}, {\"timeout\": 0}, {\"timeout\": float(\"inf\")},\n])\ndef test_invalid_bounds_never_search(options):\n    async def forbidden(job, attempt):\n        pytest.fail(\"invalid settings must not start search\")\n",
      "highlight": [
        [
          163,
          169
        ]
      ],
      "goal": "Reject invalid scheduling settings before I/O",
      "mentor": [
        "Parameterize invalid capacity, backoff and timeout settings. Use an injected operation that would fail the test if called and require validation to reject the input before scheduling searches."
      ],
      "check": "How does this test detect premature I/O?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:78"
    },
    {
      "id": 79,
      "title": "Prove invalid bounds and malformed plans never dispatch",
      "phase": "Test and verify",
      "path": "tests/test_parallel.py",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n\n\ndef test_retry_backoff_is_measured_and_bounded():\n    async def demo():\n        calls = []\n        local = fixture_search(\"retry\")\n\n        async def observed(job, attempt):\n            if job[\"id\"] == \"r0-q2\":\n                calls.append((attempt, monotonic()))\n            return await local(job, attempt)\n\n        result = await run_parallel(seed(), FixtureModel(), observed,\n                                    fixture_extractor(\"retry\"), backoff=0.025)\n        assert [attempt for attempt, _ in calls] == [1, 2]\n        assert calls[1][1] - calls[0][1] >= 0.025\n        assert result[\"verdict\"] == \"complete\"\n\n    asyncio.run(demo())\n\n\ndef test_seeded_findings_sources_and_round_preserved():\n    state = seed()\n    old = Finding(sub_question=\"Earlier?\", claim=\"An earlier fixture sentence.\",\n                  url=\"https://prior.example/source\", supporting_snippet=\"An earlier fixture sentence.\")\n    state.update(findings=[old], sources={old.url: \"Earlier source\"}, round=2,\n                 report=\"Earlier report\")\n    result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(\"partial\"),\n                                      fixture_extractor(\"partial\")))\n    assert old in result[\"findings\"] and len(result[\"findings\"]) == 5\n    assert result[\"sources\"][old.url] == \"Earlier source\"\n    assert result[\"report\"] == \"Earlier report\" and result[\"round\"] == 2\n    assert {b[\"id\"] for b in result[\"branches\"]} == {\"r2-q1\", \"r2-q2\", \"r2-q3\"}\n\n\ndef test_shared_url_keeps_distinct_branch_claims_and_local_ids():\n    async def lookup(job, attempt):\n        return [SearchHit(\"Shared URL\", \"https://shared.example/a\",\n                          f\"Local fixture sentence for {job['id']}.\"),\n                SearchHit(\"Other URL\", \"https://shared.example/b\",\n                          f\"Second fixture sentence for {job['id']}.\")]\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup,\n                                      fixture_extractor(\"all-success\")))\n    assert len(result[\"sources\"]) == 2 and len(result[\"findings\"]) == 6\n    assert len({c[\"claim_id\"] for b in result[\"branches\"] for c in b[\"claims\"]}) == 6\n    assert all(b[\"evidence\"][\"evidence\"][0][\"id\"] == \"E1\" for b in result[\"branches\"])\n\n\ndef test_all_failed_accounted_for():\n    async def fail(job, attempt):\n        raise ClientError(\"client_http\", [])\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), fail, fixture_extractor(\"partial\")))\n    assert result[\"verdict\"] == \"failed\" and result[\"findings\"] == []\n    assert len(result[\"branches\"]) == 3\n    assert all(b[\"attempts\"] == 1 and b[\"error\"] == \"client_http\" for b in result[\"branches\"])\n\n\ndef test_forged_reference_rejected_with_evidence_retained():\n    result = execute(\"forged\")\n    branch = next(b for b in result[\"branches\"] if b[\"id\"] == \"r0-q2\")\n    assert branch[\"error\"] == \"extraction_rejected\" and branch[\"claims\"] == []\n    assert len(branch[\"evidence\"][\"evidence\"]) == 2\n    assert not any(\"invented.example\" in url for url in result[\"sources\"])\n\n\ndef test_cleanup_dedup_and_short_snippet_before_extraction():\n    async def lookup(job, attempt):\n        hits = await fixture_search(\"all-success\")(job, attempt)\n        return [*hits, hits[0], SearchHit(\"Too short\", \"https://short.example/a\", \"short\")]\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup, fixture_extractor(\"all-success\")))\n    assert len(result[\"sources\"]) == 6 and len(result[\"findings\"]) == 6\n    assert all(len(b[\"evidence\"][\"evidence\"]) == 2 for b in result[\"branches\"])\n\n\n@pytest.mark.parametrize(\"options\", [\n    {\"limit\": 0}, {\"limit\": True}, {\"limit\": 6},\n    {\"backoff\": -1}, {\"timeout\": 0}, {\"timeout\": float(\"inf\")},\n])\ndef test_invalid_bounds_never_search(options):\n    async def forbidden(job, attempt):\n        pytest.fail(\"invalid settings must not start search\")\n\n    with pytest.raises(ValueError):\n        asyncio.run(run_parallel(seed(), FixtureModel(), forbidden, fixture_extractor(\"partial\"), **options))\n\n\ndef test_invalid_plan_never_sends():\n    async def forbidden(job, attempt):\n        pytest.fail(\"invalid plan must not start search\")\n\n    with pytest.raises(ValueError, match=\"invalid_plan\"):\n        asyncio.run(run_parallel(seed(), FixtureModel(\"too-few\"), forbidden, fixture_extractor(\"partial\")))\n",
      "highlight": [
        [
          171,
          180
        ]
      ],
      "goal": "Prove invalid bounds and malformed plans never dispatch",
      "mentor": [
        "Require invalid settings to raise ValueError, then test a malformed earlier planner response using another forbidden callback. Neither invalid configuration nor an undersized plan can trigger any researcher."
      ],
      "check": "Can a plan with two sub-questions produce Send packets here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:79"
    },
    {
      "id": 80,
      "title": "Install the locked project and prior packages",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the locked project and prior packages",
      "mentor": [
        "Install all genuine preceding project packages and the pinned LangGraph runtime under uv. Commands can now import actual state, model validation, search cleanup and extraction implementations."
      ],
      "check": "Why use the locked install?",
      "links": [],
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: parallel-researchers 0.1.0; research-question-planner 0.1.0; LangGraph 1.0.5; Pydantic 2.12.5; pytest 8.3.5.",
      "focus": null,
      "eventId": "step:80"
    },
    {
      "id": 81,
      "title": "Run three branches with one permanent failure",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run three branches with one permanent failure",
      "mentor": [
        "Execute the default traffic plan with two slots. The second branch reports a permanent error while both remaining researchers return their grounded evidence and independent finding updates."
      ],
      "check": "How many findings survive the failed branch?",
      "links": [],
      "command": "uv run --locked parallel-research --case partial --sample traffic --limit 2",
      "output": "{\"mode\":\"OFFLINE FIXTURE\",\"question\":\"How can cities reduce traffic congestion?\",\"sub_questions\":[\"How does congestion pricing affect traffic volumes in cities?\",\"How does expanding public transport in cities reduce traffic congestion?\",\"What negative effects can traffic restrictions have on low-income residents of cities?\"],\"sources\":{\"https://branch-1.example/source-1\":\"Local fixture 1.1\",\"https://branch-1.example/source-2\":\"Local fixture 1.2\",\"https://branch-3.example/source-1\":\"Local fixture 3.1\",\"https://branch-3.example/source-2\":\"Local fixture 3.2\"},\"round\":0,\"report\":\"\",\"verdict\":\"partial\",\"findings\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"branches\":[{\"id\":\"r0-q1\",\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\",\"snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\",\"snippet\":\"Pricing example assumes some drivers change their travel time.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\"},\"2\":{\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\"}},\"claim_to_source\":{\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\":1,\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\":2}},\"claims\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\",\"claim_id\":\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\",\"source_id\":1},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\",\"claim_id\":\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\",\"source_id\":2}]},{\"id\":\"r0-q2\",\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"status\":\"error\",\"attempts\":1,\"error\":\"client_http\",\"evidence\":{\"evidence\":[],\"sources\":{},\"claim_to_source\":{}},\"claims\":[]},{\"id\":\"r0-q3\",\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\",\"snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\",\"snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\"},\"2\":{\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\"}},\"claim_to_source\":{\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\":1,\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\":2}},\"claims\":[{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\",\"claim_id\":\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\",\"source_id\":1},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\",\"claim_id\":\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\",\"source_id\":2}]}],\"peak_active\":2,\"completion_order\":[\"r0-q2\",\"r0-q3\",\"r0-q1\"]}\nOne upstream LangGraph pending-deprecation warning.",
      "focus": null,
      "eventId": "step:81"
    },
    {
      "id": 82,
      "title": "Recover from a scripted rate limit",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Recover from a scripted rate limit",
      "mentor": [
        "Run the recovery fixture that raises a temporary client error on the second researcher’s first attempt. The next attempt succeeds after a bounded asynchronous pause."
      ],
      "check": "How many attempts does the recovering branch report?",
      "links": [],
      "command": "uv run --locked parallel-research --case retry --sample traffic --limit 2",
      "output": "{\"mode\":\"OFFLINE FIXTURE\",\"question\":\"How can cities reduce traffic congestion?\",\"sub_questions\":[\"How does congestion pricing affect traffic volumes in cities?\",\"How does expanding public transport in cities reduce traffic congestion?\",\"What negative effects can traffic restrictions have on low-income residents of cities?\"],\"sources\":{\"https://branch-1.example/source-1\":\"Local fixture 1.1\",\"https://branch-1.example/source-2\":\"Local fixture 1.2\",\"https://branch-2.example/source-1\":\"Local fixture 2.1\",\"https://branch-2.example/source-2\":\"Local fixture 2.2\",\"https://branch-3.example/source-1\":\"Local fixture 3.1\",\"https://branch-3.example/source-2\":\"Local fixture 3.2\"},\"round\":0,\"report\":\"\",\"verdict\":\"complete\",\"findings\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\"},{\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"claim\":\"Transit example considers more frequent service on busy routes.\",\"url\":\"https://branch-2.example/source-1\",\"supporting_snippet\":\"Transit example considers more frequent service on busy routes.\"},{\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"claim\":\"Transit example considers shorter waiting times for riders.\",\"url\":\"https://branch-2.example/source-2\",\"supporting_snippet\":\"Transit example considers shorter waiting times for riders.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"branches\":[{\"id\":\"r0-q1\",\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\",\"snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\",\"snippet\":\"Pricing example assumes some drivers change their travel time.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\"},\"2\":{\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\"}},\"claim_to_source\":{\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\":1,\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\":2}},\"claims\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\",\"claim_id\":\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\",\"source_id\":1},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\",\"claim_id\":\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\",\"source_id\":2}]},{\"id\":\"r0-q2\",\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"status\":\"findings\",\"attempts\":2,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 2.1\",\"url\":\"https://branch-2.example/source-1\",\"snippet\":\"Transit example considers more frequent service on busy routes.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 2.2\",\"url\":\"https://branch-2.example/source-2\",\"snippet\":\"Transit example considers shorter waiting times for riders.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 2.1\",\"url\":\"https://branch-2.example/source-1\"},\"2\":{\"title\":\"Local fixture 2.2\",\"url\":\"https://branch-2.example/source-2\"}},\"claim_to_source\":{\"C-2af98695d6c645b1251b6db3554ccaa3b82e29b8fdb58256a5289a82cb59d069\":1,\"C-6bfb02116c74fd9e3311ce67454838038ec9ada56d9d9d68068325bd65967f3e\":2}},\"claims\":[{\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"claim\":\"Transit example considers more frequent service on busy routes.\",\"url\":\"https://branch-2.example/source-1\",\"supporting_snippet\":\"Transit example considers more frequent service on busy routes.\",\"claim_id\":\"C-2af98695d6c645b1251b6db3554ccaa3b82e29b8fdb58256a5289a82cb59d069\",\"source_id\":1},{\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"claim\":\"Transit example considers shorter waiting times for riders.\",\"url\":\"https://branch-2.example/source-2\",\"supporting_snippet\":\"Transit example considers shorter waiting times for riders.\",\"claim_id\":\"C-6bfb02116c74fd9e3311ce67454838038ec9ada56d9d9d68068325bd65967f3e\",\"source_id\":2}]},{\"id\":\"r0-q3\",\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\",\"snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\",\"snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\"},\"2\":{\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\"}},\"claim_to_source\":{\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\":1,\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\":2}},\"claims\":[{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\",\"claim_id\":\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\",\"source_id\":1},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\",\"claim_id\":\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\",\"source_id\":2}]}],\"peak_active\":2,\"completion_order\":[\"r0-q2\",\"r0-q1\",\"r0-q3\"]}\nOne upstream LangGraph pending-deprecation warning.",
      "focus": null,
      "eventId": "step:82"
    },
    {
      "id": 83,
      "title": "Fan out a five-question plan",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Fan out a five-question plan",
      "mentor": [
        "Select the five-question cloud backup sample from the actual planner package. The graph creates five Send invocations dynamically, retains ten findings and observes the two-worker concurrency limit."
      ],
      "check": "Does the graph need five distinct researcher node definitions?",
      "links": [],
      "command": "uv run --locked parallel-research --case all-success --sample cloud-backups --limit 2",
      "output": "{\"mode\":\"OFFLINE FIXTURE\",\"question\":\"What trade-offs arise when organizations use cloud backups?\",\"sub_questions\":[\"How do cloud backups affect recovery time after data loss?\",\"What costs do organizations incur from cloud backup storage and retrieval?\",\"How can organizations restrict unauthorized access to cloud backups?\",\"How do cloud backup retention policies support compliance requirements?\",\"What failures or limitations affect restoration from cloud backups?\"],\"sources\":{\"https://branch-1.example/source-1\":\"Local fixture 1.1\",\"https://branch-1.example/source-2\":\"Local fixture 1.2\",\"https://branch-2.example/source-1\":\"Local fixture 2.1\",\"https://branch-2.example/source-2\":\"Local fixture 2.2\",\"https://branch-3.example/source-1\":\"Local fixture 3.1\",\"https://branch-3.example/source-2\":\"Local fixture 3.2\",\"https://branch-4.example/source-1\":\"Local fixture 4.1\",\"https://branch-4.example/source-2\":\"Local fixture 4.2\",\"https://branch-5.example/source-1\":\"Local fixture 5.1\",\"https://branch-5.example/source-2\":\"Local fixture 5.2\"},\"round\":0,\"report\":\"\",\"verdict\":\"complete\",\"findings\":[{\"sub_question\":\"How do cloud backups affect recovery time after data loss?\",\"claim\":\"Fixture example A explores the issue: How do cloud backups affect recovery time after data loss.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: How do cloud backups affect recovery time after data loss.\"},{\"sub_question\":\"How do cloud backups affect recovery time after data loss?\",\"claim\":\"Fixture example B examines the issue: How do cloud backups affect recovery time after data loss.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: How do cloud backups affect recovery time after data loss.\"},{\"sub_question\":\"What costs do organizations incur from cloud backup storage and retrieval?\",\"claim\":\"Fixture example A explores the issue: What costs do organizations incur from cloud backup storage and retrieval.\",\"url\":\"https://branch-2.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: What costs do organizations incur from cloud backup storage and retrieval.\"},{\"sub_question\":\"What costs do organizations incur from cloud backup storage and retrieval?\",\"claim\":\"Fixture example B examines the issue: What costs do organizations incur from cloud backup storage and retrieval.\",\"url\":\"https://branch-2.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: What costs do organizations incur from cloud backup storage and retrieval.\"},{\"sub_question\":\"How can organizations restrict unauthorized access to cloud backups?\",\"claim\":\"Fixture example A explores the issue: How can organizations restrict unauthorized access to cloud backups.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: How can organizations restrict unauthorized access to cloud backups.\"},{\"sub_question\":\"How can organizations restrict unauthorized access to cloud backups?\",\"claim\":\"Fixture example B examines the issue: How can organizations restrict unauthorized access to cloud backups.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: How can organizations restrict unauthorized access to cloud backups.\"},{\"sub_question\":\"How do cloud backup retention policies support compliance requirements?\",\"claim\":\"Fixture example A explores the issue: How do cloud backup retention policies support compliance requirements.\",\"url\":\"https://branch-4.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: How do cloud backup retention policies support compliance requirements.\"},{\"sub_question\":\"How do cloud backup retention policies support compliance requirements?\",\"claim\":\"Fixture example B examines the issue: How do cloud backup retention policies support compliance requirements.\",\"url\":\"https://branch-4.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: How do cloud backup retention policies support compliance requirements.\"},{\"sub_question\":\"What failures or limitations affect restoration from cloud backups?\",\"claim\":\"Fixture example A explores the issue: What failures or limitations affect restoration from cloud backups.\",\"url\":\"https://branch-5.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: What failures or limitations affect restoration from cloud backups.\"},{\"sub_question\":\"What failures or limitations affect restoration from cloud backups?\",\"claim\":\"Fixture example B examines the issue: What failures or limitations affect restoration from cloud backups.\",\"url\":\"https://branch-5.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: What failures or limitations affect restoration from cloud backups.\"}],\"branches\":[{\"id\":\"r0-q1\",\"sub_question\":\"How do cloud backups affect recovery time after data loss?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\",\"snippet\":\"Fixture example A explores the issue: How do cloud backups affect recovery time after data loss.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\",\"snippet\":\"Fixture example B examines the issue: How do cloud backups affect recovery time after data loss.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\"},\"2\":{\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\"}},\"claim_to_source\":{\"C-7cd8f79c1d96a735ad21202703316f9368af0cf923896a9dcac01e47e9941059\":1,\"C-4fb3b49cce4f28c77fb02a55e01498e3d104ced5159e9c3c9f214a972c09cd1a\":2}},\"claims\":[{\"sub_question\":\"How do cloud backups affect recovery time after data loss?\",\"claim\":\"Fixture example A explores the issue: How do cloud backups affect recovery time after data loss.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: How do cloud backups affect recovery time after data loss.\",\"claim_id\":\"C-7cd8f79c1d96a735ad21202703316f9368af0cf923896a9dcac01e47e9941059\",\"source_id\":1},{\"sub_question\":\"How do cloud backups affect recovery time after data loss?\",\"claim\":\"Fixture example B examines the issue: How do cloud backups affect recovery time after data loss.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: How do cloud backups affect recovery time after data loss.\",\"claim_id\":\"C-4fb3b49cce4f28c77fb02a55e01498e3d104ced5159e9c3c9f214a972c09cd1a\",\"source_id\":2}]},{\"id\":\"r0-q2\",\"sub_question\":\"What costs do organizations incur from cloud backup storage and retrieval?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 2.1\",\"url\":\"https://branch-2.example/source-1\",\"snippet\":\"Fixture example A explores the issue: What costs do organizations incur from cloud backup storage and retrieval.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 2.2\",\"url\":\"https://branch-2.example/source-2\",\"snippet\":\"Fixture example B examines the issue: What costs do organizations incur from cloud backup storage and retrieval.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 2.1\",\"url\":\"https://branch-2.example/source-1\"},\"2\":{\"title\":\"Local fixture 2.2\",\"url\":\"https://branch-2.example/source-2\"}},\"claim_to_source\":{\"C-87ead789c0118ba4fecf492004932994668642d317219bed8a4204fce70d5e5a\":1,\"C-14e6f0648a52e81beb0452f2a3ea7f109618156dd9fa385784a1c234c1d27ddc\":2}},\"claims\":[{\"sub_question\":\"What costs do organizations incur from cloud backup storage and retrieval?\",\"claim\":\"Fixture example A explores the issue: What costs do organizations incur from cloud backup storage and retrieval.\",\"url\":\"https://branch-2.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: What costs do organizations incur from cloud backup storage and retrieval.\",\"claim_id\":\"C-87ead789c0118ba4fecf492004932994668642d317219bed8a4204fce70d5e5a\",\"source_id\":1},{\"sub_question\":\"What costs do organizations incur from cloud backup storage and retrieval?\",\"claim\":\"Fixture example B examines the issue: What costs do organizations incur from cloud backup storage and retrieval.\",\"url\":\"https://branch-2.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: What costs do organizations incur from cloud backup storage and retrieval.\",\"claim_id\":\"C-14e6f0648a52e81beb0452f2a3ea7f109618156dd9fa385784a1c234c1d27ddc\",\"source_id\":2}]},{\"id\":\"r0-q3\",\"sub_question\":\"How can organizations restrict unauthorized access to cloud backups?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\",\"snippet\":\"Fixture example A explores the issue: How can organizations restrict unauthorized access to cloud backups.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\",\"snippet\":\"Fixture example B examines the issue: How can organizations restrict unauthorized access to cloud backups.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\"},\"2\":{\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\"}},\"claim_to_source\":{\"C-e89810e3fb66aa24fac258ad738d3f1401944fb57c74a8c1f8a5b2dea22eb929\":1,\"C-6562f541e167f063bf508861c118113ef95c421ff5f1ef048b49038392ae734d\":2}},\"claims\":[{\"sub_question\":\"How can organizations restrict unauthorized access to cloud backups?\",\"claim\":\"Fixture example A explores the issue: How can organizations restrict unauthorized access to cloud backups.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: How can organizations restrict unauthorized access to cloud backups.\",\"claim_id\":\"C-e89810e3fb66aa24fac258ad738d3f1401944fb57c74a8c1f8a5b2dea22eb929\",\"source_id\":1},{\"sub_question\":\"How can organizations restrict unauthorized access to cloud backups?\",\"claim\":\"Fixture example B examines the issue: How can organizations restrict unauthorized access to cloud backups.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: How can organizations restrict unauthorized access to cloud backups.\",\"claim_id\":\"C-6562f541e167f063bf508861c118113ef95c421ff5f1ef048b49038392ae734d\",\"source_id\":2}]},{\"id\":\"r0-q4\",\"sub_question\":\"How do cloud backup retention policies support compliance requirements?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 4.1\",\"url\":\"https://branch-4.example/source-1\",\"snippet\":\"Fixture example A explores the issue: How do cloud backup retention policies support compliance requirements.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 4.2\",\"url\":\"https://branch-4.example/source-2\",\"snippet\":\"Fixture example B examines the issue: How do cloud backup retention policies support compliance requirements.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 4.1\",\"url\":\"https://branch-4.example/source-1\"},\"2\":{\"title\":\"Local fixture 4.2\",\"url\":\"https://branch-4.example/source-2\"}},\"claim_to_source\":{\"C-db8e5fef471f9c4e84f2915967dff740e1cd0a554a9d6d990a4e791740baca8b\":1,\"C-d2c6af46f65118eda7f9420fbfbe62787d32a5779b709de76315e5c0d378f1bf\":2}},\"claims\":[{\"sub_question\":\"How do cloud backup retention policies support compliance requirements?\",\"claim\":\"Fixture example A explores the issue: How do cloud backup retention policies support compliance requirements.\",\"url\":\"https://branch-4.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: How do cloud backup retention policies support compliance requirements.\",\"claim_id\":\"C-db8e5fef471f9c4e84f2915967dff740e1cd0a554a9d6d990a4e791740baca8b\",\"source_id\":1},{\"sub_question\":\"How do cloud backup retention policies support compliance requirements?\",\"claim\":\"Fixture example B examines the issue: How do cloud backup retention policies support compliance requirements.\",\"url\":\"https://branch-4.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: How do cloud backup retention policies support compliance requirements.\",\"claim_id\":\"C-d2c6af46f65118eda7f9420fbfbe62787d32a5779b709de76315e5c0d378f1bf\",\"source_id\":2}]},{\"id\":\"r0-q5\",\"sub_question\":\"What failures or limitations affect restoration from cloud backups?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 5.1\",\"url\":\"https://branch-5.example/source-1\",\"snippet\":\"Fixture example A explores the issue: What failures or limitations affect restoration from cloud backups.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 5.2\",\"url\":\"https://branch-5.example/source-2\",\"snippet\":\"Fixture example B examines the issue: What failures or limitations affect restoration from cloud backups.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 5.1\",\"url\":\"https://branch-5.example/source-1\"},\"2\":{\"title\":\"Local fixture 5.2\",\"url\":\"https://branch-5.example/source-2\"}},\"claim_to_source\":{\"C-cf659ce85ad27190829e64c1be18e718a0388e4cede82040730dd8743ae734d1\":1,\"C-3f51b15555c86056cf101197a13f5d24d5df64e27f4a06b2a4e847cc0726e1db\":2}},\"claims\":[{\"sub_question\":\"What failures or limitations affect restoration from cloud backups?\",\"claim\":\"Fixture example A explores the issue: What failures or limitations affect restoration from cloud backups.\",\"url\":\"https://branch-5.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: What failures or limitations affect restoration from cloud backups.\",\"claim_id\":\"C-cf659ce85ad27190829e64c1be18e718a0388e4cede82040730dd8743ae734d1\",\"source_id\":1},{\"sub_question\":\"What failures or limitations affect restoration from cloud backups?\",\"claim\":\"Fixture example B examines the issue: What failures or limitations affect restoration from cloud backups.\",\"url\":\"https://branch-5.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: What failures or limitations affect restoration from cloud backups.\",\"claim_id\":\"C-3f51b15555c86056cf101197a13f5d24d5df64e27f4a06b2a4e847cc0726e1db\",\"source_id\":2}]}],\"peak_active\":2,\"completion_order\":[\"r0-q2\",\"r0-q3\",\"r0-q4\",\"r0-q1\",\"r0-q5\"]}\nOne upstream LangGraph pending-deprecation warning.",
      "focus": null,
      "eventId": "step:83"
    },
    {
      "id": 84,
      "title": "Reject a forged extraction URL",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Reject a forged extraction URL",
      "mentor": [
        "Run the forged fixture where one branch supplies an unfetched claim URL. The real grounded extraction check rejects that response, while cleaned evidence and sibling findings remain available."
      ],
      "check": "What error code identifies this rejected extraction?",
      "links": [],
      "command": "uv run --locked parallel-research --case forged --sample traffic --limit 2",
      "output": "{\"mode\":\"OFFLINE FIXTURE\",\"question\":\"How can cities reduce traffic congestion?\",\"sub_questions\":[\"How does congestion pricing affect traffic volumes in cities?\",\"How does expanding public transport in cities reduce traffic congestion?\",\"What negative effects can traffic restrictions have on low-income residents of cities?\"],\"sources\":{\"https://branch-1.example/source-1\":\"Local fixture 1.1\",\"https://branch-1.example/source-2\":\"Local fixture 1.2\",\"https://branch-2.example/source-1\":\"Local fixture 2.1\",\"https://branch-2.example/source-2\":\"Local fixture 2.2\",\"https://branch-3.example/source-1\":\"Local fixture 3.1\",\"https://branch-3.example/source-2\":\"Local fixture 3.2\"},\"round\":0,\"report\":\"\",\"verdict\":\"partial\",\"findings\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"branches\":[{\"id\":\"r0-q1\",\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\",\"snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\",\"snippet\":\"Pricing example assumes some drivers change their travel time.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\"},\"2\":{\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\"}},\"claim_to_source\":{\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\":1,\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\":2}},\"claims\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\",\"claim_id\":\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\",\"source_id\":1},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\",\"claim_id\":\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\",\"source_id\":2}]},{\"id\":\"r0-q2\",\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"status\":\"error\",\"attempts\":1,\"error\":\"extraction_rejected\",\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 2.1\",\"url\":\"https://branch-2.example/source-1\",\"snippet\":\"Transit example considers more frequent service on busy routes.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 2.2\",\"url\":\"https://branch-2.example/source-2\",\"snippet\":\"Transit example considers shorter waiting times for riders.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 2.1\",\"url\":\"https://branch-2.example/source-1\"},\"2\":{\"title\":\"Local fixture 2.2\",\"url\":\"https://branch-2.example/source-2\"}},\"claim_to_source\":{}},\"claims\":[]},{\"id\":\"r0-q3\",\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\",\"snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\",\"snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\"},\"2\":{\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\"}},\"claim_to_source\":{\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\":1,\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\":2}},\"claims\":[{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\",\"claim_id\":\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\",\"source_id\":1},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\",\"claim_id\":\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\",\"source_id\":2}]}],\"peak_active\":2,\"completion_order\":[\"r0-q2\",\"r0-q3\",\"r0-q1\"]}\nOne upstream LangGraph pending-deprecation warning.",
      "focus": null,
      "eventId": "step:84"
    },
    {
      "id": 85,
      "title": "Isolate a slow researcher timeout",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Isolate a slow researcher timeout",
      "mentor": [
        "Run the timeout scenario where the second researcher awaits beyond its admitted deadline. The other branches settle successfully and the graph keeps every branch outcome despite the delay."
      ],
      "check": "What status identifies the slow branch?",
      "links": [],
      "command": "uv run --locked parallel-research --case timeout --sample traffic --limit 2",
      "output": "{\"mode\":\"OFFLINE FIXTURE\",\"question\":\"How can cities reduce traffic congestion?\",\"sub_questions\":[\"How does congestion pricing affect traffic volumes in cities?\",\"How does expanding public transport in cities reduce traffic congestion?\",\"What negative effects can traffic restrictions have on low-income residents of cities?\"],\"sources\":{\"https://branch-1.example/source-1\":\"Local fixture 1.1\",\"https://branch-1.example/source-2\":\"Local fixture 1.2\",\"https://branch-3.example/source-1\":\"Local fixture 3.1\",\"https://branch-3.example/source-2\":\"Local fixture 3.2\"},\"round\":0,\"report\":\"\",\"verdict\":\"partial\",\"findings\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"branches\":[{\"id\":\"r0-q1\",\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\",\"snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\",\"snippet\":\"Pricing example assumes some drivers change their travel time.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\"},\"2\":{\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\"}},\"claim_to_source\":{\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\":1,\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\":2}},\"claims\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\",\"claim_id\":\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\",\"source_id\":1},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\",\"claim_id\":\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\",\"source_id\":2}]},{\"id\":\"r0-q2\",\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"status\":\"timeout\",\"attempts\":1,\"error\":\"timeout\",\"evidence\":{\"evidence\":[],\"sources\":{},\"claim_to_source\":{}},\"claims\":[]},{\"id\":\"r0-q3\",\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\",\"snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\",\"snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\"},\"2\":{\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\"}},\"claim_to_source\":{\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\":1,\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\":2}},\"claims\":[{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\",\"claim_id\":\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\",\"source_id\":1},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\",\"claim_id\":\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\",\"source_id\":2}]}],\"peak_active\":2,\"completion_order\":[\"r0-q1\",\"r0-q3\",\"r0-q2\"]}\nOne upstream LangGraph pending-deprecation warning.",
      "focus": null,
      "eventId": "step:85"
    },
    {
      "id": 86,
      "title": "Run the actual graph integration suite",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the actual graph integration suite",
      "mentor": [
        "Execute the real test suite for all seven scenarios, dynamic packet identity, independently measured capacity, bounded backoff, preserved findings, provenance and no-search validation failures."
      ],
      "check": "How many pytest cases passed?",
      "links": [],
      "command": "uv run --locked pytest -q",
      "output": "........................ [100%]\n24 passed, 1 warning (duration varies)\nLangChainPendingDeprecationWarning: upstream serializer allowed_objects default will change in a future version.",
      "focus": null,
      "eventId": "step:86"
    },
    {
      "id": 87,
      "title": "Inspect completed researcher source",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect completed researcher source",
      "mentor": [
        "List the finished application package after verifying the real graph and fixture behavior. The scheduler, local providers, command adapter and initializer are four separate authored source files."
      ],
      "check": "Which module compiles the real StateGraph?",
      "links": [],
      "command": "find src/parallel_research -maxdepth 1 -type f",
      "output": "Expected (order may vary):\nsrc/parallel_research/__init__.py\nsrc/parallel_research/graph.py\nsrc/parallel_research/fixture.py\nsrc/parallel_research/cli.py",
      "focus": null,
      "eventId": "step:87"
    }
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — parallel researchers",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Convert the previous validated 3–5 sub-question plan into real LangGraph Send packets, fan out the same async researcher node with stable round-scoped IDs, and join additive findings and branch results. Reuse the actual search cleaner, evidence store and grounded extractor. Measure the active-worker limit and handle transient errors with bounded backoff.",
    "mentor": [
      "Convert the previous validated 3–5 sub-question plan into real LangGraph Send packets, fan out the same async researcher node with stable round-scoped IDs, and join additive findings and branch results. Reuse the actual search cleaner, evidence store and grounded extractor. Measure the active-worker limit and handle transient errors with bounded backoff.",
      "Complete D01-M06 Evidence Store, D01-M07 Grounded Claim Extraction, D01-M08 LangGraph State, D01-M09 Research Question Planner and D01-M24 Bounded Task Concurrency. Python 3.12 and uv install the genuine earlier packages. All model responses, search delays, evidence and 429 errors are local fixtures, while LangGraph Send and reducers execute for real in Python. Deadline is cooperative admitted work, not queue time or blocking I/O. Source IDs stay branch scoped; URL-title registry preserves earlier sources. The browser is a static replay, not an executed graph. One upstream pending-deprecation warning."
    ],
    "check": "Why use Send instead of fixed researcher nodes?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Parallel Researchers with LangGraph Send",
      "description": "Convert the previous validated 3–5 sub-question plan into real LangGraph Send packets, fan out the same async researcher node with stable round-scoped IDs, and join additive findings and branch results. Reuse the actual search cleaner, evidence store and grounded extractor. Measure the active-worker limit and handle transient errors with bounded backoff.",
      "flow": [
        {
          "label": "Validated plan",
          "detail": "Actual prior planner produces 3–5 questions"
        },
        {
          "label": "Send fan-out",
          "detail": "One packet per sub-question with round-scoped ID"
        },
        {
          "label": "Researchers",
          "detail": "Bound concurrency; clean evidence, extract and retain per-branch status"
        },
        {
          "label": "Reducer + merge",
          "detail": "Append all findings and branch results, preserve earlier URL registry"
        }
      ],
      "examples": [
        {
          "request": "Three traffic questions, one permanent failure",
          "status": "Partial · 4 findings",
          "body": "Both successful branches survive; all 3 outcomes accounted for."
        },
        {
          "request": "Scripted temporary rate limit",
          "status": "Complete · 6 findings",
          "body": "Second branch succeeds on attempt two."
        },
        {
          "request": "Five cloud backup questions",
          "status": "Complete · 10 findings",
          "body": "Actual dynamic Send fan-out at peak two."
        }
      ],
      "prerequisites": "Complete D01-M06 Evidence Store, D01-M07 Grounded Claim Extraction, D01-M08 LangGraph State, D01-M09 Research Question Planner and D01-M24 Bounded Task Concurrency. Python 3.12 and uv install the genuine earlier packages. All model responses, search delays, evidence and 429 errors are local fixtures, while LangGraph Send and reducers execute for real in Python. Deadline is cooperative admitted work, not queue time or blocking I/O. Source IDs stay branch scoped; URL-title registry preserves earlier sources. The browser is a static replay, not an executed graph. One upstream pending-deprecation warning.",
      "roadmap": [
        "Install actual previous research packages.",
        "Define typed branch input, additive outcomes and dynamic Send routing.",
        "Await branch search with bounded retries and actual evidence/extraction validation.",
        "Join all branch results and preserve prior findings and URL registry.",
        "Exercise failures and dynamic plans; independently measure concurrency and verify the reducer."
      ],
      "concepts": [
        {
          "name": "Send packet",
          "description": "Actual LangGraph routing object targeting a node with a particular input payload."
        },
        {
          "name": "Fan-out / join",
          "description": "Dispatch independent branches, then merge their updates when the graph advances."
        },
        {
          "name": "List reducer",
          "description": "Combine independent branch lists using addition instead of overwriting earlier data."
        },
        {
          "name": "Scoped evidence",
          "description": "Each branch cleans and validates its own exact evidence; numerical IDs are local."
        },
        {
          "name": "Bounded concurrency and retries",
          "description": "Actual scheduler capacity, observed peak, two attempts maximum, cooperative pause and deadline."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · AI 01 · D01-M10",
          "Learning-order position 15."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Async typed researchers."
        ],
        [
          "Framework",
          "LangGraph 1.0.5",
          "Real StateGraph, Send, reducers and scheduler."
        ],
        [
          "Reusable contracts",
          "Prior planner, source registry and grounded extractor",
          "Actual versioned source packages."
        ],
        [
          "Build tool",
          "uv 0.13.15 · setuptools 80.9.0",
          "Locked dependencies and local source."
        ],
        [
          "Testing",
          "pytest 8.3.5",
          "Actual graph, failure cases and independent capacity measurement."
        ],
        [
          "Tools / infrastructure",
          "Bash / Git Bash · offline fixtures",
          "No live requests or credentials."
        ]
      ]
    }
  },
  "result": {
    "id": 88,
    "title": "Your finished parallel research graph",
    "description": "Actual offline graph states for three and five researchers, showing individual branch evidence and merged findings, capacity, recovery and failure.",
    "examples": [
      {
        "title": "Run three branches with one permanent failure",
        "url": "uv run --locked parallel-research --case partial --sample traffic --limit 2",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\"mode\":\"OFFLINE FIXTURE\",\"question\":\"How can cities reduce traffic congestion?\",\"sub_questions\":[\"How does congestion pricing affect traffic volumes in cities?\",\"How does expanding public transport in cities reduce traffic congestion?\",\"What negative effects can traffic restrictions have on low-income residents of cities?\"],\"sources\":{\"https://branch-1.example/source-1\":\"Local fixture 1.1\",\"https://branch-1.example/source-2\":\"Local fixture 1.2\",\"https://branch-3.example/source-1\":\"Local fixture 3.1\",\"https://branch-3.example/source-2\":\"Local fixture 3.2\"},\"round\":0,\"report\":\"\",\"verdict\":\"partial\",\"findings\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"branches\":[{\"id\":\"r0-q1\",\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\",\"snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\",\"snippet\":\"Pricing example assumes some drivers change their travel time.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\"},\"2\":{\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\"}},\"claim_to_source\":{\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\":1,\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\":2}},\"claims\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\",\"claim_id\":\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\",\"source_id\":1},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\",\"claim_id\":\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\",\"source_id\":2}]},{\"id\":\"r0-q2\",\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"status\":\"error\",\"attempts\":1,\"error\":\"client_http\",\"evidence\":{\"evidence\":[],\"sources\":{},\"claim_to_source\":{}},\"claims\":[]},{\"id\":\"r0-q3\",\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\",\"snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\",\"snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\"},\"2\":{\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\"}},\"claim_to_source\":{\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\":1,\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\":2}},\"claims\":[{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\",\"claim_id\":\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\",\"source_id\":1},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\",\"claim_id\":\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\",\"source_id\":2}]}],\"peak_active\":2,\"completion_order\":[\"r0-q2\",\"r0-q3\",\"r0-q1\"]}",
        "bodyLabel": "stdout · actual graph state (offline fixture)",
        "step": 81
      },
      {
        "title": "Recover from a scripted rate limit",
        "url": "uv run --locked parallel-research --case retry --sample traffic --limit 2",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\"mode\":\"OFFLINE FIXTURE\",\"question\":\"How can cities reduce traffic congestion?\",\"sub_questions\":[\"How does congestion pricing affect traffic volumes in cities?\",\"How does expanding public transport in cities reduce traffic congestion?\",\"What negative effects can traffic restrictions have on low-income residents of cities?\"],\"sources\":{\"https://branch-1.example/source-1\":\"Local fixture 1.1\",\"https://branch-1.example/source-2\":\"Local fixture 1.2\",\"https://branch-2.example/source-1\":\"Local fixture 2.1\",\"https://branch-2.example/source-2\":\"Local fixture 2.2\",\"https://branch-3.example/source-1\":\"Local fixture 3.1\",\"https://branch-3.example/source-2\":\"Local fixture 3.2\"},\"round\":0,\"report\":\"\",\"verdict\":\"complete\",\"findings\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\"},{\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"claim\":\"Transit example considers more frequent service on busy routes.\",\"url\":\"https://branch-2.example/source-1\",\"supporting_snippet\":\"Transit example considers more frequent service on busy routes.\"},{\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"claim\":\"Transit example considers shorter waiting times for riders.\",\"url\":\"https://branch-2.example/source-2\",\"supporting_snippet\":\"Transit example considers shorter waiting times for riders.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"branches\":[{\"id\":\"r0-q1\",\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\",\"snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\",\"snippet\":\"Pricing example assumes some drivers change their travel time.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\"},\"2\":{\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\"}},\"claim_to_source\":{\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\":1,\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\":2}},\"claims\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\",\"claim_id\":\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\",\"source_id\":1},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\",\"claim_id\":\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\",\"source_id\":2}]},{\"id\":\"r0-q2\",\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"status\":\"findings\",\"attempts\":2,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 2.1\",\"url\":\"https://branch-2.example/source-1\",\"snippet\":\"Transit example considers more frequent service on busy routes.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 2.2\",\"url\":\"https://branch-2.example/source-2\",\"snippet\":\"Transit example considers shorter waiting times for riders.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 2.1\",\"url\":\"https://branch-2.example/source-1\"},\"2\":{\"title\":\"Local fixture 2.2\",\"url\":\"https://branch-2.example/source-2\"}},\"claim_to_source\":{\"C-2af98695d6c645b1251b6db3554ccaa3b82e29b8fdb58256a5289a82cb59d069\":1,\"C-6bfb02116c74fd9e3311ce67454838038ec9ada56d9d9d68068325bd65967f3e\":2}},\"claims\":[{\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"claim\":\"Transit example considers more frequent service on busy routes.\",\"url\":\"https://branch-2.example/source-1\",\"supporting_snippet\":\"Transit example considers more frequent service on busy routes.\",\"claim_id\":\"C-2af98695d6c645b1251b6db3554ccaa3b82e29b8fdb58256a5289a82cb59d069\",\"source_id\":1},{\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"claim\":\"Transit example considers shorter waiting times for riders.\",\"url\":\"https://branch-2.example/source-2\",\"supporting_snippet\":\"Transit example considers shorter waiting times for riders.\",\"claim_id\":\"C-6bfb02116c74fd9e3311ce67454838038ec9ada56d9d9d68068325bd65967f3e\",\"source_id\":2}]},{\"id\":\"r0-q3\",\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\",\"snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\",\"snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\"},\"2\":{\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\"}},\"claim_to_source\":{\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\":1,\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\":2}},\"claims\":[{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\",\"claim_id\":\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\",\"source_id\":1},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\",\"claim_id\":\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\",\"source_id\":2}]}],\"peak_active\":2,\"completion_order\":[\"r0-q2\",\"r0-q1\",\"r0-q3\"]}",
        "bodyLabel": "stdout · actual graph state (offline fixture)",
        "step": 82
      },
      {
        "title": "Fan out a five-question plan",
        "url": "uv run --locked parallel-research --case all-success --sample cloud-backups --limit 2",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\"mode\":\"OFFLINE FIXTURE\",\"question\":\"What trade-offs arise when organizations use cloud backups?\",\"sub_questions\":[\"How do cloud backups affect recovery time after data loss?\",\"What costs do organizations incur from cloud backup storage and retrieval?\",\"How can organizations restrict unauthorized access to cloud backups?\",\"How do cloud backup retention policies support compliance requirements?\",\"What failures or limitations affect restoration from cloud backups?\"],\"sources\":{\"https://branch-1.example/source-1\":\"Local fixture 1.1\",\"https://branch-1.example/source-2\":\"Local fixture 1.2\",\"https://branch-2.example/source-1\":\"Local fixture 2.1\",\"https://branch-2.example/source-2\":\"Local fixture 2.2\",\"https://branch-3.example/source-1\":\"Local fixture 3.1\",\"https://branch-3.example/source-2\":\"Local fixture 3.2\",\"https://branch-4.example/source-1\":\"Local fixture 4.1\",\"https://branch-4.example/source-2\":\"Local fixture 4.2\",\"https://branch-5.example/source-1\":\"Local fixture 5.1\",\"https://branch-5.example/source-2\":\"Local fixture 5.2\"},\"round\":0,\"report\":\"\",\"verdict\":\"complete\",\"findings\":[{\"sub_question\":\"How do cloud backups affect recovery time after data loss?\",\"claim\":\"Fixture example A explores the issue: How do cloud backups affect recovery time after data loss.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: How do cloud backups affect recovery time after data loss.\"},{\"sub_question\":\"How do cloud backups affect recovery time after data loss?\",\"claim\":\"Fixture example B examines the issue: How do cloud backups affect recovery time after data loss.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: How do cloud backups affect recovery time after data loss.\"},{\"sub_question\":\"What costs do organizations incur from cloud backup storage and retrieval?\",\"claim\":\"Fixture example A explores the issue: What costs do organizations incur from cloud backup storage and retrieval.\",\"url\":\"https://branch-2.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: What costs do organizations incur from cloud backup storage and retrieval.\"},{\"sub_question\":\"What costs do organizations incur from cloud backup storage and retrieval?\",\"claim\":\"Fixture example B examines the issue: What costs do organizations incur from cloud backup storage and retrieval.\",\"url\":\"https://branch-2.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: What costs do organizations incur from cloud backup storage and retrieval.\"},{\"sub_question\":\"How can organizations restrict unauthorized access to cloud backups?\",\"claim\":\"Fixture example A explores the issue: How can organizations restrict unauthorized access to cloud backups.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: How can organizations restrict unauthorized access to cloud backups.\"},{\"sub_question\":\"How can organizations restrict unauthorized access to cloud backups?\",\"claim\":\"Fixture example B examines the issue: How can organizations restrict unauthorized access to cloud backups.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: How can organizations restrict unauthorized access to cloud backups.\"},{\"sub_question\":\"How do cloud backup retention policies support compliance requirements?\",\"claim\":\"Fixture example A explores the issue: How do cloud backup retention policies support compliance requirements.\",\"url\":\"https://branch-4.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: How do cloud backup retention policies support compliance requirements.\"},{\"sub_question\":\"How do cloud backup retention policies support compliance requirements?\",\"claim\":\"Fixture example B examines the issue: How do cloud backup retention policies support compliance requirements.\",\"url\":\"https://branch-4.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: How do cloud backup retention policies support compliance requirements.\"},{\"sub_question\":\"What failures or limitations affect restoration from cloud backups?\",\"claim\":\"Fixture example A explores the issue: What failures or limitations affect restoration from cloud backups.\",\"url\":\"https://branch-5.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: What failures or limitations affect restoration from cloud backups.\"},{\"sub_question\":\"What failures or limitations affect restoration from cloud backups?\",\"claim\":\"Fixture example B examines the issue: What failures or limitations affect restoration from cloud backups.\",\"url\":\"https://branch-5.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: What failures or limitations affect restoration from cloud backups.\"}],\"branches\":[{\"id\":\"r0-q1\",\"sub_question\":\"How do cloud backups affect recovery time after data loss?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\",\"snippet\":\"Fixture example A explores the issue: How do cloud backups affect recovery time after data loss.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\",\"snippet\":\"Fixture example B examines the issue: How do cloud backups affect recovery time after data loss.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\"},\"2\":{\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\"}},\"claim_to_source\":{\"C-7cd8f79c1d96a735ad21202703316f9368af0cf923896a9dcac01e47e9941059\":1,\"C-4fb3b49cce4f28c77fb02a55e01498e3d104ced5159e9c3c9f214a972c09cd1a\":2}},\"claims\":[{\"sub_question\":\"How do cloud backups affect recovery time after data loss?\",\"claim\":\"Fixture example A explores the issue: How do cloud backups affect recovery time after data loss.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: How do cloud backups affect recovery time after data loss.\",\"claim_id\":\"C-7cd8f79c1d96a735ad21202703316f9368af0cf923896a9dcac01e47e9941059\",\"source_id\":1},{\"sub_question\":\"How do cloud backups affect recovery time after data loss?\",\"claim\":\"Fixture example B examines the issue: How do cloud backups affect recovery time after data loss.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: How do cloud backups affect recovery time after data loss.\",\"claim_id\":\"C-4fb3b49cce4f28c77fb02a55e01498e3d104ced5159e9c3c9f214a972c09cd1a\",\"source_id\":2}]},{\"id\":\"r0-q2\",\"sub_question\":\"What costs do organizations incur from cloud backup storage and retrieval?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 2.1\",\"url\":\"https://branch-2.example/source-1\",\"snippet\":\"Fixture example A explores the issue: What costs do organizations incur from cloud backup storage and retrieval.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 2.2\",\"url\":\"https://branch-2.example/source-2\",\"snippet\":\"Fixture example B examines the issue: What costs do organizations incur from cloud backup storage and retrieval.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 2.1\",\"url\":\"https://branch-2.example/source-1\"},\"2\":{\"title\":\"Local fixture 2.2\",\"url\":\"https://branch-2.example/source-2\"}},\"claim_to_source\":{\"C-87ead789c0118ba4fecf492004932994668642d317219bed8a4204fce70d5e5a\":1,\"C-14e6f0648a52e81beb0452f2a3ea7f109618156dd9fa385784a1c234c1d27ddc\":2}},\"claims\":[{\"sub_question\":\"What costs do organizations incur from cloud backup storage and retrieval?\",\"claim\":\"Fixture example A explores the issue: What costs do organizations incur from cloud backup storage and retrieval.\",\"url\":\"https://branch-2.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: What costs do organizations incur from cloud backup storage and retrieval.\",\"claim_id\":\"C-87ead789c0118ba4fecf492004932994668642d317219bed8a4204fce70d5e5a\",\"source_id\":1},{\"sub_question\":\"What costs do organizations incur from cloud backup storage and retrieval?\",\"claim\":\"Fixture example B examines the issue: What costs do organizations incur from cloud backup storage and retrieval.\",\"url\":\"https://branch-2.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: What costs do organizations incur from cloud backup storage and retrieval.\",\"claim_id\":\"C-14e6f0648a52e81beb0452f2a3ea7f109618156dd9fa385784a1c234c1d27ddc\",\"source_id\":2}]},{\"id\":\"r0-q3\",\"sub_question\":\"How can organizations restrict unauthorized access to cloud backups?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\",\"snippet\":\"Fixture example A explores the issue: How can organizations restrict unauthorized access to cloud backups.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\",\"snippet\":\"Fixture example B examines the issue: How can organizations restrict unauthorized access to cloud backups.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\"},\"2\":{\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\"}},\"claim_to_source\":{\"C-e89810e3fb66aa24fac258ad738d3f1401944fb57c74a8c1f8a5b2dea22eb929\":1,\"C-6562f541e167f063bf508861c118113ef95c421ff5f1ef048b49038392ae734d\":2}},\"claims\":[{\"sub_question\":\"How can organizations restrict unauthorized access to cloud backups?\",\"claim\":\"Fixture example A explores the issue: How can organizations restrict unauthorized access to cloud backups.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: How can organizations restrict unauthorized access to cloud backups.\",\"claim_id\":\"C-e89810e3fb66aa24fac258ad738d3f1401944fb57c74a8c1f8a5b2dea22eb929\",\"source_id\":1},{\"sub_question\":\"How can organizations restrict unauthorized access to cloud backups?\",\"claim\":\"Fixture example B examines the issue: How can organizations restrict unauthorized access to cloud backups.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: How can organizations restrict unauthorized access to cloud backups.\",\"claim_id\":\"C-6562f541e167f063bf508861c118113ef95c421ff5f1ef048b49038392ae734d\",\"source_id\":2}]},{\"id\":\"r0-q4\",\"sub_question\":\"How do cloud backup retention policies support compliance requirements?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 4.1\",\"url\":\"https://branch-4.example/source-1\",\"snippet\":\"Fixture example A explores the issue: How do cloud backup retention policies support compliance requirements.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 4.2\",\"url\":\"https://branch-4.example/source-2\",\"snippet\":\"Fixture example B examines the issue: How do cloud backup retention policies support compliance requirements.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 4.1\",\"url\":\"https://branch-4.example/source-1\"},\"2\":{\"title\":\"Local fixture 4.2\",\"url\":\"https://branch-4.example/source-2\"}},\"claim_to_source\":{\"C-db8e5fef471f9c4e84f2915967dff740e1cd0a554a9d6d990a4e791740baca8b\":1,\"C-d2c6af46f65118eda7f9420fbfbe62787d32a5779b709de76315e5c0d378f1bf\":2}},\"claims\":[{\"sub_question\":\"How do cloud backup retention policies support compliance requirements?\",\"claim\":\"Fixture example A explores the issue: How do cloud backup retention policies support compliance requirements.\",\"url\":\"https://branch-4.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: How do cloud backup retention policies support compliance requirements.\",\"claim_id\":\"C-db8e5fef471f9c4e84f2915967dff740e1cd0a554a9d6d990a4e791740baca8b\",\"source_id\":1},{\"sub_question\":\"How do cloud backup retention policies support compliance requirements?\",\"claim\":\"Fixture example B examines the issue: How do cloud backup retention policies support compliance requirements.\",\"url\":\"https://branch-4.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: How do cloud backup retention policies support compliance requirements.\",\"claim_id\":\"C-d2c6af46f65118eda7f9420fbfbe62787d32a5779b709de76315e5c0d378f1bf\",\"source_id\":2}]},{\"id\":\"r0-q5\",\"sub_question\":\"What failures or limitations affect restoration from cloud backups?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 5.1\",\"url\":\"https://branch-5.example/source-1\",\"snippet\":\"Fixture example A explores the issue: What failures or limitations affect restoration from cloud backups.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 5.2\",\"url\":\"https://branch-5.example/source-2\",\"snippet\":\"Fixture example B examines the issue: What failures or limitations affect restoration from cloud backups.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 5.1\",\"url\":\"https://branch-5.example/source-1\"},\"2\":{\"title\":\"Local fixture 5.2\",\"url\":\"https://branch-5.example/source-2\"}},\"claim_to_source\":{\"C-cf659ce85ad27190829e64c1be18e718a0388e4cede82040730dd8743ae734d1\":1,\"C-3f51b15555c86056cf101197a13f5d24d5df64e27f4a06b2a4e847cc0726e1db\":2}},\"claims\":[{\"sub_question\":\"What failures or limitations affect restoration from cloud backups?\",\"claim\":\"Fixture example A explores the issue: What failures or limitations affect restoration from cloud backups.\",\"url\":\"https://branch-5.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: What failures or limitations affect restoration from cloud backups.\",\"claim_id\":\"C-cf659ce85ad27190829e64c1be18e718a0388e4cede82040730dd8743ae734d1\",\"source_id\":1},{\"sub_question\":\"What failures or limitations affect restoration from cloud backups?\",\"claim\":\"Fixture example B examines the issue: What failures or limitations affect restoration from cloud backups.\",\"url\":\"https://branch-5.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: What failures or limitations affect restoration from cloud backups.\",\"claim_id\":\"C-3f51b15555c86056cf101197a13f5d24d5df64e27f4a06b2a4e847cc0726e1db\",\"source_id\":2}]}],\"peak_active\":2,\"completion_order\":[\"r0-q2\",\"r0-q3\",\"r0-q4\",\"r0-q1\",\"r0-q5\"]}",
        "bodyLabel": "stdout · actual graph state (offline fixture)",
        "step": 83
      },
      {
        "title": "Reject a forged extraction URL",
        "url": "uv run --locked parallel-research --case forged --sample traffic --limit 2",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\"mode\":\"OFFLINE FIXTURE\",\"question\":\"How can cities reduce traffic congestion?\",\"sub_questions\":[\"How does congestion pricing affect traffic volumes in cities?\",\"How does expanding public transport in cities reduce traffic congestion?\",\"What negative effects can traffic restrictions have on low-income residents of cities?\"],\"sources\":{\"https://branch-1.example/source-1\":\"Local fixture 1.1\",\"https://branch-1.example/source-2\":\"Local fixture 1.2\",\"https://branch-2.example/source-1\":\"Local fixture 2.1\",\"https://branch-2.example/source-2\":\"Local fixture 2.2\",\"https://branch-3.example/source-1\":\"Local fixture 3.1\",\"https://branch-3.example/source-2\":\"Local fixture 3.2\"},\"round\":0,\"report\":\"\",\"verdict\":\"partial\",\"findings\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"branches\":[{\"id\":\"r0-q1\",\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\",\"snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\",\"snippet\":\"Pricing example assumes some drivers change their travel time.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\"},\"2\":{\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\"}},\"claim_to_source\":{\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\":1,\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\":2}},\"claims\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\",\"claim_id\":\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\",\"source_id\":1},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\",\"claim_id\":\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\",\"source_id\":2}]},{\"id\":\"r0-q2\",\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"status\":\"error\",\"attempts\":1,\"error\":\"extraction_rejected\",\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 2.1\",\"url\":\"https://branch-2.example/source-1\",\"snippet\":\"Transit example considers more frequent service on busy routes.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 2.2\",\"url\":\"https://branch-2.example/source-2\",\"snippet\":\"Transit example considers shorter waiting times for riders.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 2.1\",\"url\":\"https://branch-2.example/source-1\"},\"2\":{\"title\":\"Local fixture 2.2\",\"url\":\"https://branch-2.example/source-2\"}},\"claim_to_source\":{}},\"claims\":[]},{\"id\":\"r0-q3\",\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\",\"snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\",\"snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\"},\"2\":{\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\"}},\"claim_to_source\":{\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\":1,\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\":2}},\"claims\":[{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\",\"claim_id\":\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\",\"source_id\":1},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\",\"claim_id\":\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\",\"source_id\":2}]}],\"peak_active\":2,\"completion_order\":[\"r0-q2\",\"r0-q3\",\"r0-q1\"]}",
        "bodyLabel": "stdout · actual graph state (offline fixture)",
        "step": 84
      },
      {
        "title": "Isolate a slow researcher timeout",
        "url": "uv run --locked parallel-research --case timeout --sample traffic --limit 2",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\"mode\":\"OFFLINE FIXTURE\",\"question\":\"How can cities reduce traffic congestion?\",\"sub_questions\":[\"How does congestion pricing affect traffic volumes in cities?\",\"How does expanding public transport in cities reduce traffic congestion?\",\"What negative effects can traffic restrictions have on low-income residents of cities?\"],\"sources\":{\"https://branch-1.example/source-1\":\"Local fixture 1.1\",\"https://branch-1.example/source-2\":\"Local fixture 1.2\",\"https://branch-3.example/source-1\":\"Local fixture 3.1\",\"https://branch-3.example/source-2\":\"Local fixture 3.2\"},\"round\":0,\"report\":\"\",\"verdict\":\"partial\",\"findings\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"branches\":[{\"id\":\"r0-q1\",\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\",\"snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\",\"snippet\":\"Pricing example assumes some drivers change their travel time.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\"},\"2\":{\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\"}},\"claim_to_source\":{\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\":1,\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\":2}},\"claims\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\",\"claim_id\":\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\",\"source_id\":1},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\",\"claim_id\":\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\",\"source_id\":2}]},{\"id\":\"r0-q2\",\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"status\":\"timeout\",\"attempts\":1,\"error\":\"timeout\",\"evidence\":{\"evidence\":[],\"sources\":{},\"claim_to_source\":{}},\"claims\":[]},{\"id\":\"r0-q3\",\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\",\"snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\",\"snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\"},\"2\":{\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\"}},\"claim_to_source\":{\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\":1,\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\":2}},\"claims\":[{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\",\"claim_id\":\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\",\"source_id\":1},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\",\"claim_id\":\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\",\"source_id\":2}]}],\"peak_active\":2,\"completion_order\":[\"r0-q1\",\"r0-q3\",\"r0-q2\"]}",
        "bodyLabel": "stdout · actual graph state (offline fixture)",
        "step": 85
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 24,
      "failures": 0,
      "errors": 0,
      "result": "24 passed",
      "step": 86
    },
    "note": "24 tests passed, one nonblocking upstream serializer warning. Actual LangGraph Send and reducers executed; search and model responses are scripted. No real empirical findings, provider requests or global citation numbering."
  },
  "review": {
    "id": 89,
    "title": "Learning and confidence checklist",
    "description": "Check only skills you can reproduce and explain.",
    "items": [
      {
        "id": "send",
        "label": "I can create dynamic Send packets from a validated plan.",
        "step": 25
      },
      {
        "id": "schemas",
        "label": "I can define isolated typed branch inputs and outcomes.",
        "step": 22
      },
      {
        "id": "reducer",
        "label": "I can merge independent typed finding and branch updates.",
        "step": 34
      },
      {
        "id": "capacity",
        "label": "I can set and independently measure the active-worker limit.",
        "step": 67
      },
      {
        "id": "retry",
        "label": "I can retry only transient errors with a bounded pause.",
        "step": 31
      },
      {
        "id": "evidence",
        "label": "I can validate grounded claims using the exact branch evidence.",
        "step": 32
      },
      {
        "id": "scope",
        "label": "I can preserve separate branch-local evidence IDs for shared URLs.",
        "step": 74
      },
      {
        "id": "partial",
        "label": "I can preserve successful sibling findings after a failed branch.",
        "step": 63
      },
      {
        "id": "state",
        "label": "I can preserve previous findings and round state.",
        "step": 72
      },
      {
        "id": "tests",
        "label": "I can run and interpret the actual graph tests.",
        "step": 86
      }
    ]
  }
};
