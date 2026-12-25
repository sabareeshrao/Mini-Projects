window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the repository",
    "overview": "Start in the cloned Mini Projects repository so the new search package can install and directly reuse the earlier HTTP client through a local path.",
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
    "title": "Create the project directory",
    "overview": "Create a separate source directory for the web search application. Leave all existing lessons unchanged so the earlier client remains available as a reusable dependency.",
    "lines": [
      {
        "code": "mkdir -p ai-d01-m03-web-search-tool/project",
        "explanation": "Creates the new project and missing parent directories."
      }
    ],
    "interview": {
      "question": "Why create a separate directory?",
      "answer": "It keeps the new tool isolated from existing projects."
    }
  },
  "step:3": {
    "title": "Enter the source directory",
    "overview": "The new directory is ready. Enter it before creating files so the relative paths for package installation and source edits resolve within this project.",
    "lines": [
      {
        "code": "cd ai-d01-m03-web-search-tool/project",
        "explanation": "Changes to the new project directory."
      }
    ],
    "interview": {
      "question": "What does cd change?",
      "answer": "The working directory used by later commands."
    }
  },
  "step:4": {
    "title": "Check Python",
    "overview": "Check that the interpreter is from the Python 3.12 series used by the HTTP client prerequisite. The same version series supports both installed packages.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Prints the Python version."
      }
    ],
    "interview": {
      "question": "Which Python version series is used?",
      "answer": "Python 3.12."
    }
  },
  "step:5": {
    "title": "Check package tooling",
    "overview": "Confirm uv is available to resolve pinned packages and local source dependencies. This lets us run the new search tool without copying its prerequisite code.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Prints the uv version."
      }
    ],
    "interview": {
      "question": "What does uv manage?",
      "answer": "Packages, dependency locks, environments and command execution."
    }
  },
  "step:6": {
    "title": "Prepare the package folder",
    "overview": "Create an importable package directory following the previous Python project layout. The search contract, providers and command interface will each live in distinct modules.",
    "lines": [
      {
        "code": "mkdir -p src/web_search_tool",
        "explanation": "Creates the package directory."
      }
    ],
    "interview": {
      "question": "Why use a source layout?",
      "answer": "It separates importable code from tests and other project files."
    }
  },
  "step:7": {
    "title": "Prepare the tests folder",
    "overview": "The package directory exists. Create a separate test folder to exercise input validation, normalized records, provider request behavior and controlled error paths without external services.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the tests directory."
      }
    ],
    "interview": {
      "question": "What belongs in tests?",
      "answer": "Automated verification of application behavior."
    }
  },
  "step:8": {
    "title": "Inspect the workspace",
    "overview": "Before adding the package metadata, list the two newly prepared directories so it is clear where the production source and independent tests will be created.",
    "lines": [
      {
        "code": "ls",
        "explanation": "Lists the source and test folders."
      }
    ],
    "interview": {
      "question": "What does ls show?",
      "answer": "Directory entries in the current working directory."
    }
  },
  "file:pyproject.toml": {
    "title": "Create pyproject.toml",
    "overview": "The workspace is ready. Create the metadata file before declaring the installable tool, its console entry point, and its dependencies on the existing packages.",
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
    "title": "Pin the build backend",
    "overview": "Reuse the setuptools backend from the earlier modular Python project. Its pinned version gives the new search package the same reproducible source build mechanism.",
    "lines": [
      {
        "code": "[build-system]",
        "explanation": "Begins the build configuration."
      },
      {
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins the build dependency."
      },
      {
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects the setuptools backend."
      }
    ],
    "interview": {
      "question": "What does setuptools build?",
      "answer": "An installable Python package from its source and metadata."
    }
  },
  "step:11": {
    "title": "Declare the reusable dependencies",
    "overview": "Define the package and its supported interpreter version. HTTPX handles request objects, while the earlier HTTP client provides the existing JSON and error contract.",
    "lines": [
      {
        "code": "[project]",
        "explanation": "Starts project metadata."
      },
      {
        "code": "name = \"web-search-tool\"",
        "explanation": "Names the installable search package."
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
        "code": "dependencies = [\"httpx==0.28.1\", \"http-json-client==0.1.0\"]",
        "explanation": "Pins HTTPX and the prior client package."
      }
    ],
    "interview": {
      "question": "Why reuse http-json-client?",
      "answer": "It already implements HTTP requests, JSON decoding and classified traces."
    }
  },
  "step:12": {
    "title": "Expose the installed command",
    "overview": "Register a web-search command instead of requiring users to know module paths. Setuptools discovers the package source from the directory created during the workspace setup.",
    "lines": [
      {
        "code": "[project.scripts]",
        "explanation": "Starts console script settings."
      },
      {
        "code": "web-search = \"web_search_tool.cli:main\"",
        "explanation": "Maps web-search to the main function."
      },
      {
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Starts package discovery settings."
      },
      {
        "code": "where = [\"src\"]",
        "explanation": "Looks for packages under src."
      }
    ],
    "interview": {
      "question": "What is a console entry point?",
      "answer": "An installed command connected to a Python function."
    }
  },
  "step:13": {
    "title": "Connect the local source packages",
    "overview": "Connect both local prerequisites because the HTTP client itself depends on the typed source catalog. Pin pytest so the new search behavior can be checked consistently.",
    "lines": [
      {
        "code": "[tool.uv.sources]",
        "explanation": "Starts uv source mappings."
      },
      {
        "code": "http-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }",
        "explanation": "Installs the actual previous HTTP client."
      },
      {
        "code": "source-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }",
        "explanation": "Resolves its existing typed record dependency."
      },
      {
        "code": "[dependency-groups]",
        "explanation": "Starts the development dependency group."
      },
      {
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins the automated test tool."
      }
    ],
    "interview": {
      "question": "Why map the source catalog as well?",
      "answer": "It is a transitive dependency of the earlier HTTP client package."
    }
  },
  "step:14": {
    "title": "Read the dependency settings",
    "overview": "Read the completed package metadata to verify that the source paths, pinned versions and installed command are correct before creating the modules that import them.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Prints the metadata file."
      }
    ],
    "interview": {
      "question": "Why read the saved configuration?",
      "answer": "To check the package names and relative source paths before installation."
    }
  },
  "file:src/web_search_tool/__init__.py": {
    "title": "Create src/web_search_tool/__init__.py",
    "overview": "Create the package initializer now that metadata is complete. The initializer will expose the public package version without creating a client or sending any request.",
    "lines": [
      {
        "code": "touch src/web_search_tool/__init__.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create __init__.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:16": {
    "title": "Declare the package version",
    "overview": "Write the package version to match the project metadata. Other code can inspect the installed version without invoking a search or changing the provider configuration.",
    "lines": [
      {
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Sets the package version."
      }
    ],
    "interview": {
      "question": "What does __version__ identify?",
      "answer": "The installed package release."
    }
  },
  "file:src/web_search_tool/search.py": {
    "title": "Create src/web_search_tool/search.py",
    "overview": "The search package exists. Create a module for the provider independent data contract, URL checks and normalization rather than coupling the application to Tavily directly.",
    "lines": [
      {
        "code": "touch src/web_search_tool/search.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create search.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:18": {
    "title": "Import contract and validation tools",
    "overview": "Bring in the dataclass and protocol tools for a shared provider interface. Reuse the earlier Attempt and ClientError types so failure reports retain their established structure.",
    "lines": [
      {
        "code": "from dataclasses import dataclass",
        "explanation": "Imports the data record decorator."
      },
      {
        "code": "from typing import Protocol",
        "explanation": "Imports structural interface typing."
      },
      {
        "code": "from urllib.parse import urlsplit",
        "explanation": "Imports the URL parser."
      },
      {
        "code": "from http_json_client.client import Attempt, ClientError",
        "explanation": "Imports the previous trace and error types."
      }
    ],
    "interview": {
      "question": "What does Protocol describe?",
      "answer": "The behavior an object must provide to satisfy a typed interface."
    }
  },
  "step:19": {
    "title": "Define normalized search hits",
    "overview": "Define the three fields every search result must expose to the caller. An immutable record provides consistent output even when different providers use different field names.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes the record immutable."
      },
      {
        "code": "class SearchHit:",
        "explanation": "Defines the result record."
      },
      {
        "code": "title: str",
        "explanation": "Stores the result title."
      },
      {
        "code": "url: str",
        "explanation": "Stores the source URL."
      },
      {
        "code": "snippet: str",
        "explanation": "Stores the result snippet."
      }
    ],
    "interview": {
      "question": "Why normalize search results?",
      "answer": "Callers can consume the same record shape regardless of provider."
    }
  },
  "step:20": {
    "title": "Define a provider interface",
    "overview": "With the normalized output defined, declare the behavior expected from an injected provider. It fetches the raw search response and the existing client attempt trace.",
    "lines": [
      {
        "code": "class SearchProvider(Protocol):",
        "explanation": "Declares the structural provider interface."
      },
      {
        "code": "def fetch(self, query: str, limit: int) -> tuple[object, tuple[Attempt, ...]]: ...",
        "explanation": "Requires fetch to return decoded data and typed attempts."
      }
    ],
    "interview": {
      "question": "What makes this provider independent?",
      "answer": "Search depends on the fetch interface rather than a specific service."
    }
  },
  "step:21": {
    "title": "Parse URLs and reject invalid ports",
    "overview": "Before accepting a result, separate its URL into components and access the port to detect malformed values. Convert parser exceptions into a stable validation category.",
    "lines": [
      {
        "code": "def validate_url(value: str) -> None:",
        "explanation": "Defines the URL validation helper."
      },
      {
        "code": "try:",
        "explanation": "Begins parser error handling."
      },
      {
        "code": "parts = urlsplit(value)",
        "explanation": "Splits the URL into components."
      },
      {
        "code": "port = parts.port",
        "explanation": "Reads and validates the port."
      },
      {
        "code": "except ValueError:",
        "explanation": "Catches invalid URL component errors."
      },
      {
        "code": "raise ValueError(\"invalid_url\") from None",
        "explanation": "Raises a stable URL validation error."
      }
    ],
    "interview": {
      "question": "Why access parts.port explicitly?",
      "answer": "The URL parser can defer invalid-port detection until that property is read."
    }
  },
  "step:22": {
    "title": "Restrict result URLs",
    "overview": "After parsing succeeds, reject unsupported schemes, missing hosts, embedded credentials and ambiguous characters. This is a syntax gate only; it does not fetch or trust links.",
    "lines": [
      {
        "code": "if (parts.scheme not in (\"http\", \"https\") or not parts.hostname",
        "explanation": "Requires HTTP or HTTPS and a host."
      },
      {
        "code": "or parts.username is not None or parts.password is not None",
        "explanation": "Rejects credentials embedded in the URL."
      },
      {
        "code": "or any(c.isspace() or ord(c) < 32 or c == \"\\\\\" for c in value)",
        "explanation": "Rejects whitespace, controls and backslashes."
      },
      {
        "code": "or port == 0):",
        "explanation": "Rejects a zero port."
      },
      {
        "code": "raise ValueError(\"invalid_url\")",
        "explanation": "Raises the invalid URL category."
      }
    ],
    "interview": {
      "question": "Does this URL check prove a website is safe?",
      "answer": "No. It checks syntax constraints and does not visit or verify the website."
    }
  },
  "step:23": {
    "title": "Validate the response envelope",
    "overview": "A provider response must first contain a results array. Check the outer shape before reading individual records, and prepare the empty normalized list for successful responses.",
    "lines": [
      {
        "code": "def normalize(raw: object, limit: int) -> list[SearchHit]:",
        "explanation": "Defines the normalization function."
      },
      {
        "code": "if not isinstance(raw, dict) or not isinstance(raw.get(\"results\"), list):",
        "explanation": "Requires a JSON object containing a results list."
      },
      {
        "code": "raise ValueError(\"invalid_results\")",
        "explanation": "Rejects unexpected response shape."
      },
      {
        "code": "hits = []",
        "explanation": "Creates the output list."
      }
    ],
    "interview": {
      "question": "Why check the outer shape first?",
      "answer": "Incorrect response structure cannot be safely iterated as search records."
    }
  },
  "step:24": {
    "title": "Cap and validate selected records",
    "overview": "Even if a provider returns too many results, inspect only the requested prefix. Each selected record needs three nonblank strings before it can become a typed hit.",
    "lines": [
      {
        "code": "for item in raw[\"results\"][:limit]:",
        "explanation": "Iterates only the selected result prefix."
      },
      {
        "code": "if not isinstance(item, dict):",
        "explanation": "Requires each item to be a dictionary."
      },
      {
        "code": "raise ValueError(\"invalid_results\")",
        "explanation": "Rejects malformed result objects."
      },
      {
        "code": "fields = [item.get(key) for key in (\"title\", \"url\", \"content\")]",
        "explanation": "Extracts three provider fields."
      },
      {
        "code": "if not all(isinstance(value, str) and value.strip() for value in fields):",
        "explanation": "Checks every field is a nonblank string."
      },
      {
        "code": "raise ValueError(\"invalid_results\")",
        "explanation": "Rejects invalid result field values."
      }
    ],
    "interview": {
      "question": "Why enforce the cap locally?",
      "answer": "The provider might ignore max_results, so the application independently enforces its own limit."
    }
  },
  "step:25": {
    "title": "Convert to normalized output",
    "overview": "The selected fields are valid strings. Trim them, validate each URL, and construct a consistent SearchHit record with provider content renamed to snippet for callers.",
    "lines": [
      {
        "code": "title, url, snippet = (value.strip() for value in fields)",
        "explanation": "Trims and unpacks the three fields."
      },
      {
        "code": "validate_url(url)",
        "explanation": "Checks the selected URL."
      },
      {
        "code": "hits.append(SearchHit(title, url, snippet))",
        "explanation": "Adds an immutable typed hit."
      },
      {
        "code": "return hits",
        "explanation": "Returns the normalized list."
      }
    ],
    "interview": {
      "question": "What is the normalized snippet field derived from?",
      "answer": "The provider content string, trimmed of surrounding whitespace."
    }
  },
  "step:26": {
    "title": "Validate query and limit before fetching",
    "overview": "Expose the public search function with a default five result limit. Reject blank or oversized queries and invalid limits before contacting any provider or creating a request.",
    "lines": [
      {
        "code": "def search(query: str, provider: SearchProvider, limit: int = 5):",
        "explanation": "Declares the public search tool."
      },
      {
        "code": "if not isinstance(query, str) or not query.strip() or len(query.strip()) > 400:",
        "explanation": "Checks the query type, whitespace and length."
      },
      {
        "code": "raise ClientError(\"invalid_query\", [])",
        "explanation": "Rejects invalid queries without an attempt."
      },
      {
        "code": "if type(limit) is not int or not 1 <= limit <= 5:",
        "explanation": "Requires an integer between one and five."
      },
      {
        "code": "raise ClientError(\"invalid_limit\", [])",
        "explanation": "Rejects an invalid limit without an attempt."
      }
    ],
    "interview": {
      "question": "Why reject a Boolean limit?",
      "answer": "Python bool is related to int, but True is not an intentional numeric result count."
    }
  },
  "step:27": {
    "title": "Normalize or preserve the error trace",
    "overview": "Once validation passes, fetch through the injected provider and normalize the returned payload. Preserve the real HTTP attempt trace when the provider response violates application validation.",
    "lines": [
      {
        "code": "raw, trace = provider.fetch(query.strip(), limit)",
        "explanation": "Fetches decoded results and the actual attempt trace."
      },
      {
        "code": "try:",
        "explanation": "Starts result validation error handling."
      },
      {
        "code": "return normalize(raw, limit), trace",
        "explanation": "Returns normalized hits and their trace."
      },
      {
        "code": "except ValueError as exc:",
        "explanation": "Catches a normalization failure."
      },
      {
        "code": "raise ClientError(str(exc), list(trace)) from None",
        "explanation": "Reuses the existing error type while retaining attempts."
      }
    ],
    "interview": {
      "question": "Why can a 200 response still fail search?",
      "answer": "The HTTP request may succeed while the returned result schema or URL is invalid."
    }
  },
  "file:src/web_search_tool/providers.py": {
    "title": "Create src/web_search_tool/providers.py",
    "overview": "The provider independent contract is ready. Create the provider adapters module to implement deterministic local responses and an optional explicitly configured HTTP service using the earlier client.",
    "lines": [
      {
        "code": "touch src/web_search_tool/providers.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create providers.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:29": {
    "title": "Import the shared HTTP adapter",
    "overview": "Reuse HTTPX and the previously implemented request_json function rather than repeating transport logic. JSON decoding is needed only to inspect the synthetic request body in fixtures.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports JSON decoding for fixtures."
      },
      {
        "code": "import httpx",
        "explanation": "Imports HTTPX request and client types."
      },
      {
        "code": "from http_json_client.client import ClientError, request_json",
        "explanation": "Imports the prior request and error contract."
      }
    ],
    "interview": {
      "question": "Which function actually sends the request?",
      "answer": "The imported request_json function from D01-M23."
    }
  },
  "step:30": {
    "title": "Name deterministic search scenarios",
    "overview": "Define the exact query covered by the fake provider and the available fixture cases. These labels distinguish scripted training data from genuine external search results.",
    "lines": [
      {
        "code": "FIXTURE_QUERY = \"vector index\"",
        "explanation": "Defines the supported fixture query."
      },
      {
        "code": "CASES = (\"ok\", \"empty\", \"many\", \"failure\", \"invalid-url\", \"malformed\")",
        "explanation": "Lists reproducible success and failure modes."
      }
    ],
    "interview": {
      "question": "Why use a known fixture query?",
      "answer": "The local provider cannot actually search the web for arbitrary questions."
    }
  },
  "step:31": {
    "title": "Inspect the HTTP request locally",
    "overview": "Create a mock transport handler accepting genuine HTTPX request objects. It recognizes the search endpoint and reads the JSON body instead of ignoring the incoming request.",
    "lines": [
      {
        "code": "def make_fixture(case: str) -> httpx.MockTransport:",
        "explanation": "Defines a case scoped transport factory."
      },
      {
        "code": "def handle(request: httpx.Request) -> httpx.Response:",
        "explanation": "Defines an HTTP request handler."
      },
      {
        "code": "if request.method != \"POST\" or request.url.path != \"/search\":",
        "explanation": "Checks the method and relative route."
      },
      {
        "code": "return httpx.Response(405, json={})",
        "explanation": "Rejects an unexpected route or method."
      },
      {
        "code": "payload = json.loads(request.content)",
        "explanation": "Decodes the sent JSON body."
      }
    ],
    "interview": {
      "question": "What does a mock transport replace?",
      "answer": "The external network transport, while preserving actual HTTPX request construction."
    }
  },
  "step:32": {
    "title": "Script unavailable and empty responses",
    "overview": "With the request decoded, simulate service unavailability, an empty successful search, or malformed result data. These scenarios let learners distinguish transport errors from application validation failures.",
    "lines": [
      {
        "code": "if case == \"failure\":",
        "explanation": "Selects the unavailable scenario."
      },
      {
        "code": "return httpx.Response(503, json={\"error\": \"fixture unavailable\"})",
        "explanation": "Returns the scripted service failure."
      },
      {
        "code": "if payload[\"query\"] != FIXTURE_QUERY or case == \"empty\":",
        "explanation": "Checks unknown query or explicit empty case."
      },
      {
        "code": "return httpx.Response(200, json={\"results\": []})",
        "explanation": "Returns an empty result array."
      },
      {
        "code": "if case == \"malformed\":",
        "explanation": "Selects the malformed scenario."
      },
      {
        "code": "return httpx.Response(200, json={\"results\": \"not a list\"})",
        "explanation": "Returns intentionally wrong result shape."
      }
    ],
    "interview": {
      "question": "Is an empty results array a failure?",
      "answer": "No. It is a successful search with no matching results."
    }
  },
  "step:33": {
    "title": "Create two invented fixture results",
    "overview": "For the documented sample query, prepare two deterministic result objects shaped like provider results. Reserved example domains and labeled snippets clearly identify the records as invented.",
    "lines": [
      {
        "code": "hits = [",
        "explanation": "Starts the fixture result array."
      },
      {
        "code": "{\"title\": \"Vector index overview\", \"url\": \"https://docs.example/vector-index\",",
        "explanation": "Sets the first invented title and URL."
      },
      {
        "code": "\"content\": \"Fixture: an index organizes vectors for similarity search.\"},",
        "explanation": "Sets its labeled fixture text."
      },
      {
        "code": "{\"title\": \"Nearest neighbors\", \"url\": \"https://research.example/nearest-neighbors\",",
        "explanation": "Sets the second invented title and URL."
      },
      {
        "code": "\"content\": \"Fixture: nearest-neighbor search retrieves similar vectors.\"},",
        "explanation": "Sets its labeled fixture text."
      },
      {
        "code": "]",
        "explanation": "Closes the array."
      }
    ],
    "interview": {
      "question": "Are these fixture URLs real search evidence?",
      "answer": "No. They are reserved example addresses used to test record normalization."
    }
  },
  "step:34": {
    "title": "Return invalid or oversized fixture data",
    "overview": "Add cases where the provider returns an unsupported URL or seven results. The application must reject invalid records and enforce its result cap regardless of provider behavior.",
    "lines": [
      {
        "code": "if case == \"invalid-url\":",
        "explanation": "Selects invalid URL behavior."
      },
      {
        "code": "hits[0][\"url\"] = \"file:///private.txt\"",
        "explanation": "Replaces the first URL with an unsupported scheme."
      },
      {
        "code": "if case == \"many\":",
        "explanation": "Selects the excess result scenario."
      },
      {
        "code": "hits.extend({\"title\": f\"Fixture hit {i}\", \"url\": f\"https://docs.example/hit-{i}\",",
        "explanation": "Appends extra result titles and URLs."
      },
      {
        "code": "\"content\": \"Fixture: additional result.\"} for i in range(3, 8))",
        "explanation": "Adds labeled fixture content to each entry."
      },
      {
        "code": "return httpx.Response(200, json={\"results\": hits})",
        "explanation": "Returns the scripted result array."
      }
    ],
    "interview": {
      "question": "Why deliberately return seven hits?",
      "answer": "It verifies the five result cap even when the provider returns more."
    }
  },
  "step:35": {
    "title": "Expose the fixture transport",
    "overview": "The response handler is finished. Validate the selected scenario before returning a mock transport, so callers cannot accidentally run unsupported fixture behavior or contact a service.",
    "lines": [
      {
        "code": "if case not in CASES:",
        "explanation": "Checks that the fixture case exists."
      },
      {
        "code": "raise ClientError(\"invalid_fixture\", [])",
        "explanation": "Raises a classified fixture error."
      },
      {
        "code": "return httpx.MockTransport(handle)",
        "explanation": "Returns the constructed HTTPX transport."
      }
    ],
    "interview": {
      "question": "When does invalid_fixture occur?",
      "answer": "When the requested fixture scenario is not one of the supported cases."
    }
  },
  "step:36": {
    "title": "Implement the HTTP provider interface",
    "overview": "The mock handler is ready to receive real HTTPX requests. Implement the shared fetch interface by accepting an injected client and delegating to the previous request function.",
    "lines": [
      {
        "code": "class HttpSearchProvider:",
        "explanation": "Declares the HTTP provider adapter."
      },
      {
        "code": "def __init__(self, client: httpx.Client):",
        "explanation": "Accepts a configured client."
      },
      {
        "code": "self.client = client",
        "explanation": "Stores the injected client."
      },
      {
        "code": "def fetch(self, query: str, limit: int):",
        "explanation": "Implements the fetch interface."
      },
      {
        "code": "body = {\"query\": query, \"max_results\": limit, \"search_depth\": \"basic\"}",
        "explanation": "Builds the query and result limit payload."
      },
      {
        "code": "return request_json(self.client, \"POST\", \"/search\", body=body)",
        "explanation": "Uses the shared JSON request function."
      }
    ],
    "interview": {
      "question": "How does the HTTP provider reuse earlier code?",
      "answer": "It calls request_json with the search path and JSON body."
    }
  },
  "step:37": {
    "title": "Configure the default fake client",
    "overview": "Connect the local handler to an HTTPX client with an invented base address and network operation timeout. MockTransport keeps every fixture request within the process.",
    "lines": [
      {
        "code": "def fake_client(case: str) -> httpx.Client:",
        "explanation": "Defines the default fixture client factory."
      },
      {
        "code": "return httpx.Client(base_url=\"https://fixture.example\", transport=make_fixture(case),",
        "explanation": "Installs the local transport on the client."
      },
      {
        "code": "timeout=10, trust_env=False)",
        "explanation": "Sets the timeout and ignores environment proxy settings."
      }
    ],
    "interview": {
      "question": "Does fake_client contact fixture.example?",
      "answer": "No. MockTransport intercepts every request locally."
    }
  },
  "step:38": {
    "title": "Configure explicit Tavily access",
    "overview": "Offer a separate optional external client factory with an environment supplied credential. Reject missing or malformed keys before constructing the client and never silently substitute a different provider.",
    "lines": [
      {
        "code": "def tavily_client(key: str | None, *, transport=None) -> httpx.Client:",
        "explanation": "Defines the optional client factory."
      },
      {
        "code": "if not key or not key.strip() or not key.isascii() or any(c.isspace() or not 33 <= ord(c) <= 126 for c in key):",
        "explanation": "Checks key presence and permitted characters."
      },
      {
        "code": "raise ClientError(\"missing_or_invalid_key\", [])",
        "explanation": "Raises a sanitized configuration error."
      },
      {
        "code": "return httpx.Client(base_url=\"https://api.tavily.com\", timeout=10, trust_env=False,",
        "explanation": "Sets the documented service URL and timeout."
      },
      {
        "code": "headers={\"Authorization\": f\"Bearer {key}\"}, transport=transport)",
        "explanation": "Attaches authorization and optional test transport."
      }
    ],
    "interview": {
      "question": "When can the optional client contact Tavily?",
      "answer": "Only when the caller explicitly selects Tavily and supplies a validly formatted key."
    }
  },
  "file:src/web_search_tool/cli.py": {
    "title": "Create src/web_search_tool/cli.py",
    "overview": "Both provider configurations are available. Create a command interface that defaults to the offline fixture, makes live access explicit and prints machine readable results or errors.",
    "lines": [
      {
        "code": "touch src/web_search_tool/cli.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create cli.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:40": {
    "title": "Import command and output helpers",
    "overview": "Use the standard library for command parsing, environment variables and JSON reporting. Import the established ClientError type to handle validation and HTTP failures consistently.",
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
        "code": "import os",
        "explanation": "Imports environment access."
      },
      {
        "code": "import sys",
        "explanation": "Imports standard stream access."
      },
      {
        "code": "from dataclasses import asdict",
        "explanation": "Imports dataclass conversion."
      },
      {
        "code": "from http_json_client.client import ClientError",
        "explanation": "Imports the shared client error."
      }
    ],
    "interview": {
      "question": "Why import asdict?",
      "answer": "It converts the immutable result and attempt dataclasses into serializable dictionaries."
    }
  },
  "step:41": {
    "title": "Connect providers and search contract",
    "overview": "The reporting tools are ready. Import the fixture names and client factories, the HTTP adapter and provider independent search function to connect the command to actual application logic.",
    "lines": [
      {
        "code": "from .providers import CASES, FIXTURE_QUERY, HttpSearchProvider, fake_client, tavily_client",
        "explanation": "Imports the provider factories and fixture settings."
      },
      {
        "code": "from .search import search",
        "explanation": "Imports the public search tool."
      }
    ],
    "interview": {
      "question": "Why import the search function separately?",
      "answer": "The command delegates validation and normalization instead of implementing them again."
    }
  },
  "step:42": {
    "title": "Declare the command options",
    "overview": "Define the command line controls for query, result limit, provider selection and fixture case. The provider default is fake even when a real environment key exists.",
    "lines": [
      {
        "code": "def main(argv: list[str] | None = None) -> int:",
        "explanation": "Declares the command entry function."
      },
      {
        "code": "parser = argparse.ArgumentParser(description=\"Read-only search tool\")",
        "explanation": "Creates an argument parser."
      },
      {
        "code": "parser.add_argument(\"--query\", default=FIXTURE_QUERY)",
        "explanation": "Sets the default fixture query."
      },
      {
        "code": "parser.add_argument(\"--limit\", type=int, default=5)",
        "explanation": "Adds the integer result limit."
      },
      {
        "code": "parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")",
        "explanation": "Requires an explicit provider selection for live search."
      },
      {
        "code": "parser.add_argument(\"--case\", choices=CASES)",
        "explanation": "Adds the fixture case selector."
      },
      {
        "code": "args = parser.parse_args(argv)",
        "explanation": "Parses the supplied arguments."
      }
    ],
    "interview": {
      "question": "What is the default provider?",
      "answer": "The local fake provider; Tavily must be selected explicitly."
    }
  },
  "step:43": {
    "title": "Choose and run exactly one provider",
    "overview": "Reject incompatible live and fixture options. Construct precisely the selected client, close it after use and inject its HTTP search adapter into the same public search function.",
    "lines": [
      {
        "code": "if args.provider == \"tavily\" and args.case is not None:",
        "explanation": "Checks for an incompatible fixture option."
      },
      {
        "code": "parser.error(\"--case is available only for the fake provider\")",
        "explanation": "Reports the incompatible command options."
      },
      {
        "code": "try:",
        "explanation": "Starts controlled execution."
      },
      {
        "code": "client = (fake_client(args.case or \"ok\") if args.provider == \"fake\"",
        "explanation": "Chooses the fake client when requested."
      },
      {
        "code": "else tavily_client(os.getenv(\"TAVILY_API_KEY\")))",
        "explanation": "Reads the key only for explicit Tavily selection."
      },
      {
        "code": "with client:",
        "explanation": "Opens a cleanup managed client scope."
      },
      {
        "code": "hits, trace = search(args.query, HttpSearchProvider(client), args.limit)",
        "explanation": "Runs search with the selected adapter."
      }
    ],
    "interview": {
      "question": "Why use a with block for the client?",
      "answer": "It closes client resources when execution succeeds or raises an error."
    }
  },
  "step:44": {
    "title": "Report classified errors or normalized hits",
    "overview": "Print a JSON report with provider identity and trace. Failures go to standard error with a nonzero exit; successful search results go to standard output.",
    "lines": [
      {
        "code": "except ClientError as exc:",
        "explanation": "Catches the shared classified client error."
      },
      {
        "code": "print(json.dumps({\"provider\": args.provider, \"error\": exc.category,",
        "explanation": "Starts a sanitized failure report."
      },
      {
        "code": "\"trace\": [asdict(attempt) for attempt in exc.trace]}, indent=2), file=sys.stderr)",
        "explanation": "Serializes attempts and writes standard error."
      },
      {
        "code": "return 1",
        "explanation": "Returns a nonzero exit code."
      },
      {
        "code": "print(json.dumps({\"provider\": args.provider, \"results\": [asdict(hit) for hit in hits],",
        "explanation": "Serializes the selected provider and search hits."
      },
      {
        "code": "\"trace\": [asdict(attempt) for attempt in trace]}, indent=2))",
        "explanation": "Adds the actual attempt trace."
      },
      {
        "code": "return 0",
        "explanation": "Returns a successful exit code."
      }
    ],
    "interview": {
      "question": "Why report the provider in each result?",
      "answer": "It prevents users from mistaking local fixture data for actual web search."
    }
  },
  "file:tests/test_search.py": {
    "title": "Create tests/test_search.py",
    "overview": "The command is ready for verification. Create a test module to exercise validated record output, query rules, provider configuration, failure handling and the actual HTTP request contract.",
    "lines": [
      {
        "code": "touch tests/test_search.py",
        "explanation": "Creates an empty file if it does not exist."
      }
    ],
    "interview": {
      "question": "Why create test_search.py before editing?",
      "answer": "The empty file makes its creation and later source changes separate, visible actions."
    }
  },
  "step:46": {
    "title": "Import testing and HTTP tools",
    "overview": "Bring in pytest for deterministic assertions and HTTPX for mock request inspection. Reuse the earlier error class so tests can inspect stable categories and trace contents.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports JSON decoding."
      },
      {
        "code": "import httpx",
        "explanation": "Imports HTTPX for request fixtures."
      },
      {
        "code": "import pytest",
        "explanation": "Imports the test framework."
      },
      {
        "code": "from http_json_client.client import ClientError",
        "explanation": "Imports the original client error."
      }
    ],
    "interview": {
      "question": "What is pytest used for?",
      "answer": "Executing automated assertions and parameterized behavior checks."
    }
  },
  "step:47": {
    "title": "Import the application interfaces",
    "overview": "Import the CLI, both provider configurations and the normalized result contract. Tests will call the real application rather than reimplementing the search behavior inside the test module.",
    "lines": [
      {
        "code": "from web_search_tool.cli import main",
        "explanation": "Imports the actual CLI entry point."
      },
      {
        "code": "from web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client",
        "explanation": "Imports real provider factories and adapter."
      },
      {
        "code": "from web_search_tool.search import SearchHit, search, validate_url",
        "explanation": "Imports the result record, search and URL validator."
      }
    ],
    "interview": {
      "question": "Why test imports directly?",
      "answer": "Tests verify the installed implementation rather than a separate imitation."
    }
  },
  "step:48": {
    "title": "Set up a repeatable fixture helper",
    "overview": "Create a small helper that calls the real search interface inside a cleanup managed fake client. Each test can specify a fixture case, query and limit independently.",
    "lines": [
      {
        "code": "def run_case(case=\"ok\", query=\"vector index\", limit=5):",
        "explanation": "Declares the reusable test helper."
      },
      {
        "code": "with fake_client(case) as client:",
        "explanation": "Creates the selected mock client in a cleanup scope."
      },
      {
        "code": "return search(query, HttpSearchProvider(client), limit)",
        "explanation": "Calls search through the actual adapter."
      }
    ],
    "interview": {
      "question": "What does run_case return?",
      "answer": "The actual normalized hits and attempt trace."
    }
  },
  "step:49": {
    "title": "Compare the two normalized search records",
    "overview": "Run the documented query with surrounding whitespace and compare the exact returned record values. This verifies the real normalizer produces both expected typed search results.",
    "lines": [
      {
        "code": "def test_normalized_hits():",
        "explanation": "Defines the normalized result test."
      },
      {
        "code": "hits, trace = run_case(query=\" vector index \")",
        "explanation": "Runs the whitespace padded query."
      },
      {
        "code": "assert hits == [",
        "explanation": "Starts an exact result comparison."
      },
      {
        "code": "SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",",
        "explanation": "Checks the first title and URL."
      },
      {
        "code": "\"Fixture: an index organizes vectors for similarity search.\"),",
        "explanation": "Checks the first snippet."
      },
      {
        "code": "SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",",
        "explanation": "Checks the second title and URL."
      },
      {
        "code": "\"Fixture: nearest-neighbor search retrieves similar vectors.\"),",
        "explanation": "Checks the second snippet."
      },
      {
        "code": "]",
        "explanation": "Closes the expected list."
      }
    ],
    "interview": {
      "question": "What proves content was normalized to snippet?",
      "answer": "The returned SearchHit records equal the expected title, URL and snippet values."
    }
  },
  "step:50": {
    "title": "Confirm the returned HTTP attempt",
    "overview": "The returned records match the expected fixture strings. Now check the associated attempt trace to verify the existing HTTP request function actually reports one successful POST.",
    "lines": [
      {
        "code": "assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]",
        "explanation": "Checks the method, HTTP status and outcome."
      }
    ],
    "interview": {
      "question": "Which status represents the successful fixture response?",
      "answer": "HTTP 200."
    }
  },
  "step:51": {
    "title": "Reject invalid query values before fetch",
    "overview": "Use parameterized checks for empty, whitespace only, oversized and nonstring queries. An absent provider makes accidental fetching obvious while the expected error trace must remain empty.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])",
        "explanation": "Lists four invalid query examples."
      },
      {
        "code": "def test_invalid_query(query):",
        "explanation": "Defines the parameterized test."
      },
      {
        "code": "with pytest.raises(ClientError) as error:",
        "explanation": "Expects the existing classified error."
      },
      {
        "code": "search(query, None)",
        "explanation": "Calls search with the invalid query."
      },
      {
        "code": "assert error.value.category == \"invalid_query\" and not error.value.trace",
        "explanation": "Checks the category and absence of attempts."
      }
    ],
    "interview": {
      "question": "Why pass None as the provider in invalid input tests?",
      "answer": "Any unexpected attempt to fetch would fail instead of satisfying the expected validation error."
    }
  },
  "step:52": {
    "title": "Reject invalid result limits",
    "overview": "Apply the same prefetch assertion to out of range, Boolean and fractional limits. This verifies the application rejects them without relying on the provider to enforce bounds.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])",
        "explanation": "Lists four invalid limit values."
      },
      {
        "code": "def test_invalid_limit(limit):",
        "explanation": "Defines the parameterized limit test."
      },
      {
        "code": "with pytest.raises(ClientError) as error:",
        "explanation": "Expects a classified error."
      },
      {
        "code": "search(\"vector index\", None, limit)",
        "explanation": "Calls search with the invalid limit."
      },
      {
        "code": "assert error.value.category == \"invalid_limit\" and not error.value.trace",
        "explanation": "Checks the category and absence of attempts."
      }
    ],
    "interview": {
      "question": "Which result counts are valid?",
      "answer": "Only integers from one through five inclusive."
    }
  },
  "step:53": {
    "title": "Confirm empty results are valid",
    "overview": "Test an explicitly empty response and a query not supported by the fixture. Both should produce an ordinary empty list, not a fabricated result or error.",
    "lines": [
      {
        "code": "def test_empty():",
        "explanation": "Defines the empty result test."
      },
      {
        "code": "assert run_case(\"empty\")[0] == []",
        "explanation": "Checks the explicit empty case."
      },
      {
        "code": "assert run_case(query=\"unknown\")[0] == []",
        "explanation": "Checks an unsupported fixture query."
      }
    ],
    "interview": {
      "question": "What does an unknown fake query return?",
      "answer": "An empty list rather than invented search hits."
    }
  },
  "step:54": {
    "title": "Enforce the local cap",
    "overview": "Next let the fake provider return seven results despite the requested maximum. Check that the default cap and an explicitly smaller limit are both enforced.",
    "lines": [
      {
        "code": "def test_cap():",
        "explanation": "Defines the cap test."
      },
      {
        "code": "assert len(run_case(\"many\")[0]) == 5",
        "explanation": "Checks the default five result bound."
      },
      {
        "code": "assert len(run_case(\"many\", limit=2)[0]) == 2",
        "explanation": "Checks that a requested limit of two works."
      }
    ],
    "interview": {
      "question": "Why test both five and two?",
      "answer": "It verifies the global maximum and the caller’s smaller requested bound."
    }
  },
  "step:55": {
    "title": "Specify distinct failure expectations",
    "overview": "Describe test inputs for service unavailability, unsupported URLs and malformed data. Each test case has an expected category and response status to distinguish the failure layers.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"case,category,status\", [",
        "explanation": "Declares the error test cases."
      },
      {
        "code": "(\"failure\", \"transient_http\", 503), (\"invalid-url\", \"invalid_url\", 200),",
        "explanation": "Provides service and invalid URL expectations."
      },
      {
        "code": "(\"malformed\", \"invalid_results\", 200),",
        "explanation": "Provides malformed results expectations."
      },
      {
        "code": "])",
        "explanation": "Closes parameterization."
      }
    ],
    "interview": {
      "question": "Why specify the status separately from the category?",
      "answer": "HTTP success and application validation success are separate outcomes."
    }
  },
  "step:56": {
    "title": "Assert failures retain the original trace",
    "overview": "Use those cases to run the installed search implementation. Check both the error category and actual response status, rather than accepting arbitrary exceptions as successful tests.",
    "lines": [
      {
        "code": "def test_classified_errors(case, category, status):",
        "explanation": "Defines the classified error test."
      },
      {
        "code": "with pytest.raises(ClientError) as error:",
        "explanation": "Expects the classified failure."
      },
      {
        "code": "run_case(case)",
        "explanation": "Runs the selected scenario."
      },
      {
        "code": "assert error.value.category == category",
        "explanation": "Checks the final error category."
      },
      {
        "code": "assert [a.status for a in error.value.trace] == [status]",
        "explanation": "Checks the actual HTTP status."
      }
    ],
    "interview": {
      "question": "Why do invalid records preserve HTTP 200?",
      "answer": "The HTTP request succeeded; the application rejects the returned data afterward."
    }
  },
  "step:57": {
    "title": "Test rejected URL syntax",
    "overview": "Exercise unsupported schemes, relative addresses, missing hosts, embedded credentials, malformed ports and ambiguous characters. The validator must reject these without visiting any of the supplied addresses.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"url\", [\"file:///x\", \"/relative\", \"https://\",",
        "explanation": "Lists invalid schemes and missing hosts."
      },
      {
        "code": "\"https://user:password@example.com\", \"https://a.com:xyz\",",
        "explanation": "Adds credential and malformed port examples."
      },
      {
        "code": "\"https://a.com/a b\", \"https://a.com\\\\b\"])",
        "explanation": "Adds whitespace and backslash examples."
      },
      {
        "code": "def test_invalid_urls(url):",
        "explanation": "Defines the parameterized URL test."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"invalid_url\"):",
        "explanation": "Expects the stable invalid URL error."
      },
      {
        "code": "validate_url(url)",
        "explanation": "Runs the URL validator."
      }
    ],
    "interview": {
      "question": "Which schemes does the search tool permit?",
      "answer": "HTTP and HTTPS only, subject to the additional syntax checks."
    }
  },
  "step:58": {
    "title": "Check the optional provider request",
    "overview": "Use a synthetic handler to inspect the actual request produced by the optional provider. Check the endpoint, method, test key, response type preference and JSON payload.",
    "lines": [
      {
        "code": "def test_provider_request_contract():",
        "explanation": "Defines the provider contract test."
      },
      {
        "code": "def handler(request):",
        "explanation": "Defines the synthetic request handler."
      },
      {
        "code": "assert str(request.url) == \"https://api.tavily.com/search\"",
        "explanation": "Checks the exact service URL."
      },
      {
        "code": "assert request.method == \"POST\"",
        "explanation": "Checks the POST method."
      },
      {
        "code": "assert request.headers[\"Authorization\"] == \"Bearer test-key\"",
        "explanation": "Checks the test authorization header."
      },
      {
        "code": "assert request.headers[\"Accept\"] == \"application/json\"",
        "explanation": "Checks the JSON Accept header."
      },
      {
        "code": "assert json.loads(request.content) == {",
        "explanation": "Begins the JSON body comparison."
      },
      {
        "code": "\"query\": \"vector index\", \"max_results\": 2, \"search_depth\": \"basic\"}",
        "explanation": "Checks query, limit and search depth."
      }
    ],
    "interview": {
      "question": "Is the test key sent to the internet?",
      "answer": "No. HTTPX MockTransport inspects the request locally."
    }
  },
  "step:59": {
    "title": "Check optional provider normalization",
    "overview": "Have the test handler return a provider shaped result with extra whitespace. Inject the transport into the optional client and check normalized content and the trace.",
    "lines": [
      {
        "code": "return httpx.Response(200, json={\"results\": [",
        "explanation": "Returns a successful response with a results list."
      },
      {
        "code": "{\"title\": \" A \", \"url\": \"https://example.com/a\", \"content\": \" B \"}]})",
        "explanation": "Adds a provider record with padded fields."
      },
      {
        "code": "with tavily_client(\"test-key\", transport=httpx.MockTransport(handler)) as client:",
        "explanation": "Constructs the optional client using the test transport."
      },
      {
        "code": "hits, trace = search(\"vector index\", HttpSearchProvider(client), 2)",
        "explanation": "Invokes the real search interface."
      },
      {
        "code": "assert hits == [SearchHit(\"A\", \"https://example.com/a\", \"B\")]",
        "explanation": "Checks the normalized trimmed hit."
      },
      {
        "code": "assert trace[0].status == 200",
        "explanation": "Checks the recorded response status."
      }
    ],
    "interview": {
      "question": "How is optional Tavily behavior verified without credentials?",
      "answer": "The test observes actual constructed requests and supplies a scripted response via MockTransport."
    }
  },
  "step:60": {
    "title": "Script a single service failure",
    "overview": "Create a request counter and a scripted service error to verify the HTTP adapter does not automatically retry the POST or silently switch from optional live selection.",
    "lines": [
      {
        "code": "def test_no_retry_or_fallback():",
        "explanation": "Defines the no fallback test."
      },
      {
        "code": "calls = []",
        "explanation": "Creates the request tracking list."
      },
      {
        "code": "def handler(request):",
        "explanation": "Defines a test transport handler."
      },
      {
        "code": "calls.append(request)",
        "explanation": "Records the actual request."
      },
      {
        "code": "return httpx.Response(503, json={\"error\": \"test-key\"})",
        "explanation": "Returns a failure body containing only a test credential."
      }
    ],
    "interview": {
      "question": "Why count actual requests?",
      "answer": "The count detects accidental retry behavior instead of assuming the configured policy is respected."
    }
  },
  "step:61": {
    "title": "Verify no retry and sanitized error",
    "overview": "Run the failing request using the optional client and the local test transport. Assert that only one request occurred and the error category excludes the test credential.",
    "lines": [
      {
        "code": "with tavily_client(\"test-key\", transport=httpx.MockTransport(handler)) as client:",
        "explanation": "Creates the optional client with test transport."
      },
      {
        "code": "with pytest.raises(ClientError) as error:",
        "explanation": "Expects the classified failure."
      },
      {
        "code": "search(\"vector index\", HttpSearchProvider(client))",
        "explanation": "Invokes the actual search path."
      },
      {
        "code": "assert len(calls) == 1 and error.value.category == \"transient_http\"",
        "explanation": "Checks the single attempt and category."
      },
      {
        "code": "assert \"test-key\" not in str(error.value)",
        "explanation": "Checks the error excludes the synthetic key."
      }
    ],
    "interview": {
      "question": "What should happen when Tavily fails?",
      "answer": "Return the classified failure; do not retry or silently replace it with fixture data."
    }
  },
  "step:62": {
    "title": "Verify key requirements and the fake default",
    "overview": "Finally test the CLI without an environment key, then with a synthetic key. Explicit Tavily must fail without authorization while the ordinary command still uses the fake.",
    "lines": [
      {
        "code": "def test_missing_key_and_fake_default(monkeypatch, capsys):",
        "explanation": "Defines the environment and CLI test."
      },
      {
        "code": "monkeypatch.delenv(\"TAVILY_API_KEY\", raising=False)",
        "explanation": "Removes the optional key."
      },
      {
        "code": "assert main([\"--provider\", \"tavily\"]) == 1",
        "explanation": "Checks that explicit Tavily fails."
      },
      {
        "code": "assert json.loads(capsys.readouterr().err)[\"error\"] == \"missing_or_invalid_key\"",
        "explanation": "Checks the sanitized missing key category."
      },
      {
        "code": "monkeypatch.setenv(\"TAVILY_API_KEY\", \"test-key\")",
        "explanation": "Adds a synthetic environment key."
      },
      {
        "code": "assert main([]) == 0",
        "explanation": "Checks the ordinary command succeeds."
      },
      {
        "code": "output = capsys.readouterr().out",
        "explanation": "Captures its standard output."
      },
      {
        "code": "assert json.loads(output)[\"provider\"] == \"fake\" and \"test-key\" not in output",
        "explanation": "Checks fake provider identity and no key leakage."
      }
    ],
    "interview": {
      "question": "Does setting a key activate live search automatically?",
      "answer": "No. The fake remains the default unless Tavily is explicitly selected."
    }
  },
  "step:63": {
    "title": "Resolve dependencies",
    "overview": "The implementation and tests are complete. Resolve the pinned requirements and sibling source projects into a dependency lock before installing the exact environment used by the lesson.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Generates or checks the dependency lock."
      }
    ],
    "interview": {
      "question": "What does uv.lock record?",
      "answer": "Resolved versions and dependency sources for repeatable installation."
    }
  },
  "step:64": {
    "title": "Install the locked project",
    "overview": "Install the exact resolved environment with the actual earlier HTTP client and source catalog. The locked installation ensures the tests exercise the specified dependency versions.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the locked environment."
      }
    ],
    "interview": {
      "question": "What does the locked option require?",
      "answer": "The existing lock must agree with the current project configuration."
    }
  },
  "step:65": {
    "title": "Search the invented sample",
    "overview": "Run the default fake provider against the documented vector index query. Inspect two normalized records and the provider label, alongside the successful HTTP attempt trace.",
    "lines": [
      {
        "code": "uv run --locked web-search --query \"vector index\"",
        "explanation": "Runs the selected deterministic search scenario."
      }
    ],
    "interview": {
      "question": "What fields appear in each result?",
      "answer": "Title, URL and snippet."
    }
  },
  "step:66": {
    "title": "Return an empty search",
    "overview": "Choose the empty scenario next. The fake provider returns a successful response with an empty array, verifying that no results is different from a service failure.",
    "lines": [
      {
        "code": "uv run --locked web-search --case empty",
        "explanation": "Runs the selected deterministic search scenario."
      }
    ],
    "interview": {
      "question": "How should a caller handle no results?",
      "answer": "Treat the empty list as a valid result and avoid inventing evidence."
    }
  },
  "step:67": {
    "title": "Enforce five results",
    "overview": "Select the oversized fixture response and explicitly request five results. Observe that the application returns only the permitted prefix even though the local provider returns seven.",
    "lines": [
      {
        "code": "uv run --locked web-search --case many",
        "explanation": "Runs the selected deterministic search scenario."
      }
    ],
    "interview": {
      "question": "What is the upper result limit?",
      "answer": "Five normalized hits."
    }
  },
  "step:68": {
    "title": "Report unavailable service",
    "overview": "The fixture can simulate service failure without external calls. Select that scenario to inspect a single classified HTTP attempt and a nonzero process exit code.",
    "lines": [
      {
        "code": "uv run --locked web-search --case failure",
        "explanation": "Runs the selected deterministic search scenario."
      }
    ],
    "interview": {
      "question": "How many attempts occur for this POST?",
      "answer": "One, because the shared client does not automatically retry POST."
    }
  },
  "step:69": {
    "title": "Reject an unsupported URL",
    "overview": "Now choose a response containing a file URL instead of an HTTP address. Observe the application validation error while the successful HTTP status remains in its trace.",
    "lines": [
      {
        "code": "uv run --locked web-search --case invalid-url",
        "explanation": "Runs the selected deterministic search scenario."
      }
    ],
    "interview": {
      "question": "Why is an invalid URL not a transport failure?",
      "answer": "The response arrived successfully but contained an unacceptable link."
    }
  },
  "step:70": {
    "title": "Reject malformed search records",
    "overview": "Select the invalid response shape to verify that successful JSON decoding does not guarantee useful search results. The tool fails explicitly instead of silently dropping invalid records.",
    "lines": [
      {
        "code": "uv run --locked web-search --case malformed",
        "explanation": "Runs the selected deterministic search scenario."
      }
    ],
    "interview": {
      "question": "Which category describes a wrong results shape?",
      "answer": "invalid_results."
    }
  },
  "step:71": {
    "title": "Reject a blank query",
    "overview": "Check the input boundary with an empty query. The tool rejects it before executing the provider fetch, so the classified report contains no HTTP attempts.",
    "lines": [
      {
        "code": "uv run --locked web-search --query \"\"",
        "explanation": "Runs the selected deterministic search scenario."
      }
    ],
    "interview": {
      "question": "Why is the trace empty here?",
      "answer": "Validation stops the search before any request is made."
    }
  },
  "step:72": {
    "title": "Execute the automated tests",
    "overview": "Run the installed test suite to confirm normalized hits, limits, validation, actual HTTPX request construction, secret handling and provider separation. All checks operate without real credentials.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the complete test suite."
      }
    ],
    "interview": {
      "question": "How many parameterized and ordinary test cases passed?",
      "answer": "Twenty-four."
    }
  },
  "step:73": {
    "title": "Inspect the completed source",
    "overview": "The tests passed. List the package source files and confirm the provider contract, implementations and command entry point are present in the same source tree as replay.",
    "lines": [
      {
        "code": "find src/web_search_tool -maxdepth 1 -type f",
        "explanation": "Lists the authored source modules."
      }
    ],
    "interview": {
      "question": "What does find with type f return?",
      "answer": "Matching regular files."
    }
  },
  "step:74": {
    "title": "Your finished web search tool",
    "overview": "The tool now returns normalized search results or a classified error trace. Compare actual captured fixture results, empty output, capped output and deliberately rejected response data.",
    "lines": [],
    "interview": {
      "question": "What is the key difference between fake and live search?",
      "answer": "Fake search returns invented deterministic fixture data; explicit live search contacts the configured provider."
    }
  },
  "step:75": {
    "title": "Learning and confidence checklist",
    "overview": "Review provider independence, input validation, normalization and error reporting. Revisit linked source steps before using this search function as a tool for the next LLM application.",
    "lines": [],
    "interview": {
      "question": "What should a production search integration add?",
      "answer": "Rate limits, monitoring, provider integration tests, data handling policy and safe treatment of untrusted search content."
    },
    "review": true
  },
  "intro": {
    "title": "Introduction — build a web search tool",
    "intro": "Build a read-only search tool accepting a query and returning normalized title, URL and snippet records. Run deterministic invented search fixtures without a key, or explicitly configure the optional Tavily client. Validate inputs and selected URLs, cap results at five, preserve classified HTTP errors and never silently switch providers.",
    "sections": [
      {
        "title": "Search tools",
        "text": "A search tool takes a query, retrieves candidate results and returns consistent records. The tool does not answer the question itself, execute snippets or verify claims. The optional external provider is selected explicitly."
      },
      {
        "title": "Before writing code",
        "text": "Complete D01-M01 Basic LLM Application and D01-M23 HTTP and JSON API Client Fundamentals. Reuse the actual HTTP client and its D01-M22 dependency, Python 3.12, uv and Bash/Git Bash. A search provider retrieves candidate documents; a protocol specifies the fetch interface; normalization converts differing response data into a shared shape. HTTPX MockTransport handles requests locally. The fake provider only recognizes vector index, and its .example URLs and snippets are invented. Tavily is optional and requires a securely supplied environment key; live search may consume credits and was not exercised. Browser playback is not a live Python terminal."
      },
      {
        "title": "Learning roadmap",
        "text": "Reuse the existing HTTP request and error contract. → Define the shared provider interface and normalized response records. → Validate input, URL syntax and maximum result count. → Build deterministic fixtures and explicit optional provider selection. → Test and compare normalized hits, empty results and classified failures."
      }
    ],
    "interview": {
      "question": "Why keep the search tool independent of the provider?",
      "answer": "A stable interface lets the caller use a local fixture or a configured provider without changing input validation or normalized result handling."
    }
  }
};
