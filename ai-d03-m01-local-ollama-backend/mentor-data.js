window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate your workspace",
    "overview": "Before adding the Day 03 adapter, locate the directory where you will create the project. Relative paths depend on the shell working directory.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints your current working directory."
      }
    ],
    "interview": {
      "question": "What does pwd display?",
      "answer": "The absolute path of the current directory."
    }
  },
  "step:2": {
    "title": "Create the project directory",
    "overview": "Keep this backend exercise separate from the earlier Day 01 source. Create a new directory so that package files, tests and configuration have their own location.",
    "lines": [
      {
        "code": "mkdir -p ai-d03-m01-local-ollama-backend",
        "explanation": "Creates a directory, including any missing parent directories."
      }
    ],
    "interview": {
      "question": "Why make a separate project directory?",
      "answer": "It isolates this learning exercise and its dependencies from other projects."
    }
  },
  "step:3": {
    "title": "Enter the project",
    "overview": "The directory exists, but the shell still points to the parent. Enter the directory so later relative paths refer to this specific learning project.",
    "lines": [
      {
        "code": "cd ai-d03-m01-local-ollama-backend",
        "explanation": "Changes the current working directory."
      }
    ],
    "interview": {
      "question": "Does mkdir change directories automatically?",
      "answer": "No, use cd to enter the new directory."
    }
  },
  "step:4": {
    "title": "Check Python",
    "overview": "Before declaring dependencies, confirm the runtime version. We reuse the Python 3.12 foundation so package installation and test results can be reproduced reliably.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Reports the selected Python interpreter version."
      }
    ],
    "interview": {
      "question": "Why check the Python version first?",
      "answer": "The package specifies a supported Python version range."
    }
  },
  "step:5": {
    "title": "Check uv",
    "overview": "The Python interpreter runs code, while uv manages the project environment. Check uv before we begin so dependency locking and installed commands will work.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Prints the version of the package manager."
      }
    ],
    "interview": {
      "question": "What does uv manage?",
      "answer": "It resolves dependencies, locks versions, creates environments and runs commands."
    }
  },
  "step:6": {
    "title": "Check local Ollama availability",
    "overview": "Ollama is a local model server, separate from Python. Check its command now, but use deterministic fixtures until the daemon and model are available.",
    "lines": [
      {
        "code": "ollama --version",
        "explanation": "Checks whether the Ollama command is installed."
      }
    ],
    "interview": {
      "question": "Is the Ollama CLI the same as a running model?",
      "answer": "No. A server must be running and the model must be installed."
    }
  },
  "step:7": {
    "title": "Create the source package directory",
    "overview": "Reuse the modular source layout from D01-M21. A dedicated package directory makes our backend code importable from other scripts and the installed command.",
    "lines": [
      {
        "code": "mkdir -p src/switchable_llm",
        "explanation": "Creates nested source package directories."
      }
    ],
    "interview": {
      "question": "Why use a src layout?",
      "answer": "It separates importable application code from project metadata and tests."
    }
  },
  "step:8": {
    "title": "Create the test directory",
    "overview": "Before building the adapters, reserve a directory for automated tests. Separate verification code from application code so learners can locate both without guessing paths.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates a place for test files."
      }
    ],
    "interview": {
      "question": "Why do tests live outside the source package?",
      "answer": "They independently check the public behavior of the application."
    }
  },
  "file:pyproject.toml": {
    "title": "Create the Python project metadata",
    "overview": "The directories are ready. Create an empty project metadata file before adding the build system, dependencies and console command that will install this package.",
    "lines": [
      {
        "code": "touch pyproject.toml",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "What belongs in pyproject.toml?",
      "answer": "Project metadata, build configuration, dependencies and tool settings."
    }
  },
  "step:10": {
    "title": "Declare the build backend",
    "overview": "First describe how Python should build this package. Reuse the exact setuptools pin from the modular Python foundation instead of inventing another build workflow.",
    "lines": [
      {
        "code": "[build-system]",
        "explanation": "Starts the build settings table."
      },
      {
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins the setuptools build dependency."
      },
      {
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Names the backend that builds the package."
      }
    ],
    "interview": {
      "question": "What does the build backend do?",
      "answer": "It turns the source tree and metadata into an installable Python package."
    }
  },
  "step:11": {
    "title": "Name the backend adapter package",
    "overview": "After declaring the build tool, give this package its own identity and supported Python range. The version identifies our first public adapter contract.",
    "lines": [
      {
        "code": "[project]",
        "explanation": "Starts the package metadata table."
      },
      {
        "code": "name = \"switchable-llm\"",
        "explanation": "Names the installable package."
      },
      {
        "code": "version = \"0.1.0\"",
        "explanation": "Sets the initial contract version."
      },
      {
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Requires a Python 3.12 interpreter."
      }
    ],
    "interview": {
      "question": "Why specify a Python version range?",
      "answer": "It makes unsupported interpreter versions fail at installation."
    }
  },
  "step:12": {
    "title": "Pin chat and validation dependencies",
    "overview": "The project now has an identity. Pin the two chat integrations and the libraries they use for message types, local tracing control and strict validation.",
    "lines": [
      {
        "code": "dependencies = [",
        "explanation": "Opens the runtime dependency list."
      },
      {
        "code": "\"langchain-ollama==0.3.10\",",
        "explanation": "Pins the local Ollama integration."
      },
      {
        "code": "\"langchain-openai==0.3.35\",",
        "explanation": "Pins the optional OpenAI integration."
      },
      {
        "code": "\"pydantic==2.12.5\",",
        "explanation": "Pins runtime schema validation."
      },
      {
        "code": "\"langchain-core==0.3.86\",",
        "explanation": "Pins the shared message types."
      },
      {
        "code": "\"langsmith==0.18.3\",",
        "explanation": "Pins the tracing control library."
      },
      {
        "code": "\"httpx[socks]==0.28.1\",",
        "explanation": "Pins the HTTP client with proxy compatibility."
      },
      {
        "code": "]",
        "explanation": "Closes the dependency list."
      }
    ],
    "interview": {
      "question": "Why pin the two integration packages separately?",
      "answer": "Each provider has its own adapter and versioned API."
    }
  },
  "step:13": {
    "title": "Expose the command and test dependency",
    "overview": "Once the libraries are declared, connect the package to a terminal command. Reuse the src discovery convention and pin pytest for reproducible development checks.",
    "lines": [
      {
        "code": "[project.scripts]",
        "explanation": "Declares installed executable commands."
      },
      {
        "code": "switchable-llm = \"switchable_llm.cli:main\"",
        "explanation": "Maps the command to the CLI main function."
      },
      {
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Starts package discovery settings."
      },
      {
        "code": "where = [\"src\"]",
        "explanation": "Looks for packages under src."
      },
      {
        "code": "[dependency-groups]",
        "explanation": "Starts dependency group configuration."
      },
      {
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins pytest as a development dependency."
      }
    ],
    "interview": {
      "question": "What is a console entry point?",
      "answer": "An installed shell command that calls a specified Python function."
    }
  },
  "file:src/switchable_llm/__init__.py": {
    "title": "Create the package marker",
    "overview": "The project metadata can discover code under src. Create the package initializer so our adapter is a normal importable Python package with an explicit version.",
    "lines": [
      {
        "code": "touch src/switchable_llm/__init__.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "What does __init__.py identify?",
      "answer": "A regular Python package and its optional initialization code."
    }
  },
  "step:15": {
    "title": "Record the public version",
    "overview": "Now expose the package version through its initializer. Downstream projects can record which public adapter interface they used when comparing local and API behavior.",
    "lines": [
      {
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Declares the version accessible from the package."
      }
    ],
    "interview": {
      "question": "Why expose the package version?",
      "answer": "Consumers can document and verify which contract version they use."
    }
  },
  "file:src/switchable_llm/config.py": {
    "title": "Create the backend configuration module",
    "overview": "The package exists, so separate backend selection settings from model calls. A configuration module lets tests examine the selection policy without contacting a provider.",
    "lines": [
      {
        "code": "touch src/switchable_llm/config.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Why keep configuration separate from invocation?",
      "answer": "It can be validated before the program creates a model client."
    }
  },
  "step:17": {
    "title": "Import configuration building blocks",
    "overview": "Before defining settings, import environment access and dataclass support. We also need a type annotation to document which backend names are allowed by our interface.",
    "lines": [
      {
        "code": "import os",
        "explanation": "Reads process environment variables."
      },
      {
        "code": "from dataclasses import dataclass, field",
        "explanation": "Imports typed data containers and field options."
      },
      {
        "code": "from typing import Literal",
        "explanation": "Restricts a type annotation to specified values."
      }
    ],
    "interview": {
      "question": "What is an environment variable?",
      "answer": "A named string supplied by the operating system to a process."
    }
  },
  "step:18": {
    "title": "Define controlled backend errors",
    "overview": "Configuration can fail before any request is sent. Define an error with a short stable code and a safe description so callers can distinguish failure types.",
    "lines": [
      {
        "code": "class BackendError(Exception):",
        "explanation": "Creates a specific exception for adapter failures."
      },
      {
        "code": "def __init__(self, code: str, message: str):",
        "explanation": "Accepts an error identifier and safe explanation."
      },
      {
        "code": "super().__init__(message)",
        "explanation": "Stores the explanation using the base exception."
      },
      {
        "code": "self.code = code",
        "explanation": "Exposes a stable machine-readable error code."
      }
    ],
    "interview": {
      "question": "Why keep an error code separate from its message?",
      "answer": "Code can branch on a stable identifier without parsing human-readable text."
    }
  },
  "step:19": {
    "title": "Define the settings record",
    "overview": "Now define the data that a chosen backend needs. A frozen dataclass prevents accidental mutation; the key field is excluded from the generated string representation.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes settings immutable after creation."
      },
      {
        "code": "class Settings:",
        "explanation": "Names the settings record."
      },
      {
        "code": "backend: Literal[\"local\", \"api\"]",
        "explanation": "Documents the two allowed backend values."
      },
      {
        "code": "model: str",
        "explanation": "Stores the chosen model ID."
      },
      {
        "code": "api_key: str | None = field(default=None, repr=False)",
        "explanation": "Stores an optional secret without exposing it in repr."
      }
    ],
    "interview": {
      "question": "Does repr=False encrypt the API key?",
      "answer": "No. It only hides that field from the generated representation."
    }
  },
  "step:20": {
    "title": "Default to local and reject unknown modes",
    "overview": "With settings defined, read the backend selector from the environment. Default to local and reject other names rather than making an ambiguous or unintended external request.",
    "lines": [
      {
        "code": "def load_settings() -> Settings:",
        "explanation": "Declares a function returning validated settings."
      },
      {
        "code": "backend = os.getenv(\"MODEL_BACKEND\", \"local\").strip().lower()",
        "explanation": "Reads and normalizes the backend name."
      },
      {
        "code": "if backend == \"local\":",
        "explanation": "Checks whether local was selected."
      },
      {
        "code": "return Settings(\"local\", \"llama3.1:8b\")",
        "explanation": "Returns the fixed local Llama model."
      },
      {
        "code": "if backend != \"api\":",
        "explanation": "Checks that any alternative is explicitly api."
      },
      {
        "code": "raise BackendError(\"invalid_backend\", \"Choose local or api.\")",
        "explanation": "Rejects unsupported backend names."
      }
    ],
    "interview": {
      "question": "What happens when MODEL_BACKEND is absent?",
      "answer": "The configuration selects local and llama3.1:8b."
    }
  },
  "step:21": {
    "title": "Require explicit API credentials and model",
    "overview": "Only the explicit API branch reaches these lines. Verify both the secret and model name before constructing an external client; never substitute a provider automatically.",
    "lines": [
      {
        "code": "key = os.getenv(\"OPENAI_API_KEY\", \"\").strip()",
        "explanation": "Reads the API key without printing it."
      },
      {
        "code": "model = os.getenv(\"API_MODEL\", \"\").strip()",
        "explanation": "Reads the explicitly requested provider model."
      },
      {
        "code": "if not key or not model:",
        "explanation": "Checks that both values are nonempty."
      },
      {
        "code": "raise BackendError(\"missing_config\", \"Set OPENAI_API_KEY and API_MODEL.\")",
        "explanation": "Raises a safe configuration error if either is absent."
      },
      {
        "code": "return Settings(\"api\", model, key)",
        "explanation": "Returns the configured API settings."
      }
    ],
    "interview": {
      "question": "Why require both API settings?",
      "answer": "An explicit backend selection does not identify an authorized account or available model."
    }
  },
  "file:src/switchable_llm/adapter.py": {
    "title": "Create the chat adapter module",
    "overview": "Backend selection is now validated independently. Create a module for the common request and response interface, provider construction and controlled fixture behavior used by the CLI.",
    "lines": [
      {
        "code": "touch src/switchable_llm/adapter.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "What is an adapter?",
      "answer": "A wrapper that gives different implementations a common interface."
    }
  },
  "step:23": {
    "title": "Import response and timing primitives",
    "overview": "The adapter will report which model handled a request and how it ended. Import data containers, monotonic timing and unique identifiers before defining a typed reply.",
    "lines": [
      {
        "code": "from dataclasses import dataclass",
        "explanation": "Imports the structured record decorator."
      },
      {
        "code": "from time import perf_counter",
        "explanation": "Measures elapsed duration using a monotonic clock."
      },
      {
        "code": "from typing import Protocol",
        "explanation": "Describes an interface that compatible clients implement."
      },
      {
        "code": "from uuid import uuid4",
        "explanation": "Generates a unique request identifier."
      }
    ],
    "interview": {
      "question": "Why use perf_counter for elapsed time?",
      "answer": "It measures intervals without relying on changes to the wall clock."
    }
  },
  "step:24": {
    "title": "Import pinned model integrations",
    "overview": "The shared interface uses LangChain chat messages and real provider implementations. Bring in runtime validation and tracing control so a local request stays explicit and private.",
    "lines": [
      {
        "code": "from langchain_core.messages import AIMessage",
        "explanation": "Imports a normalized assistant message."
      },
      {
        "code": "from langchain_ollama import ChatOllama",
        "explanation": "Imports the local Ollama chat client."
      },
      {
        "code": "from langchain_openai import ChatOpenAI",
        "explanation": "Imports the OpenAI chat client."
      },
      {
        "code": "from langsmith import tracing_context",
        "explanation": "Controls whether LangSmith tracing runs."
      },
      {
        "code": "from pydantic import BaseModel, ConfigDict, Field, ValidationError",
        "explanation": "Imports tools for strict runtime schema validation."
      },
      {
        "code": "from .config import BackendError, Settings, load_settings",
        "explanation": "Reuses our validated backend settings and errors."
      }
    ],
    "interview": {
      "question": "Why use AIMessage in a common adapter?",
      "answer": "It provides a shared response representation across compatible chat clients."
    }
  },
  "step:25": {
    "title": "Describe the minimal chat client interface",
    "overview": "Both providers implement an invoke operation that accepts ordered chat messages. Define only that smaller interface here, so tests can inject a deterministic compatible client.",
    "lines": [
      {
        "code": "class ChatClient(Protocol):",
        "explanation": "Defines a structural interface for chat clients."
      },
      {
        "code": "def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...",
        "explanation": "Requires an ordered sequence of role and content pairs returning AIMessage."
      }
    ],
    "interview": {
      "question": "What does Protocol allow here?",
      "answer": "A real provider or test double can satisfy the same method contract."
    }
  },
  "step:26": {
    "title": "Define the tiny structured output schema",
    "overview": "A later agent will need more than free text. Introduce a small runtime schema for this exercise, rejecting wrong types and unexpected keys rather than guessing.",
    "lines": [
      {
        "code": "class Topic(BaseModel):",
        "explanation": "Declares a Pydantic model class."
      },
      {
        "code": "model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)",
        "explanation": "Rejects extra keys and type coercion; trims strings."
      },
      {
        "code": "topic: str = Field(min_length=1)",
        "explanation": "Requires a nonempty topic name."
      },
      {
        "code": "local: bool",
        "explanation": "Requires a true JSON boolean, not a string."
      }
    ],
    "interview": {
      "question": "How is this schema different from a type hint?",
      "answer": "Pydantic enforces the declared field types and constraints at runtime."
    }
  },
  "step:27": {
    "title": "Define a provider-neutral reply",
    "overview": "With structured data defined, create a response envelope that records provenance and measurements. A caller can distinguish local, API and fixture results without provider-specific code.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes the reply an immutable record."
      },
      {
        "code": "class Reply:",
        "explanation": "Names the shared reply envelope."
      },
      {
        "code": "backend: str",
        "explanation": "Identifies the selected backend."
      },
      {
        "code": "model: str",
        "explanation": "Records the configured model ID."
      },
      {
        "code": "mode: str",
        "explanation": "Distinguishes fixture from live execution."
      },
      {
        "code": "call_id: str",
        "explanation": "Identifies the invocation."
      },
      {
        "code": "text: str",
        "explanation": "Keeps the actual returned text."
      },
      {
        "code": "data: Topic | None",
        "explanation": "Holds validated structured data when requested."
      }
    ],
    "interview": {
      "question": "Why keep backend and mode as separate fields?",
      "answer": "A fixture can exercise either backend selection without calling a real provider."
    }
  },
  "step:28": {
    "title": "Preserve usage and elapsed time",
    "overview": "Finish the response envelope with optional token counts and actual elapsed duration. Unknown usage remains None instead of inventing numbers for local providers or fixtures.",
    "lines": [
      {
        "code": "usage: dict[str, int] | None",
        "explanation": "Preserves available input and output token counts."
      },
      {
        "code": "elapsed_ms: float",
        "explanation": "Records the measured invocation duration in milliseconds."
      }
    ],
    "interview": {
      "question": "What does None mean for usage?",
      "answer": "The model response did not supply the relevant token counts."
    }
  },
  "step:29": {
    "title": "Add a deterministic fixture client",
    "overview": "The reply contract is ready. Define a fixture client that returns scripted responses without contacting Ollama or OpenAI; its failures make error paths reproducible in tests.",
    "lines": [
      {
        "code": "class FixtureClient:",
        "explanation": "Defines a local test client."
      },
      {
        "code": "def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:",
        "explanation": "Implements the common invoke method."
      },
      {
        "code": "prompt = messages[-1][1]",
        "explanation": "Reads the final user message content."
      },
      {
        "code": "if prompt == \"unavailable\":",
        "explanation": "Selects a simulated connection failure."
      },
      {
        "code": "raise ConnectionError(\"fixture server unavailable\")",
        "explanation": "Raises a synthetic connection exception."
      },
      {
        "code": "if prompt == \"malformed\":",
        "explanation": "Selects an intentionally invalid response."
      },
      {
        "code": "return AIMessage(content=\"not-json\")",
        "explanation": "Returns non-JSON model text."
      }
    ],
    "interview": {
      "question": "Does the fixture generate language model answers?",
      "answer": "No. It returns predefined values and errors without any model or network."
    }
  },
  "step:30": {
    "title": "Return fixture text and structured JSON",
    "overview": "The fixture already handles simulated errors. Add empty output, valid JSON and a plain reply so we can exercise normal and malformed results with no external calls.",
    "lines": [
      {
        "code": "if prompt == \"empty\":",
        "explanation": "Selects a blank response example."
      },
      {
        "code": "return AIMessage(content=\" \")",
        "explanation": "Returns a whitespace-only message."
      },
      {
        "code": "if \"JSON\" in messages[0][1]:",
        "explanation": "Detects the fixed structured instruction."
      },
      {
        "code": "return AIMessage(content='{\"topic\":\"Ollama\",\"local\":true}')",
        "explanation": "Returns a known JSON object as text."
      },
      {
        "code": "return AIMessage(content=\"Ollama runs models on your machine.\")",
        "explanation": "Returns a fixed plain-language response."
      }
    ],
    "interview": {
      "question": "Why do fixture responses need explicit labels?",
      "answer": "They are scripted test data, not evidence of real model behavior."
    }
  },
  "step:31": {
    "title": "Connect the adapter to its chosen client",
    "overview": "The fixture and real integrations share the same method signature. Create an adapter that stores the validated settings, client instance and execution mode without changing the model.",
    "lines": [
      {
        "code": "@dataclass",
        "explanation": "Creates a data container for adapter state."
      },
      {
        "code": "class Adapter:",
        "explanation": "Names the public adapter class."
      },
      {
        "code": "settings: Settings",
        "explanation": "Stores validated backend selection."
      },
      {
        "code": "client: ChatClient",
        "explanation": "Stores any compatible chat client."
      },
      {
        "code": "mode: str",
        "explanation": "Records whether the client is live or scripted."
      }
    ],
    "interview": {
      "question": "Can the adapter work with a fixture and a real provider?",
      "answer": "Yes, both expose the same invoke method."
    }
  },
  "step:32": {
    "title": "Validate the prompt and build role messages",
    "overview": "Before sending a model request, trim the input and reject blank text. Choose a fixed instruction based on the requested output shape; keep user text separate.",
    "lines": [
      {
        "code": "def ask(self, prompt: str, structured: bool = False) -> Reply:",
        "explanation": "Defines the typed request method."
      },
      {
        "code": "prompt = prompt.strip()",
        "explanation": "Removes whitespace surrounding the user input."
      },
      {
        "code": "if not prompt:",
        "explanation": "Checks for a missing question."
      },
      {
        "code": "raise BackendError(\"empty_prompt\", \"Prompt cannot be empty.\")",
        "explanation": "Rejects blank prompts before any model call."
      },
      {
        "code": "instruction = \"Answer briefly.\"",
        "explanation": "Sets a short plain text instruction."
      },
      {
        "code": "if structured:",
        "explanation": "Checks whether structured output is requested."
      },
      {
        "code": "instruction = \"Return only JSON with topic (nonempty string) and local (boolean).\"",
        "explanation": "Uses a fixed JSON instruction for structured output."
      }
    ],
    "interview": {
      "question": "Why keep user input separate from system instructions?",
      "answer": "It avoids accidentally turning user text into higher-priority instructions."
    }
  },
  "step:33": {
    "title": "Invoke under a tracing-disabled boundary",
    "overview": "The prompt is valid and the instruction is fixed. Build ordered messages, measure the invocation and turn provider exceptions into a safe error without exposing details.",
    "lines": [
      {
        "code": "messages = [(\"system\", instruction), (\"human\", prompt)]",
        "explanation": "Keeps system and user roles separate."
      },
      {
        "code": "start = perf_counter()",
        "explanation": "Records when the invocation starts."
      },
      {
        "code": "call_id = str(uuid4())",
        "explanation": "Creates a unique invocation ID."
      },
      {
        "code": "try:",
        "explanation": "Begins the controlled provider boundary."
      },
      {
        "code": "with tracing_context(enabled=False):",
        "explanation": "Disables LangSmith traces for this request."
      },
      {
        "code": "message = self.client.invoke(messages)",
        "explanation": "Calls the selected provider exactly once."
      },
      {
        "code": "except Exception:",
        "explanation": "Catches failures from the provider boundary."
      },
      {
        "code": "raise BackendError(\"request_failed\", \"Model request failed; check the selected backend.\") from None",
        "explanation": "Raises a safe message without leaking provider details."
      }
    ],
    "interview": {
      "question": "If the local request fails, does the adapter try OpenAI?",
      "answer": "No. Failure returns a controlled error; no alternate provider is selected."
    }
  },
  "step:34": {
    "title": "Reject non-text and malformed structured output",
    "overview": "The provider returned a message, but that does not guarantee usable content. Check that it contains text and validate JSON against Topic when the caller requests it.",
    "lines": [
      {
        "code": "if not isinstance(message.content, str) or not message.content.strip():",
        "explanation": "Checks that the content is nonblank text."
      },
      {
        "code": "raise BackendError(\"empty_output\", \"Model returned no usable text.\")",
        "explanation": "Raises a controlled response error."
      },
      {
        "code": "data = None",
        "explanation": "Starts without structured data."
      },
      {
        "code": "if structured:",
        "explanation": "Checks whether schema validation is needed."
      },
      {
        "code": "try:",
        "explanation": "Begins the parsing error boundary."
      },
      {
        "code": "data = Topic.model_validate_json(message.content)",
        "explanation": "Parses and validates the JSON object."
      },
      {
        "code": "except ValidationError:",
        "explanation": "Handles invalid JSON and schema violations."
      },
      {
        "code": "raise BackendError(\"invalid_output\", \"Model output did not match Topic.\") from None",
        "explanation": "Returns a safe invalid-output error."
      }
    ],
    "interview": {
      "question": "Does valid JSON always satisfy a schema?",
      "answer": "No. Its fields must also match required names, types and constraints."
    }
  },
  "step:35": {
    "title": "Return measured provenance and usage",
    "overview": "After text and any structured data pass validation, preserve available counts and measured duration. Return the same typed reply regardless of which provider produced the message.",
    "lines": [
      {
        "code": "usage = message.usage_metadata",
        "explanation": "Reads optional model-supplied token metadata."
      },
      {
        "code": "counts = {k: usage[k] for k in (\"input_tokens\", \"output_tokens\")} if usage else None",
        "explanation": "Keeps the two counts only when usage is available."
      },
      {
        "code": "return Reply(",
        "explanation": "Constructs the common reply envelope."
      },
      {
        "code": "self.settings.backend, self.settings.model, self.mode, call_id,",
        "explanation": "Records selection, mode and request identifier."
      },
      {
        "code": "message.content, data, counts, (perf_counter() - start) * 1000,",
        "explanation": "Stores content, validated data, usage and measured duration."
      },
      {
        "code": ")",
        "explanation": "Finishes the reply construction."
      }
    ],
    "interview": {
      "question": "Why not calculate a guessed API cost from the fixture?",
      "answer": "Fixture tokens and latency do not represent a real provider bill."
    }
  },
  "step:36": {
    "title": "Begin the backend factory",
    "overview": "The adapter can now invoke any compatible client. Create get_llm as the single factory entry point and read settings once before choosing a provider implementation.",
    "lines": [
      {
        "code": "def get_llm(*, fixture: bool = False) -> Adapter:",
        "explanation": "Defines the factory with an explicit fixture flag."
      },
      {
        "code": "settings = load_settings()",
        "explanation": "Validates the environment before selecting a client."
      },
      {
        "code": "if fixture:",
        "explanation": "Checks whether the caller requested fixtures."
      },
      {
        "code": "return Adapter(settings, FixtureClient(), \"fixture\")",
        "explanation": "Returns a scripted client clearly labeled fixture."
      }
    ],
    "interview": {
      "question": "Is fixture mode the default for get_llm?",
      "answer": "No. The default is the selected live backend; fixture mode must be explicitly requested."
    }
  },
  "step:37": {
    "title": "Instantiate the local ChatOllama model",
    "overview": "For live local mode, construct the actual LangChain Ollama client using a fixed loopback address. Set deterministic sampling, bound generation and avoid environment proxy routing.",
    "lines": [
      {
        "code": "with tracing_context(enabled=False):",
        "explanation": "Disables tracing during client construction."
      },
      {
        "code": "if settings.backend == \"local\":",
        "explanation": "Selects the local provider branch."
      },
      {
        "code": "client = ChatOllama(",
        "explanation": "Constructs the real Ollama chat wrapper."
      },
      {
        "code": "model=settings.model, temperature=0, num_predict=150,",
        "explanation": "Sets model, sampling and output token limit."
      },
      {
        "code": "base_url=\"http://127.0.0.1:11434\",",
        "explanation": "Targets only the local daemon address."
      },
      {
        "code": "client_kwargs={\"timeout\": 30, \"trust_env\": False},",
        "explanation": "Bounds HTTP wait time and ignores environment proxies."
      },
      {
        "code": ")",
        "explanation": "Closes the local client configuration."
      }
    ],
    "interview": {
      "question": "Why use 127.0.0.1 instead of a remote host?",
      "answer": "It restricts this local path to a daemon on the same machine."
    }
  },
  "step:38": {
    "title": "Instantiate OpenAI only for the explicit API branch",
    "overview": "The other branch is reachable only after API settings are validated. Construct a provider client with bounded output, a timeout and no automatic retry, then return the adapter.",
    "lines": [
      {
        "code": "else:",
        "explanation": "Handles the explicit API backend alternative."
      },
      {
        "code": "client = ChatOpenAI(",
        "explanation": "Constructs the OpenAI chat wrapper."
      },
      {
        "code": "model=settings.model, api_key=settings.api_key,",
        "explanation": "Uses the chosen model and secret without printing them."
      },
      {
        "code": "base_url=\"https://api.openai.com/v1\", temperature=0,",
        "explanation": "Pins the provider endpoint and low sampling temperature."
      },
      {
        "code": "max_tokens=150, max_retries=0, timeout=30,",
        "explanation": "Bounds output, disables retry and sets a timeout."
      },
      {
        "code": ")",
        "explanation": "Completes the API client configuration."
      },
      {
        "code": "return Adapter(settings, client, \"live\")",
        "explanation": "Returns the chosen client with live provenance."
      }
    ],
    "interview": {
      "question": "Why is max_retries set to zero?",
      "answer": "It prevents this introductory adapter from silently issuing repeated API requests."
    }
  },
  "file:src/switchable_llm/cli.py": {
    "title": "Create the installed CLI module",
    "overview": "The backend factory and reply contracts are ready. Build a thin terminal interface around them so learners can exercise either backend and inspect the result selection.",
    "lines": [
      {
        "code": "touch src/switchable_llm/cli.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Why not put provider logic directly inside the CLI?",
      "answer": "Other Python callers and tests need the same reusable backend interface."
    }
  },
  "step:40": {
    "title": "Import CLI tools and adapter factory",
    "overview": "Start by importing the standard command parser and stderr support. Reuse the factory and controlled error from our other modules rather than creating a second request implementation.",
    "lines": [
      {
        "code": "import argparse",
        "explanation": "Imports the command-line argument parser."
      },
      {
        "code": "import sys",
        "explanation": "Provides access to the standard error stream."
      },
      {
        "code": "from .adapter import get_llm",
        "explanation": "Imports our single backend selection factory."
      },
      {
        "code": "from .config import BackendError",
        "explanation": "Imports the stable controlled exception class."
      }
    ],
    "interview": {
      "question": "Which module handles backend creation?",
      "answer": "The adapter module, through get_llm."
    }
  },
  "step:41": {
    "title": "Declare prompt and demonstration flags",
    "overview": "With the CLI tools imported, describe the values accepted from the terminal. The fixture switch is explicit, and structured output is independent from which backend is selected.",
    "lines": [
      {
        "code": "def main() -> int:",
        "explanation": "Defines the installed command entry point."
      },
      {
        "code": "parser = argparse.ArgumentParser(description=\"Ask a local or explicit API chat model.\")",
        "explanation": "Creates the argument parser and help description."
      },
      {
        "code": "parser.add_argument(\"prompt\")",
        "explanation": "Requires a user prompt argument."
      },
      {
        "code": "parser.add_argument(\"--structured\", action=\"store_true\")",
        "explanation": "Enables schema-validated JSON when requested."
      },
      {
        "code": "parser.add_argument(\"--fixture\", action=\"store_true\")",
        "explanation": "Enables a deterministic demonstration when requested."
      },
      {
        "code": "args = parser.parse_args()",
        "explanation": "Parses the command line into named values."
      }
    ],
    "interview": {
      "question": "Does --structured select the provider?",
      "answer": "No. It changes the requested output format; MODEL_BACKEND selects the provider."
    }
  },
  "step:42": {
    "title": "Handle model errors without tracebacks",
    "overview": "Now use the parsed flags to create the selected adapter and ask the question. Print controlled errors to stderr and return a nonzero exit status on failure.",
    "lines": [
      {
        "code": "try:",
        "explanation": "Starts the controlled CLI error boundary."
      },
      {
        "code": "reply = get_llm(fixture=args.fixture).ask(args.prompt, args.structured)",
        "explanation": "Creates the adapter and requests the chosen reply."
      },
      {
        "code": "except BackendError as error:",
        "explanation": "Handles a known configuration or model error."
      },
      {
        "code": "print(f\"Error [{error.code}]: {error}\", file=sys.stderr)",
        "explanation": "Prints safe guidance to the error stream."
      },
      {
        "code": "return 1",
        "explanation": "Reports command failure with exit status one."
      }
    ],
    "interview": {
      "question": "How does a shell recognize command failure?",
      "answer": "A nonzero process exit status indicates that the command failed."
    }
  },
  "step:43": {
    "title": "Print the selected backend and result",
    "overview": "When invocation succeeds, clearly show the selected backend and execution mode before displaying data. Print validated JSON if available, otherwise the provider text; never print credentials.",
    "lines": [
      {
        "code": "print(f\"Backend: {reply.backend} | Model: {reply.model} | Mode: {reply.mode}\")",
        "explanation": "Displays explicit backend, model and provenance."
      },
      {
        "code": "print(reply.data.model_dump_json() if reply.data else reply.text)",
        "explanation": "Prints typed JSON or plain response text."
      },
      {
        "code": "return 0",
        "explanation": "Reports successful command completion."
      }
    ],
    "interview": {
      "question": "What tells the learner whether a response was scripted?",
      "answer": "The Mode field explicitly states fixture or live."
    }
  },
  "file:tests/test_adapter.py": {
    "title": "Create the backend contract tests",
    "overview": "The installed command has a complete path from input to response. Now create a separate test module to verify configuration, provider wiring, schema validation and failure handling.",
    "lines": [
      {
        "code": "touch tests/test_adapter.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Why test failure cases as well as success?",
      "answer": "Failure tests confirm the app does not silently leak data or accept bad output."
    }
  },
  "step:45": {
    "title": "Import test helpers and the adapter module",
    "overview": "We will call the public adapter directly, then use transport fixtures to exercise real SDK serialization safely. Import pytest, HTTP request fixtures and shared application interfaces.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Decodes captured HTTP request payloads."
      },
      {
        "code": "import httpx",
        "explanation": "Provides in-memory HTTP transport for SDK calls."
      },
      {
        "code": "import pytest",
        "explanation": "Imports automated test and fixture tools."
      },
      {
        "code": "from langchain_core.messages import AIMessage",
        "explanation": "Creates compatible model responses for test cases."
      },
      {
        "code": "from switchable_llm import adapter",
        "explanation": "Imports the module containing the factory."
      },
      {
        "code": "from switchable_llm.config import BackendError, load_settings",
        "explanation": "Imports validated settings and controlled errors."
      }
    ],
    "interview": {
      "question": "What is an HTTP mock transport?",
      "answer": "It handles requests in memory and returns scripted responses without contacting a server."
    }
  },
  "step:46": {
    "title": "Isolate environment configuration in every test",
    "overview": "Configuration is read from the process environment, so tests must not inherit a developer key or backend choice. Use an automatic fixture to clear our settings.",
    "lines": [
      {
        "code": "@pytest.fixture(autouse=True)",
        "explanation": "Runs the fixture before each test automatically."
      },
      {
        "code": "def clean_environment(monkeypatch):",
        "explanation": "Receives pytest’s temporary environment mutation tool."
      },
      {
        "code": "for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):",
        "explanation": "Iterates over the three application settings."
      },
      {
        "code": "monkeypatch.delenv(key, raising=False)",
        "explanation": "Removes each value even if it was already absent."
      }
    ],
    "interview": {
      "question": "Why use monkeypatch to clear variables?",
      "answer": "It restores environment changes after the test and avoids depending on private machine configuration."
    }
  },
  "step:47": {
    "title": "Test default local and reject invalid backend",
    "overview": "Start with the safest configuration rule. Verify the model ID and local selection without calling a service, and reject an unsupported selector before any client is constructed.",
    "lines": [
      {
        "code": "def test_default_local():",
        "explanation": "Defines the default configuration test."
      },
      {
        "code": "assert load_settings().backend == \"local\"",
        "explanation": "Checks that an unset backend is local."
      },
      {
        "code": "assert load_settings().model == \"llama3.1:8b\"",
        "explanation": "Checks the required default model ID."
      },
      {
        "code": "def test_invalid_backend(monkeypatch):",
        "explanation": "Defines a bad-backend test."
      },
      {
        "code": "monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")",
        "explanation": "Sets an unsupported selection temporarily."
      },
      {
        "code": "with pytest.raises(BackendError, match=\"Choose local or api\"):",
        "explanation": "Expects the controlled configuration exception."
      },
      {
        "code": "load_settings()",
        "explanation": "Runs configuration validation."
      }
    ],
    "interview": {
      "question": "What does the default test establish?",
      "answer": "No configured selector is needed for the local branch."
    }
  },
  "step:48": {
    "title": "Test the missing API configuration gate",
    "overview": "Explicit API mode must not fall back to a guessed model or attempt to charge an account without credentials. Confirm that the configuration gate fails before client creation.",
    "lines": [
      {
        "code": "def test_missing_api_credentials(monkeypatch):",
        "explanation": "Defines a missing-credentials test."
      },
      {
        "code": "monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")",
        "explanation": "Explicitly selects the API backend."
      },
      {
        "code": "with pytest.raises(BackendError) as caught:",
        "explanation": "Captures the expected controlled exception."
      },
      {
        "code": "adapter.get_llm()",
        "explanation": "Attempts adapter creation without API settings."
      },
      {
        "code": "assert caught.value.code == \"missing_config\"",
        "explanation": "Checks the stable error code."
      }
    ],
    "interview": {
      "question": "Why should missing API configuration fail early?",
      "answer": "It prevents a request using an unintended account or model."
    }
  },
  "step:49": {
    "title": "Test fixture text with unknown token counts",
    "overview": "Next inspect a successful fixture invocation using the normal factory. The response should preserve the selected local backend, the fixture provenance and unknown provider token metadata.",
    "lines": [
      {
        "code": "def test_fixture_text():",
        "explanation": "Defines the plain text fixture test."
      },
      {
        "code": "reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")",
        "explanation": "Uses the public factory to ask a question."
      },
      {
        "code": "assert reply.backend == \"local\" and reply.mode == \"fixture\"",
        "explanation": "Checks selection and fixture provenance."
      },
      {
        "code": "assert reply.text == \"Ollama runs models on your machine.\"",
        "explanation": "Checks the scripted response text."
      },
      {
        "code": "assert reply.usage is None and reply.elapsed_ms >= 0",
        "explanation": "Checks unknown usage and measured nonnegative time."
      },
      {
        "code": "assert reply.call_id",
        "explanation": "Checks that the response includes an invocation identifier."
      }
    ],
    "interview": {
      "question": "Why is usage None for this fixture?",
      "answer": "The scripted client did not provide any real token counts."
    }
  },
  "step:50": {
    "title": "Test the tiny structured reply",
    "overview": "After checking plain text, request a typed response using the same client. Verify that validation produces a Topic object and preserves the correct JSON field types.",
    "lines": [
      {
        "code": "def test_structured_fixture():",
        "explanation": "Defines the structured fixture test."
      },
      {
        "code": "reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)",
        "explanation": "Requests structured output from the adapter."
      },
      {
        "code": "assert isinstance(reply.data, adapter.Topic)",
        "explanation": "Checks the parsed object type."
      },
      {
        "code": "assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}",
        "explanation": "Checks the exact validated values."
      }
    ],
    "interview": {
      "question": "What does model_dump return?",
      "answer": "A dictionary of validated Pydantic model fields."
    }
  },
  "step:51": {
    "title": "Test explicit failures through the same adapter",
    "overview": "A reliable adapter needs predictable failure codes. Exercise connection failure, malformed JSON, empty output and blank prompt using fixtures so each failure can be reproduced without Ollama.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"prompt,structured,code\", [",
        "explanation": "Supplies multiple input and expected-error combinations."
      },
      {
        "code": "(\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),",
        "explanation": "Includes connection and malformed-response failures."
      },
      {
        "code": "(\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),",
        "explanation": "Includes empty-response and blank-prompt failures."
      },
      {
        "code": "])",
        "explanation": "Closes the parameter list."
      },
      {
        "code": "def test_controlled_failures(prompt, structured, code):",
        "explanation": "Defines one reusable parameterized test."
      },
      {
        "code": "with pytest.raises(BackendError) as caught:",
        "explanation": "Captures a controlled exception."
      },
      {
        "code": "adapter.get_llm(fixture=True).ask(prompt, structured)",
        "explanation": "Exercises the full adapter invocation path."
      },
      {
        "code": "assert caught.value.code == code",
        "explanation": "Checks the exact expected machine-readable error code."
      }
    ],
    "interview": {
      "question": "What does pytest parametrize do?",
      "answer": "It runs the same test with each supplied input combination."
    }
  },
  "step:52": {
    "title": "Reject wrong JSON types instead of coercing them",
    "overview": "Malformed JSON is one problem, but a valid JSON object can still have incorrect types. Test a custom client that returns a string instead of a boolean.",
    "lines": [
      {
        "code": "def test_strict_schema(monkeypatch):",
        "explanation": "Defines a wrong-type response test."
      },
      {
        "code": "llm = adapter.get_llm(fixture=True)",
        "explanation": "Creates a fixture-backed adapter."
      },
      {
        "code": "monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))",
        "explanation": "Replaces the fixture response with invalid field types."
      },
      {
        "code": "with pytest.raises(BackendError) as caught:",
        "explanation": "Captures the controlled schema error."
      },
      {
        "code": "llm.ask(\"classify\", True)",
        "explanation": "Requests strict structured data."
      },
      {
        "code": "assert caught.value.code == \"invalid_output\"",
        "explanation": "Checks that the invalid schema is rejected."
      }
    ],
    "interview": {
      "question": "Why reject the string \"true\" as a boolean?",
      "answer": "Strict validation ensures downstream callers receive the actual declared data type."
    }
  },
  "step:53": {
    "title": "Verify blank prompt never invokes the client",
    "overview": "A blank prompt should fail before any model invocation. Replace the client with a function that fails the test if called, then assert the validation error.",
    "lines": [
      {
        "code": "def test_blank_prompt_no_call(monkeypatch):",
        "explanation": "Defines a no-call validation test."
      },
      {
        "code": "llm = adapter.get_llm(fixture=True)",
        "explanation": "Creates a compatible fixture adapter."
      },
      {
        "code": "monkeypatch.setattr(llm.client, \"invoke\", lambda _: pytest.fail(\"Unexpected call\"))",
        "explanation": "Installs a client that fails if invoked."
      },
      {
        "code": "with pytest.raises(BackendError, match=\"Prompt cannot be empty\"):",
        "explanation": "Expects the blank prompt exception."
      },
      {
        "code": "llm.ask(\"   \")",
        "explanation": "Submits a whitespace-only user message."
      }
    ],
    "interview": {
      "question": "How can a test prove a client was never called?",
      "answer": "Replace the client method with a function that fails if executed."
    }
  },
  "step:54": {
    "title": "Test explicit API fixture selection",
    "overview": "The previous checks selected the default local backend. Exercise the alternate configuration with a deliberately fake key and explicit fixture flag; the external SDK must remain unused.",
    "lines": [
      {
        "code": "def test_api_fixture(monkeypatch):",
        "explanation": "Defines API selection without network."
      },
      {
        "code": "monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")",
        "explanation": "Selects the API backend explicitly."
      },
      {
        "code": "monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")",
        "explanation": "Supplies a non-real model ID."
      },
      {
        "code": "monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")",
        "explanation": "Supplies a non-secret fixture value."
      },
      {
        "code": "monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API client\"))",
        "explanation": "Fails immediately if an API client is constructed."
      },
      {
        "code": "reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")",
        "explanation": "Calls the fixture-backed public adapter."
      },
      {
        "code": "assert (reply.backend, reply.model, reply.mode) == (\"api\", \"fixture-model\", \"fixture\")",
        "explanation": "Checks the selected backend, model and fixture mode."
      }
    ],
    "interview": {
      "question": "Why supply a fake value only in fixture mode?",
      "answer": "It checks the configuration pathway without using an actual credential or provider."
    }
  },
  "step:55": {
    "title": "Capture the actual Ollama SDK request",
    "overview": "Fixtures verify adapter logic; the next test also exercises the real ChatOllama client. Use an in-memory HTTP handler to check the local URL and serialized request.",
    "lines": [
      {
        "code": "def test_ollama_sdk_wire(monkeypatch):",
        "explanation": "Defines the local SDK wire contract test."
      },
      {
        "code": "original = adapter.ChatOllama",
        "explanation": "Keeps a reference to the actual class."
      },
      {
        "code": "def handler(request):",
        "explanation": "Defines the in-memory HTTP handler."
      },
      {
        "code": "assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"",
        "explanation": "Checks the fixed loopback chat endpoint."
      },
      {
        "code": "payload = json.loads(request.content)",
        "explanation": "Parses the real SDK request body."
      },
      {
        "code": "assert payload[\"model\"] == \"llama3.1:8b\"",
        "explanation": "Checks the selected local model."
      },
      {
        "code": "assert payload[\"options\"][\"temperature\"] == 0",
        "explanation": "Checks deterministic sampling configuration."
      },
      {
        "code": "assert payload[\"options\"][\"num_predict\"] == 150",
        "explanation": "Checks the output token limit."
      }
    ],
    "interview": {
      "question": "Does this test contact a real Ollama daemon?",
      "answer": "No. The SDK receives an in-memory HTTP response from a mock transport."
    }
  },
  "step:56": {
    "title": "Supply an Ollama protocol fixture and verify it",
    "overview": "The handler now inspects real SDK request data. Return a small Ollama-shaped response, inject the handler into the actual client and check the normalized assistant result.",
    "lines": [
      {
        "code": "assert payload[\"messages\"][-1][\"content\"] == \"wire check\"",
        "explanation": "Checks the final user message."
      },
      {
        "code": "return httpx.Response(200, json={",
        "explanation": "Starts a synthetic successful HTTP response."
      },
      {
        "code": "\"model\": \"llama3.1:8b\", \"message\": {\"role\": \"assistant\", \"content\": \"Wire fixture\"},",
        "explanation": "Supplies the model and assistant content."
      },
      {
        "code": "\"done\": True, \"prompt_eval_count\": 4, \"eval_count\": 2,",
        "explanation": "Marks completion and supplies synthetic usage counts."
      },
      {
        "code": "})",
        "explanation": "Closes the HTTP response."
      },
      {
        "code": "def factory(**kwargs):",
        "explanation": "Defines a wrapper around the real provider constructor."
      },
      {
        "code": "kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)",
        "explanation": "Injects a transport that never contacts a socket."
      },
      {
        "code": "return original(**kwargs)",
        "explanation": "Constructs the actual ChatOllama instance."
      }
    ],
    "interview": {
      "question": "What does injecting transport replace?",
      "answer": "It replaces real HTTP delivery while preserving the SDK request and response conversion."
    }
  },
  "step:57": {
    "title": "Assert local SDK reply and forbid API fallback",
    "overview": "Now replace just the Ollama constructor with the transport wrapper. Assert the real adapter extracts the response and usage, while forbidding construction of an API client.",
    "lines": [
      {
        "code": "monkeypatch.setattr(adapter, \"ChatOllama\", factory)",
        "explanation": "Uses the real SDK with the mocked transport."
      },
      {
        "code": "monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API\"))",
        "explanation": "Prohibits automatic external-client selection."
      },
      {
        "code": "reply = adapter.get_llm().ask(\"wire check\")",
        "explanation": "Runs the default non-fixture factory path."
      },
      {
        "code": "assert reply.text == \"Wire fixture\" and reply.mode == \"live\"",
        "explanation": "Checks normalized text and adapter mode."
      },
      {
        "code": "assert reply.usage == {\"input_tokens\": 4, \"output_tokens\": 2}",
        "explanation": "Checks the synthetic counts decoded from the SDK protocol."
      }
    ],
    "interview": {
      "question": "Why does this test still show mode live?",
      "answer": "The adapter uses its real SDK path; only HTTP delivery is intercepted in this test."
    }
  },
  "step:58": {
    "title": "Simulate an Ollama connection refusal",
    "overview": "A local daemon may be unavailable in practice. Use the real SDK with an HTTP transport that raises a connection error; verify failure never constructs another provider.",
    "lines": [
      {
        "code": "def test_ollama_connection_failure(monkeypatch):",
        "explanation": "Defines a real SDK connection-path test."
      },
      {
        "code": "original = adapter.ChatOllama",
        "explanation": "Retains the real Ollama class."
      },
      {
        "code": "def fail(request):",
        "explanation": "Defines the failing transport handler."
      },
      {
        "code": "raise httpx.ConnectError(\"fixture connection refused\", request=request)",
        "explanation": "Raises a synthetic HTTP connection failure."
      },
      {
        "code": "def factory(**kwargs):",
        "explanation": "Defines the constructor wrapper."
      },
      {
        "code": "kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(fail)",
        "explanation": "Injects the failing transport."
      },
      {
        "code": "return original(**kwargs)",
        "explanation": "Creates the real local SDK client."
      }
    ],
    "interview": {
      "question": "Why simulate connection refusal at HTTP level?",
      "answer": "It verifies SDK error propagation without requiring a running or stopped service."
    }
  },
  "step:59": {
    "title": "Confirm failure closes without external requests",
    "overview": "The failing transport is ready. Block the OpenAI constructor, trigger the real local SDK path and confirm the adapter returns its stable controlled request failure.",
    "lines": [
      {
        "code": "monkeypatch.setattr(adapter, \"ChatOllama\", factory)",
        "explanation": "Routes local SDK calls into the failing transport."
      },
      {
        "code": "monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API\"))",
        "explanation": "Fails if an external client is constructed."
      },
      {
        "code": "with pytest.raises(BackendError) as caught:",
        "explanation": "Captures the controlled provider exception."
      },
      {
        "code": "adapter.get_llm().ask(\"wire check\")",
        "explanation": "Triggers the local request path."
      },
      {
        "code": "assert caught.value.code == \"request_failed\"",
        "explanation": "Checks the mapped request-failure code."
      }
    ],
    "interview": {
      "question": "What proves the local failure does not switch providers?",
      "answer": "The alternate constructor would fail the test if called."
    }
  },
  "step:60": {
    "title": "Test explicit OpenAI SDK request configuration",
    "overview": "We also want confidence in the API adapter without spending money. Use a second mock HTTP transport and inspect the model, request cap and explicit provider endpoint.",
    "lines": [
      {
        "code": "def test_openai_sdk_wire(monkeypatch):",
        "explanation": "Defines the real OpenAI SDK wire contract test."
      },
      {
        "code": "monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")",
        "explanation": "Explicitly selects the API backend."
      },
      {
        "code": "monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")",
        "explanation": "Sets a deliberately fake model ID."
      },
      {
        "code": "monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")",
        "explanation": "Sets a non-secret fixture credential."
      },
      {
        "code": "original = adapter.ChatOpenAI",
        "explanation": "Keeps the actual OpenAI class."
      },
      {
        "code": "def handler(request):",
        "explanation": "Defines an in-memory request handler."
      },
      {
        "code": "assert str(request.url) == \"https://api.openai.com/v1/chat/completions\"",
        "explanation": "Checks the exact provider chat endpoint."
      },
      {
        "code": "payload = json.loads(request.content)",
        "explanation": "Parses the provider request payload."
      }
    ],
    "interview": {
      "question": "Do these API tests incur provider fees?",
      "answer": "No. All HTTP requests are intercepted in memory."
    }
  },
  "step:61": {
    "title": "Return a scripted provider response",
    "overview": "After verifying the endpoint, check model selection and output limits. Provide a minimal chat-completion response in the expected provider format so the actual SDK can decode it.",
    "lines": [
      {
        "code": "assert payload[\"model\"] == \"fixture-model\"",
        "explanation": "Checks the selected model ID."
      },
      {
        "code": "assert payload[\"max_completion_tokens\"] == 150",
        "explanation": "Checks the output token limit."
      },
      {
        "code": "assert payload[\"messages\"][-1][\"content\"] == \"wire check\"",
        "explanation": "Checks the user message content."
      },
      {
        "code": "return httpx.Response(200, json={",
        "explanation": "Begins the scripted HTTP response."
      },
      {
        "code": "\"id\": \"fixture\", \"object\": \"chat.completion\", \"created\": 0, \"model\": \"fixture-model\",",
        "explanation": "Supplies fake completion metadata."
      },
      {
        "code": "\"choices\": [{\"index\": 0, \"message\": {\"role\": \"assistant\", \"content\": \"API wire fixture\"}, \"finish_reason\": \"stop\"}],",
        "explanation": "Supplies one assistant choice and finish reason."
      },
      {
        "code": "\"usage\": {\"prompt_tokens\": 4, \"completion_tokens\": 2, \"total_tokens\": 6},",
        "explanation": "Supplies synthetic token counts for decoding."
      },
      {
        "code": "})",
        "explanation": "Closes the response body."
      }
    ],
    "interview": {
      "question": "Why use a realistic API response shape?",
      "answer": "It tests SDK decoding and our adapter contract rather than bypassing the SDK."
    }
  },
  "step:62": {
    "title": "Verify the API path without contacting OpenAI",
    "overview": "The response fixture is complete. Inject the mock transport into the actual API SDK and verify the factory selects API, extracts assistant text and preserves token metadata.",
    "lines": [
      {
        "code": "def factory(**kwargs):",
        "explanation": "Defines the real provider constructor wrapper."
      },
      {
        "code": "kwargs[\"http_client\"] = httpx.Client(transport=httpx.MockTransport(handler))",
        "explanation": "Injects the in-memory HTTP client."
      },
      {
        "code": "return original(**kwargs)",
        "explanation": "Constructs the actual ChatOpenAI class."
      },
      {
        "code": "monkeypatch.setattr(adapter, \"ChatOpenAI\", factory)",
        "explanation": "Replaces just the constructor for this test."
      },
      {
        "code": "reply = adapter.get_llm().ask(\"wire check\")",
        "explanation": "Invokes the explicit API branch."
      },
      {
        "code": "assert reply.backend == \"api\" and reply.text == \"API wire fixture\"",
        "explanation": "Checks selection and decoded assistant text."
      },
      {
        "code": "assert reply.usage == {\"input_tokens\": 4, \"output_tokens\": 2}",
        "explanation": "Checks normalized synthetic token metadata."
      }
    ],
    "interview": {
      "question": "What remains unverified despite the API wire test?",
      "answer": "Real credentials, available model behavior, latency, provider availability and billing."
    }
  },
  "step:63": {
    "title": "Inspect the authored files",
    "overview": "All source and test files now exist. Inspect the Python filenames without including generated caches or package metadata; compare the result with the replay explorer.",
    "lines": [
      {
        "code": "find src tests -type f -name \"*.py\" | sort",
        "explanation": "Lists Python source and test paths in alphabetical order."
      }
    ],
    "interview": {
      "question": "Why restrict find to Python files?",
      "answer": "It excludes generated caches and other unrelated files."
    }
  },
  "step:64": {
    "title": "Inspect the project metadata",
    "overview": "Before synchronizing dependencies, inspect the actual metadata we wrote. The dependency versions, source layout and console entry point must match our application and tests.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Displays the complete metadata file."
      }
    ],
    "interview": {
      "question": "What maps switchable-llm to a Python function?",
      "answer": "The project.scripts entry in pyproject.toml."
    }
  },
  "step:65": {
    "title": "Generate the dependency lockfile",
    "overview": "The metadata declares direct dependencies. Now generate a lockfile recording compatible transitive versions, so the SDKs and validation library can be installed reproducibly.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Resolves and records package versions for Python 3.12."
      }
    ],
    "interview": {
      "question": "Why commit uv.lock instead of manually typing it?",
      "answer": "It records the resolver’s exact dependency graph and must stay consistent with pyproject.toml."
    }
  },
  "step:66": {
    "title": "Install the locked environment",
    "overview": "With the lockfile available, synchronize the isolated environment. The initial installation may need package registry access, but the fixture tests will not contact model providers.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the exact locked dependency graph and project."
      }
    ],
    "interview": {
      "question": "What does --locked prevent during sync?",
      "answer": "It prevents silently changing a stale lockfile to satisfy different metadata."
    }
  },
  "step:67": {
    "title": "Inspect the environment and project",
    "overview": "The environment now contains our installed package and libraries. List hidden entries as well to see the generated virtual environment alongside the authored project files.",
    "lines": [
      {
        "code": "ls -a",
        "explanation": "Lists project directory entries including hidden files."
      }
    ],
    "interview": {
      "question": "What does the -a flag include?",
      "answer": "Hidden files and directories whose names start with a dot."
    }
  },
  "step:68": {
    "title": "Run the default local fixture",
    "overview": "The package is installed. Start with the explicit fixture flag and clear backend settings to prove local is the default without running a language model.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked switchable-llm --fixture \"What is Ollama?\"",
        "explanation": "Runs the installed CLI with the deterministic local fixture."
      }
    ],
    "interview": {
      "question": "What shows this example did not call Ollama?",
      "answer": "The command uses --fixture and the result explicitly says Mode: fixture."
    }
  },
  "step:69": {
    "title": "Request the tiny typed JSON response",
    "overview": "The text demonstration worked. Request the structured variant with the same fixture to show that the adapter returns JSON only after strict Topic schema validation.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked switchable-llm --fixture --structured \"What is Ollama?\"",
        "explanation": "Runs the fixture and prints schema-validated JSON."
      }
    ],
    "interview": {
      "question": "Why is local printed without quotation marks in the JSON?",
      "answer": "It is a JSON boolean, not a string."
    }
  },
  "step:70": {
    "title": "Switch to the API fixture explicitly",
    "overview": "Switch providers through configuration instead of editing code. Use a clearly fake credential and an explicit fixture flag so this demonstration cannot issue a billed request.",
    "lines": [
      {
        "code": "MODEL_BACKEND=api API_MODEL=fixture-model OPENAI_API_KEY=fixture-only uv run --locked switchable-llm --fixture \"What is Ollama?\"",
        "explanation": "Selects the API configuration while retaining the scripted client."
      }
    ],
    "interview": {
      "question": "Does changing MODEL_BACKEND require changing application source?",
      "answer": "No. The factory reads the environment and selects a client."
    }
  },
  "step:71": {
    "title": "Reject malformed model output",
    "overview": "A structured model can return a response that does not match our schema. Trigger the scripted malformed response and observe the controlled nonzero exit result.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked switchable-llm --fixture --structured malformed",
        "explanation": "Requests structured data from an intentionally malformed fixture."
      }
    ],
    "interview": {
      "question": "What should a caller do with invalid_output?",
      "answer": "Handle the failure rather than treating unvalidated model text as structured data."
    }
  },
  "step:72": {
    "title": "Handle a simulated unavailable local server",
    "overview": "A provider may be unavailable. Call the fixture that raises a connection exception and confirm that the user receives a controlled message instead of fallback.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked switchable-llm --fixture unavailable",
        "explanation": "Exercises the simulated local connection failure."
      }
    ],
    "interview": {
      "question": "Why is the error message deliberately generic?",
      "answer": "Raw provider exceptions may expose request details or credentials."
    }
  },
  "step:73": {
    "title": "Reject API selection without settings",
    "overview": "Explicit API mode still requires complete configuration before a client can be created. Remove both settings and observe that even the scripted API demonstration fails safely.",
    "lines": [
      {
        "code": "env -u API_MODEL -u OPENAI_API_KEY MODEL_BACKEND=api uv run --locked switchable-llm --fixture \"What is Ollama?\"",
        "explanation": "Selects API while removing the required model and credential."
      }
    ],
    "interview": {
      "question": "Can API selection silently reuse local configuration?",
      "answer": "No. It requires both an explicit API model and API key."
    }
  },
  "step:74": {
    "title": "Run the automated contract tests",
    "overview": "We exercised the installed CLI on success and failure paths. Run all automated checks, including actual SDK serialization over in-memory HTTP fixtures, before trying real services.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the pytest suite using the locked environment."
      }
    ],
    "interview": {
      "question": "What do the SDK transport tests verify?",
      "answer": "Provider request and response contracts without contacting the actual model service."
    }
  },
  "step:75": {
    "title": "Optional: start the local daemon",
    "overview": "The fixture and SDK contract tests passed without a model server. To try real local inference, start Ollama in another terminal if it is not running.",
    "lines": [
      {
        "code": "ollama serve",
        "explanation": "Starts the local Ollama service when needed."
      }
    ],
    "interview": {
      "question": "Why run the service in a separate terminal?",
      "answer": "It keeps the model server available while another shell runs the Python client."
    }
  },
  "step:76": {
    "title": "Optional: obtain the local model",
    "overview": "With a local Ollama daemon available, obtain the required model only if you have consent and enough storage. Model downloads need network access; later inference remains local.",
    "lines": [
      {
        "code": "ollama pull llama3.1:8b",
        "explanation": "Downloads the selected model to the local Ollama installation."
      }
    ],
    "interview": {
      "question": "Does local inference require downloading the model every time?",
      "answer": "No. After the model is installed, the local daemon can reuse it."
    }
  },
  "step:77": {
    "title": "Optional: ask the actual local model",
    "overview": "After installing the local model, omit the fixture flag to request genuine inference. This requires a running daemon; if unavailable, the controlled request_failed error remains.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked switchable-llm \"What is Ollama?\"",
        "explanation": "Uses the real local SDK rather than the scripted client."
      }
    ],
    "interview": {
      "question": "What remains to verify on your machine?",
      "answer": "Actual local model inference and whether its generated structured response satisfies our schema."
    }
  },
  "step:78": {
    "title": "Optional: request real structured output",
    "overview": "The real model might generate malformed JSON even with temperature zero. Request the structured output and inspect either validated data or the deliberate schema failure.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked switchable-llm --structured \"What is Ollama?\"",
        "explanation": "Requests strict schema validation from real local model text."
      }
    ],
    "interview": {
      "question": "Does temperature zero guarantee valid JSON?",
      "answer": "No. Validation is still required and the model may produce malformed output."
    }
  },
  "intro": {
    "title": "Introduction — one interface, two chat backends",
    "intro": "Build a Python chat adapter that selects a local Ollama model by default or an explicitly configured OpenAI API model. Learn how one get_llm() interface supports plain replies, strict JSON replies and clear errors without silently switching providers. The actual SDK request shapes are verified through in-memory transports, not real model inference.",
    "sections": [
      {
        "title": "What we build",
        "text": "A common Adapter with ask(), a validated Settings record and a typed Reply. Backend configuration chooses one client only; failures never fall back to OpenAI."
      },
      {
        "title": "What is local?",
        "text": "The Ollama SDK sends requests to the loopback daemon. Model downloads are a separate network action. Inference must be tested on a machine where Ollama and the selected model are installed."
      },
      {
        "title": "Prerequisites and limitations",
        "text": "Use Python 3.12, uv 0.13.15, Bash or Git Bash, and the D01-M01 CLI/validation, D01-M21 package layout and D01-M22 typed-record concepts. D01-M26 has now been implemented as a fixture-only message-control lesson; D01-M02 is still pending. This standalone project uses a small fixed message/schema contract and genuine SDK request controls instead of claiming upstream interface integration. Dependencies initially require registry access. Real local use requires Ollama running on 127.0.0.1:11434 with llama3.1:8b installed. External API use is optional and requires consent, a compatible model, a valid key and billing authorization. No live model inference has been verified. This browser is a static code replay."
      },
      {
        "title": "Learning roadmap",
        "text": "Set up a separate locked Python package. → Read and validate MODEL_BACKEND; local is the default. → Define a common chat client interface and tiny strict Topic schema. → Build the factory, deterministic fixture and safe request path. → Expose the installed CLI, verify SDK contracts and failure paths. → Try real local inference separately when Ollama is ready."
      },
      {
        "title": "Quick check",
        "text": "Why should an unavailable local model never automatically switch to an external API?"
      }
    ],
    "interview": {
      "question": "Why put two different model providers behind one adapter?",
      "answer": "Callers use the same request and response contract while configuration chooses the provider; provider-specific details stay isolated."
    }
  },
  "step:79": {
    "title": "Your finished switchable chat adapter",
    "overview": "The verified fixture runs and in-memory SDK checks demonstrate local default, explicit API selection and controlled errors; they do not establish actual model inference.",
    "lines": [],
    "interview": {
      "question": "What is the difference between a fixture success and real inference?",
      "answer": "A fixture verifies a scripted contract; real inference requires an actual available model and generates its own response."
    }
  },
  "step:80": {
    "title": "Learning and confidence checklist",
    "overview": "Review each ability independently before continuing to embeddings, routing and corrective retrieval. Return to the relevant step if you cannot explain the behavior without help.",
    "lines": [],
    "interview": {
      "question": "What should be tested before reusing this adapter in the next project?",
      "answer": "Real local model inference, downstream interface integration and the relevant structured-output behavior."
    },
    "review": true
  }
};
