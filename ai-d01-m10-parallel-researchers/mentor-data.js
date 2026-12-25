window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the repository",
    "overview": "Start in the root of your cloned Mini Projects repository. Keeping the same directory structure lets uv locate the already implemented planner and evidence packages.",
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
        "code": "mkdir -p ai-d01-m10-parallel-researchers/project",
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
        "code": "cd ai-d01-m10-parallel-researchers/project",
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
    "overview": "Reuse the src layout from D01-M21 instead of writing another packaging tutorial. This directory will hold the new typed fan-out graph, local fixture and command entry point.",
    "lines": [
      {
        "code": "mkdir -p src/parallel_research",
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
    "overview": "Keep tests separate from application code, as in the earlier Python projects. These files will verify both branch merging, failure isolation and bounded retries.",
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
  "file:pyproject.toml": {
    "title": "Create pyproject.toml",
    "overview": "Create the metadata file in an isolated project directory. The new lesson installs and reuses the previous actual planning, graph state and evidence components without changing them.",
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
  "step:10": {
    "title": "Pin the existing build system",
    "overview": "Reuse the setuptools build backend from the preceding Python lessons. Pin the build requirement so the new graph application can be installed without changing earlier source packages.",
    "lines": [
      {
        "code": "[build-system]",
        "explanation": "Begins the build-system table."
      },
      {
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins setuptools."
      },
      {
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects the build backend."
      }
    ],
    "interview": {
      "question": "What is the build backend used here?",
      "answer": "setuptools.build_meta."
    }
  },
  "step:11": {
    "title": "Declare the dynamic graph package",
    "overview": "Name this release and restrict it to Python 3.12. Pin the actual validated research planner and LangGraph version, whose Send feature will schedule the dynamic branches.",
    "lines": [
      {
        "code": "[project]",
        "explanation": "Begins package metadata."
      },
      {
        "code": "name = \"parallel-researchers\"",
        "explanation": "Names the application."
      },
      {
        "code": "version = \"0.1.0\"",
        "explanation": "Sets the public version."
      },
      {
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Restricts Python version."
      },
      {
        "code": "dependencies = [\"research-question-planner==0.1.0\", \"langgraph==1.0.5\"]",
        "explanation": "Pins actual planner and LangGraph."
      }
    ],
    "interview": {
      "question": "Which LangGraph version is pinned?",
      "answer": "1.0.5."
    }
  },
  "step:12": {
    "title": "Register the installed command",
    "overview": "Register a console command for the graph demo. Package discovery uses the established source directory layout so code can be imported from an isolated working directory.",
    "lines": [
      {
        "code": "[project.scripts]",
        "explanation": "Begins script metadata."
      },
      {
        "code": "parallel-research = \"parallel_research.cli:main\"",
        "explanation": "Registers the installed command."
      },
      {
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Begins setuptools package discovery."
      },
      {
        "code": "where = [\"src\"]",
        "explanation": "Searches the src folder."
      }
    ],
    "interview": {
      "question": "Which function handles the new CLI?",
      "answer": "parallel_research.cli:main."
    }
  },
  "step:13": {
    "title": "Resolve actual earlier research packages",
    "overview": "Map the adjacent package sources for planner, graph state, grounded extraction, schema validation, evidence, prompts and search. This installs genuine reused implementations rather than copying their lessons.",
    "lines": [
      {
        "code": "[tool.uv.sources]",
        "explanation": "Begins uv source mappings."
      },
      {
        "code": "research-question-planner = { path = \"../../ai-d01-m09-research-question-planner/project\" }",
        "explanation": "Locates the actual planning package."
      },
      {
        "code": "langgraph-state-reducers = { path = \"../../ai-d01-m08-langgraph-state-reducers/project\" }",
        "explanation": "Locates the typed state package."
      },
      {
        "code": "grounded-claim-extraction = { path = \"../../ai-d01-m07-grounded-claim-extraction/project\" }",
        "explanation": "Locates grounded extraction."
      },
      {
        "code": "structured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }",
        "explanation": "Locates strict output package."
      },
      {
        "code": "search-evidence-store = { path = \"../../ai-d01-m06-search-evidence-store/project\" }",
        "explanation": "Locates evidence store."
      },
      {
        "code": "prompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }",
        "explanation": "Locates message controls."
      },
      {
        "code": "web-search-tool = { path = \"../../ai-d01-m03-web-search-tool/project\" }",
        "explanation": "Locates actual search cleaner."
      }
    ],
    "interview": {
      "question": "Why include transitive local package paths?",
      "answer": "The earlier packages themselves depend on other repository packages."
    }
  },
  "step:14": {
    "title": "Pin remaining contracts and tests",
    "overview": "Finish mapping previous HTTP errors and typed source records, then pin pytest. All branch integration checks will execute against the same installed package versions as the CLI.",
    "lines": [
      {
        "code": "http-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }",
        "explanation": "Locates prior HTTP contract."
      },
      {
        "code": "source-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }",
        "explanation": "Locates source record package."
      },
      {
        "code": "[dependency-groups]",
        "explanation": "Begins test dependency group."
      },
      {
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins pytest."
      }
    ],
    "interview": {
      "question": "Why pin pytest?",
      "answer": "The test runner version stays reproducible."
    }
  },
  "step:15": {
    "title": "Inspect dependency metadata",
    "overview": "Read the completed metadata to confirm the project command and actual prior package sources. These dependencies connect the new graph to the earlier learner implementations.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Prints the package metadata."
      }
    ],
    "interview": {
      "question": "What does cat display?",
      "answer": "The saved package configuration."
    }
  },
  "file:src/parallel_research/__init__.py": {
    "title": "Create src/parallel_research/__init__.py",
    "overview": "Create the package initializer before the graph implementation. A simple version establishes which release consumers are importing without running a model or research operation on import.",
    "lines": [
      {
        "code": "touch src/parallel_research/__init__.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create __init__.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:17": {
    "title": "Expose the package version",
    "overview": "Declare the package version matching the metadata. Importing this file should make the version available without building the graph, scheduling researchers, or contacting a remote provider.",
    "lines": [
      {
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Sets the package version."
      }
    ],
    "interview": {
      "question": "Does importing the initializer start research?",
      "answer": "No."
    }
  },
  "file:src/parallel_research/graph.py": {
    "title": "Create src/parallel_research/graph.py",
    "overview": "Create the module that will define branch inputs, graph state and the actual LangGraph operations. Every dynamic branch needs its own identity and independent evidence store.",
    "lines": [
      {
        "code": "touch src/parallel_research/graph.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create graph.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:19": {
    "title": "Import asynchronous and typed state utilities",
    "overview": "Import standard library tools for asynchronous waiting, typed callables, the execution meter, validated bounds and list addition. These reuse concepts from the previous bounded task concurrency lesson.",
    "lines": [
      {
        "code": "import asyncio",
        "explanation": "Imports event-loop tools."
      },
      {
        "code": "from collections.abc import Awaitable, Callable",
        "explanation": "Imports async callable typing."
      },
      {
        "code": "from dataclasses import dataclass, field",
        "explanation": "Imports dataclass helpers."
      },
      {
        "code": "from math import isfinite",
        "explanation": "Imports finite-number checks."
      },
      {
        "code": "from operator import add",
        "explanation": "Imports list addition."
      },
      {
        "code": "from typing import Annotated, TypedDict",
        "explanation": "Imports typed and annotated state tools."
      }
    ],
    "interview": {
      "question": "Why import the add operator?",
      "answer": "It will be used as a list reducer to merge branch updates."
    }
  },
  "step:20": {
    "title": "Import real graph and previously built components",
    "overview": "Import actual LangGraph StateGraph and Send, trace control, earlier evidence store, grounded extractor, typed client errors, research state, validated planner for the new graph branch implementation.",
    "lines": [
      {
        "code": "from langgraph.graph import END, START, StateGraph",
        "explanation": "Imports graph start, end and builder."
      },
      {
        "code": "from langgraph.types import Send",
        "explanation": "Imports real Send."
      },
      {
        "code": "from langsmith import tracing_context",
        "explanation": "Imports tracing controls."
      },
      {
        "code": "from evidence_store.store import EvidenceStore",
        "explanation": "Imports earlier evidence registry."
      },
      {
        "code": "from grounded_claims.extract import Finding, extract",
        "explanation": "Imports validated Finding and extractor."
      },
      {
        "code": "from http_json_client.client import ClientError",
        "explanation": "Imports prior typed client error."
      },
      {
        "code": "from research_graph.state import ResearchState",
        "explanation": "Imports inherited research state."
      },
      {
        "code": "from research_planner.planner import plan_node",
        "explanation": "Imports prior planner node."
      }
    ],
    "interview": {
      "question": "Which object requests a dynamic worker invocation?",
      "answer": "LangGraph Send."
    }
  },
  "step:21": {
    "title": "Define a typed branch input",
    "overview": "Import the earlier SearchHit contract and create a minimal branch input containing a stable ID and sub-question. Send packets will carry this input to the researcher.",
    "lines": [
      {
        "code": "from web_search_tool.search import SearchHit",
        "explanation": "Imports typed search hit."
      },
      {
        "code": "class BranchInput(TypedDict):",
        "explanation": "Defines the branch input mapping."
      },
      {
        "code": "id: str",
        "explanation": "Stores its stable branch ID."
      },
      {
        "code": "sub_question: str",
        "explanation": "Stores its assigned sub-question."
      }
    ],
    "interview": {
      "question": "Why send only these fields?",
      "answer": "Each worker needs its own identity and question, not the whole shared research state."
    }
  },
  "step:22": {
    "title": "Define independent branch outcomes",
    "overview": "Extend each input with a status, attempt count, optional error, cleaned evidence snapshot and accepted claim list. Even an unsuccessful researcher returns its own structured outcome record.",
    "lines": [
      {
        "code": "class BranchResult(BranchInput):",
        "explanation": "Defines branch result including input fields."
      },
      {
        "code": "status: str",
        "explanation": "Stores outcome status."
      },
      {
        "code": "attempts: int",
        "explanation": "Stores attempt count."
      },
      {
        "code": "error: str | None",
        "explanation": "Stores optional error."
      },
      {
        "code": "evidence: dict",
        "explanation": "Stores scoped evidence snapshot."
      },
      {
        "code": "claims: list[dict]",
        "explanation": "Stores grounded claim mappings."
      }
    ],
    "interview": {
      "question": "Which fields retain branch provenance?",
      "answer": "The branch ID, sub-question, evidence snapshot and accepted claims."
    }
  },
  "step:23": {
    "title": "Extend the prior state with a reducer",
    "overview": "Retain the earlier ResearchState findings reducer and add an independent list reducer for branch records. Keep the measured peak and completion history as single values written by merge.",
    "lines": [
      {
        "code": "class ParallelState(ResearchState):",
        "explanation": "Extends inherited research state."
      },
      {
        "code": "branches: Annotated[list[BranchResult], add]",
        "explanation": "Adds list reducer for branch outcomes."
      },
      {
        "code": "peak_active: int",
        "explanation": "Stores observed active peak."
      },
      {
        "code": "completion_order: list[str]",
        "explanation": "Stores observed finish order."
      },
      {
        "code": "Search = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]",
        "explanation": "Defines injected async search callable."
      }
    ],
    "interview": {
      "question": "Why need a reducer on branches too?",
      "answer": "Concurrent researchers each return a list; addition preserves all instead of conflicting or overwriting."
    }
  },
  "step:24": {
    "title": "Measure active researchers and finishing order",
    "overview": "Add a per-invocation meter containing current active workers, maximum active workers and a completion list. Each graph run creates its own meter, preventing stale telemetry between runs.",
    "lines": [
      {
        "code": "@dataclass",
        "explanation": "Defines a dataclass."
      },
      {
        "code": "class Meter:",
        "explanation": "Names the meter."
      },
      {
        "code": "active: int = 0",
        "explanation": "Initializes active count."
      },
      {
        "code": "peak: int = 0",
        "explanation": "Initializes peak count."
      },
      {
        "code": "completed: list[str] = field(default_factory=list)",
        "explanation": "Creates a separate completion list for each meter."
      }
    ],
    "interview": {
      "question": "What does peak measure?",
      "answer": "The maximum number of researcher nodes active simultaneously during an invocation."
    }
  },
  "step:25": {
    "title": "Generate one Send packet per question",
    "overview": "Build dynamic Send packets from the actual validated sub-question list. Each packet invokes the same researcher node with an ID incorporating the round and the question position.",
    "lines": [
      {
        "code": "def send_researchers(state: ParallelState) -> list[Send]:",
        "explanation": "Defines the dynamic routing function."
      },
      {
        "code": "return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",",
        "explanation": "Constructs a Send with stable round-scoped ID."
      },
      {
        "code": "\"sub_question\": question})",
        "explanation": "Assigns one sub-question."
      },
      {
        "code": "for i, question in enumerate(state[\"sub_questions\"], 1)]",
        "explanation": "Enumerates the actual ordered plan starting at one."
      }
    ],
    "interview": {
      "question": "How many Send packets will a five-question plan create?",
      "answer": "Five, one per sub-question."
    }
  },
  "step:26": {
    "title": "Verify exact branch coverage before merging",
    "overview": "At the join, compute expected IDs from the same Send routing rule and sort the returned branch records for deterministic processing. Reject missing or repeated branch IDs.",
    "lines": [
      {
        "code": "def finish(state: ParallelState, meter: Meter) -> dict:",
        "explanation": "Defines the merge helper."
      },
      {
        "code": "expected = {packet.arg[\"id\"] for packet in send_researchers(state)}",
        "explanation": "Computes expected IDs from actual packets."
      },
      {
        "code": "branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])",
        "explanation": "Sorts branch results by ID."
      },
      {
        "code": "if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):",
        "explanation": "Checks expected identity and exact result count."
      },
      {
        "code": "raise RuntimeError(\"incomplete_or_duplicate_branches\")",
        "explanation": "Raises an invariant violation."
      }
    ],
    "interview": {
      "question": "Why compare both the set and the count?",
      "answer": "A set alone hides duplicate branch IDs."
    }
  },
  "step:27": {
    "title": "Merge sources without overwriting and classify the batch",
    "overview": "Copy the existing URL-title registry, add each harvested evidence URL without overwriting prior titles, and classify the batch based on successful branch outcomes. Return measured telemetry.",
    "lines": [
      {
        "code": "sources = dict(state[\"sources\"])",
        "explanation": "Copies existing sources."
      },
      {
        "code": "for branch in branches:",
        "explanation": "Visits all returned branches."
      },
      {
        "code": "for item in branch[\"evidence\"][\"evidence\"]:",
        "explanation": "Visits cleaned evidence."
      },
      {
        "code": "sources.setdefault(item[\"url\"], item[\"title\"])",
        "explanation": "Keeps the first existing title for each URL."
      },
      {
        "code": "successes = sum(branch[\"status\"] == \"findings\" for branch in branches)",
        "explanation": "Counts branches with findings."
      },
      {
        "code": "verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"",
        "explanation": "Chooses complete, partial or failed verdict."
      },
      {
        "code": "return {\"sources\": sources, \"verdict\": verdict,",
        "explanation": "Returns sources and verdict."
      },
      {
        "code": "\"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}",
        "explanation": "Returns measured peak and completion history."
      }
    ],
    "interview": {
      "question": "Does partial verdict mean all findings were lost?",
      "answer": "No. It means some branches lacked findings while other branch results remain available."
    }
  },
  "step:28": {
    "title": "Wrap the actual validated planner",
    "overview": "Build the graph with injected model, search operation and extractor factory. The planning node invokes the earlier plan_node, which validates the result and updates only sub-questions.",
    "lines": [
      {
        "code": "def build_graph(model, searcher: Search, extractor_factory: Callable,",
        "explanation": "Defines graph builder and injected components."
      },
      {
        "code": "*, backoff: float, timeout: float, meter: Meter):",
        "explanation": "Receives timeout policy and meter."
      },
      {
        "code": "def plan(state: ParallelState) -> dict:",
        "explanation": "Defines the planning node."
      },
      {
        "code": "return plan_node(state, model=model)",
        "explanation": "Calls the prior validated planner."
      }
    ],
    "interview": {
      "question": "Which actual prior function validates the plan?",
      "answer": "research_planner.planner.plan_node."
    }
  },
  "step:29": {
    "title": "Initialize independent researcher state",
    "overview": "Start an async researcher using the branch input mapping. Allocate a fresh evidence store and result lists for each invocation, then record the active concurrency count.",
    "lines": [
      {
        "code": "async def researcher(job: BranchInput) -> dict:",
        "explanation": "Defines asynchronous researcher."
      },
      {
        "code": "store = EvidenceStore()",
        "explanation": "Creates branch-local evidence store."
      },
      {
        "code": "attempts = 0",
        "explanation": "Starts attempt counter at zero."
      },
      {
        "code": "findings: list[Finding] = []",
        "explanation": "Starts empty typed findings."
      },
      {
        "code": "claims: list[dict] = []",
        "explanation": "Starts empty validated claim list."
      },
      {
        "code": "status, error = \"error\", \"search_failed\"",
        "explanation": "Sets default controlled error status."
      },
      {
        "code": "meter.active += 1",
        "explanation": "Increments active workers."
      },
      {
        "code": "meter.peak = max(meter.peak, meter.active)",
        "explanation": "Updates observed peak."
      }
    ],
    "interview": {
      "question": "Why create a new EvidenceStore inside each worker?",
      "answer": "Branches must not mutate one shared registry while concurrent operations are in progress."
    }
  },
  "step:30": {
    "title": "Await search under one admitted deadline",
    "overview": "Begin protected execution with a cooperative timeout around search and retries. Attempt the injected search operation at most twice, await I/O and stop retrying on the first success.",
    "lines": [
      {
        "code": "try:",
        "explanation": "Begins protected work."
      },
      {
        "code": "async with asyncio.timeout(timeout):",
        "explanation": "Starts admitted cooperative deadline."
      },
      {
        "code": "for attempts in range(1, 3):",
        "explanation": "Allows at most two attempts."
      },
      {
        "code": "try:",
        "explanation": "Begins per-attempt error boundary."
      },
      {
        "code": "hits = await searcher(job, attempts)",
        "explanation": "Awaits injected search."
      },
      {
        "code": "break",
        "explanation": "Stops on success."
      }
    ],
    "interview": {
      "question": "Why await the searcher?",
      "answer": "The event loop can run other ready researchers while this search waits."
    }
  },
  "step:31": {
    "title": "Retry only transient HTTP failures",
    "overview": "Catch the earlier typed client error and retry only its temporary HTTP category when another attempt remains. A fixed asynchronous pause avoids an immediate retry loop.",
    "lines": [
      {
        "code": "except ClientError as exc:",
        "explanation": "Catches the typed client error."
      },
      {
        "code": "if exc.category != \"transient_http\" or attempts == 2:",
        "explanation": "Checks transient category and maximum attempt."
      },
      {
        "code": "raise",
        "explanation": "Propagates non-retryable or exhausted errors."
      },
      {
        "code": "await asyncio.sleep(backoff)",
        "explanation": "Waits for bounded backoff."
      }
    ],
    "interview": {
      "question": "What happens on a permanent client error?",
      "answer": "It is raised to the outer branch error boundary immediately, without retrying."
    }
  },
  "step:32": {
    "title": "Clean evidence and validate the extracted findings",
    "overview": "Ingest returned hits through the actual previous evidence store, then call the prior grounded extractor with an isolated fixture client. Convert verified claim dictionaries back into Finding objects.",
    "lines": [
      {
        "code": "store.ingest(hits)",
        "explanation": "Ingests cleaned search hits."
      },
      {
        "code": "error = \"extraction_rejected\"",
        "explanation": "Marks extraction error stage."
      },
      {
        "code": "raw = extract(extractor_factory(job), job[\"sub_question\"], store)",
        "explanation": "Calls prior grounded extractor."
      },
      {
        "code": "claims = raw[\"findings\"]",
        "explanation": "Reads accepted claims."
      },
      {
        "code": "findings = [Finding.model_validate({",
        "explanation": "Constructs typed findings from verified fields."
      },
      {
        "code": "key: item[key] for key in Finding.model_fields}) for item in claims]",
        "explanation": "Selects only Finding fields."
      },
      {
        "code": "status, error = raw[\"status\"], None",
        "explanation": "Stores validated extraction status."
      }
    ],
    "interview": {
      "question": "Why convert each accepted claim to Finding?",
      "answer": "The inherited shared state reducer uses actual Finding model objects."
    }
  },
  "step:33": {
    "title": "Isolate branch errors and release active count",
    "overview": "Translate known client failures and timeouts to controlled branch outcomes, retaining the extraction-stage error for validation failures. Always release the active counter, including when cancellation propagates.",
    "lines": [
      {
        "code": "except ClientError as exc:",
        "explanation": "Catches exhausted or permanent client error."
      },
      {
        "code": "error = exc.category if exc.category in (\"transient_http\", \"client_http\") else \"search_failed\"",
        "explanation": "Returns known or sanitized error code."
      },
      {
        "code": "except TimeoutError:",
        "explanation": "Catches cooperative timeout."
      },
      {
        "code": "status, error = \"timeout\", \"timeout\"",
        "explanation": "Sets timeout outcome."
      },
      {
        "code": "except Exception:",
        "explanation": "Catches ordinary branch exceptions."
      },
      {
        "code": "pass",
        "explanation": "Retains the current safe error status."
      },
      {
        "code": "finally:",
        "explanation": "Begins unconditional cleanup."
      },
      {
        "code": "meter.active -= 1",
        "explanation": "Decrements active workers."
      }
    ],
    "interview": {
      "question": "Why does this boundary not catch cancellation?",
      "answer": "CancelledError is not an ordinary Exception; cancellation should propagate instead of pretending research finished."
    }
  },
  "step:34": {
    "title": "Return additive updates rather than full state",
    "overview": "Record the finished branch ID and assemble its own status, attempts, evidence and accepted claims. Return one list of branch results and the new findings only.",
    "lines": [
      {
        "code": "meter.completed.append(job[\"id\"])",
        "explanation": "Appends actual completion ID."
      },
      {
        "code": "result: BranchResult = {**job, \"status\": status, \"attempts\": attempts,",
        "explanation": "Assembles typed branch status."
      },
      {
        "code": "\"error\": error, \"evidence\": store.snapshot(), \"claims\": claims}",
        "explanation": "Adds scoped evidence and claims."
      },
      {
        "code": "return {\"branches\": [result], \"findings\": findings}",
        "explanation": "Returns both additive updates."
      }
    ],
    "interview": {
      "question": "Why return only these two update fields?",
      "answer": "LangGraph reducers append them to shared state, preserving existing and sibling contributions."
    }
  },
  "step:35": {
    "title": "Register planner researcher and merge nodes",
    "overview": "Connect the merge wrapper to the verified finish function, then instantiate the real StateGraph. Register a single reusable researcher node whose input schema matches Send packets.",
    "lines": [
      {
        "code": "def merge(state: ParallelState) -> dict:",
        "explanation": "Defines merge node."
      },
      {
        "code": "return finish(state, meter)",
        "explanation": "Calls guarded merge with telemetry."
      },
      {
        "code": "builder = StateGraph(ParallelState)",
        "explanation": "Creates real typed graph builder."
      },
      {
        "code": "builder.add_node(\"plan\", plan)",
        "explanation": "Registers planning node."
      },
      {
        "code": "builder.add_node(\"researcher\", researcher, input_schema=BranchInput)",
        "explanation": "Registers typed researcher node."
      },
      {
        "code": "builder.add_node(\"merge\", merge)",
        "explanation": "Registers merge node."
      }
    ],
    "interview": {
      "question": "Does each sub-question require a separately named graph node?",
      "answer": "No. Send invokes the same researcher node with different branch inputs."
    }
  },
  "step:36": {
    "title": "Connect dynamic fan-out and join",
    "overview": "Wire the graph from START to plan, then use conditional edges to dispatch Send packets. Connect all researcher updates to merge and terminate the graph at END.",
    "lines": [
      {
        "code": "builder.add_edge(START, \"plan\")",
        "explanation": "Connects graph start to plan."
      },
      {
        "code": "builder.add_conditional_edges(\"plan\", send_researchers, [\"researcher\"])",
        "explanation": "Uses Send routing to dispatch researchers."
      },
      {
        "code": "builder.add_edge(\"researcher\", \"merge\")",
        "explanation": "Joins researcher outputs at merge."
      },
      {
        "code": "builder.add_edge(\"merge\", END)",
        "explanation": "Connects merge to END."
      },
      {
        "code": "return builder.compile()",
        "explanation": "Compiles the executable graph."
      }
    ],
    "interview": {
      "question": "What does add_conditional_edges do here?",
      "answer": "It routes planning output to a variable list of Send invocations."
    }
  },
  "step:37": {
    "title": "Validate runtime bounds before graph execution",
    "overview": "Expose an asynchronous runner that accepts earlier research state and injected components. Validate concurrency, fixed backoff and cooperative timeout settings before constructing the actual graph or performing research.",
    "lines": [
      {
        "code": "async def run_parallel(state: ResearchState, model, searcher: Search, extractor_factory: Callable,",
        "explanation": "Defines the runner interface."
      },
      {
        "code": "*, limit: int = 2, backoff: float = 0.01,",
        "explanation": "Sets capacity and backoff defaults."
      },
      {
        "code": "timeout: float = 0.5) -> ParallelState:",
        "explanation": "Sets deadline default."
      },
      {
        "code": "if type(limit) is not int or not 1 <= limit <= 5:",
        "explanation": "Validates exact integer concurrency."
      },
      {
        "code": "raise ValueError(\"invalid_concurrency_limit\")",
        "explanation": "Rejects invalid concurrency."
      },
      {
        "code": "if not isfinite(backoff) or not 0 <= backoff <= 1:",
        "explanation": "Checks finite bounded backoff."
      },
      {
        "code": "raise ValueError(\"invalid_backoff\")",
        "explanation": "Rejects invalid backoff."
      },
      {
        "code": "if not isfinite(timeout) or timeout <= 0:",
        "explanation": "Checks finite positive timeout."
      }
    ],
    "interview": {
      "question": "What is the supported concurrency range?",
      "answer": "One to five researchers per invocation."
    }
  },
  "step:38": {
    "title": "Invoke LangGraph with a real concurrency limit",
    "overview": "Complete timeout validation, create a fresh meter and compile the graph with the injected components. Disable tracing and await actual LangGraph execution with its configured scheduler capacity.",
    "lines": [
      {
        "code": "raise ValueError(\"invalid_timeout\")",
        "explanation": "Rejects invalid timeout."
      },
      {
        "code": "meter = Meter()",
        "explanation": "Creates per-run meter."
      },
      {
        "code": "graph = build_graph(model, searcher, extractor_factory,",
        "explanation": "Builds compiled graph."
      },
      {
        "code": "backoff=backoff, timeout=timeout, meter=meter)",
        "explanation": "Passes deadline and backoff settings."
      },
      {
        "code": "with tracing_context(enabled=False):",
        "explanation": "Disables tracing for local invocation."
      },
      {
        "code": "result = await graph.ainvoke({**state, \"branches\": []},",
        "explanation": "Awaits graph with fresh branch state."
      },
      {
        "code": "config={\"max_concurrency\": limit, \"recursion_limit\": 8})",
        "explanation": "Sets concurrency and recursion limits."
      }
    ],
    "interview": {
      "question": "Which graph config option bounds concurrent researchers?",
      "answer": "max_concurrency."
    }
  },
  "step:39": {
    "title": "Assert the observed concurrency invariant",
    "overview": "After the graph finishes, ensure all researchers have left their active sections and measured peak stayed within the requested limit. Return the actual graph result only after checking.",
    "lines": [
      {
        "code": "if meter.active != 0 or meter.peak > limit:",
        "explanation": "Checks cleanup and capacity invariant."
      },
      {
        "code": "raise RuntimeError(\"concurrency_invariant\")",
        "explanation": "Raises if observed limit was violated."
      },
      {
        "code": "return result",
        "explanation": "Returns graph state."
      }
    ],
    "interview": {
      "question": "Why verify peak after invoking the graph?",
      "answer": "It checks actual active work rather than merely trusting a configured number."
    }
  },
  "file:src/parallel_research/fixture.py": {
    "title": "Create src/parallel_research/fixture.py",
    "overview": "Create entirely local fixture providers for both search and extraction. The interfaces plug into previous real validation code and simulate failures without making network or model requests.",
    "lines": [
      {
        "code": "touch src/parallel_research/fixture.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create fixture.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:41": {
    "title": "Import fixture and previous validation interfaces",
    "overview": "Import JSON and asynchronous waiting, previous extraction helpers, typed HTTP errors, reply data, planner examples and actual search function. These allow scripted providers to exercise the same boundaries.",
    "lines": [
      {
        "code": "import asyncio",
        "explanation": "Imports cooperative waiting."
      },
      {
        "code": "import json",
        "explanation": "Imports JSON."
      },
      {
        "code": "from grounded_claims.extract import INSUFFICIENT, sentences",
        "explanation": "Imports extraction helpers."
      },
      {
        "code": "from http_json_client.client import Attempt, ClientError",
        "explanation": "Imports HTTP attempt and error types."
      },
      {
        "code": "from prompt_controls.provider import Reply",
        "explanation": "Imports the response record."
      },
      {
        "code": "from research_planner.fixtures import SAMPLES",
        "explanation": "Imports previous planning samples."
      },
      {
        "code": "from web_search_tool.search import search",
        "explanation": "Imports actual search boundary."
      },
      {
        "code": "from .graph import BranchInput",
        "explanation": "Imports typed branch input."
      }
    ],
    "interview": {
      "question": "Which prior function normalizes raw search results?",
      "answer": "web_search_tool.search.search calls its normalizer."
    }
  },
  "step:42": {
    "title": "Declare seven cases and traffic evidence examples",
    "overview": "List the supported fixture scenarios and three pairs of invented traffic research sentences. These are illustrative examples, not empirical claims or fetched sources, and support the three-question plan.",
    "lines": [
      {
        "code": "CASES = (\"partial\", \"all-success\", \"retry\", \"exhausted\", \"insufficient\", \"forged\", \"timeout\")",
        "explanation": "Declares fixture case names."
      },
      {
        "code": "TRAFFIC = [",
        "explanation": "Opens the traffic fixture list."
      },
      {
        "code": "(\"Pricing example assumes fewer trips at congested times.\",",
        "explanation": "Defines pricing example sentence."
      },
      {
        "code": "\"Pricing example assumes some drivers change their travel time.\"),",
        "explanation": "Defines second pricing sentence."
      },
      {
        "code": "(\"Transit example considers more frequent service on busy routes.\",",
        "explanation": "Defines transit example sentence."
      },
      {
        "code": "\"Transit example considers shorter waiting times for riders.\"),",
        "explanation": "Defines second transit sentence."
      },
      {
        "code": "(\"Distribution example considers fees affecting low-income drivers.\",",
        "explanation": "Defines distribution example sentence."
      },
      {
        "code": "\"Distribution example considers exemptions for households with limited options.\"),",
        "explanation": "Defines second distribution sentence."
      }
    ],
    "interview": {
      "question": "Are these traffic sentences real research findings?",
      "answer": "No. They are invented local fixture evidence for testing the process."
    }
  },
  "step:43": {
    "title": "Create one local provider per attempt",
    "overview": "Finish the fixture data list and define the injected provider that holds branch index, scenario, attempt number and exact query. New instances keep lookup state isolated across workers.",
    "lines": [
      {
        "code": "]",
        "explanation": "Closes the traffic examples."
      },
      {
        "code": "class FixtureProvider:",
        "explanation": "Defines the fixture provider class."
      },
      {
        "code": "def __init__(self, index: int, case: str, attempt: int, question: str):",
        "explanation": "Receives branch, case, attempt and question."
      },
      {
        "code": "self.index, self.case, self.attempt = index, case, attempt",
        "explanation": "Stores branch identity and scenario."
      },
      {
        "code": "self.question = question",
        "explanation": "Stores exact query."
      }
    ],
    "interview": {
      "question": "How does the provider know which branch is executing?",
      "answer": "It receives the branch index and assigned question from the Send payload."
    }
  },
  "step:44": {
    "title": "Simulate permanent and rate-limit errors",
    "overview": "Implement the provider fetch method and check the assigned query. For the second branch, simulate a permanent HTTP error, transient exhaustion or one temporary rate-limit failure according to the case.",
    "lines": [
      {
        "code": "def fetch(self, query: str, limit: int):",
        "explanation": "Defines the provider fetch contract."
      },
      {
        "code": "if query != self.question:",
        "explanation": "Checks the assigned query."
      },
      {
        "code": "raise ValueError(\"unexpected_fixture_query\")",
        "explanation": "Rejects unexpected query."
      },
      {
        "code": "if self.index == 2 and self.case == \"partial\":",
        "explanation": "Checks permanent failure case."
      },
      {
        "code": "raise ClientError(\"client_http\", [Attempt(\"POST\", 400, 0.0, \"client_http\")])",
        "explanation": "Raises a scripted 400 client error."
      },
      {
        "code": "if self.index == 2 and (self.case == \"exhausted\" or",
        "explanation": "Checks repeated transient failure."
      },
      {
        "code": "self.case == \"retry\" and self.attempt == 1):",
        "explanation": "Checks first attempt of recovery case."
      },
      {
        "code": "raise ClientError(\"transient_http\", [Attempt(\"POST\", 429, 0.0, \"transient_http\")])",
        "explanation": "Raises a scripted 429 transient error."
      }
    ],
    "interview": {
      "question": "What case simulates a 429 then success?",
      "answer": "retry: the second branch raises transient_http only on its first attempt."
    }
  },
  "step:45": {
    "title": "Return raw evidence for actual normalization",
    "overview": "Choose topic-specific traffic examples or generic labeled fixture sentences for other planner topics, assemble raw result dictionaries, and optionally return one snippet to simulate insufficient evidence.",
    "lines": [
      {
        "code": "snippets = TRAFFIC[self.index - 1] if self.question in [q for _, q in SAMPLES[\"traffic\"][1]] else (",
        "explanation": "Selects traffic or other sample evidence."
      },
      {
        "code": "f\"Fixture example A explores the issue: {query.rstrip('?')}.\",",
        "explanation": "Creates first generic fixture sentence."
      },
      {
        "code": "f\"Fixture example B examines the issue: {query.rstrip('?')}.\")",
        "explanation": "Creates second generic fixture sentence."
      },
      {
        "code": "hits = [{\"title\": f\"Local fixture {self.index}.{i}\", \"content\": snippet,",
        "explanation": "Builds raw title and content fields."
      },
      {
        "code": "\"url\": f\"https://branch-{self.index}.example/source-{i}\"}",
        "explanation": "Builds local example URLs."
      },
      {
        "code": "for i, snippet in enumerate(snippets, 1)]",
        "explanation": "Enumerates snippet pairs."
      },
      {
        "code": "if self.index == 2 and self.case == \"insufficient\":",
        "explanation": "Checks insufficiency scenario."
      },
      {
        "code": "hits = hits[:1]",
        "explanation": "Keeps one hit."
      }
    ],
    "interview": {
      "question": "Where does raw result validation happen?",
      "answer": "In the previous actual search function, after this provider returns raw result data."
    }
  },
  "step:46": {
    "title": "Expose the asynchronous local search adapter",
    "overview": "Return raw results through the existing provider schema and create an async lookup wrapper. Derive its branch position from the stable ID and simulate variable I/O delay or timeout.",
    "lines": [
      {
        "code": "return {\"results\": hits[:limit]}, (Attempt(\"POST\", 200, 0.0, \"success\"),)",
        "explanation": "Returns bounded raw search payload and simulated attempt trace."
      },
      {
        "code": "def fixture_search(case: str):",
        "explanation": "Defines search fixture factory."
      },
      {
        "code": "async def lookup(job: BranchInput, attempt: int):",
        "explanation": "Defines injected async lookup."
      },
      {
        "code": "index = int(job[\"id\"].rsplit(\"q\", 1)[1])",
        "explanation": "Reads branch position from the ID."
      },
      {
        "code": "await asyncio.sleep(1.0 if case == \"timeout\" and index == 2 else",
        "explanation": "Awaits timeout or normal delay."
      },
      {
        "code": "0.04 if index == 1 else 0.01)",
        "explanation": "Selects different normal delays."
      }
    ],
    "interview": {
      "question": "Which fixture is deliberately slower than the deadline?",
      "answer": "The second researcher in timeout mode awaits one second."
    }
  },
  "step:47": {
    "title": "Call the previous search cleaner",
    "overview": "Invoke the actual previous search function with the assigned sub-question and its isolated local provider. Return validated SearchHit objects for the branch evidence store to clean further.",
    "lines": [
      {
        "code": "hits, _ = search(job[\"sub_question\"], FixtureProvider(",
        "explanation": "Calls actual search with branch question."
      },
      {
        "code": "index, case, attempt, job[\"sub_question\"]), limit=5)",
        "explanation": "Constructs provider and bounded result limit."
      },
      {
        "code": "return hits",
        "explanation": "Returns normalized hits."
      },
      {
        "code": "return lookup",
        "explanation": "Returns injected async lookup."
      }
    ],
    "interview": {
      "question": "Does the fixture bypass the real search cleaner?",
      "answer": "No. It calls the actual prior search function with a scripted provider."
    }
  },
  "step:48": {
    "title": "Create a local extraction client",
    "overview": "Define an isolated Responses-style fixture client that reads the actual serialized user request from the previous extractor. Track claims and seen sentences before selecting grounded fixture output.",
    "lines": [
      {
        "code": "class FixtureExtractor:",
        "explanation": "Defines the fixture client class."
      },
      {
        "code": "def __init__(self, forge: bool):",
        "explanation": "Receives forged-response switch."
      },
      {
        "code": "self.forge = forge",
        "explanation": "Stores the selected switch."
      },
      {
        "code": "self.responses = self",
        "explanation": "Exposes responses interface."
      },
      {
        "code": "def create(self, **payload) -> Reply:",
        "explanation": "Defines the create call."
      },
      {
        "code": "data = json.loads(payload[\"input\"][-1][\"content\"])",
        "explanation": "Parses submitted user data."
      },
      {
        "code": "claims, seen = [], set()",
        "explanation": "Initializes claim and seen collections."
      }
    ],
    "interview": {
      "question": "Why read the actual submitted request?",
      "answer": "The fixture should operate on the evidence supplied to the branch, not unrelated hard-coded results."
    }
  },
  "step:49": {
    "title": "Build candidate claims from exact supplied snippets",
    "overview": "Iterate the provided evidence records and distinct complete sentences, retaining each exact URL and supporting snippet. This fixture mirrors the grounded response contract without generating new research.",
    "lines": [
      {
        "code": "for item in data[\"evidence\"]:",
        "explanation": "Visits supplied evidence."
      },
      {
        "code": "for claim in sorted(sentences(item[\"snippet\"])):",
        "explanation": "Extracts complete sentences."
      },
      {
        "code": "if claim not in seen:",
        "explanation": "Checks sentence uniqueness."
      },
      {
        "code": "seen.add(claim)",
        "explanation": "Marks sentence seen."
      },
      {
        "code": "claims.append({\"sub_question\": data[\"sub_question\"], \"claim\": claim,",
        "explanation": "Builds claim with assigned question."
      },
      {
        "code": "\"url\": item[\"url\"], \"supporting_snippet\": item[\"snippet\"]})",
        "explanation": "Copies exact URL and snippet."
      }
    ],
    "interview": {
      "question": "Where does each claim sentence originate?",
      "answer": "From a complete sentence of the branch’s supplied evidence snippet."
    }
  },
  "step:50": {
    "title": "Script insufficiency and a forged-reference rejection",
    "overview": "Return an explicit insufficient result if fewer than two different sentences exist; otherwise return up to four candidates. The forged case deliberately changes a URL for the real validator to reject.",
    "lines": [
      {
        "code": "if len(claims) < 2:",
        "explanation": "Checks minimum distinct claims."
      },
      {
        "code": "raw = {\"status\": \"insufficient\", \"reason\": INSUFFICIENT, \"findings\": []}",
        "explanation": "Builds explicit insufficiency result."
      },
      {
        "code": "else:",
        "explanation": "Handles sufficient evidence."
      },
      {
        "code": "raw = {\"status\": \"findings\", \"reason\": None, \"findings\": claims[:4]}",
        "explanation": "Builds grounded candidates."
      },
      {
        "code": "if self.forge:",
        "explanation": "Checks intentional forge scenario."
      },
      {
        "code": "raw[\"findings\"][0][\"url\"] = \"https://invented.example/never-fetched\"",
        "explanation": "Substitutes an unfetched URL for testing."
      },
      {
        "code": "return Reply(json.dumps(raw), None)",
        "explanation": "Returns serialized fixture reply."
      }
    ],
    "interview": {
      "question": "Is the forged fixture accepted as evidence?",
      "answer": "No. The actual previous extractor requires the exact supplied URL and snippet pair."
    }
  },
  "step:51": {
    "title": "Create a new extractor for each branch",
    "overview": "Expose a factory that receives the fixture scenario and creates an independent extractor for any researcher. Only the second branch receives the forged URL switch in that case.",
    "lines": [
      {
        "code": "def fixture_extractor(case: str):",
        "explanation": "Defines extractor factory."
      },
      {
        "code": "return lambda job: FixtureExtractor(case == \"forged\" and job[\"id\"].endswith(\"-q2\"))",
        "explanation": "Returns a new client with branch-specific forged flag."
      }
    ],
    "interview": {
      "question": "Why construct a new fixture client for each branch?",
      "answer": "It prevents mutable provider state from being shared between concurrent researchers."
    }
  },
  "file:src/parallel_research/cli.py": {
    "title": "Create src/parallel_research/cli.py",
    "overview": "Create a command adapter for choosing a fixture plan, scenario and concurrency limit. It will execute the real async graph and print its complete JSON state locally.",
    "lines": [
      {
        "code": "touch src/parallel_research/cli.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create cli.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:53": {
    "title": "Connect the CLI to actual graph components",
    "overview": "Import the Python command, event loop and JSON libraries, then connect to the earlier graph serializer, initial state and planner fixture along with the new graph runner.",
    "lines": [
      {
        "code": "import argparse",
        "explanation": "Imports argument parser."
      },
      {
        "code": "import asyncio",
        "explanation": "Imports asyncio."
      },
      {
        "code": "import json",
        "explanation": "Imports JSON."
      },
      {
        "code": "from research_graph.graph import json_ready",
        "explanation": "Imports previous graph serializer."
      },
      {
        "code": "from research_graph.state import initial_state",
        "explanation": "Imports earlier initial state factory."
      },
      {
        "code": "from research_planner.fixtures import FixtureModel, SAMPLES",
        "explanation": "Imports actual prior planning fixture."
      },
      {
        "code": "from .fixture import CASES, fixture_extractor, fixture_search",
        "explanation": "Imports local provider factories."
      },
      {
        "code": "from .graph import run_parallel",
        "explanation": "Imports new runner."
      }
    ],
    "interview": {
      "question": "Why reuse json_ready from the previous graph?",
      "answer": "It serializes actual Finding objects and nested graph state to JSON."
    }
  },
  "step:54": {
    "title": "Parse fixture plan and concurrency options",
    "overview": "Define the command and argument options for case, sample and concurrency. Select the original question from the earlier planner examples and initialize the previous typed research state.",
    "lines": [
      {
        "code": "def main() -> int:",
        "explanation": "Defines command entry."
      },
      {
        "code": "parser = argparse.ArgumentParser(description=\"Run LangGraph Send with local fixture researchers.\")",
        "explanation": "Creates help parser."
      },
      {
        "code": "parser.add_argument(\"--case\", choices=CASES, default=\"partial\")",
        "explanation": "Selects one supported scenario."
      },
      {
        "code": "parser.add_argument(\"--sample\", choices=tuple(SAMPLES), default=\"traffic\")",
        "explanation": "Selects previous sample topic."
      },
      {
        "code": "parser.add_argument(\"--limit\", type=int, default=2)",
        "explanation": "Specifies capacity option."
      },
      {
        "code": "args = parser.parse_args()",
        "explanation": "Parses arguments."
      },
      {
        "code": "state = initial_state(SAMPLES[args.sample][0])",
        "explanation": "Initializes state from selected original question."
      }
    ],
    "interview": {
      "question": "What is the default sample?",
      "answer": "The traffic congestion research plan."
    }
  },
  "step:55": {
    "title": "Run the actual async graph and serialize state",
    "overview": "Use asyncio.run to execute the compiled LangGraph invocation with isolated search and extractor factories. Handle invalid settings through the parser and print the actual result explicitly labeled offline.",
    "lines": [
      {
        "code": "try:",
        "explanation": "Begins argument error boundary."
      },
      {
        "code": "result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(args.case),",
        "explanation": "Runs asynchronous graph with actual planner fixture."
      },
      {
        "code": "fixture_extractor(args.case), limit=args.limit))",
        "explanation": "Injects extractor and configured limit."
      },
      {
        "code": "except ValueError as exc:",
        "explanation": "Catches validation errors."
      },
      {
        "code": "parser.error(str(exc))",
        "explanation": "Reports controlled CLI error."
      },
      {
        "code": "print(json.dumps({\"mode\": \"OFFLINE FIXTURE\", **json_ready(result)}))",
        "explanation": "Prints actual typed state as JSON."
      },
      {
        "code": "return 0",
        "explanation": "Returns batch exit status."
      }
    ],
    "interview": {
      "question": "Does the command call a live model or search service?",
      "answer": "No. The graph runs locally using two injected fixture providers."
    }
  },
  "step:56": {
    "title": "Expose a direct script entry point",
    "overview": "Add the standard Python module guard to run the command when executed directly. Importing the module for tests does not automatically start a batch or parse arguments.",
    "lines": [
      {
        "code": "if __name__ == \"__main__\":",
        "explanation": "Checks direct execution."
      },
      {
        "code": "raise SystemExit(main())",
        "explanation": "Exits with main’s status."
      }
    ],
    "interview": {
      "question": "What does the module guard prevent during import?",
      "answer": "Accidental command execution when the module is imported by tests."
    }
  },
  "file:tests/test_parallel.py": {
    "title": "Create tests/test_parallel.py",
    "overview": "Create executable tests for actual Send packets, all branch outcomes, inherited state preservation and independently measured capacity. The checks will run the genuine installed graph rather than assert imagined outputs.",
    "lines": [
      {
        "code": "touch tests/test_parallel.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create test_parallel.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:58": {
    "title": "Import runtime and assertion utilities",
    "overview": "Import asyncio for actual graph runs, Counter for order-independent comparisons and monotonic time for bounded backoff measurement. Reuse pytest, Finding and the earlier client error type.",
    "lines": [
      {
        "code": "import asyncio",
        "explanation": "Imports asyncio."
      },
      {
        "code": "from collections import Counter",
        "explanation": "Imports multiset comparison."
      },
      {
        "code": "from time import monotonic",
        "explanation": "Imports monotonic time."
      },
      {
        "code": "import pytest",
        "explanation": "Imports pytest."
      },
      {
        "code": "from grounded_claims.extract import Finding",
        "explanation": "Imports actual Finding model."
      },
      {
        "code": "from http_json_client.client import ClientError",
        "explanation": "Imports prior client error."
      }
    ],
    "interview": {
      "question": "Why use Counter to compare findings?",
      "answer": "It compares multiplicities without depending on branch arrival order."
    }
  },
  "step:59": {
    "title": "Import real graph and fixture functions",
    "overview": "Connect the tests to actual Send packets, previous state and planner functions, typed search hits and the current runner. No substitute graph engine is used in testing.",
    "lines": [
      {
        "code": "from langgraph.types import Send",
        "explanation": "Imports Send class."
      },
      {
        "code": "from research_graph.state import initial_state",
        "explanation": "Imports state factory."
      },
      {
        "code": "from research_planner.fixtures import FixtureModel, SAMPLES",
        "explanation": "Imports validated planner fixtures."
      },
      {
        "code": "from research_planner.planner import plan_node",
        "explanation": "Imports actual plan node."
      },
      {
        "code": "from web_search_tool.search import SearchHit",
        "explanation": "Imports real search hit type."
      },
      {
        "code": "from parallel_research.fixture import fixture_extractor, fixture_search",
        "explanation": "Imports local fixture factories."
      },
      {
        "code": "from parallel_research.graph import run_parallel, send_researchers",
        "explanation": "Imports runner and dispatch function."
      }
    ],
    "interview": {
      "question": "Are the packets real LangGraph Send objects?",
      "answer": "Yes. Tests inspect them directly."
    }
  },
  "step:60": {
    "title": "Create reusable test invocation helpers",
    "overview": "Prepare a helper for a prior sample’s original question, then a helper that executes a complete selected graph scenario. This keeps test setup focused on real application calls.",
    "lines": [
      {
        "code": "def seed(sample=\"traffic\"):",
        "explanation": "Defines state seed helper."
      },
      {
        "code": "return initial_state(SAMPLES[sample][0])",
        "explanation": "Creates actual previous initial state."
      },
      {
        "code": "def execute(case=\"partial\", sample=\"traffic\", **options):",
        "explanation": "Defines fixture execution helper."
      },
      {
        "code": "return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),",
        "explanation": "Runs graph with selected fixtures."
      },
      {
        "code": "fixture_extractor(case), **options))",
        "explanation": "Passes extractor and additional settings."
      }
    ],
    "interview": {
      "question": "Which helper starts the event loop from a normal test?",
      "answer": "execute calls asyncio.run."
    }
  },
  "step:61": {
    "title": "Test actual Send packet identity and question mapping",
    "overview": "Run the real validated planner and pass its state to the dispatch function. Check all packets target the same researcher and retain a distinct branch ID and correct question.",
    "lines": [
      {
        "code": "def test_real_send_packets():",
        "explanation": "Defines Send packet test."
      },
      {
        "code": "state = seed()",
        "explanation": "Creates state."
      },
      {
        "code": "state.update(plan_node(state, model=FixtureModel()))",
        "explanation": "Runs validated planner node."
      },
      {
        "code": "packets = send_researchers(state)",
        "explanation": "Constructs Send packets."
      },
      {
        "code": "assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)",
        "explanation": "Checks real class and target node."
      },
      {
        "code": "assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]",
        "explanation": "Checks three stable IDs."
      },
      {
        "code": "assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]",
        "explanation": "Checks their original question assignments."
      }
    ],
    "interview": {
      "question": "How many real packets does the traffic plan produce?",
      "answer": "Three."
    }
  },
  "step:62": {
    "title": "Parameterize success and failure expectations",
    "overview": "List seven distinct fixture scenarios with expected second-branch status, total findings and attempt count. Each case exercises the real graph without requiring any service credentials or network.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"case,status,count,attempts\", [",
        "explanation": "Begins seven-case parameterization."
      },
      {
        "code": "(\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),",
        "explanation": "Defines failure and all-success outcomes."
      },
      {
        "code": "(\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),",
        "explanation": "Defines recovery and exhausted outcomes."
      },
      {
        "code": "(\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),",
        "explanation": "Defines insufficient and forged outcomes."
      },
      {
        "code": "(\"timeout\", \"timeout\", 4, 1),",
        "explanation": "Defines timeout outcome."
      },
      {
        "code": "])",
        "explanation": "Closes case list."
      }
    ],
    "interview": {
      "question": "What distinguishes exhausted from recovered transient failures?",
      "answer": "Both make two attempts; only the recovered case returns findings."
    }
  },
  "step:63": {
    "title": "Check all branches and inherited findings survive",
    "overview": "Run each scenario and index the returned branch outcomes by ID. Assert complete identity coverage, exact second-branch status and attempts, merged finding count and correct batch verdict.",
    "lines": [
      {
        "code": "def test_branch_status_and_merge(case, status, count, attempts):",
        "explanation": "Defines parameterized merge test."
      },
      {
        "code": "result = execute(case, timeout=0.15)",
        "explanation": "Runs actual graph with bounded timeout."
      },
      {
        "code": "by_id = {b[\"id\"]: b for b in result[\"branches\"]}",
        "explanation": "Indexes outcomes by branch ID."
      },
      {
        "code": "assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}",
        "explanation": "Checks all expected IDs."
      },
      {
        "code": "assert by_id[\"r0-q2\"][\"status\"] == status",
        "explanation": "Checks second branch status."
      },
      {
        "code": "assert by_id[\"r0-q2\"][\"attempts\"] == attempts",
        "explanation": "Checks attempt count."
      },
      {
        "code": "assert len(result[\"findings\"]) == count",
        "explanation": "Checks merged findings count."
      },
      {
        "code": "assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")",
        "explanation": "Checks complete or partial verdict."
      }
    ],
    "interview": {
      "question": "What is the expected merged finding count when one branch fails?",
      "answer": "Four, two from each successful sibling."
    }
  },
  "step:64": {
    "title": "Check every claim retains scoped source evidence",
    "overview": "Verify observed completion IDs and maximum active count, then compare every branch’s claim with exact evidence URL and supporting snippet and its local claim-to-source mapping.",
    "lines": [
      {
        "code": "assert set(result[\"completion_order\"]) == set(by_id)",
        "explanation": "Checks completion ID coverage."
      },
      {
        "code": "assert result[\"peak_active\"] == 2",
        "explanation": "Checks observed peak equals two."
      },
      {
        "code": "for branch in by_id.values():",
        "explanation": "Visits branch outcomes."
      },
      {
        "code": "evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}",
        "explanation": "Builds exact evidence pair set."
      },
      {
        "code": "for claim in branch[\"claims\"]:",
        "explanation": "Visits accepted claims."
      },
      {
        "code": "assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence",
        "explanation": "Checks exact supporting pair."
      },
      {
        "code": "assert claim[\"sub_question\"] == branch[\"sub_question\"]",
        "explanation": "Checks question identity."
      },
      {
        "code": "assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]",
        "explanation": "Checks claim source mapping."
      }
    ],
    "interview": {
      "question": "Why keep branch-local source mappings?",
      "answer": "Local numerical IDs may repeat between stores; branch scope and exact URL preserve provenance."
    }
  },
  "step:65": {
    "title": "Compare merged findings as a multiset",
    "overview": "Compare the actual inherited findings list with the multiset of accepted claims returned independently by every branch. Also require each accepted finding URL in the merged registry.",
    "lines": [
      {
        "code": "assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(",
        "explanation": "Builds Counter of actual typed findings."
      },
      {
        "code": "Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()",
        "explanation": "Builds expected Finding objects from every branch claim."
      },
      {
        "code": "for b in by_id.values() for c in b[\"claims\"])",
        "explanation": "Completes independent claim multiset."
      },
      {
        "code": "assert all(f.url in result[\"sources\"] for f in result[\"findings\"])",
        "explanation": "Checks finding URLs in registry."
      }
    ],
    "interview": {
      "question": "Does this test assume which branch finishes first?",
      "answer": "No. It compares all findings and their multiplicities without assuming an order."
    }
  },
  "step:66": {
    "title": "Measure actual parallelism with an independent counter",
    "overview": "Parameterize limits one, two and three for a five-question plan. Inside a separately injected observed search operation, increment its own active count and update the independent peak.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"limit\", [1, 2, 3])",
        "explanation": "Parameterizes three concurrency limits."
      },
      {
        "code": "def test_dynamic_five_way_send_and_independent_limit(limit):",
        "explanation": "Defines dynamic fan-out test."
      },
      {
        "code": "async def demo():",
        "explanation": "Defines async demo."
      },
      {
        "code": "active = peak = 0",
        "explanation": "Initializes external measurement."
      },
      {
        "code": "local = fixture_search(\"all-success\")",
        "explanation": "Chooses success fixture."
      },
      {
        "code": "async def observed(job, attempt):",
        "explanation": "Defines observed search operation."
      },
      {
        "code": "nonlocal active, peak",
        "explanation": "Uses enclosing counters."
      },
      {
        "code": "active += 1",
        "explanation": "Increments active counter."
      }
    ],
    "interview": {
      "question": "Why measure inside an injected search as well?",
      "answer": "It independently confirms how many lookup operations actually overlap."
    }
  },
  "step:67": {
    "title": "Verify five-way fan-out and independently measured peak",
    "overview": "Update the independent peak, wait for the underlying fixture, and release its counter regardless of outcome. Run the five-question plan and assert both peaks, source count and finding count.",
    "lines": [
      {
        "code": "peak = max(peak, active)",
        "explanation": "Updates independent peak."
      },
      {
        "code": "try:",
        "explanation": "Begins protected I/O."
      },
      {
        "code": "return await local(job, attempt)",
        "explanation": "Awaits actual local lookup."
      },
      {
        "code": "finally:",
        "explanation": "Begins unconditional cleanup."
      },
      {
        "code": "active -= 1",
        "explanation": "Decrements external active count."
      },
      {
        "code": "result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,",
        "explanation": "Runs actual five-question graph."
      },
      {
        "code": "fixture_extractor(\"all-success\"), limit=limit)",
        "explanation": "Injects extractor and concurrency setting."
      },
      {
        "code": "assert active == 0 and peak == result[\"peak_active\"] == limit",
        "explanation": "Checks both peaks and zero active work."
      }
    ],
    "interview": {
      "question": "How many findings does the five-way successful fixture retain?",
      "answer": "Ten, two per branch."
    }
  },
  "step:68": {
    "title": "Check every five-way finding and source",
    "overview": "Complete the dynamic fan-out test by verifying five distinct branch records, ten merged findings and ten distinct source URLs for each tested capacity. Execute the async demonstration.",
    "lines": [
      {
        "code": "assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10",
        "explanation": "Checks all five branches and ten findings."
      },
      {
        "code": "assert len(set(result[\"sources\"])) == 10",
        "explanation": "Checks ten unique source URLs."
      },
      {
        "code": "asyncio.run(demo())",
        "explanation": "Runs async demonstration."
      }
    ],
    "interview": {
      "question": "How many capacity settings are independently verified?",
      "answer": "Three: one, two and three."
    }
  },
  "step:69": {
    "title": "Capture retry attempt times",
    "overview": "Wrap the recovery fixture and record monotonic timestamps whenever the second researcher attempts search. This test measures the actual delay between attempts rather than trusting a configured pause.",
    "lines": [
      {
        "code": "def test_retry_backoff_is_measured_and_bounded():",
        "explanation": "Defines bounded-backoff test."
      },
      {
        "code": "async def demo():",
        "explanation": "Defines async demo."
      },
      {
        "code": "calls = []",
        "explanation": "Creates call history."
      },
      {
        "code": "local = fixture_search(\"retry\")",
        "explanation": "Selects recoverable case."
      },
      {
        "code": "async def observed(job, attempt):",
        "explanation": "Defines observed search."
      },
      {
        "code": "if job[\"id\"] == \"r0-q2\":",
        "explanation": "Checks branch identity."
      },
      {
        "code": "calls.append((attempt, monotonic()))",
        "explanation": "Records attempt and time."
      },
      {
        "code": "return await local(job, attempt)",
        "explanation": "Runs the local lookup."
      }
    ],
    "interview": {
      "question": "What is a monotonic clock useful for?",
      "answer": "Measuring elapsed duration without wall-clock adjustments."
    }
  },
  "step:70": {
    "title": "Assert exactly two attempts and actual backoff",
    "overview": "Invoke the graph with a twenty-five millisecond backoff, then check that exactly two attempt numbers were recorded and the measured separation meets the specified pause. Verify successful merge.",
    "lines": [
      {
        "code": "result = await run_parallel(seed(), FixtureModel(), observed,",
        "explanation": "Invokes graph with observed search."
      },
      {
        "code": "fixture_extractor(\"retry\"), backoff=0.025)",
        "explanation": "Sets explicit recovery backoff."
      },
      {
        "code": "assert [attempt for attempt, _ in calls] == [1, 2]",
        "explanation": "Checks attempts one and two."
      },
      {
        "code": "assert calls[1][1] - calls[0][1] >= 0.025",
        "explanation": "Checks elapsed separation."
      },
      {
        "code": "assert result[\"verdict\"] == \"complete\"",
        "explanation": "Checks completed verdict."
      },
      {
        "code": "asyncio.run(demo())",
        "explanation": "Executes demo."
      }
    ],
    "interview": {
      "question": "What is the maximum number of attempts?",
      "answer": "Two total, including the initial try."
    }
  },
  "step:71": {
    "title": "Preserve findings from an earlier round",
    "overview": "Seed a prior finding, source, report and round counter, then run the partial fixture. Check the existing data remains and the new branch IDs are namespaced by that round.",
    "lines": [
      {
        "code": "def test_seeded_findings_sources_and_round_preserved():",
        "explanation": "Defines preservation test."
      },
      {
        "code": "state = seed()",
        "explanation": "Creates initial state."
      },
      {
        "code": "old = Finding(sub_question=\"Earlier?\", claim=\"An earlier fixture sentence.\",",
        "explanation": "Constructs an earlier Finding."
      },
      {
        "code": "url=\"https://prior.example/source\", supporting_snippet=\"An earlier fixture sentence.\")",
        "explanation": "Sets exact earlier source and supporting sentence."
      },
      {
        "code": "state.update(findings=[old], sources={old.url: \"Earlier source\"}, round=2,",
        "explanation": "Seeds finding, source and round."
      },
      {
        "code": "report=\"Earlier report\")",
        "explanation": "Preserves old report in input."
      },
      {
        "code": "result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(\"partial\"),",
        "explanation": "Runs graph on seeded state."
      },
      {
        "code": "fixture_extractor(\"partial\")))",
        "explanation": "Injects fixture extraction."
      }
    ],
    "interview": {
      "question": "Does the new fan-out reset earlier findings?",
      "answer": "No. The existing list reducer retains prior findings along with new ones."
    }
  },
  "step:72": {
    "title": "Assert old state and new branch identities coexist",
    "overview": "Check the earlier Finding survived alongside new findings, the earlier source and report remain intact, and the new outcomes use IDs tied to the supplied round number.",
    "lines": [
      {
        "code": "assert old in result[\"findings\"] and len(result[\"findings\"]) == 5",
        "explanation": "Checks old finding plus new findings."
      },
      {
        "code": "assert result[\"sources\"][old.url] == \"Earlier source\"",
        "explanation": "Checks prior source title."
      },
      {
        "code": "assert result[\"report\"] == \"Earlier report\" and result[\"round\"] == 2",
        "explanation": "Checks report and round unchanged."
      },
      {
        "code": "assert {b[\"id\"] for b in result[\"branches\"]} == {\"r2-q1\", \"r2-q2\", \"r2-q3\"}",
        "explanation": "Checks round-scoped new IDs."
      }
    ],
    "interview": {
      "question": "Who controls the round counter in this lesson?",
      "answer": "The caller; this one-round graph preserves it for later reflection logic."
    }
  },
  "step:73": {
    "title": "Test shared URLs with branch-local evidence",
    "overview": "Inject two shared URLs whose snippet text differs per branch, then run the actual extractor and merge. This verifies the global URL registry does not collapse separate supported claims.",
    "lines": [
      {
        "code": "def test_shared_url_keeps_distinct_branch_claims_and_local_ids():",
        "explanation": "Defines shared-URL test."
      },
      {
        "code": "async def lookup(job, attempt):",
        "explanation": "Defines local injected search."
      },
      {
        "code": "return [SearchHit(\"Shared URL\", \"https://shared.example/a\",",
        "explanation": "Returns first shared URL."
      },
      {
        "code": "f\"Local fixture sentence for {job['id']}.\"),",
        "explanation": "Attaches branch-specific snippet."
      },
      {
        "code": "SearchHit(\"Other URL\", \"https://shared.example/b\",",
        "explanation": "Returns second shared URL."
      },
      {
        "code": "f\"Second fixture sentence for {job['id']}.\")]",
        "explanation": "Attaches second branch-specific snippet."
      },
      {
        "code": "result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup,",
        "explanation": "Runs graph with custom search."
      },
      {
        "code": "fixture_extractor(\"all-success\")))",
        "explanation": "Supplies actual fixture extractor."
      }
    ],
    "interview": {
      "question": "Can distinct branches use the same URL?",
      "answer": "Yes. They retain their own evidence and claims; global URLs are deduplicated."
    }
  },
  "step:74": {
    "title": "Check scoped IDs and distinct claims",
    "overview": "Assert only two global URLs exist while all six branch claims survive. Numerical evidence IDs can repeat inside different branch stores because they are not global citation numbers.",
    "lines": [
      {
        "code": "assert len(result[\"sources\"]) == 2 and len(result[\"findings\"]) == 6",
        "explanation": "Checks URL registry and all findings."
      },
      {
        "code": "assert len({c[\"claim_id\"] for b in result[\"branches\"] for c in b[\"claims\"]}) == 6",
        "explanation": "Checks six distinct claim IDs."
      },
      {
        "code": "assert all(b[\"evidence\"][\"evidence\"][0][\"id\"] == \"E1\" for b in result[\"branches\"])",
        "explanation": "Checks first evidence IDs are locally E1."
      }
    ],
    "interview": {
      "question": "Is E1 globally unique across branch stores?",
      "answer": "No. E1 is unique only within its branch scope."
    }
  },
  "step:75": {
    "title": "Verify all failed branches are accounted for",
    "overview": "Inject a permanent failure into every researcher and run the graph. The merge must report a failed batch with no findings but still retain all three branch records.",
    "lines": [
      {
        "code": "def test_all_failed_accounted_for():",
        "explanation": "Defines all-failed test."
      },
      {
        "code": "async def fail(job, attempt):",
        "explanation": "Defines failing fake provider."
      },
      {
        "code": "raise ClientError(\"client_http\", [])",
        "explanation": "Raises non-retryable client error."
      },
      {
        "code": "result = asyncio.run(run_parallel(seed(), FixtureModel(), fail, fixture_extractor(\"partial\")))",
        "explanation": "Invokes actual graph with failing lookup."
      },
      {
        "code": "assert result[\"verdict\"] == \"failed\" and result[\"findings\"] == []",
        "explanation": "Checks failed verdict and empty findings."
      },
      {
        "code": "assert len(result[\"branches\"]) == 3",
        "explanation": "Checks all three outcomes."
      },
      {
        "code": "assert all(b[\"attempts\"] == 1 and b[\"error\"] == \"client_http\" for b in result[\"branches\"])",
        "explanation": "Checks each has one attempt and client error."
      }
    ],
    "interview": {
      "question": "What is returned if every branch fails?",
      "answer": "A failed verdict, empty findings and three controlled error outcomes."
    }
  },
  "step:76": {
    "title": "Prove fabricated references never become findings",
    "overview": "Run the deliberately forged response scenario. Inspect the second branch to verify that actual cleaned evidence remains available for diagnosis while the invalid claim and invented URL are excluded.",
    "lines": [
      {
        "code": "def test_forged_reference_rejected_with_evidence_retained():",
        "explanation": "Defines forged-evidence test."
      },
      {
        "code": "result = execute(\"forged\")",
        "explanation": "Runs forged response fixture."
      },
      {
        "code": "branch = next(b for b in result[\"branches\"] if b[\"id\"] == \"r0-q2\")",
        "explanation": "Locates second branch."
      },
      {
        "code": "assert branch[\"error\"] == \"extraction_rejected\" and branch[\"claims\"] == []",
        "explanation": "Checks rejected extraction without claims."
      },
      {
        "code": "assert len(branch[\"evidence\"][\"evidence\"]) == 2",
        "explanation": "Checks cleaned evidence retained."
      },
      {
        "code": "assert not any(\"invented.example\" in url for url in result[\"sources\"])",
        "explanation": "Checks invented URL is absent."
      }
    ],
    "interview": {
      "question": "Can the merged source registry include an invented response URL?",
      "answer": "No. It is built from actual cleaned evidence snapshots, not hallucinated reply URLs."
    }
  },
  "step:77": {
    "title": "Verify duplicate and too-short evidence cleanup",
    "overview": "Inject actual fixture hits plus a repeated URL and too-short snippet, then run the graph. The previous evidence store must reject both extras while keeping all supported findings.",
    "lines": [
      {
        "code": "def test_cleanup_dedup_and_short_snippet_before_extraction():",
        "explanation": "Defines cleanup test."
      },
      {
        "code": "async def lookup(job, attempt):",
        "explanation": "Defines search wrapper."
      },
      {
        "code": "hits = await fixture_search(\"all-success\")(job, attempt)",
        "explanation": "Awaits original fixture lookup."
      },
      {
        "code": "return [*hits, hits[0], SearchHit(\"Too short\", \"https://short.example/a\", \"short\")]",
        "explanation": "Appends duplicate and short evidence."
      },
      {
        "code": "result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup, fixture_extractor(\"all-success\")))",
        "explanation": "Runs real graph."
      },
      {
        "code": "assert len(result[\"sources\"]) == 6 and len(result[\"findings\"]) == 6",
        "explanation": "Checks six valid sources and findings."
      },
      {
        "code": "assert all(len(b[\"evidence\"][\"evidence\"]) == 2 for b in result[\"branches\"])",
        "explanation": "Checks every branch has two cleaned evidence items."
      }
    ],
    "interview": {
      "question": "Which earlier component enforces evidence deduplication and minimum snippet size?",
      "answer": "The actual D01-M06 EvidenceStore."
    }
  },
  "step:78": {
    "title": "Reject invalid scheduling settings before I/O",
    "overview": "Parameterize invalid capacity, backoff and timeout settings. Use an injected operation that would fail the test if called and require validation to reject the input before scheduling searches.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"options\", [",
        "explanation": "Starts invalid-settings table."
      },
      {
        "code": "{\"limit\": 0}, {\"limit\": True}, {\"limit\": 6},",
        "explanation": "Lists invalid capacities."
      },
      {
        "code": "{\"backoff\": -1}, {\"timeout\": 0}, {\"timeout\": float(\"inf\")},",
        "explanation": "Lists invalid retry delay and deadlines."
      },
      {
        "code": "])",
        "explanation": "Closes parameterization."
      },
      {
        "code": "def test_invalid_bounds_never_search(options):",
        "explanation": "Defines bounds test."
      },
      {
        "code": "async def forbidden(job, attempt):",
        "explanation": "Defines forbidden operation."
      },
      {
        "code": "pytest.fail(\"invalid settings must not start search\")",
        "explanation": "Fails if I/O starts."
      }
    ],
    "interview": {
      "question": "How does this test detect premature I/O?",
      "answer": "The forbidden search callback calls pytest.fail if the runner invokes it."
    }
  },
  "step:79": {
    "title": "Prove invalid bounds and malformed plans never dispatch",
    "overview": "Require invalid settings to raise ValueError, then test a malformed earlier planner response using another forbidden callback. Neither invalid configuration nor an undersized plan can trigger any researcher.",
    "lines": [
      {
        "code": "with pytest.raises(ValueError):",
        "explanation": "Expects settings validation error."
      },
      {
        "code": "asyncio.run(run_parallel(seed(), FixtureModel(), forbidden, fixture_extractor(\"partial\"), **options))",
        "explanation": "Runs graph with invalid options."
      },
      {
        "code": "def test_invalid_plan_never_sends():",
        "explanation": "Defines invalid plan test."
      },
      {
        "code": "async def forbidden(job, attempt):",
        "explanation": "Defines forbidden search."
      },
      {
        "code": "pytest.fail(\"invalid plan must not start search\")",
        "explanation": "Fails if research starts."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"invalid_plan\"):",
        "explanation": "Expects actual invalid_plan error."
      },
      {
        "code": "asyncio.run(run_parallel(seed(), FixtureModel(\"too-few\"), forbidden, fixture_extractor(\"partial\")))",
        "explanation": "Runs graph with malformed planner response."
      }
    ],
    "interview": {
      "question": "Can a plan with two sub-questions produce Send packets here?",
      "answer": "No. The actual earlier planner rejects it before routing."
    }
  },
  "step:80": {
    "title": "Install the locked project and prior packages",
    "overview": "Install all genuine preceding project packages and the pinned LangGraph runtime under uv. Commands can now import actual state, model validation, search cleanup and extraction implementations.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the locked Python environment."
      }
    ],
    "interview": {
      "question": "Why use the locked install?",
      "answer": "It reproduces the tested versions and local dependency paths."
    }
  },
  "step:81": {
    "title": "Run three branches with one permanent failure",
    "overview": "Execute the default traffic plan with two slots. The second branch reports a permanent error while both remaining researchers return their grounded evidence and independent finding updates.",
    "lines": [
      {
        "code": "uv run --locked parallel-research --case partial --sample traffic --limit 2",
        "explanation": "Runs actual LangGraph with local fixture providers and displays JSON."
      }
    ],
    "interview": {
      "question": "How many findings survive the failed branch?",
      "answer": "Four."
    }
  },
  "step:82": {
    "title": "Recover from a scripted rate limit",
    "overview": "Run the recovery fixture that raises a temporary client error on the second researcher’s first attempt. The next attempt succeeds after a bounded asynchronous pause.",
    "lines": [
      {
        "code": "uv run --locked parallel-research --case retry --sample traffic --limit 2",
        "explanation": "Runs actual LangGraph with local fixture providers and displays JSON."
      }
    ],
    "interview": {
      "question": "How many attempts does the recovering branch report?",
      "answer": "Two."
    }
  },
  "step:83": {
    "title": "Fan out a five-question plan",
    "overview": "Select the five-question cloud backup sample from the actual planner package. The graph creates five Send invocations dynamically, retains ten findings and observes the two-worker concurrency limit.",
    "lines": [
      {
        "code": "uv run --locked parallel-research --case all-success --sample cloud-backups --limit 2",
        "explanation": "Runs actual LangGraph with local fixture providers and displays JSON."
      }
    ],
    "interview": {
      "question": "Does the graph need five distinct researcher node definitions?",
      "answer": "No. Five Send packets reuse one registered researcher node."
    }
  },
  "step:84": {
    "title": "Reject a forged extraction URL",
    "overview": "Run the forged fixture where one branch supplies an unfetched claim URL. The real grounded extraction check rejects that response, while cleaned evidence and sibling findings remain available.",
    "lines": [
      {
        "code": "uv run --locked parallel-research --case forged --sample traffic --limit 2",
        "explanation": "Runs actual LangGraph with local fixture providers and displays JSON."
      }
    ],
    "interview": {
      "question": "What error code identifies this rejected extraction?",
      "answer": "extraction_rejected."
    }
  },
  "step:85": {
    "title": "Isolate a slow researcher timeout",
    "overview": "Run the timeout scenario where the second researcher awaits beyond its admitted deadline. The other branches settle successfully and the graph keeps every branch outcome despite the delay.",
    "lines": [
      {
        "code": "uv run --locked parallel-research --case timeout --sample traffic --limit 2",
        "explanation": "Runs actual LangGraph with local fixture providers and displays JSON."
      }
    ],
    "interview": {
      "question": "What status identifies the slow branch?",
      "answer": "timeout."
    }
  },
  "step:86": {
    "title": "Run the actual graph integration suite",
    "overview": "Execute the real test suite for all seven scenarios, dynamic packet identity, independently measured capacity, bounded backoff, preserved findings, provenance and no-search validation failures.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Executes actual locked pytest suite."
      }
    ],
    "interview": {
      "question": "How many pytest cases passed?",
      "answer": "Twenty-four, with one upstream pending-deprecation warning."
    }
  },
  "step:87": {
    "title": "Inspect completed researcher source",
    "overview": "List the finished application package after verifying the real graph and fixture behavior. The scheduler, local providers, command adapter and initializer are four separate authored source files.",
    "lines": [
      {
        "code": "find src/parallel_research -maxdepth 1 -type f",
        "explanation": "Lists authored application source files."
      }
    ],
    "interview": {
      "question": "Which module compiles the real StateGraph?",
      "answer": "src/parallel_research/graph.py."
    }
  },
  "step:88": {
    "title": "Your finished parallel research graph",
    "overview": "Review actual executed graphs with three and five researchers, including permanent failure, recovered rate limit, forged extraction and timeout. Every branch result and verified sibling finding survives.",
    "lines": [],
    "interview": {
      "question": "What does the merged result prove?",
      "answer": "Actual local Send fan-out and reducer behavior, not the accuracy of live research or a finished report."
    }
  },
  "step:89": {
    "title": "Learning and confidence checklist",
    "overview": "Review dynamic Send routing, branch identity, list reducers, scoped evidence, capacity measurements and bounded retries. Revisit any implementation or verification step until you can reproduce it independently.",
    "lines": [],
    "interview": {
      "question": "Why are numerical evidence IDs scoped by branch?",
      "answer": "Each isolated EvidenceStore starts its own numbering; a global source registry uses URLs and later citation logic assigns global display numbers."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — parallel researchers",
    "intro": "Convert the previous validated 3–5 sub-question plan into real LangGraph Send packets, fan out the same async researcher node with stable round-scoped IDs, and join additive findings and branch results. Reuse the actual search cleaner, evidence store and grounded extractor. Measure the active-worker limit and handle transient errors with bounded backoff.",
    "sections": [
      {
        "title": "Dynamic fan-out",
        "text": "Send creates one actual invocation of the same node for every validated sub-question. Each receives its own stable identity and state; the reducer appends independently validated findings and branch records. The single merge node preserves previous sources."
      },
      {
        "title": "Before writing code",
        "text": "Complete D01-M06 Evidence Store, D01-M07 Grounded Claim Extraction, D01-M08 LangGraph State, D01-M09 Research Question Planner and D01-M24 Bounded Task Concurrency. Python 3.12 and uv install the genuine earlier packages. All model responses, search delays, evidence and 429 errors are local fixtures, while LangGraph Send and reducers execute for real in Python. Deadline is cooperative admitted work, not queue time or blocking I/O. Source IDs stay branch scoped; URL-title registry preserves earlier sources. The browser is a static replay, not an executed graph. One upstream pending-deprecation warning."
      },
      {
        "title": "Learning roadmap",
        "text": "Install actual previous research packages. → Define typed branch input, additive outcomes and dynamic Send routing. → Await branch search with bounded retries and actual evidence/extraction validation. → Join all branch results and preserve prior findings and URL registry. → Exercise failures and dynamic plans; independently measure concurrency and verify the reducer."
      }
    ],
    "interview": {
      "question": "Why use Send instead of fixed researcher nodes?",
      "answer": "A plan can have a variable number of sub-questions. Send dispatches one reusable researcher node per input without hard-coding a separate node for each."
    }
  }
};
