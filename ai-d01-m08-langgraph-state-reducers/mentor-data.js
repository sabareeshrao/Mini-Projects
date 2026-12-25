window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the repository",
    "overview": "Start in the root of your cloned Mini Projects repository. Keeping the same directory structure lets uv locate the already implemented grounded claim package.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the working directory."
      }
    ],
    "interview": {
      "question": "What does pwd report?",
      "answer": "The absolute path of the current working directory."
    }
  },
  "step:2": {
    "title": "Create a separate project",
    "overview": "With the repository root located, make a directory for the new lesson. Keep its source separate so the earlier projects remain intact and independently usable.",
    "lines": [
      {
        "code": "mkdir -p ai-d01-m08-langgraph-state-reducers/project",
        "explanation": "Creates the project directory and missing parent directories."
      }
    ],
    "interview": {
      "question": "Why use a separate project directory?",
      "answer": "It isolates the new application and keeps existing source unchanged."
    }
  },
  "step:3": {
    "title": "Enter the source directory",
    "overview": "The new directory now exists. Move into its project subdirectory so all subsequent relative paths, package commands and source edits affect only this mini-project.",
    "lines": [
      {
        "code": "cd ai-d01-m08-langgraph-state-reducers/project",
        "explanation": "Changes the current directory."
      }
    ],
    "interview": {
      "question": "What does cd change?",
      "answer": "The current working directory used by later commands."
    }
  },
  "step:4": {
    "title": "Check Python",
    "overview": "Before authoring any code, confirm that the Python interpreter matches the earlier modular Python lesson. The package declares Python 3.12 so the environment is reproducible.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Displays the installed Python version."
      }
    ],
    "interview": {
      "question": "Which Python series is required here?",
      "answer": "Python 3.12."
    }
  },
  "step:5": {
    "title": "Check uv",
    "overview": "The interpreter is ready. Next confirm uv is present because it resolves the dependency graph, creates an isolated environment and installs our previously verified local package.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Displays the uv version."
      }
    ],
    "interview": {
      "question": "What does uv manage?",
      "answer": "Python environments, dependencies, lockfiles and commands."
    }
  },
  "step:6": {
    "title": "Create the package folder",
    "overview": "Reuse the src layout from D01-M21 instead of writing another packaging tutorial. This directory will hold the new graph state, graph and entry point.",
    "lines": [
      {
        "code": "mkdir -p src/research_graph",
        "explanation": "Creates the nested application package directory."
      }
    ],
    "interview": {
      "question": "What belongs in the src directory?",
      "answer": "The importable application package."
    }
  },
  "step:7": {
    "title": "Create the test folder",
    "overview": "Keep tests separate from application code, as in the earlier Python projects. These files will verify both successful extraction and deliberate invalid response cases.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the tests directory."
      }
    ],
    "interview": {
      "question": "Why keep test files separate?",
      "answer": "It makes production code and behavioral checks easy to find independently."
    }
  },
  "step:8": {
    "title": "Inspect the starting folders",
    "overview": "The package and test directories are ready. List their names to confirm you are at the source root before adding the package metadata and source files.",
    "lines": [
      {
        "code": "ls",
        "explanation": "Lists directory entries."
      }
    ],
    "interview": {
      "question": "What does ls display?",
      "answer": "The names of entries in the current directory."
    }
  },
  "step:9": {
    "title": "Prepare frozen evaluation folder",
    "overview": "Before creating the graph, make a directory for the benchmark questions and their content digest. The eventual comparison must use the same questions without prompt tuning leakage.",
    "lines": [
      {
        "code": "mkdir -p evaluation",
        "explanation": "Creates the evaluation directory."
      }
    ],
    "interview": {
      "question": "Why freeze questions before graph implementation?",
      "answer": "It prevents selecting evaluation questions after seeing the new system behavior."
    }
  },
  "file:NOTES.md": {
    "title": "Create NOTES.md",
    "overview": "Create the baseline review file. First read the original single search implementation at its recorded revision and document its three limitations before designing the new graph.",
    "lines": [
      {
        "code": "touch NOTES.md",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create NOTES.md before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:11": {
    "title": "Record the original baseline provenance",
    "overview": "Identify the original upstream source by its immutable commit and blob hash, rather than referring to a potentially changing branch. This establishes an inspectable baseline.",
    "lines": [
      {
        "code": "# Baseline review (before graph design)",
        "explanation": "Titles the baseline review."
      },
      {
        "code": "Reviewed the original upstream [agent.py at d201504d3ca57106084de43f75b286c6e1078524](https://github.com/ashishpatel26/500-AI-Agents-Projects/blob/d201504d3ca57106084de43f75b286c6e1078524/agents/01-web-research-agent/agent.py), Git blob `5fd549eb41a8d23524658e4f7427d7db51475379`. The source is referenced, not copied or modified.",
        "explanation": "Records the pinned source URL and blob identity."
      }
    ],
    "interview": {
      "question": "Why record the original blob SHA?",
      "answer": "It identifies the exact source reviewed, even if the upstream main branch changes later."
    }
  },
  "step:12": {
    "title": "Document the three verified baseline gaps",
    "overview": "The original source calls search once, sends the results to synthesis without a citation validation node, and ends immediately. Record these three observed gaps before implementation.",
    "lines": [
      {
        "code": "1. **Single search:** `search_web` (lines 33–42) calls Tavily once for the entire query, then the graph connects search directly to synthesis (62–69).",
        "explanation": "Records the single search call."
      },
      {
        "code": "2. **No deterministic citation verification:** synthesis (45–59) forwards truncated search snippets to a model and returns its text. There is no node comparing returned citations to the retrieved URLs or passages.",
        "explanation": "Records absence of citation verification."
      },
      {
        "code": "3. **No deeper research loop:** its only graph path (62–69) is search → synthesize → END. There is no follow-up search, gap reflection, or branching.",
        "explanation": "Records the terminal linear path."
      }
    ],
    "interview": {
      "question": "What three gaps did the original baseline have?",
      "answer": "One search, no deterministic citation check, and no deeper research path."
    }
  },
  "step:13": {
    "title": "Define the scope and freeze protocol",
    "overview": "Explain the new lesson is a bounded reducer demonstration, not the full enhanced research agent. Freeze the later evaluation question set and distinguish pending baseline measurements.",
    "lines": [
      {
        "code": "This lesson introduces explicit typed shared state and independent branches with a reducer. Its graph is a bounded local demonstration, not a replacement for the full Day 01 deep-research agent. Planning, dynamic Send fan-out, reflection, numbered writing, verification and comparative measurements are later lessons. The upstream baseline needs model/search credentials and was inspected but **not executed**; recorded baseline metrics remain pending.",
        "explanation": "Limits the new lesson and marks measurements pending."
      },
      {
        "code": "## Benchmark freeze",
        "explanation": "Introduces benchmark freeze."
      },
      {
        "code": "Before implementing the new graph or tuning any prompts, freeze 15 questions across three domains in `evaluation/questions.json`. The SHA-256 digest is recorded in `evaluation/questions.sha256`. Keep the question set unchanged for the eventual baseline/enhanced comparison; run both against exactly the same questions and report actual measurements or pending. This lesson does not generate benchmark answers or claim measured quality, coverage, latency or cost.",
        "explanation": "Requires an unchanged question set and digest."
      }
    ],
    "interview": {
      "question": "Has the original external baseline actually been run?",
      "answer": "No. It was inspected at the pinned revision; live comparative measurements remain pending."
    }
  },
  "file:evaluation/questions.json": {
    "title": "Create evaluation/questions.json",
    "overview": "Create the benchmark data file before any graph design or prompt changes. The frozen collection will contain fifteen distinct research questions across three domains in equal proportions.",
    "lines": [
      {
        "code": "touch evaluation/questions.json",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create questions.json before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:15": {
    "title": "Freeze five technology questions",
    "overview": "Record balanced technology questions about vector indexes, retrieval augmentation, architecture, passkeys and edge models. These questions will later be presented unchanged to baseline and enhanced agent runs.",
    "lines": [
      {
        "code": "[",
        "explanation": "Opens the JSON array."
      },
      {
        "code": "{\"id\":\"T01\",\"domain\":\"technology\",\"question\":\"How do approximate nearest-neighbor indexes trade search latency, memory usage and recall?\"},",
        "explanation": "Adds the index tradeoff question."
      },
      {
        "code": "{\"id\":\"T02\",\"domain\":\"technology\",\"question\":\"When do retrieval-augmented generation systems improve factual accuracy, and where do they fail?\"},",
        "explanation": "Adds RAG benefits and failures."
      },
      {
        "code": "{\"id\":\"T03\",\"domain\":\"technology\",\"question\":\"What are the reliability trade-offs between microservices and a modular monolith for a small engineering team?\"},",
        "explanation": "Adds architecture reliability tradeoffs."
      },
      {
        "code": "{\"id\":\"T04\",\"domain\":\"technology\",\"question\":\"How do passkeys reduce phishing risk compared with passwords, and what adoption barriers remain?\"},",
        "explanation": "Adds passkey security and adoption."
      },
      {
        "code": "{\"id\":\"T05\",\"domain\":\"technology\",\"question\":\"What are the performance and privacy trade-offs of running small language models on edge devices?\"},",
        "explanation": "Adds edge model tradeoffs."
      }
    ],
    "interview": {
      "question": "How many technology questions are frozen?",
      "answer": "Five."
    }
  },
  "step:16": {
    "title": "Freeze five energy and environment questions",
    "overview": "Include questions on storage, heating, water and emissions, shade and packaging recovery. Each asks for evidence or tradeoffs rather than presupposing a favorable result.",
    "lines": [
      {
        "code": "{\"id\":\"E01\",\"domain\":\"energy_environment\",\"question\":\"What evidence compares grid-scale battery storage and pumped hydro for balancing renewable power?\"},",
        "explanation": "Adds storage technology comparison."
      },
      {
        "code": "{\"id\":\"E02\",\"domain\":\"energy_environment\",\"question\":\"How do heat pumps compare with gas heating in different climates and electricity mixes?\"},",
        "explanation": "Adds heating tradeoffs."
      },
      {
        "code": "{\"id\":\"E03\",\"domain\":\"energy_environment\",\"question\":\"What are the water-use and carbon-emission trade-offs of different electricity generation technologies?\"},",
        "explanation": "Adds electricity water and emission tradeoffs."
      },
      {
        "code": "{\"id\":\"E04\",\"domain\":\"energy_environment\",\"question\":\"How effective are urban tree canopies at reducing extreme heat, and what limits their impact?\"},",
        "explanation": "Adds urban tree heat effects."
      },
      {
        "code": "{\"id\":\"E05\",\"domain\":\"energy_environment\",\"question\":\"What benefits and limitations do deposit-return systems show for packaging recovery?\"},",
        "explanation": "Adds packaging recovery limitations."
      }
    ],
    "interview": {
      "question": "What is the second benchmark domain?",
      "answer": "Energy and environment."
    }
  },
  "step:17": {
    "title": "Freeze five education and work questions",
    "overview": "Complete the dataset with distinct learning and employment questions. The final array has five questions per domain, permitting a later comparison across varied research topics.",
    "lines": [
      {
        "code": "{\"id\":\"L01\",\"domain\":\"education_work\",\"question\":\"What evidence supports spaced practice compared with massed study for long-term retention?\"},",
        "explanation": "Adds spaced practice comparison."
      },
      {
        "code": "{\"id\":\"L02\",\"domain\":\"education_work\",\"question\":\"How do formative assessment methods affect learning outcomes across different educational settings?\"},",
        "explanation": "Adds formative assessment evidence."
      },
      {
        "code": "{\"id\":\"L03\",\"domain\":\"education_work\",\"question\":\"What does evidence show about remote and hybrid work effects on collaboration and productivity?\"},",
        "explanation": "Adds remote work outcomes."
      },
      {
        "code": "{\"id\":\"L04\",\"domain\":\"education_work\",\"question\":\"How effective are apprenticeship programs at improving employment outcomes, and what selection biases complicate measurement?\"},",
        "explanation": "Adds apprenticeship and selection bias."
      },
      {
        "code": "{\"id\":\"L05\",\"domain\":\"education_work\",\"question\":\"How do open educational resources affect textbook costs and student outcomes, and what evidence is inconclusive?\"}",
        "explanation": "Adds open resource effects."
      },
      {
        "code": "]",
        "explanation": "Closes the array."
      }
    ],
    "interview": {
      "question": "How many total research questions are frozen?",
      "answer": "Fifteen across three domains."
    }
  },
  "step:18": {
    "title": "Record dataset checksum",
    "overview": "Compute the digest from the exact saved question bytes and write the checksum file. The evaluation dataset and notes are committed separately before graph implementation.",
    "lines": [
      {
        "code": "sha256sum evaluation/questions.json | cut -d' ' -f1 > evaluation/questions.sha256",
        "explanation": "Computes and records the SHA-256 digest."
      }
    ],
    "interview": {
      "question": "What does the checksum protect?",
      "answer": "It detects any change to the exact frozen dataset bytes."
    }
  },
  "step:19": {
    "title": "Verify the frozen digest",
    "overview": "Read back the recorded SHA-256 digest. Later tests will compare it against both the current question file and this original fixed value to catch accidental edits.",
    "lines": [
      {
        "code": "cat evaluation/questions.sha256",
        "explanation": "Prints the stored digest."
      }
    ],
    "interview": {
      "question": "What does a changed checksum mean?",
      "answer": "The frozen question file has changed and must not be silently replaced."
    }
  },
  "step:20": {
    "title": "Verify pre-implementation freeze commit",
    "overview": "The baseline review, question dataset and checksum were saved to a separate repository commit before graph source was authored. The graph lesson can now proceed without changing them.",
    "lines": [
      {
        "code": "git show --stat 4aeb2a60289cfc989748abc0ab5caf1f562cc12e",
        "explanation": "Shows the pinned benchmark freeze commit."
      }
    ],
    "interview": {
      "question": "Why preserve a separate freeze commit?",
      "answer": "It establishes that the benchmark was recorded before creating the new graph implementation."
    }
  },
  "file:pyproject.toml": {
    "title": "Create pyproject.toml",
    "overview": "Create the installable package metadata. We will use the actual LangGraph library with the earlier grounded claim package and keep all dependent source paths intact.",
    "lines": [
      {
        "code": "touch pyproject.toml",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create pyproject.toml before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:22": {
    "title": "Pin the build backend",
    "overview": "Reuse the pinned setuptools backend from previous lessons to build the new graph package consistently. The graph runtime will be provided by an explicit dependency.",
    "lines": [
      {
        "code": "[build-system]",
        "explanation": "Begins build-system configuration."
      },
      {
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins setuptools."
      },
      {
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects setuptools build backend."
      }
    ],
    "interview": {
      "question": "Which dependency builds the package?",
      "answer": "The pinned setuptools build backend."
    }
  },
  "step:23": {
    "title": "Declare LangGraph and the prior Finding package",
    "overview": "Name the new installable package, specify Python 3.12, and pin the actual LangGraph runtime plus the previously implemented grounded claim application providing typed Finding records.",
    "lines": [
      {
        "code": "[project]",
        "explanation": "Begins package metadata."
      },
      {
        "code": "name = \"langgraph-state-reducers\"",
        "explanation": "Names the graph package."
      },
      {
        "code": "version = \"0.1.0\"",
        "explanation": "Sets its release."
      },
      {
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Restricts the interpreter."
      },
      {
        "code": "dependencies = [\"langgraph==1.0.5\", \"grounded-claim-extraction==0.1.0\"]",
        "explanation": "Pins real LangGraph and prior extraction package."
      }
    ],
    "interview": {
      "question": "Which graph runtime version is used?",
      "answer": "LangGraph 1.0.5."
    }
  },
  "step:24": {
    "title": "Register the graph command",
    "overview": "Expose an installed console command that selects the graph comparison mode. Configure setuptools to discover packages under src so the real graph can be imported and tested.",
    "lines": [
      {
        "code": "[project.scripts]",
        "explanation": "Begins script configuration."
      },
      {
        "code": "research-graph = \"research_graph.cli:main\"",
        "explanation": "Registers the console command."
      },
      {
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Begins source discovery settings."
      },
      {
        "code": "where = [\"src\"]",
        "explanation": "Points discovery at src."
      }
    ],
    "interview": {
      "question": "Which function is registered as the console entry point?",
      "answer": "research_graph.cli:main."
    }
  },
  "step:25": {
    "title": "Locate the earlier installed source packages",
    "overview": "Configure uv with actual local sources for grounded claims and its transitive dependencies. This preserves prior package implementations and makes the exact Finding contract available.",
    "lines": [
      {
        "code": "[tool.uv.sources]",
        "explanation": "Begins uv source mapping."
      },
      {
        "code": "grounded-claim-extraction = { path = \"../../ai-d01-m07-grounded-claim-extraction/project\" }",
        "explanation": "Locates grounded claims."
      },
      {
        "code": "structured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }",
        "explanation": "Locates structured output."
      },
      {
        "code": "search-evidence-store = { path = \"../../ai-d01-m06-search-evidence-store/project\" }",
        "explanation": "Locates the evidence registry."
      },
      {
        "code": "prompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }",
        "explanation": "Locates message controls."
      },
      {
        "code": "web-search-tool = { path = \"../../ai-d01-m03-web-search-tool/project\" }",
        "explanation": "Locates the search tool."
      },
      {
        "code": "http-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }",
        "explanation": "Locates the HTTP client."
      },
      {
        "code": "source-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }",
        "explanation": "Locates the typed source catalog."
      }
    ],
    "interview": {
      "question": "Why are earlier local transitive dependencies listed?",
      "answer": "They must resolve from the repository checkout instead of unrelated packages with the same names."
    }
  },
  "step:26": {
    "title": "Pin the graph test framework",
    "overview": "Add the dev dependency group with the tested pytest version. Graph behavior, benchmark integrity and reference state fields will all be checked using normal automated tests.",
    "lines": [
      {
        "code": "[dependency-groups]",
        "explanation": "Begins dev dependency group."
      },
      {
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins pytest."
      }
    ],
    "interview": {
      "question": "Why declare pytest separately?",
      "answer": "The test runner is required for verification, not for ordinary application execution."
    }
  },
  "step:27": {
    "title": "Inspect the package metadata",
    "overview": "Read the completed metadata to verify the exact LangGraph version, command name and local prerequisite paths. The new source files can now import the intended libraries.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Prints metadata."
      }
    ],
    "interview": {
      "question": "What does cat display here?",
      "answer": "The actual saved package metadata."
    }
  },
  "file:src/research_graph/__init__.py": {
    "title": "Create src/research_graph/__init__.py",
    "overview": "Create a package initializer after defining metadata and dependencies. The initializer exposes the release without starting the graph, opening a network connection or generating research outputs.",
    "lines": [
      {
        "code": "touch src/research_graph/__init__.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create __init__.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:29": {
    "title": "Set the package release",
    "overview": "Declare the initial package version matching the project metadata. Importing the package can now identify this release without executing the graph or touching benchmark data.",
    "lines": [
      {
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Sets the package release version."
      }
    ],
    "interview": {
      "question": "Does importing the initializer execute nodes?",
      "answer": "No."
    }
  },
  "file:src/research_graph/state.py": {
    "title": "Create src/research_graph/state.py",
    "overview": "Create the shared state module. This lesson extends the earlier typed record work by introducing a LangGraph reducer annotation, not by teaching Python type syntax again.",
    "lines": [
      {
        "code": "touch src/research_graph/state.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create state.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:31": {
    "title": "Import reducer and earlier Finding model",
    "overview": "Import operator.add and the type annotation tools for the shared state schema. Reuse the actual prior strict Finding model rather than creating a new incompatible research record.",
    "lines": [
      {
        "code": "from operator import add",
        "explanation": "Imports the real addition reducer."
      },
      {
        "code": "from typing import Annotated, TypedDict",
        "explanation": "Imports Annotated and TypedDict."
      },
      {
        "code": "from grounded_claims.extract import Finding",
        "explanation": "Imports the earlier Finding model."
      }
    ],
    "interview": {
      "question": "What does operator.add do for two lists?",
      "answer": "It concatenates their elements into a new list."
    }
  },
  "step:32": {
    "title": "Define the shared workbook state fields",
    "overview": "Declare the six scalar or collection fields common to both comparison graphs. These fields represent the question, planned subtasks, sources, current round, report and verdict.",
    "lines": [
      {
        "code": "class ResearchFields(TypedDict):",
        "explanation": "Declares the shared typed state."
      },
      {
        "code": "question: str",
        "explanation": "Stores the original question."
      },
      {
        "code": "sub_questions: list[str]",
        "explanation": "Stores planned sub-questions."
      },
      {
        "code": "sources: dict[str, str]",
        "explanation": "Stores source URLs and titles."
      },
      {
        "code": "round: int",
        "explanation": "Stores the round counter."
      },
      {
        "code": "report: str",
        "explanation": "Stores the report text."
      },
      {
        "code": "verdict: str",
        "explanation": "Stores the graph verdict."
      }
    ],
    "interview": {
      "question": "Which shared field holds source URLs and titles?",
      "answer": "sources, a dictionary from URL to title."
    }
  },
  "step:33": {
    "title": "Attach list concatenation to findings",
    "overview": "Define the primary research state by extending the shared fields with a list of prior Finding records. Annotate the channel with operator.add so independent updates can accumulate.",
    "lines": [
      {
        "code": "class ResearchState(ResearchFields):",
        "explanation": "Defines the reducer state schema."
      },
      {
        "code": "findings: Annotated[list[Finding], add]",
        "explanation": "Associates the findings list with add."
      }
    ],
    "interview": {
      "question": "What reducer combines findings updates?",
      "answer": "operator.add, which concatenates the supplied lists."
    }
  },
  "step:34": {
    "title": "Define the comparison state without reducer",
    "overview": "Introduce a second state schema with the same shared fields but an ordinary findings list. It provides a controlled comparison with default replacement and concurrent write rejection.",
    "lines": [
      {
        "code": "class NoReducerState(ResearchFields):",
        "explanation": "Defines the ordinary state schema."
      },
      {
        "code": "findings: list[Finding]",
        "explanation": "Declares a plain findings list."
      }
    ],
    "interview": {
      "question": "What is different in the comparison schema?",
      "answer": "Its findings field has no reducer annotation."
    }
  },
  "step:35": {
    "title": "Create a fresh initialized research state",
    "overview": "Validate a nonempty question, then return all seven initialized workbook fields. Empty lists and dictionaries are newly allocated for each invocation so different runs cannot accidentally share state.",
    "lines": [
      {
        "code": "def initial_state(question: str) -> ResearchState:",
        "explanation": "Defines the initial state builder."
      },
      {
        "code": "if not isinstance(question, str) or not question.strip():",
        "explanation": "Checks question type and nonblank text."
      },
      {
        "code": "raise ValueError(\"invalid_question\")",
        "explanation": "Rejects invalid input."
      },
      {
        "code": "return {\"question\": question, \"sub_questions\": [], \"findings\": [],",
        "explanation": "Initializes question, subtasks and findings."
      },
      {
        "code": "\"sources\": {}, \"round\": 0, \"report\": \"\", \"verdict\": \"pending\"}",
        "explanation": "Initializes sources, round, report and verdict."
      }
    ],
    "interview": {
      "question": "What are the initial round and verdict?",
      "answer": "Zero and pending."
    }
  },
  "file:src/research_graph/graph.py": {
    "title": "Create src/research_graph/graph.py",
    "overview": "Create the graph construction and execution module. Its fixture nodes will produce actual typed findings and partial updates, joined by LangGraph before the final summary node.",
    "lines": [
      {
        "code": "touch src/research_graph/graph.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create graph.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:37": {
    "title": "Import the actual graph and precedent contracts",
    "overview": "Bring in real LangGraph graph boundaries and error type, the earlier Finding and fixtures, the existing SourceRecord, and both typed state schemas for actual comparisons.",
    "lines": [
      {
        "code": "from typing import Literal",
        "explanation": "Imports literal mode typing."
      },
      {
        "code": "from langgraph.errors import InvalidUpdateError",
        "explanation": "Imports the actual concurrent-update error."
      },
      {
        "code": "from langgraph.graph import END, START, StateGraph",
        "explanation": "Imports real graph and boundary symbols."
      },
      {
        "code": "from grounded_claims.extract import Finding",
        "explanation": "Imports the prior finding model."
      },
      {
        "code": "from grounded_claims.fixture import HITS, QUESTION",
        "explanation": "Imports prior example passages and question."
      },
      {
        "code": "from source_catalog.records import SourceRecord",
        "explanation": "Imports the earlier typed source record."
      },
      {
        "code": "from .state import NoReducerState, ResearchState, initial_state",
        "explanation": "Imports both state schemas and initializer."
      }
    ],
    "interview": {
      "question": "Why import InvalidUpdateError?",
      "answer": "The no-reducer parallel graph must demonstrate the actual runtime rejection, not a simulated error."
    }
  },
  "step:38": {
    "title": "Select graph modes and two fixture questions",
    "overview": "Declare the three supported graph variants and two fixed sub questions for the documented fixture. The later planning lesson will introduce dynamic question generation separately.",
    "lines": [
      {
        "code": "Mode = Literal[\"reducer\", \"parallel-plain\", \"serial-plain\"]",
        "explanation": "Defines mode names."
      },
      {
        "code": "SUB_QUESTIONS = (\"What material does RAG retrieve?\", \"Where do retrieved passages come from?\")",
        "explanation": "Defines fixed sub-questions."
      }
    ],
    "interview": {
      "question": "Which three graph modes are supported?",
      "answer": "reducer, parallel-plain, and serial-plain."
    }
  },
  "step:39": {
    "title": "Build the deterministic prepare node",
    "overview": "This node accepts only the familiar RAG fixture question. Return a partial update containing the two fixed sub questions without resetting findings, sources or other state fields.",
    "lines": [
      {
        "code": "def prepare(state: ResearchState) -> dict:",
        "explanation": "Declares the prepare node."
      },
      {
        "code": "if state[\"question\"] != QUESTION:",
        "explanation": "Checks the supported fixture topic."
      },
      {
        "code": "raise ValueError(\"unsupported_fixture_question\")",
        "explanation": "Rejects other questions explicitly."
      },
      {
        "code": "return {\"sub_questions\": list(SUB_QUESTIONS)}",
        "explanation": "Returns two fixed sub-questions."
      }
    ],
    "interview": {
      "question": "Why return only sub_questions?",
      "answer": "LangGraph integrates the partial update into shared state; the node need not rewrite unrelated fields."
    }
  },
  "step:40": {
    "title": "Return the first independent Finding list",
    "overview": "Define the documents research node using the first actual prior fixture hit. Construct the existing Finding model with its assigned sub question and unchanged supplied snippet and URL.",
    "lines": [
      {
        "code": "def research_documents(state: ResearchState) -> dict:",
        "explanation": "Declares the documents node."
      },
      {
        "code": "hit = HITS[0]",
        "explanation": "Reads the earlier first hit."
      },
      {
        "code": "return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][0],",
        "explanation": "Begins the partial findings update."
      },
      {
        "code": "claim=hit.snippet, url=hit.url,",
        "explanation": "Copies claim and URL."
      },
      {
        "code": "supporting_snippet=hit.snippet)]}",
        "explanation": "Includes exact snippet and closes the update."
      }
    ],
    "interview": {
      "question": "Why return a list with one Finding?",
      "answer": "The reducer combines independent lists, preserving each branch contribution."
    }
  },
  "step:41": {
    "title": "Return the second independent Finding list",
    "overview": "Define a second research node reading the other earlier fixture passage. Its partial update writes the same findings channel, demonstrating why independent contributions need a reducer.",
    "lines": [
      {
        "code": "def research_context(state: ResearchState) -> dict:",
        "explanation": "Declares the context node."
      },
      {
        "code": "hit = HITS[1]",
        "explanation": "Reads the prior second hit."
      },
      {
        "code": "return {\"findings\": [Finding(sub_question=state[\"sub_questions\"][1],",
        "explanation": "Begins a second independent findings update."
      },
      {
        "code": "claim=hit.snippet, url=hit.url,",
        "explanation": "Copies claim and URL."
      },
      {
        "code": "supporting_snippet=hit.snippet)]}",
        "explanation": "Includes the exact snippet."
      }
    ],
    "interview": {
      "question": "Which state channel do both branch nodes write?",
      "answer": "findings."
    }
  },
  "step:42": {
    "title": "Summarize the merged state and sources",
    "overview": "Use the earlier typed SourceRecord to build a fixture source catalog. Derive source titles from the findings actually retained, then write the report, round and completed verdict.",
    "lines": [
      {
        "code": "def summarize(state: ResearchState) -> dict:",
        "explanation": "Declares the join node."
      },
      {
        "code": "catalog = {hit.url: SourceRecord(str(i), hit.title, (), hit.url)",
        "explanation": "Begins typed source records."
      },
      {
        "code": "for i, hit in enumerate(HITS, start=1)}",
        "explanation": "Indexes the two prior fixture hits."
      },
      {
        "code": "sources = {finding.url: catalog[finding.url].title for finding in state[\"findings\"]}",
        "explanation": "Builds the source map from retained findings."
      },
      {
        "code": "count = len(state[\"findings\"])",
        "explanation": "Counts retained findings."
      },
      {
        "code": "return {\"sources\": sources, \"round\": 1, \"report\": f\"Fixture retained {count} findings.\",",
        "explanation": "Writes the source map, round and report."
      },
      {
        "code": "\"verdict\": \"merged\" if count == 2 else \"incomplete\"}",
        "explanation": "Sets merged or incomplete verdict."
      }
    ],
    "interview": {
      "question": "What verdict indicates that both branches survived?",
      "answer": "merged, when the final list contains two findings."
    }
  },
  "step:43": {
    "title": "Compile using the selected state schema",
    "overview": "Validate the requested graph mode and select either the annotated reducer state or the ordinary comparison state. Initialize an actual LangGraph StateGraph instance with that schema.",
    "lines": [
      {
        "code": "def build_graph(mode: Mode = \"reducer\"):",
        "explanation": "Declares the factory."
      },
      {
        "code": "if mode not in (\"reducer\", \"parallel-plain\", \"serial-plain\"):",
        "explanation": "Checks supported graph mode."
      },
      {
        "code": "raise ValueError(\"invalid_graph_mode\")",
        "explanation": "Rejects unsupported modes."
      },
      {
        "code": "schema = ResearchState if mode == \"reducer\" else NoReducerState",
        "explanation": "Chooses the appropriate state schema."
      },
      {
        "code": "builder = StateGraph(schema)",
        "explanation": "Instantiates actual StateGraph."
      }
    ],
    "interview": {
      "question": "Which schema is used in the two comparison modes?",
      "answer": "NoReducerState, whose findings list has no reducer."
    }
  },
  "step:44": {
    "title": "Register four actual named nodes",
    "overview": "Register the prepare, two research and summarize nodes with the selected input schema. Explicit schemas prevent the reducer variant from being inadvertently inferred in the plain comparison graph.",
    "lines": [
      {
        "code": "builder.add_node(\"prepare\", prepare, input_schema=schema)",
        "explanation": "Registers prepare."
      },
      {
        "code": "builder.add_node(\"research_documents\", research_documents, input_schema=schema)",
        "explanation": "Registers documents research."
      },
      {
        "code": "builder.add_node(\"research_context\", research_context, input_schema=schema)",
        "explanation": "Registers context research."
      },
      {
        "code": "builder.add_node(\"summarize\", summarize, input_schema=schema)",
        "explanation": "Registers summarize."
      }
    ],
    "interview": {
      "question": "Why explicitly pass input_schema for every node?",
      "answer": "The same functions run under both schemas without accidental reducer-channel inference."
    }
  },
  "step:45": {
    "title": "Connect START and the serial comparison path",
    "overview": "Start with prepare and connect the first researcher. In serial comparison mode, run the second researcher after the first and summarize after the second update replaces it.",
    "lines": [
      {
        "code": "builder.add_edge(START, \"prepare\")",
        "explanation": "Connects START to prepare."
      },
      {
        "code": "builder.add_edge(\"prepare\", \"research_documents\")",
        "explanation": "Connects prepare to the first researcher."
      },
      {
        "code": "if mode == \"serial-plain\":",
        "explanation": "Selects serial comparison routing."
      },
      {
        "code": "builder.add_edge(\"research_documents\", \"research_context\")",
        "explanation": "Connects the first researcher to the second."
      },
      {
        "code": "builder.add_edge(\"research_context\", \"summarize\")",
        "explanation": "Connects the second to summarize."
      }
    ],
    "interview": {
      "question": "What happens to the first findings list in the serial plain graph?",
      "answer": "The second list replaces it under the default ordinary state channel behavior."
    }
  },
  "step:46": {
    "title": "Connect parallel branches and a waiting join",
    "overview": "For the two parallel modes, connect prepare to the other researcher and require both nodes before summarize. Finish with an explicit END edge and compile the graph.",
    "lines": [
      {
        "code": "else:",
        "explanation": "Selects parallel routing."
      },
      {
        "code": "builder.add_edge(\"prepare\", \"research_context\")",
        "explanation": "Connects prepare to the other researcher."
      },
      {
        "code": "builder.add_edge([\"research_documents\", \"research_context\"], \"summarize\")",
        "explanation": "Adds a join waiting for both branches."
      },
      {
        "code": "builder.add_edge(\"summarize\", END)",
        "explanation": "Connects summarize to END."
      },
      {
        "code": "return builder.compile()",
        "explanation": "Compiles the actual LangGraph."
      }
    ],
    "interview": {
      "question": "Why use a list of source nodes for the join edge?",
      "answer": "The summary should run after both research branches have completed."
    }
  },
  "step:47": {
    "title": "Serialize actual state records for display",
    "overview": "Define a recursive conversion for Pydantic Finding values, lists and dictionaries. This preserves the actual streamed state contents while making the captured results suitable for JSON output.",
    "lines": [
      {
        "code": "def json_ready(value):",
        "explanation": "Declares the conversion helper."
      },
      {
        "code": "if isinstance(value, Finding):",
        "explanation": "Recognizes prior Finding values."
      },
      {
        "code": "return value.model_dump()",
        "explanation": "Serializes a Pydantic record."
      },
      {
        "code": "if isinstance(value, list):",
        "explanation": "Recognizes lists."
      },
      {
        "code": "return [json_ready(item) for item in value]",
        "explanation": "Recursively converts list elements."
      },
      {
        "code": "if isinstance(value, dict):",
        "explanation": "Recognizes dictionaries."
      },
      {
        "code": "return {key: json_ready(item) for key, item in value.items()}",
        "explanation": "Recursively converts dictionary values."
      },
      {
        "code": "return value",
        "explanation": "Returns ordinary values unchanged."
      }
    ],
    "interview": {
      "question": "Why call model_dump on an actual Finding?",
      "answer": "It converts the existing typed record into structured JSON-ready data without inventing any fields."
    }
  },
  "step:48": {
    "title": "Execute the real graph with a finite stream",
    "overview": "Build the selected graph, prepare an event list, and begin streaming both node updates and complete values. Use a recursion limit of eight as a safety boundary.",
    "lines": [
      {
        "code": "def run_graph(mode: Mode = \"reducer\", question: str = QUESTION) -> dict:",
        "explanation": "Declares the runner."
      },
      {
        "code": "graph = build_graph(mode)",
        "explanation": "Builds the selected graph."
      },
      {
        "code": "events = []",
        "explanation": "Initializes event storage."
      },
      {
        "code": "final_state = None",
        "explanation": "Initializes final state storage."
      },
      {
        "code": "try:",
        "explanation": "Starts controlled execution."
      },
      {
        "code": "for kind, payload in graph.stream(initial_state(question),",
        "explanation": "Invokes real graph.stream with fresh state."
      },
      {
        "code": "config={\"recursion_limit\": 8},",
        "explanation": "Sets the recursion limit."
      },
      {
        "code": "stream_mode=[\"updates\", \"values\"]):",
        "explanation": "Requests updates and values."
      }
    ],
    "interview": {
      "question": "Which two stream modes does this demonstration use?",
      "answer": "updates for named node output and values for complete state snapshots."
    }
  },
  "step:49": {
    "title": "Capture named node updates and state values",
    "overview": "For each streamed update, retain its actual node identity and partial state write. For values events, replace the final snapshot with the most recent complete graph state.",
    "lines": [
      {
        "code": "if kind == \"updates\":",
        "explanation": "Checks for node update events."
      },
      {
        "code": "for node, update in payload.items():",
        "explanation": "Iterates the node and update payload."
      },
      {
        "code": "events.append({\"node\": node, \"update\": json_ready(update)})",
        "explanation": "Records JSON-ready actual node output."
      },
      {
        "code": "else:",
        "explanation": "Selects whole-state values events."
      },
      {
        "code": "final_state = json_ready(payload)",
        "explanation": "Retains the actual latest complete state."
      }
    ],
    "interview": {
      "question": "Does the update stream itself prove a value was committed?",
      "answer": "No. A parallel write may be observed before the runtime rejects the actual state merge."
    }
  },
  "step:50": {
    "title": "Report actual concurrent failure or completed state",
    "overview": "Catch only the expected actual concurrent update error for the no reducer parallel comparison. Require a nonpending final state before returning completed execution with the observed events.",
    "lines": [
      {
        "code": "except InvalidUpdateError:",
        "explanation": "Catches the actual LangGraph error."
      },
      {
        "code": "if mode != \"parallel-plain\":",
        "explanation": "Checks expected comparison mode."
      },
      {
        "code": "raise",
        "explanation": "Reraises unexpected errors."
      },
      {
        "code": "return {\"status\": \"concurrent_update_rejected\", \"events\": events}",
        "explanation": "Returns explicit rejected status."
      },
      {
        "code": "if final_state is None or final_state[\"verdict\"] == \"pending\":",
        "explanation": "Checks a completed final state."
      },
      {
        "code": "raise RuntimeError(\"graph_did_not_finish\")",
        "explanation": "Rejects premature termination."
      },
      {
        "code": "return {\"status\": \"completed\", \"events\": events, \"state\": final_state}",
        "explanation": "Returns actual completed state and events."
      }
    ],
    "interview": {
      "question": "What is returned for the parallel graph without a reducer?",
      "answer": "A concurrent_update_rejected status and observed updates, without a claim of committed final state."
    }
  },
  "file:src/research_graph/cli.py": {
    "title": "Create src/research_graph/cli.py",
    "overview": "Create the shell interface for three actual graph modes. The command will display named event updates, final state when available and the controlled parallel comparison failure.",
    "lines": [
      {
        "code": "touch src/research_graph/cli.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create cli.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:52": {
    "title": "Import shell and graph interfaces",
    "overview": "Use the standard argument parser and JSON tools alongside the actual graph runner. The command should select a comparison mode without replacing implementation with a canned report.",
    "lines": [
      {
        "code": "import argparse",
        "explanation": "Imports argument parsing."
      },
      {
        "code": "import json",
        "explanation": "Imports JSON serialization."
      },
      {
        "code": "from .graph import run_graph",
        "explanation": "Imports the actual graph runner."
      }
    ],
    "interview": {
      "question": "Which function supplies the command results?",
      "answer": "run_graph from the actual graph implementation."
    }
  },
  "step:53": {
    "title": "Select and execute a graph mode",
    "overview": "Define the command entry point with the three supported comparison arguments and default reducer mode. Parse the selection and invoke the real compiled graph runner once.",
    "lines": [
      {
        "code": "def main(argv: list[str] | None = None) -> int:",
        "explanation": "Defines the CLI entry point."
      },
      {
        "code": "parser = argparse.ArgumentParser(description=\"Offline LangGraph reducer demonstration\")",
        "explanation": "Creates the parser."
      },
      {
        "code": "parser.add_argument(\"--mode\", choices=(\"reducer\", \"parallel-plain\", \"serial-plain\"),",
        "explanation": "Lists supported graph modes."
      },
      {
        "code": "default=\"reducer\")",
        "explanation": "Sets the default reducer mode."
      },
      {
        "code": "args = parser.parse_args(argv)",
        "explanation": "Parses arguments."
      },
      {
        "code": "report = run_graph(args.mode)",
        "explanation": "Executes the selected graph."
      }
    ],
    "interview": {
      "question": "Which mode is selected by default?",
      "answer": "reducer."
    }
  },
  "step:54": {
    "title": "Print the observed result and correct exit status",
    "overview": "Serialize the actual graph report to JSON with an explicit offline fixture label. Return zero for a completed graph or one for the actual concurrent write rejection.",
    "lines": [
      {
        "code": "print(json.dumps({\"mode\": args.mode, \"data\": \"OFFLINE FIXTURE\", **report},",
        "explanation": "Starts labeled JSON output."
      },
      {
        "code": "ensure_ascii=False, indent=2))",
        "explanation": "Formats the actual result."
      },
      {
        "code": "return 0 if report[\"status\"] == \"completed\" else 1",
        "explanation": "Returns status-dependent exit code."
      }
    ],
    "interview": {
      "question": "Why does parallel-plain return exit one?",
      "answer": "The real runtime rejected the competing ordinary channel writes."
    }
  },
  "file:tests/test_graph.py": {
    "title": "Create tests/test_graph.py",
    "overview": "Create the automated verification suite for the actual LangGraph runtime, typed state contract, observed execution, reducer behavior, exact earlier Finding model and frozen benchmark integrity.",
    "lines": [
      {
        "code": "touch tests/test_graph.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create test_graph.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:56": {
    "title": "Import real test and benchmark utilities",
    "overview": "Bring in hashing, JSON, path and type inspection tools for the frozen dataset and state contract. Import pytest, the actual LangGraph exception and earlier fixture records.",
    "lines": [
      {
        "code": "import hashlib",
        "explanation": "Imports SHA-256 hashing."
      },
      {
        "code": "import json",
        "explanation": "Imports JSON decoding."
      },
      {
        "code": "from collections import Counter",
        "explanation": "Imports counting by domain."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem paths."
      },
      {
        "code": "from typing import get_type_hints",
        "explanation": "Imports annotation introspection."
      },
      {
        "code": "import pytest",
        "explanation": "Imports pytest."
      },
      {
        "code": "from langgraph.errors import InvalidUpdateError",
        "explanation": "Imports the actual graph error."
      }
    ],
    "interview": {
      "question": "Why import the actual InvalidUpdateError?",
      "answer": "Tests should assert the real graph runtime raises it rather than hardcoding a mock failure."
    }
  },
  "step:57": {
    "title": "Import the actual application test targets",
    "overview": "Bring in the previous Finding and examples along with actual graph builders and state schema. Tests will directly compare returned typed records, source values and streamed events.",
    "lines": [
      {
        "code": "from grounded_claims.extract import Finding",
        "explanation": "Imports the previous Finding."
      },
      {
        "code": "from grounded_claims.fixture import HITS, QUESTION",
        "explanation": "Imports the earlier fixture data."
      },
      {
        "code": "from research_graph.graph import build_graph, run_graph, SUB_QUESTIONS",
        "explanation": "Imports real graph construction and execution."
      },
      {
        "code": "from research_graph.state import ResearchState, initial_state",
        "explanation": "Imports the state schema and initializer."
      }
    ],
    "interview": {
      "question": "Which graph functions are imported for testing?",
      "answer": "build_graph and run_graph."
    }
  },
  "step:58": {
    "title": "Verify the seven workbook state fields",
    "overview": "Initialize a new research state from the fixture question. Check all seven required fields, empty findings, initial round, pending verdict and presence of the reducer annotation.",
    "lines": [
      {
        "code": "def test_initial_state_contract():",
        "explanation": "Defines the state contract test."
      },
      {
        "code": "state = initial_state(QUESTION)",
        "explanation": "Creates initialized state."
      },
      {
        "code": "assert set(state) == {\"question\", \"sub_questions\", \"findings\", \"sources\",",
        "explanation": "Checks the first group of state fields."
      },
      {
        "code": "\"round\", \"report\", \"verdict\"}",
        "explanation": "Finishes checking exact seven field names."
      },
      {
        "code": "assert state[\"findings\"] == [] and state[\"round\"] == 0",
        "explanation": "Checks empty findings and zero round."
      },
      {
        "code": "assert state[\"verdict\"] == \"pending\"",
        "explanation": "Checks pending verdict."
      },
      {
        "code": "assert \"Annotated\" in str(get_type_hints(ResearchState, include_extras=True)[\"findings\"])",
        "explanation": "Inspects Annotated reducer metadata."
      }
    ],
    "interview": {
      "question": "Why inspect the typed annotation with extras?",
      "answer": "Annotated contains the reducer metadata that LangGraph uses for the channel."
    }
  },
  "step:59": {
    "title": "Execute the actual reducer graph",
    "overview": "Build and invoke the actual reducer graph with the fixture question and recursion cap. Assert both retained findings are instances of the earlier Finding model with source URLs intact.",
    "lines": [
      {
        "code": "def test_actual_langgraph_reducer():",
        "explanation": "Declares the reducer behavior test."
      },
      {
        "code": "result = build_graph().invoke(initial_state(QUESTION), config={\"recursion_limit\": 8})",
        "explanation": "Invokes the compiled graph."
      },
      {
        "code": "assert len(result[\"findings\"]) == 2",
        "explanation": "Checks two retained findings."
      },
      {
        "code": "assert all(isinstance(item, Finding) for item in result[\"findings\"])",
        "explanation": "Verifies the actual prior type."
      },
      {
        "code": "assert {item.url for item in result[\"findings\"]} == {hit.url for hit in HITS}",
        "explanation": "Checks the URL set."
      },
      {
        "code": "assert result[\"verdict\"] == \"merged\" and result[\"round\"] == 1",
        "explanation": "Checks merged verdict and one round."
      },
      {
        "code": "assert result[\"sources\"] == {hit.url: hit.title for hit in HITS}",
        "explanation": "Checks exact source URL/title mapping."
      }
    ],
    "interview": {
      "question": "How many actual Finding instances must the reducer retain?",
      "answer": "Two, one from each branch."
    }
  },
  "step:60": {
    "title": "Verify the actual concurrent write error",
    "overview": "Run the no reducer parallel graph directly and expect the real LangGraph InvalidUpdateError. Also exercise the public runner to confirm its classified error status.",
    "lines": [
      {
        "code": "def test_actual_parallel_no_reducer_is_rejected():",
        "explanation": "Defines the error test."
      },
      {
        "code": "with pytest.raises(InvalidUpdateError):",
        "explanation": "Expects the real exception type."
      },
      {
        "code": "build_graph(\"parallel-plain\").invoke(initial_state(QUESTION))",
        "explanation": "Invokes actual no-reducer graph."
      },
      {
        "code": "assert run_graph(\"parallel-plain\")[\"status\"] == \"concurrent_update_rejected\"",
        "explanation": "Checks the runner reports rejection."
      }
    ],
    "interview": {
      "question": "What actually happens for simultaneous ordinary list updates?",
      "answer": "The runtime rejects the concurrent update rather than silently pretending both lists were merged."
    }
  },
  "step:61": {
    "title": "Demonstrate sequential replacement without a reducer",
    "overview": "Run the serial comparison through the production runner. Check node order, final findings count, second branch source and incomplete verdict to prove the first update was replaced.",
    "lines": [
      {
        "code": "def test_serial_no_reducer_overwrites():",
        "explanation": "Defines the serial comparison test."
      },
      {
        "code": "result = run_graph(\"serial-plain\")",
        "explanation": "Runs the serial graph."
      },
      {
        "code": "assert result[\"status\"] == \"completed\"",
        "explanation": "Checks graph completion."
      },
      {
        "code": "assert [event[\"node\"] for event in result[\"events\"]] == [",
        "explanation": "Begins exact event sequence assertion."
      },
      {
        "code": "\"prepare\", \"research_documents\", \"research_context\", \"summarize\"]",
        "explanation": "Specifies the four expected events."
      },
      {
        "code": "assert len(result[\"state\"][\"findings\"]) == 1",
        "explanation": "Checks one retained finding."
      },
      {
        "code": "assert result[\"state\"][\"findings\"][0][\"url\"] == HITS[1].url",
        "explanation": "Checks the second hit URL."
      },
      {
        "code": "assert result[\"state\"][\"verdict\"] == \"incomplete\"",
        "explanation": "Checks incomplete verdict."
      }
    ],
    "interview": {
      "question": "How many findings survive serial writes without a reducer?",
      "answer": "One; the second branch updates the ordinary findings channel last."
    }
  },
  "step:62": {
    "title": "Check actual branch event membership and join",
    "overview": "Inspect events emitted by the real stream. Verify prepare first, summarize last and both researchers between, irrespective of parallel delivery order, with one finding in each update.",
    "lines": [
      {
        "code": "def test_actual_stream_and_join():",
        "explanation": "Declares the stream test."
      },
      {
        "code": "result = run_graph()",
        "explanation": "Runs the actual reducer graph."
      },
      {
        "code": "nodes = [event[\"node\"] for event in result[\"events\"]]",
        "explanation": "Extracts observed node names."
      },
      {
        "code": "assert nodes[0] == \"prepare\" and nodes[-1] == \"summarize\"",
        "explanation": "Checks first and last events."
      },
      {
        "code": "assert set(nodes[1:3]) == {\"research_documents\", \"research_context\"}",
        "explanation": "Checks membership of both branch events."
      },
      {
        "code": "assert len(nodes) == 4",
        "explanation": "Checks exactly four events."
      },
      {
        "code": "assert all(len(event[\"update\"][\"findings\"]) == 1 for event in result[\"events\"][1:3])",
        "explanation": "Checks one finding per branch update."
      },
      {
        "code": "assert len(result[\"state\"][\"findings\"]) == 2",
        "explanation": "Checks two merged findings."
      }
    ],
    "interview": {
      "question": "Why compare the middle events as a set?",
      "answer": "Independent branch completion order is not a guaranteed execution contract."
    }
  },
  "step:63": {
    "title": "Verify final planned questions and report",
    "overview": "After checking observed branch updates and the merged list, inspect the final state values. Confirm the prepared sub questions and summary text survive the complete graph traversal.",
    "lines": [
      {
        "code": "assert result[\"state\"][\"sub_questions\"] == list(SUB_QUESTIONS)",
        "explanation": "Checks both prepared sub-questions."
      },
      {
        "code": "assert result[\"state\"][\"report\"] == \"Fixture retained 2 findings.\"",
        "explanation": "Checks the expected report text."
      }
    ],
    "interview": {
      "question": "What does the report record?",
      "answer": "The actual fixture retained two findings."
    }
  },
  "step:64": {
    "title": "Verify exact prior Pydantic finding and snippet fields",
    "overview": "Inspect the actual final findings from graph execution. Revalidate each record using the previous strict Finding class and compare each URL and copied snippet with earlier fixture data.",
    "lines": [
      {
        "code": "def test_exact_prior_finding_contract_and_snippets():",
        "explanation": "Defines the prior model reuse test."
      },
      {
        "code": "state = run_graph()[\"state\"]",
        "explanation": "Runs the actual graph."
      },
      {
        "code": "by_url = {hit.url: hit for hit in HITS}",
        "explanation": "Indexes the original hits by URL."
      },
      {
        "code": "for finding in state[\"findings\"]:",
        "explanation": "Iterates each finding."
      },
      {
        "code": "assert Finding.model_validate(finding).supporting_snippet == by_url[finding[\"url\"]].snippet",
        "explanation": "Validates prior schema and exact snippet."
      },
      {
        "code": "assert finding[\"claim\"] == finding[\"supporting_snippet\"]",
        "explanation": "Checks copied claim equals its snippet."
      },
      {
        "code": "assert set(state[\"sources\"]) == set(by_url)",
        "explanation": "Checks source URL membership."
      }
    ],
    "interview": {
      "question": "Why check source snippets against earlier fixture hits?",
      "answer": "The graph preserves the supplied text and does not invent new passages when merging."
    }
  },
  "step:65": {
    "title": "Reject invalid initial questions",
    "overview": "Parameterize empty, whitespace and nonstring initial questions. Each must fail with the controlled invalid question error before constructing a meaningful research state or invoking graph nodes.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"question\", [\"\", \" \", None])",
        "explanation": "Defines three invalid input cases."
      },
      {
        "code": "def test_invalid_question(question):",
        "explanation": "Declares the question rejection test."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"invalid_question\"):",
        "explanation": "Expects invalid question rejection."
      },
      {
        "code": "initial_state(question)",
        "explanation": "Attempts initialization."
      }
    ],
    "interview": {
      "question": "Are blank questions valid initial state?",
      "answer": "No. The initializer rejects them."
    }
  },
  "step:66": {
    "title": "Reject unsupported fixture modes and questions",
    "overview": "Invoke the graph runner with an unsupported question and the graph factory with an undefined mode. Both conditions must fail explicitly rather than pretending fixture output is general research.",
    "lines": [
      {
        "code": "def test_fixture_only_question_and_invalid_mode():",
        "explanation": "Defines fixture and mode rejection test."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"unsupported_fixture_question\"):",
        "explanation": "Expects unsupported fixture question."
      },
      {
        "code": "run_graph(question=\"Unexpected question\")",
        "explanation": "Invokes the graph with another question."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"invalid_graph_mode\"):",
        "explanation": "Expects invalid mode error."
      },
      {
        "code": "build_graph(\"invalid\")",
        "explanation": "Attempts to construct an unknown mode."
      }
    ],
    "interview": {
      "question": "Can this node graph answer arbitrary questions?",
      "answer": "No. Its research nodes use fixed local fixture passages for the documented question."
    }
  },
  "step:67": {
    "title": "Verify run state is isolated",
    "overview": "Run the real graph once, mutate the previously exported result list and invoke the graph again. Require a complete new pair of findings and one round.",
    "lines": [
      {
        "code": "def test_run_isolated_and_no_accidental_reuse():",
        "explanation": "Defines the run isolation test."
      },
      {
        "code": "first = run_graph()",
        "explanation": "Runs graph once."
      },
      {
        "code": "first[\"state\"][\"findings\"].clear()",
        "explanation": "Clears the exported findings list."
      },
      {
        "code": "second = run_graph()",
        "explanation": "Runs the graph again."
      },
      {
        "code": "assert len(second[\"state\"][\"findings\"]) == 2",
        "explanation": "Checks both findings remain in the new run."
      },
      {
        "code": "assert second[\"state\"][\"round\"] == 1",
        "explanation": "Checks round is reset to one."
      }
    ],
    "interview": {
      "question": "Why mutate an exported list in this test?",
      "answer": "It helps prove a later run is independent of earlier output data."
    }
  },
  "step:68": {
    "title": "Verify the frozen benchmark digest and identities",
    "overview": "Read the exact benchmark bytes, calculate a SHA-256 digest and compare it with the recorded original digest. Then decode the JSON and verify fifteen distinct question identifiers.",
    "lines": [
      {
        "code": "def test_frozen_evaluation_questions_and_digest():",
        "explanation": "Declares the frozen dataset test."
      },
      {
        "code": "root = Path(__file__).resolve().parents[1] / \"evaluation\"",
        "explanation": "Locates the evaluation directory."
      },
      {
        "code": "data = (root / \"questions.json\").read_bytes()",
        "explanation": "Reads exact question bytes."
      },
      {
        "code": "digest = hashlib.sha256(data).hexdigest()",
        "explanation": "Computes SHA-256."
      },
      {
        "code": "assert digest == (root / \"questions.sha256\").read_text().strip()",
        "explanation": "Checks the saved checksum."
      },
      {
        "code": "assert digest == \"706c470a72041b4dd9e4c9878f67671f7f64c89ea59a0c0a577b3673f9f1be4d\"",
        "explanation": "Checks the original fixed digest."
      },
      {
        "code": "questions = json.loads(data)",
        "explanation": "Parses JSON."
      },
      {
        "code": "assert len(questions) == len({q[\"id\"] for q in questions}) == 15",
        "explanation": "Checks fifteen distinct IDs."
      }
    ],
    "interview": {
      "question": "Why compare against both the digest file and literal original digest?",
      "answer": "Changing the question file and its checksum together would still be detected by the original pinned value."
    }
  },
  "step:69": {
    "title": "Verify all three balanced question domains",
    "overview": "Check that the fifteen questions are distinct and that the three chosen domains each contribute exactly five. Ensure each stored prompt is a complete question.",
    "lines": [
      {
        "code": "assert len({q[\"question\"] for q in questions}) == 15",
        "explanation": "Checks distinct question text."
      },
      {
        "code": "assert Counter(q[\"domain\"] for q in questions) == {",
        "explanation": "Starts domain count comparison."
      },
      {
        "code": "\"technology\": 5, \"energy_environment\": 5, \"education_work\": 5}",
        "explanation": "Specifies expected five per domain."
      },
      {
        "code": "assert all(q[\"question\"].endswith(\"?\") for q in questions)",
        "explanation": "Checks that each question ends with a question mark."
      }
    ],
    "interview": {
      "question": "What is the required distribution?",
      "answer": "Five technology, five energy and environment, and five education and work questions."
    }
  },
  "step:70": {
    "title": "Resolve the actual graph dependency graph",
    "overview": "Resolve the new project with LangGraph and its full dependency tree, including all earlier local packages. Save the exact package selections in the generated lockfile.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Generates or checks uv.lock."
      }
    ],
    "interview": {
      "question": "How many packages were resolved in this environment?",
      "answer": "Fifty-two."
    }
  },
  "step:71": {
    "title": "Install actual locked graph packages",
    "overview": "Install the locked Python environment so the real LangGraph runtime, validation models and earlier application packages can execute the graph. No model or search credentials are needed.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the full locked environment."
      }
    ],
    "interview": {
      "question": "What does locked installation ensure?",
      "answer": "The package metadata agrees with the resolved dependency lock."
    }
  },
  "step:72": {
    "title": "Run the parallel graph with reducer",
    "overview": "Run the actual compiled reducer graph and inspect named updates from both independent branches. The latest complete values snapshot must contain both findings and a merged verdict.",
    "lines": [
      {
        "code": "uv run --locked research-graph --mode reducer",
        "explanation": "Executes the actual graph mode and prints observed JSON output."
      }
    ],
    "interview": {
      "question": "What does the merged state contain?",
      "answer": "Both typed finding records, both source mappings, one completed round and a merged verdict."
    }
  },
  "step:73": {
    "title": "Run the parallel graph without reducer",
    "overview": "Run both branches with ordinary findings state. Inspect the explicit actual concurrent update rejection rather than assuming two simultaneous writes can safely update the same channel.",
    "lines": [
      {
        "code": "uv run --locked research-graph --mode parallel-plain",
        "explanation": "Executes the actual graph mode and prints observed JSON output."
      }
    ],
    "interview": {
      "question": "Does this comparison finish with a valid merged state?",
      "answer": "No. LangGraph rejects competing ordinary channel updates and the CLI exits one."
    }
  },
  "step:74": {
    "title": "Run serial writes without reducer",
    "overview": "Run the same researchers sequentially using ordinary list state. Both node updates occur, but the final state contains the later branch result only, yielding an incomplete verdict.",
    "lines": [
      {
        "code": "uv run --locked research-graph --mode serial-plain",
        "explanation": "Executes the actual graph mode and prints observed JSON output."
      }
    ],
    "interview": {
      "question": "Why do four observed node events still produce only one finding?",
      "answer": "Ordinary sequential channel updates replace previous values instead of concatenating them."
    }
  },
  "step:75": {
    "title": "Run the actual automated suite",
    "overview": "Execute the complete suite against the actual LangGraph and installed prerequisite models. Verify merging, concurrent rejection, sequential replacement, terminating state, benchmark integrity and fresh state initialization.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the actual locked pytest suite."
      }
    ],
    "interview": {
      "question": "How many tests passed?",
      "answer": "Twelve, with one upstream pending-deprecation warning."
    }
  },
  "step:76": {
    "title": "Inspect the finished graph source",
    "overview": "List the authored package files after the tests pass. Confirm the state schema, real graph, command and initializer are separate source modules matching the replay.",
    "lines": [
      {
        "code": "find src/research_graph -maxdepth 1 -type f",
        "explanation": "Lists regular package source files."
      }
    ],
    "interview": {
      "question": "Where does StateGraph construction live?",
      "answer": "src/research_graph/graph.py."
    }
  },
  "step:77": {
    "title": "Your finished LangGraph reducer comparison",
    "overview": "The real compiled graph now demonstrates reducer accumulation, actual concurrent write rejection and serial replacement. Inspect observed node events and final states from the three actual executions.",
    "lines": [],
    "interview": {
      "question": "What does a reducer change?",
      "answer": "It defines how multiple accepted updates to the same state channel combine rather than replacing values."
    }
  },
  "step:78": {
    "title": "Learning and confidence checklist",
    "overview": "Review baseline provenance, frozen questions, the seven shared state fields, node registration, reducer semantics and actual streamed events before implementing the dynamic research planner in the next lesson.",
    "lines": [],
    "interview": {
      "question": "Why freeze the evaluation questions before prompt tuning?",
      "answer": "It avoids choosing a benchmark to favor a system after observing its behavior."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — build real LangGraph state and reducers",
    "intro": "Build an actual LangGraph 1.0.5 StateGraph with seven typed research fields and two independent research nodes. Compare parallel list reduction, parallel writes without a reducer, and serial replacement. Inspect the original single-search baseline and freeze 15 evaluation questions before graph implementation.",
    "sections": [
      {
        "title": "Why state needs reducers",
        "text": "Each branch writes a partial findings list. Annotating that state channel with operator.add preserves both contributions under real LangGraph execution. The plain channel comparison shows actual concurrent write rejection, while sequential plain updates demonstrate replacement."
      },
      {
        "title": "Before writing code",
        "text": "Complete D01-M05 Framework-Free ReAct Agent, D01-M07 Grounded Claim Extraction, D01-M22 Python Typed Records and D01-M21 Modular Python Project. Install real LangGraph 1.0.5 and prior package sources with uv. The original baseline was inspected at its pinned commit, not run or measured; the questions were committed separately before graph implementation. The new graph uses fixed invented fixture passages, not real search or a live model. The two branch event delivery order can vary. The list reducer does not deduplicate or verify factual truth. Dynamic Send, reflection, model-driven planning and comparative metrics are later lessons."
      },
      {
        "title": "Learning roadmap",
        "text": "Read pinned upstream baseline and freeze 15 questions across three domains. → Define named typed state fields and annotate findings with operator.add. → Build real nodes and START/END edges plus parallel join. → Compare reducer merge, parallel rejection and serial replacement using actual updates and values streams. → Verify final states, original finding fields, benchmark checksum and runtime termination."
      }
    ],
    "interview": {
      "question": "Why annotate the findings list with a reducer?",
      "answer": "Independent nodes write the same channel. The reducer explicitly combines their lists instead of rejecting concurrent ordinary writes or replacing earlier sequential values."
    }
  }
};
