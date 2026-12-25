window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the shared repository",
    "overview": "The eight previous components can operate separately. Begin in the shared repository so our workflow can install their actual implementations and assemble them into one graph.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the current directory."
      }
    ],
    "interview": {
      "question": "What problem does a workflow graph solve?",
      "answer": "It coordinates components and controls which stage runs next."
    }
  },
  "step:2": {
    "title": "Create the bounded adaptive RAG project",
    "overview": "Create an independent project for the orchestration layer so earlier lessons remain untouched. The graph will connect actual earlier operations with explicit routing and strict stopping rules.",
    "lines": [
      {
        "code": "mkdir -p ai-d03-m09-bounded-adaptive-rag-graph/project",
        "explanation": "Creates the new project directory."
      }
    ],
    "interview": {
      "question": "Should this project replace the prior grader packages?",
      "answer": "No. It imports and orchestrates them."
    }
  },
  "step:3": {
    "title": "Enter the project directory",
    "overview": "Move into the new directory before declaring dependency paths and building the environment. The following terminal examples run from this location unless otherwise explicitly stated.",
    "lines": [
      {
        "code": "cd ai-d03-m09-bounded-adaptive-rag-graph/project",
        "explanation": "Changes the working directory."
      }
    ],
    "interview": {
      "question": "Where do relative sibling dependency paths start?",
      "answer": "From this project directory."
    }
  },
  "step:4": {
    "title": "Confirm Python",
    "overview": "Confirm the actual runtime used by the preceding agent packages. Matching Python versions helps the installed graph framework and local modules resolve their pinned dependencies consistently.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Displays the Python version."
      }
    ],
    "interview": {
      "question": "Which Python version is required?",
      "answer": "Python 3.12."
    }
  },
  "step:5": {
    "title": "Confirm uv",
    "overview": "Confirm the tested package manager before writing metadata. It resolves the graph library and all actual earlier packages into one reproducible local environment and lock file.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Displays the uv version."
      }
    ],
    "interview": {
      "question": "Why lock dependencies?",
      "answer": "To reproduce the same resolved versions and local package paths."
    }
  },
  "step:6": {
    "title": "Create the orchestration package",
    "overview": "Create the importable application folder for state, node functions, edge wiring and execution. The package exposes a reusable graph runner and a standalone command for learners.",
    "lines": [
      {
        "code": "mkdir -p src/adaptive_rag_graph",
        "explanation": "Creates the source package hierarchy."
      }
    ],
    "interview": {
      "question": "What is a graph node?",
      "answer": "A callable stage that reads state and returns updates."
    }
  },
  "step:7": {
    "title": "Create independent scenario fixtures",
    "overview": "Create a dedicated fixture directory for independent route, relevance, draft, grounding and usefulness responses. These scripted cases verify real workflow transitions without running a trained model.",
    "lines": [
      {
        "code": "mkdir -p fixtures",
        "explanation": "Creates the fixture folder."
      }
    ],
    "interview": {
      "question": "Are fixture model replies live model outputs?",
      "answer": "No. They are independent controlled test data."
    }
  },
  "step:8": {
    "title": "Create the graph tests folder",
    "overview": "Create a test folder to exercise actual graph execution, all meaningful branches, original question preservation, privacy-safe traces and independent model and correction counters under controlled conditions.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the test directory."
      }
    ],
    "interview": {
      "question": "Why test actual graph execution?",
      "answer": "It verifies the real conditional transitions, not a drawn diagram."
    }
  },
  "file:pyproject.toml": {
    "title": "Create package metadata",
    "overview": "Start with empty metadata and add the pinned graph runtime and actual prior package references. The workflow imports previous implementations instead of copying or rebuilding them.",
    "lines": [
      {
        "code": "touch pyproject.toml",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "What declares dependencies and installed commands?",
      "answer": "pyproject.toml."
    }
  },
  "step:10": {
    "title": "Pin the build backend",
    "overview": "Reuse the existing tested setuptools build backend. The new Python package follows the same distribution and installation convention as the previous self-correcting RAG components.",
    "lines": [
      {
        "code": "[build-system]",
        "explanation": "Starts build configuration."
      },
      {
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins the build tool."
      },
      {
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects the setuptools backend."
      }
    ],
    "interview": {
      "question": "Which tool builds the package?",
      "answer": "The setuptools build backend."
    }
  },
  "step:11": {
    "title": "Declare the graph distribution",
    "overview": "Give the orchestration package a separate name and version, and pin the established Python runtime. Existing lesson distributions remain independently runnable in their own project directories.",
    "lines": [
      {
        "code": "[project]",
        "explanation": "Starts package metadata."
      },
      {
        "code": "name = \"adaptive-rag-graph\"",
        "explanation": "Names the distribution."
      },
      {
        "code": "version = \"0.1.0\"",
        "explanation": "Sets its version."
      },
      {
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Requires Python 3.12."
      }
    ],
    "interview": {
      "question": "Which package is added by this project?",
      "answer": "adaptive-rag-graph."
    }
  },
  "step:12": {
    "title": "Pin actual LangGraph and previous stages",
    "overview": "Pin the real LangGraph version compatible with the earlier retrieval stack. Depend on the actual earlier router, local index, graders, rewrite and web gate.",
    "lines": [
      {
        "code": "dependencies = [",
        "explanation": "Starts runtime dependencies."
      },
      {
        "code": "\"langgraph==0.6.11\", \"answer-usefulness==0.1.0\", \"grounded-draft==0.1.0\",",
        "explanation": "Pins LangGraph and actual final graders."
      },
      {
        "code": "\"permission-gated-web-fallback==0.1.0\", \"corrective-retrieval==0.1.0\",",
        "explanation": "Pins actual gate and rewriter."
      },
      {
        "code": "\"adaptive-router==0.1.0\", \"local-retrieval==0.1.0\",",
        "explanation": "Pins prior router and six-hit retrieval."
      },
      {
        "code": "\"document-grader==0.1.0\", \"switchable-llm==0.1.0\",",
        "explanation": "Pins batch grader and model adapter."
      },
      {
        "code": "\"httpx[socks]==0.28.1\",",
        "explanation": "Pins HTTPX for wire verification."
      },
      {
        "code": "]",
        "explanation": "Closes the list."
      }
    ],
    "interview": {
      "question": "Is LangGraph merely simulated in this project?",
      "answer": "No. The installed StateGraph executes the actual nodes."
    }
  },
  "step:13": {
    "title": "Resolve the previous package source paths",
    "overview": "Map the actual local sibling modules explicitly. The first group includes the approved draft generator, the usefulness grader and the earlier permission and correction components.",
    "lines": [
      {
        "code": "[tool.uv.sources]",
        "explanation": "Starts local source mapping."
      },
      {
        "code": "answer-usefulness = {path = \"../../ai-d03-m08-answer-usefulness-grader/project\"}",
        "explanation": "Locates actual D03-M08."
      },
      {
        "code": "grounded-draft = {path = \"../../ai-d03-m07-grounded-draft-hallucination-grader/project\"}",
        "explanation": "Locates actual D03-M07."
      },
      {
        "code": "permission-gated-web-fallback = {path = \"../../ai-d03-m06-permission-gated-web-fallback/project\"}",
        "explanation": "Locates actual D03-M06."
      },
      {
        "code": "corrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}",
        "explanation": "Locates actual D03-M05."
      }
    ],
    "interview": {
      "question": "Why use actual source paths?",
      "answer": "The workflow must compose the real tested prior interfaces."
    }
  },
  "step:14": {
    "title": "Register the remaining source paths and console script",
    "overview": "Complete the local package mappings for classification, retrieval and model use. Then define the console entry point that runs the actual bounded graph from a question.",
    "lines": [
      {
        "code": "adaptive-router = {path = \"../../ai-d03-m03-adaptive-query-router/project\"}",
        "explanation": "Locates actual router."
      },
      {
        "code": "local-retrieval = {path = \"../../ai-d03-m02-local-embedding-retrieval/project\"}",
        "explanation": "Locates actual retrieval."
      },
      {
        "code": "document-grader = {path = \"../../ai-d03-m04-batch-document-relevance-grader/project\"}",
        "explanation": "Locates actual relevance grader."
      },
      {
        "code": "switchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}",
        "explanation": "Locates actual chat adapter."
      },
      {
        "code": "[project.scripts]",
        "explanation": "Starts console script declarations."
      },
      {
        "code": "adaptive-rag = \"adaptive_rag_graph.cli:main\"",
        "explanation": "Registers the installed command."
      }
    ],
    "interview": {
      "question": "Which function executes the command?",
      "answer": "adaptive_rag_graph.cli.main."
    }
  },
  "step:15": {
    "title": "Configure package discovery and tests",
    "overview": "Complete the packaging configuration by discovering modules under the source folder. Use the pinned automated test tool to verify the graph and its strict correction budget.",
    "lines": [
      {
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Starts package discovery configuration."
      },
      {
        "code": "where = [\"src\"]",
        "explanation": "Locates source modules."
      },
      {
        "code": "[dependency-groups]",
        "explanation": "Starts development dependency groups."
      },
      {
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins pytest."
      }
    ],
    "interview": {
      "question": "Which command runs the automated checks?",
      "answer": "uv run --locked pytest -q."
    }
  },
  "file:src/adaptive_rag_graph/__init__.py": {
    "title": "Create the importable package initializer",
    "overview": "The metadata can now find our package. Create the initializer and declare a version so the installed graph module is identifiable alongside the previous lesson packages.",
    "lines": [
      {
        "code": "touch src/adaptive_rag_graph/__init__.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Which file identifies the Python package?",
      "answer": "__init__.py."
    }
  },
  "step:17": {
    "title": "Expose the new package version",
    "overview": "Declare a small public version constant. The verification script will import the installed distribution from a separate working directory to demonstrate that installation succeeded.",
    "lines": [
      {
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Sets the public version."
      }
    ],
    "interview": {
      "question": "Why verify imports outside the source folder?",
      "answer": "To prove the locked installation provides the modules."
    }
  },
  "file:src/adaptive_rag_graph/state.py": {
    "title": "Create typed state and execution limits",
    "overview": "A state graph passes a shared record between stages. Define that record with separate original and retrieval queries, explicit correction counters, and a content-free trace.",
    "lines": [
      {
        "code": "touch src/adaptive_rag_graph/state.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Why keep separate original and retrieval queries?",
      "answer": "Rewriting changes search terms, not the user’s task."
    }
  },
  "step:19": {
    "title": "Import record and reducer tools",
    "overview": "Import the actual upstream typed records along with Python types for a graph state. An additive reducer will append safe trace events instead of replacing earlier ones.",
    "lines": [
      {
        "code": "from dataclasses import dataclass",
        "explanation": "Imports immutable trace records."
      },
      {
        "code": "from operator import add",
        "explanation": "Imports list concatenation reducer."
      },
      {
        "code": "from typing import Annotated, Literal, TypedDict",
        "explanation": "Imports typed state annotation tools."
      },
      {
        "code": "from document_grader.schema import GradingState",
        "explanation": "Imports actual relevance grading state."
      },
      {
        "code": "from grounded_draft.schema import DraftResult",
        "explanation": "Imports actual draft validation state."
      },
      {
        "code": "from local_retrieval.retrieval import SearchReply",
        "explanation": "Imports real retrieval reply."
      },
      {
        "code": "from web_fallback.schema import FallbackState",
        "explanation": "Imports actual source evidence state."
      }
    ],
    "interview": {
      "question": "What does a reducer do here?",
      "answer": "It combines new trace events with the existing ordered trace."
    }
  },
  "step:20": {
    "title": "Declare independent and global ceilings",
    "overview": "Set fixed maximums before adding graph transitions. Search rewriting is allowed once, draft regeneration twice, and their sum cannot exceed the global two-action correction budget.",
    "lines": [
      {
        "code": "MAX_RETRIES = 2",
        "explanation": "Caps total correction actions."
      },
      {
        "code": "MAX_REWRITES = 1",
        "explanation": "Caps search query rewrites."
      },
      {
        "code": "MAX_REGENS = 2",
        "explanation": "Caps draft regenerations."
      },
      {
        "code": "MAX_RETRIEVALS = 2",
        "explanation": "Caps retrieval rounds."
      },
      {
        "code": "MAX_WEB_GATES = 1",
        "explanation": "Caps web gate entries."
      },
      {
        "code": "MAX_MODEL_CALLS = 14",
        "explanation": "Caps actual chat attempts."
      },
      {
        "code": "RECURSION_LIMIT = 24",
        "explanation": "Caps LangGraph supersteps."
      }
    ],
    "interview": {
      "question": "What is the difference between regeneration and rewriting?",
      "answer": "Regeneration drafts again from evidence; rewriting changes the retrieval query."
    }
  },
  "step:21": {
    "title": "Define the content-free trace event",
    "overview": "Use immutable records with fixed node and outcome names, cumulative model calls and optional relevance count. Trace fields deliberately exclude questions, passage text, prompts and URLs.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Marks the record immutable."
      },
      {
        "code": "class TraceEvent:",
        "explanation": "Defines one execution event."
      },
      {
        "code": "node: str",
        "explanation": "Records the executed graph node."
      },
      {
        "code": "outcome: str",
        "explanation": "Records a controlled outcome code."
      },
      {
        "code": "model_calls: int",
        "explanation": "Records cumulative attempted chat calls."
      },
      {
        "code": "relevant_count: int | None = None",
        "explanation": "Optionally records the numeric relevance count."
      }
    ],
    "interview": {
      "question": "Why omit raw model reasons from the trace?",
      "answer": "They may contain private input or source content."
    }
  },
  "step:22": {
    "title": "Type the input and intermediate results",
    "overview": "Define the shared graph state as a typed dictionary. The original question stays fixed, while retrieval terms and typed intermediate results are updated by actual nodes.",
    "lines": [
      {
        "code": "class RagState(TypedDict):",
        "explanation": "Defines shared state fields."
      },
      {
        "code": "question: str",
        "explanation": "Stores the original user question."
      },
      {
        "code": "query: str",
        "explanation": "Stores potentially rewritten retrieval terms."
      },
      {
        "code": "route: str",
        "explanation": "Records the initial route."
      },
      {
        "code": "source: FallbackState | None",
        "explanation": "Keeps actual selected source state."
      },
      {
        "code": "search: SearchReply | None",
        "explanation": "Keeps real retrieval result."
      },
      {
        "code": "grading: GradingState | None",
        "explanation": "Keeps real batch relevance result."
      }
    ],
    "interview": {
      "question": "Does the graph trace serialize this entire private state?",
      "answer": "No. The public report is explicitly projected."
    }
  },
  "step:23": {
    "title": "Type the accepted candidate and correction counters",
    "overview": "Track the candidate separately from the accepted answer. The explicit counters allow nodes to distinguish one search rewrite from two regeneration opportunities and enforce their combined limit.",
    "lines": [
      {
        "code": "draft: DraftResult | None",
        "explanation": "Holds the validated candidate internally."
      },
      {
        "code": "answer: str | None",
        "explanation": "Holds only the accepted answer."
      },
      {
        "code": "status: Literal[\"pending\", \"accepted\", \"refused\"]",
        "explanation": "Restricts terminal and pending states."
      },
      {
        "code": "reason: str",
        "explanation": "Stores a controlled decision code."
      },
      {
        "code": "rewrites: int",
        "explanation": "Counts search rewrite attempts."
      },
      {
        "code": "regenerations: int",
        "explanation": "Counts regeneration actions."
      },
      {
        "code": "retrievals: int",
        "explanation": "Counts retrieval attempts."
      },
      {
        "code": "web_gates: int",
        "explanation": "Counts web gate entries."
      }
    ],
    "interview": {
      "question": "When does answer become nonempty?",
      "answer": "Only after the prior usefulness judge approves the candidate."
    }
  },
  "step:24": {
    "title": "Type the graph edge and append-only path",
    "overview": "The graph will explicitly route to one allowed next node after each operation. Annotate the trace with the list reducer so individual events accumulate in execution order.",
    "lines": [
      {
        "code": "web_calls: int",
        "explanation": "Counts actual upstream search calls."
      },
      {
        "code": "next_node: str",
        "explanation": "Names the next permitted node."
      },
      {
        "code": "trace: Annotated[list[TraceEvent], add]",
        "explanation": "Appends events with the reducer."
      }
    ],
    "interview": {
      "question": "Does a loop overwrite the previous trace events?",
      "answer": "No. The reducer appends them in order."
    }
  },
  "step:25": {
    "title": "Initialize private state and counters",
    "overview": "Create a new state for each invocation, with the exact original question as the initial retrieval query. Begin with no evidence, no candidate and zero corrections.",
    "lines": [
      {
        "code": "def initial_state(question: str) -> RagState:",
        "explanation": "Defines fresh state construction."
      },
      {
        "code": "return dict(question=question, query=question, route=\"unrouted\", source=None,",
        "explanation": "Keeps original question and initial search terms."
      },
      {
        "code": "search=None, grading=None, draft=None, answer=None,",
        "explanation": "Starts without intermediate or accepted answers."
      },
      {
        "code": "status=\"pending\", reason=\"pending\", rewrites=0, regenerations=0,",
        "explanation": "Initializes all correction counters to zero."
      },
      {
        "code": "retrievals=0, web_gates=0, web_calls=0, next_node=\"route\", trace=[])",
        "explanation": "Initializes retrieval, gate and trace fields."
      }
    ],
    "interview": {
      "question": "Can a previous execution silently donate additional credit?",
      "answer": "No. Every invocation starts with a fresh state."
    }
  },
  "file:src/adaptive_rag_graph/budget.py": {
    "title": "Create per-run chat budget",
    "overview": "Node limits protect the workflow structure, but prior helpers can retry model requests internally. Wrap the actual adapter to independently cap and count every attempted chat request.",
    "lines": [
      {
        "code": "touch src/adaptive_rag_graph/budget.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Why count actual adapter requests?",
      "answer": "Some earlier operations can attempt more than one model call."
    }
  },
  "step:27": {
    "title": "Define the independent cap exception",
    "overview": "Create an application exception reserved for budget exhaustion. Unlike normal provider failures, it must escape upstream model helpers and stop the graph at the execution boundary.",
    "lines": [
      {
        "code": "from switchable_llm.adapter import Adapter",
        "explanation": "Imports the existing adapter interface."
      },
      {
        "code": "class ModelLimitReached(RuntimeError):",
        "explanation": "Defines a dedicated budget exception."
      },
      {
        "code": "pass",
        "explanation": "Uses the base exception behavior."
      }
    ],
    "interview": {
      "question": "Is a model limit failure ordinary malformed model output?",
      "answer": "No. It is a global execution guard."
    }
  },
  "step:28": {
    "title": "Wrap the actual configured model adapter",
    "overview": "Retain the actual earlier adapter and settings while adding a mutable counter that is private to one run. The wrapper delegates every permitted request to that adapter.",
    "lines": [
      {
        "code": "class BudgetedAdapter(Adapter):",
        "explanation": "Defines a compatible adapter wrapper."
      },
      {
        "code": "def __init__(self, base: Adapter, limit: int):",
        "explanation": "Receives a real adapter and trusted cap."
      },
      {
        "code": "super().__init__(base.settings, base.client, base.mode)",
        "explanation": "Preserves its actual settings and client."
      },
      {
        "code": "self.base, self.limit, self.calls = base, limit, 0",
        "explanation": "Stores the delegate, cap and initial count."
      }
    ],
    "interview": {
      "question": "Do budgeted requests use a simulated provider automatically?",
      "answer": "No. They use the actual supplied adapter."
    }
  },
  "step:29": {
    "title": "Count before each permitted request",
    "overview": "Every real chat attempt passes this wrapper, including parser retries inside the router. Check remaining capacity before delegating, then charge the request before any provider response arrives.",
    "lines": [
      {
        "code": "def ask(self, prompt: str, structured: bool = False):",
        "explanation": "Implements the actual adapter method."
      },
      {
        "code": "if self.calls >= self.limit:",
        "explanation": "Checks the current global chat counter."
      },
      {
        "code": "raise ModelLimitReached()",
        "explanation": "Stops before another request can occur."
      },
      {
        "code": "self.calls += 1",
        "explanation": "Charges each attempted request."
      },
      {
        "code": "return self.base.ask(prompt, structured=structured)",
        "explanation": "Delegates to the real adapter."
      }
    ],
    "interview": {
      "question": "Do failed provider requests consume the chat budget?",
      "answer": "Yes. Every permitted attempted request counts."
    }
  },
  "file:src/adaptive_rag_graph/nodes.py": {
    "title": "Create actual graph node operations",
    "overview": "Each stage will return a small partial update and choose its next node. Import the real prior operations and define a shared correction-budget check before wiring transitions.",
    "lines": [
      {
        "code": "touch src/adaptive_rag_graph/nodes.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "What does a graph node return?",
      "answer": "A partial state update and an allowed next-node decision."
    }
  },
  "step:31": {
    "title": "Import the actual previous operations",
    "overview": "Use the prior router, relevance grader, rewrite function, approved draft validation and usefulness grader directly. The graph coordinates these interfaces without substituting custom model heuristics.",
    "lines": [
      {
        "code": "from dataclasses import replace",
        "explanation": "Imports immutable evidence updates."
      },
      {
        "code": "from adaptive_router.router import route_query",
        "explanation": "Imports actual route selection."
      },
      {
        "code": "from answer_usefulness.grader import grade_usefulness",
        "explanation": "Imports actual usefulness and rewrite handoff."
      },
      {
        "code": "from corrective_retrieval.pipeline import MIN_RELEVANT",
        "explanation": "Reuses the prior minimum relevant count."
      },
      {
        "code": "from corrective_retrieval.rewrite import rewrite_once",
        "explanation": "Imports actual strict query rewriter."
      },
      {
        "code": "from document_grader.grader import grade_documents",
        "explanation": "Imports the real batch grader."
      },
      {
        "code": "from grounded_draft.pipeline import generate_and_grade",
        "explanation": "Imports draft and independent grounding validator."
      }
    ],
    "interview": {
      "question": "Which actual operation decides factual support?",
      "answer": "generate_and_grade from D03-M07."
    }
  },
  "step:32": {
    "title": "Import local and web evidence interfaces",
    "overview": "The initial router selects local, web or direct. Load actual checked embedding and retrieval functions plus the previously implemented guarded external search and typed evidence record.",
    "lines": [
      {
        "code": "from local_retrieval.embeddings import CheckedEmbeddings",
        "explanation": "Imports checked embedding type."
      },
      {
        "code": "from local_retrieval.records import Chunk, RetrievalError",
        "explanation": "Imports corpus records and controlled errors."
      },
      {
        "code": "from local_retrieval.retrieval import build_index, retrieve",
        "explanation": "Imports actual six-hit local vector retrieval."
      },
      {
        "code": "from web_fallback.gate import ProviderFactory, guarded_search",
        "explanation": "Imports the actual permission gate and provider factory."
      },
      {
        "code": "from web_fallback.schema import Evidence, FallbackState",
        "explanation": "Imports tagged evidence and typed source state."
      },
      {
        "code": "from .budget import BudgetedAdapter",
        "explanation": "Imports our capped real model adapter."
      },
      {
        "code": "from .state import RagState, TraceEvent",
        "explanation": "Imports typed shared state and safe trace."
      }
    ],
    "interview": {
      "question": "Which prior function enforces web permission?",
      "answer": "guarded_search from D03-M06."
    }
  },
  "step:33": {
    "title": "Centralize correction budget checks",
    "overview": "The independent counters must obey the global limit as well. Define a common predicate that every corrective node uses before requesting another rewrite or draft regeneration.",
    "lines": [
      {
        "code": "from .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES",
        "explanation": "Imports exact configured limits."
      },
      {
        "code": "def can_rewrite(s: RagState) -> bool:",
        "explanation": "Defines the rewrite permission predicate."
      },
      {
        "code": "return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES",
        "explanation": "Requires both local and shared remaining credit."
      },
      {
        "code": "def can_regenerate(s: RagState) -> bool:",
        "explanation": "Defines the draft regeneration predicate."
      },
      {
        "code": "return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES",
        "explanation": "Requires both regeneration and shared remaining credit."
      }
    ],
    "interview": {
      "question": "Can two regenerations be added after a rewrite?",
      "answer": "No. The global sum would exceed two."
    }
  },
  "step:34": {
    "title": "Keep runtime dependencies private and initialize lazy index",
    "overview": "Pass the trusted adapter, corpus, checked embedding provider and search factory into a per-run node container. A direct or web-only route need not build the index.",
    "lines": [
      {
        "code": "class Nodes:",
        "explanation": "Defines the runtime node container."
      },
      {
        "code": "def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],",
        "explanation": "Receives actual adapter and corpus."
      },
      {
        "code": "embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):",
        "explanation": "Receives checked embeddings, lazy provider and permission."
      },
      {
        "code": "self.adapter, self.chunks = adapter, chunks",
        "explanation": "Stores trusted model and corpus dependencies."
      },
      {
        "code": "self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web",
        "explanation": "Stores trusted local and web dependencies."
      },
      {
        "code": "self.index = None",
        "explanation": "Defers actual index construction."
      }
    ],
    "interview": {
      "question": "Why build the index lazily?",
      "answer": "Direct and web-only routes may never need local retrieval."
    }
  },
  "step:35": {
    "title": "Build safe trace events and refusal updates",
    "overview": "Each actual operation reports a fixed code rather than model text. A helper appends one event with cumulative chat calls, while the refusal helper clears the final answer.",
    "lines": [
      {
        "code": "def event(self, node, outcome, next_node, *, relevant=None, **updates):",
        "explanation": "Defines the common node update helper."
      },
      {
        "code": "return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)",
        "explanation": "Returns one metadata-only event and partial updates."
      },
      {
        "code": "def refuse(self, node, reason, **updates):",
        "explanation": "Defines explicit refusal behavior."
      },
      {
        "code": "return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)",
        "explanation": "Sets terminal refusal without an accepted answer."
      }
    ],
    "interview": {
      "question": "What happens to a rejected candidate when refusing?",
      "answer": "It remains internal; the final answer is cleared."
    }
  },
  "step:36": {
    "title": "Run the actual adaptive router",
    "overview": "Invoke the prior classifier with trusted permission and actual corpus. Build a typed source state and map its original route to the appropriate graph stage without granting web permission.",
    "lines": [
      {
        "code": "def route(self, s: RagState):",
        "explanation": "Defines the actual routing node."
      },
      {
        "code": "res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)",
        "explanation": "Calls prior adaptive classification."
      },
      {
        "code": "route = res.route.datasource",
        "explanation": "Extracts the original datasource."
      },
      {
        "code": "source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")",
        "explanation": "Initializes source state with trusted permission."
      },
      {
        "code": "if route == \"direct\":",
        "explanation": "Handles the validated direct route."
      },
      {
        "code": "source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)",
        "explanation": "Preserves its actual direct task."
      },
      {
        "code": "target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]",
        "explanation": "Maps the three routes to real stages."
      },
      {
        "code": "return self.event(\"route\", res.reason, target, route=route, source=source)",
        "explanation": "Records the route result without source text."
      }
    ],
    "interview": {
      "question": "Does selecting a web route grant search permission?",
      "answer": "No. The next web gate checks trusted authorization."
    }
  },
  "step:37": {
    "title": "Cap and execute actual local retrieval",
    "overview": "Only local retrieval needs the index. Reserve a retrieval attempt, build the actual index once and retrieve at most six records using the current search query, not the original task.",
    "lines": [
      {
        "code": "def retrieve(self, s: RagState):",
        "explanation": "Defines the local retrieval node."
      },
      {
        "code": "if s[\"retrievals\"] >= MAX_RETRIEVALS:",
        "explanation": "Checks the independent retrieval ceiling."
      },
      {
        "code": "return self.refuse(\"retrieve\", \"retrieval_limit\")",
        "explanation": "Refuses excess retrieval attempts."
      },
      {
        "code": "count = s[\"retrievals\"] + 1",
        "explanation": "Reserves the next retrieval attempt."
      },
      {
        "code": "try:",
        "explanation": "Starts controlled local retrieval."
      },
      {
        "code": "if self.index is None:",
        "explanation": "Checks the cached per-run index."
      },
      {
        "code": "self.index = build_index(self.chunks, self.embeddings)",
        "explanation": "Builds actual checked local index."
      },
      {
        "code": "search = retrieve(self.index, s[\"query\"], self.embeddings, self.adapter.settings)",
        "explanation": "Retrieves using current search terms."
      }
    ],
    "interview": {
      "question": "How many local retrieval rounds may run?",
      "answer": "At most two: initial and post-rewrite."
    }
  },
  "step:38": {
    "title": "Record retrieval outcome and clear stale evidence",
    "overview": "On controlled retrieval failure, stop rather than retrying invisibly. On success store actual six-hit results and discard prior grading and draft state before the next batch grade.",
    "lines": [
      {
        "code": "except RetrievalError:",
        "explanation": "Handles actual checked retrieval errors."
      },
      {
        "code": "return self.refuse(\"retrieve\", \"retrieval_failed\", retrievals=count)",
        "explanation": "Refuses while counting the attempt."
      },
      {
        "code": "source = FallbackState(\"vectorstore\", s[\"source\"].routing_reason, self.allow_web, \"refused\", \"no_permitted_evidence\")",
        "explanation": "Initializes a fresh local source state."
      },
      {
        "code": "return self.event(\"retrieve\", \"ok\", \"grade\", retrievals=count, search=search,",
        "explanation": "Records successful retrieval and next grade."
      },
      {
        "code": "grading=None, draft=None, source=source)",
        "explanation": "Clears stale intermediate candidate and grading."
      }
    ],
    "interview": {
      "question": "Why clear stale evidence after rewriting?",
      "answer": "The next draft must use freshly selected sources."
    }
  },
  "step:39": {
    "title": "Grade retrieved passages against the original question",
    "overview": "Use the actual batch document relevance grader, not the rewritten search terms, to assess each retrieved passage. Refuse controlled malformed or unavailable results instead of guessing relevance.",
    "lines": [
      {
        "code": "def grade(self, s: RagState):",
        "explanation": "Defines the real relevance grading node."
      },
      {
        "code": "try:",
        "explanation": "Begins controlled validation."
      },
      {
        "code": "grading = grade_documents(self.adapter, s[\"question\"], s[\"search\"])",
        "explanation": "Grades actual hits against original question."
      },
      {
        "code": "except (ValueError, RetrievalError):",
        "explanation": "Handles invalid prior retrieval data."
      },
      {
        "code": "return self.refuse(\"grade\", \"invalid_grade_input\")",
        "explanation": "Refuses invalid grading inputs."
      },
      {
        "code": "if grading.status in {\"batch_invalid\", \"backend_error\"}:",
        "explanation": "Checks malformed or failed batch output."
      },
      {
        "code": "return self.refuse(\"grade\", \"invalid_batch_grade\", grading=grading)",
        "explanation": "Refuses unreliably graded evidence."
      }
    ],
    "interview": {
      "question": "Why grade against the original task?",
      "answer": "A rewrite must not change what counts as relevant."
    }
  },
  "step:40": {
    "title": "Select real source-tagged evidence and route weak cases",
    "overview": "Preserve the exact original file, page and snippet metadata of relevant hits. Two or more pass to drafting; weak evidence goes to eligible rewrite or the single web gate.",
    "lines": [
      {
        "code": "evidence = tuple(Evidence(h.id, \"local\", h.text, file=h.file, page=h.page, score=h.score)",
        "explanation": "Converts real hits to source-tagged evidence."
      },
      {
        "code": "for h in grading.relevant_hits)",
        "explanation": "Uses only batch-approved hits."
      },
      {
        "code": "enough = grading.relevant_count >= MIN_RELEVANT",
        "explanation": "Checks the actual prior minimum."
      },
      {
        "code": "source = replace(s[\"source\"], local_status=\"sufficient\" if enough else \"weak_evidence\",",
        "explanation": "Updates local evidence status."
      },
      {
        "code": "local_evidence=evidence, status=\"local_evidence\" if enough else \"refused\",",
        "explanation": "Preserves selected original records."
      },
      {
        "code": "reason=\"local_sufficient\" if enough else \"weak_evidence\")",
        "explanation": "Assigns controlled source outcome."
      },
      {
        "code": "target = \"draft\" if enough else \"rewrite\" if can_rewrite(s) else \"web\"",
        "explanation": "Chooses draft, eligible rewrite or web gate."
      },
      {
        "code": "return self.event(\"grade\", source.reason, target, relevant=grading.relevant_count, grading=grading, source=source)",
        "explanation": "Records only the numeric relevance count."
      }
    ],
    "interview": {
      "question": "What minimum local relevance count allows drafting?",
      "answer": "Two relevant chunks."
    }
  },
  "step:41": {
    "title": "Perform at most one actual corrective rewrite",
    "overview": "For weak evidence, verify both limits before invoking the prior rewrite function with the original question and current relevant hits. Charge the attempt even when output fails.",
    "lines": [
      {
        "code": "def rewrite(self, s: RagState):",
        "explanation": "Defines weak-local rewrite node."
      },
      {
        "code": "if not can_rewrite(s):",
        "explanation": "Checks both correction limits."
      },
      {
        "code": "return self.refuse(\"rewrite\", \"rewrite_credit_exhausted\")",
        "explanation": "Stops on exhausted credit."
      },
      {
        "code": "proposal = rewrite_once(self.adapter, s[\"question\"], s[\"grading\"].relevant_hits)",
        "explanation": "Runs actual D03-M05 rewrite."
      },
      {
        "code": "count = s[\"rewrites\"] + 1",
        "explanation": "Counts the attempted action."
      },
      {
        "code": "if proposal.query is None:",
        "explanation": "Checks for an accepted query."
      },
      {
        "code": "return self.event(\"rewrite\", \"rewrite_\" + proposal.status, \"web\", rewrites=count)",
        "explanation": "Routes failed rewrite to the gated fallback."
      },
      {
        "code": "return self.event(\"rewrite\", \"rewrite_ok\", \"retrieve\", query=proposal.query, rewrites=count)",
        "explanation": "Stores accepted search terms and retrieves again."
      }
    ],
    "interview": {
      "question": "Can a malformed rewrite be retried indefinitely?",
      "answer": "No. The attempt consumes the single rewrite credit."
    }
  },
  "step:42": {
    "title": "Enforce one web gate entry and use the original query",
    "overview": "Never repeat external search after the same run has entered the gate. Pass the original question to the actual permission and sanitization function, never model-generated retrieval terms.",
    "lines": [
      {
        "code": "def web(self, s: RagState):",
        "explanation": "Defines the permission-gated web node."
      },
      {
        "code": "if s[\"web_gates\"] >= MAX_WEB_GATES:",
        "explanation": "Checks the per-run gate limit."
      },
      {
        "code": "return self.refuse(\"web\", \"web_gate_exhausted\")",
        "explanation": "Refuses a repeat gate attempt."
      },
      {
        "code": "source = guarded_search(s[\"question\"], s[\"source\"], self.open_search)",
        "explanation": "Calls actual D03-M06 guarded search with original question."
      },
      {
        "code": "updates = dict(source=source, web_gates=s[\"web_gates\"]+1, web_calls=source.web_calls)",
        "explanation": "Records gate entry and actual search call count."
      },
      {
        "code": "if source.status != \"web_evidence\":",
        "explanation": "Requires actual permitted evidence."
      },
      {
        "code": "return self.refuse(\"web\", source.reason, **updates)",
        "explanation": "Refuses missing or denied evidence."
      },
      {
        "code": "return self.event(\"web\", \"permitted_web_candidates\", \"draft\", **updates)",
        "explanation": "Proceeds only with permitted candidates."
      }
    ],
    "interview": {
      "question": "Can a rejected web permission trigger a search retry?",
      "answer": "No. The gate is entered at most once."
    }
  },
  "step:43": {
    "title": "Run actual independent draft validation",
    "overview": "Use the prior generator and grounding validator together as one actual graph node. On direct routes, the same function invokes the separate direct validator rather than evidence grounding.",
    "lines": [
      {
        "code": "def draft(self, s: RagState):",
        "explanation": "Defines generation and validation node."
      },
      {
        "code": "draft = generate_and_grade(self.adapter, s[\"question\"], s[\"source\"])",
        "explanation": "Runs actual earlier draft validation."
      },
      {
        "code": "if draft.status in {\"grounded\", \"direct_valid\"}:",
        "explanation": "Checks supported factual or validated direct outcome."
      },
      {
        "code": "return self.event(\"draft\", draft.status, \"usefulness\", draft=draft)",
        "explanation": "Routes approved candidates to usefulness."
      },
      {
        "code": "if draft.status == \"invalid\" and can_regenerate(s):",
        "explanation": "Checks invalid factual result and available credit."
      },
      {
        "code": "return self.event(\"draft\", draft.reason, \"regenerate\", draft=draft)",
        "explanation": "Routes eligible failure to regeneration."
      },
      {
        "code": "reason = \"correction_budget_exhausted\" if draft.status == \"invalid\" else draft.reason",
        "explanation": "Chooses explicit exhaustion or prior rejection reason."
      },
      {
        "code": "return self.refuse(\"draft\", reason, draft=draft)",
        "explanation": "Refuses unapproved terminal candidates."
      }
    ],
    "interview": {
      "question": "Can a direct invalid transformation enter factual regeneration?",
      "answer": "No. It terminates on its separate validation path."
    }
  },
  "step:44": {
    "title": "Count regeneration as its own corrective action",
    "overview": "Regenerating uses the same selected evidence and original question, not a new retrieval query. Check both global and draft-specific caps before reserving the action and running the draft node.",
    "lines": [
      {
        "code": "def regenerate(self, s: RagState):",
        "explanation": "Defines the bounded regeneration node."
      },
      {
        "code": "if not can_regenerate(s):",
        "explanation": "Checks draft and global correction budgets."
      },
      {
        "code": "return self.refuse(\"regenerate\", \"correction_budget_exhausted\")",
        "explanation": "Refuses when they are exhausted."
      },
      {
        "code": "return self.event(\"regenerate\", \"regeneration_reserved\", \"draft\",",
        "explanation": "Records the reserved correction action."
      },
      {
        "code": "regenerations=s[\"regenerations\"]+1, draft=None)",
        "explanation": "Increments regeneration count and clears stale candidate."
      }
    ],
    "interview": {
      "question": "Is the initial draft counted as a regeneration?",
      "answer": "No. Only corrective attempts after failure count."
    }
  },
  "step:45": {
    "title": "Judge usefulness and share the remaining correction budget",
    "overview": "Invoke the actual prior separate usefulness grader using a credit derived from both limits. Record any actual rewrite attempt it makes and never accept an unhelpful candidate.",
    "lines": [
      {
        "code": "def usefulness(self, s: RagState):",
        "explanation": "Defines the actual usefulness node."
      },
      {
        "code": "decision = grade_usefulness(self.adapter, s[\"draft\"], rewrite_credit=int(can_rewrite(s)))",
        "explanation": "Calls prior separate grader with real remaining credit."
      },
      {
        "code": "count = s[\"rewrites\"] + decision.rewrite_attempts",
        "explanation": "Adds actual rewrite attempts."
      },
      {
        "code": "if decision.status == \"useful\":",
        "explanation": "Checks separately useful result."
      },
      {
        "code": "return self.event(\"usefulness\", \"useful_by_judge\", \"finish\", status=\"accepted\",",
        "explanation": "Routes accepted unchanged answer to terminal node."
      },
      {
        "code": "reason=\"useful_by_judge\", answer=decision.answer, rewrites=count)",
        "explanation": "Stores only the approved answer."
      },
      {
        "code": "if decision.status == \"rewrite_ready\":",
        "explanation": "Checks the actual valid rewrite handoff."
      },
      {
        "code": "return self.event(\"usefulness\", \"unhelpful_rewrite_ready\", \"retrieve\", query=decision.rewritten_query, rewrites=count)",
        "explanation": "Routes fresh local retrieval using the proposal."
      }
    ],
    "interview": {
      "question": "What happens to an unhelpful grounded answer?",
      "answer": "It receives one eligible rewrite handoff or refusal, never acceptance."
    }
  },
  "step:46": {
    "title": "Handle negative and malformed usefulness and finalize",
    "overview": "A failed or malformed usefulness decision must have no final answer. The finish node records the controlled terminal outcome without exposing private intermediate model text.",
    "lines": [
      {
        "code": "return self.refuse(\"usefulness\", decision.reason, rewrites=count)",
        "explanation": "Refuses any remaining usefulness outcome."
      },
      {
        "code": "def finish(self, s: RagState):",
        "explanation": "Defines the actual terminal node."
      },
      {
        "code": "return self.event(\"finish\", s[\"status\"], \"end\")",
        "explanation": "Records the terminal status for the trace."
      }
    ],
    "interview": {
      "question": "Why record a finish event?",
      "answer": "It makes normal termination visible in the executed path."
    }
  },
  "file:src/adaptive_rag_graph/graph.py": {
    "title": "Create LangGraph wiring and execution",
    "overview": "The node functions now implement actual prior operations and return allowed next-node names. Assemble them in the genuine StateGraph and project only safe report fields.",
    "lines": [
      {
        "code": "touch src/adaptive_rag_graph/graph.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "What distinguishes a StateGraph from a loop drawn in a diagram?",
      "answer": "The compiled framework executes actual nodes and conditional edges."
    }
  },
  "step:48": {
    "title": "Import actual graph and guard interfaces",
    "overview": "Import the pinned framework, recursion exception and tracing control. Explicitly disable external tracing because internal state may contain private queries and evidence, even though our report excludes them.",
    "lines": [
      {
        "code": "from dataclasses import asdict",
        "explanation": "Imports trace record serialization."
      },
      {
        "code": "from time import perf_counter",
        "explanation": "Imports actual elapsed-time measurement."
      },
      {
        "code": "from langgraph.errors import GraphRecursionError",
        "explanation": "Imports the framework recursion guard."
      },
      {
        "code": "from langgraph.graph import END, START, StateGraph",
        "explanation": "Imports genuine StateGraph and start/end markers."
      },
      {
        "code": "from langsmith import tracing_context",
        "explanation": "Imports tracing configuration."
      },
      {
        "code": "from .budget import BudgetedAdapter, ModelLimitReached",
        "explanation": "Imports independent model call limit."
      },
      {
        "code": "from .nodes import Nodes",
        "explanation": "Imports actual node methods."
      },
      {
        "code": "from .state import MAX_MODEL_CALLS, RECURSION_LIMIT, RagState, TraceEvent, initial_state",
        "explanation": "Imports typed state and caps."
      }
    ],
    "interview": {
      "question": "Why disable external tracing?",
      "answer": "Private intermediate state should not be automatically sent to a tracing service."
    }
  },
  "step:49": {
    "title": "Declare explicit allowed outgoing edges",
    "overview": "Instead of arbitrary model-selected node names, list every allowed transition in code. This edge map becomes the sole routing surface used by the genuine graph engine.",
    "lines": [
      {
        "code": "EDGES = {",
        "explanation": "Defines the explicit graph edge map."
      },
      {
        "code": "\"route\": (\"retrieve\", \"web\", \"draft\"),",
        "explanation": "Routes actual classifier paths."
      },
      {
        "code": "\"retrieve\": (\"grade\", \"finish\"),",
        "explanation": "Allows retrieval success or refusal."
      },
      {
        "code": "\"grade\": (\"draft\", \"rewrite\", \"web\", \"finish\"),",
        "explanation": "Routes by actual relevance and limits."
      },
      {
        "code": "\"rewrite\": (\"retrieve\", \"web\", \"finish\"),",
        "explanation": "Allows rewrite success or guarded fallback."
      },
      {
        "code": "\"web\": (\"draft\", \"finish\"),",
        "explanation": "Allows web candidates or refusal."
      },
      {
        "code": "\"draft\": (\"usefulness\", \"regenerate\", \"finish\"),",
        "explanation": "Routes draft approval, regeneration or refusal."
      }
    ],
    "interview": {
      "question": "Can generated text select an arbitrary new graph node?",
      "answer": "No. Only application-defined edges are permitted."
    }
  },
  "step:50": {
    "title": "Complete correction and terminal edges",
    "overview": "The correction loop returns only to drafting or retrieval. Finish is the sole normal terminal node, while the framework’s recursion and model budget guards can stop execution safely.",
    "lines": [
      {
        "code": "\"regenerate\": (\"draft\", \"finish\"),",
        "explanation": "Allows regeneration to draft or refuse."
      },
      {
        "code": "\"usefulness\": (\"retrieve\", \"finish\"),",
        "explanation": "Allows usefulness handoff or terminal result."
      },
      {
        "code": "}",
        "explanation": "Closes the allowed edge map."
      }
    ],
    "interview": {
      "question": "What edge implements a usefulness rewrite handoff?",
      "answer": "usefulness to retrieve."
    }
  },
  "step:51": {
    "title": "Compile a genuine typed StateGraph",
    "overview": "Register each actual node method on the typed state builder. Use explicit conditional path maps, the start edge and final end edge so the framework executes the declared topology.",
    "lines": [
      {
        "code": "def build_graph(nodes: Nodes):",
        "explanation": "Defines graph construction."
      },
      {
        "code": "builder = StateGraph(RagState)",
        "explanation": "Instantiates genuine typed StateGraph."
      },
      {
        "code": "for node, targets in EDGES.items():",
        "explanation": "Iterates explicit allowed transitions."
      },
      {
        "code": "builder.add_node(node, getattr(nodes, node))",
        "explanation": "Registers actual bound node method."
      },
      {
        "code": "builder.add_conditional_edges(node, lambda state: state[\"next_node\"], {t:t for t in targets})",
        "explanation": "Registers conditional edge with strict destinations."
      },
      {
        "code": "builder.add_node(\"finish\", nodes.finish)",
        "explanation": "Registers the terminal node."
      },
      {
        "code": "builder.add_edge(START, \"route\")",
        "explanation": "Connects framework start to routing."
      },
      {
        "code": "builder.add_edge(\"finish\", END)",
        "explanation": "Connects normal finish to framework end."
      }
    ],
    "interview": {
      "question": "Where does the graph begin?",
      "answer": "START connects to the actual route node."
    }
  },
  "step:52": {
    "title": "Return the compiled executable graph",
    "overview": "Compile the registered nodes and conditional transitions into a runnable LangGraph application. Execution will stream completed state values rather than fabricating a node path from expected labels.",
    "lines": [
      {
        "code": "return builder.compile()",
        "explanation": "Compiles the real framework graph."
      }
    ],
    "interview": {
      "question": "Does the compiled graph guarantee semantic correctness?",
      "answer": "No. It executes the application’s defined validation and control rules."
    }
  },
  "step:53": {
    "title": "Project only safe metadata and accepted answer",
    "overview": "Keep private graph fields out of the report. Include accepted output intentionally, controlled reason, initial route, backend, actual elapsed time, independent model attempts and bounded correction counters.",
    "lines": [
      {
        "code": "def report(state: RagState, adapter: BudgetedAdapter, elapsed: float) -> dict:",
        "explanation": "Defines the explicit public report projection."
      },
      {
        "code": "return dict(status=state[\"status\"], reason=state[\"reason\"], answer=state[\"answer\"],",
        "explanation": "Only returns the selected approved answer."
      },
      {
        "code": "route=state[\"route\"], backend=adapter.settings.backend, model_calls=adapter.calls,",
        "explanation": "Reports original route and backend with actual chat attempts."
      },
      {
        "code": "elapsed_ms=round(elapsed*1000, 3), search_rewrites=state[\"rewrites\"],",
        "explanation": "Reports measured latency and bounded search rewrites."
      },
      {
        "code": "draft_regenerations=state[\"regenerations\"], corrections=state[\"rewrites\"]+state[\"regenerations\"],",
        "explanation": "Reports draft regenerations and combined budget usage."
      },
      {
        "code": "retrieval_attempts=state[\"retrievals\"], web_gate_entries=state[\"web_gates\"], web_calls=state[\"web_calls\"],",
        "explanation": "Reports retrieval and external gate counters."
      },
      {
        "code": "correction_applied=bool(state[\"rewrites\"]+state[\"regenerations\"]), trace=[asdict(t) for t in state[\"trace\"]])",
        "explanation": "Reports correction flag and content-free trace."
      }
    ],
    "interview": {
      "question": "Does the trace contain the original question or retrieved text?",
      "answer": "No. It contains only fixed codes and numeric counters."
    }
  },
  "step:54": {
    "title": "Validate run inputs and trusted guard settings",
    "overview": "Accept only a bounded nonempty original question and exact Boolean web permission. Permit smaller trusted caps for safety tests, but never higher values than the fixed defaults.",
    "lines": [
      {
        "code": "def run_graph(question, chunks, adapter, embeddings, open_search, *, allow_web=False,",
        "explanation": "Defines the public graph runner."
      },
      {
        "code": "recursion_limit=RECURSION_LIMIT, model_limit=MAX_MODEL_CALLS):",
        "explanation": "Exposes trusted lowerable guard ceilings."
      },
      {
        "code": "if not isinstance(question, str) or not question.strip() or len(question) > 4000 or type(allow_web) is not bool:",
        "explanation": "Checks original input and exact permission."
      },
      {
        "code": "raise ValueError(\"invalid_input\")",
        "explanation": "Rejects malformed run inputs."
      },
      {
        "code": "if type(recursion_limit) is not int or not 1 <= recursion_limit <= RECURSION_LIMIT:",
        "explanation": "Checks the recursion guard range."
      },
      {
        "code": "raise ValueError(\"invalid_recursion_limit\")",
        "explanation": "Rejects invalid recursion ceiling."
      },
      {
        "code": "if type(model_limit) is not int or not 1 <= model_limit <= MAX_MODEL_CALLS:",
        "explanation": "Checks global model attempt range."
      },
      {
        "code": "raise ValueError(\"invalid_model_limit\")",
        "explanation": "Rejects invalid model limit."
      }
    ],
    "interview": {
      "question": "Can a caller raise the caps above the fixed maximum?",
      "answer": "No. Only equal or smaller trusted bounds are accepted."
    }
  },
  "step:55": {
    "title": "Stream actual completed graph states with tracing disabled",
    "overview": "Start a fresh counter and state, measure elapsed execution time, and stream actual completed values under the recursion limit. Disable external LangSmith tracing around graph execution.",
    "lines": [
      {
        "code": "start = perf_counter()",
        "explanation": "Starts actual elapsed-time measurement."
      },
      {
        "code": "bounded = BudgetedAdapter(adapter, model_limit)",
        "explanation": "Wraps actual model for independent request cap."
      },
      {
        "code": "state = initial_state(question)",
        "explanation": "Initializes fresh typed state."
      },
      {
        "code": "graph = build_graph(Nodes(bounded, chunks, embeddings, open_search, allow_web))",
        "explanation": "Compiles the actual per-run node graph."
      },
      {
        "code": "try:",
        "explanation": "Begins execution guard."
      },
      {
        "code": "with tracing_context(enabled=False):",
        "explanation": "Disables external tracing."
      },
      {
        "code": "for state in graph.stream(state, config={\"recursion_limit\":recursion_limit}, stream_mode=\"values\"):",
        "explanation": "Streams real completed state values with recursion cap."
      },
      {
        "code": "pass",
        "explanation": "Keeps the most recent completed state."
      }
    ],
    "interview": {
      "question": "Why stream state instead of guessing the executed path?",
      "answer": "It preserves actual completed node updates, including before guard exhaustion."
    }
  },
  "step:56": {
    "title": "Fail closed on framework or model-budget exhaustion",
    "overview": "The framework recursion exception and independent model cap must never return an accepted partial draft. Preserve the last completed trace and append an explicit guard event.",
    "lines": [
      {
        "code": "except (GraphRecursionError, ModelLimitReached) as exc:",
        "explanation": "Catches actual global execution guards."
      },
      {
        "code": "reason = \"recursion_limit\" if isinstance(exc, GraphRecursionError) else \"model_call_limit\"",
        "explanation": "Distinguishes the two terminal guard reasons."
      },
      {
        "code": "state = dict(state, status=\"refused\", reason=reason, answer=None,",
        "explanation": "Clears accepted output on guard exhaustion."
      },
      {
        "code": "trace=state[\"trace\"]+[TraceEvent(\"guard\", reason, bounded.calls)])",
        "explanation": "Appends metadata-only guard event."
      },
      {
        "code": "return report(state, bounded, perf_counter()-start)",
        "explanation": "Returns explicit projected measured report."
      }
    ],
    "interview": {
      "question": "What happens when a guard stops execution?",
      "answer": "The result refuses with a controlled reason and the last completed path."
    }
  },
  "file:src/adaptive_rag_graph/fixture.py": {
    "title": "Create independent queued model responses",
    "overview": "A multi-step graph needs separate responses for repeated operations. Build a fixture client that consumes independent stage queues in actual invocation order and records the payloads.",
    "lines": [
      {
        "code": "touch src/adaptive_rag_graph/fixture.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Why use response queues instead of one static reply?",
      "answer": "The graph can repeat drafting or retrieval grading with different outcomes."
    }
  },
  "step:58": {
    "title": "Import strict fixture and real adapter tools",
    "overview": "Use the earlier duplicate-key JSON helper and genuine response object with the actual adapter. The controlled client records real serialized inputs and returns independent model replies.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports structured JSON parsing."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports input file paths."
      },
      {
        "code": "from langchain_core.messages import AIMessage",
        "explanation": "Imports the actual model response type."
      },
      {
        "code": "from document_grader.validation import unique_keys",
        "explanation": "Reuses strict duplicate-key parser."
      },
      {
        "code": "from switchable_llm.adapter import Adapter",
        "explanation": "Imports genuine earlier model adapter."
      },
      {
        "code": "from switchable_llm.config import load_settings",
        "explanation": "Loads actual trusted model settings."
      }
    ],
    "interview": {
      "question": "Does the fixture replace the real node functions?",
      "answer": "No. Only model request responses are controlled."
    }
  },
  "step:59": {
    "title": "Validate exact fixture shape and identity",
    "overview": "Read independent newline-delimited cases with an ID, original question and response queues. Reject additional fields and duplicate IDs so fixture selection cannot accidentally use ambiguous records.",
    "lines": [
      {
        "code": "def load_cases(path: Path) -> dict:",
        "explanation": "Defines explicit fixture loading."
      },
      {
        "code": "cases = {}",
        "explanation": "Indexes cases by unique ID."
      },
      {
        "code": "for line in path.read_text(encoding=\"utf-8\").splitlines():",
        "explanation": "Reads each independent JSON record."
      },
      {
        "code": "row = json.loads(line, object_pairs_hook=unique_keys)",
        "explanation": "Rejects duplicate JSON keys."
      },
      {
        "code": "if not isinstance(row, dict) or set(row) != {\"id\",\"question\",\"replies\"}:",
        "explanation": "Requires exact outer fields."
      },
      {
        "code": "raise ValueError(\"invalid_fixture\")",
        "explanation": "Rejects malformed fixture records."
      },
      {
        "code": "if not isinstance(row[\"id\"], str) or not row[\"id\"].strip() or row[\"id\"] in cases:",
        "explanation": "Checks unique nonempty scenario identifier."
      }
    ],
    "interview": {
      "question": "Does each fixture case need a unique identifier?",
      "answer": "Yes, even when multiple cases share the same question."
    }
  },
  "step:60": {
    "title": "Require stage response queues",
    "overview": "Validate the original question and ensure the replies object contains lists keyed by recognized operation names. Deliberately malformed individual replies remain valid test inputs for rejection paths.",
    "lines": [
      {
        "code": "raise ValueError(\"invalid_fixture\")",
        "explanation": "Rejects invalid scenario ID."
      },
      {
        "code": "if not isinstance(row[\"question\"], str) or not row[\"question\"].strip():",
        "explanation": "Checks original question identity."
      },
      {
        "code": "raise ValueError(\"invalid_fixture\")",
        "explanation": "Rejects empty or invalid questions."
      },
      {
        "code": "if not isinstance(row[\"replies\"], dict) or not all(isinstance(v,list) for v in row[\"replies\"].values()):",
        "explanation": "Checks response queues are arrays."
      },
      {
        "code": "raise ValueError(\"invalid_fixture\")",
        "explanation": "Rejects invalid queue type."
      },
      {
        "code": "if set(row[\"replies\"]) - {\"route\",\"grade\",\"rewrite\",\"draft\",\"grounding\",\"direct\",\"direct_judge\",\"usefulness\"}:",
        "explanation": "Restricts queue names to actual operations."
      },
      {
        "code": "raise ValueError(\"invalid_fixture\")",
        "explanation": "Rejects unknown operation keys."
      },
      {
        "code": "cases[row[\"id\"]] = row",
        "explanation": "Registers validated scenario."
      }
    ],
    "interview": {
      "question": "Why allow invalid JSON strings inside queues?",
      "answer": "They test the actual model-output validation path."
    }
  },
  "step:61": {
    "title": "Return nonempty fixture table and independent queues",
    "overview": "Keep each run’s response queues independent of others. Copy each list before consumption so repeated tests and CLI runs cannot mutate the original shared scenario data.",
    "lines": [
      {
        "code": "if not cases:",
        "explanation": "Checks at least one scenario exists."
      },
      {
        "code": "raise ValueError(\"invalid_fixture\")",
        "explanation": "Rejects empty fixture files."
      },
      {
        "code": "return cases",
        "explanation": "Returns the fixture table."
      },
      {
        "code": "class ScenarioClient:",
        "explanation": "Defines test model client."
      },
      {
        "code": "def __init__(self, case):",
        "explanation": "Receives one independent scenario."
      },
      {
        "code": "self.replies = {k:list(v) for k,v in case[\"replies\"].items()}",
        "explanation": "Copies queues for this run."
      },
      {
        "code": "self.requests = []",
        "explanation": "Initializes actual request log."
      }
    ],
    "interview": {
      "question": "Why copy each response queue?",
      "answer": "One graph run must not consume responses belonging to another."
    }
  },
  "step:62": {
    "title": "Recognize actual existing prompt markers",
    "overview": "The prior rewriter, draft and router use different structured delimiters. Determine the real operation from its serialized payload, enabling a single adapter for all earlier stages.",
    "lines": [
      {
        "code": "def invoke(self, messages):",
        "explanation": "Implements genuine chat client invocation."
      },
      {
        "code": "text = messages[-1][1]",
        "explanation": "Reads the actual human prompt."
      },
      {
        "code": "if \"\\nREWRITE_JSON\\n\" in text:",
        "explanation": "Recognizes the existing rewrite marker."
      },
      {
        "code": "kind, data = \"rewrite\", json.loads(text.split(\"\\nREWRITE_JSON\\n\",1)[1])",
        "explanation": "Parses actual original-question rewrite payload."
      },
      {
        "code": "elif \"\\nTASK_JSON\\n\" in text:",
        "explanation": "Recognizes prior structured task marker."
      },
      {
        "code": "data = json.loads(text.split(\"\\nTASK_JSON\\n\",1)[1])",
        "explanation": "Parses actual task payload."
      },
      {
        "code": "kind = data[\"kind\"]",
        "explanation": "Extracts the stage name."
      }
    ],
    "interview": {
      "question": "Which prior prompt marker identifies rewriting?",
      "answer": "REWRITE_JSON."
    }
  },
  "step:63": {
    "title": "Select routing or batch grading and record actual requests",
    "overview": "The prior router and relevance grader share a delimiter but include different structured fields. Distinguish them by the actual payload, then consume exactly one scripted response.",
    "lines": [
      {
        "code": "else:",
        "explanation": "Handles existing shared input delimiter."
      },
      {
        "code": "data = json.loads(text.split(\"\\nINPUT_JSON\\n\",1)[1])",
        "explanation": "Parses genuine route or grade data."
      },
      {
        "code": "kind = \"grade\" if \"documents\" in data else \"route\"",
        "explanation": "Identifies relevance by document list."
      },
      {
        "code": "self.requests.append({\"kind\":kind, **data})",
        "explanation": "Records the actual serialized operation."
      },
      {
        "code": "queue = self.replies.get(kind, [])",
        "explanation": "Selects its independent reply queue."
      },
      {
        "code": "if not queue:",
        "explanation": "Checks a reply is available."
      },
      {
        "code": "raise RuntimeError(\"unexpected_fixture_call\")",
        "explanation": "Rejects unexpected calls."
      },
      {
        "code": "reply = queue.pop(0)",
        "explanation": "Consumes the next response."
      }
    ],
    "interview": {
      "question": "What indicates the relevance grader was called?",
      "answer": "The actual serialized payload contains documents."
    }
  },
  "step:64": {
    "title": "Build batch labels for the actual retrieved IDs",
    "overview": "For a fixture relevance label list generate one structured Boolean grade per actual retrieved document, preserving exact IDs. Other controlled responses are returned exactly as authored.",
    "lines": [
      {
        "code": "if kind == \"grade\" and isinstance(reply,list):",
        "explanation": "Handles independent relevance labels."
      },
      {
        "code": "reply = {\"grades\":[{\"id\":d[\"id\"],\"relevant\":d[\"id\"] in reply} for d in data[\"documents\"]]}",
        "explanation": "Builds exact ID-preserving fixture grading response."
      },
      {
        "code": "return AIMessage(content=reply if isinstance(reply,str) else json.dumps(reply))",
        "explanation": "Returns actual message object."
      },
      {
        "code": "def fixture_adapter(case) -> Adapter:",
        "explanation": "Defines the fixture factory."
      },
      {
        "code": "return Adapter(load_settings(), ScenarioClient(case), \"fixture\")",
        "explanation": "Wraps client with genuine previous adapter."
      }
    ],
    "interview": {
      "question": "Are the retrieved documents fictional graph results?",
      "answer": "No. Actual vector retrieval selects them; only model labels are scripted."
    }
  },
  "file:fixtures/cases.jsonl": {
    "title": "Create independent branch scenarios",
    "overview": "Author response sequences for successful, corrective, exhausted, permission-gated and direct routes. Each scenario is a distinct fixture that drives actual model calls rather than declaring the graph path.",
    "lines": [
      {
        "code": "touch fixtures/cases.jsonl",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "How are graph paths determined?",
      "answer": "The genuine nodes compute them from controlled model responses."
    }
  },
  "step:66": {
    "title": "Label initial success and grounding regeneration",
    "overview": "Provide independent successful grading and candidate judgments, plus weak local recovery and unsupported claims. Sequential responses let the actual graph choose recovery or stop after exhaustion.",
    "lines": [
      {
        "code": "{\"id\": \"A01\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}",
        "explanation": "Initial local success."
      },
      {
        "code": "{\"id\": \"A02\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}",
        "explanation": "Weak local query corrected to adequate retrieval."
      },
      {
        "code": "{\"id\": \"A03\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}",
        "explanation": "Unsupported claim followed by good draft."
      },
      {
        "code": "{\"id\": \"A04\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}",
        "explanation": "Three unsupported drafts exhaust regeneration credit."
      }
    ],
    "interview": {
      "question": "Which case exercises two regeneration actions?",
      "answer": "A04, which starts with a draft and then attempts two corrective drafts."
    }
  },
  "step:67": {
    "title": "Label mixed correction and unhelpful answer cases",
    "overview": "Mix search rewriting and failed drafting to test their shared budget. Include a supported off-topic answer, an already spent rewrite credit and explicit web recommendation.",
    "lines": [
      {
        "code": "{\"id\": \"A05\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}",
        "explanation": "Prior rewrite permits only one regeneration."
      },
      {
        "code": "{\"id\": \"A06\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E1\", \"E2\", \"E8\"], [\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}, {\"useful\": true, \"reason\": \"Answers the original task.\"}], \"rewrite\": [{\"query\": \"index key mapping fast lookup narrow query relevant records\"}]}}",
        "explanation": "Off-topic supported answer uses one rewrite then succeeds."
      },
      {
        "code": "{\"id\": \"A07\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}]}}",
        "explanation": "Earlier rewrite leaves no usefulness rewrite credit."
      },
      {
        "code": "{\"id\": \"A08\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}]}}",
        "explanation": "Web route must pass the actual gate."
      }
    ],
    "interview": {
      "question": "Why is A05 limited to one regeneration?",
      "answer": "Its earlier search rewrite spent one of two global correction actions."
    }
  },
  "step:68": {
    "title": "Label web and source-free direct outcomes",
    "overview": "Add permitted web support and three separate direct task paths. Direct transformations require no local evidence and should never enter a factual rewrite or regeneration loop.",
    "lines": [
      {
        "code": "{\"id\": \"A09\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}], \"draft\": [{\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}",
        "explanation": "Permitted web candidate passes both judges."
      },
      {
        "code": "{\"id\": \"A10\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"LOCAL RETRIEVAL\"}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}",
        "explanation": "Exact uppercase passes direct validation and usefulness."
      },
      {
        "code": "{\"id\": \"A11\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"LOCAL RETRIEVAL\"}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}]}}",
        "explanation": "Negative direct usefulness safely refuses."
      },
      {
        "code": "{\"id\": \"A12\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"WRONG\"}]}}",
        "explanation": "Wrong transformation fails before usefulness."
      }
    ],
    "interview": {
      "question": "How is direct validation different from evidence grounding?",
      "answer": "It checks the requested literal transformation rather than retrieved support."
    }
  },
  "step:69": {
    "title": "Label weak fallback and malformed judge cases",
    "overview": "Persistent weak evidence may reach the permission gate once after rewriting. Invalid batch or usefulness model outputs are distinct refusal cases and cannot fabricate accepted results.",
    "lines": [
      {
        "code": "{\"id\": \"A13\", \"question\": \"Which backup protects data from power outages?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[], []], \"rewrite\": [{\"query\": \"backup for power outages\"}]}}",
        "explanation": "Weak backup evidence reaches denied gate."
      },
      {
        "code": "{\"id\": \"A14\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[], []], \"rewrite\": [{\"query\": \"index vector query\"}], \"draft\": [{\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}",
        "explanation": "Weak vector query reaches permitted fake web fallback."
      },
      {
        "code": "{\"id\": \"A15\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [\"not JSON\"]}}",
        "explanation": "Malformed batch grade stops."
      },
      {
        "code": "{\"id\": \"A16\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": \"yes\", \"reason\": \"invalid\"}]}}",
        "explanation": "Malformed usefulness verdict stops."
      }
    ],
    "interview": {
      "question": "What separates a weak grade from a malformed grade?",
      "answer": "Weak grading provides valid results with too few relevant hits; malformed grading is unreliable."
    }
  },
  "step:70": {
    "title": "Label invalid rewrite, repeated web guard and abstention",
    "overview": "Include a malformed local rewrite, a web result that cannot reopen the gate after local correction, malformed grounding recovery and an explicit empty draft candidate.",
    "lines": [
      {
        "code": "{\"id\": \"A17\", \"question\": \"Which backup protects data from power outages?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[]], \"rewrite\": [\"not JSON\"]}}",
        "explanation": "Invalid rewrite reaches guarded fallback."
      },
      {
        "code": "{\"id\": \"A18\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}], \"draft\": [{\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}], \"rewrite\": [{\"query\": \"index vector query\"}], \"grade\": [[]]}}",
        "explanation": "Web then local weak retrieval cannot reopen web gate."
      },
      {
        "code": "{\"id\": \"A19\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [\"not JSON\", {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}",
        "explanation": "Malformed grounding recovers with one regeneration."
      },
      {
        "code": "{\"id\": \"A20\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": []}]}}",
        "explanation": "Empty claims abstain."
      }
    ],
    "interview": {
      "question": "Can an unhelpful web candidate trigger another web search after local rewriting?",
      "answer": "No. The single web gate entry was already consumed."
    }
  },
  "step:71": {
    "title": "Label failed usefulness rewrite and successful second regeneration",
    "overview": "Exercise a valid negative usefulness verdict followed by invalid rewrite output. Also verify the second bounded draft regeneration may succeed without any search rewrite action.",
    "lines": [
      {
        "code": "{\"id\": \"A21\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E1\", \"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}], \"rewrite\": [\"not JSON\"]}}",
        "explanation": "Invalid usefulness rewrite consumes credit and refuses."
      },
      {
        "code": "{\"id\": \"A22\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}",
        "explanation": "Second draft regeneration succeeds."
      }
    ],
    "interview": {
      "question": "Can the last allowed regeneration still be accepted?",
      "answer": "Yes, if it passes both validation and usefulness."
    }
  },
  "file:src/adaptive_rag_graph/cli.py": {
    "title": "Create the installed adaptive RAG command",
    "overview": "Connect configuration, corpus loading, checked embeddings and either actual model or independent fixture client to the graph. The command can project trace-only metadata without an answer.",
    "lines": [
      {
        "code": "touch src/adaptive_rag_graph/cli.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Why provide trace-only output?",
      "answer": "It avoids returning even the accepted answer when sharing diagnostic metadata."
    }
  },
  "step:73": {
    "title": "Import the actual runtime and config helpers",
    "overview": "Use the prior model configuration, checked local embedding factory and controlled corpus loading. Import trusted web permission and actual provider construction without copying earlier security policy.",
    "lines": [
      {
        "code": "import argparse",
        "explanation": "Imports console arguments."
      },
      {
        "code": "import json",
        "explanation": "Imports JSON output."
      },
      {
        "code": "import os",
        "explanation": "Imports environment settings."
      },
      {
        "code": "import sys",
        "explanation": "Imports stderr support."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports file paths."
      },
      {
        "code": "from local_retrieval.embeddings import get_embeddings",
        "explanation": "Uses actual checked embeddings."
      },
      {
        "code": "from local_retrieval.records import RetrievalError, load_chunks",
        "explanation": "Uses prior corpus validation and errors."
      },
      {
        "code": "from switchable_llm.adapter import get_llm",
        "explanation": "Uses genuine configured chat adapter."
      }
    ],
    "interview": {
      "question": "Which interface constructs actual local embeddings?",
      "answer": "get_embeddings from D03-M02."
    }
  },
  "step:74": {
    "title": "Import graph, fixtures and trusted web policy",
    "overview": "The CLI selects one independently scripted case or genuine inference explicitly. Existing web permission remains separate from optional external chat authorization, and the default search provider is fake.",
    "lines": [
      {
        "code": "from switchable_llm.config import BackendError, load_settings",
        "explanation": "Imports model config and error type."
      },
      {
        "code": "from web_fallback.cli import open_provider",
        "explanation": "Imports actual earlier provider factory."
      },
      {
        "code": "from web_fallback.policy import parse_allow_web",
        "explanation": "Imports strict trusted web policy."
      },
      {
        "code": "from .fixture import fixture_adapter, load_cases",
        "explanation": "Imports independent scenario client."
      },
      {
        "code": "from .graph import run_graph",
        "explanation": "Imports actual graph runner."
      },
      {
        "code": "from .state import MAX_MODEL_CALLS, RECURSION_LIMIT",
        "explanation": "Imports trusted execution ceilings."
      }
    ],
    "interview": {
      "question": "Does selecting a provider authorize web access?",
      "answer": "No. The existing ALLOW_WEB policy remains mandatory."
    }
  },
  "step:75": {
    "title": "Declare original question and exclusive mode",
    "overview": "The installed command requires one original question and a corpus. Require either a fixture case or genuine inference, keeping scripted examples separate from real model execution.",
    "lines": [
      {
        "code": "def main() -> int:",
        "explanation": "Defines the public command function."
      },
      {
        "code": "parser = argparse.ArgumentParser(description=\"Bounded adaptive RAG graph\")",
        "explanation": "Declares command-line purpose."
      },
      {
        "code": "parser.add_argument(\"question\")",
        "explanation": "Accepts exact original user question."
      },
      {
        "code": "parser.add_argument(\"--corpus\", type=Path, required=True)",
        "explanation": "Requires a validated corpus file."
      },
      {
        "code": "mode = parser.add_mutually_exclusive_group(required=True)",
        "explanation": "Requires exclusive execution mode."
      },
      {
        "code": "mode.add_argument(\"--case\")",
        "explanation": "Selects an independent scenario."
      },
      {
        "code": "mode.add_argument(\"--live\", action=\"store_true\")",
        "explanation": "Explicitly selects genuine inference."
      }
    ],
    "interview": {
      "question": "Can fixture mode be combined with live mode?",
      "answer": "No. The modes are mutually exclusive."
    }
  },
  "step:76": {
    "title": "Expose lowerable guards and consent options",
    "overview": "Expose fixture path, optional deterministic embeddings and explicit API consent. The trusted caller can lower execution ceilings to demonstrate guard exhaustion but cannot raise them above defaults.",
    "lines": [
      {
        "code": "parser.add_argument(\"--fixtures\", type=Path, default=Path(\"fixtures/cases.jsonl\"))",
        "explanation": "Selects independent fixture file."
      },
      {
        "code": "parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")",
        "explanation": "Optionally fixes embeddings in live mode."
      },
      {
        "code": "parser.add_argument(\"--allow-api\", action=\"store_true\")",
        "explanation": "Requires explicit external chat consent."
      },
      {
        "code": "parser.add_argument(\"--provider\", choices=(\"fake\",\"tavily\"), default=\"fake\")",
        "explanation": "Defaults to real earlier fake provider."
      },
      {
        "code": "parser.add_argument(\"--recursion-limit\", type=int, default=RECURSION_LIMIT)",
        "explanation": "Supplies bounded recursion ceiling."
      },
      {
        "code": "parser.add_argument(\"--model-limit\", type=int, default=MAX_MODEL_CALLS)",
        "explanation": "Supplies bounded chat attempt ceiling."
      },
      {
        "code": "parser.add_argument(\"--trace-only\", action=\"store_true\")",
        "explanation": "Optionally suppresses the accepted answer."
      },
      {
        "code": "args = parser.parse_args()",
        "explanation": "Parses the selected options."
      }
    ],
    "interview": {
      "question": "Can a lower cap intentionally cause refusal?",
      "answer": "Yes. That is a valid controlled guard outcome."
    }
  },
  "step:77": {
    "title": "Check trusted permissions and exact fixture identity",
    "overview": "Read the existing web permission and model settings before constructing providers. Reject unauthorized live external chat, and verify that the selected fixture matches the exact original input.",
    "lines": [
      {
        "code": "try:",
        "explanation": "Starts controlled configuration handling."
      },
      {
        "code": "allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))",
        "explanation": "Parses trusted web permission."
      },
      {
        "code": "settings = load_settings()",
        "explanation": "Loads existing model settings."
      },
      {
        "code": "if args.live and settings.backend == \"api\" and not args.allow_api:",
        "explanation": "Checks explicit hosted chat consent."
      },
      {
        "code": "raise ValueError(\"external_chat_denied\")",
        "explanation": "Rejects unauthorized hosted chat."
      },
      {
        "code": "scenario = None if args.live else load_cases(args.fixtures).get(args.case)",
        "explanation": "Loads independent selected scenario."
      },
      {
        "code": "if not args.live and (scenario is None or scenario[\"question\"] != args.question):",
        "explanation": "Checks original question identity."
      },
      {
        "code": "raise ValueError(\"invalid_case\")",
        "explanation": "Rejects mismatched or missing case."
      }
    ],
    "interview": {
      "question": "Is external chat consent the same as web permission?",
      "answer": "No. They authorize different external operations."
    }
  },
  "step:78": {
    "title": "Execute the real graph using actual components",
    "overview": "Select the genuine configured model or controlled adapter and checked embedding provider. Run the real graph against validated corpus and a lazy trusted search factory with explicit limits.",
    "lines": [
      {
        "code": "adapter = get_llm() if args.live else fixture_adapter(scenario)",
        "explanation": "Selects actual configured or controlled chat adapter."
      },
      {
        "code": "embeddings = get_embeddings(fixture=not args.live or args.fixture_embeddings)",
        "explanation": "Selects checked real or deterministic embeddings."
      },
      {
        "code": "output = run_graph(args.question, load_chunks(args.corpus), adapter, embeddings,",
        "explanation": "Runs actual graph with original question and corpus."
      },
      {
        "code": "lambda: open_provider(args.provider, \"ok\"), allow_web=allow_web,",
        "explanation": "Supplies lazy provider and trusted permission."
      },
      {
        "code": "recursion_limit=args.recursion_limit, model_limit=args.model_limit)",
        "explanation": "Passes explicit trusted guard ceilings."
      },
      {
        "code": "except (ValueError, OSError, RetrievalError, BackendError):",
        "explanation": "Catches controlled input and runtime setup failures."
      },
      {
        "code": "print(\"Error: invalid input, fixture or configuration.\", file=sys.stderr)",
        "explanation": "Outputs a generic safe error."
      },
      {
        "code": "return 1",
        "explanation": "Signals invalid input or configuration."
      }
    ],
    "interview": {
      "question": "Does the browser run this Python graph?",
      "answer": "No. The simulator replays results captured from the actual installed command."
    }
  },
  "step:79": {
    "title": "Suppress accepted answer when requested and print report",
    "overview": "The explicit report includes no raw private intermediate state. When a learner requests trace-only mode, remove even the intentional accepted answer before serializing the remaining metadata.",
    "lines": [
      {
        "code": "if args.trace_only:",
        "explanation": "Checks diagnostic-only flag."
      },
      {
        "code": "output.pop(\"answer\")",
        "explanation": "Removes the potentially sensitive final answer."
      },
      {
        "code": "print(json.dumps(output, ensure_ascii=False, indent=2))",
        "explanation": "Serializes the projected result."
      },
      {
        "code": "return 0",
        "explanation": "Returns command success."
      }
    ],
    "interview": {
      "question": "Does a controlled refusal count as a CLI execution error?",
      "answer": "No. It is a valid terminal graph result."
    }
  },
  "file:tests/test_graph.py": {
    "title": "Create independent actual graph tests",
    "overview": "Verify the compiled graph using the real prior router, retrieval, grading, drafting and usefulness helpers. Explicit expected paths and counts must match actual independent request history.",
    "lines": [
      {
        "code": "touch tests/test_graph.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Why assert an exact node path?",
      "answer": "It demonstrates the framework executed the intended conditional transitions."
    }
  },
  "step:81": {
    "title": "Import testing and actual model runtime",
    "overview": "Use pytest for independent expectations and HTTPX to intercept the genuine earlier Ollama provider. The installed StateGraph and actual previous packages remain in the executed path.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports structured payload parsing."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem paths."
      },
      {
        "code": "import httpx",
        "explanation": "Imports intercepted HTTP transport."
      },
      {
        "code": "import pytest",
        "explanation": "Imports automated test runner."
      },
      {
        "code": "from switchable_llm import adapter as upstream",
        "explanation": "Imports genuine earlier SDK adapter."
      },
      {
        "code": "from local_retrieval.embeddings import get_embeddings",
        "explanation": "Uses actual checked embeddings."
      },
      {
        "code": "from local_retrieval.records import load_chunks",
        "explanation": "Uses actual previous corpus loader."
      },
      {
        "code": "from web_fallback.cli import open_provider",
        "explanation": "Uses actual previous provider factory."
      }
    ],
    "interview": {
      "question": "What does the mock HTTP test replace?",
      "answer": "Only the provider response, not the actual SDK or graph."
    }
  },
  "step:82": {
    "title": "Import the graph and locate actual corpus",
    "overview": "Load the current independent scenario table and actual earlier corpus from file-relative paths. This makes tests run after locked installation from outside the package directory.",
    "lines": [
      {
        "code": "from adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient",
        "explanation": "Imports independent fixture client and loader."
      },
      {
        "code": "from adaptive_rag_graph.graph import run_graph, EDGES",
        "explanation": "Imports actual runner and edge map."
      },
      {
        "code": "from adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS",
        "explanation": "Imports exact budget ceilings."
      },
      {
        "code": "ROOT = Path(__file__).resolve().parents[3]",
        "explanation": "Locates the shared repository root."
      },
      {
        "code": "CORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"",
        "explanation": "Uses actual previous corpus."
      },
      {
        "code": "FIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"",
        "explanation": "Locates new independent scenarios."
      },
      {
        "code": "CASES = load_cases(FIXTURES)",
        "explanation": "Loads the fixture data."
      }
    ],
    "interview": {
      "question": "Does the test create fake retrieved passages?",
      "answer": "No. The actual earlier vector index retrieves the corpus passages."
    }
  },
  "step:83": {
    "title": "Build an independent provider-open spy",
    "overview": "Track actual lazy provider construction separately from the graph’s counters. Select the fake provider by default with explicit permission only for cases designed to use web evidence.",
    "lines": [
      {
        "code": "def run_case(id, *, allow_web=None, row=None, adapter=None, **limits):",
        "explanation": "Defines the integration test helper."
      },
      {
        "code": "row = CASES[id] if row is None else row",
        "explanation": "Selects or overrides independent fixture data."
      },
      {
        "code": "adapter = fixture_adapter(row) if adapter is None else adapter",
        "explanation": "Selects actual configured or fixture adapter."
      },
      {
        "code": "opens = []",
        "explanation": "Stores independent provider-open history."
      },
      {
        "code": "def provider():",
        "explanation": "Defines lazy provider creation."
      },
      {
        "code": "opens.append(\"open\")",
        "explanation": "Records actual factory opening."
      },
      {
        "code": "return open_provider(\"fake\", \"ok\")",
        "explanation": "Returns genuine earlier fake provider."
      }
    ],
    "interview": {
      "question": "Why count provider opens independently?",
      "answer": "A graph counter alone cannot prove denied access produced no provider call."
    }
  },
  "step:84": {
    "title": "Execute the actual graph and return test observations",
    "overview": "Run genuine graph nodes with real checked local embeddings and independent fixture responses. Capture actual returned report, real adapter request history and the lazy factory count.",
    "lines": [
      {
        "code": "permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web",
        "explanation": "Selects exact trusted permission."
      },
      {
        "code": "result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),",
        "explanation": "Invokes actual runner and local corpus."
      },
      {
        "code": "provider, allow_web=permission, **limits)",
        "explanation": "Passes tracked factory and lowerable guards."
      },
      {
        "code": "return result, adapter.client, opens",
        "explanation": "Returns completed report and independent observations."
      }
    ],
    "interview": {
      "question": "Does the helper choose graph edges?",
      "answer": "No. The actual graph determines all transitions."
    }
  },
  "step:85": {
    "title": "Specify independent local and correction path expectations",
    "overview": "Declare exact expected node paths and counts before running the scenario suite. The first cases contrast initial success, weak retrieval correction, draft regeneration and mixed budget exhaustion.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [",
        "explanation": "Parameterizes exact independent expectations."
      },
      {
        "code": "('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),",
        "explanation": "Expects initial local success."
      },
      {
        "code": "('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),",
        "explanation": "Expects weak retrieval corrected once."
      },
      {
        "code": "('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),",
        "explanation": "Expects one draft regeneration."
      },
      {
        "code": "('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),",
        "explanation": "Expects two regeneration exhaustion."
      },
      {
        "code": "('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),",
        "explanation": "Expects shared budget exhaustion after mixed correction."
      }
    ],
    "interview": {
      "question": "Which case verifies one search rewrite plus one regeneration?",
      "answer": "A05."
    }
  },
  "step:86": {
    "title": "Specify usefulness, web, and direct path expectations",
    "overview": "Check that a supported but off-topic answer follows the corrected retrieval path, while exhausted rewrite credit refuses. Explicit web and direct paths skip local stages when appropriate.",
    "lines": [
      {
        "code": "('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),",
        "explanation": "Expects useful answer after usefulness rewrite."
      },
      {
        "code": "('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),",
        "explanation": "Expects refusal with earlier rewrite used."
      },
      {
        "code": "('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),",
        "explanation": "Expects denied web access."
      },
      {
        "code": "('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),",
        "explanation": "Expects permitted web acceptance."
      },
      {
        "code": "('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),",
        "explanation": "Expects accepted direct transformation."
      },
      {
        "code": "('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),",
        "explanation": "Expects negative direct usefulness refusal."
      }
    ],
    "interview": {
      "question": "How does the direct path differ from a local path?",
      "answer": "It skips retrieval, relevance grading and factual grounding."
    }
  },
  "step:87": {
    "title": "Specify persistent weak and malformed path expectations",
    "overview": "Exercise direct validation failure, weak local fallback under denied and permitted web permissions, malformed batch grading, malformed usefulness and an invalid initial rewrite without hidden retries.",
    "lines": [
      {
        "code": "('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),",
        "explanation": "Expects invalid direct transformation refusal."
      },
      {
        "code": "('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),",
        "explanation": "Expects weak local and denied fallback."
      },
      {
        "code": "('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),",
        "explanation": "Expects weak local permitted fake web."
      },
      {
        "code": "('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),",
        "explanation": "Expects malformed relevance refusal."
      },
      {
        "code": "('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),",
        "explanation": "Expects malformed usefulness refusal."
      },
      {
        "code": "('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),",
        "explanation": "Expects invalid rewrite then gated fallback."
      }
    ],
    "interview": {
      "question": "Which cases exercise both web gate triggers?",
      "answer": "Explicit web recommendation and weak local retrieval fallback."
    }
  },
  "step:88": {
    "title": "Specify repeat gate prevention and remaining recovery outcomes",
    "overview": "Exercise a web candidate that becomes unhelpful then falls back to weak local retrieval. Check malformed grounding recovery, explicit abstention, failed usefulness rewriting and final regeneration success.",
    "lines": [
      {
        "code": "('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),",
        "explanation": "Expects a second web node to refuse before opening."
      },
      {
        "code": "('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),",
        "explanation": "Expects malformed grounding recovery."
      },
      {
        "code": "('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),",
        "explanation": "Expects explicit empty-claim abstention."
      },
      {
        "code": "('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),",
        "explanation": "Expects failed usefulness rewrite refusal."
      },
      {
        "code": "('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),",
        "explanation": "Expects last bounded regeneration success."
      },
      {
        "code": "])",
        "explanation": "Closes exact expected case matrix."
      }
    ],
    "interview": {
      "question": "Does the repeat web node open the provider again?",
      "answer": "No. Its single gate-entry counter is already exhausted."
    }
  },
  "step:89": {
    "title": "Compare exact graph reports, paths and observed calls",
    "overview": "Run every scenario through the actual installed graph and compare terminal status, controlled reason and independent counters. The recorded model history and provider opens must match the report.",
    "lines": [
      {
        "code": "def test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):",
        "explanation": "Defines exact scenario assertions."
      },
      {
        "code": "result, client, opens = run_case(id)",
        "explanation": "Executes genuine graph for selected case."
      },
      {
        "code": "assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)",
        "explanation": "Checks terminal status, reason and chat count."
      },
      {
        "code": "assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)",
        "explanation": "Checks independent correction counts."
      },
      {
        "code": "assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)",
        "explanation": "Checks retrieval, gate and actual search count."
      },
      {
        "code": "assert [t[\"node\"] for t in result[\"trace\"]] == path.split()",
        "explanation": "Checks exact executed node path."
      },
      {
        "code": "assert len(client.requests) == calls and len(opens) == web",
        "explanation": "Compares independent recorded requests and opens."
      },
      {
        "code": "assert not any(client.replies.values())",
        "explanation": "Checks all required replies consumed."
      }
    ],
    "interview": {
      "question": "How do tests establish zero unauthorized web requests?",
      "answer": "They independently observe zero provider factory opens."
    }
  },
  "step:90": {
    "title": "Assert all correction and termination invariants",
    "overview": "All scenarios must respect the independent and combined ceilings and finish with a safe final output. Also verify the recorded trace follows only the declared outgoing edges.",
    "lines": [
      {
        "code": "assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES",
        "explanation": "Checks the global correction ceiling."
      },
      {
        "code": "assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS",
        "explanation": "Checks separate rewrite, regeneration and chat ceilings."
      },
      {
        "code": "assert result[\"correction_applied\"] == bool(rewrites+regens)",
        "explanation": "Checks actual correction flag."
      },
      {
        "code": "assert (result[\"answer\"] is not None) == (status==\"accepted\")",
        "explanation": "Checks refused outputs contain no answer."
      },
      {
        "code": "assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"",
        "explanation": "Checks measured latency and terminal node."
      },
      {
        "code": "assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))",
        "explanation": "Checks each path transition exists in the edge map."
      }
    ],
    "interview": {
      "question": "What ensures a refused path does not publish a partial draft?",
      "answer": "Every refusal clears answer and the tests require it to remain null."
    }
  },
  "step:91": {
    "title": "Verify the original task survives corrective retrieval",
    "overview": "The usefulness correction case makes two actual local retrieval rounds. Inspect all factual, relevance and rewrite request payloads to verify they preserve the exact original question.",
    "lines": [
      {
        "code": "def test_original_question_and_relevance():",
        "explanation": "Defines exact context test."
      },
      {
        "code": "result, client, _ = run_case(\"A06\")",
        "explanation": "Runs actual usefulness rewrite and recovery."
      },
      {
        "code": "q = CASES[\"A06\"][\"question\"]",
        "explanation": "Reads the original task."
      },
      {
        "code": "assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)",
        "explanation": "Checks every actual serialized original question."
      },
      {
        "code": "grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]",
        "explanation": "Collects real batch-grading payloads."
      },
      {
        "code": "assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)",
        "explanation": "Checks two genuine six-chunk batches."
      },
      {
        "code": "assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"",
        "explanation": "Checks the approved final answer."
      }
    ],
    "interview": {
      "question": "Which input changes after a rewrite?",
      "answer": "The local retrieval query only, not the question sent to judges."
    }
  },
  "step:92": {
    "title": "Prove direct tasks and content-free traces",
    "overview": "Execute an actual source-free task and ensure no retrieval or grounding requests occur. Use a fictional private literal to verify the trace never exposes question or answer content.",
    "lines": [
      {
        "code": "def test_direct_and_private_trace():",
        "explanation": "Defines direct privacy contract test."
      },
      {
        "code": "row = {\"id\":\"private\",\"question\":'Uppercase this text: \"private-demo-phrase\"',",
        "explanation": "Uses a fictional supplied literal."
      },
      {
        "code": "\"replies\":{\"route\":[{\"datasource\":\"direct\"}],\"direct\":[{\"text\":\"PRIVATE-DEMO-PHRASE\"}],",
        "explanation": "Scripts actual direct route and draft."
      },
      {
        "code": "\"usefulness\":[{\"useful\":True,\"reason\":\"private-demo-phrase\"}]}}",
        "explanation": "Scripts a reason containing the same literal."
      },
      {
        "code": "result, client, opens = run_case(\"A10\",row=row)",
        "explanation": "Executes genuine graph."
      },
      {
        "code": "assert result[\"answer\"] == \"PRIVATE-DEMO-PHRASE\"",
        "explanation": "Checks accepted direct result."
      },
      {
        "code": "assert [p[\"kind\"] for p in client.requests] == [\"route\",\"direct\",\"usefulness\"]",
        "explanation": "Checks no factual grounding or retrieval calls occurred."
      }
    ],
    "interview": {
      "question": "Why should a private model reason be omitted from traces?",
      "answer": "It might echo sensitive original content."
    }
  },
  "step:93": {
    "title": "Check trace keys and absence of private content",
    "overview": "The public trace is a metadata projection, not a serialized internal graph state. Verify its exact keys and ensure neither private literal nor source or rewritten query leaks.",
    "lines": [
      {
        "code": "assert not opens",
        "explanation": "Checks no provider construction."
      },
      {
        "code": "assert \"private-demo-phrase\" not in json.dumps(result[\"trace\"]).lower()",
        "explanation": "Checks private literal absent from the trace."
      },
      {
        "code": "assert all(set(t)=={\"node\",\"outcome\",\"model_calls\",\"relevant_count\"} for t in result[\"trace\"])",
        "explanation": "Checks only approved metadata keys."
      },
      {
        "code": "assert not {\"question\",\"query\",\"draft\",\"source\",\"search\",\"grading\"} & result.keys()",
        "explanation": "Checks private intermediate state absent from report."
      }
    ],
    "interview": {
      "question": "Which returned field may intentionally contain user text?",
      "answer": "The accepted answer, which trace-only mode removes."
    }
  },
  "step:94": {
    "title": "Exercise independent framework and model guards",
    "overview": "Lower the trusted caps to intentionally interrupt the real compiled graph. Test both the actual framework recursion exception and the wrapper’s independent attempted-chat budget exception.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"limits,reason\", [",
        "explanation": "Defines explicit smaller guard cases."
      },
      {
        "code": "({\"recursion_limit\":1},\"recursion_limit\"), ({\"model_limit\":2},\"model_call_limit\")])",
        "explanation": "Tests both actual framework and model ceilings."
      },
      {
        "code": "def test_guard(limits,reason):",
        "explanation": "Defines guard execution test."
      },
      {
        "code": "result, client, opens = run_case(\"A01\",**limits)",
        "explanation": "Runs the actual graph with smaller caps."
      },
      {
        "code": "assert (result[\"status\"],result[\"reason\"],result[\"answer\"]) == (\"refused\",reason,None)",
        "explanation": "Checks safe terminal guard result."
      },
      {
        "code": "assert result[\"trace\"][-1][\"node\"] == \"guard\"",
        "explanation": "Checks explicit guard trace event."
      },
      {
        "code": "assert len(client.requests)==result[\"model_calls\"] and not opens",
        "explanation": "Checks real chat count and zero provider opens."
      }
    ],
    "interview": {
      "question": "Why test a lower recursion limit?",
      "answer": "It proves the real guard works without waiting for a large loop."
    }
  },
  "step:95": {
    "title": "Reject invalid higher or coerced caps",
    "overview": "Trusted callers may reduce but never increase fixed guard settings above maximum. Verify invalid Boolean values and above-limit integers raise controlled errors before executing model requests.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"limits\", [",
        "explanation": "Defines malformed trusted settings."
      },
      {
        "code": "{\"recursion_limit\":25},{\"recursion_limit\":True},{\"model_limit\":15},{\"model_limit\":0}])",
        "explanation": "Tests forbidden higher and coerced limits."
      },
      {
        "code": "def test_invalid_caps(limits):",
        "explanation": "Defines validation test."
      },
      {
        "code": "with pytest.raises(ValueError):",
        "explanation": "Requires controlled input validation error."
      },
      {
        "code": "run_case(\"A01\",**limits)",
        "explanation": "Runs public graph interface."
      }
    ],
    "interview": {
      "question": "Can a Boolean true count as a numeric model limit?",
      "answer": "No. Exact integer type is required."
    }
  },
  "step:96": {
    "title": "Verify actual SDK serialization through graph execution",
    "overview": "Intercept the genuine local Ollama SDK transport and use the independently authored response queue to answer actual serialized requests. This verifies the wire path without live model inference.",
    "lines": [
      {
        "code": "def test_actual_sdk_wire(monkeypatch):",
        "explanation": "Defines genuine provider wire test."
      },
      {
        "code": "monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")",
        "explanation": "Selects actual local chat backend."
      },
      {
        "code": "original = upstream.ChatOllama",
        "explanation": "Retains genuine SDK constructor."
      },
      {
        "code": "scripted = ScenarioClient(CASES[\"A06\"])",
        "explanation": "Creates independent scripted only response client."
      },
      {
        "code": "def handler(request):",
        "explanation": "Defines intercepted HTTP handler."
      },
      {
        "code": "assert str(request.url)==\"http://127.0.0.1:11434/api/chat\"",
        "explanation": "Checks actual local endpoint."
      },
      {
        "code": "payload=json.loads(request.content)",
        "explanation": "Parses actual serialized request body."
      }
    ],
    "interview": {
      "question": "Does the wire test demonstrate real model intelligence?",
      "answer": "No. It demonstrates genuine model request mechanics under controlled responses."
    }
  },
  "step:97": {
    "title": "Return genuine-shaped model responses through the intercepted wire",
    "overview": "Use the actual serialized model name and message text to drive fixture responses. Inject the mock transport into the existing SDK constructor, leaving the original adapter intact.",
    "lines": [
      {
        "code": "assert payload[\"model\"]==\"llama3.1:8b\" and payload[\"options\"][\"temperature\"]==0",
        "explanation": "Checks actual configured model and temperature."
      },
      {
        "code": "response=scripted.invoke([(\"human\",payload[\"messages\"][-1][\"content\"])])",
        "explanation": "Parses genuine sent structured message."
      },
      {
        "code": "return httpx.Response(200,json={\"model\":\"llama3.1:8b\",\"message\":{\"role\":\"assistant\",\"content\":response.content},\"done\":True})",
        "explanation": "Returns actual provider response shape."
      },
      {
        "code": "def factory(**kwargs):",
        "explanation": "Defines SDK constructor wrapper."
      },
      {
        "code": "kwargs[\"client_kwargs\"][\"transport\"]=httpx.MockTransport(handler)",
        "explanation": "Injects intercepted HTTP transport."
      },
      {
        "code": "return original(**kwargs)",
        "explanation": "Calls genuine SDK constructor."
      },
      {
        "code": "monkeypatch.setattr(upstream,\"ChatOllama\",factory)",
        "explanation": "Installs the test transport factory."
      }
    ],
    "interview": {
      "question": "Which part of this integration is simulated?",
      "answer": "Only HTTP response content and transport delivery."
    }
  },
  "step:98": {
    "title": "Assert the actual complete corrective SDK sequence",
    "overview": "Run the usefulness correction scenario through the genuine SDK and compare every serialized stage. The actual graph should accept after one search rewrite and two retrieval rounds.",
    "lines": [
      {
        "code": "result, _, opens = run_case(\"A06\",adapter=upstream.get_llm())",
        "explanation": "Runs graph with genuine model adapter."
      },
      {
        "code": "assert result[\"status\"]==\"accepted\" and result[\"model_calls\"]==len(scripted.requests)==10",
        "explanation": "Checks approved outcome and ten real requests."
      },
      {
        "code": "assert [p[\"kind\"] for p in scripted.requests]==[\"route\",\"grade\",\"draft\",\"grounding\",\"usefulness\",\"rewrite\",\"grade\",\"draft\",\"grounding\",\"usefulness\"]",
        "explanation": "Checks exact operation order on actual serialized wire."
      },
      {
        "code": "assert not any(scripted.replies.values()) and not opens",
        "explanation": "Checks all replies consumed with no provider opens."
      }
    ],
    "interview": {
      "question": "How many actual chat attempts does the usefulness recovery path take?",
      "answer": "Ten, including route, two grades, two drafts, two grounding checks, two usefulness checks and rewriting."
    }
  },
  "step:99": {
    "title": "Test controlled actual retrieval failures",
    "overview": "An unusable local embedding provider must produce explicit retrieval refusal with one attempt, never a fabricated result or unexpected model grade. Supply an independent failing provider.",
    "lines": [
      {
        "code": "def test_retrieval_failure():",
        "explanation": "Defines local retrieval failure test."
      },
      {
        "code": "from local_retrieval.embeddings import CheckedEmbeddings",
        "explanation": "Imports actual checked embedding wrapper."
      },
      {
        "code": "class BrokenEmbeddings:",
        "explanation": "Defines a failing underlying provider."
      },
      {
        "code": "def embed_documents(self, texts):",
        "explanation": "Implements attempted indexing method."
      },
      {
        "code": "raise ConnectionError(\"fixture failure\")",
        "explanation": "Simulates a controlled provider failure."
      },
      {
        "code": "adapter = fixture_adapter(CASES[\"A01\"])",
        "explanation": "Creates recorded real adapter."
      },
      {
        "code": "result = run_graph(CASES[\"A01\"][\"question\"], load_chunks(CORPUS), adapter,",
        "explanation": "Runs actual graph for original question."
      },
      {
        "code": "CheckedEmbeddings(\"fixture:broken\",BrokenEmbeddings()), lambda:open_provider(\"fake\",\"ok\"))",
        "explanation": "Supplies failing actual checked provider."
      }
    ],
    "interview": {
      "question": "What happens when the embedding runtime fails?",
      "answer": "The graph refuses at retrieval without grading or drafting."
    }
  },
  "step:100": {
    "title": "Assert retrieval failure path and independent model attempts",
    "overview": "Check the actual node path for the controlled retrieval failure. The prior router runs once; retrieval terminates without an extra relevance model request or external search.",
    "lines": [
      {
        "code": "assert result[\"reason\"]==\"retrieval_failed\" and result[\"answer\"] is None",
        "explanation": "Checks explicit refusal and absent answer."
      },
      {
        "code": "assert result[\"retrieval_attempts\"]==1 and result[\"model_calls\"]==1",
        "explanation": "Checks one retrieval and one route model attempt."
      },
      {
        "code": "assert [t[\"node\"] for t in result[\"trace\"]]==[\"route\",\"retrieve\",\"finish\"]",
        "explanation": "Checks exact terminal path."
      }
    ],
    "interview": {
      "question": "Does a failed retrieval consume a retrieval attempt?",
      "answer": "Yes. It is counted before trying the provider."
    }
  },
  "step:101": {
    "title": "Count actual router repair attempts separately",
    "overview": "The existing router may request one repair after malformed output. Script a malformed reply followed by the valid direct route and verify the independent global counter.",
    "lines": [
      {
        "code": "def test_router_repair_count():",
        "explanation": "Defines actual router repair counting test."
      },
      {
        "code": "row = {\"id\":\"repair\",\"question\":CASES[\"A10\"][\"question\"],",
        "explanation": "Keeps original direct question."
      },
      {
        "code": "\"replies\":{**CASES[\"A10\"][\"replies\"],\"route\":[\"not JSON\",{\"datasource\":\"direct\"}]}}",
        "explanation": "Scripts malformed then valid classifier reply."
      },
      {
        "code": "result, client, _ = run_case(\"A10\",row=row)",
        "explanation": "Runs genuine earlier classifier and graph."
      },
      {
        "code": "assert result[\"status\"]==\"accepted\" and result[\"model_calls\"]==len(client.requests)==4",
        "explanation": "Checks all four actual chat attempts."
      },
      {
        "code": "assert [p[\"kind\"] for p in client.requests]==[\"route\",\"route\",\"direct\",\"usefulness\"]",
        "explanation": "Checks actual operation order."
      },
      {
        "code": "assert result[\"trace\"][0][\"outcome\"]==\"retry\"",
        "explanation": "Checks controlled repaired-route outcome."
      }
    ],
    "interview": {
      "question": "Does the global chat counter include router repairs?",
      "answer": "Yes. Both requests pass through the budgeted adapter."
    }
  },
  "step:102": {
    "title": "Inspect all authored files",
    "overview": "Inspect all actual application modules, fixtures and independent tests before installing. The generated dependency lock and browser replay are separate from the authored source files listed here.",
    "lines": [
      {
        "code": "find src tests fixtures -type f \\( -name \"*.py\" -o -name \"*.jsonl\" \\) | sort",
        "explanation": "Lists actual authored Python and fixture paths."
      }
    ],
    "interview": {
      "question": "Why exclude generated Python cache files?",
      "answer": "They are runtime artifacts, not authored source."
    }
  },
  "step:103": {
    "title": "Inspect complete package metadata",
    "overview": "Review the locked runtime dependencies and real previous package paths. LangGraph zero point six eleven is compatible with the pinned earlier LangChain core; version one is not.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Displays the exact authored project metadata."
      }
    ],
    "interview": {
      "question": "Why not upgrade all previous packages to LangGraph one?",
      "answer": "The existing retrieval stack pins LangChain core 0.3.86; this lesson preserves its tested interfaces."
    }
  },
  "step:104": {
    "title": "Generate compatible dependency lock",
    "overview": "Resolve the compatible actual graph framework and all sibling prerequisites under Python 3.12. Record the full dependency graph so another learner can reproduce this tested environment.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Resolves and records dependencies."
      }
    ],
    "interview": {
      "question": "Is the generated lock manually authored?",
      "answer": "No. uv generates it from declared requirements."
    }
  },
  "step:105": {
    "title": "Install the locked project",
    "overview": "Install the exact resolved project environment. The graph runs the genuine previous code and local index with fixture embeddings and model replies, without trained models or live search.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the locked environment."
      }
    ],
    "interview": {
      "question": "Does installation run the graph itself?",
      "answer": "No. The installed command runs it."
    }
  },
  "step:106": {
    "title": "Inspect the installed files",
    "overview": "Check the isolated environment and authored fixtures. The installed command can now execute actual graph branches while recording their node path, counters and measured runtime.",
    "lines": [
      {
        "code": "ls -a",
        "explanation": "Lists ordinary and hidden project items."
      }
    ],
    "interview": {
      "question": "Where is the installed command on Unix?",
      "answer": "Under .venv/bin."
    }
  },
  "step:107": {
    "title": "Accept the initial useful grounded answer",
    "overview": "The actual router chooses local retrieval, retrieves six chunks, grades relevant passages and validates the draft and usefulness. No search rewrite or draft regeneration is needed.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A01 'How does an index map keys and narrow the query?'",
        "explanation": "Runs the actual compiled graph and records its JSON report."
      }
    ],
    "interview": {
      "question": "How many correction actions are required here?",
      "answer": "Zero."
    }
  },
  "step:108": {
    "title": "Recover weak evidence through one actual rewrite",
    "overview": "The noisy original question initially finds too few relevant passages. The actual rewriter proposes focused retrieval terms, the second retrieval finds enough and both judges approve.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A02 'How does the query lookup work, not the cache, vector, model or backup?'",
        "explanation": "Runs the actual compiled graph and records its JSON report."
      }
    ],
    "interview": {
      "question": "Which query do both relevance graders receive?",
      "answer": "The unchanged original question."
    }
  },
  "step:109": {
    "title": "Regenerate an unsupported factual draft",
    "overview": "The first draft makes an unsupported encryption claim and the actual grounding pipeline rejects it. Reserve one global correction action and regenerate from the same evidence.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A03 'How does an index map keys and narrow the query?'",
        "explanation": "Runs the actual compiled graph and records its JSON report."
      }
    ],
    "interview": {
      "question": "Does regeneration query the index again?",
      "answer": "No. It uses the selected evidence."
    }
  },
  "step:110": {
    "title": "Stop after two failed draft regenerations",
    "overview": "Three unsupported drafts use the initial attempt and two corrective regenerations. The graph refuses with correction budget exhaustion instead of entering an unlimited hallucination repair loop.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A04 'How does an index map keys and narrow the query?'",
        "explanation": "Runs the actual compiled graph and records its JSON report."
      }
    ],
    "interview": {
      "question": "What is the maximum number of factual draft attempts?",
      "answer": "Three, initial plus two regenerations."
    }
  },
  "step:111": {
    "title": "Enforce the shared budget after search rewriting",
    "overview": "The noisy local question first spends one correction on query rewriting. An unsupported draft can regenerate once, but a second failure exhausts the shared two-action limit.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A05 'How does the query lookup work, not the cache, vector, model or backup?'",
        "explanation": "Runs the actual compiled graph and records its JSON report."
      }
    ],
    "interview": {
      "question": "How many regeneration actions remain after one rewrite?",
      "answer": "One."
    }
  },
  "step:112": {
    "title": "Use a grounded off-topic judgment to recover",
    "overview": "The actual selected cache fact is evidence-supported but useless for the original index question. The usefulness judge invokes the prior rewriter, and the second retrieval succeeds.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A06 'How does an index map keys and narrow the query?'",
        "explanation": "Runs the actual compiled graph and records its JSON report."
      }
    ],
    "interview": {
      "question": "Why does the trace return to retrieval?",
      "answer": "A valid usefulness rewrite proposal changes the local search query."
    }
  },
  "step:113": {
    "title": "Refuse an unhelpful answer with spent rewrite credit",
    "overview": "After earlier weak-evidence correction, a grounded but incomplete answer fails task fulfillment. The separate usefulness grader refuses because the sole retrieval rewrite credit is already consumed.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A07 'How does the query lookup work, not the cache, vector, model or backup?'",
        "explanation": "Runs the actual compiled graph and records its JSON report."
      }
    ],
    "interview": {
      "question": "Can a remaining regeneration credit buy another search rewrite?",
      "answer": "No. The independent rewrite ceiling still applies."
    }
  },
  "step:114": {
    "title": "Deny an explicit external search recommendation",
    "overview": "The classifier recommends web while permission is unset. The earlier actual search gate refuses before opening the provider, and the graph finishes without a model draft.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A08 'vector index'",
        "explanation": "Runs the actual compiled graph and records its JSON report."
      }
    ],
    "interview": {
      "question": "How many actual web requests occur?",
      "answer": "Zero."
    }
  },
  "step:115": {
    "title": "Permit one web fallback after persistent weak retrieval",
    "overview": "Persistent weak local retrieval spends the search rewrite credit. Under explicit permission, the actual earlier fake search returns source-tagged evidence that passes both validation and usefulness.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A14 'vector index'",
        "explanation": "Runs the actual compiled graph and records its JSON report."
      }
    ],
    "interview": {
      "question": "Is this genuine live public evidence?",
      "answer": "No. The actual prior fake provider returns deterministic fixture evidence."
    }
  },
  "step:116": {
    "title": "Validate a direct transformation without retrieval",
    "overview": "The classifier recognizes a literal uppercase task. The actual direct validator compares the text and the separate usefulness judge approves, skipping local retrieval and factual grounding.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A10 'Uppercase this text: \"local retrieval\"'",
        "explanation": "Runs the actual compiled graph and records its JSON report."
      }
    ],
    "interview": {
      "question": "What operations are skipped for a direct transformation?",
      "answer": "Local retrieval, relevance grading, web search and evidence grounding."
    }
  },
  "step:117": {
    "title": "Prevent a second web gate after a usefulness rewrite",
    "overview": "A permitted web candidate fails usefulness, then local retrieval after rewriting remains weak. The graph denies a second gate entry and refuses without another external request.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A18 'vector index'",
        "explanation": "Runs the actual compiled graph and records its JSON report."
      }
    ],
    "interview": {
      "question": "How many actual search calls occurred before the repeat gate refusal?",
      "answer": "One."
    }
  },
  "step:118": {
    "title": "Stop on the real framework recursion guard",
    "overview": "Lower the trusted recursion ceiling to one to exercise LangGraph stopping directly. The report refuses and preserves the completed trace plus a content-free guard event.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --recursion-limit 1 --case A01 'How does an index map keys and narrow the query?'",
        "explanation": "Runs the actual compiled graph and records its JSON report."
      }
    ],
    "interview": {
      "question": "Can a partial graph produce an accepted answer on guard exhaustion?",
      "answer": "No. The guard explicitly clears the answer."
    }
  },
  "step:119": {
    "title": "Stop on the independent actual chat-call guard",
    "overview": "Lower the attempted chat-call budget to two. The genuine route and grade calls consume the limit, so another model request is blocked before reaching the adapter.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --model-limit 2 --case A01 'How does an index map keys and narrow the query?'",
        "explanation": "Runs the actual compiled graph and records its JSON report."
      }
    ],
    "interview": {
      "question": "How many actual chat attempts can this configured run make?",
      "answer": "Two."
    }
  },
  "step:120": {
    "title": "Run all actual graph path and guard tests",
    "overview": "Execute the complete independent path matrix, retrieval failure, router repair, private trace, lowerable guards and actual SDK wire contract tests. The dependency emits a pending deprecation warning.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the locked automated graph tests."
      }
    ],
    "interview": {
      "question": "Does the dependency warning indicate a failed test?",
      "answer": "No. All assertions passed; a future dependency default may change."
    }
  },
  "step:121": {
    "title": "Optional: run actual local model inference",
    "overview": "After configuring the actual local Ollama chat model, optionally run the same graph with genuine inference and deterministic retrieval embeddings. Evaluate real semantic quality independently beforehand.",
    "lines": [
      {
        "code": "uv run --locked adaptive-rag --live --fixture-embeddings --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json 'How does an index map keys and narrow the query?'",
        "explanation": "Runs optional genuine local model inference."
      }
    ],
    "interview": {
      "question": "Do the fixture paths establish real model accuracy?",
      "answer": "No. They verify real control flow with controlled model responses."
    }
  },
  "intro": {
    "title": "Introduction — bounded self-correcting RAG",
    "intro": "Build a real typed LangGraph application joining the existing router, six-chunk local retrieval, batch relevance grader, query rewriter, web permission gate, grounded draft and independent usefulness validator. A weak or rejected result can take a bounded corrective path; the graph allows at most one search rewrite and two draft regenerations, together at most two corrective actions. Otherwise it refuses with a content-free executed node trace.",
    "sections": [
      {
        "title": "What we build",
        "text": "Build a real typed LangGraph application joining the existing router, six-chunk local retrieval, batch relevance grader, query rewriter, web permission gate, grounded draft and independent usefulness validator. A weak or rejected result can take a bounded corrective path; the graph allows at most one search rewrite and two draft regenerations, together at most two corrective actions. Otherwise it refuses with a content-free executed node trace."
      },
      {
        "title": "Why bounded transitions?",
        "text": "A model can keep proposing retries without improving accuracy. Code owns separate rewrite and regeneration counts plus a single global correction budget; every normal path finishes or refuses."
      },
      {
        "title": "Prerequisites and limitations",
        "text": "Python 3.12, uv 0.13.15, LangGraph 0.6.11 (compatible with existing LangChain core 0.3.86; 1.0.5 requires incompatible core), actual D03-M01–M08 packages. D03-M07 upstream D01-M14/D02-M11 integration is still pending. Actual graph/SDK wire and fixture retrieval verified, no genuine trained models or live search; one dependency pending-deprecation warning. Browser is a guided static replay. The trace excludes question, original or rewritten query, snippets, prompts, verdict reasons and URLs; the accepted answer can contain user text, so use trace-only for diagnostics."
      },
      {
        "title": "Learning roadmap",
        "text": "Install actual prior packages and compatible LangGraph. → Define typed shared state, append-only trace and independent budgets. → Implement router, retrieval, relevance, rewrite and permission gate nodes. → Validate draft/grounding, direct tasks and usefulness separately. → Wire real conditional edges and actual recursion/model-call guards. → Execute branch scenarios and independent wire, privacy and limit tests."
      },
      {
        "title": "Quick check",
        "text": "Why do corrective RAG workflows need independent and global retry limits?"
      }
    ],
    "interview": {
      "question": "What makes an adaptive RAG graph bounded?",
      "answer": "Explicit allowed edges, separate correction counts, a shared global correction limit, model-call cap and framework recursion ceiling."
    }
  },
  "step:122": {
    "title": "Your finished bounded adaptive RAG graph",
    "overview": "Review actual installed command reports and their ordered paths, counters and terminal reason. Corrective actions remain bounded regardless of the simulated model replies or chosen route.",
    "lines": [],
    "interview": {
      "question": "Why should an accepted answer include a completed trace?",
      "answer": "It explains the actual route, correction actions and stopping decision without revealing intermediate content."
    }
  },
  "step:123": {
    "title": "Learning and confidence checklist",
    "overview": "Review each concrete graph, privacy and budget boundary before measuring grader quality. Revisit the corresponding authored source if you are unsure how any correction is constrained.",
    "lines": [],
    "interview": {
      "question": "Which project follows graph path verification?",
      "answer": "D03-M10, document grader precision and recall benchmark."
    },
    "review": true
  }
};
