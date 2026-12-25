window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the repository",
    "overview": "Start in the cloned Mini Projects repository because the new loop installs the previously tested tool calling package and its search dependencies from neighboring source directories.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the working directory."
      }
    ],
    "interview": {
      "question": "What does pwd print?",
      "answer": "The current working directory."
    }
  },
  "step:2": {
    "title": "Create the separate agent project",
    "overview": "Create a dedicated directory for the framework free agent. The previous single call lesson remains unchanged so it can provide the reusable authorization and dispatch functions.",
    "lines": [
      {
        "code": "mkdir -p ai-d01-m05-framework-free-react-agent/project",
        "explanation": "Creates the new project directory and missing parents."
      }
    ],
    "interview": {
      "question": "Why keep the earlier single-call project separate?",
      "answer": "The new lesson adds iteration without changing the previous validated component."
    }
  },
  "step:3": {
    "title": "Enter the agent source directory",
    "overview": "Enter the new directory before building the package. Subsequent commands and relative dependency paths must resolve from the agent source root rather than the repository root.",
    "lines": [
      {
        "code": "cd ai-d01-m05-framework-free-react-agent/project",
        "explanation": "Changes to the project directory."
      }
    ],
    "interview": {
      "question": "What does cd change?",
      "answer": "The current working directory for subsequent commands."
    }
  },
  "step:4": {
    "title": "Check the interpreter",
    "overview": "Check the Python interpreter matches the 3.12 series used by the earlier tool calling project. The new package will import that code in the same environment.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Prints the interpreter version."
      }
    ],
    "interview": {
      "question": "Which Python series is required?",
      "answer": "Python 3.12."
    }
  },
  "step:5": {
    "title": "Check package tooling",
    "overview": "Verify uv is available to install the actual prerequisite source packages and their pinned dependencies. The agent will not add a separate orchestration framework for this lesson.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Prints the installed uv version."
      }
    ],
    "interview": {
      "question": "What does uv provide?",
      "answer": "Dependency resolution, isolated installation, locking and command execution."
    }
  },
  "step:6": {
    "title": "Prepare the application package",
    "overview": "Create the source folder for the agent. Following the earlier Python layout, the new loop, local model fixture and command interface will be independently importable modules.",
    "lines": [
      {
        "code": "mkdir -p src/react_agent",
        "explanation": "Creates the nested application source directory."
      }
    ],
    "interview": {
      "question": "What belongs in the application package?",
      "answer": "Importable agent implementation modules."
    }
  },
  "step:7": {
    "title": "Prepare the test directory",
    "overview": "Create an independent test directory to verify actual search calls, model requests and message history. This makes the new loop behavior testable without altering earlier lessons.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the test folder."
      }
    ],
    "interview": {
      "question": "Why separate tests from application code?",
      "answer": "It keeps verification distinct from the executable agent implementation."
    }
  },
  "step:8": {
    "title": "Inspect the initial workspace",
    "overview": "List the new directories before authoring package configuration so learners can confirm they are in the correct source root and see the separated code and tests.",
    "lines": [
      {
        "code": "ls",
        "explanation": "Lists workspace entries."
      }
    ],
    "interview": {
      "question": "What does ls display?",
      "answer": "Entries in the current working directory."
    }
  },
  "file:pyproject.toml": {
    "title": "Create pyproject.toml",
    "overview": "Create the package metadata file after preparing the source folders. We will register the agent command and connect the actual earlier tool call and search packages.",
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
    "title": "Pin the existing build backend",
    "overview": "Use the same pinned setuptools backend as the prior Python lessons. This keeps the new package installation consistent while introducing no additional orchestration or agent framework.",
    "lines": [
      {
        "code": "[build-system]",
        "explanation": "Begins the build configuration."
      },
      {
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins setuptools for reproducible source builds."
      },
      {
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects the setuptools backend."
      }
    ],
    "interview": {
      "question": "What does a build backend produce?",
      "answer": "An installable Python package from its source files and metadata."
    }
  },
  "step:11": {
    "title": "Declare the prior tool packages",
    "overview": "Name the installable agent package and restrict its interpreter series. Depend on the previous tool-calling application and web search tool instead of duplicating their security or transport behavior.",
    "lines": [
      {
        "code": "[project]",
        "explanation": "Starts package metadata."
      },
      {
        "code": "name = \"framework-free-react-agent\"",
        "explanation": "Names the new agent package."
      },
      {
        "code": "version = \"0.1.0\"",
        "explanation": "Sets its release version."
      },
      {
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Restricts Python to version series 3.12."
      },
      {
        "code": "dependencies = [\"tool-calling-llm==0.1.0\", \"web-search-tool==0.1.0\"]",
        "explanation": "Pins the actual previous packages."
      }
    ],
    "interview": {
      "question": "Why depend on tool-calling-llm?",
      "answer": "It already supplies the request builder, reply classifier, call validation and approved dispatch."
    }
  },
  "step:12": {
    "title": "Register the agent command",
    "overview": "Expose the new agent as an installed console command so learners can run the loop from a shell. Configure source discovery to use the prepared package folder.",
    "lines": [
      {
        "code": "[project.scripts]",
        "explanation": "Starts console script metadata."
      },
      {
        "code": "react-agent = \"react_agent.cli:main\"",
        "explanation": "Registers the installed command."
      },
      {
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Starts the package discovery configuration."
      },
      {
        "code": "where = [\"src\"]",
        "explanation": "Searches the src directory."
      }
    ],
    "interview": {
      "question": "What is the react-agent console command linked to?",
      "answer": "The main function in react_agent.cli."
    }
  },
  "step:13": {
    "title": "Resolve the actual local dependencies",
    "overview": "Point uv to the installed package sources from earlier lessons, including their transitive prompt, HTTP and typed record dependencies. Pin pytest for reproducible runtime verification.",
    "lines": [
      {
        "code": "[tool.uv.sources]",
        "explanation": "Starts uv local source mappings."
      },
      {
        "code": "tool-calling-llm = { path = \"../../ai-d01-m04-tool-calling-llm/project\" }",
        "explanation": "Locates the earlier tool-calling package."
      },
      {
        "code": "web-search-tool = { path = \"../../ai-d01-m03-web-search-tool/project\" }",
        "explanation": "Locates the earlier search package."
      },
      {
        "code": "prompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }",
        "explanation": "Locates earlier model request controls."
      },
      {
        "code": "http-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }",
        "explanation": "Locates the HTTP request implementation."
      },
      {
        "code": "source-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }",
        "explanation": "Locates the typed catalog dependency."
      },
      {
        "code": "[dependency-groups]",
        "explanation": "Starts the development dependency group."
      },
      {
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins the test framework."
      }
    ],
    "interview": {
      "question": "Why include both direct and transitive sources?",
      "answer": "The tool-calling package and search tool depend on earlier local packages that must resolve from the checkout."
    }
  },
  "step:14": {
    "title": "Inspect the dependency settings",
    "overview": "Read the saved metadata before importing the prerequisites. Confirm the console command, interpreter constraint and five source paths link to the actual previously implemented package directories.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Prints the saved package metadata."
      }
    ],
    "interview": {
      "question": "What does cat print?",
      "answer": "The contents of the named text file."
    }
  },
  "file:src/react_agent/__init__.py": {
    "title": "Create src/react_agent/__init__.py",
    "overview": "Create a package initializer after declaring metadata. It will expose the package release version without sending a model request or invoking the read-only search function.",
    "lines": [
      {
        "code": "touch src/react_agent/__init__.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create __init__.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:16": {
    "title": "Set the agent package version",
    "overview": "Write the package version matching the metadata. An import should identify the release without performing an action, which keeps the application safe to import into tests.",
    "lines": [
      {
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Sets the public version."
      }
    ],
    "interview": {
      "question": "Does importing this initializer run the agent?",
      "answer": "No. It declares the package version."
    }
  },
  "file:src/react_agent/agent.py": {
    "title": "Create src/react_agent/agent.py",
    "overview": "The package metadata is defined. Create the central agent module that extends the prior single function exchange into a bounded sequence of observations, actions and final answers.",
    "lines": [
      {
        "code": "touch src/react_agent/agent.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create agent.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:18": {
    "title": "Import the proven tool calling functions",
    "overview": "Rather than recreate message schemas or dispatch rules, import the earlier request builder, response classifier, call validator and approved function dispatcher. Copying allows model requests to receive snapshots.",
    "lines": [
      {
        "code": "from copy import deepcopy",
        "explanation": "Imports deep copying of message snapshots."
      },
      {
        "code": "from typing import Callable",
        "explanation": "Imports callable callback typing."
      },
      {
        "code": "from tool_calling.app import build_request, classify, dispatch",
        "explanation": "Imports the previous request, classifier and dispatcher."
      },
      {
        "code": "from tool_calling.contracts import Rejected, validate_call",
        "explanation": "Imports previous rejection and call validator."
      },
      {
        "code": "from web_search_tool.search import SearchProvider",
        "explanation": "Imports the prior search provider interface."
      }
    ],
    "interview": {
      "question": "Which D01-M04 interfaces are reused?",
      "answer": "build_request, classify, validate_call, Rejected and dispatch."
    }
  },
  "step:19": {
    "title": "Define the hard step limit",
    "overview": "Set the maximum number of model turns to six. Every turn can yield an answer or at most one authorized tool action, preventing endless execution.",
    "lines": [
      {
        "code": "MAX_STEPS = 6",
        "explanation": "Defines the hard maximum of six turns."
      }
    ],
    "interview": {
      "question": "What counts as one step?",
      "answer": "One attempted model request and, when approved, at most one tool call."
    }
  },
  "step:20": {
    "title": "Record and publish each observable step",
    "overview": "Before writing the loop, define how it records each observable event. An optional callback receives a copy so it can print each action without mutating retained trace data.",
    "lines": [
      {
        "code": "def record(report: dict, event: dict, on_step: Callable[[dict], None] | None) -> None:",
        "explanation": "Declares the trace record and optional callback helper."
      },
      {
        "code": "report[\"trace\"].append(event)",
        "explanation": "Appends the event to the ordered trace."
      },
      {
        "code": "if on_step is not None:",
        "explanation": "Checks whether a callback was supplied."
      },
      {
        "code": "on_step(deepcopy(event))",
        "explanation": "Sends a copied event to the callback."
      }
    ],
    "interview": {
      "question": "Why pass a copied event to the callback?",
      "answer": "The caller can inspect or print it without modifying the stored trace."
    }
  },
  "step:21": {
    "title": "Initialize the report and validate the budget",
    "overview": "Create the public runner with a default maximum of six. Initialize counters and history, and reject out of range or noninteger limits before issuing any model request.",
    "lines": [
      {
        "code": "def run_agent(client, provider: SearchProvider, prompt: str, max_steps: int = MAX_STEPS,",
        "explanation": "Defines the agent runner and budget."
      },
      {
        "code": "on_step: Callable[[dict], None] | None = None) -> dict:",
        "explanation": "Accepts an optional step event callback."
      },
      {
        "code": "report = {\"mode\": \"FIXTURE (not an LLM)\", \"max_steps\": max_steps,",
        "explanation": "Starts the labeled report with the configured cap."
      },
      {
        "code": "\"steps\": 0, \"tool_calls\": 0, \"trace\": [], \"messages\": []}",
        "explanation": "Initializes step count, tool count, trace and message history."
      },
      {
        "code": "if type(max_steps) is not int or not 1 <= max_steps <= MAX_STEPS:",
        "explanation": "Checks the exact integer type and permitted range."
      },
      {
        "code": "return {**report, \"status\": \"rejected\", \"error\": \"invalid_step_budget\"}",
        "explanation": "Returns a controlled budget rejection."
      }
    ],
    "interview": {
      "question": "Can a caller request seven model steps?",
      "answer": "No. Valid limits are integers from one through six, inclusive."
    }
  },
  "step:22": {
    "title": "Reuse the request and initialize message history",
    "overview": "Build the initial request with the earlier validated prompt control function. If the prompt is rejected, terminate before a model turn; otherwise retain history and track consumed identifiers.",
    "lines": [
      {
        "code": "try:",
        "explanation": "Begins controlled request building."
      },
      {
        "code": "payload = build_request(prompt)",
        "explanation": "Calls the actual earlier request builder."
      },
      {
        "code": "except Rejected as error:",
        "explanation": "Catches the prior rejection type."
      },
      {
        "code": "return {**report, \"status\": \"rejected\", \"error\": str(error)}",
        "explanation": "Returns the classified pre-request error."
      },
      {
        "code": "history = list(payload[\"input\"])",
        "explanation": "Copies the initial developer and user message list."
      },
      {
        "code": "report[\"messages\"] = history",
        "explanation": "Stores the history in the report."
      },
      {
        "code": "seen_ids: set[str] = set()",
        "explanation": "Creates an empty set of seen call identifiers."
      }
    ],
    "interview": {
      "question": "What does seen_ids track?",
      "answer": "Identifiers of function calls already authorized and executed during the run."
    }
  },
  "step:23": {
    "title": "Request a single bounded model turn",
    "overview": "Iterate only within the configured step limit. Give the injected model a snapshot of accumulated history and classify its reply using the actual prior tool-calling implementation.",
    "lines": [
      {
        "code": "for step in range(1, max_steps + 1):",
        "explanation": "Starts the bounded loop with one-based turns."
      },
      {
        "code": "report[\"steps\"] = step",
        "explanation": "Records the attempted turn number."
      },
      {
        "code": "try:",
        "explanation": "Begins controlled model execution."
      },
      {
        "code": "reply = client.responses.create(**{**payload, \"input\": deepcopy(history)})",
        "explanation": "Sends the current copied history with earlier request settings."
      },
      {
        "code": "kind, value = classify(reply)",
        "explanation": "Classifies the returned model reply."
      }
    ],
    "interview": {
      "question": "Why copy the history on every request?",
      "answer": "A provider receives the current snapshot without changing earlier turns or the application’s retained history."
    }
  },
  "step:24": {
    "title": "Stop immediately on final text",
    "overview": "When the classifier identifies a plain answer rather than a tool proposal, preserve it as the final assistant message, emit the last event and terminate the loop.",
    "lines": [
      {
        "code": "if kind == \"text\":",
        "explanation": "Checks for a final text answer."
      },
      {
        "code": "history.append({\"role\": \"assistant\", \"content\": value})",
        "explanation": "Appends the final assistant message."
      },
      {
        "code": "record(report, {\"step\": step, \"event\": \"answer\", \"answer\": value}, on_step)",
        "explanation": "Records the answer event."
      },
      {
        "code": "return {**report, \"status\": \"answered\", \"answer\": value}",
        "explanation": "Returns the completed report."
      }
    ],
    "interview": {
      "question": "What happens after receiving final text?",
      "answer": "The run returns immediately without dispatching another tool or sending another model request."
    }
  },
  "step:25": {
    "title": "Authorize a proposal and prevent duplicate IDs",
    "overview": "Only a function proposal reaches the authorization path. Reuse the previous argument and name validator, then reject identifiers that have already been consumed in this run.",
    "lines": [
      {
        "code": "call, args = validate_call(value)",
        "explanation": "Validates the proposed name, ID and arguments."
      },
      {
        "code": "call_id = call[\"call_id\"]",
        "explanation": "Reads the approved function identifier."
      },
      {
        "code": "if call_id in seen_ids:",
        "explanation": "Checks whether that identifier was already used."
      },
      {
        "code": "raise Rejected(\"duplicate_call_id\")",
        "explanation": "Rejects reuse before another tool call."
      }
    ],
    "interview": {
      "question": "Why reject a duplicate call ID?",
      "answer": "The same identifier must not trigger another execution or make tool correlation ambiguous."
    }
  },
  "step:26": {
    "title": "Return explicit rejected model steps",
    "overview": "Report invalid proposals or model fixture errors as observable rejected events with their attempted step number. Stop immediately instead of permitting unsafe calls or implicitly retrying the model.",
    "lines": [
      {
        "code": "except Rejected as error:",
        "explanation": "Catches the previous classified rejection."
      },
      {
        "code": "record(report, {\"step\": step, \"event\": \"rejected\", \"error\": str(error)}, on_step)",
        "explanation": "Records the failed model turn."
      },
      {
        "code": "return {**report, \"status\": \"rejected\", \"error\": str(error)}",
        "explanation": "Returns the controlled rejection."
      },
      {
        "code": "except ValueError:",
        "explanation": "Catches unsupported fixture request or parsing errors."
      },
      {
        "code": "record(report, {\"step\": step, \"event\": \"rejected\", \"error\": \"model_error\"}, on_step)",
        "explanation": "Records a sanitized model error event."
      },
      {
        "code": "return {**report, \"status\": \"rejected\", \"error\": \"model_error\"}",
        "explanation": "Returns a generic model error report."
      }
    ],
    "interview": {
      "question": "Why record a rejected step?",
      "answer": "It shows which model turn failed without hiding the error or claiming a tool executed."
    }
  },
  "step:27": {
    "title": "Execute and append a correlated observation",
    "overview": "After authorization, reserve the identifier, count and invoke the previous dispatcher. Append both the approved call and its actual matching result before the next model request.",
    "lines": [
      {
        "code": "seen_ids.add(call_id)",
        "explanation": "Marks the approved identifier as consumed."
      },
      {
        "code": "report[\"tool_calls\"] += 1",
        "explanation": "Counts the authorized dispatch."
      },
      {
        "code": "result = dispatch(call_id, args, provider)",
        "explanation": "Invokes the earlier search dispatcher."
      },
      {
        "code": "history.extend([call, result])",
        "explanation": "Appends the matched call and result to history."
      },
      {
        "code": "record(report, {\"step\": step, \"event\": \"tool\", \"tool_request\": call,",
        "explanation": "Begins recording the observable tool event."
      },
      {
        "code": "\"tool_result\": result}, on_step)",
        "explanation": "Includes the actual result and sends the callback."
      }
    ],
    "interview": {
      "question": "What should the next model request include?",
      "answer": "All earlier messages, including the approved function call followed by its correlated output."
    }
  },
  "step:28": {
    "title": "Report the hard budget stop",
    "overview": "If the loop finishes without a final response or earlier rejection, return an explicit exhausted status. The last approved observation stays in history and no extra request occurs.",
    "lines": [
      {
        "code": "return {**report, \"status\": \"budget_exhausted\", \"error\": \"step_budget\"}",
        "explanation": "Returns the explicit step budget exhaustion report."
      }
    ],
    "interview": {
      "question": "What happens if the sixth reply requests a valid tool?",
      "answer": "The sixth call may execute and its result is recorded; the loop then stops without a seventh request or invented answer."
    }
  },
  "file:src/react_agent/fixture.py": {
    "title": "Create src/react_agent/fixture.py",
    "overview": "The bounded loop can now run an injected model interface. Create a deterministic model fixture that inspects successive observations and supplies structured actions or a final answer.",
    "lines": [
      {
        "code": "touch src/react_agent/fixture.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create fixture.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:30": {
    "title": "Import the previous model response contract",
    "overview": "Use the prior ModelReply and tool schema so the new fixture speaks the same model shaped interface as the single call project. Decode returned tool result JSON locally.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports JSON parsing and serialization."
      },
      {
        "code": "from tool_calling.app import ModelReply",
        "explanation": "Imports the prior model reply record."
      },
      {
        "code": "from tool_calling.contracts import tool_schema",
        "explanation": "Imports the actual function schema builder."
      },
      {
        "code": "from tool_calling.fixture import text_reply",
        "explanation": "Imports the existing plain reply helper."
      }
    ],
    "interview": {
      "question": "Why import the earlier text_reply helper?",
      "answer": "It constructs a compatible plain message response rather than creating a new response contract."
    }
  },
  "step:31": {
    "title": "Define documented fixture cases",
    "overview": "Declare the single supported prompt and named scenarios for two searches, continuous calls, direct answers and several errors. These controlled cases do not represent real model reasoning.",
    "lines": [
      {
        "code": "SAMPLE = \"Find information about vector indexes.\"",
        "explanation": "Sets the documented prompt."
      },
      {
        "code": "CASES = (\"two-searches\", \"never\", \"plain\", \"duplicate-id\", \"unknown\", \"invalid\",",
        "explanation": "Names successful and repeated call scenarios."
      },
      {
        "code": "\"multiple\", \"service-error\", \"model-error\", \"malformed\")",
        "explanation": "Includes rejected calls and service/model error scenarios."
      }
    ],
    "interview": {
      "question": "Does this fixture answer arbitrary current-events questions?",
      "answer": "No. It is an explicitly scripted local model for the documented sample only."
    }
  },
  "step:32": {
    "title": "Create distinct tool proposals",
    "overview": "Build a function call item from a turn number and query. Each permitted turn can use a distinct identifier while the prior validator still controls its arguments.",
    "lines": [
      {
        "code": "def proposal(number: int, query: str) -> dict:",
        "explanation": "Defines a proposal builder accepting number and query."
      },
      {
        "code": "return {\"type\": \"function_call\", \"name\": \"web_search\", \"call_id\": f\"call-{number}\",",
        "explanation": "Creates the typed authorized function proposal and unique identifier."
      },
      {
        "code": "\"arguments\": json.dumps({\"query\": query}, separators=(\",\", \":\"))}",
        "explanation": "Encodes the requested query as JSON text."
      }
    ],
    "interview": {
      "question": "How are successive tool call IDs distinguished?",
      "answer": "Each scripted proposal uses call followed by the supplied number."
    }
  },
  "step:33": {
    "title": "Check the expected accumulated history",
    "overview": "Before deciding the next scripted response, check that the history contains two original messages plus one call and result pair per completed action. Prepare to inspect those pairs.",
    "lines": [
      {
        "code": "def observe(messages: list, turn: int) -> dict | None:",
        "explanation": "Defines the observation helper."
      },
      {
        "code": "if len(messages) != 2 + 2 * (turn - 1):",
        "explanation": "Requires the expected number of messages."
      },
      {
        "code": "raise ValueError(\"Incomplete message history\")",
        "explanation": "Rejects an incomplete history."
      },
      {
        "code": "last = None",
        "explanation": "Initializes the latest decoded result."
      },
      {
        "code": "used = set()",
        "explanation": "Creates a set of used identifiers."
      }
    ],
    "interview": {
      "question": "Why does the expected length increase by two?",
      "answer": "Each tool action adds both the approved call and its correlated result."
    }
  },
  "step:34": {
    "title": "Read the matched earlier observations",
    "overview": "Walk through the prior pairs and verify their item types, equal identifiers and absence of repeated IDs. Decode the result of each pair and retain the latest observation.",
    "lines": [
      {
        "code": "for call, result in zip(messages[2::2], messages[3::2]):",
        "explanation": "Iterates prior call and result pairs."
      },
      {
        "code": "if (call[\"type\"] != \"function_call\" or result[\"type\"] != \"function_call_output\"",
        "explanation": "Checks the call and output item types."
      },
      {
        "code": "or call[\"call_id\"] != result[\"call_id\"] or call[\"call_id\"] in used):",
        "explanation": "Checks matching and previously unused IDs."
      },
      {
        "code": "raise ValueError(\"Unmatched or repeated tool identifier\")",
        "explanation": "Rejects invalid or repeated correlation."
      },
      {
        "code": "used.add(call[\"call_id\"])",
        "explanation": "Records the identifier."
      },
      {
        "code": "last = json.loads(result[\"output\"])",
        "explanation": "Decodes the actual tool output JSON."
      },
      {
        "code": "return last",
        "explanation": "Returns the last observation."
      }
    ],
    "interview": {
      "question": "What does the observation helper return?",
      "answer": "The last decoded tool output, or None on the initial model turn."
    }
  },
  "step:35": {
    "title": "Initialize the scripted model adapter",
    "overview": "Set up one model fixture for each run with an explicit case and empty request history. Expose the compatible Responses-style create interface used by the previous project.",
    "lines": [
      {
        "code": "class ReActFixture:",
        "explanation": "Defines the local model fixture class."
      },
      {
        "code": "def __init__(self, case: str):",
        "explanation": "Accepts a named case."
      },
      {
        "code": "if case not in CASES:",
        "explanation": "Checks that the case is supported."
      },
      {
        "code": "raise ValueError(\"Unknown fixture case\")",
        "explanation": "Rejects unknown cases."
      },
      {
        "code": "self.case = case",
        "explanation": "Stores the selected case."
      },
      {
        "code": "self.responses = self",
        "explanation": "Exposes the Responses-style interface."
      },
      {
        "code": "self.requests = []",
        "explanation": "Creates independent request history."
      }
    ],
    "interview": {
      "question": "Why record every received request?",
      "answer": "It enables independent verification that each model turn received the correct accumulated history."
    }
  },
  "step:36": {
    "title": "Validate each incoming model request",
    "overview": "Capture the actual request and derive the turn number from observed requests. Require the known prompt, exact previous schema, automatic choice and disabled parallel tool calls.",
    "lines": [
      {
        "code": "def create(self, **payload) -> ModelReply:",
        "explanation": "Defines the compatible request method."
      },
      {
        "code": "self.requests.append(payload)",
        "explanation": "Records the real received payload."
      },
      {
        "code": "turn = len(self.requests)",
        "explanation": "Calculates the model request count."
      },
      {
        "code": "messages = payload[\"input\"]",
        "explanation": "Reads current history."
      },
      {
        "code": "if (messages[1][\"content\"] != SAMPLE or payload[\"tools\"] != [tool_schema()]",
        "explanation": "Checks the documented prompt and tool schema."
      },
      {
        "code": "or payload[\"tool_choice\"] != \"auto\" or payload[\"parallel_tool_calls\"]):",
        "explanation": "Checks automatic choice and disabled parallel calls."
      },
      {
        "code": "raise ValueError(\"Unsupported fixture request\")",
        "explanation": "Rejects unsupported fixture requests."
      }
    ],
    "interview": {
      "question": "Why keep tool choice automatic on later turns?",
      "answer": "Unlike the single-call application, the bounded agent can choose another approved action after observing a result."
    }
  },
  "step:37": {
    "title": "Read observations without rewriting history",
    "overview": "Inspect the complete history for matching call and result records. Compare older messages to the previous request, then optionally simulate a model error after the first action.",
    "lines": [
      {
        "code": "last = observe(messages, turn)",
        "explanation": "Validates and reads actual previous observations."
      },
      {
        "code": "if turn > 1 and messages[:-2] != self.requests[-2][\"input\"]:",
        "explanation": "Checks that the earlier history prefix is unchanged."
      },
      {
        "code": "raise ValueError(\"Changed prior message history\")",
        "explanation": "Rejects an altered previous history."
      },
      {
        "code": "if self.case == \"model-error\" and turn > 1:",
        "explanation": "Selects a scripted later model failure."
      },
      {
        "code": "raise ValueError(\"Scripted model failure\")",
        "explanation": "Raises a controlled synthetic model error."
      }
    ],
    "interview": {
      "question": "What proves previous messages are preserved?",
      "answer": "The fixture checks the current prefix against the exact input captured on the preceding model turn."
    }
  },
  "step:38": {
    "title": "Script direct, malformed and repeated replies",
    "overview": "Return ordinary text for the direct scenario or malformed data for a rejected response. The never case proposes a fresh identifier every turn; the duplicate case deliberately reuses one.",
    "lines": [
      {
        "code": "if self.case == \"plain\":",
        "explanation": "Selects the plain text case."
      },
      {
        "code": "return text_reply(\"Fixture: vector indexes organize vectors for similarity search.\")",
        "explanation": "Returns a labeled direct answer."
      },
      {
        "code": "if self.case == \"malformed\":",
        "explanation": "Selects malformed response behavior."
      },
      {
        "code": "return ModelReply([])",
        "explanation": "Returns an invalid empty response."
      },
      {
        "code": "if self.case == \"never\":",
        "explanation": "Selects the continuous search case."
      },
      {
        "code": "return ModelReply([proposal(turn, \"vector index\")])",
        "explanation": "Returns a fresh call on each turn."
      },
      {
        "code": "if self.case == \"duplicate-id\" and turn > 1:",
        "explanation": "Selects reuse of a previous identifier."
      },
      {
        "code": "return ModelReply([proposal(1, \"vector index\")])",
        "explanation": "Returns a duplicated call ID."
      }
    ],
    "interview": {
      "question": "Are repeated queries and repeated identifiers equivalent?",
      "answer": "No. New IDs may repeat a query within the cap, but a reused call ID is rejected."
    }
  },
  "step:39": {
    "title": "Choose the first search query",
    "overview": "Begin the first model turn with a query selected for the scenario. The two-search demonstration starts with a query that the earlier deterministic retrieval fixture cannot match.",
    "lines": [
      {
        "code": "if turn == 1:",
        "explanation": "Checks for the first model turn."
      },
      {
        "code": "query = \"nearest neighbors\" if self.case == \"two-searches\" else \"vector index\"",
        "explanation": "Selects the initial scenario-specific query."
      },
      {
        "code": "call = proposal(turn, query)",
        "explanation": "Constructs the function proposal."
      }
    ],
    "interview": {
      "question": "Why begin two-searches with nearest neighbors?",
      "answer": "It returns no fixture hits, so the next scripted turn observes that result and requests a different query."
    }
  },
  "step:40": {
    "title": "Script invalid initial proposals",
    "overview": "Modify the first request only for deliberate error scenarios. The model fixture can propose unknown names, incorrect arguments or multiple actions, but the real application must authorize execution.",
    "lines": [
      {
        "code": "if self.case == \"unknown\":",
        "explanation": "Selects the unknown tool scenario."
      },
      {
        "code": "call[\"name\"] = \"delete_file\"",
        "explanation": "Substitutes an unauthorized function name."
      },
      {
        "code": "if self.case == \"invalid\":",
        "explanation": "Selects the argument error scenario."
      },
      {
        "code": "call[\"arguments\"] = '{\"query\":42}'",
        "explanation": "Provides an invalid numeric query."
      },
      {
        "code": "if self.case == \"multiple\":",
        "explanation": "Selects the simultaneous call scenario."
      },
      {
        "code": "return ModelReply([call, proposal(2, \"vector index\")])",
        "explanation": "Returns two proposals to test rejection."
      },
      {
        "code": "return ModelReply([call])",
        "explanation": "Otherwise returns one proposal."
      }
    ],
    "interview": {
      "question": "Can the model choose an arbitrary function by name?",
      "answer": "No. The earlier tool validator permits only web_search."
    }
  },
  "step:41": {
    "title": "Choose another action after an empty observation",
    "overview": "When the prior search reports failure, the fixture returns an honest failure answer. Otherwise inspect actual hits and request a second search only for the first empty observation.",
    "lines": [
      {
        "code": "if not last[\"ok\"]:",
        "explanation": "Checks whether search failed."
      },
      {
        "code": "return text_reply(\"Fixture: search failed; no evidence was retrieved.\")",
        "explanation": "Returns a labeled message that evidence was not retrieved."
      },
      {
        "code": "hits = last[\"results\"]",
        "explanation": "Reads the actual search results."
      },
      {
        "code": "if self.case == \"two-searches\" and turn == 2 and not hits:",
        "explanation": "Checks the empty first observation of the two-search scenario."
      },
      {
        "code": "return ModelReply([proposal(turn, \"vector index\")])",
        "explanation": "Proposes another query for the next action."
      }
    ],
    "interview": {
      "question": "What determines the next search in two-searches?",
      "answer": "The last successful tool output contains an empty result list on turn two."
    }
  },
  "step:42": {
    "title": "Produce a final answer from actual results",
    "overview": "If a successful observation contains no hits, explicitly say so. Otherwise derive a labeled answer from the actual returned count and title, rather than assuming search succeeded.",
    "lines": [
      {
        "code": "if not hits:",
        "explanation": "Checks whether the returned list is empty."
      },
      {
        "code": "return text_reply(\"Fixture: search returned no results.\")",
        "explanation": "Returns an honest no-results answer."
      },
      {
        "code": "return text_reply(f\"Fixture: found {len(hits)} hits; first title: {hits[0]['title']}.\")",
        "explanation": "Builds a labeled final text from the returned hits."
      }
    ],
    "interview": {
      "question": "What is the final fixture answer based on?",
      "answer": "The actual last tool result, including count and first title if any hits exist."
    }
  },
  "file:src/react_agent/cli.py": {
    "title": "Create src/react_agent/cli.py",
    "overview": "The loop and fixture now work together. Create the command interface for selected local scenarios, streaming observable events as lines followed by a concise final summary.",
    "lines": [
      {
        "code": "touch src/react_agent/cli.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create cli.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:44": {
    "title": "Import the command and agent interfaces",
    "overview": "Use standard argument parsing and JSON serialization to expose the new loop. Import the earlier real search provider and fixture client plus the new local model and runner.",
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
        "code": "from web_search_tool.providers import HttpSearchProvider, fake_client",
        "explanation": "Imports the previous search adapter and local client."
      },
      {
        "code": "from .agent import MAX_STEPS, run_agent",
        "explanation": "Imports the hard cap and loop runner."
      },
      {
        "code": "from .fixture import CASES, SAMPLE, ReActFixture",
        "explanation": "Imports the fixture cases, sample and adapter."
      }
    ],
    "interview": {
      "question": "Why reuse fake_client rather than build another HTTP fixture?",
      "answer": "The earlier search package already supplies the deterministic transport and verified search behavior."
    }
  },
  "step:45": {
    "title": "Print each event immediately",
    "overview": "Implement the callback that receives an observable event from the loop. Output a separate JSON line and flush the stream so each completed step is printed immediately.",
    "lines": [
      {
        "code": "def print_step(event: dict) -> None:",
        "explanation": "Declares a step callback receiving an event dictionary."
      },
      {
        "code": "print(json.dumps(event, ensure_ascii=False), flush=True)",
        "explanation": "Serializes and flushes the event as one JSON line."
      }
    ],
    "interview": {
      "question": "What does flush=True do?",
      "answer": "It forces the printed event to be sent to the output stream immediately."
    }
  },
  "step:46": {
    "title": "Expose scenario, prompt and step limit choices",
    "overview": "Declare the shell interface with the two-search scenario and documented prompt as defaults. Restrict the user-selected turn limit within the hard maximum before calling the runner.",
    "lines": [
      {
        "code": "def main(argv: list[str] | None = None) -> int:",
        "explanation": "Defines the installed entry function."
      },
      {
        "code": "parser = argparse.ArgumentParser(description=\"Bounded offline ReAct loop\")",
        "explanation": "Creates the command parser."
      },
      {
        "code": "parser.add_argument(\"--case\", choices=CASES, default=\"two-searches\")",
        "explanation": "Adds supported model fixture cases."
      },
      {
        "code": "parser.add_argument(\"--prompt\", default=SAMPLE)",
        "explanation": "Adds the documented default prompt."
      },
      {
        "code": "parser.add_argument(\"--max-steps\", type=int, choices=range(1, MAX_STEPS + 1), default=MAX_STEPS)",
        "explanation": "Adds the bounded integer budget selector."
      },
      {
        "code": "args = parser.parse_args(argv)",
        "explanation": "Parses supplied arguments."
      }
    ],
    "interview": {
      "question": "What is the maximum allowed command-line step budget?",
      "answer": "Six turns, with smaller positive integer choices allowed."
    }
  },
  "step:47": {
    "title": "Execute the loop and print its final summary",
    "overview": "Select the prior local search fixture, inject the scripted model and print each recorded event via the callback. After execution, publish its terminal status and meaningful exit code.",
    "lines": [
      {
        "code": "search_case = \"failure\" if args.case == \"service-error\" else \"ok\"",
        "explanation": "Chooses the unavailable or normal search fixture."
      },
      {
        "code": "with fake_client(search_case) as client:",
        "explanation": "Creates the prior HTTP fixture client in a cleanup scope."
      },
      {
        "code": "report = run_agent(ReActFixture(args.case), HttpSearchProvider(client), args.prompt,",
        "explanation": "Runs the actual bounded agent and search provider."
      },
      {
        "code": "args.max_steps, on_step=print_step)",
        "explanation": "Supplies the configured limit and event callback."
      },
      {
        "code": "summary = {key: value for key, value in report.items() if key not in (\"trace\", \"messages\")}",
        "explanation": "Omits duplicate trace and message data from the summary."
      },
      {
        "code": "print(json.dumps({\"summary\": summary}, ensure_ascii=False), flush=True)",
        "explanation": "Prints and flushes the final summary."
      },
      {
        "code": "return 0 if report[\"status\"] == \"answered\" else 1",
        "explanation": "Returns zero for answered or one for a stopped run."
      }
    ],
    "interview": {
      "question": "Why return a nonzero exit for budget exhaustion?",
      "answer": "The agent stopped without a final answer; callers must distinguish that from success."
    }
  },
  "file:tests/test_agent.py": {
    "title": "Create tests/test_agent.py",
    "overview": "The command is ready for testing. Create independent behavior checks that count actual provider invocations, verify message order and prove the enforced model request budget.",
    "lines": [
      {
        "code": "touch tests/test_agent.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create test_agent.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:49": {
    "title": "Import production interfaces for verification",
    "overview": "Use pytest and JSON decoding to verify behavior at the real boundaries. Import the actual earlier search adapter, new agent runner, command and fixture observation helper.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports JSON parsing."
      },
      {
        "code": "import pytest",
        "explanation": "Imports the test framework."
      },
      {
        "code": "from web_search_tool.providers import HttpSearchProvider, fake_client",
        "explanation": "Imports the prior provider and fake client."
      },
      {
        "code": "from react_agent.agent import MAX_STEPS, run_agent",
        "explanation": "Imports the actual cap and loop runner."
      },
      {
        "code": "from react_agent.cli import main",
        "explanation": "Imports the actual command entry."
      },
      {
        "code": "from react_agent.fixture import ReActFixture, SAMPLE, observe",
        "explanation": "Imports the fixture and observation helper."
      }
    ],
    "interview": {
      "question": "Why import the real search provider in tests?",
      "answer": "It verifies reuse of the actual previous search component instead of testing a copied implementation."
    }
  },
  "step:50": {
    "title": "Count actual search invocations independently",
    "overview": "Extend the prior provider to capture every fetch request before delegating to the original implementation. This lets tests compare independent observations with the recorded tool call count.",
    "lines": [
      {
        "code": "class CountingProvider(HttpSearchProvider):",
        "explanation": "Declares the counting provider subclass."
      },
      {
        "code": "def __init__(self, client):",
        "explanation": "Accepts a configured client."
      },
      {
        "code": "super().__init__(client)",
        "explanation": "Initializes the parent adapter."
      },
      {
        "code": "self.calls = []",
        "explanation": "Creates the call list."
      },
      {
        "code": "def fetch(self, query, limit):",
        "explanation": "Overrides the provider fetch interface."
      },
      {
        "code": "self.calls.append((query, limit))",
        "explanation": "Records actual query and result limit."
      },
      {
        "code": "return super().fetch(query, limit)",
        "explanation": "Delegates to the real prior provider."
      }
    ],
    "interview": {
      "question": "Why independently count fetch requests?",
      "answer": "A reported count alone cannot prove that extra or unauthorized calls did not execute."
    }
  },
  "step:51": {
    "title": "Prepare and run an instrumented fixture",
    "overview": "Create a test helper linking the scripted model, callback and counting search provider. The helper runs the actual workflow with an independently observed event stream.",
    "lines": [
      {
        "code": "def execute(case=\"two-searches\", budget=MAX_STEPS, prompt=SAMPLE):",
        "explanation": "Declares the reusable execution helper."
      },
      {
        "code": "model = ReActFixture(case)",
        "explanation": "Creates the selected model fixture."
      },
      {
        "code": "emitted = []",
        "explanation": "Creates a callback event list."
      },
      {
        "code": "with fake_client(\"failure\" if case == \"service-error\" else \"ok\") as client:",
        "explanation": "Constructs the actual local search client."
      },
      {
        "code": "provider = CountingProvider(client)",
        "explanation": "Wraps the prior provider with independent counting."
      },
      {
        "code": "report = run_agent(model, provider, prompt, budget, emitted.append)",
        "explanation": "Runs the real agent and callback."
      }
    ],
    "interview": {
      "question": "What does the emitted list capture?",
      "answer": "Copies of each event that the application passes to its step callback."
    }
  },
  "step:52": {
    "title": "Compare independent observations with reported counts",
    "overview": "After executing a scenario, compare actual model requests, observed provider fetches and callback output against the reported trace. This ensures inaccurate execution counters cannot pass verification.",
    "lines": [
      {
        "code": "assert report[\"steps\"] == len(model.requests) == len(report[\"trace\"])",
        "explanation": "Checks observed request count and trace length."
      },
      {
        "code": "assert report[\"tool_calls\"] == len(provider.calls)",
        "explanation": "Checks actual fetch count."
      },
      {
        "code": "assert emitted == report[\"trace\"]",
        "explanation": "Checks emitted event sequence."
      },
      {
        "code": "return report, model.requests, provider.calls",
        "explanation": "Returns the report and independent observations."
      }
    ],
    "interview": {
      "question": "Which counts must agree with the report?",
      "answer": "The number of model requests, emitted trace events and independently observed provider fetches."
    }
  },
  "step:53": {
    "title": "Verify two real searches then a final answer",
    "overview": "Run the successful scenario and check the concrete queries and search result limits. Verify the three step event sequence and the final answer derived from actual fixture hits.",
    "lines": [
      {
        "code": "def test_two_searches_then_answer():",
        "explanation": "Defines the successful loop test."
      },
      {
        "code": "report, requests, calls = execute()",
        "explanation": "Runs the actual workflow."
      },
      {
        "code": "assert report[\"status\"] == \"answered\"",
        "explanation": "Checks the answered terminal status."
      },
      {
        "code": "assert calls == [(\"nearest neighbors\", 5), (\"vector index\", 5)]",
        "explanation": "Checks both observed queries and limits."
      },
      {
        "code": "assert report[\"steps\"] == 3",
        "explanation": "Checks three model turns."
      },
      {
        "code": "assert [event[\"event\"] for event in report[\"trace\"]] == [\"tool\", \"tool\", \"answer\"]",
        "explanation": "Checks two tool events followed by one answer."
      },
      {
        "code": "assert report[\"answer\"] == \"Fixture: found 2 hits; first title: Vector index overview.\"",
        "explanation": "Checks final text based on actual search data."
      }
    ],
    "interview": {
      "question": "How many model turns does this scenario take?",
      "answer": "Three: two searches and one final answer."
    }
  },
  "step:54": {
    "title": "Verify growing history and stable prefix",
    "overview": "Inspect each received request against the retained history. The model must receive two initial items, then four and six as results accumulate, preserving all earlier message content.",
    "lines": [
      {
        "code": "messages = report[\"messages\"]",
        "explanation": "Reads the completed message history."
      },
      {
        "code": "assert messages[-1] == {\"role\": \"assistant\", \"content\": report[\"answer\"]}",
        "explanation": "Checks the appended assistant answer."
      },
      {
        "code": "assert [len(request[\"input\"]) for request in requests] == [2, 4, 6]",
        "explanation": "Checks the actual input length sequence."
      },
      {
        "code": "for i, request in enumerate(requests):",
        "explanation": "Visits every received model request."
      },
      {
        "code": "assert request[\"input\"] == messages[:2 + 2 * i]",
        "explanation": "Checks its exact retained history prefix."
      },
      {
        "code": "assert request[\"tool_choice\"] == \"auto\" and request[\"parallel_tool_calls\"] is False",
        "explanation": "Checks automatic choice with parallel tools disabled."
      }
    ],
    "interview": {
      "question": "What are the expected request history lengths?",
      "answer": "Two, four and six items on the three model turns."
    }
  },
  "step:55": {
    "title": "Verify both call-result correlations",
    "overview": "Inspect the tool events and verify that each call’s identifier matches its actual result and both items appear in history. Check the first empty and second populated result.",
    "lines": [
      {
        "code": "for i, event in enumerate(report[\"trace\"][:2]):",
        "explanation": "Visits the first two tool events."
      },
      {
        "code": "call, result = event[\"tool_request\"], event[\"tool_result\"]",
        "explanation": "Extracts call and result items."
      },
      {
        "code": "assert result[\"call_id\"] == call[\"call_id\"] == f\"call-{i + 1}\"",
        "explanation": "Checks each distinct matching identifier."
      },
      {
        "code": "assert messages[2 + 2 * i:4 + 2 * i] == [call, result]",
        "explanation": "Checks both items in their history positions."
      },
      {
        "code": "assert json.loads(messages[3][\"output\"]) == {\"ok\": True, \"results\": []}",
        "explanation": "Checks the first decoded empty result."
      },
      {
        "code": "assert len(json.loads(messages[5][\"output\"])[\"results\"]) == 2",
        "explanation": "Checks the second decoded result count."
      }
    ],
    "interview": {
      "question": "What proves the second call used an actual observation?",
      "answer": "The preserved first result is empty and the second independently observed query returns two real fixture records."
    }
  },
  "step:56": {
    "title": "Verify exact six-step exhaustion",
    "overview": "Run a model fixture that never gives a final answer. Assert the exact six requests and six actual searches, retained history size and distinct identifiers without generating an answer.",
    "lines": [
      {
        "code": "def test_never_stops_exactly_at_six():",
        "explanation": "Defines the nonterminating fixture test."
      },
      {
        "code": "report, requests, calls = execute(\"never\")",
        "explanation": "Runs the never scenario."
      },
      {
        "code": "assert report[\"status\"] == \"budget_exhausted\" and report[\"error\"] == \"step_budget\"",
        "explanation": "Checks explicit budget exhaustion and error."
      },
      {
        "code": "assert report[\"steps\"] == len(calls) == MAX_STEPS == 6",
        "explanation": "Checks six actual tool calls and model steps."
      },
      {
        "code": "assert len(requests) == 6 and len(report[\"messages\"]) == 14",
        "explanation": "Checks six observed requests and fourteen history items."
      },
      {
        "code": "assert \"answer\" not in report",
        "explanation": "Checks that no answer is invented."
      },
      {
        "code": "assert [event[\"tool_request\"][\"call_id\"] for event in report[\"trace\"]] == [",
        "explanation": "Begins comparing all observed tool identifiers."
      },
      {
        "code": "f\"call-{i}\" for i in range(1, MAX_STEPS + 1)]",
        "explanation": "Checks the ordered sequence of six distinct IDs."
      }
    ],
    "interview": {
      "question": "How many history items remain after six tool actions?",
      "answer": "Fourteen: two initial messages and six call-result pairs."
    }
  },
  "step:57": {
    "title": "Verify smaller caller-selected budgets",
    "overview": "Run the never-ending fixture with several smaller valid budgets. Each run must stop at the chosen limit with equal observed model and provider invocation counts, not six by default.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"budget\", [1, 2, 5])",
        "explanation": "Lists three smaller valid budgets."
      },
      {
        "code": "def test_smaller_budget(budget):",
        "explanation": "Defines the parameterized test."
      },
      {
        "code": "report, requests, calls = execute(\"never\", budget)",
        "explanation": "Executes the fixture with the supplied limit."
      },
      {
        "code": "assert report[\"status\"] == \"budget_exhausted\" and len(requests) == len(calls) == budget",
        "explanation": "Checks exhaustion and exact observed counts."
      }
    ],
    "interview": {
      "question": "Can a caller choose a two-step limit?",
      "answer": "Yes. The runner accepts smaller integer limits between one and six."
    }
  },
  "step:58": {
    "title": "Reject invalid budget values before requests",
    "overview": "Test zero, values above six, Boolean, fractional, text and missing limits. The loop must reject them before sending any model request or invoking the underlying search.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"budget\", [0, 7, True, 2.5, \"6\", None])",
        "explanation": "Lists invalid budget values."
      },
      {
        "code": "def test_invalid_budget(budget):",
        "explanation": "Declares the parameterized validation test."
      },
      {
        "code": "report, requests, calls = execute(budget=budget)",
        "explanation": "Runs with each invalid budget."
      },
      {
        "code": "assert report[\"error\"] == \"invalid_step_budget\" and not requests and not calls",
        "explanation": "Checks the category and absent requests and calls."
      }
    ],
    "interview": {
      "question": "Why reject True as a budget?",
      "answer": "A Boolean is not an intentional integer step limit, even though Python treats bool as integer-related."
    }
  },
  "step:59": {
    "title": "Verify direct text stops without a tool",
    "overview": "Select the plain model fixture to check the shortest successful path. The agent must return its answer after one request with no actual search dispatch or follow-up.",
    "lines": [
      {
        "code": "def test_plain_without_search():",
        "explanation": "Defines the direct answer test."
      },
      {
        "code": "report, requests, calls = execute(\"plain\")",
        "explanation": "Runs the plain fixture case."
      },
      {
        "code": "assert report[\"status\"] == \"answered\" and len(requests) == 1 and not calls",
        "explanation": "Checks one model request and no fetches."
      },
      {
        "code": "assert report[\"trace\"][0][\"event\"] == \"answer\"",
        "explanation": "Checks the single answer event."
      }
    ],
    "interview": {
      "question": "Does every agent run have to call a tool?",
      "answer": "No. A model may return a final text answer directly."
    }
  },
  "step:60": {
    "title": "Define rejected model scenarios and counts",
    "overview": "Specify expected outcomes for repeated call identifiers, unknown tools, invalid arguments, simultaneous requests and model errors. Distinguish errors before execution from those following one permitted call.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"case,error,requests_count,calls_count\", [",
        "explanation": "Begins parameterized rejected scenarios."
      },
      {
        "code": "(\"duplicate-id\", \"duplicate_call_id\", 2, 1),",
        "explanation": "Sets duplicate ID expectations after one call."
      },
      {
        "code": "(\"unknown\", \"unknown_tool\", 1, 0), (\"invalid\", \"invalid_arguments\", 1, 0),",
        "explanation": "Sets unknown and invalid argument expectations."
      },
      {
        "code": "(\"multiple\", \"multiple_or_mixed_calls\", 1, 0), (\"malformed\", \"invalid_reply\", 1, 0),",
        "explanation": "Sets multiple and malformed reply expectations."
      },
      {
        "code": "(\"model-error\", \"model_error\", 2, 1),",
        "explanation": "Sets a later model failure expectation."
      },
      {
        "code": "])",
        "explanation": "Closes the scenario list."
      }
    ],
    "interview": {
      "question": "Why include the expected number of actual calls?",
      "answer": "It ensures the rejection path did not silently perform an extra action."
    }
  },
  "step:61": {
    "title": "Assert errors stop without unsafe execution",
    "overview": "For each error case, check the reported rejection category, observed request and call counts and retained history length. The final trace entry must explicitly show the rejection.",
    "lines": [
      {
        "code": "def test_rejected_calls(case, error, requests_count, calls_count):",
        "explanation": "Defines the error scenario test."
      },
      {
        "code": "report, requests, calls = execute(case)",
        "explanation": "Runs the selected fixture."
      },
      {
        "code": "assert report[\"status\"] == \"rejected\" and report[\"error\"] == error",
        "explanation": "Checks rejected status and category."
      },
      {
        "code": "assert len(requests) == requests_count and len(calls) == calls_count",
        "explanation": "Checks exact observed request and fetch counts."
      },
      {
        "code": "assert len(report[\"messages\"]) == 2 + 2 * calls_count",
        "explanation": "Checks only completed tool pairs were retained."
      },
      {
        "code": "assert report[\"trace\"][-1][\"event\"] == \"rejected\"",
        "explanation": "Checks the final event is a rejection."
      }
    ],
    "interview": {
      "question": "What should follow a rejected model turn?",
      "answer": "Nothing further in that run; the agent returns the classified failure."
    }
  },
  "step:62": {
    "title": "Verify the service failure becomes an observation",
    "overview": "Test an authorized search that encounters the earlier fixture service error. Verify the same call identifier and actual classified output reach the next model turn before the final answer.",
    "lines": [
      {
        "code": "def test_search_failure_is_observed():",
        "explanation": "Defines the search failure test."
      },
      {
        "code": "report, requests, calls = execute(\"service-error\")",
        "explanation": "Runs the unavailable fixture scenario."
      },
      {
        "code": "assert report[\"status\"] == \"answered\" and len(calls) == 1 and len(requests) == 2",
        "explanation": "Checks one call and two model turns."
      },
      {
        "code": "result = requests[1][\"input\"][-1]",
        "explanation": "Reads the actual second request’s tool output."
      },
      {
        "code": "assert result[\"call_id\"] == \"call-1\"",
        "explanation": "Checks its original identifier."
      },
      {
        "code": "assert json.loads(result[\"output\"]) == {\"ok\": False, \"error\": \"transient_http\"}",
        "explanation": "Checks the classified HTTP error payload."
      },
      {
        "code": "assert report[\"answer\"] == \"Fixture: search failed; no evidence was retrieved.\"",
        "explanation": "Checks the explicit no-evidence final answer."
      }
    ],
    "interview": {
      "question": "Does service unavailability erase the tool request?",
      "answer": "No. Its actual error result remains matched to the executed call and becomes the next observation."
    }
  },
  "step:63": {
    "title": "Reject invalid initial prompts",
    "overview": "Check that the imported prompt controls stop blank, missing and overly long prompts before the agent loop begins. Neither an initial model request nor a tool fetch may occur.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"prompt\", [\"\", None, \"x\" * 401])",
        "explanation": "Defines invalid prompt examples."
      },
      {
        "code": "def test_invalid_prompt(prompt):",
        "explanation": "Declares the parameterized prompt test."
      },
      {
        "code": "report, requests, calls = execute(prompt=prompt)",
        "explanation": "Runs the workflow with invalid input."
      },
      {
        "code": "assert report[\"error\"] == \"invalid_prompt\" and not requests and not calls",
        "explanation": "Checks the category and absent model requests or fetches."
      }
    ],
    "interview": {
      "question": "Which component performs the initial prompt check?",
      "answer": "The actual build_request function imported from D01-M04."
    }
  },
  "step:64": {
    "title": "Reject mismatched observation IDs",
    "overview": "Modify a completed result identifier in test data and inspect the fixture observation helper. It must reject the corrupted call-result pair instead of treating it as valid history.",
    "lines": [
      {
        "code": "def test_observation_rejects_mismatched_pair():",
        "explanation": "Defines the mismatched correlation test."
      },
      {
        "code": "report, _, _ = execute()",
        "explanation": "Runs the successful agent scenario."
      },
      {
        "code": "messages = report[\"messages\"][:4]",
        "explanation": "Copies the prefix with the first tool pair."
      },
      {
        "code": "messages[-1] = {**messages[-1], \"call_id\": \"wrong\"}",
        "explanation": "Replaces its result identifier with an incorrect value."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"Unmatched\"):",
        "explanation": "Expects a correlation failure."
      },
      {
        "code": "observe(messages, 2)",
        "explanation": "Invokes the observation helper on that invalid history."
      }
    ],
    "interview": {
      "question": "Why test a deliberately mismatched identifier?",
      "answer": "It proves observation correlation is actually checked, not merely assumed."
    }
  },
  "step:65": {
    "title": "Verify command output has ordered events",
    "overview": "Run both the successful and never-ending command cases. Decode each printed JSON line to verify actual step numbering, summary status and the exit value for budget exhaustion.",
    "lines": [
      {
        "code": "def test_cli_prints_step_lines_and_summary(capsys):",
        "explanation": "Defines the CLI output test."
      },
      {
        "code": "assert main([\"--case\", \"two-searches\"]) == 0",
        "explanation": "Checks the successful command exit."
      },
      {
        "code": "lines = [json.loads(line) for line in capsys.readouterr().out.splitlines()]",
        "explanation": "Decodes each emitted JSON line."
      },
      {
        "code": "assert [line[\"step\"] for line in lines[:-1]] == [1, 2, 3]",
        "explanation": "Checks ordered step numbers."
      },
      {
        "code": "assert lines[-1][\"summary\"][\"status\"] == \"answered\"",
        "explanation": "Checks the terminal answered summary."
      },
      {
        "code": "assert main([\"--case\", \"never\"]) == 1",
        "explanation": "Checks the exhaustion command exit."
      },
      {
        "code": "lines = [json.loads(line) for line in capsys.readouterr().out.splitlines()]",
        "explanation": "Decodes the second emitted trace."
      },
      {
        "code": "assert len(lines) == 7 and lines[-1][\"summary\"][\"status\"] == \"budget_exhausted\"",
        "explanation": "Checks six steps plus summary and exhaustion status."
      }
    ],
    "interview": {
      "question": "How many lines does the six-step exhausted command print?",
      "answer": "Seven: six tool events followed by one summary."
    }
  },
  "step:66": {
    "title": "Script an answer on the last allowed turn",
    "overview": "Create a fixture subclass that returns normal tool proposals until the sixth received request. On that final permitted turn, return text to test the exact boundary.",
    "lines": [
      {
        "code": "def test_answer_on_sixth_step_is_accepted():",
        "explanation": "Defines the last-turn answer test."
      },
      {
        "code": "from tool_calling.fixture import text_reply",
        "explanation": "Imports the compatible plain text response helper."
      },
      {
        "code": "class LastTurnModel(ReActFixture):",
        "explanation": "Defines a specialized fixture subclass."
      },
      {
        "code": "def create(self, **payload):",
        "explanation": "Overrides the model request method."
      },
      {
        "code": "reply = super().create(**payload)",
        "explanation": "Runs the inherited fixture validation and records its request."
      },
      {
        "code": "return text_reply(\"Fixture: final answer at the limit.\") if len(self.requests) == 6 else reply",
        "explanation": "Returns final text on turn six or the original proposal."
      }
    ],
    "interview": {
      "question": "Should a final text answer on step six be accepted?",
      "answer": "Yes. The sixth request is within the hard cap."
    }
  },
  "step:67": {
    "title": "Confirm the final boundary allows a valid answer",
    "overview": "Execute the last-turn model using the actual counting provider. Verify the agent answers on the sixth request after five searches, rather than rejecting a valid answer at the limit.",
    "lines": [
      {
        "code": "model = LastTurnModel(\"never\")",
        "explanation": "Constructs the continuous fixture subclass."
      },
      {
        "code": "with fake_client(\"ok\") as client:",
        "explanation": "Creates the actual local search client."
      },
      {
        "code": "provider = CountingProvider(client)",
        "explanation": "Wraps the provider for independent invocation counting."
      },
      {
        "code": "report = run_agent(model, provider, SAMPLE)",
        "explanation": "Runs the actual loop."
      },
      {
        "code": "assert report[\"status\"] == \"answered\" and report[\"steps\"] == 6",
        "explanation": "Checks the answered status and six steps."
      },
      {
        "code": "assert len(provider.calls) == report[\"tool_calls\"] == 5",
        "explanation": "Checks the five real calls."
      }
    ],
    "interview": {
      "question": "How many searches occur if the sixth turn returns text?",
      "answer": "Five authorized searches, because the sixth step is the final answer."
    }
  },
  "step:68": {
    "title": "Resolve the complete dependency graph",
    "overview": "The agent and tests are authored. Resolve all actual local prerequisites and pinned external packages into a lockfile before installing the complete environment for runtime verification.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Generates or checks the dependency lock."
      }
    ],
    "interview": {
      "question": "What does uv.lock record?",
      "answer": "Resolved package versions and their source locations."
    }
  },
  "step:69": {
    "title": "Install the locked agent",
    "overview": "Install the resolved package and its prerequisite sources exactly as declared. The command and tests will then import the actual earlier components in the isolated environment.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the locked package environment."
      }
    ],
    "interview": {
      "question": "What does --locked require?",
      "answer": "The lockfile must already agree with the project metadata."
    }
  },
  "step:70": {
    "title": "Observe two searches then answer",
    "overview": "Run the two-search case to see a first empty observation, a second successful search and a final labeled answer. Each completed model step is printed as JSON.",
    "lines": [
      {
        "code": "uv run --locked react-agent --case two-searches",
        "explanation": "Executes the selected local loop and prints ordered JSON events."
      }
    ],
    "interview": {
      "question": "What does this successful trace demonstrate?",
      "answer": "The next action depends on the previous observation, and the final answer stops the loop."
    }
  },
  "step:71": {
    "title": "Stop an endless sequence at six",
    "overview": "Run a fixture that always proposes another search with a new identifier. The loop executes no more than six permitted steps and reports explicit exhaustion without inventing a final answer.",
    "lines": [
      {
        "code": "uv run --locked react-agent --case never",
        "explanation": "Executes the selected local loop and prints ordered JSON events."
      }
    ],
    "interview": {
      "question": "Is a seventh model request allowed?",
      "answer": "No. The hard six-step maximum ends the run."
    }
  },
  "step:72": {
    "title": "Use a smaller two-step budget",
    "overview": "Select the same continuous model but configure two steps. Observe that the application respects the smaller authorized budget and retains both actual observations before reporting exhaustion.",
    "lines": [
      {
        "code": "uv run --locked react-agent --case never --max-steps 2",
        "explanation": "Executes the selected local loop and prints ordered JSON events."
      }
    ],
    "interview": {
      "question": "Why can a caller choose a smaller limit?",
      "answer": "It allows stricter run-specific limits without weakening the fixed maximum of six."
    }
  },
  "step:73": {
    "title": "Answer immediately without search",
    "overview": "Select the direct text scenario next. Observe a single answer event and a summary reporting zero tool calls, demonstrating that a bounded agent need not always act.",
    "lines": [
      {
        "code": "uv run --locked react-agent --case plain",
        "explanation": "Executes the selected local loop and prints ordered JSON events."
      }
    ],
    "interview": {
      "question": "What is the direct answer step count?",
      "answer": "One model request."
    }
  },
  "step:74": {
    "title": "Reject a duplicate tool identifier",
    "overview": "Select a model that reuses the first approved call identifier on the next turn. The application reports one real search and rejects the duplicate before executing again.",
    "lines": [
      {
        "code": "uv run --locked react-agent --case duplicate-id",
        "explanation": "Executes the selected local loop and prints ordered JSON events."
      }
    ],
    "interview": {
      "question": "What is the duplicate ID tool count?",
      "answer": "One, because only the original call was approved."
    }
  },
  "step:75": {
    "title": "Observe a classified search failure",
    "overview": "Run the service error fixture to demonstrate that the earlier actual provider error is forwarded as a matching observation. The subsequent scripted answer honestly reports no evidence.",
    "lines": [
      {
        "code": "uv run --locked react-agent --case service-error",
        "explanation": "Executes the selected local loop and prints ordered JSON events."
      }
    ],
    "interview": {
      "question": "What error class appears in the tool output?",
      "answer": "transient_http from the existing HTTP client contract."
    }
  },
  "step:76": {
    "title": "Reject an unauthorized tool",
    "overview": "Select the unknown function case to verify the imported name validation is still enforced in the loop. The report must show no executed tools before terminating.",
    "lines": [
      {
        "code": "uv run --locked react-agent --case unknown",
        "explanation": "Executes the selected local loop and prints ordered JSON events."
      }
    ],
    "interview": {
      "question": "Can iteration bypass the prior single-call authorization?",
      "answer": "No. Each proposed action still passes the same validator."
    }
  },
  "step:77": {
    "title": "Reject malformed arguments",
    "overview": "Select the invalid argument fixture next. Inspect the original categorized error and zero tool invocations, confirming the loop does not weaken the earlier Pydantic argument validation.",
    "lines": [
      {
        "code": "uv run --locked react-agent --case invalid",
        "explanation": "Executes the selected local loop and prints ordered JSON events."
      }
    ],
    "interview": {
      "question": "What is wrong with the fixture argument?",
      "answer": "The proposed query is numeric instead of a string."
    }
  },
  "step:78": {
    "title": "Stop on a model error after one action",
    "overview": "Select the later model-error scenario. The first valid action is recorded with its matched result, then the second request fails with a controlled model error and no further actions.",
    "lines": [
      {
        "code": "uv run --locked react-agent --case model-error",
        "explanation": "Executes the selected local loop and prints ordered JSON events."
      }
    ],
    "interview": {
      "question": "What happens to completed observations when a later model request fails?",
      "answer": "They remain in the ordered trace and retained message history."
    }
  },
  "step:79": {
    "title": "Run the actual automated suite",
    "overview": "Execute the full runtime suite to verify real model fixture messages, independently observed tool invocations, streaming trace events, validation, budget exhaustion and final answer boundary behavior.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the complete locked test suite."
      }
    ],
    "interview": {
      "question": "How many test cases passed?",
      "answer": "Twenty-five."
    }
  },
  "step:80": {
    "title": "Inspect the completed source",
    "overview": "The tests passed. List the package source files and confirm the actual bounded loop, deterministic model fixture and command entry point agree with the simulator file tree.",
    "lines": [
      {
        "code": "find src/react_agent -maxdepth 1 -type f",
        "explanation": "Lists authored application modules."
      }
    ],
    "interview": {
      "question": "What does find with type f select?",
      "answer": "Matching regular files."
    }
  },
  "step:81": {
    "title": "Your finished framework-free ReAct loop",
    "overview": "The bounded agent now demonstrates repeated observable actions, matched tool results and final answers. Compare the actual successful, budget-exhausted and rejected traces emitted by the offline command.",
    "lines": [],
    "interview": {
      "question": "What makes this an agent loop rather than a single tool exchange?",
      "answer": "The application repeats model observation and authorized action until it receives a final answer or reaches the enforced turn cap."
    }
  },
  "step:82": {
    "title": "Learning and confidence checklist",
    "overview": "Review the hard stop, growing message history, per-turn authorization, correlated observations and actual execution counts. Revisit specific steps before building the evidence store for later research projects.",
    "lines": [],
    "interview": {
      "question": "Why write a bounded loop before adopting an agent framework?",
      "answer": "It reveals the state, action validation, observation, terminal conditions and limits that a framework would otherwise coordinate for you."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — build a framework-free ReAct agent",
    "intro": "Build a framework-free observe–act loop using the previous authorized tool call and search packages. Maintain ordered message history, pass the previous actual tool result to the next model request, print each observable action or final answer, and stop on a final answer, rejection or fixed six-step budget. Local scripted scenarios prove two searches followed by a final answer and a model that never finishes.",
    "sections": [
      {
        "title": "Observe and act",
        "text": "A model can propose a function, or return final text. Application code owns state and authorization. Every accepted tool result is recorded as an observation and included in the next request, which may produce another proposal or finish. The six-turn limit is enforced by ordinary Python control flow."
      },
      {
        "title": "Before writing code",
        "text": "Complete D01-M04 Tool-Calling LLM Application and its prerequisite packages. Python 3.12 and uv install the actual earlier request builder, classifier, validator and dispatcher. ReAct here means iterating model proposals, authorized actions and observable results, not exposing hidden reasoning text. One step is one model request with at most one authorized tool invocation. The fixture recognizes the documented prompt only, and its search data is invented. No actual model, live search, or external current-events answer is verified; the initial fixture text budget is not full conversation token accounting. The browser replays actual source and captured outputs, not a live Python interpreter."
      },
      {
        "title": "Learning roadmap",
        "text": "Reuse the prior validated single function-call contract. → Define the six-step budget and observable trace. → Maintain ordered history, approve each action and append matching tool output. → Script model responses that use actual observations. → Test final answer, repeated proposals, errors and exact budget limits."
      }
    ],
    "interview": {
      "question": "What does the step budget protect against?",
      "answer": "Repeated model proposals can continue indefinitely; the hard limit bounds attempted model turns and tool actions without fabricating a final result."
    }
  }
};
