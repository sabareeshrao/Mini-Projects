globalThis.MINI_PROJECT={
  "title": "LangGraph State and Reducer Basics",
  "projectId": "ai-d01-m08-langgraph-state-reducers",
  "stack": [
    "Python 3.12",
    "uv",
    "LangGraph 1.0.5",
    "Prior Finding model",
    "pytest",
    "Offline fixtures"
  ],
  "files": [
    "NOTES.md",
    "evaluation/questions.json",
    "pyproject.toml",
    "src/research_graph/__init__.py",
    "src/research_graph/state.py",
    "src/research_graph/graph.py",
    "src/research_graph/cli.py",
    "tests/test_graph.py"
  ],
  "steps": [
    {
      "id": 1,
      "title": "Locate the repository",
      "phase": "Baseline and evaluation freeze",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate the repository",
      "mentor": [
        "Start in the root of your cloned Mini Projects repository. Keeping the same directory structure lets uv locate the already implemented grounded claim package."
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
      "phase": "Baseline and evaluation freeze",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create a separate project",
      "mentor": [
        "With the repository root located, make a directory for the new lesson. Keep its source separate so the earlier projects remain intact and independently usable."
      ],
      "check": "Why use a separate project directory?",
      "links": [],
      "command": "mkdir -p ai-d01-m08-langgraph-state-reducers/project",
      "output": "Expected: directory created; no output on success.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the source directory",
      "phase": "Baseline and evaluation freeze",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the source directory",
      "mentor": [
        "The new directory now exists. Move into its project subdirectory so all subsequent relative paths, package commands and source edits affect only this mini-project."
      ],
      "check": "What does cd change?",
      "links": [],
      "command": "cd ai-d01-m08-langgraph-state-reducers/project",
      "output": "Expected: current directory is ai-d01-m08-langgraph-state-reducers/project.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Check Python",
      "phase": "Baseline and evaluation freeze",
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
      "phase": "Baseline and evaluation freeze",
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
      "phase": "Baseline and evaluation freeze",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the package folder",
      "mentor": [
        "Reuse the src layout from D01-M21 instead of writing another packaging tutorial. This directory will hold the new graph state, graph and entry point."
      ],
      "check": "What belongs in the src directory?",
      "links": [],
      "command": "mkdir -p src/research_graph",
      "output": "Expected: directory created.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create the test folder",
      "phase": "Baseline and evaluation freeze",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the test folder",
      "mentor": [
        "Keep tests separate from application code, as in the earlier Python projects. These files will verify both successful extraction and deliberate invalid response cases."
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
      "phase": "Baseline and evaluation freeze",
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
      "title": "Prepare frozen evaluation folder",
      "phase": "Baseline and evaluation freeze",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Prepare frozen evaluation folder",
      "mentor": [
        "Before creating the graph, make a directory for the benchmark questions and their content digest. The eventual comparison must use the same questions without prompt tuning leakage."
      ],
      "check": "Why freeze questions before graph implementation?",
      "links": [],
      "command": "mkdir -p evaluation",
      "output": "Expected: evaluation directory created.",
      "focus": null,
      "eventId": "step:9"
    },
    {
      "id": 10,
      "title": "Create NOTES.md",
      "phase": "Baseline and evaluation freeze",
      "path": "NOTES.md",
      "snapshot": "",
      "highlight": [],
      "goal": "Create NOTES.md",
      "mentor": [
        "Create the baseline review file. First read the original single search implementation at its recorded revision and document its three limitations before designing the new graph."
      ],
      "check": "Why create NOTES.md before editing?",
      "links": [],
      "command": "touch NOTES.md",
      "output": "Expected: empty NOTES.md created.",
      "focus": null,
      "eventId": "file:NOTES.md"
    },
    {
      "id": 11,
      "title": "Record the original baseline provenance",
      "phase": "Baseline and evaluation freeze",
      "path": "NOTES.md",
      "snapshot": "# Baseline review (before graph design)\n\nReviewed the original upstream [agent.py at d201504d3ca57106084de43f75b286c6e1078524](https://github.com/ashishpatel26/500-AI-Agents-Projects/blob/d201504d3ca57106084de43f75b286c6e1078524/agents/01-web-research-agent/agent.py), Git blob `5fd549eb41a8d23524658e4f7427d7db51475379`. The source is referenced, not copied or modified.\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Record the original baseline provenance",
      "mentor": [
        "Identify the original upstream source by its immutable commit and blob hash, rather than referring to a potentially changing branch. This establishes an inspectable baseline."
      ],
      "check": "Why record the original blob SHA?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 12,
      "title": "Document the three verified baseline gaps",
      "phase": "Baseline and evaluation freeze",
      "path": "NOTES.md",
      "snapshot": "# Baseline review (before graph design)\n\nReviewed the original upstream [agent.py at d201504d3ca57106084de43f75b286c6e1078524](https://github.com/ashishpatel26/500-AI-Agents-Projects/blob/d201504d3ca57106084de43f75b286c6e1078524/agents/01-web-research-agent/agent.py), Git blob `5fd549eb41a8d23524658e4f7427d7db51475379`. The source is referenced, not copied or modified.\n\n1. **Single search:** `search_web` (lines 33–42) calls Tavily once for the entire query, then the graph connects search directly to synthesis (62–69).\n2. **No deterministic citation verification:** synthesis (45–59) forwards truncated search snippets to a model and returns its text. There is no node comparing returned citations to the retrieved URLs or passages.\n3. **No deeper research loop:** its only graph path (62–69) is search → synthesize → END. There is no follow-up search, gap reflection, or branching.\n",
      "highlight": [
        [
          5,
          7
        ]
      ],
      "goal": "Document the three verified baseline gaps",
      "mentor": [
        "The original source calls search once, sends the results to synthesis without a citation validation node, and ends immediately. Record these three observed gaps before implementation."
      ],
      "check": "What three gaps did the original baseline have?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Define the scope and freeze protocol",
      "phase": "Baseline and evaluation freeze",
      "path": "NOTES.md",
      "snapshot": "# Baseline review (before graph design)\n\nReviewed the original upstream [agent.py at d201504d3ca57106084de43f75b286c6e1078524](https://github.com/ashishpatel26/500-AI-Agents-Projects/blob/d201504d3ca57106084de43f75b286c6e1078524/agents/01-web-research-agent/agent.py), Git blob `5fd549eb41a8d23524658e4f7427d7db51475379`. The source is referenced, not copied or modified.\n\n1. **Single search:** `search_web` (lines 33–42) calls Tavily once for the entire query, then the graph connects search directly to synthesis (62–69).\n2. **No deterministic citation verification:** synthesis (45–59) forwards truncated search snippets to a model and returns its text. There is no node comparing returned citations to the retrieved URLs or passages.\n3. **No deeper research loop:** its only graph path (62–69) is search → synthesize → END. There is no follow-up search, gap reflection, or branching.\n\nThis lesson introduces explicit typed shared state and independent branches with a reducer. Its graph is a bounded local demonstration, not a replacement for the full Day 01 deep-research agent. Planning, dynamic Send fan-out, reflection, numbered writing, verification and comparative measurements are later lessons. The upstream baseline needs model/search credentials and was inspected but **not executed**; recorded baseline metrics remain pending.\n\n## Benchmark freeze\n\nBefore implementing the new graph or tuning any prompts, freeze 15 questions across three domains in `evaluation/questions.json`. The SHA-256 digest is recorded in `evaluation/questions.sha256`. Keep the question set unchanged for the eventual baseline/enhanced comparison; run both against exactly the same questions and report actual measurements or pending. This lesson does not generate benchmark answers or claim measured quality, coverage, latency or cost.\n",
      "highlight": [
        [
          9,
          13
        ]
      ],
      "goal": "Define the scope and freeze protocol",
      "mentor": [
        "Explain the new lesson is a bounded reducer demonstration, not the full enhanced research agent. Freeze the later evaluation question set and distinguish pending baseline measurements."
      ],
      "check": "Has the original external baseline actually been run?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 14,
      "title": "Create evaluation/questions.json",
      "phase": "Baseline and evaluation freeze",
      "path": "evaluation/questions.json",
      "snapshot": "",
      "highlight": [],
      "goal": "Create evaluation/questions.json",
      "mentor": [
        "Create the benchmark data file before any graph design or prompt changes. The frozen collection will contain fifteen distinct research questions across three domains in equal proportions."
      ],
      "check": "Why create questions.json before editing?",
      "links": [],
      "command": "touch evaluation/questions.json",
      "output": "Expected: empty evaluation/questions.json created.",
      "focus": null,
      "eventId": "file:evaluation/questions.json"
    },
    {
      "id": 15,
      "title": "Freeze five technology questions",
      "phase": "Baseline and evaluation freeze",
      "path": "evaluation/questions.json",
      "snapshot": "[\n  {\"id\":\"T01\",\"domain\":\"technology\",\"question\":\"How do approximate nearest-neighbor indexes trade search latency, memory usage and recall?\"},\n  {\"id\":\"T02\",\"domain\":\"technology\",\"question\":\"When do retrieval-augmented generation systems improve factual accuracy, and where do they fail?\"},\n  {\"id\":\"T03\",\"domain\":\"technology\",\"question\":\"What are the reliability trade-offs between microservices and a modular monolith for a small engineering team?\"},\n  {\"id\":\"T04\",\"domain\":\"technology\",\"question\":\"How do passkeys reduce phishing risk compared with passwords, and what adoption barriers remain?\"},\n  {\"id\":\"T05\",\"domain\":\"technology\",\"question\":\"What are the performance and privacy trade-offs of running small language models on edge devices?\"},\n",
      "highlight": [
        [
          1,
          6
        ]
      ],
      "goal": "Freeze five technology questions",
      "mentor": [
        "Record balanced technology questions about vector indexes, retrieval augmentation, architecture, passkeys and edge models. These questions will later be presented unchanged to baseline and enhanced agent runs."
      ],
      "check": "How many technology questions are frozen?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:15"
    },
    {
      "id": 16,
      "title": "Freeze five energy and environment questions",
      "phase": "Baseline and evaluation freeze",
      "path": "evaluation/questions.json",
      "snapshot": "[\n  {\"id\":\"T01\",\"domain\":\"technology\",\"question\":\"How do approximate nearest-neighbor indexes trade search latency, memory usage and recall?\"},\n  {\"id\":\"T02\",\"domain\":\"technology\",\"question\":\"When do retrieval-augmented generation systems improve factual accuracy, and where do they fail?\"},\n  {\"id\":\"T03\",\"domain\":\"technology\",\"question\":\"What are the reliability trade-offs between microservices and a modular monolith for a small engineering team?\"},\n  {\"id\":\"T04\",\"domain\":\"technology\",\"question\":\"How do passkeys reduce phishing risk compared with passwords, and what adoption barriers remain?\"},\n  {\"id\":\"T05\",\"domain\":\"technology\",\"question\":\"What are the performance and privacy trade-offs of running small language models on edge devices?\"},\n  {\"id\":\"E01\",\"domain\":\"energy_environment\",\"question\":\"What evidence compares grid-scale battery storage and pumped hydro for balancing renewable power?\"},\n  {\"id\":\"E02\",\"domain\":\"energy_environment\",\"question\":\"How do heat pumps compare with gas heating in different climates and electricity mixes?\"},\n  {\"id\":\"E03\",\"domain\":\"energy_environment\",\"question\":\"What are the water-use and carbon-emission trade-offs of different electricity generation technologies?\"},\n  {\"id\":\"E04\",\"domain\":\"energy_environment\",\"question\":\"How effective are urban tree canopies at reducing extreme heat, and what limits their impact?\"},\n  {\"id\":\"E05\",\"domain\":\"energy_environment\",\"question\":\"What benefits and limitations do deposit-return systems show for packaging recovery?\"},\n",
      "highlight": [
        [
          7,
          11
        ]
      ],
      "goal": "Freeze five energy and environment questions",
      "mentor": [
        "Include questions on storage, heating, water and emissions, shade and packaging recovery. Each asks for evidence or tradeoffs rather than presupposing a favorable result."
      ],
      "check": "What is the second benchmark domain?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:16"
    },
    {
      "id": 17,
      "title": "Freeze five education and work questions",
      "phase": "Baseline and evaluation freeze",
      "path": "evaluation/questions.json",
      "snapshot": "[\n  {\"id\":\"T01\",\"domain\":\"technology\",\"question\":\"How do approximate nearest-neighbor indexes trade search latency, memory usage and recall?\"},\n  {\"id\":\"T02\",\"domain\":\"technology\",\"question\":\"When do retrieval-augmented generation systems improve factual accuracy, and where do they fail?\"},\n  {\"id\":\"T03\",\"domain\":\"technology\",\"question\":\"What are the reliability trade-offs between microservices and a modular monolith for a small engineering team?\"},\n  {\"id\":\"T04\",\"domain\":\"technology\",\"question\":\"How do passkeys reduce phishing risk compared with passwords, and what adoption barriers remain?\"},\n  {\"id\":\"T05\",\"domain\":\"technology\",\"question\":\"What are the performance and privacy trade-offs of running small language models on edge devices?\"},\n  {\"id\":\"E01\",\"domain\":\"energy_environment\",\"question\":\"What evidence compares grid-scale battery storage and pumped hydro for balancing renewable power?\"},\n  {\"id\":\"E02\",\"domain\":\"energy_environment\",\"question\":\"How do heat pumps compare with gas heating in different climates and electricity mixes?\"},\n  {\"id\":\"E03\",\"domain\":\"energy_environment\",\"question\":\"What are the water-use and carbon-emission trade-offs of different electricity generation technologies?\"},\n  {\"id\":\"E04\",\"domain\":\"energy_environment\",\"question\":\"How effective are urban tree canopies at reducing extreme heat, and what limits their impact?\"},\n  {\"id\":\"E05\",\"domain\":\"energy_environment\",\"question\":\"What benefits and limitations do deposit-return systems show for packaging recovery?\"},\n  {\"id\":\"L01\",\"domain\":\"education_work\",\"question\":\"What evidence supports spaced practice compared with massed study for long-term retention?\"},\n  {\"id\":\"L02\",\"domain\":\"education_work\",\"question\":\"How do formative assessment methods affect learning outcomes across different educational settings?\"},\n  {\"id\":\"L03\",\"domain\":\"education_work\",\"question\":\"What does evidence show about remote and hybrid work effects on collaboration and productivity?\"},\n  {\"id\":\"L04\",\"domain\":\"education_work\",\"question\":\"How effective are apprenticeship programs at improving employment outcomes, and what selection biases complicate measurement?\"},\n  {\"id\":\"L05\",\"domain\":\"education_work\",\"question\":\"How do open educational resources affect textbook costs and student outcomes, and what evidence is inconclusive?\"}\n]\n",
      "highlight": [
        [
          12,
          17
        ]
      ],
      "goal": "Freeze five education and work questions",
      "mentor": [
        "Complete the dataset with distinct learning and employment questions. The final array has five questions per domain, permitting a later comparison across varied research topics."
      ],
      "check": "How many total research questions are frozen?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:17"
    },
    {
      "id": 18,
      "title": "Record dataset checksum",
      "phase": "Baseline and evaluation freeze",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Record dataset checksum",
      "mentor": [
        "Compute the digest from the exact saved question bytes and write the checksum file. The evaluation dataset and notes are committed separately before graph implementation."
      ],
      "check": "What does the checksum protect?",
      "links": [],
      "command": "sha256sum evaluation/questions.json | cut -d' ' -f1 > evaluation/questions.sha256",
      "output": "Verified: evaluation/questions.sha256 created.",
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Verify the frozen digest",
      "phase": "Baseline and evaluation freeze",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Verify the frozen digest",
      "mentor": [
        "Read back the recorded SHA-256 digest. Later tests will compare it against both the current question file and this original fixed value to catch accidental edits."
      ],
      "check": "What does a changed checksum mean?",
      "links": [],
      "command": "cat evaluation/questions.sha256",
      "output": "706c470a72041b4dd9e4c9878f67671f7f64c89ea59a0c0a577b3673f9f1be4d",
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Verify pre-implementation freeze commit",
      "phase": "Baseline and evaluation freeze",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Verify pre-implementation freeze commit",
      "mentor": [
        "The baseline review, question dataset and checksum were saved to a separate repository commit before graph source was authored. The graph lesson can now proceed without changing them."
      ],
      "check": "Why preserve a separate freeze commit?",
      "links": [],
      "command": "git show --stat 4aeb2a60289cfc989748abc0ab5caf1f562cc12e",
      "output": "Verified from GitHub: 4aeb2a60289cfc989748abc0ab5caf1f562cc12e\n3 added files: NOTES.md, evaluation/questions.json, evaluation/questions.sha256",
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Create pyproject.toml",
      "phase": "Package and typed state",
      "path": "pyproject.toml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create pyproject.toml",
      "mentor": [
        "Create the installable package metadata. We will use the actual LangGraph library with the earlier grounded claim package and keep all dependent source paths intact."
      ],
      "check": "Why create pyproject.toml before editing?",
      "links": [],
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created.",
      "focus": null,
      "eventId": "file:pyproject.toml"
    },
    {
      "id": 22,
      "title": "Pin the build backend",
      "phase": "Package and typed state",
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
        "Reuse the pinned setuptools backend from previous lessons to build the new graph package consistently. The graph runtime will be provided by an explicit dependency."
      ],
      "check": "Which dependency builds the package?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:22"
    },
    {
      "id": 23,
      "title": "Declare LangGraph and the prior Finding package",
      "phase": "Package and typed state",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"langgraph-state-reducers\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"langgraph==1.0.5\", \"grounded-claim-extraction==0.1.0\"]\n",
      "highlight": [
        [
          5,
          9
        ]
      ],
      "goal": "Declare LangGraph and the prior Finding package",
      "mentor": [
        "Name the new installable package, specify Python 3.12, and pin the actual LangGraph runtime plus the previously implemented grounded claim application providing typed Finding records."
      ],
      "check": "Which graph runtime version is used?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Register the graph command",
      "phase": "Package and typed state",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"langgraph-state-reducers\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"langgraph==1.0.5\", \"grounded-claim-extraction==0.1.0\"]\n\n[project.scripts]\nresearch-graph = \"research_graph.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "highlight": [
        [
          11,
          15
        ]
      ],
      "goal": "Register the graph command",
      "mentor": [
        "Expose an installed console command that selects the graph comparison mode. Configure setuptools to discover packages under src so the real graph can be imported and tested."
      ],
      "check": "Which function is registered as the console entry point?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:24"
    },
    {
      "id": 25,
      "title": "Locate the earlier installed source packages",
      "phase": "Package and typed state",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"langgraph-state-reducers\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"langgraph==1.0.5\", \"grounded-claim-extraction==0.1.0\"]\n\n[project.scripts]\nresearch-graph = \"research_graph.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\ngrounded-claim-extraction = { path = \"../../ai-d01-m07-grounded-claim-extraction/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nsearch-evidence-store = { path = \"../../ai-d01-m06-search-evidence-store/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\nweb-search-tool = { path = \"../../ai-d01-m03-web-search-tool/project\" }\nhttp-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\n",
      "highlight": [
        [
          17,
          24
        ]
      ],
      "goal": "Locate the earlier installed source packages",
      "mentor": [
        "Configure uv with actual local sources for grounded claims and its transitive dependencies. This preserves prior package implementations and makes the exact Finding contract available."
      ],
      "check": "Why are earlier local transitive dependencies listed?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Pin the graph test framework",
      "phase": "Package and typed state",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"langgraph-state-reducers\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"langgraph==1.0.5\", \"grounded-claim-extraction==0.1.0\"]\n\n[project.scripts]\nresearch-graph = \"research_graph.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\ngrounded-claim-extraction = { path = \"../../ai-d01-m07-grounded-claim-extraction/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nsearch-evidence-store = { path = \"../../ai-d01-m06-search-evidence-store/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\nweb-search-tool = { path = \"../../ai-d01-m03-web-search-tool/project\" }\nhttp-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          26,
          27
        ]
      ],
      "goal": "Pin the graph test framework",
      "mentor": [
        "Add the dev dependency group with the tested pytest version. Graph behavior, benchmark integrity and reference state fields will all be checked using normal automated tests."
      ],
      "check": "Why declare pytest separately?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:26"
    },
    {
      "id": 27,
      "title": "Inspect the package metadata",
      "phase": "Package and typed state",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the package metadata",
      "mentor": [
        "Read the completed metadata to verify the exact LangGraph version, command name and local prerequisite paths. The new source files can now import the intended libraries."
      ],
      "check": "What does cat display here?",
      "links": [],
      "command": "cat pyproject.toml",
      "output": "Expected:\n[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"langgraph-state-reducers\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"langgraph==1.0.5\", \"grounded-claim-extraction==0.1.0\"]\n\n[project.scripts]\nresearch-graph = \"research_graph.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\ngrounded-claim-extraction = { path = \"../../ai-d01-m07-grounded-claim-extraction/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nsearch-evidence-store = { path = \"../../ai-d01-m06-search-evidence-store/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\nweb-search-tool = { path = \"../../ai-d01-m03-web-search-tool/project\" }\nhttp-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]",
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Create src/research_graph/__init__.py",
      "phase": "Package and typed state",
      "path": "src/research_graph/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/research_graph/__init__.py",
      "mentor": [
        "Create a package initializer after defining metadata and dependencies. The initializer exposes the release without starting the graph, opening a network connection or generating research outputs."
      ],
      "check": "Why create __init__.py before editing?",
      "links": [],
      "command": "touch src/research_graph/__init__.py",
      "output": "Expected: empty src/research_graph/__init__.py created.",
      "focus": null,
      "eventId": "file:src/research_graph/__init__.py"
    },
    {
      "id": 29,
      "title": "Set the package release",
      "phase": "Package and typed state",
      "path": "src/research_graph/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Set the package release",
      "mentor": [
        "Declare the initial package version matching the project metadata. Importing the package can now identify this release without executing the graph or touching benchmark data."
      ],
      "check": "Does importing the initializer execute nodes?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Create src/research_graph/state.py",
      "phase": "Package and typed state",
      "path": "src/research_graph/state.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/research_graph/state.py",
      "mentor": [
        "Create the shared state module. This lesson extends the earlier typed record work by introducing a LangGraph reducer annotation, not by teaching Python type syntax again."
      ],
      "check": "Why create state.py before editing?",
      "links": [],
      "command": "touch src/research_graph/state.py",
      "output": "Expected: empty src/research_graph/state.py created.",
      "focus": null,
      "eventId": "file:src/research_graph/state.py"
    },
    {
      "id": 31,
      "title": "Import reducer and earlier Finding model",
      "phase": "Package and typed state",
      "path": "src/research_graph/state.py",
      "snapshot": "from operator import add\nfrom typing import Annotated, TypedDict\n\nfrom grounded_claims.extract import Finding\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Import reducer and earlier Finding model",
      "mentor": [
        "Import operator.add and the type annotation tools for the shared state schema. Reuse the actual prior strict Finding model rather than creating a new incompatible research record."
      ],
      "check": "What does operator.add do for two lists?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Define the shared workbook state fields",
      "phase": "Package and typed state",
      "path": "src/research_graph/state.py",
      "snapshot": "from operator import add\nfrom typing import Annotated, TypedDict\n\nfrom grounded_claims.extract import Finding\n\n\nclass ResearchFields(TypedDict):\n    question: str\n    sub_questions: list[str]\n    sources: dict[str, str]\n    round: int\n    report: str\n    verdict: str\n",
      "highlight": [
        [
          7,
          13
        ]
      ],
      "goal": "Define the shared workbook state fields",
      "mentor": [
        "Declare the six scalar or collection fields common to both comparison graphs. These fields represent the question, planned subtasks, sources, current round, report and verdict."
      ],
      "check": "Which shared field holds source URLs and titles?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Attach list concatenation to findings",
      "phase": "Package and typed state",
      "path": "src/research_graph/state.py",
      "snapshot": "from operator import add\nfrom typing import Annotated, TypedDict\n\nfrom grounded_claims.extract import Finding\n\n\nclass ResearchFields(TypedDict):\n    question: str\n    sub_questions: list[str]\n    sources: dict[str, str]\n    round: int\n    report: str\n    verdict: str\n\n\nclass ResearchState(ResearchFields):\n    findings: Annotated[list[Finding], add]\n",
      "highlight": [
        [
          16,
          17
        ]
      ],
      "goal": "Attach list concatenation to findings",
      "mentor": [
        "Define the primary research state by extending the shared fields with a list of prior Finding records. Annotate the channel with operator.add so independent updates can accumulate."
      ],
      "check": "What reducer combines findings updates?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Define the comparison state without reducer",
      "phase": "Package and typed state",
      "path": "src/research_graph/state.py",
      "snapshot": "from operator import add\nfrom typing import Annotated, TypedDict\n\nfrom grounded_claims.extract import Finding\n\n\nclass ResearchFields(TypedDict):\n    question: str\n    sub_questions: list[str]\n    sources: dict[str, str]\n    round: int\n    report: str\n    verdict: str\n\n\nclass ResearchState(ResearchFields):\n    findings: Annotated[list[Finding], add]\n\n\nclass NoReducerState(ResearchFields):\n    findings: list[Finding]\n",
      "highlight": [
        [
          20,
          21
        ]
      ],
      "goal": "Define the comparison state without reducer",
      "mentor": [
        "Introduce a second state schema with the same shared fields but an ordinary findings list. It provides a controlled comparison with default replacement and concurrent write rejection."
      ],
      "check": "What is different in the comparison schema?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Create a fresh initialized research state",
      "phase": "Package and typed state",
      "path": "src/research_graph/state.py",
      "snapshot": "from operator import add\nfrom typing import Annotated, TypedDict\n\nfrom grounded_claims.extract import Finding\n\n\nclass ResearchFields(TypedDict):\n    question: str\n    sub_questions: list[str]\n    sources: dict[str, str]\n    round: int\n    report: str\n    verdict: str\n\n\nclass ResearchState(ResearchFields):\n    findings: Annotated[list[Finding], add]\n\n\nclass NoReducerState(ResearchFields):\n    findings: list[Finding]\n\n\ndef initial_state(question: str) -> ResearchState:\n    if not isinstance(question, str) or not question.strip():\n        raise ValueError(\"invalid_question\")\n    return {\"question\": question, \"sub_questions\": [], \"findings\": [],\n            \"sources\": {}, \"round\": 0, \"report\": \"\", \"verdict\": \"pending\"}\n",
      "highlight": [
        [
          24,
          28
        ]
      ],
      "goal": "Create a fresh initialized research state",
      "mentor": [
        "Validate a nonempty question, then return all seven initialized workbook fields. Empty lists and dictionaries are newly allocated for each invocation so different runs cannot accidentally share state."
      ],
      "check": "What are the initial round and verdict?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 36,
      "title": "Create src/research_graph/graph.py",
      "phase": "Build the actual graph",
      "path": "src/research_graph/graph.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/research_graph/graph.py",
      "mentor": [
        "Create the graph construction and execution module. Its fixture nodes will produce actual typed findings and partial updates, joined by LangGraph before the final summary node."
      ],
      "check": "Why create graph.py before editing?",
      "links": [],
      "command": "touch src/research_graph/graph.py",
      "output": "Expected: empty src/research_graph/graph.py created.",
      "focus": null,
      "eventId": "file:src/research_graph/graph.py"
    },
    {
      "id": 37,
      "title": "Import the actual graph and precedent contracts",
      "phase": "Build the actual graph",
      "path": "src/research_graph/graph.py",
      "snapshot": "from typing import Literal\n\nfrom langgraph.errors import InvalidUpdateError\nfrom langgraph.graph import END, START, StateGraph\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\nfrom source_catalog.records import SourceRecord\n\nfrom .state import NoReducerState, ResearchState, initial_state\n",
      "highlight": [
        [
          1,
          9
        ]
      ],
      "goal": "Import the actual graph and precedent contracts",
      "mentor": [
        "Bring in real LangGraph graph boundaries and error type, the earlier Finding and fixtures, the existing SourceRecord, and both typed state schemas for actual comparisons."
      ],
      "check": "Why import InvalidUpdateError?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Select graph modes and two fixture questions",
      "phase": "Build the actual graph",
      "path": "src/research_graph/graph.py",
      "snapshot": "from typing import Literal\n\nfrom langgraph.errors import InvalidUpdateError\nfrom langgraph.graph import END, START, StateGraph\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\nfrom source_catalog.records import SourceRecord\n\nfrom .state import NoReducerState, ResearchState, initial_state\n\n\nMode = Literal[\"reducer\", \"parallel-plain\", \"serial-plain\"]\nSUB_QUESTIONS = (\"What material does RAG retrieve?\", \"Where do retrieved passages come from?\")\n",
      "highlight": [
        [
          12,
          13
        ]
      ],
      "goal": "Select graph modes and two fixture questions",
      "mentor": [
        "Declare the three supported graph variants and two fixed sub questions for the documented fixture. The later planning lesson will introduce dynamic question generation separately."
      ],
      "check": "Which three graph modes are supported?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Build the deterministic prepare node",
      "phase": "Build the actual graph",
      "path": "src/research_graph/graph.py",
      "snapshot": "from typing import Literal\n\nfrom langgraph.errors import InvalidUpdateError\nfrom langgraph.graph import END, START, StateGraph\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\nfrom source_catalog.records import SourceRecord\n\nfrom .state import NoReducerState, ResearchState, initial_state\n\n\nMode = Literal[\"reducer\", \"parallel-plain\", \"serial-plain\"]\nSUB_QUESTIONS = (\"What material does RAG retrieve?\", \"Where do retrieved passages come from?\")\n\n\ndef prepare(state: ResearchState) -> dict:\n    if state[\"question\"] != QUESTION:\n        raise ValueError(\"unsupported_fixture_question\")\n    return {\"sub_questions\": list(SUB_QUESTIONS)}\n",
      "highlight": [
        [
          16,
          19
        ]
      ],
      "goal": "Build the deterministic prepare node",
      "mentor": [
        "This node accepts only the familiar RAG fixture question. Return a partial update containing the two fixed sub questions without resetting findings, sources or other state fields."
      ],
      "check": "Why return only sub_questions?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Return the first independent Finding list",
      "phase": "Build the actual graph",
      "path": "src/research_graph/graph.py",
      "snapshot": "from typing import Literal\n\nfrom langgraph.errors import InvalidUpdateError\nfrom langgraph.graph import END, START, StateGraph\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\nfrom source_catalog.records import SourceRecord\n\nfrom .state import NoReducerState, ResearchState, initial_state\n\n\nMode = Literal[\"reducer\", \"parallel-plain\", \"serial-plain\"]\nSUB_QUESTIONS = (\"What material does RAG retrieve?\", \"Where do retrieved passages come from?\")\n\n\ndef prepare(state: ResearchState) -> dict:\n    if state[\"question\"] != QUESTION:\n        raise ValueError(\"unsupported_fixture_question\")\n    return {\"sub_questions\": list(SUB_QUESTIONS)}\n\n\ndef research_documents(state: ResearchState) -> dict:\n    hit = HITS[0]\n    return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][0],\n                                 claim=hit.snippet, url=hit.url,\n                                 supporting_snippet=hit.snippet)]}\n",
      "highlight": [
        [
          22,
          26
        ]
      ],
      "goal": "Return the first independent Finding list",
      "mentor": [
        "Define the documents research node using the first actual prior fixture hit. Construct the existing Finding model with its assigned sub question and unchanged supplied snippet and URL."
      ],
      "check": "Why return a list with one Finding?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Return the second independent Finding list",
      "phase": "Build the actual graph",
      "path": "src/research_graph/graph.py",
      "snapshot": "from typing import Literal\n\nfrom langgraph.errors import InvalidUpdateError\nfrom langgraph.graph import END, START, StateGraph\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\nfrom source_catalog.records import SourceRecord\n\nfrom .state import NoReducerState, ResearchState, initial_state\n\n\nMode = Literal[\"reducer\", \"parallel-plain\", \"serial-plain\"]\nSUB_QUESTIONS = (\"What material does RAG retrieve?\", \"Where do retrieved passages come from?\")\n\n\ndef prepare(state: ResearchState) -> dict:\n    if state[\"question\"] != QUESTION:\n        raise ValueError(\"unsupported_fixture_question\")\n    return {\"sub_questions\": list(SUB_QUESTIONS)}\n\n\ndef research_documents(state: ResearchState) -> dict:\n    hit = HITS[0]\n    return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][0],\n                                 claim=hit.snippet, url=hit.url,\n                                 supporting_snippet=hit.snippet)]}\n\n\ndef research_context(state: ResearchState) -> dict:\n    hit = HITS[1]\n    return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][1],\n                                 claim=hit.snippet, url=hit.url,\n                                 supporting_snippet=hit.snippet)]}\n",
      "highlight": [
        [
          29,
          33
        ]
      ],
      "goal": "Return the second independent Finding list",
      "mentor": [
        "Define a second research node reading the other earlier fixture passage. Its partial update writes the same findings channel, demonstrating why independent contributions need a reducer."
      ],
      "check": "Which state channel do both branch nodes write?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Summarize the merged state and sources",
      "phase": "Build the actual graph",
      "path": "src/research_graph/graph.py",
      "snapshot": "from typing import Literal\n\nfrom langgraph.errors import InvalidUpdateError\nfrom langgraph.graph import END, START, StateGraph\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\nfrom source_catalog.records import SourceRecord\n\nfrom .state import NoReducerState, ResearchState, initial_state\n\n\nMode = Literal[\"reducer\", \"parallel-plain\", \"serial-plain\"]\nSUB_QUESTIONS = (\"What material does RAG retrieve?\", \"Where do retrieved passages come from?\")\n\n\ndef prepare(state: ResearchState) -> dict:\n    if state[\"question\"] != QUESTION:\n        raise ValueError(\"unsupported_fixture_question\")\n    return {\"sub_questions\": list(SUB_QUESTIONS)}\n\n\ndef research_documents(state: ResearchState) -> dict:\n    hit = HITS[0]\n    return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][0],\n                                 claim=hit.snippet, url=hit.url,\n                                 supporting_snippet=hit.snippet)]}\n\n\ndef research_context(state: ResearchState) -> dict:\n    hit = HITS[1]\n    return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][1],\n                                 claim=hit.snippet, url=hit.url,\n                                 supporting_snippet=hit.snippet)]}\n\n\ndef summarize(state: ResearchState) -> dict:\n    catalog = {hit.url: SourceRecord(str(i), hit.title, (), hit.url)\n               for i, hit in enumerate(HITS, start=1)}\n    sources = {finding.url: catalog[finding.url].title for finding in state[\"findings\"]}\n    count = len(state[\"findings\"])\n    return {\"sources\": sources, \"round\": 1, \"report\": f\"Fixture retained {count} findings.\",\n            \"verdict\": \"merged\" if count == 2 else \"incomplete\"}\n",
      "highlight": [
        [
          36,
          42
        ]
      ],
      "goal": "Summarize the merged state and sources",
      "mentor": [
        "Use the earlier typed SourceRecord to build a fixture source catalog. Derive source titles from the findings actually retained, then write the report, round and completed verdict."
      ],
      "check": "What verdict indicates that both branches survived?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Compile using the selected state schema",
      "phase": "Build the actual graph",
      "path": "src/research_graph/graph.py",
      "snapshot": "from typing import Literal\n\nfrom langgraph.errors import InvalidUpdateError\nfrom langgraph.graph import END, START, StateGraph\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\nfrom source_catalog.records import SourceRecord\n\nfrom .state import NoReducerState, ResearchState, initial_state\n\n\nMode = Literal[\"reducer\", \"parallel-plain\", \"serial-plain\"]\nSUB_QUESTIONS = (\"What material does RAG retrieve?\", \"Where do retrieved passages come from?\")\n\n\ndef prepare(state: ResearchState) -> dict:\n    if state[\"question\"] != QUESTION:\n        raise ValueError(\"unsupported_fixture_question\")\n    return {\"sub_questions\": list(SUB_QUESTIONS)}\n\n\ndef research_documents(state: ResearchState) -> dict:\n    hit = HITS[0]\n    return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][0],\n                                 claim=hit.snippet, url=hit.url,\n                                 supporting_snippet=hit.snippet)]}\n\n\ndef research_context(state: ResearchState) -> dict:\n    hit = HITS[1]\n    return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][1],\n                                 claim=hit.snippet, url=hit.url,\n                                 supporting_snippet=hit.snippet)]}\n\n\ndef summarize(state: ResearchState) -> dict:\n    catalog = {hit.url: SourceRecord(str(i), hit.title, (), hit.url)\n               for i, hit in enumerate(HITS, start=1)}\n    sources = {finding.url: catalog[finding.url].title for finding in state[\"findings\"]}\n    count = len(state[\"findings\"])\n    return {\"sources\": sources, \"round\": 1, \"report\": f\"Fixture retained {count} findings.\",\n            \"verdict\": \"merged\" if count == 2 else \"incomplete\"}\n\n\ndef build_graph(mode: Mode = \"reducer\"):\n    if mode not in (\"reducer\", \"parallel-plain\", \"serial-plain\"):\n        raise ValueError(\"invalid_graph_mode\")\n    schema = ResearchState if mode == \"reducer\" else NoReducerState\n    builder = StateGraph(schema)\n",
      "highlight": [
        [
          45,
          49
        ]
      ],
      "goal": "Compile using the selected state schema",
      "mentor": [
        "Validate the requested graph mode and select either the annotated reducer state or the ordinary comparison state. Initialize an actual LangGraph StateGraph instance with that schema."
      ],
      "check": "Which schema is used in the two comparison modes?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Register four actual named nodes",
      "phase": "Build the actual graph",
      "path": "src/research_graph/graph.py",
      "snapshot": "from typing import Literal\n\nfrom langgraph.errors import InvalidUpdateError\nfrom langgraph.graph import END, START, StateGraph\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\nfrom source_catalog.records import SourceRecord\n\nfrom .state import NoReducerState, ResearchState, initial_state\n\n\nMode = Literal[\"reducer\", \"parallel-plain\", \"serial-plain\"]\nSUB_QUESTIONS = (\"What material does RAG retrieve?\", \"Where do retrieved passages come from?\")\n\n\ndef prepare(state: ResearchState) -> dict:\n    if state[\"question\"] != QUESTION:\n        raise ValueError(\"unsupported_fixture_question\")\n    return {\"sub_questions\": list(SUB_QUESTIONS)}\n\n\ndef research_documents(state: ResearchState) -> dict:\n    hit = HITS[0]\n    return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][0],\n                                 claim=hit.snippet, url=hit.url,\n                                 supporting_snippet=hit.snippet)]}\n\n\ndef research_context(state: ResearchState) -> dict:\n    hit = HITS[1]\n    return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][1],\n                                 claim=hit.snippet, url=hit.url,\n                                 supporting_snippet=hit.snippet)]}\n\n\ndef summarize(state: ResearchState) -> dict:\n    catalog = {hit.url: SourceRecord(str(i), hit.title, (), hit.url)\n               for i, hit in enumerate(HITS, start=1)}\n    sources = {finding.url: catalog[finding.url].title for finding in state[\"findings\"]}\n    count = len(state[\"findings\"])\n    return {\"sources\": sources, \"round\": 1, \"report\": f\"Fixture retained {count} findings.\",\n            \"verdict\": \"merged\" if count == 2 else \"incomplete\"}\n\n\ndef build_graph(mode: Mode = \"reducer\"):\n    if mode not in (\"reducer\", \"parallel-plain\", \"serial-plain\"):\n        raise ValueError(\"invalid_graph_mode\")\n    schema = ResearchState if mode == \"reducer\" else NoReducerState\n    builder = StateGraph(schema)\n    builder.add_node(\"prepare\", prepare, input_schema=schema)\n    builder.add_node(\"research_documents\", research_documents, input_schema=schema)\n    builder.add_node(\"research_context\", research_context, input_schema=schema)\n    builder.add_node(\"summarize\", summarize, input_schema=schema)\n",
      "highlight": [
        [
          50,
          53
        ]
      ],
      "goal": "Register four actual named nodes",
      "mentor": [
        "Register the prepare, two research and summarize nodes with the selected input schema. Explicit schemas prevent the reducer variant from being inadvertently inferred in the plain comparison graph."
      ],
      "check": "Why explicitly pass input_schema for every node?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Connect START and the serial comparison path",
      "phase": "Build the actual graph",
      "path": "src/research_graph/graph.py",
      "snapshot": "from typing import Literal\n\nfrom langgraph.errors import InvalidUpdateError\nfrom langgraph.graph import END, START, StateGraph\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\nfrom source_catalog.records import SourceRecord\n\nfrom .state import NoReducerState, ResearchState, initial_state\n\n\nMode = Literal[\"reducer\", \"parallel-plain\", \"serial-plain\"]\nSUB_QUESTIONS = (\"What material does RAG retrieve?\", \"Where do retrieved passages come from?\")\n\n\ndef prepare(state: ResearchState) -> dict:\n    if state[\"question\"] != QUESTION:\n        raise ValueError(\"unsupported_fixture_question\")\n    return {\"sub_questions\": list(SUB_QUESTIONS)}\n\n\ndef research_documents(state: ResearchState) -> dict:\n    hit = HITS[0]\n    return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][0],\n                                 claim=hit.snippet, url=hit.url,\n                                 supporting_snippet=hit.snippet)]}\n\n\ndef research_context(state: ResearchState) -> dict:\n    hit = HITS[1]\n    return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][1],\n                                 claim=hit.snippet, url=hit.url,\n                                 supporting_snippet=hit.snippet)]}\n\n\ndef summarize(state: ResearchState) -> dict:\n    catalog = {hit.url: SourceRecord(str(i), hit.title, (), hit.url)\n               for i, hit in enumerate(HITS, start=1)}\n    sources = {finding.url: catalog[finding.url].title for finding in state[\"findings\"]}\n    count = len(state[\"findings\"])\n    return {\"sources\": sources, \"round\": 1, \"report\": f\"Fixture retained {count} findings.\",\n            \"verdict\": \"merged\" if count == 2 else \"incomplete\"}\n\n\ndef build_graph(mode: Mode = \"reducer\"):\n    if mode not in (\"reducer\", \"parallel-plain\", \"serial-plain\"):\n        raise ValueError(\"invalid_graph_mode\")\n    schema = ResearchState if mode == \"reducer\" else NoReducerState\n    builder = StateGraph(schema)\n    builder.add_node(\"prepare\", prepare, input_schema=schema)\n    builder.add_node(\"research_documents\", research_documents, input_schema=schema)\n    builder.add_node(\"research_context\", research_context, input_schema=schema)\n    builder.add_node(\"summarize\", summarize, input_schema=schema)\n    builder.add_edge(START, \"prepare\")\n    builder.add_edge(\"prepare\", \"research_documents\")\n    if mode == \"serial-plain\":\n        builder.add_edge(\"research_documents\", \"research_context\")\n        builder.add_edge(\"research_context\", \"summarize\")\n",
      "highlight": [
        [
          54,
          58
        ]
      ],
      "goal": "Connect START and the serial comparison path",
      "mentor": [
        "Start with prepare and connect the first researcher. In serial comparison mode, run the second researcher after the first and summarize after the second update replaces it."
      ],
      "check": "What happens to the first findings list in the serial plain graph?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 46,
      "title": "Connect parallel branches and a waiting join",
      "phase": "Build the actual graph",
      "path": "src/research_graph/graph.py",
      "snapshot": "from typing import Literal\n\nfrom langgraph.errors import InvalidUpdateError\nfrom langgraph.graph import END, START, StateGraph\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\nfrom source_catalog.records import SourceRecord\n\nfrom .state import NoReducerState, ResearchState, initial_state\n\n\nMode = Literal[\"reducer\", \"parallel-plain\", \"serial-plain\"]\nSUB_QUESTIONS = (\"What material does RAG retrieve?\", \"Where do retrieved passages come from?\")\n\n\ndef prepare(state: ResearchState) -> dict:\n    if state[\"question\"] != QUESTION:\n        raise ValueError(\"unsupported_fixture_question\")\n    return {\"sub_questions\": list(SUB_QUESTIONS)}\n\n\ndef research_documents(state: ResearchState) -> dict:\n    hit = HITS[0]\n    return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][0],\n                                 claim=hit.snippet, url=hit.url,\n                                 supporting_snippet=hit.snippet)]}\n\n\ndef research_context(state: ResearchState) -> dict:\n    hit = HITS[1]\n    return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][1],\n                                 claim=hit.snippet, url=hit.url,\n                                 supporting_snippet=hit.snippet)]}\n\n\ndef summarize(state: ResearchState) -> dict:\n    catalog = {hit.url: SourceRecord(str(i), hit.title, (), hit.url)\n               for i, hit in enumerate(HITS, start=1)}\n    sources = {finding.url: catalog[finding.url].title for finding in state[\"findings\"]}\n    count = len(state[\"findings\"])\n    return {\"sources\": sources, \"round\": 1, \"report\": f\"Fixture retained {count} findings.\",\n            \"verdict\": \"merged\" if count == 2 else \"incomplete\"}\n\n\ndef build_graph(mode: Mode = \"reducer\"):\n    if mode not in (\"reducer\", \"parallel-plain\", \"serial-plain\"):\n        raise ValueError(\"invalid_graph_mode\")\n    schema = ResearchState if mode == \"reducer\" else NoReducerState\n    builder = StateGraph(schema)\n    builder.add_node(\"prepare\", prepare, input_schema=schema)\n    builder.add_node(\"research_documents\", research_documents, input_schema=schema)\n    builder.add_node(\"research_context\", research_context, input_schema=schema)\n    builder.add_node(\"summarize\", summarize, input_schema=schema)\n    builder.add_edge(START, \"prepare\")\n    builder.add_edge(\"prepare\", \"research_documents\")\n    if mode == \"serial-plain\":\n        builder.add_edge(\"research_documents\", \"research_context\")\n        builder.add_edge(\"research_context\", \"summarize\")\n    else:\n        builder.add_edge(\"prepare\", \"research_context\")\n        builder.add_edge([\"research_documents\", \"research_context\"], \"summarize\")\n    builder.add_edge(\"summarize\", END)\n    return builder.compile()\n",
      "highlight": [
        [
          59,
          63
        ]
      ],
      "goal": "Connect parallel branches and a waiting join",
      "mentor": [
        "For the two parallel modes, connect prepare to the other researcher and require both nodes before summarize. Finish with an explicit END edge and compile the graph."
      ],
      "check": "Why use a list of source nodes for the join edge?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Serialize actual state records for display",
      "phase": "Stream the results and CLI",
      "path": "src/research_graph/graph.py",
      "snapshot": "from typing import Literal\n\nfrom langgraph.errors import InvalidUpdateError\nfrom langgraph.graph import END, START, StateGraph\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\nfrom source_catalog.records import SourceRecord\n\nfrom .state import NoReducerState, ResearchState, initial_state\n\n\nMode = Literal[\"reducer\", \"parallel-plain\", \"serial-plain\"]\nSUB_QUESTIONS = (\"What material does RAG retrieve?\", \"Where do retrieved passages come from?\")\n\n\ndef prepare(state: ResearchState) -> dict:\n    if state[\"question\"] != QUESTION:\n        raise ValueError(\"unsupported_fixture_question\")\n    return {\"sub_questions\": list(SUB_QUESTIONS)}\n\n\ndef research_documents(state: ResearchState) -> dict:\n    hit = HITS[0]\n    return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][0],\n                                 claim=hit.snippet, url=hit.url,\n                                 supporting_snippet=hit.snippet)]}\n\n\ndef research_context(state: ResearchState) -> dict:\n    hit = HITS[1]\n    return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][1],\n                                 claim=hit.snippet, url=hit.url,\n                                 supporting_snippet=hit.snippet)]}\n\n\ndef summarize(state: ResearchState) -> dict:\n    catalog = {hit.url: SourceRecord(str(i), hit.title, (), hit.url)\n               for i, hit in enumerate(HITS, start=1)}\n    sources = {finding.url: catalog[finding.url].title for finding in state[\"findings\"]}\n    count = len(state[\"findings\"])\n    return {\"sources\": sources, \"round\": 1, \"report\": f\"Fixture retained {count} findings.\",\n            \"verdict\": \"merged\" if count == 2 else \"incomplete\"}\n\n\ndef build_graph(mode: Mode = \"reducer\"):\n    if mode not in (\"reducer\", \"parallel-plain\", \"serial-plain\"):\n        raise ValueError(\"invalid_graph_mode\")\n    schema = ResearchState if mode == \"reducer\" else NoReducerState\n    builder = StateGraph(schema)\n    builder.add_node(\"prepare\", prepare, input_schema=schema)\n    builder.add_node(\"research_documents\", research_documents, input_schema=schema)\n    builder.add_node(\"research_context\", research_context, input_schema=schema)\n    builder.add_node(\"summarize\", summarize, input_schema=schema)\n    builder.add_edge(START, \"prepare\")\n    builder.add_edge(\"prepare\", \"research_documents\")\n    if mode == \"serial-plain\":\n        builder.add_edge(\"research_documents\", \"research_context\")\n        builder.add_edge(\"research_context\", \"summarize\")\n    else:\n        builder.add_edge(\"prepare\", \"research_context\")\n        builder.add_edge([\"research_documents\", \"research_context\"], \"summarize\")\n    builder.add_edge(\"summarize\", END)\n    return builder.compile()\n\n\ndef json_ready(value):\n    if isinstance(value, Finding):\n        return value.model_dump()\n    if isinstance(value, list):\n        return [json_ready(item) for item in value]\n    if isinstance(value, dict):\n        return {key: json_ready(item) for key, item in value.items()}\n    return value\n",
      "highlight": [
        [
          66,
          73
        ]
      ],
      "goal": "Serialize actual state records for display",
      "mentor": [
        "Define a recursive conversion for Pydantic Finding values, lists and dictionaries. This preserves the actual streamed state contents while making the captured results suitable for JSON output."
      ],
      "check": "Why call model_dump on an actual Finding?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Execute the real graph with a finite stream",
      "phase": "Stream the results and CLI",
      "path": "src/research_graph/graph.py",
      "snapshot": "from typing import Literal\n\nfrom langgraph.errors import InvalidUpdateError\nfrom langgraph.graph import END, START, StateGraph\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\nfrom source_catalog.records import SourceRecord\n\nfrom .state import NoReducerState, ResearchState, initial_state\n\n\nMode = Literal[\"reducer\", \"parallel-plain\", \"serial-plain\"]\nSUB_QUESTIONS = (\"What material does RAG retrieve?\", \"Where do retrieved passages come from?\")\n\n\ndef prepare(state: ResearchState) -> dict:\n    if state[\"question\"] != QUESTION:\n        raise ValueError(\"unsupported_fixture_question\")\n    return {\"sub_questions\": list(SUB_QUESTIONS)}\n\n\ndef research_documents(state: ResearchState) -> dict:\n    hit = HITS[0]\n    return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][0],\n                                 claim=hit.snippet, url=hit.url,\n                                 supporting_snippet=hit.snippet)]}\n\n\ndef research_context(state: ResearchState) -> dict:\n    hit = HITS[1]\n    return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][1],\n                                 claim=hit.snippet, url=hit.url,\n                                 supporting_snippet=hit.snippet)]}\n\n\ndef summarize(state: ResearchState) -> dict:\n    catalog = {hit.url: SourceRecord(str(i), hit.title, (), hit.url)\n               for i, hit in enumerate(HITS, start=1)}\n    sources = {finding.url: catalog[finding.url].title for finding in state[\"findings\"]}\n    count = len(state[\"findings\"])\n    return {\"sources\": sources, \"round\": 1, \"report\": f\"Fixture retained {count} findings.\",\n            \"verdict\": \"merged\" if count == 2 else \"incomplete\"}\n\n\ndef build_graph(mode: Mode = \"reducer\"):\n    if mode not in (\"reducer\", \"parallel-plain\", \"serial-plain\"):\n        raise ValueError(\"invalid_graph_mode\")\n    schema = ResearchState if mode == \"reducer\" else NoReducerState\n    builder = StateGraph(schema)\n    builder.add_node(\"prepare\", prepare, input_schema=schema)\n    builder.add_node(\"research_documents\", research_documents, input_schema=schema)\n    builder.add_node(\"research_context\", research_context, input_schema=schema)\n    builder.add_node(\"summarize\", summarize, input_schema=schema)\n    builder.add_edge(START, \"prepare\")\n    builder.add_edge(\"prepare\", \"research_documents\")\n    if mode == \"serial-plain\":\n        builder.add_edge(\"research_documents\", \"research_context\")\n        builder.add_edge(\"research_context\", \"summarize\")\n    else:\n        builder.add_edge(\"prepare\", \"research_context\")\n        builder.add_edge([\"research_documents\", \"research_context\"], \"summarize\")\n    builder.add_edge(\"summarize\", END)\n    return builder.compile()\n\n\ndef json_ready(value):\n    if isinstance(value, Finding):\n        return value.model_dump()\n    if isinstance(value, list):\n        return [json_ready(item) for item in value]\n    if isinstance(value, dict):\n        return {key: json_ready(item) for key, item in value.items()}\n    return value\n\n\ndef run_graph(mode: Mode = \"reducer\", question: str = QUESTION) -> dict:\n    graph = build_graph(mode)\n    events = []\n    final_state = None\n    try:\n        for kind, payload in graph.stream(initial_state(question),\n                                          config={\"recursion_limit\": 8},\n                                          stream_mode=[\"updates\", \"values\"]):\n",
      "highlight": [
        [
          76,
          83
        ]
      ],
      "goal": "Execute the real graph with a finite stream",
      "mentor": [
        "Build the selected graph, prepare an event list, and begin streaming both node updates and complete values. Use a recursion limit of eight as a safety boundary."
      ],
      "check": "Which two stream modes does this demonstration use?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 49,
      "title": "Capture named node updates and state values",
      "phase": "Stream the results and CLI",
      "path": "src/research_graph/graph.py",
      "snapshot": "from typing import Literal\n\nfrom langgraph.errors import InvalidUpdateError\nfrom langgraph.graph import END, START, StateGraph\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\nfrom source_catalog.records import SourceRecord\n\nfrom .state import NoReducerState, ResearchState, initial_state\n\n\nMode = Literal[\"reducer\", \"parallel-plain\", \"serial-plain\"]\nSUB_QUESTIONS = (\"What material does RAG retrieve?\", \"Where do retrieved passages come from?\")\n\n\ndef prepare(state: ResearchState) -> dict:\n    if state[\"question\"] != QUESTION:\n        raise ValueError(\"unsupported_fixture_question\")\n    return {\"sub_questions\": list(SUB_QUESTIONS)}\n\n\ndef research_documents(state: ResearchState) -> dict:\n    hit = HITS[0]\n    return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][0],\n                                 claim=hit.snippet, url=hit.url,\n                                 supporting_snippet=hit.snippet)]}\n\n\ndef research_context(state: ResearchState) -> dict:\n    hit = HITS[1]\n    return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][1],\n                                 claim=hit.snippet, url=hit.url,\n                                 supporting_snippet=hit.snippet)]}\n\n\ndef summarize(state: ResearchState) -> dict:\n    catalog = {hit.url: SourceRecord(str(i), hit.title, (), hit.url)\n               for i, hit in enumerate(HITS, start=1)}\n    sources = {finding.url: catalog[finding.url].title for finding in state[\"findings\"]}\n    count = len(state[\"findings\"])\n    return {\"sources\": sources, \"round\": 1, \"report\": f\"Fixture retained {count} findings.\",\n            \"verdict\": \"merged\" if count == 2 else \"incomplete\"}\n\n\ndef build_graph(mode: Mode = \"reducer\"):\n    if mode not in (\"reducer\", \"parallel-plain\", \"serial-plain\"):\n        raise ValueError(\"invalid_graph_mode\")\n    schema = ResearchState if mode == \"reducer\" else NoReducerState\n    builder = StateGraph(schema)\n    builder.add_node(\"prepare\", prepare, input_schema=schema)\n    builder.add_node(\"research_documents\", research_documents, input_schema=schema)\n    builder.add_node(\"research_context\", research_context, input_schema=schema)\n    builder.add_node(\"summarize\", summarize, input_schema=schema)\n    builder.add_edge(START, \"prepare\")\n    builder.add_edge(\"prepare\", \"research_documents\")\n    if mode == \"serial-plain\":\n        builder.add_edge(\"research_documents\", \"research_context\")\n        builder.add_edge(\"research_context\", \"summarize\")\n    else:\n        builder.add_edge(\"prepare\", \"research_context\")\n        builder.add_edge([\"research_documents\", \"research_context\"], \"summarize\")\n    builder.add_edge(\"summarize\", END)\n    return builder.compile()\n\n\ndef json_ready(value):\n    if isinstance(value, Finding):\n        return value.model_dump()\n    if isinstance(value, list):\n        return [json_ready(item) for item in value]\n    if isinstance(value, dict):\n        return {key: json_ready(item) for key, item in value.items()}\n    return value\n\n\ndef run_graph(mode: Mode = \"reducer\", question: str = QUESTION) -> dict:\n    graph = build_graph(mode)\n    events = []\n    final_state = None\n    try:\n        for kind, payload in graph.stream(initial_state(question),\n                                          config={\"recursion_limit\": 8},\n                                          stream_mode=[\"updates\", \"values\"]):\n            if kind == \"updates\":\n                for node, update in payload.items():\n                    events.append({\"node\": node, \"update\": json_ready(update)})\n            else:\n                final_state = json_ready(payload)\n",
      "highlight": [
        [
          84,
          88
        ]
      ],
      "goal": "Capture named node updates and state values",
      "mentor": [
        "For each streamed update, retain its actual node identity and partial state write. For values events, replace the final snapshot with the most recent complete graph state."
      ],
      "check": "Does the update stream itself prove a value was committed?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 50,
      "title": "Report actual concurrent failure or completed state",
      "phase": "Stream the results and CLI",
      "path": "src/research_graph/graph.py",
      "snapshot": "from typing import Literal\n\nfrom langgraph.errors import InvalidUpdateError\nfrom langgraph.graph import END, START, StateGraph\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\nfrom source_catalog.records import SourceRecord\n\nfrom .state import NoReducerState, ResearchState, initial_state\n\n\nMode = Literal[\"reducer\", \"parallel-plain\", \"serial-plain\"]\nSUB_QUESTIONS = (\"What material does RAG retrieve?\", \"Where do retrieved passages come from?\")\n\n\ndef prepare(state: ResearchState) -> dict:\n    if state[\"question\"] != QUESTION:\n        raise ValueError(\"unsupported_fixture_question\")\n    return {\"sub_questions\": list(SUB_QUESTIONS)}\n\n\ndef research_documents(state: ResearchState) -> dict:\n    hit = HITS[0]\n    return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][0],\n                                 claim=hit.snippet, url=hit.url,\n                                 supporting_snippet=hit.snippet)]}\n\n\ndef research_context(state: ResearchState) -> dict:\n    hit = HITS[1]\n    return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][1],\n                                 claim=hit.snippet, url=hit.url,\n                                 supporting_snippet=hit.snippet)]}\n\n\ndef summarize(state: ResearchState) -> dict:\n    catalog = {hit.url: SourceRecord(str(i), hit.title, (), hit.url)\n               for i, hit in enumerate(HITS, start=1)}\n    sources = {finding.url: catalog[finding.url].title for finding in state[\"findings\"]}\n    count = len(state[\"findings\"])\n    return {\"sources\": sources, \"round\": 1, \"report\": f\"Fixture retained {count} findings.\",\n            \"verdict\": \"merged\" if count == 2 else \"incomplete\"}\n\n\ndef build_graph(mode: Mode = \"reducer\"):\n    if mode not in (\"reducer\", \"parallel-plain\", \"serial-plain\"):\n        raise ValueError(\"invalid_graph_mode\")\n    schema = ResearchState if mode == \"reducer\" else NoReducerState\n    builder = StateGraph(schema)\n    builder.add_node(\"prepare\", prepare, input_schema=schema)\n    builder.add_node(\"research_documents\", research_documents, input_schema=schema)\n    builder.add_node(\"research_context\", research_context, input_schema=schema)\n    builder.add_node(\"summarize\", summarize, input_schema=schema)\n    builder.add_edge(START, \"prepare\")\n    builder.add_edge(\"prepare\", \"research_documents\")\n    if mode == \"serial-plain\":\n        builder.add_edge(\"research_documents\", \"research_context\")\n        builder.add_edge(\"research_context\", \"summarize\")\n    else:\n        builder.add_edge(\"prepare\", \"research_context\")\n        builder.add_edge([\"research_documents\", \"research_context\"], \"summarize\")\n    builder.add_edge(\"summarize\", END)\n    return builder.compile()\n\n\ndef json_ready(value):\n    if isinstance(value, Finding):\n        return value.model_dump()\n    if isinstance(value, list):\n        return [json_ready(item) for item in value]\n    if isinstance(value, dict):\n        return {key: json_ready(item) for key, item in value.items()}\n    return value\n\n\ndef run_graph(mode: Mode = \"reducer\", question: str = QUESTION) -> dict:\n    graph = build_graph(mode)\n    events = []\n    final_state = None\n    try:\n        for kind, payload in graph.stream(initial_state(question),\n                                          config={\"recursion_limit\": 8},\n                                          stream_mode=[\"updates\", \"values\"]):\n            if kind == \"updates\":\n                for node, update in payload.items():\n                    events.append({\"node\": node, \"update\": json_ready(update)})\n            else:\n                final_state = json_ready(payload)\n    except InvalidUpdateError:\n        if mode != \"parallel-plain\":\n            raise\n        return {\"status\": \"concurrent_update_rejected\", \"events\": events}\n    if final_state is None or final_state[\"verdict\"] == \"pending\":\n        raise RuntimeError(\"graph_did_not_finish\")\n    return {\"status\": \"completed\", \"events\": events, \"state\": final_state}\n",
      "highlight": [
        [
          89,
          95
        ]
      ],
      "goal": "Report actual concurrent failure or completed state",
      "mentor": [
        "Catch only the expected actual concurrent update error for the no reducer parallel comparison. Require a nonpending final state before returning completed execution with the observed events."
      ],
      "check": "What is returned for the parallel graph without a reducer?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 51,
      "title": "Create src/research_graph/cli.py",
      "phase": "Stream the results and CLI",
      "path": "src/research_graph/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/research_graph/cli.py",
      "mentor": [
        "Create the shell interface for three actual graph modes. The command will display named event updates, final state when available and the controlled parallel comparison failure."
      ],
      "check": "Why create cli.py before editing?",
      "links": [],
      "command": "touch src/research_graph/cli.py",
      "output": "Expected: empty src/research_graph/cli.py created.",
      "focus": null,
      "eventId": "file:src/research_graph/cli.py"
    },
    {
      "id": 52,
      "title": "Import shell and graph interfaces",
      "phase": "Stream the results and CLI",
      "path": "src/research_graph/cli.py",
      "snapshot": "import argparse\nimport json\n\nfrom .graph import run_graph\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Import shell and graph interfaces",
      "mentor": [
        "Use the standard argument parser and JSON tools alongside the actual graph runner. The command should select a comparison mode without replacing implementation with a canned report."
      ],
      "check": "Which function supplies the command results?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "Select and execute a graph mode",
      "phase": "Stream the results and CLI",
      "path": "src/research_graph/cli.py",
      "snapshot": "import argparse\nimport json\n\nfrom .graph import run_graph\n\n\ndef main(argv: list[str] | None = None) -> int:\n    parser = argparse.ArgumentParser(description=\"Offline LangGraph reducer demonstration\")\n    parser.add_argument(\"--mode\", choices=(\"reducer\", \"parallel-plain\", \"serial-plain\"),\n                        default=\"reducer\")\n    args = parser.parse_args(argv)\n    report = run_graph(args.mode)\n",
      "highlight": [
        [
          7,
          12
        ]
      ],
      "goal": "Select and execute a graph mode",
      "mentor": [
        "Define the command entry point with the three supported comparison arguments and default reducer mode. Parse the selection and invoke the real compiled graph runner once."
      ],
      "check": "Which mode is selected by default?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 54,
      "title": "Print the observed result and correct exit status",
      "phase": "Stream the results and CLI",
      "path": "src/research_graph/cli.py",
      "snapshot": "import argparse\nimport json\n\nfrom .graph import run_graph\n\n\ndef main(argv: list[str] | None = None) -> int:\n    parser = argparse.ArgumentParser(description=\"Offline LangGraph reducer demonstration\")\n    parser.add_argument(\"--mode\", choices=(\"reducer\", \"parallel-plain\", \"serial-plain\"),\n                        default=\"reducer\")\n    args = parser.parse_args(argv)\n    report = run_graph(args.mode)\n    print(json.dumps({\"mode\": args.mode, \"data\": \"OFFLINE FIXTURE\", **report},\n                     ensure_ascii=False, indent=2))\n    return 0 if report[\"status\"] == \"completed\" else 1\n",
      "highlight": [
        [
          13,
          15
        ]
      ],
      "goal": "Print the observed result and correct exit status",
      "mentor": [
        "Serialize the actual graph report to JSON with an explicit offline fixture label. Return zero for a completed graph or one for the actual concurrent write rejection."
      ],
      "check": "Why does parallel-plain return exit one?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:54"
    },
    {
      "id": 55,
      "title": "Create tests/test_graph.py",
      "phase": "Test and verify",
      "path": "tests/test_graph.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create tests/test_graph.py",
      "mentor": [
        "Create the automated verification suite for the actual LangGraph runtime, typed state contract, observed execution, reducer behavior, exact earlier Finding model and frozen benchmark integrity."
      ],
      "check": "Why create test_graph.py before editing?",
      "links": [],
      "command": "touch tests/test_graph.py",
      "output": "Expected: empty tests/test_graph.py created.",
      "focus": null,
      "eventId": "file:tests/test_graph.py"
    },
    {
      "id": 56,
      "title": "Import real test and benchmark utilities",
      "phase": "Test and verify",
      "path": "tests/test_graph.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\nfrom typing import get_type_hints\n\nimport pytest\nfrom langgraph.errors import InvalidUpdateError\n",
      "highlight": [
        [
          1,
          8
        ]
      ],
      "goal": "Import real test and benchmark utilities",
      "mentor": [
        "Bring in hashing, JSON, path and type inspection tools for the frozen dataset and state contract. Import pytest, the actual LangGraph exception and earlier fixture records."
      ],
      "check": "Why import the actual InvalidUpdateError?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Import the actual application test targets",
      "phase": "Test and verify",
      "path": "tests/test_graph.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\nfrom typing import get_type_hints\n\nimport pytest\nfrom langgraph.errors import InvalidUpdateError\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\n\nfrom research_graph.graph import build_graph, run_graph, SUB_QUESTIONS\nfrom research_graph.state import ResearchState, initial_state\n",
      "highlight": [
        [
          9,
          13
        ]
      ],
      "goal": "Import the actual application test targets",
      "mentor": [
        "Bring in the previous Finding and examples along with actual graph builders and state schema. Tests will directly compare returned typed records, source values and streamed events."
      ],
      "check": "Which graph functions are imported for testing?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 58,
      "title": "Verify the seven workbook state fields",
      "phase": "Test and verify",
      "path": "tests/test_graph.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\nfrom typing import get_type_hints\n\nimport pytest\nfrom langgraph.errors import InvalidUpdateError\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\n\nfrom research_graph.graph import build_graph, run_graph, SUB_QUESTIONS\nfrom research_graph.state import ResearchState, initial_state\n\n\ndef test_initial_state_contract():\n    state = initial_state(QUESTION)\n    assert set(state) == {\"question\", \"sub_questions\", \"findings\", \"sources\",\n                          \"round\", \"report\", \"verdict\"}\n    assert state[\"findings\"] == [] and state[\"round\"] == 0\n    assert state[\"verdict\"] == \"pending\"\n    assert \"Annotated\" in str(get_type_hints(ResearchState, include_extras=True)[\"findings\"])\n",
      "highlight": [
        [
          16,
          22
        ]
      ],
      "goal": "Verify the seven workbook state fields",
      "mentor": [
        "Initialize a new research state from the fixture question. Check all seven required fields, empty findings, initial round, pending verdict and presence of the reducer annotation."
      ],
      "check": "Why inspect the typed annotation with extras?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Execute the actual reducer graph",
      "phase": "Test and verify",
      "path": "tests/test_graph.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\nfrom typing import get_type_hints\n\nimport pytest\nfrom langgraph.errors import InvalidUpdateError\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\n\nfrom research_graph.graph import build_graph, run_graph, SUB_QUESTIONS\nfrom research_graph.state import ResearchState, initial_state\n\n\ndef test_initial_state_contract():\n    state = initial_state(QUESTION)\n    assert set(state) == {\"question\", \"sub_questions\", \"findings\", \"sources\",\n                          \"round\", \"report\", \"verdict\"}\n    assert state[\"findings\"] == [] and state[\"round\"] == 0\n    assert state[\"verdict\"] == \"pending\"\n    assert \"Annotated\" in str(get_type_hints(ResearchState, include_extras=True)[\"findings\"])\n\n\ndef test_actual_langgraph_reducer():\n    result = build_graph().invoke(initial_state(QUESTION), config={\"recursion_limit\": 8})\n    assert len(result[\"findings\"]) == 2\n    assert all(isinstance(item, Finding) for item in result[\"findings\"])\n    assert {item.url for item in result[\"findings\"]} == {hit.url for hit in HITS}\n    assert result[\"verdict\"] == \"merged\" and result[\"round\"] == 1\n    assert result[\"sources\"] == {hit.url: hit.title for hit in HITS}\n",
      "highlight": [
        [
          25,
          31
        ]
      ],
      "goal": "Execute the actual reducer graph",
      "mentor": [
        "Build and invoke the actual reducer graph with the fixture question and recursion cap. Assert both retained findings are instances of the earlier Finding model with source URLs intact."
      ],
      "check": "How many actual Finding instances must the reducer retain?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:59"
    },
    {
      "id": 60,
      "title": "Verify the actual concurrent write error",
      "phase": "Test and verify",
      "path": "tests/test_graph.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\nfrom typing import get_type_hints\n\nimport pytest\nfrom langgraph.errors import InvalidUpdateError\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\n\nfrom research_graph.graph import build_graph, run_graph, SUB_QUESTIONS\nfrom research_graph.state import ResearchState, initial_state\n\n\ndef test_initial_state_contract():\n    state = initial_state(QUESTION)\n    assert set(state) == {\"question\", \"sub_questions\", \"findings\", \"sources\",\n                          \"round\", \"report\", \"verdict\"}\n    assert state[\"findings\"] == [] and state[\"round\"] == 0\n    assert state[\"verdict\"] == \"pending\"\n    assert \"Annotated\" in str(get_type_hints(ResearchState, include_extras=True)[\"findings\"])\n\n\ndef test_actual_langgraph_reducer():\n    result = build_graph().invoke(initial_state(QUESTION), config={\"recursion_limit\": 8})\n    assert len(result[\"findings\"]) == 2\n    assert all(isinstance(item, Finding) for item in result[\"findings\"])\n    assert {item.url for item in result[\"findings\"]} == {hit.url for hit in HITS}\n    assert result[\"verdict\"] == \"merged\" and result[\"round\"] == 1\n    assert result[\"sources\"] == {hit.url: hit.title for hit in HITS}\n\n\ndef test_actual_parallel_no_reducer_is_rejected():\n    with pytest.raises(InvalidUpdateError):\n        build_graph(\"parallel-plain\").invoke(initial_state(QUESTION))\n    assert run_graph(\"parallel-plain\")[\"status\"] == \"concurrent_update_rejected\"\n",
      "highlight": [
        [
          34,
          37
        ]
      ],
      "goal": "Verify the actual concurrent write error",
      "mentor": [
        "Run the no reducer parallel graph directly and expect the real LangGraph InvalidUpdateError. Also exercise the public runner to confirm its classified error status."
      ],
      "check": "What actually happens for simultaneous ordinary list updates?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Demonstrate sequential replacement without a reducer",
      "phase": "Test and verify",
      "path": "tests/test_graph.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\nfrom typing import get_type_hints\n\nimport pytest\nfrom langgraph.errors import InvalidUpdateError\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\n\nfrom research_graph.graph import build_graph, run_graph, SUB_QUESTIONS\nfrom research_graph.state import ResearchState, initial_state\n\n\ndef test_initial_state_contract():\n    state = initial_state(QUESTION)\n    assert set(state) == {\"question\", \"sub_questions\", \"findings\", \"sources\",\n                          \"round\", \"report\", \"verdict\"}\n    assert state[\"findings\"] == [] and state[\"round\"] == 0\n    assert state[\"verdict\"] == \"pending\"\n    assert \"Annotated\" in str(get_type_hints(ResearchState, include_extras=True)[\"findings\"])\n\n\ndef test_actual_langgraph_reducer():\n    result = build_graph().invoke(initial_state(QUESTION), config={\"recursion_limit\": 8})\n    assert len(result[\"findings\"]) == 2\n    assert all(isinstance(item, Finding) for item in result[\"findings\"])\n    assert {item.url for item in result[\"findings\"]} == {hit.url for hit in HITS}\n    assert result[\"verdict\"] == \"merged\" and result[\"round\"] == 1\n    assert result[\"sources\"] == {hit.url: hit.title for hit in HITS}\n\n\ndef test_actual_parallel_no_reducer_is_rejected():\n    with pytest.raises(InvalidUpdateError):\n        build_graph(\"parallel-plain\").invoke(initial_state(QUESTION))\n    assert run_graph(\"parallel-plain\")[\"status\"] == \"concurrent_update_rejected\"\n\n\ndef test_serial_no_reducer_overwrites():\n    result = run_graph(\"serial-plain\")\n    assert result[\"status\"] == \"completed\"\n    assert [event[\"node\"] for event in result[\"events\"]] == [\n        \"prepare\", \"research_documents\", \"research_context\", \"summarize\"]\n    assert len(result[\"state\"][\"findings\"]) == 1\n    assert result[\"state\"][\"findings\"][0][\"url\"] == HITS[1].url\n    assert result[\"state\"][\"verdict\"] == \"incomplete\"\n",
      "highlight": [
        [
          40,
          47
        ]
      ],
      "goal": "Demonstrate sequential replacement without a reducer",
      "mentor": [
        "Run the serial comparison through the production runner. Check node order, final findings count, second branch source and incomplete verdict to prove the first update was replaced."
      ],
      "check": "How many findings survive serial writes without a reducer?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Check actual branch event membership and join",
      "phase": "Test and verify",
      "path": "tests/test_graph.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\nfrom typing import get_type_hints\n\nimport pytest\nfrom langgraph.errors import InvalidUpdateError\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\n\nfrom research_graph.graph import build_graph, run_graph, SUB_QUESTIONS\nfrom research_graph.state import ResearchState, initial_state\n\n\ndef test_initial_state_contract():\n    state = initial_state(QUESTION)\n    assert set(state) == {\"question\", \"sub_questions\", \"findings\", \"sources\",\n                          \"round\", \"report\", \"verdict\"}\n    assert state[\"findings\"] == [] and state[\"round\"] == 0\n    assert state[\"verdict\"] == \"pending\"\n    assert \"Annotated\" in str(get_type_hints(ResearchState, include_extras=True)[\"findings\"])\n\n\ndef test_actual_langgraph_reducer():\n    result = build_graph().invoke(initial_state(QUESTION), config={\"recursion_limit\": 8})\n    assert len(result[\"findings\"]) == 2\n    assert all(isinstance(item, Finding) for item in result[\"findings\"])\n    assert {item.url for item in result[\"findings\"]} == {hit.url for hit in HITS}\n    assert result[\"verdict\"] == \"merged\" and result[\"round\"] == 1\n    assert result[\"sources\"] == {hit.url: hit.title for hit in HITS}\n\n\ndef test_actual_parallel_no_reducer_is_rejected():\n    with pytest.raises(InvalidUpdateError):\n        build_graph(\"parallel-plain\").invoke(initial_state(QUESTION))\n    assert run_graph(\"parallel-plain\")[\"status\"] == \"concurrent_update_rejected\"\n\n\ndef test_serial_no_reducer_overwrites():\n    result = run_graph(\"serial-plain\")\n    assert result[\"status\"] == \"completed\"\n    assert [event[\"node\"] for event in result[\"events\"]] == [\n        \"prepare\", \"research_documents\", \"research_context\", \"summarize\"]\n    assert len(result[\"state\"][\"findings\"]) == 1\n    assert result[\"state\"][\"findings\"][0][\"url\"] == HITS[1].url\n    assert result[\"state\"][\"verdict\"] == \"incomplete\"\n\n\ndef test_actual_stream_and_join():\n    result = run_graph()\n    nodes = [event[\"node\"] for event in result[\"events\"]]\n    assert nodes[0] == \"prepare\" and nodes[-1] == \"summarize\"\n    assert set(nodes[1:3]) == {\"research_documents\", \"research_context\"}\n    assert len(nodes) == 4\n    assert all(len(event[\"update\"][\"findings\"]) == 1 for event in result[\"events\"][1:3])\n    assert len(result[\"state\"][\"findings\"]) == 2\n",
      "highlight": [
        [
          50,
          57
        ]
      ],
      "goal": "Check actual branch event membership and join",
      "mentor": [
        "Inspect events emitted by the real stream. Verify prepare first, summarize last and both researchers between, irrespective of parallel delivery order, with one finding in each update."
      ],
      "check": "Why compare the middle events as a set?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Verify final planned questions and report",
      "phase": "Test and verify",
      "path": "tests/test_graph.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\nfrom typing import get_type_hints\n\nimport pytest\nfrom langgraph.errors import InvalidUpdateError\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\n\nfrom research_graph.graph import build_graph, run_graph, SUB_QUESTIONS\nfrom research_graph.state import ResearchState, initial_state\n\n\ndef test_initial_state_contract():\n    state = initial_state(QUESTION)\n    assert set(state) == {\"question\", \"sub_questions\", \"findings\", \"sources\",\n                          \"round\", \"report\", \"verdict\"}\n    assert state[\"findings\"] == [] and state[\"round\"] == 0\n    assert state[\"verdict\"] == \"pending\"\n    assert \"Annotated\" in str(get_type_hints(ResearchState, include_extras=True)[\"findings\"])\n\n\ndef test_actual_langgraph_reducer():\n    result = build_graph().invoke(initial_state(QUESTION), config={\"recursion_limit\": 8})\n    assert len(result[\"findings\"]) == 2\n    assert all(isinstance(item, Finding) for item in result[\"findings\"])\n    assert {item.url for item in result[\"findings\"]} == {hit.url for hit in HITS}\n    assert result[\"verdict\"] == \"merged\" and result[\"round\"] == 1\n    assert result[\"sources\"] == {hit.url: hit.title for hit in HITS}\n\n\ndef test_actual_parallel_no_reducer_is_rejected():\n    with pytest.raises(InvalidUpdateError):\n        build_graph(\"parallel-plain\").invoke(initial_state(QUESTION))\n    assert run_graph(\"parallel-plain\")[\"status\"] == \"concurrent_update_rejected\"\n\n\ndef test_serial_no_reducer_overwrites():\n    result = run_graph(\"serial-plain\")\n    assert result[\"status\"] == \"completed\"\n    assert [event[\"node\"] for event in result[\"events\"]] == [\n        \"prepare\", \"research_documents\", \"research_context\", \"summarize\"]\n    assert len(result[\"state\"][\"findings\"]) == 1\n    assert result[\"state\"][\"findings\"][0][\"url\"] == HITS[1].url\n    assert result[\"state\"][\"verdict\"] == \"incomplete\"\n\n\ndef test_actual_stream_and_join():\n    result = run_graph()\n    nodes = [event[\"node\"] for event in result[\"events\"]]\n    assert nodes[0] == \"prepare\" and nodes[-1] == \"summarize\"\n    assert set(nodes[1:3]) == {\"research_documents\", \"research_context\"}\n    assert len(nodes) == 4\n    assert all(len(event[\"update\"][\"findings\"]) == 1 for event in result[\"events\"][1:3])\n    assert len(result[\"state\"][\"findings\"]) == 2\n    assert result[\"state\"][\"sub_questions\"] == list(SUB_QUESTIONS)\n    assert result[\"state\"][\"report\"] == \"Fixture retained 2 findings.\"\n",
      "highlight": [
        [
          58,
          59
        ]
      ],
      "goal": "Verify final planned questions and report",
      "mentor": [
        "After checking observed branch updates and the merged list, inspect the final state values. Confirm the prepared sub questions and summary text survive the complete graph traversal."
      ],
      "check": "What does the report record?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Verify exact prior Pydantic finding and snippet fields",
      "phase": "Test and verify",
      "path": "tests/test_graph.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\nfrom typing import get_type_hints\n\nimport pytest\nfrom langgraph.errors import InvalidUpdateError\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\n\nfrom research_graph.graph import build_graph, run_graph, SUB_QUESTIONS\nfrom research_graph.state import ResearchState, initial_state\n\n\ndef test_initial_state_contract():\n    state = initial_state(QUESTION)\n    assert set(state) == {\"question\", \"sub_questions\", \"findings\", \"sources\",\n                          \"round\", \"report\", \"verdict\"}\n    assert state[\"findings\"] == [] and state[\"round\"] == 0\n    assert state[\"verdict\"] == \"pending\"\n    assert \"Annotated\" in str(get_type_hints(ResearchState, include_extras=True)[\"findings\"])\n\n\ndef test_actual_langgraph_reducer():\n    result = build_graph().invoke(initial_state(QUESTION), config={\"recursion_limit\": 8})\n    assert len(result[\"findings\"]) == 2\n    assert all(isinstance(item, Finding) for item in result[\"findings\"])\n    assert {item.url for item in result[\"findings\"]} == {hit.url for hit in HITS}\n    assert result[\"verdict\"] == \"merged\" and result[\"round\"] == 1\n    assert result[\"sources\"] == {hit.url: hit.title for hit in HITS}\n\n\ndef test_actual_parallel_no_reducer_is_rejected():\n    with pytest.raises(InvalidUpdateError):\n        build_graph(\"parallel-plain\").invoke(initial_state(QUESTION))\n    assert run_graph(\"parallel-plain\")[\"status\"] == \"concurrent_update_rejected\"\n\n\ndef test_serial_no_reducer_overwrites():\n    result = run_graph(\"serial-plain\")\n    assert result[\"status\"] == \"completed\"\n    assert [event[\"node\"] for event in result[\"events\"]] == [\n        \"prepare\", \"research_documents\", \"research_context\", \"summarize\"]\n    assert len(result[\"state\"][\"findings\"]) == 1\n    assert result[\"state\"][\"findings\"][0][\"url\"] == HITS[1].url\n    assert result[\"state\"][\"verdict\"] == \"incomplete\"\n\n\ndef test_actual_stream_and_join():\n    result = run_graph()\n    nodes = [event[\"node\"] for event in result[\"events\"]]\n    assert nodes[0] == \"prepare\" and nodes[-1] == \"summarize\"\n    assert set(nodes[1:3]) == {\"research_documents\", \"research_context\"}\n    assert len(nodes) == 4\n    assert all(len(event[\"update\"][\"findings\"]) == 1 for event in result[\"events\"][1:3])\n    assert len(result[\"state\"][\"findings\"]) == 2\n    assert result[\"state\"][\"sub_questions\"] == list(SUB_QUESTIONS)\n    assert result[\"state\"][\"report\"] == \"Fixture retained 2 findings.\"\n\n\ndef test_exact_prior_finding_contract_and_snippets():\n    state = run_graph()[\"state\"]\n    by_url = {hit.url: hit for hit in HITS}\n    for finding in state[\"findings\"]:\n        assert Finding.model_validate(finding).supporting_snippet == by_url[finding[\"url\"]].snippet\n        assert finding[\"claim\"] == finding[\"supporting_snippet\"]\n    assert set(state[\"sources\"]) == set(by_url)\n",
      "highlight": [
        [
          62,
          68
        ]
      ],
      "goal": "Verify exact prior Pydantic finding and snippet fields",
      "mentor": [
        "Inspect the actual final findings from graph execution. Revalidate each record using the previous strict Finding class and compare each URL and copied snippet with earlier fixture data."
      ],
      "check": "Why check source snippets against earlier fixture hits?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:64"
    },
    {
      "id": 65,
      "title": "Reject invalid initial questions",
      "phase": "Test and verify",
      "path": "tests/test_graph.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\nfrom typing import get_type_hints\n\nimport pytest\nfrom langgraph.errors import InvalidUpdateError\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\n\nfrom research_graph.graph import build_graph, run_graph, SUB_QUESTIONS\nfrom research_graph.state import ResearchState, initial_state\n\n\ndef test_initial_state_contract():\n    state = initial_state(QUESTION)\n    assert set(state) == {\"question\", \"sub_questions\", \"findings\", \"sources\",\n                          \"round\", \"report\", \"verdict\"}\n    assert state[\"findings\"] == [] and state[\"round\"] == 0\n    assert state[\"verdict\"] == \"pending\"\n    assert \"Annotated\" in str(get_type_hints(ResearchState, include_extras=True)[\"findings\"])\n\n\ndef test_actual_langgraph_reducer():\n    result = build_graph().invoke(initial_state(QUESTION), config={\"recursion_limit\": 8})\n    assert len(result[\"findings\"]) == 2\n    assert all(isinstance(item, Finding) for item in result[\"findings\"])\n    assert {item.url for item in result[\"findings\"]} == {hit.url for hit in HITS}\n    assert result[\"verdict\"] == \"merged\" and result[\"round\"] == 1\n    assert result[\"sources\"] == {hit.url: hit.title for hit in HITS}\n\n\ndef test_actual_parallel_no_reducer_is_rejected():\n    with pytest.raises(InvalidUpdateError):\n        build_graph(\"parallel-plain\").invoke(initial_state(QUESTION))\n    assert run_graph(\"parallel-plain\")[\"status\"] == \"concurrent_update_rejected\"\n\n\ndef test_serial_no_reducer_overwrites():\n    result = run_graph(\"serial-plain\")\n    assert result[\"status\"] == \"completed\"\n    assert [event[\"node\"] for event in result[\"events\"]] == [\n        \"prepare\", \"research_documents\", \"research_context\", \"summarize\"]\n    assert len(result[\"state\"][\"findings\"]) == 1\n    assert result[\"state\"][\"findings\"][0][\"url\"] == HITS[1].url\n    assert result[\"state\"][\"verdict\"] == \"incomplete\"\n\n\ndef test_actual_stream_and_join():\n    result = run_graph()\n    nodes = [event[\"node\"] for event in result[\"events\"]]\n    assert nodes[0] == \"prepare\" and nodes[-1] == \"summarize\"\n    assert set(nodes[1:3]) == {\"research_documents\", \"research_context\"}\n    assert len(nodes) == 4\n    assert all(len(event[\"update\"][\"findings\"]) == 1 for event in result[\"events\"][1:3])\n    assert len(result[\"state\"][\"findings\"]) == 2\n    assert result[\"state\"][\"sub_questions\"] == list(SUB_QUESTIONS)\n    assert result[\"state\"][\"report\"] == \"Fixture retained 2 findings.\"\n\n\ndef test_exact_prior_finding_contract_and_snippets():\n    state = run_graph()[\"state\"]\n    by_url = {hit.url: hit for hit in HITS}\n    for finding in state[\"findings\"]:\n        assert Finding.model_validate(finding).supporting_snippet == by_url[finding[\"url\"]].snippet\n        assert finding[\"claim\"] == finding[\"supporting_snippet\"]\n    assert set(state[\"sources\"]) == set(by_url)\n\n\n@pytest.mark.parametrize(\"question\", [\"\", \" \", None])\ndef test_invalid_question(question):\n    with pytest.raises(ValueError, match=\"invalid_question\"):\n        initial_state(question)\n",
      "highlight": [
        [
          71,
          74
        ]
      ],
      "goal": "Reject invalid initial questions",
      "mentor": [
        "Parameterize empty, whitespace and nonstring initial questions. Each must fail with the controlled invalid question error before constructing a meaningful research state or invoking graph nodes."
      ],
      "check": "Are blank questions valid initial state?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Reject unsupported fixture modes and questions",
      "phase": "Test and verify",
      "path": "tests/test_graph.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\nfrom typing import get_type_hints\n\nimport pytest\nfrom langgraph.errors import InvalidUpdateError\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\n\nfrom research_graph.graph import build_graph, run_graph, SUB_QUESTIONS\nfrom research_graph.state import ResearchState, initial_state\n\n\ndef test_initial_state_contract():\n    state = initial_state(QUESTION)\n    assert set(state) == {\"question\", \"sub_questions\", \"findings\", \"sources\",\n                          \"round\", \"report\", \"verdict\"}\n    assert state[\"findings\"] == [] and state[\"round\"] == 0\n    assert state[\"verdict\"] == \"pending\"\n    assert \"Annotated\" in str(get_type_hints(ResearchState, include_extras=True)[\"findings\"])\n\n\ndef test_actual_langgraph_reducer():\n    result = build_graph().invoke(initial_state(QUESTION), config={\"recursion_limit\": 8})\n    assert len(result[\"findings\"]) == 2\n    assert all(isinstance(item, Finding) for item in result[\"findings\"])\n    assert {item.url for item in result[\"findings\"]} == {hit.url for hit in HITS}\n    assert result[\"verdict\"] == \"merged\" and result[\"round\"] == 1\n    assert result[\"sources\"] == {hit.url: hit.title for hit in HITS}\n\n\ndef test_actual_parallel_no_reducer_is_rejected():\n    with pytest.raises(InvalidUpdateError):\n        build_graph(\"parallel-plain\").invoke(initial_state(QUESTION))\n    assert run_graph(\"parallel-plain\")[\"status\"] == \"concurrent_update_rejected\"\n\n\ndef test_serial_no_reducer_overwrites():\n    result = run_graph(\"serial-plain\")\n    assert result[\"status\"] == \"completed\"\n    assert [event[\"node\"] for event in result[\"events\"]] == [\n        \"prepare\", \"research_documents\", \"research_context\", \"summarize\"]\n    assert len(result[\"state\"][\"findings\"]) == 1\n    assert result[\"state\"][\"findings\"][0][\"url\"] == HITS[1].url\n    assert result[\"state\"][\"verdict\"] == \"incomplete\"\n\n\ndef test_actual_stream_and_join():\n    result = run_graph()\n    nodes = [event[\"node\"] for event in result[\"events\"]]\n    assert nodes[0] == \"prepare\" and nodes[-1] == \"summarize\"\n    assert set(nodes[1:3]) == {\"research_documents\", \"research_context\"}\n    assert len(nodes) == 4\n    assert all(len(event[\"update\"][\"findings\"]) == 1 for event in result[\"events\"][1:3])\n    assert len(result[\"state\"][\"findings\"]) == 2\n    assert result[\"state\"][\"sub_questions\"] == list(SUB_QUESTIONS)\n    assert result[\"state\"][\"report\"] == \"Fixture retained 2 findings.\"\n\n\ndef test_exact_prior_finding_contract_and_snippets():\n    state = run_graph()[\"state\"]\n    by_url = {hit.url: hit for hit in HITS}\n    for finding in state[\"findings\"]:\n        assert Finding.model_validate(finding).supporting_snippet == by_url[finding[\"url\"]].snippet\n        assert finding[\"claim\"] == finding[\"supporting_snippet\"]\n    assert set(state[\"sources\"]) == set(by_url)\n\n\n@pytest.mark.parametrize(\"question\", [\"\", \" \", None])\ndef test_invalid_question(question):\n    with pytest.raises(ValueError, match=\"invalid_question\"):\n        initial_state(question)\n\n\ndef test_fixture_only_question_and_invalid_mode():\n    with pytest.raises(ValueError, match=\"unsupported_fixture_question\"):\n        run_graph(question=\"Unexpected question\")\n    with pytest.raises(ValueError, match=\"invalid_graph_mode\"):\n        build_graph(\"invalid\")\n",
      "highlight": [
        [
          77,
          81
        ]
      ],
      "goal": "Reject unsupported fixture modes and questions",
      "mentor": [
        "Invoke the graph runner with an unsupported question and the graph factory with an undefined mode. Both conditions must fail explicitly rather than pretending fixture output is general research."
      ],
      "check": "Can this node graph answer arbitrary questions?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Verify run state is isolated",
      "phase": "Test and verify",
      "path": "tests/test_graph.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\nfrom typing import get_type_hints\n\nimport pytest\nfrom langgraph.errors import InvalidUpdateError\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\n\nfrom research_graph.graph import build_graph, run_graph, SUB_QUESTIONS\nfrom research_graph.state import ResearchState, initial_state\n\n\ndef test_initial_state_contract():\n    state = initial_state(QUESTION)\n    assert set(state) == {\"question\", \"sub_questions\", \"findings\", \"sources\",\n                          \"round\", \"report\", \"verdict\"}\n    assert state[\"findings\"] == [] and state[\"round\"] == 0\n    assert state[\"verdict\"] == \"pending\"\n    assert \"Annotated\" in str(get_type_hints(ResearchState, include_extras=True)[\"findings\"])\n\n\ndef test_actual_langgraph_reducer():\n    result = build_graph().invoke(initial_state(QUESTION), config={\"recursion_limit\": 8})\n    assert len(result[\"findings\"]) == 2\n    assert all(isinstance(item, Finding) for item in result[\"findings\"])\n    assert {item.url for item in result[\"findings\"]} == {hit.url for hit in HITS}\n    assert result[\"verdict\"] == \"merged\" and result[\"round\"] == 1\n    assert result[\"sources\"] == {hit.url: hit.title for hit in HITS}\n\n\ndef test_actual_parallel_no_reducer_is_rejected():\n    with pytest.raises(InvalidUpdateError):\n        build_graph(\"parallel-plain\").invoke(initial_state(QUESTION))\n    assert run_graph(\"parallel-plain\")[\"status\"] == \"concurrent_update_rejected\"\n\n\ndef test_serial_no_reducer_overwrites():\n    result = run_graph(\"serial-plain\")\n    assert result[\"status\"] == \"completed\"\n    assert [event[\"node\"] for event in result[\"events\"]] == [\n        \"prepare\", \"research_documents\", \"research_context\", \"summarize\"]\n    assert len(result[\"state\"][\"findings\"]) == 1\n    assert result[\"state\"][\"findings\"][0][\"url\"] == HITS[1].url\n    assert result[\"state\"][\"verdict\"] == \"incomplete\"\n\n\ndef test_actual_stream_and_join():\n    result = run_graph()\n    nodes = [event[\"node\"] for event in result[\"events\"]]\n    assert nodes[0] == \"prepare\" and nodes[-1] == \"summarize\"\n    assert set(nodes[1:3]) == {\"research_documents\", \"research_context\"}\n    assert len(nodes) == 4\n    assert all(len(event[\"update\"][\"findings\"]) == 1 for event in result[\"events\"][1:3])\n    assert len(result[\"state\"][\"findings\"]) == 2\n    assert result[\"state\"][\"sub_questions\"] == list(SUB_QUESTIONS)\n    assert result[\"state\"][\"report\"] == \"Fixture retained 2 findings.\"\n\n\ndef test_exact_prior_finding_contract_and_snippets():\n    state = run_graph()[\"state\"]\n    by_url = {hit.url: hit for hit in HITS}\n    for finding in state[\"findings\"]:\n        assert Finding.model_validate(finding).supporting_snippet == by_url[finding[\"url\"]].snippet\n        assert finding[\"claim\"] == finding[\"supporting_snippet\"]\n    assert set(state[\"sources\"]) == set(by_url)\n\n\n@pytest.mark.parametrize(\"question\", [\"\", \" \", None])\ndef test_invalid_question(question):\n    with pytest.raises(ValueError, match=\"invalid_question\"):\n        initial_state(question)\n\n\ndef test_fixture_only_question_and_invalid_mode():\n    with pytest.raises(ValueError, match=\"unsupported_fixture_question\"):\n        run_graph(question=\"Unexpected question\")\n    with pytest.raises(ValueError, match=\"invalid_graph_mode\"):\n        build_graph(\"invalid\")\n\n\ndef test_run_isolated_and_no_accidental_reuse():\n    first = run_graph()\n    first[\"state\"][\"findings\"].clear()\n    second = run_graph()\n    assert len(second[\"state\"][\"findings\"]) == 2\n    assert second[\"state\"][\"round\"] == 1\n",
      "highlight": [
        [
          84,
          89
        ]
      ],
      "goal": "Verify run state is isolated",
      "mentor": [
        "Run the real graph once, mutate the previously exported result list and invoke the graph again. Require a complete new pair of findings and one round."
      ],
      "check": "Why mutate an exported list in this test?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Verify the frozen benchmark digest and identities",
      "phase": "Test and verify",
      "path": "tests/test_graph.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\nfrom typing import get_type_hints\n\nimport pytest\nfrom langgraph.errors import InvalidUpdateError\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\n\nfrom research_graph.graph import build_graph, run_graph, SUB_QUESTIONS\nfrom research_graph.state import ResearchState, initial_state\n\n\ndef test_initial_state_contract():\n    state = initial_state(QUESTION)\n    assert set(state) == {\"question\", \"sub_questions\", \"findings\", \"sources\",\n                          \"round\", \"report\", \"verdict\"}\n    assert state[\"findings\"] == [] and state[\"round\"] == 0\n    assert state[\"verdict\"] == \"pending\"\n    assert \"Annotated\" in str(get_type_hints(ResearchState, include_extras=True)[\"findings\"])\n\n\ndef test_actual_langgraph_reducer():\n    result = build_graph().invoke(initial_state(QUESTION), config={\"recursion_limit\": 8})\n    assert len(result[\"findings\"]) == 2\n    assert all(isinstance(item, Finding) for item in result[\"findings\"])\n    assert {item.url for item in result[\"findings\"]} == {hit.url for hit in HITS}\n    assert result[\"verdict\"] == \"merged\" and result[\"round\"] == 1\n    assert result[\"sources\"] == {hit.url: hit.title for hit in HITS}\n\n\ndef test_actual_parallel_no_reducer_is_rejected():\n    with pytest.raises(InvalidUpdateError):\n        build_graph(\"parallel-plain\").invoke(initial_state(QUESTION))\n    assert run_graph(\"parallel-plain\")[\"status\"] == \"concurrent_update_rejected\"\n\n\ndef test_serial_no_reducer_overwrites():\n    result = run_graph(\"serial-plain\")\n    assert result[\"status\"] == \"completed\"\n    assert [event[\"node\"] for event in result[\"events\"]] == [\n        \"prepare\", \"research_documents\", \"research_context\", \"summarize\"]\n    assert len(result[\"state\"][\"findings\"]) == 1\n    assert result[\"state\"][\"findings\"][0][\"url\"] == HITS[1].url\n    assert result[\"state\"][\"verdict\"] == \"incomplete\"\n\n\ndef test_actual_stream_and_join():\n    result = run_graph()\n    nodes = [event[\"node\"] for event in result[\"events\"]]\n    assert nodes[0] == \"prepare\" and nodes[-1] == \"summarize\"\n    assert set(nodes[1:3]) == {\"research_documents\", \"research_context\"}\n    assert len(nodes) == 4\n    assert all(len(event[\"update\"][\"findings\"]) == 1 for event in result[\"events\"][1:3])\n    assert len(result[\"state\"][\"findings\"]) == 2\n    assert result[\"state\"][\"sub_questions\"] == list(SUB_QUESTIONS)\n    assert result[\"state\"][\"report\"] == \"Fixture retained 2 findings.\"\n\n\ndef test_exact_prior_finding_contract_and_snippets():\n    state = run_graph()[\"state\"]\n    by_url = {hit.url: hit for hit in HITS}\n    for finding in state[\"findings\"]:\n        assert Finding.model_validate(finding).supporting_snippet == by_url[finding[\"url\"]].snippet\n        assert finding[\"claim\"] == finding[\"supporting_snippet\"]\n    assert set(state[\"sources\"]) == set(by_url)\n\n\n@pytest.mark.parametrize(\"question\", [\"\", \" \", None])\ndef test_invalid_question(question):\n    with pytest.raises(ValueError, match=\"invalid_question\"):\n        initial_state(question)\n\n\ndef test_fixture_only_question_and_invalid_mode():\n    with pytest.raises(ValueError, match=\"unsupported_fixture_question\"):\n        run_graph(question=\"Unexpected question\")\n    with pytest.raises(ValueError, match=\"invalid_graph_mode\"):\n        build_graph(\"invalid\")\n\n\ndef test_run_isolated_and_no_accidental_reuse():\n    first = run_graph()\n    first[\"state\"][\"findings\"].clear()\n    second = run_graph()\n    assert len(second[\"state\"][\"findings\"]) == 2\n    assert second[\"state\"][\"round\"] == 1\n\n\ndef test_frozen_evaluation_questions_and_digest():\n    root = Path(__file__).resolve().parents[1] / \"evaluation\"\n    data = (root / \"questions.json\").read_bytes()\n    digest = hashlib.sha256(data).hexdigest()\n    assert digest == (root / \"questions.sha256\").read_text().strip()\n    assert digest == \"706c470a72041b4dd9e4c9878f67671f7f64c89ea59a0c0a577b3673f9f1be4d\"\n    questions = json.loads(data)\n    assert len(questions) == len({q[\"id\"] for q in questions}) == 15\n",
      "highlight": [
        [
          92,
          99
        ]
      ],
      "goal": "Verify the frozen benchmark digest and identities",
      "mentor": [
        "Read the exact benchmark bytes, calculate a SHA-256 digest and compare it with the recorded original digest. Then decode the JSON and verify fifteen distinct question identifiers."
      ],
      "check": "Why compare against both the digest file and literal original digest?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:68"
    },
    {
      "id": 69,
      "title": "Verify all three balanced question domains",
      "phase": "Test and verify",
      "path": "tests/test_graph.py",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\nfrom typing import get_type_hints\n\nimport pytest\nfrom langgraph.errors import InvalidUpdateError\nfrom grounded_claims.extract import Finding\nfrom grounded_claims.fixture import HITS, QUESTION\n\nfrom research_graph.graph import build_graph, run_graph, SUB_QUESTIONS\nfrom research_graph.state import ResearchState, initial_state\n\n\ndef test_initial_state_contract():\n    state = initial_state(QUESTION)\n    assert set(state) == {\"question\", \"sub_questions\", \"findings\", \"sources\",\n                          \"round\", \"report\", \"verdict\"}\n    assert state[\"findings\"] == [] and state[\"round\"] == 0\n    assert state[\"verdict\"] == \"pending\"\n    assert \"Annotated\" in str(get_type_hints(ResearchState, include_extras=True)[\"findings\"])\n\n\ndef test_actual_langgraph_reducer():\n    result = build_graph().invoke(initial_state(QUESTION), config={\"recursion_limit\": 8})\n    assert len(result[\"findings\"]) == 2\n    assert all(isinstance(item, Finding) for item in result[\"findings\"])\n    assert {item.url for item in result[\"findings\"]} == {hit.url for hit in HITS}\n    assert result[\"verdict\"] == \"merged\" and result[\"round\"] == 1\n    assert result[\"sources\"] == {hit.url: hit.title for hit in HITS}\n\n\ndef test_actual_parallel_no_reducer_is_rejected():\n    with pytest.raises(InvalidUpdateError):\n        build_graph(\"parallel-plain\").invoke(initial_state(QUESTION))\n    assert run_graph(\"parallel-plain\")[\"status\"] == \"concurrent_update_rejected\"\n\n\ndef test_serial_no_reducer_overwrites():\n    result = run_graph(\"serial-plain\")\n    assert result[\"status\"] == \"completed\"\n    assert [event[\"node\"] for event in result[\"events\"]] == [\n        \"prepare\", \"research_documents\", \"research_context\", \"summarize\"]\n    assert len(result[\"state\"][\"findings\"]) == 1\n    assert result[\"state\"][\"findings\"][0][\"url\"] == HITS[1].url\n    assert result[\"state\"][\"verdict\"] == \"incomplete\"\n\n\ndef test_actual_stream_and_join():\n    result = run_graph()\n    nodes = [event[\"node\"] for event in result[\"events\"]]\n    assert nodes[0] == \"prepare\" and nodes[-1] == \"summarize\"\n    assert set(nodes[1:3]) == {\"research_documents\", \"research_context\"}\n    assert len(nodes) == 4\n    assert all(len(event[\"update\"][\"findings\"]) == 1 for event in result[\"events\"][1:3])\n    assert len(result[\"state\"][\"findings\"]) == 2\n    assert result[\"state\"][\"sub_questions\"] == list(SUB_QUESTIONS)\n    assert result[\"state\"][\"report\"] == \"Fixture retained 2 findings.\"\n\n\ndef test_exact_prior_finding_contract_and_snippets():\n    state = run_graph()[\"state\"]\n    by_url = {hit.url: hit for hit in HITS}\n    for finding in state[\"findings\"]:\n        assert Finding.model_validate(finding).supporting_snippet == by_url[finding[\"url\"]].snippet\n        assert finding[\"claim\"] == finding[\"supporting_snippet\"]\n    assert set(state[\"sources\"]) == set(by_url)\n\n\n@pytest.mark.parametrize(\"question\", [\"\", \" \", None])\ndef test_invalid_question(question):\n    with pytest.raises(ValueError, match=\"invalid_question\"):\n        initial_state(question)\n\n\ndef test_fixture_only_question_and_invalid_mode():\n    with pytest.raises(ValueError, match=\"unsupported_fixture_question\"):\n        run_graph(question=\"Unexpected question\")\n    with pytest.raises(ValueError, match=\"invalid_graph_mode\"):\n        build_graph(\"invalid\")\n\n\ndef test_run_isolated_and_no_accidental_reuse():\n    first = run_graph()\n    first[\"state\"][\"findings\"].clear()\n    second = run_graph()\n    assert len(second[\"state\"][\"findings\"]) == 2\n    assert second[\"state\"][\"round\"] == 1\n\n\ndef test_frozen_evaluation_questions_and_digest():\n    root = Path(__file__).resolve().parents[1] / \"evaluation\"\n    data = (root / \"questions.json\").read_bytes()\n    digest = hashlib.sha256(data).hexdigest()\n    assert digest == (root / \"questions.sha256\").read_text().strip()\n    assert digest == \"706c470a72041b4dd9e4c9878f67671f7f64c89ea59a0c0a577b3673f9f1be4d\"\n    questions = json.loads(data)\n    assert len(questions) == len({q[\"id\"] for q in questions}) == 15\n    assert len({q[\"question\"] for q in questions}) == 15\n    assert Counter(q[\"domain\"] for q in questions) == {\n        \"technology\": 5, \"energy_environment\": 5, \"education_work\": 5}\n    assert all(q[\"question\"].endswith(\"?\") for q in questions)\n",
      "highlight": [
        [
          100,
          103
        ]
      ],
      "goal": "Verify all three balanced question domains",
      "mentor": [
        "Check that the fifteen questions are distinct and that the three chosen domains each contribute exactly five. Ensure each stored prompt is a complete question."
      ],
      "check": "What is the required distribution?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Resolve the actual graph dependency graph",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Resolve the actual graph dependency graph",
      "mentor": [
        "Resolve the new project with LangGraph and its full dependency tree, including all earlier local packages. Save the exact package selections in the generated lockfile."
      ],
      "check": "How many packages were resolved in this environment?",
      "links": [],
      "command": "uv lock --python 3.12",
      "output": "Verified: resolved 52 packages.",
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Install actual locked graph packages",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install actual locked graph packages",
      "mentor": [
        "Install the locked Python environment so the real LangGraph runtime, validation models and earlier application packages can execute the graph. No model or search credentials are needed."
      ],
      "check": "What does locked installation ensure?",
      "links": [],
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: installed 50 packages.",
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Run the parallel graph with reducer",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the parallel graph with reducer",
      "mentor": [
        "Run the actual compiled reducer graph and inspect named updates from both independent branches. The latest complete values snapshot must contain both findings and a merged verdict."
      ],
      "check": "What does the merged state contain?",
      "links": [],
      "command": "uv run --locked research-graph --mode reducer",
      "output": "{\n  \"mode\": \"reducer\",\n  \"data\": \"OFFLINE FIXTURE\",\n  \"status\": \"completed\",\n  \"events\": [\n    {\n      \"node\": \"prepare\",\n      \"update\": {\n        \"sub_questions\": [\n          \"What material does RAG retrieve?\",\n          \"Where do retrieved passages come from?\"\n        ]\n      }\n    },\n    {\n      \"node\": \"research_context\",\n      \"update\": {\n        \"findings\": [\n          {\n            \"sub_question\": \"Where do retrieved passages come from?\",\n            \"claim\": \"RAG retrieves passages from a knowledge base.\",\n            \"url\": \"https://research.example/context\",\n            \"supporting_snippet\": \"RAG retrieves passages from a knowledge base.\"\n          }\n        ]\n      }\n    },\n    {\n      \"node\": \"research_documents\",\n      \"update\": {\n        \"findings\": [\n          {\n            \"sub_question\": \"What material does RAG retrieve?\",\n            \"claim\": \"RAG retrieves relevant documents.\",\n            \"url\": \"https://docs.example/rag\",\n            \"supporting_snippet\": \"RAG retrieves relevant documents.\"\n          }\n        ]\n      }\n    },\n    {\n      \"node\": \"summarize\",\n      \"update\": {\n        \"sources\": {\n          \"https://research.example/context\": \"Context\",\n          \"https://docs.example/rag\": \"Retrieval\"\n        },\n        \"round\": 1,\n        \"report\": \"Fixture retained 2 findings.\",\n        \"verdict\": \"merged\"\n      }\n    }\n  ],\n  \"state\": {\n    \"question\": \"What does RAG retrieve?\",\n    \"sub_questions\": [\n      \"What material does RAG retrieve?\",\n      \"Where do retrieved passages come from?\"\n    ],\n    \"sources\": {\n      \"https://research.example/context\": \"Context\",\n      \"https://docs.example/rag\": \"Retrieval\"\n    },\n    \"round\": 1,\n    \"report\": \"Fixture retained 2 findings.\",\n    \"verdict\": \"merged\",\n    \"findings\": [\n      {\n        \"sub_question\": \"Where do retrieved passages come from?\",\n        \"claim\": \"RAG retrieves passages from a knowledge base.\",\n        \"url\": \"https://research.example/context\",\n        \"supporting_snippet\": \"RAG retrieves passages from a knowledge base.\"\n      },\n      {\n        \"sub_question\": \"What material does RAG retrieve?\",\n        \"claim\": \"RAG retrieves relevant documents.\",\n        \"url\": \"https://docs.example/rag\",\n        \"supporting_snippet\": \"RAG retrieves relevant documents.\"\n      }\n    ]\n  }\n}\nStderr: LangChainPendingDeprecationWarning: upstream serializer allowed_objects default will change in a future version (no checkpointer used).\nExit 0",
      "focus": null,
      "eventId": "step:72"
    },
    {
      "id": 73,
      "title": "Run the parallel graph without reducer",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the parallel graph without reducer",
      "mentor": [
        "Run both branches with ordinary findings state. Inspect the explicit actual concurrent update rejection rather than assuming two simultaneous writes can safely update the same channel."
      ],
      "check": "Does this comparison finish with a valid merged state?",
      "links": [],
      "command": "uv run --locked research-graph --mode parallel-plain",
      "output": "{\n  \"mode\": \"parallel-plain\",\n  \"data\": \"OFFLINE FIXTURE\",\n  \"status\": \"concurrent_update_rejected\",\n  \"events\": [\n    {\n      \"node\": \"prepare\",\n      \"update\": {\n        \"sub_questions\": [\n          \"What material does RAG retrieve?\",\n          \"Where do retrieved passages come from?\"\n        ]\n      }\n    },\n    {\n      \"node\": \"research_context\",\n      \"update\": {\n        \"findings\": [\n          {\n            \"sub_question\": \"Where do retrieved passages come from?\",\n            \"claim\": \"RAG retrieves passages from a knowledge base.\",\n            \"url\": \"https://research.example/context\",\n            \"supporting_snippet\": \"RAG retrieves passages from a knowledge base.\"\n          }\n        ]\n      }\n    },\n    {\n      \"node\": \"research_documents\",\n      \"update\": {\n        \"findings\": [\n          {\n            \"sub_question\": \"What material does RAG retrieve?\",\n            \"claim\": \"RAG retrieves relevant documents.\",\n            \"url\": \"https://docs.example/rag\",\n            \"supporting_snippet\": \"RAG retrieves relevant documents.\"\n          }\n        ]\n      }\n    }\n  ]\n}\nStderr: LangChainPendingDeprecationWarning: upstream serializer allowed_objects default will change in a future version (no checkpointer used).\nExit 1",
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "Run serial writes without reducer",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run serial writes without reducer",
      "mentor": [
        "Run the same researchers sequentially using ordinary list state. Both node updates occur, but the final state contains the later branch result only, yielding an incomplete verdict."
      ],
      "check": "Why do four observed node events still produce only one finding?",
      "links": [],
      "command": "uv run --locked research-graph --mode serial-plain",
      "output": "{\n  \"mode\": \"serial-plain\",\n  \"data\": \"OFFLINE FIXTURE\",\n  \"status\": \"completed\",\n  \"events\": [\n    {\n      \"node\": \"prepare\",\n      \"update\": {\n        \"sub_questions\": [\n          \"What material does RAG retrieve?\",\n          \"Where do retrieved passages come from?\"\n        ]\n      }\n    },\n    {\n      \"node\": \"research_documents\",\n      \"update\": {\n        \"findings\": [\n          {\n            \"sub_question\": \"What material does RAG retrieve?\",\n            \"claim\": \"RAG retrieves relevant documents.\",\n            \"url\": \"https://docs.example/rag\",\n            \"supporting_snippet\": \"RAG retrieves relevant documents.\"\n          }\n        ]\n      }\n    },\n    {\n      \"node\": \"research_context\",\n      \"update\": {\n        \"findings\": [\n          {\n            \"sub_question\": \"Where do retrieved passages come from?\",\n            \"claim\": \"RAG retrieves passages from a knowledge base.\",\n            \"url\": \"https://research.example/context\",\n            \"supporting_snippet\": \"RAG retrieves passages from a knowledge base.\"\n          }\n        ]\n      }\n    },\n    {\n      \"node\": \"summarize\",\n      \"update\": {\n        \"sources\": {\n          \"https://research.example/context\": \"Context\"\n        },\n        \"round\": 1,\n        \"report\": \"Fixture retained 1 findings.\",\n        \"verdict\": \"incomplete\"\n      }\n    }\n  ],\n  \"state\": {\n    \"question\": \"What does RAG retrieve?\",\n    \"sub_questions\": [\n      \"What material does RAG retrieve?\",\n      \"Where do retrieved passages come from?\"\n    ],\n    \"sources\": {\n      \"https://research.example/context\": \"Context\"\n    },\n    \"round\": 1,\n    \"report\": \"Fixture retained 1 findings.\",\n    \"verdict\": \"incomplete\",\n    \"findings\": [\n      {\n        \"sub_question\": \"Where do retrieved passages come from?\",\n        \"claim\": \"RAG retrieves passages from a knowledge base.\",\n        \"url\": \"https://research.example/context\",\n        \"supporting_snippet\": \"RAG retrieves passages from a knowledge base.\"\n      }\n    ]\n  }\n}\nStderr: LangChainPendingDeprecationWarning: upstream serializer allowed_objects default will change in a future version (no checkpointer used).\nExit 0",
      "focus": null,
      "eventId": "step:74"
    },
    {
      "id": 75,
      "title": "Run the actual automated suite",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the actual automated suite",
      "mentor": [
        "Execute the complete suite against the actual LangGraph and installed prerequisite models. Verify merging, concurrent rejection, sequential replacement, terminating state, benchmark integrity and fresh state initialization."
      ],
      "check": "How many tests passed?",
      "links": [],
      "command": "uv run --locked pytest -q",
      "output": "............ [100%]\n12 passed, 1 warning (duration varies)\nLangChainPendingDeprecationWarning: upstream serializer allowed_objects default will change in a future version (no checkpointer used).",
      "focus": null,
      "eventId": "step:75"
    },
    {
      "id": 76,
      "title": "Inspect the finished graph source",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the finished graph source",
      "mentor": [
        "List the authored package files after the tests pass. Confirm the state schema, real graph, command and initializer are separate source modules matching the replay."
      ],
      "check": "Where does StateGraph construction live?",
      "links": [],
      "command": "find src/research_graph -maxdepth 1 -type f",
      "output": "Expected (order may vary):\nsrc/research_graph/__init__.py\nsrc/research_graph/state.py\nsrc/research_graph/graph.py\nsrc/research_graph/cli.py",
      "focus": null,
      "eventId": "step:76"
    }
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — build real LangGraph state and reducers",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Build an actual LangGraph 1.0.5 StateGraph with seven typed research fields and two independent research nodes. Compare parallel list reduction, parallel writes without a reducer, and serial replacement. Inspect the original single-search baseline and freeze 15 evaluation questions before graph implementation.",
    "mentor": [
      "Build an actual LangGraph 1.0.5 StateGraph with seven typed research fields and two independent research nodes. Compare parallel list reduction, parallel writes without a reducer, and serial replacement. Inspect the original single-search baseline and freeze 15 evaluation questions before graph implementation.",
      "Complete D01-M05 Framework-Free ReAct Agent, D01-M07 Grounded Claim Extraction, D01-M22 Python Typed Records and D01-M21 Modular Python Project. Install real LangGraph 1.0.5 and prior package sources with uv. The original baseline was inspected at its pinned commit, not run or measured; the questions were committed separately before graph implementation. The new graph uses fixed invented fixture passages, not real search or a live model. The two branch event delivery order can vary. The list reducer does not deduplicate or verify factual truth. Dynamic Send, reflection, model-driven planning and comparative metrics are later lessons."
    ],
    "check": "Why annotate the findings list with a reducer?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "LangGraph State and Reducer Basics",
      "description": "Build an actual LangGraph 1.0.5 StateGraph with seven typed research fields and two independent research nodes. Compare parallel list reduction, parallel writes without a reducer, and serial replacement. Inspect the original single-search baseline and freeze 15 evaluation questions before graph implementation.",
      "flow": [
        {
          "label": "Prepare",
          "detail": "Initialize typed state and two fixed fixture sub-questions"
        },
        {
          "label": "Parallel researchers",
          "detail": "Each returns one actual prior Finding record"
        },
        {
          "label": "Reducer and join",
          "detail": "operator.add retains both lists; wait for both nodes"
        },
        {
          "label": "Summarize → END",
          "detail": "Sources, one round, report and merged verdict"
        }
      ],
      "examples": [
        {
          "request": "Parallel with reducer",
          "status": "Two findings",
          "body": "Actual LangGraph combines branch list updates and completes."
        },
        {
          "request": "Parallel without reducer",
          "status": "Rejected",
          "body": "Actual InvalidUpdateError; no final accepted state."
        },
        {
          "request": "Serial without reducer",
          "status": "One finding",
          "body": "The last branch update replaces the first; incomplete verdict."
        }
      ],
      "prerequisites": "Complete D01-M05 Framework-Free ReAct Agent, D01-M07 Grounded Claim Extraction, D01-M22 Python Typed Records and D01-M21 Modular Python Project. Install real LangGraph 1.0.5 and prior package sources with uv. The original baseline was inspected at its pinned commit, not run or measured; the questions were committed separately before graph implementation. The new graph uses fixed invented fixture passages, not real search or a live model. The two branch event delivery order can vary. The list reducer does not deduplicate or verify factual truth. Dynamic Send, reflection, model-driven planning and comparative metrics are later lessons.",
      "roadmap": [
        "Read pinned upstream baseline and freeze 15 questions across three domains.",
        "Define named typed state fields and annotate findings with operator.add.",
        "Build real nodes and START/END edges plus parallel join.",
        "Compare reducer merge, parallel rejection and serial replacement using actual updates and values streams.",
        "Verify final states, original finding fields, benchmark checksum and runtime termination."
      ],
      "concepts": [
        {
          "name": "StateGraph",
          "description": "Real LangGraph graph builder with named nodes, directed edges and a shared state schema."
        },
        {
          "name": "Partial update",
          "description": "A node returns only the state fields it intends to write."
        },
        {
          "name": "Reducer",
          "description": "A function combining updates to one annotated state channel."
        },
        {
          "name": "Join edge",
          "description": "A downstream node waits for both independent research nodes."
        },
        {
          "name": "Benchmark freeze",
          "description": "15 fixed questions and a stored checksum committed before graph implementation."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · AI 01 · D01-M08",
          "Learning-order position 12."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Typed state and partial updates."
        ],
        [
          "Framework",
          "LangGraph 1.0.5",
          "Actual StateGraph compilation and stream."
        ],
        [
          "Build tool",
          "uv 0.13.15 + setuptools 80.9.0",
          "Install locked real dependencies."
        ],
        [
          "Prerequisites",
          "D01-M05 + D01-M07 + D01-M22 + D01-M21",
          "Reuse existing typed findings and source records."
        ],
        [
          "Testing",
          "pytest 8.3.5",
          "Verify runtime and frozen benchmark."
        ],
        [
          "Tools / infrastructure",
          "Bash / Git Bash · offline fixture",
          "No external model or search request."
        ]
      ]
    }
  },
  "result": {
    "id": 77,
    "title": "Your finished LangGraph reducer comparison",
    "description": "Actual LangGraph runtime output for all three graph modes: reducer accumulation, concurrent ordinary-channel rejection, and sequential ordinary-channel replacement.",
    "examples": [
      {
        "title": "Run the parallel graph with reducer",
        "url": "uv run --locked research-graph --mode reducer",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"mode\": \"reducer\",\n  \"data\": \"OFFLINE FIXTURE\",\n  \"status\": \"completed\",\n  \"events\": [\n    {\n      \"node\": \"prepare\",\n      \"update\": {\n        \"sub_questions\": [\n          \"What material does RAG retrieve?\",\n          \"Where do retrieved passages come from?\"\n        ]\n      }\n    },\n    {\n      \"node\": \"research_context\",\n      \"update\": {\n        \"findings\": [\n          {\n            \"sub_question\": \"Where do retrieved passages come from?\",\n            \"claim\": \"RAG retrieves passages from a knowledge base.\",\n            \"url\": \"https://research.example/context\",\n            \"supporting_snippet\": \"RAG retrieves passages from a knowledge base.\"\n          }\n        ]\n      }\n    },\n    {\n      \"node\": \"research_documents\",\n      \"update\": {\n        \"findings\": [\n          {\n            \"sub_question\": \"What material does RAG retrieve?\",\n            \"claim\": \"RAG retrieves relevant documents.\",\n            \"url\": \"https://docs.example/rag\",\n            \"supporting_snippet\": \"RAG retrieves relevant documents.\"\n          }\n        ]\n      }\n    },\n    {\n      \"node\": \"summarize\",\n      \"update\": {\n        \"sources\": {\n          \"https://research.example/context\": \"Context\",\n          \"https://docs.example/rag\": \"Retrieval\"\n        },\n        \"round\": 1,\n        \"report\": \"Fixture retained 2 findings.\",\n        \"verdict\": \"merged\"\n      }\n    }\n  ],\n  \"state\": {\n    \"question\": \"What does RAG retrieve?\",\n    \"sub_questions\": [\n      \"What material does RAG retrieve?\",\n      \"Where do retrieved passages come from?\"\n    ],\n    \"sources\": {\n      \"https://research.example/context\": \"Context\",\n      \"https://docs.example/rag\": \"Retrieval\"\n    },\n    \"round\": 1,\n    \"report\": \"Fixture retained 2 findings.\",\n    \"verdict\": \"merged\",\n    \"findings\": [\n      {\n        \"sub_question\": \"Where do retrieved passages come from?\",\n        \"claim\": \"RAG retrieves passages from a knowledge base.\",\n        \"url\": \"https://research.example/context\",\n        \"supporting_snippet\": \"RAG retrieves passages from a knowledge base.\"\n      },\n      {\n        \"sub_question\": \"What material does RAG retrieve?\",\n        \"claim\": \"RAG retrieves relevant documents.\",\n        \"url\": \"https://docs.example/rag\",\n        \"supporting_snippet\": \"RAG retrieves relevant documents.\"\n      }\n    ]\n  }\n}",
        "bodyLabel": "stdout · actual LangGraph updates and state",
        "step": 72
      },
      {
        "title": "Run the parallel graph without reducer",
        "url": "uv run --locked research-graph --mode parallel-plain",
        "method": "CLI",
        "status": "Exit 1",
        "body": "{\n  \"mode\": \"parallel-plain\",\n  \"data\": \"OFFLINE FIXTURE\",\n  \"status\": \"concurrent_update_rejected\",\n  \"events\": [\n    {\n      \"node\": \"prepare\",\n      \"update\": {\n        \"sub_questions\": [\n          \"What material does RAG retrieve?\",\n          \"Where do retrieved passages come from?\"\n        ]\n      }\n    },\n    {\n      \"node\": \"research_context\",\n      \"update\": {\n        \"findings\": [\n          {\n            \"sub_question\": \"Where do retrieved passages come from?\",\n            \"claim\": \"RAG retrieves passages from a knowledge base.\",\n            \"url\": \"https://research.example/context\",\n            \"supporting_snippet\": \"RAG retrieves passages from a knowledge base.\"\n          }\n        ]\n      }\n    },\n    {\n      \"node\": \"research_documents\",\n      \"update\": {\n        \"findings\": [\n          {\n            \"sub_question\": \"What material does RAG retrieve?\",\n            \"claim\": \"RAG retrieves relevant documents.\",\n            \"url\": \"https://docs.example/rag\",\n            \"supporting_snippet\": \"RAG retrieves relevant documents.\"\n          }\n        ]\n      }\n    }\n  ]\n}",
        "bodyLabel": "stdout · actual LangGraph updates and state",
        "step": 73
      },
      {
        "title": "Run serial writes without reducer",
        "url": "uv run --locked research-graph --mode serial-plain",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"mode\": \"serial-plain\",\n  \"data\": \"OFFLINE FIXTURE\",\n  \"status\": \"completed\",\n  \"events\": [\n    {\n      \"node\": \"prepare\",\n      \"update\": {\n        \"sub_questions\": [\n          \"What material does RAG retrieve?\",\n          \"Where do retrieved passages come from?\"\n        ]\n      }\n    },\n    {\n      \"node\": \"research_documents\",\n      \"update\": {\n        \"findings\": [\n          {\n            \"sub_question\": \"What material does RAG retrieve?\",\n            \"claim\": \"RAG retrieves relevant documents.\",\n            \"url\": \"https://docs.example/rag\",\n            \"supporting_snippet\": \"RAG retrieves relevant documents.\"\n          }\n        ]\n      }\n    },\n    {\n      \"node\": \"research_context\",\n      \"update\": {\n        \"findings\": [\n          {\n            \"sub_question\": \"Where do retrieved passages come from?\",\n            \"claim\": \"RAG retrieves passages from a knowledge base.\",\n            \"url\": \"https://research.example/context\",\n            \"supporting_snippet\": \"RAG retrieves passages from a knowledge base.\"\n          }\n        ]\n      }\n    },\n    {\n      \"node\": \"summarize\",\n      \"update\": {\n        \"sources\": {\n          \"https://research.example/context\": \"Context\"\n        },\n        \"round\": 1,\n        \"report\": \"Fixture retained 1 findings.\",\n        \"verdict\": \"incomplete\"\n      }\n    }\n  ],\n  \"state\": {\n    \"question\": \"What does RAG retrieve?\",\n    \"sub_questions\": [\n      \"What material does RAG retrieve?\",\n      \"Where do retrieved passages come from?\"\n    ],\n    \"sources\": {\n      \"https://research.example/context\": \"Context\"\n    },\n    \"round\": 1,\n    \"report\": \"Fixture retained 1 findings.\",\n    \"verdict\": \"incomplete\",\n    \"findings\": [\n      {\n        \"sub_question\": \"Where do retrieved passages come from?\",\n        \"claim\": \"RAG retrieves passages from a knowledge base.\",\n        \"url\": \"https://research.example/context\",\n        \"supporting_snippet\": \"RAG retrieves passages from a knowledge base.\"\n      }\n    ]\n  }\n}",
        "bodyLabel": "stdout · actual LangGraph updates and state",
        "step": 74
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 12,
      "failures": 0,
      "errors": 0,
      "result": "12 passed",
      "step": 75
    },
    "note": "All 12 tests passed with one upstream pending-deprecation warning. The baseline was inspected but not executed. Fifteen questions are frozen for later comparison; no model, search or comparative metrics are claimed."
  },
  "review": {
    "id": 78,
    "title": "Learning and confidence checklist",
    "description": "Check only skills you can reproduce and explain.",
    "items": [
      {
        "id": "baseline",
        "label": "I can identify the original baseline limitations.",
        "step": 12
      },
      {
        "id": "freeze",
        "label": "I can freeze and verify an evaluation dataset.",
        "step": 68
      },
      {
        "id": "fields",
        "label": "I can define typed shared research state.",
        "step": 32
      },
      {
        "id": "reducer",
        "label": "I can configure a findings list reducer.",
        "step": 33
      },
      {
        "id": "nodes",
        "label": "I can return partial updates from actual named nodes.",
        "step": 40
      },
      {
        "id": "join",
        "label": "I can connect parallel branches and a waiting join.",
        "step": 46
      },
      {
        "id": "stream",
        "label": "I can capture real node updates and final values.",
        "step": 49
      },
      {
        "id": "parallel",
        "label": "I can explain why parallel plain writes fail.",
        "step": 73
      },
      {
        "id": "serial",
        "label": "I can explain serial list replacement without a reducer.",
        "step": 74
      },
      {
        "id": "test",
        "label": "I can execute actual graph and benchmark integrity tests.",
        "step": 75
      }
    ]
  }
};
