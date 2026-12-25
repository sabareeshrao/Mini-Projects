window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the cloned repository",
    "overview": "Our earlier components route requests, retrieve and grade local passages, and perform web searches independently. Begin in the repository to connect their actual installed interfaces safely.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the current shell directory."
      }
    ],
    "interview": {
      "question": "Why start from the existing repository?",
      "answer": "The fallback integrates the actual prior packages rather than copying their implementation."
    }
  },
  "step:2": {
    "title": "Create the isolated fallback project",
    "overview": "Create an independently runnable component that mediates all possible external search paths. This project will enforce permission even when a model recommends the external web route.",
    "lines": [
      {
        "code": "mkdir -p ai-d03-m06-permission-gated-web-fallback/project",
        "explanation": "Creates the new project folder."
      }
    ],
    "interview": {
      "question": "Does a model recommendation grant web permission?",
      "answer": "No. Only explicit caller configuration can authorize search."
    }
  },
  "step:3": {
    "title": "Enter the runnable project",
    "overview": "Enter the new source project before writing metadata. The local dependency paths will be resolved relative to this directory, preserving the previous packages as separate installations.",
    "lines": [
      {
        "code": "cd ai-d03-m06-permission-gated-web-fallback/project",
        "explanation": "Changes the working directory."
      }
    ],
    "interview": {
      "question": "Where are local package references resolved?",
      "answer": "Relative to their declaring package metadata."
    }
  },
  "step:4": {
    "title": "Confirm Python version",
    "overview": "The earlier agent components use Python 3.12, so confirm the runtime is compatible before creating the new package and its independent set of contract tests.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Displays the Python version."
      }
    ],
    "interview": {
      "question": "Why match Python versions across packages?",
      "answer": "It ensures the existing dependencies and typed records can be installed together."
    }
  },
  "step:5": {
    "title": "Confirm uv version",
    "overview": "Use the established uv version to resolve and lock the existing dependencies. The isolated environment will support deterministic tests without requiring a local model daemon or network search.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Displays the package manager version."
      }
    ],
    "interview": {
      "question": "What does uv manage here?",
      "answer": "A reproducible Python installation and its locked dependencies."
    }
  },
  "step:6": {
    "title": "Create source package directory",
    "overview": "Create the new Python source directory before defining any modules. The permission gate and evidence orchestrator will expose importable functions that later graph nodes can use.",
    "lines": [
      {
        "code": "mkdir -p src/web_fallback",
        "explanation": "Creates the nested source package directory."
      }
    ],
    "interview": {
      "question": "Why use an importable package?",
      "answer": "Future graph nodes can call the gate in Python without invoking a terminal."
    }
  },
  "step:7": {
    "title": "Create fixture directory",
    "overview": "Create a separate folder for scripted router labels. Independent fixture scenarios will demonstrate direct web recommendations, blocked requests, strong local evidence and exhausted corrective retrieval without live inference.",
    "lines": [
      {
        "code": "mkdir -p fixtures",
        "explanation": "Creates the fixture directory."
      }
    ],
    "interview": {
      "question": "What does a router fixture provide?",
      "answer": "A deterministic route choice, not actual model classification quality."
    }
  },
  "step:8": {
    "title": "Create test directory",
    "overview": "We need tests that observe actual provider creation and HTTP requests, not just a claimed permission flag. Create a test directory for the integrated policy checks.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the test directory."
      }
    ],
    "interview": {
      "question": "Why spy on network requests?",
      "answer": "A returned zero counter alone does not prove that no HTTP request was attempted."
    }
  },
  "file:pyproject.toml": {
    "title": "Create the package metadata",
    "overview": "The project structure is ready. Create its metadata to declare actual prior package dependencies, install an independent command and pin the tools used for deterministic verification. ",
    "lines": [
      {
        "code": "touch pyproject.toml",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "What is the role of pyproject.toml?",
      "answer": "It declares package identity, build requirements, dependencies and the command."
    }
  },
  "step:10": {
    "title": "Pin the established build backend",
    "overview": "Use the same build backend as the previously implemented lessons. Pin the version to reduce installation differences and let uv install this package as a distinct distribution.",
    "lines": [
      {
        "code": "[build-system]",
        "explanation": "Begins build configuration."
      },
      {
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins the previous build tool version."
      },
      {
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects the setuptools backend."
      }
    ],
    "interview": {
      "question": "Why use the same backend?",
      "answer": "The existing source packages use the same installation convention."
    }
  },
  "step:11": {
    "title": "Define the fallback distribution",
    "overview": "Name the new package independently of the original search tool and corrective retrieval package. Specify its interface version and match the established Python compatibility range.",
    "lines": [
      {
        "code": "[project]",
        "explanation": "Begins project metadata."
      },
      {
        "code": "name = \"permission-gated-web-fallback\"",
        "explanation": "Names the independent package."
      },
      {
        "code": "version = \"0.1.0\"",
        "explanation": "Declares the initial version."
      },
      {
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Requires compatible Python."
      }
    ],
    "interview": {
      "question": "Does this replace web-search-tool?",
      "answer": "No. It adds authorization and orchestration around the existing tool."
    }
  },
  "step:12": {
    "title": "Depend on the real prior agent components",
    "overview": "The router, corrective retrieval and web tool already exist. Declare them as genuine dependencies alongside the adapter, retrieval package and HTTP client for controlled transport tests.",
    "lines": [
      {
        "code": "dependencies = [",
        "explanation": "Begins dependencies."
      },
      {
        "code": "\"adaptive-router==0.1.0\",",
        "explanation": "Uses actual route classification."
      },
      {
        "code": "\"corrective-retrieval==0.1.0\",",
        "explanation": "Uses actual bounded local correction."
      },
      {
        "code": "\"local-retrieval==0.1.0\",",
        "explanation": "Uses compatible local vector retrieval."
      },
      {
        "code": "\"switchable-llm==0.1.0\",",
        "explanation": "Uses actual provider adapter."
      },
      {
        "code": "\"web-search-tool==0.1.0\",",
        "explanation": "Uses actual D01 search implementation."
      },
      {
        "code": "\"http-json-client==0.1.0\", \"httpx[socks]==0.28.1\",",
        "explanation": "Pins HTTP transport and client dependencies."
      },
      {
        "code": "]",
        "explanation": "Closes the dependency declaration."
      }
    ],
    "interview": {
      "question": "Which earlier package performs the external search?",
      "answer": "D01-M03 web-search-tool performs and normalizes the search request."
    }
  },
  "step:13": {
    "title": "Resolve actual earlier project locations",
    "overview": "Point uv to the actual sibling project directories, not new copies. These paths make the installed fallback depend on the exact earlier source interfaces in the repository.",
    "lines": [
      {
        "code": "[tool.uv.sources]",
        "explanation": "Begins local source mappings."
      },
      {
        "code": "adaptive-router = {path = \"../../ai-d03-m03-adaptive-query-router/project\"}",
        "explanation": "Locates D03-M03."
      },
      {
        "code": "corrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}",
        "explanation": "Locates D03-M05."
      },
      {
        "code": "local-retrieval = {path = \"../../ai-d03-m02-local-embedding-retrieval/project\"}",
        "explanation": "Locates D03-M02."
      },
      {
        "code": "switchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}",
        "explanation": "Locates D03-M01."
      },
      {
        "code": "web-search-tool = {path = \"../../ai-d01-m03-web-search-tool/project\"}",
        "explanation": "Locates D01-M03."
      },
      {
        "code": "http-json-client = {path = \"../../ai-d01-m23-http-json-api-client/project\"}",
        "explanation": "Locates the actual HTTP foundation."
      }
    ],
    "interview": {
      "question": "Why depend on actual sibling source directories?",
      "answer": "It proves this component integrates the real preceding projects."
    }
  },
  "step:14": {
    "title": "Register the CLI and automated test tools",
    "overview": "Configure the learner-facing command and source discovery. Install the pinned pytest runner with our metadata so the integrated contract checks can run in the locked environment.",
    "lines": [
      {
        "code": "[project.scripts]",
        "explanation": "Declares console scripts."
      },
      {
        "code": "web-fallback = \"web_fallback.cli:main\"",
        "explanation": "Connects the web-fallback command."
      },
      {
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Configures setuptools discovery."
      },
      {
        "code": "where = [\"src\"]",
        "explanation": "Selects the src directory."
      },
      {
        "code": "[dependency-groups]",
        "explanation": "Begins development dependencies."
      },
      {
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins pytest."
      }
    ],
    "interview": {
      "question": "Which Python function does web-fallback execute?",
      "answer": "The main function in web_fallback.cli."
    }
  },
  "file:src/web_fallback/__init__.py": {
    "title": "Create the package initializer",
    "overview": "Now the distribution metadata can discover our source modules. Create a package initializer so code from later graph lessons can import the new fallback implementation directly. ",
    "lines": [
      {
        "code": "touch src/web_fallback/__init__.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "How does Python recognize this source package?",
      "answer": "The __init__.py file marks the package directory."
    }
  },
  "step:16": {
    "title": "Expose the installed package version",
    "overview": "The new distribution has a declared version. Expose that same version from the importable package to make it easier to verify installed interfaces during integration tests.",
    "lines": [
      {
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Exposes the package version."
      }
    ],
    "interview": {
      "question": "Why expose the version from Python?",
      "answer": "Integration tests can confirm that the expected package interface is installed."
    }
  },
  "file:src/web_fallback/policy.py": {
    "title": "Create permission and sanitization rules",
    "overview": "Create a small policy module that treats missing web permission as false and sanitizes only the original query. It will not transmit local evidence or rewritten text. ",
    "lines": [
      {
        "code": "touch src/web_fallback/policy.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "What is data minimization in this project?",
      "answer": "Send only the necessary sanitized public search terms, never local retrieved passages."
    }
  },
  "step:18": {
    "title": "Declare strict opt-in configuration",
    "overview": "Permission comes from configuration, not model output. Parse only the documented true and false values; missing configuration means no web access and ambiguous values are rejected.",
    "lines": [
      {
        "code": "import re",
        "explanation": "Imports regular-expression matching."
      },
      {
        "code": "import unicodedata",
        "explanation": "Imports Unicode normalization and categories."
      },
      {
        "code": "def parse_allow_web(value: str | None) -> bool:",
        "explanation": "Defines strict environment setting parsing."
      },
      {
        "code": "if value is None:",
        "explanation": "Checks missing configuration."
      },
      {
        "code": "return False",
        "explanation": "Defaults to disabled."
      },
      {
        "code": "if value.strip().lower() not in {\"true\", \"false\"}:",
        "explanation": "Checks the documented boolean strings."
      },
      {
        "code": "raise ValueError(\"ALLOW_WEB must be true or false.\")",
        "explanation": "Rejects an ambiguous setting."
      }
    ],
    "interview": {
      "question": "What does an unset ALLOW_WEB mean?",
      "answer": "False. No search is permitted unless the caller explicitly opts in."
    }
  },
  "step:19": {
    "title": "Return only a validated boolean",
    "overview": "The configuration parser has rejected every ambiguous input. Convert the accepted string into an actual Python boolean, avoiding the dangerous truthiness of a nonempty string like false.",
    "lines": [
      {
        "code": "return value.strip().lower() == \"true\"",
        "explanation": "Returns true only for explicit true."
      }
    ],
    "interview": {
      "question": "Why not use bool(value) for environment configuration?",
      "answer": "The nonempty string false would become True, accidentally enabling external search."
    }
  },
  "step:20": {
    "title": "Recognize explicit secrets and private identifiers",
    "overview": "Some sensitive data is too ambiguous to redact reliably. Block queries containing credential or sensitive-record markers, rather than risk transmitting part of an unknown multiword value.",
    "lines": [
      {
        "code": "BLOCK_MARKERS = re.compile(",
        "explanation": "Begins a conservative marker pattern."
      },
      {
        "code": "r\"\\b(?:password|passwd|passphrase|secret|token|api[ _-]?key|authorization|bearer|\"",
        "explanation": "Matches explicit credential labels."
      },
      {
        "code": "r\"private[ _-]?key|ssn|social security|credit card|account number|medical record|\"",
        "explanation": "Matches high-risk record identifiers."
      },
      {
        "code": "r\"passport|driver.?s licen[cs]e|date of birth|dob|patient|diagnosis|confidential|\"",
        "explanation": "Matches private identity and medical markers."
      },
      {
        "code": "r\"home address|private address|employee id|routing number)\\b\", re.I,",
        "explanation": "Matches additional confidential data labels."
      },
      {
        "code": ")",
        "explanation": "Compiles the case-insensitive pattern."
      }
    ],
    "interview": {
      "question": "Why block credential-labeled queries rather than guess the secret length?",
      "answer": "A partial redaction could leave sensitive values in the outbound query."
    }
  },
  "step:21": {
    "title": "Define deterministic redaction patterns",
    "overview": "Common formatted identifiers can be removed before a public search. Match email addresses, web links, telephone numbers, IP addresses and long digit runs without attempting to identify people.",
    "lines": [
      {
        "code": "REDACTIONS = (",
        "explanation": "Begins supported redaction rules."
      },
      {
        "code": "(r\"(?i)\\b(?:https?://|www\\.)\\S+\", \"url\"),",
        "explanation": "Removes complete pasted URLs."
      },
      {
        "code": "(r\"(?i)[a-z0-9._%+\\-]+@[a-z0-9.\\-]+\\.[a-z]{2,}\", \"email\"),",
        "explanation": "Removes formatted email addresses."
      },
      {
        "code": "(r\"(?<!\\w)(?:\\+?1[ .-]?)?\\(?\\d{3}\\)?[ .-]?\\d{3}[ .-]?\\d{4}(?!\\w)\", \"phone\"),",
        "explanation": "Removes common North American phone formats."
      },
      {
        "code": "(r\"(?<!\\w)(?:\\d{1,3}\\.){3}\\d{1,3}(?!\\w)\", \"ip\"),",
        "explanation": "Removes IPv4-shaped strings."
      },
      {
        "code": "(r\"(?<!\\w)\\d(?:[ -]?\\d){3,}(?!\\w)\", \"numeric_id\"),",
        "explanation": "Removes long numeric identifier sequences."
      },
      {
        "code": ")",
        "explanation": "Closes the ordered patterns."
      }
    ],
    "interview": {
      "question": "Are these patterns a complete personal-information detector?",
      "answer": "No. They cover selected formats; callers must approve public search terms and avoid unrecognized sensitive data."
    }
  },
  "step:22": {
    "title": "Normalize and reject ambiguous input before redaction",
    "overview": "Before applying the patterns, reject unsupported formats and control characters. Normalize compatibility characters first so full-width credentials and identifiers cannot bypass the simple ASCII policy.",
    "lines": [
      {
        "code": "def sanitize_query(original: str) -> tuple[str, tuple[str, ...]]:",
        "explanation": "Defines the query sanitizer."
      },
      {
        "code": "if not isinstance(original, str) or not original.strip() or len(original) > 4000:",
        "explanation": "Rejects empty or oversized input."
      },
      {
        "code": "raise ValueError(\"invalid_query\")",
        "explanation": "Returns a controlled validation reason."
      },
      {
        "code": "value = unicodedata.normalize(\"NFKC\", original)",
        "explanation": "Normalizes compatibility characters."
      },
      {
        "code": "if not value.isascii() or any(unicodedata.category(c).startswith(\"C\") for c in value):",
        "explanation": "Rejects non-ASCII and control characters."
      },
      {
        "code": "raise ValueError(\"unsafe_query\")",
        "explanation": "Stops before constructing any search client."
      }
    ],
    "interview": {
      "question": "Why reject unsupported Unicode instead of asserting universal redaction?",
      "answer": "The limited teaching sanitizer cannot reliably cover every international identifier format."
    }
  },
  "step:23": {
    "title": "Block risky markers and redact recognized values",
    "overview": "Check for explicit sensitive labels before replacing known formatted identifiers with spaces. Record only the categories removed; never store original redacted values in the web audit.",
    "lines": [
      {
        "code": "if BLOCK_MARKERS.search(value):",
        "explanation": "Checks forbidden sensitive markers."
      },
      {
        "code": "raise ValueError(\"unsafe_query\")",
        "explanation": "Rejects the entire risky query."
      },
      {
        "code": "kinds = []",
        "explanation": "Initializes category-only audit."
      },
      {
        "code": "for pattern, kind in REDACTIONS:",
        "explanation": "Iterates through supported patterns."
      },
      {
        "code": "value, count = re.subn(pattern, \" \", value)",
        "explanation": "Removes matching values and counts substitutions."
      },
      {
        "code": "if count:",
        "explanation": "Checks whether redaction occurred."
      },
      {
        "code": "kinds.append(kind)",
        "explanation": "Records the category, not the sensitive value."
      }
    ],
    "interview": {
      "question": "Why record redaction categories instead of exact matches?",
      "answer": "The audit should not become a second copy of sensitive identifiers."
    }
  },
  "step:24": {
    "title": "Require usable public search terms after sanitization",
    "overview": "After redaction, normalize whitespace and conservatively reject residual risky syntax such as paths, usernames or encoded strings. Ensure the remaining query satisfies the actual search tool size limit.",
    "lines": [
      {
        "code": "value = \" \".join(value.split()).strip(\" ,;.-\")",
        "explanation": "Normalizes spacing and boundary punctuation."
      },
      {
        "code": "if not value or len(value) > 400 or not re.fullmatch(r\"[A-Za-z0-9 .,?!'()_-]+\", value):",
        "explanation": "Requires a bounded safe-character query."
      },
      {
        "code": "raise ValueError(\"unsafe_query\")",
        "explanation": "Rejects unsupported syntax or no terms."
      },
      {
        "code": "if not re.search(r\"[A-Za-z]{2,}\", value) or re.search(r\"[A-Za-z0-9_-]{24,}\", value):",
        "explanation": "Rejects no meaningful letters and long token-like strings."
      },
      {
        "code": "raise ValueError(\"unsafe_query\")",
        "explanation": "Stops on ambiguous residual content."
      },
      {
        "code": "return value, tuple(kinds)",
        "explanation": "Returns only sanitized terms and category names."
      }
    ],
    "interview": {
      "question": "What if redaction leaves no meaningful public terms?",
      "answer": "The request is refused and no search provider is opened."
    }
  },
  "file:src/web_fallback/schema.py": {
    "title": "Create source-tagged evidence and terminal state",
    "overview": "Create immutable records that distinguish local and external evidence. Real source identifiers and returned URLs remain inspectable, while the result makes refusal and external attempts explicit. ",
    "lines": [
      {
        "code": "touch src/web_fallback/schema.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Why tag evidence by source type?",
      "answer": "Later answer generation needs to distinguish local documents from externally retrieved snippets."
    }
  },
  "step:26": {
    "title": "Import immutable data contracts and the direct-task type",
    "overview": "Use frozen Python dataclasses for state rather than generating unlabeled dictionaries. Reuse the router direct-task record so source-free transformations remain distinct from factual evidence retrieval.",
    "lines": [
      {
        "code": "from dataclasses import dataclass",
        "explanation": "Imports immutable record support."
      },
      {
        "code": "from typing import Literal",
        "explanation": "Imports constrained string annotations."
      },
      {
        "code": "from adaptive_router.schema import DirectTask",
        "explanation": "Reuses the actual direct-task contract."
      }
    ],
    "interview": {
      "question": "What is a frozen dataclass?",
      "answer": "A record whose fields cannot be reassigned after construction."
    }
  },
  "step:27": {
    "title": "Define explicit local and web evidence metadata",
    "overview": "Define a shared source record with a unique identifier, source type and exact text. Web sources retain their provided URLs and titles; local sources retain file and page.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes the evidence record immutable."
      },
      {
        "code": "class Evidence:",
        "explanation": "Defines the common evidence type."
      },
      {
        "code": "id: str",
        "explanation": "Stores stable evidence identity."
      },
      {
        "code": "source_type: Literal[\"local\", \"web\"]",
        "explanation": "Distinguishes local and web sources."
      },
      {
        "code": "text: str",
        "explanation": "Stores exact source text."
      },
      {
        "code": "url: str | None = None",
        "explanation": "Retains returned web URL when present."
      },
      {
        "code": "title: str | None = None",
        "explanation": "Retains web title when present."
      },
      {
        "code": "file: str | None = None",
        "explanation": "Retains local file when present."
      }
    ],
    "interview": {
      "question": "Do local PDF passages need a web URL?",
      "answer": "No. They retain their existing file and page provenance."
    }
  },
  "step:28": {
    "title": "Keep original local numeric metadata and separate HTTP audit",
    "overview": "Preserve local page and score separately from web metadata. For HTTP attempts retain only the method, status and controlled outcome, excluding durations to make replay examples reproducible.",
    "lines": [
      {
        "code": "page: int | None = None",
        "explanation": "Retains original local page."
      },
      {
        "code": "score: float | None = None",
        "explanation": "Retains original local relevance score."
      },
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes HTTP audit records immutable."
      },
      {
        "code": "class SearchAttempt:",
        "explanation": "Defines a safe attempt summary."
      },
      {
        "code": "method: str",
        "explanation": "Stores the HTTP method."
      },
      {
        "code": "status: int | None",
        "explanation": "Stores HTTP status if any."
      },
      {
        "code": "outcome: str",
        "explanation": "Stores the controlled request outcome."
      }
    ],
    "interview": {
      "question": "Why omit elapsed duration from replay state?",
      "answer": "It varies between runs and is not required to prove how many requests were made."
    }
  },
  "step:29": {
    "title": "Define a complete explicit fallback result",
    "overview": "Return one structured result describing route choice, permission, outcome and reason. Keep local evidence separate even when a permitted web search is used or the operation refuses.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes the terminal record immutable."
      },
      {
        "code": "class FallbackState:",
        "explanation": "Defines the public fallback state."
      },
      {
        "code": "route: str",
        "explanation": "Records the actual chosen route."
      },
      {
        "code": "routing_reason: str",
        "explanation": "Records the router reason."
      },
      {
        "code": "web_allowed: bool",
        "explanation": "Records explicit permission."
      },
      {
        "code": "status: Literal[\"local_evidence\", \"web_evidence\", \"direct\", \"refused\"]",
        "explanation": "Defines distinct terminal outcomes."
      },
      {
        "code": "reason: str",
        "explanation": "Stores the controlled terminal reason."
      },
      {
        "code": "direct_task: DirectTask | None = None",
        "explanation": "Retains direct task only when applicable."
      }
    ],
    "interview": {
      "question": "Can refused state masquerade as a grounded answer?",
      "answer": "No. Refusal is a distinct terminal status with a reason."
    }
  },
  "step:30": {
    "title": "Record both evidence paths and actual web attempt counts",
    "overview": "The terminal result also preserves local correction status, selected evidence and public query audit. These fields distinguish requests blocked before search from permitted empty or failed searches.",
    "lines": [
      {
        "code": "local_status: str | None = None",
        "explanation": "Stores local correction status."
      },
      {
        "code": "local_reason: str | None = None",
        "explanation": "Stores its controlled reason."
      },
      {
        "code": "local_evidence: tuple[Evidence, ...] = ()",
        "explanation": "Keeps original local evidence separately."
      },
      {
        "code": "web_evidence: tuple[Evidence, ...] = ()",
        "explanation": "Keeps tagged external candidates separately."
      },
      {
        "code": "search_query: str | None = None",
        "explanation": "Stores only sanitized public search text."
      },
      {
        "code": "redactions: tuple[str, ...] = ()",
        "explanation": "Records redaction categories."
      },
      {
        "code": "web_calls: int = 0",
        "explanation": "Counts logical web calls."
      },
      {
        "code": "http_attempts: tuple[SearchAttempt, ...] = ()",
        "explanation": "Records actual HTTP attempt summaries."
      }
    ],
    "interview": {
      "question": "Are web snippets automatically trusted as relevant facts?",
      "answer": "No. They are candidate evidence for later grounding and usefulness checks."
    }
  },
  "file:src/web_fallback/gate.py": {
    "title": "Create the single guarded search boundary",
    "overview": "Create the only search boundary used by this orchestrator. It must deny disabled requests before opening a provider or reading a key, and sanitize before either operation. ",
    "lines": [
      {
        "code": "touch src/web_fallback/gate.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Why pass a provider factory instead of a constructed provider?",
      "answer": "A lazy factory lets the code deny permission before constructing any HTTP client."
    }
  },
  "step:32": {
    "title": "Import the real earlier web search function",
    "overview": "Reuse the actual D01 search tool, normalized provider protocol and controlled client errors. A context manager will ensure any permitted HTTP client is closed after the request.",
    "lines": [
      {
        "code": "from collections.abc import Callable",
        "explanation": "Imports callable type definitions."
      },
      {
        "code": "from contextlib import AbstractContextManager",
        "explanation": "Imports the context-manager contract."
      },
      {
        "code": "from dataclasses import replace",
        "explanation": "Imports immutable record replacement."
      },
      {
        "code": "from http_json_client.client import ClientError",
        "explanation": "Reuses controlled HTTP errors."
      },
      {
        "code": "from web_search_tool.search import SearchProvider, search",
        "explanation": "Reuses actual D01 search and provider interface."
      },
      {
        "code": "from .policy import sanitize_query",
        "explanation": "Uses the sanitizer."
      },
      {
        "code": "from .schema import Evidence, FallbackState, SearchAttempt",
        "explanation": "Imports the terminal evidence records."
      }
    ],
    "interview": {
      "question": "What is the difference between a getter and a lazy provider factory?",
      "answer": "The factory is invoked only after authorization and sanitization pass."
    }
  },
  "step:33": {
    "title": "Apply the mandatory authorization check before provider creation",
    "overview": "The same boundary receives every web path. Check the trusted state flag strictly against Python true before sanitizing the query, calling a search function or opening a client.",
    "lines": [
      {
        "code": "ProviderFactory = Callable[[], AbstractContextManager[SearchProvider]]",
        "explanation": "Defines the lazy provider factory type."
      },
      {
        "code": "def guarded_search(question: str, state: FallbackState, open_search: ProviderFactory) -> FallbackState:",
        "explanation": "Defines the single guarded search entry."
      },
      {
        "code": "if state.web_allowed is not True:",
        "explanation": "Checks exact true rather than string truthiness."
      },
      {
        "code": "return replace(state, status=\"refused\", reason=\"web_permission_required\")",
        "explanation": "Returns explicit refusal before any search work."
      }
    ],
    "interview": {
      "question": "What happens if a route says web but permission is false?",
      "answer": "The gate returns web_permission_required without touching the provider."
    }
  },
  "step:34": {
    "title": "Sanitize the original query before any outward request",
    "overview": "Only explicit authorization reaches the sanitizer. Reject unsupported or sensitive content with a generic refusal reason, avoiding raw query or secret logging in the returned external audit.",
    "lines": [
      {
        "code": "try:",
        "explanation": "Begins controlled query sanitization."
      },
      {
        "code": "query, redactions = sanitize_query(question)",
        "explanation": "Produces only public terms and categories."
      },
      {
        "code": "except ValueError:",
        "explanation": "Handles rejected or unsafe input."
      },
      {
        "code": "return replace(state, status=\"refused\", reason=\"unsafe_search_query\")",
        "explanation": "Returns refusal before opening the provider."
      },
      {
        "code": "state = replace(state, search_query=query, redactions=redactions)",
        "explanation": "Retains only the sanitized query and redaction types."
      }
    ],
    "interview": {
      "question": "Does the gate send the corrective rewritten query?",
      "answer": "No. Only sanitized terms derived from the exact original question are used."
    }
  },
  "step:35": {
    "title": "Open the provider only after both security checks pass",
    "overview": "Authorization and sanitization are complete. Now open the lazy provider inside a context manager and call the previous search function once, bounding result count to five.",
    "lines": [
      {
        "code": "calls = 0",
        "explanation": "Starts with no logical search calls."
      },
      {
        "code": "try:",
        "explanation": "Begins controlled provider work."
      },
      {
        "code": "with open_search() as provider:",
        "explanation": "Opens the authorized provider."
      },
      {
        "code": "calls += 1",
        "explanation": "Counts the actual search call."
      },
      {
        "code": "hits, trace = search(query, provider, limit=5)",
        "explanation": "Calls the actual earlier bounded search."
      },
      {
        "code": "except ClientError as error:",
        "explanation": "Handles controlled client failures."
      },
      {
        "code": "attempts = tuple(SearchAttempt(a.method, a.status, a.outcome) for a in error.trace)",
        "explanation": "Keeps only safe attempt metadata."
      },
      {
        "code": "return replace(state, status=\"refused\", reason=\"search_\" + error.category, web_calls=calls, http_attempts=attempts)",
        "explanation": "Returns a controlled refusal and observed counts."
      }
    ],
    "interview": {
      "question": "Does the existing POST search retry after an HTTP failure?",
      "answer": "No. The actual D01 HTTP client permits one POST attempt."
    }
  },
  "step:36": {
    "title": "Keep exact returned web URLs and distinct source identifiers",
    "overview": "Convert normalized SearchHit records into candidate evidence, preserving the actual title, snippet and URL. Deduplicate exact URL matches instead of inflating the number of independent sources.",
    "lines": [
      {
        "code": "attempts = tuple(SearchAttempt(a.method, a.status, a.outcome) for a in trace)",
        "explanation": "Records actual HTTP attempt metadata."
      },
      {
        "code": "evidence, seen = [], set()",
        "explanation": "Initializes candidates and seen URLs."
      },
      {
        "code": "for hit in hits:",
        "explanation": "Visits actual normalized search hits."
      },
      {
        "code": "if hit.url not in seen:",
        "explanation": "Checks whether the URL is new."
      },
      {
        "code": "seen.add(hit.url)",
        "explanation": "Records the exact returned URL."
      },
      {
        "code": "evidence.append(Evidence(f\"W{len(evidence) + 1}\", \"web\", hit.snippet, url=hit.url, title=hit.title))",
        "explanation": "Creates tagged evidence with a stable result identifier."
      }
    ],
    "interview": {
      "question": "Why preserve the actual provider URL rather than fabricate a citation?",
      "answer": "Later grounding must refer to the actual evidence source returned by search."
    }
  },
  "step:37": {
    "title": "Refuse empty permitted searches and expose tagged candidates",
    "overview": "Permission does not guarantee useful results. If the search returns no normalized candidates, refuse explicitly; otherwise return the tagged evidence for future verification, not a generated answer.",
    "lines": [
      {
        "code": "state = replace(state, web_calls=calls, http_attempts=attempts, web_evidence=tuple(evidence))",
        "explanation": "Stores actual calls and normalized candidate records."
      },
      {
        "code": "if not evidence:",
        "explanation": "Checks whether any evidence remains."
      },
      {
        "code": "return replace(state, status=\"refused\", reason=\"no_web_evidence\")",
        "explanation": "Refuses explicitly when no candidates exist."
      },
      {
        "code": "return replace(state, status=\"web_evidence\", reason=\"permitted_web_candidates\")",
        "explanation": "Returns tagged candidates for downstream grading."
      }
    ],
    "interview": {
      "question": "Does web_evidence mean that every snippet is accurate?",
      "answer": "No. It means permitted candidate snippets exist; grounding is the next project."
    }
  },
  "file:src/web_fallback/pipeline.py": {
    "title": "Create the route and fallback orchestrator",
    "overview": "The guarded search function is ready. Compose it with actual upstream routing and local corrective retrieval, preserving the direct route and allowing only the two designated fallback triggers. ",
    "lines": [
      {
        "code": "touch src/web_fallback/pipeline.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Which paths can request web search?",
      "answer": "An explicit web route or a vectorstore route whose corrective retrieval remains weak."
    }
  },
  "step:39": {
    "title": "Import actual upstream route and correction state contracts",
    "overview": "Use the actual router and corrective retrieval contracts, plus immutable record replacement. A lazy correction function ensures direct and web-routed requests do not build a local index.",
    "lines": [
      {
        "code": "from collections.abc import Callable",
        "explanation": "Imports callable types."
      },
      {
        "code": "from dataclasses import replace",
        "explanation": "Imports immutable record replacement."
      },
      {
        "code": "from adaptive_router.router import route_query",
        "explanation": "Calls the real prior router."
      },
      {
        "code": "from corrective_retrieval.schema import CorrectionState",
        "explanation": "Uses the real correction-state contract."
      },
      {
        "code": "from local_retrieval.records import Chunk",
        "explanation": "Uses the original corpus record type."
      },
      {
        "code": "from switchable_llm.adapter import Adapter",
        "explanation": "Uses the actual model adapter."
      },
      {
        "code": "from .gate import ProviderFactory, guarded_search",
        "explanation": "Imports the single web gate."
      }
    ],
    "interview": {
      "question": "Why make local correction lazy?",
      "answer": "Direct and web-routed requests do not require a retrieval index or grading calls."
    }
  },
  "step:40": {
    "title": "Define the public orchestration entry point",
    "overview": "The caller supplies the trusted permission separately from the model adapter. Validate it strictly then call the real router, ensuring the same flag reaches that earlier decision boundary.",
    "lines": [
      {
        "code": "from .schema import Evidence, FallbackState",
        "explanation": "Imports the terminal evidence records."
      },
      {
        "code": "def resolve_evidence(question: str, chunks: tuple[Chunk, ...], adapter: Adapter,",
        "explanation": "Defines the public orchestration function."
      },
      {
        "code": "correct: Callable[[str], CorrectionState], open_search: ProviderFactory,",
        "explanation": "Accepts actual correction and search factories."
      },
      {
        "code": "*, allow_web: bool = False) -> FallbackState:",
        "explanation": "Defaults trusted permission to false."
      },
      {
        "code": "if type(allow_web) is not bool:",
        "explanation": "Rejects strings and other truthy values."
      },
      {
        "code": "raise ValueError(\"Web permission must be a boolean.\")",
        "explanation": "Provides a controlled input error."
      },
      {
        "code": "route = route_query(adapter, question, chunks, allow_web=allow_web)",
        "explanation": "Invokes the real router with the exact permission."
      }
    ],
    "interview": {
      "question": "Which value authorizes external search?",
      "answer": "Only the explicit Boolean allow_web parameter from trusted configuration."
    }
  },
  "step:41": {
    "title": "Keep direct and explicit web paths distinct",
    "overview": "Start with a refused terminal state so no success is implied prematurely. Direct tasks return without evidence searches; web recommendations enter the same guarded boundary regardless of permission.",
    "lines": [
      {
        "code": "state = FallbackState(route.route.datasource, route.reason, allow_web, \"refused\", \"no_permitted_evidence\")",
        "explanation": "Creates a conservative initial state."
      },
      {
        "code": "if route.route.datasource == \"direct\":",
        "explanation": "Checks the actual guarded direct route."
      },
      {
        "code": "return replace(state, status=\"direct\", reason=\"direct_task\", direct_task=route.direct_task)",
        "explanation": "Returns the source-free direct task."
      },
      {
        "code": "if route.route.datasource == \"web\":",
        "explanation": "Checks the explicit external route."
      },
      {
        "code": "return guarded_search(question, state, open_search)",
        "explanation": "Calls the shared authorization and sanitization gate."
      }
    ],
    "interview": {
      "question": "Does the direct route execute web search even if permission is true?",
      "answer": "No. It returns the validated direct transformation task."
    }
  },
  "step:42": {
    "title": "Run actual bounded corrective retrieval on the local route",
    "overview": "For a local factual request, run the earlier corrective pipeline once. Check question and corpus provenance before trusting its result, then preserve selected original local hit metadata.",
    "lines": [
      {
        "code": "local = correct(question)",
        "explanation": "Runs the genuine local corrective retrieval function."
      },
      {
        "code": "if local.original_question != question or local.corpus_sha256 != route.corpus_sha256:",
        "explanation": "Checks original question and corpus identity."
      },
      {
        "code": "return replace(state, reason=\"local_state_mismatch\")",
        "explanation": "Refuses mismatched state before external search."
      },
      {
        "code": "evidence = tuple(Evidence(h.id, \"local\", h.text, file=h.file, page=h.page, score=h.score)",
        "explanation": "Constructs tagged local evidence."
      },
      {
        "code": "for h in local.relevant_hits)",
        "explanation": "Preserves the selected original hits."
      },
      {
        "code": "state = replace(state, local_status=local.status, local_reason=local.reason, local_evidence=evidence)",
        "explanation": "Records local correction result and metadata."
      }
    ],
    "interview": {
      "question": "Why check the corpus hash?",
      "answer": "A mismatched correction result may come from a different corpus or unrelated request."
    }
  },
  "step:43": {
    "title": "Skip web entirely when correct local evidence is sufficient",
    "overview": "The previous corrective retrieval exposes a sufficient or weak result. Prefer sufficient local evidence even when web is permitted, and only route explicit weakness through the same gate.",
    "lines": [
      {
        "code": "if local.status == \"sufficient\" and local.relevant_count >= 2 and len(evidence) >= 2:",
        "explanation": "Checks sufficient local evidence and required count."
      },
      {
        "code": "return replace(state, status=\"local_evidence\", reason=\"local_sufficient\")",
        "explanation": "Returns local evidence without search."
      },
      {
        "code": "if local.status == \"weak_evidence\":",
        "explanation": "Checks explicit weak local outcome."
      },
      {
        "code": "return guarded_search(question, state, open_search)",
        "explanation": "Uses the same permission gate for fallback."
      },
      {
        "code": "return replace(state, reason=\"invalid_local_state\")",
        "explanation": "Rejects an inconsistent terminal state."
      }
    ],
    "interview": {
      "question": "What happens after weak correction with ALLOW_WEB=false?",
      "answer": "The shared gate refuses the external request; existing local evidence remains separately recorded."
    }
  },
  "file:fixtures/routes.jsonl": {
    "title": "Create independent routing scenarios",
    "overview": "The orchestrator can now select local, web, direct or refused states. Add independent route fixtures for focused queries, private query patterns and the exact prior correction scenarios. ",
    "lines": [
      {
        "code": "touch fixtures/routes.jsonl",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Why label both web and local scenarios?",
      "answer": "Both external paths must pass the same permission boundary."
    }
  },
  "step:45": {
    "title": "Label web suggestions and sensitive-format queries",
    "overview": "The fixture uses known fictional identifiers for deterministic redaction tests. Three requests deliberately recommend web; authorization and sanitization, not model selection, will decide whether any search occurs.",
    "lines": [
      {
        "code": "{\"id\": \"W01\", \"question\": \"vector index\", \"datasource\": \"web\"}",
        "explanation": "Labels a public web-routed query."
      },
      {
        "code": "{\"id\": \"W02\", \"question\": \"vector index alice@example.com +1 (512) 555-0100\", \"datasource\": \"web\"}",
        "explanation": "Labels a web query containing fictional formatted identifiers."
      },
      {
        "code": "{\"id\": \"W03\", \"question\": \"vector index password=example-secret\", \"datasource\": \"web\"}",
        "explanation": "Labels a credential-marked query that must be refused."
      }
    ],
    "interview": {
      "question": "Does a fixture route with confidential text permit transmission?",
      "answer": "No. The actual gate rejects or sanitizes only after explicit permission."
    }
  },
  "step:46": {
    "title": "Label weak, sufficient, corrected and direct routes",
    "overview": "Reuse the exact earlier correction questions to demonstrate actual local evidence handling. Add one direct task matching the prior router guard so that no web or local retrieval occurs.",
    "lines": [
      {
        "code": "{\"id\": \"W04\", \"question\": \"Which backup protects data from power outages?\", \"datasource\": \"vectorstore\"}",
        "explanation": "Labels the earlier persistent weak correction case."
      },
      {
        "code": "{\"id\": \"W05\", \"question\": \"How does an index map keys and narrow the query?\", \"datasource\": \"vectorstore\"}",
        "explanation": "Labels initially sufficient local retrieval."
      },
      {
        "code": "{\"id\": \"W06\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"datasource\": \"vectorstore\"}",
        "explanation": "Labels the improved corrective retrieval case."
      },
      {
        "code": "{\"id\": \"W07\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"datasource\": \"direct\"}",
        "explanation": "Labels a valid direct text transformation."
      },
      {
        "code": "{\"id\": \"W08\", \"question\": \"What does a cache store in memory?\", \"datasource\": \"vectorstore\"}",
        "explanation": "Labels one retained local passage with an invalid rewrite."
      }
    ],
    "interview": {
      "question": "Why use the exact prior correction questions?",
      "answer": "Their actual independent evidence labels and rankings are already available."
    }
  },
  "file:src/web_fallback/cli.py": {
    "title": "Create the installed fallback command",
    "overview": "Create a command that reads trusted permission from the environment, selects explicit fixture or live inference and lazily constructs search clients only inside the authorized boundary. ",
    "lines": [
      {
        "code": "touch src/web_fallback/cli.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Which environment variable controls web search?",
      "answer": "ALLOW_WEB defaults to false; only the parsed true value permits search."
    }
  },
  "step:48": {
    "title": "Import configuration and actual prior adapters",
    "overview": "The command will expose fixture and live modes through existing model constructors. Import only their actual interfaces, including the earlier search client implementations and retrieval record functions.",
    "lines": [
      {
        "code": "import argparse",
        "explanation": "Imports command parsing."
      },
      {
        "code": "import json",
        "explanation": "Imports JSON output."
      },
      {
        "code": "import os",
        "explanation": "Reads environment configuration."
      },
      {
        "code": "import sys",
        "explanation": "Handles controlled CLI errors."
      },
      {
        "code": "from contextlib import contextmanager",
        "explanation": "Creates managed provider factories."
      },
      {
        "code": "from dataclasses import asdict",
        "explanation": "Serializes immutable records."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Represents filesystem paths."
      },
      {
        "code": "from adaptive_router.fixture import fixture_adapter as router_fixture",
        "explanation": "Uses actual router fixture adapter."
      }
    ],
    "interview": {
      "question": "What mode should a beginner run without Ollama?",
      "answer": "The explicit fixture mode using the prior scripted route and correction labels."
    }
  },
  "step:49": {
    "title": "Import actual local correction and web clients",
    "overview": "Use earlier retrieval functions and actual correction adapter separately from the router fixture. The web provider stays lazy, and the existing search transport retains its own validation.",
    "lines": [
      {
        "code": "from corrective_retrieval.fixture import fixture_adapter as correction_fixture",
        "explanation": "Uses actual correction fixture adapter."
      },
      {
        "code": "from corrective_retrieval.pipeline import corrective_retrieve",
        "explanation": "Uses actual corrective pipeline."
      },
      {
        "code": "from local_retrieval.embeddings import get_embeddings",
        "explanation": "Selects existing embedding representation."
      },
      {
        "code": "from local_retrieval.records import RetrievalError, load_chunks",
        "explanation": "Loads and validates the actual corpus."
      },
      {
        "code": "from local_retrieval.retrieval import build_index",
        "explanation": "Builds the earlier bound index."
      },
      {
        "code": "from switchable_llm.adapter import get_llm",
        "explanation": "Selects the genuine model adapter."
      },
      {
        "code": "from switchable_llm.config import BackendError, load_settings",
        "explanation": "Uses actual controlled configuration."
      },
      {
        "code": "from web_search_tool.providers import CASES, HttpSearchProvider, fake_client, tavily_client",
        "explanation": "Reuses the D01 search provider clients."
      }
    ],
    "interview": {
      "question": "What provider is available without a real search key?",
      "answer": "The earlier fake HTTP client with its deterministic MockTransport."
    }
  },
  "step:50": {
    "title": "Make Tavily construction lazy and scoped",
    "overview": "Define a context manager that opens either the previous fake client or the actual Tavily client only when the gate calls it. Read the key inside this boundary.",
    "lines": [
      {
        "code": "from .policy import parse_allow_web",
        "explanation": "Imports trusted permission parsing."
      },
      {
        "code": "from .pipeline import resolve_evidence",
        "explanation": "Imports the actual orchestrator."
      },
      {
        "code": "@contextmanager",
        "explanation": "Registers a managed context generator."
      },
      {
        "code": "def open_provider(provider: str, case: str):",
        "explanation": "Defines the lazy provider creation function."
      },
      {
        "code": "client = fake_client(case) if provider == \"fake\" else tavily_client(os.getenv(\"TAVILY_API_KEY\"))",
        "explanation": "Constructs selected client and reads a key only here."
      },
      {
        "code": "with client:",
        "explanation": "Scopes HTTP client lifetime."
      },
      {
        "code": "yield HttpSearchProvider(client)",
        "explanation": "Yields the actual earlier search provider."
      }
    ],
    "interview": {
      "question": "When is TAVILY_API_KEY read?",
      "answer": "Only when the permitted and sanitized search path opens the Tavily client."
    }
  },
  "step:51": {
    "title": "Require explicit chat execution mode and input corpus",
    "overview": "The command needs an original question, prior corpus and explicit model mode. Require fixture routing labels or live inference so learners never accidentally send a real model request.",
    "lines": [
      {
        "code": "def main() -> int:",
        "explanation": "Defines the installed command entry point."
      },
      {
        "code": "parser = argparse.ArgumentParser(description=\"Permission-gated web fallback\")",
        "explanation": "Creates the parser."
      },
      {
        "code": "parser.add_argument(\"question\")",
        "explanation": "Requires an original question."
      },
      {
        "code": "parser.add_argument(\"--corpus\", type=Path, required=True)",
        "explanation": "Requires the source corpus."
      },
      {
        "code": "mode = parser.add_mutually_exclusive_group(required=True)",
        "explanation": "Requires one explicit execution mode."
      },
      {
        "code": "mode.add_argument(\"--route-labels\", type=Path)",
        "explanation": "Accepts scripted router labels."
      },
      {
        "code": "mode.add_argument(\"--live\", action=\"store_true\")",
        "explanation": "Allows explicitly selected real chat."
      }
    ],
    "interview": {
      "question": "Can the CLI make live chat calls without an explicit mode?",
      "answer": "No; the argument parser requires route labels or live mode."
    }
  },
  "step:52": {
    "title": "Select existing correction labels and independent web provider",
    "overview": "Add the prior correction fixture path and optional synthetic embeddings for live comparisons. Default web transport to fake; real Tavily selection does not independently grant permission to search.",
    "lines": [
      {
        "code": "parser.add_argument(\"--correction-cases\", type=Path)",
        "explanation": "Accepts prior correction case labels."
      },
      {
        "code": "parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")",
        "explanation": "Allows explicit synthetic embeddings."
      },
      {
        "code": "parser.add_argument(\"--allow-api\", action=\"store_true\")",
        "explanation": "Requires separate external chat authorization."
      },
      {
        "code": "parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")",
        "explanation": "Selects web transport, defaulting to fake."
      },
      {
        "code": "parser.add_argument(\"--case\", choices=CASES, default=\"ok\")",
        "explanation": "Selects earlier fake-provider scenario."
      },
      {
        "code": "args = parser.parse_args()",
        "explanation": "Parses all arguments."
      }
    ],
    "interview": {
      "question": "Does selecting --provider tavily implicitly set ALLOW_WEB?",
      "answer": "No. The independent web permission must be true."
    }
  },
  "step:53": {
    "title": "Read trusted permission and reject unauthorized external chat",
    "overview": "Parse web permission before constructing any model or client. Verify the fixture mode has correction data and require separate explicit consent for any live external chat configuration.",
    "lines": [
      {
        "code": "try:",
        "explanation": "Starts the controlled CLI boundary."
      },
      {
        "code": "allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))",
        "explanation": "Reads and strictly parses explicit permission."
      },
      {
        "code": "settings = load_settings()",
        "explanation": "Loads the prior provider settings."
      },
      {
        "code": "if (not args.live and args.correction_cases is None) or (args.live and args.correction_cases is not None):",
        "explanation": "Requires consistent correction fixture or live mode."
      },
      {
        "code": "raise ValueError(\"Choose matching model mode.\")",
        "explanation": "Rejects mismatched mode configuration."
      },
      {
        "code": "if args.live and settings.backend == \"api\" and not args.allow_api:",
        "explanation": "Checks separate authorization for external chat."
      },
      {
        "code": "raise ValueError(\"Live external chat requires --allow-api.\")",
        "explanation": "Rejects unauthorized live external inference."
      }
    ],
    "interview": {
      "question": "Why separate chat and web authorization?",
      "answer": "Model requests and search requests transmit data to different services and require separate consent."
    }
  },
  "step:54": {
    "title": "Build the actual earlier local pipeline only if routed there",
    "overview": "Load the actual chunks and configure the router. Define a local correction callback that selects its proper adapter and embedding representation only when the real route requires it.",
    "lines": [
      {
        "code": "chunks = load_chunks(args.corpus)",
        "explanation": "Loads original validated chunks."
      },
      {
        "code": "adapter = get_llm() if args.live else router_fixture(args.route_labels)",
        "explanation": "Creates the appropriate actual router adapter."
      },
      {
        "code": "def correct(question):",
        "explanation": "Defines a lazy correction function."
      },
      {
        "code": "embedder = get_embeddings(fixture=not args.live or args.fixture_embeddings)",
        "explanation": "Selects real or explicit fixture embeddings."
      },
      {
        "code": "index = build_index(chunks, embedder)",
        "explanation": "Builds one compatible local index."
      },
      {
        "code": "grader = adapter if args.live else correction_fixture(args.correction_cases)",
        "explanation": "Selects the actual live or correction fixture adapter."
      },
      {
        "code": "return corrective_retrieve(grader, question, index, embedder)",
        "explanation": "Runs the actual bounded corrective pipeline."
      }
    ],
    "interview": {
      "question": "Will a direct route construct this index?",
      "answer": "No. The function is only called on the vectorstore route."
    }
  },
  "step:55": {
    "title": "Connect the guarded provider and produce a structured terminal result",
    "overview": "Pass the lazy provider factory to the orchestrator so permission and sanitization decide whether it is opened. Handle known input configuration failures and print structured state for learners.",
    "lines": [
      {
        "code": "state = resolve_evidence(args.question, chunks, adapter, correct,",
        "explanation": "Calls the actual evidence orchestrator."
      },
      {
        "code": "lambda: open_provider(args.provider, args.case), allow_web=allow_web)",
        "explanation": "Passes a lazy provider closure and permission."
      },
      {
        "code": "except (ValueError, OSError, RetrievalError, BackendError):",
        "explanation": "Handles known controlled failures."
      },
      {
        "code": "print(\"Error: invalid input, fixture or configuration.\", file=sys.stderr)",
        "explanation": "Prints a generic error without private values."
      },
      {
        "code": "return 1",
        "explanation": "Returns nonzero for invalid configuration."
      },
      {
        "code": "payload = asdict(state)",
        "explanation": "Serializes the terminal record."
      }
    ],
    "interview": {
      "question": "Does a refused but valid request have to crash?",
      "answer": "No. It produces an explicit structured refusal result."
    }
  },
  "step:56": {
    "title": "Round display-only local scores and print actual output",
    "overview": "The final result contains original evidence records. Round only the JSON display scores for reproducibility; preserve the exact underlying objects and report terminal refusal as a completed state.",
    "lines": [
      {
        "code": "for item in payload[\"local_evidence\"]:",
        "explanation": "Visits selected local evidence output."
      },
      {
        "code": "item[\"score\"] = round(item[\"score\"], 6)",
        "explanation": "Rounds only displayed score values."
      },
      {
        "code": "print(json.dumps(payload, ensure_ascii=False, indent=2))",
        "explanation": "Prints the complete structured terminal result."
      },
      {
        "code": "return 0",
        "explanation": "Returns success for valid completed states, including refusal."
      }
    ],
    "interview": {
      "question": "Does exit zero mean external search was performed?",
      "answer": "No. Inspect status, reason, web_calls and http_attempts; refusal is a valid terminal outcome."
    }
  },
  "file:tests/test_fallback.py": {
    "title": "Create integrated permission and HTTP tests",
    "overview": "Exercise the real routing, correction and search packages together. Record both lazy provider construction and actual network-shaped HTTP dispatch, so zero-call claims are independently checked. ",
    "lines": [
      {
        "code": "touch tests/test_fallback.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Why prove both provider construction and HTTP dispatch counts?",
      "answer": "A denied route must not even open a search client, much less transmit a query."
    }
  },
  "step:58": {
    "title": "Import the real upstream APIs for runtime verification",
    "overview": "The tests will use the earlier actual router and correction interfaces plus the original D01 Tavily client with a mock transport. No real search provider is contacted.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Decodes serialized HTTP request bodies."
      },
      {
        "code": "from contextlib import contextmanager",
        "explanation": "Defines scoped provider spies."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Locates the actual fixture paths."
      },
      {
        "code": "from dataclasses import replace",
        "explanation": "Creates test-only altered immutable records."
      },
      {
        "code": "import httpx",
        "explanation": "Provides recording HTTP transport."
      },
      {
        "code": "import pytest",
        "explanation": "Imports the test runner."
      },
      {
        "code": "from adaptive_router.fixture import fixture_adapter as router_fixture",
        "explanation": "Uses real prior route fixture adapter."
      },
      {
        "code": "from corrective_retrieval.fixture import fixture_adapter as correction_fixture",
        "explanation": "Uses real correction fixture adapter."
      }
    ],
    "interview": {
      "question": "Does a mocked HTTP response replace the search tool?",
      "answer": "No. The real tool and HTTP client serialize and validate the request."
    }
  },
  "step:59": {
    "title": "Import actual upstream retrieval and guarded search tools",
    "overview": "Retrieve from the same prior corpus and fixture embeddings for real local ranking. Use the genuine search provider interface and test the permission and sanitization functions directly.",
    "lines": [
      {
        "code": "from corrective_retrieval.pipeline import corrective_retrieve",
        "explanation": "Uses the real earlier correction loop."
      },
      {
        "code": "from local_retrieval.embeddings import get_embeddings",
        "explanation": "Selects deterministic compatible embeddings."
      },
      {
        "code": "from local_retrieval.records import load_chunks",
        "explanation": "Loads the original corpus."
      },
      {
        "code": "from local_retrieval.retrieval import build_index",
        "explanation": "Builds actual ranked retrieval."
      },
      {
        "code": "from web_search_tool.providers import HttpSearchProvider, tavily_client",
        "explanation": "Reuses the actual Tavily client and provider."
      },
      {
        "code": "from web_fallback.pipeline import resolve_evidence",
        "explanation": "Imports new public orchestration."
      },
      {
        "code": "from web_fallback.policy import parse_allow_web, sanitize_query",
        "explanation": "Imports actual policy functions."
      },
      {
        "code": "from web_fallback import cli",
        "explanation": "Imports CLI for provider and config tests."
      }
    ],
    "interview": {
      "question": "Which web requests will these tests actually send?",
      "answer": "Only in-memory HTTP requests captured by MockTransport."
    }
  },
  "step:60": {
    "title": "Locate original corpus and fixture cases",
    "overview": "Resolve paths from the test file rather than working directory. Load known router scenarios and reuse the exact earlier correction dataset to exercise the prior vector store.",
    "lines": [
      {
        "code": "ROOT = Path(__file__).resolve().parents[3]",
        "explanation": "Locates the enclosing repository."
      },
      {
        "code": "ROUTES = Path(__file__).resolve().parents[1] / \"fixtures/routes.jsonl\"",
        "explanation": "Locates new independent route labels."
      },
      {
        "code": "CORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"",
        "explanation": "Points to the original corpus."
      },
      {
        "code": "CORRECTIONS = ROOT / \"ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl\"",
        "explanation": "Reuses independent correction labels."
      },
      {
        "code": "QUESTIONS = [json.loads(line)[\"question\"] for line in ROUTES.read_text().splitlines()]",
        "explanation": "Loads the exact original test questions."
      }
    ],
    "interview": {
      "question": "Why avoid copying the old corpus and case labels?",
      "answer": "Reusing their actual files checks interface compatibility with the prior projects."
    }
  },
  "step:61": {
    "title": "Record actual local corrections and real HTTP search dispatch",
    "overview": "Create an instrumented harness. It keeps independent counters for local correction calls, provider factory creation and actual HTTP dispatch while leveraging the same installed functions as production.",
    "lines": [
      {
        "code": "class Harness:",
        "explanation": "Defines an integrated recording harness."
      },
      {
        "code": "def __init__(self, response=None, status=200):",
        "explanation": "Accepts controlled mock HTTP responses."
      },
      {
        "code": "self.chunks = load_chunks(CORPUS)",
        "explanation": "Loads actual previous source chunks."
      },
      {
        "code": "self.local_calls, self.opens, self.requests = [], 0, []",
        "explanation": "Tracks independent operation counters."
      },
      {
        "code": "self.response = response if response is not None else {\"results\": [",
        "explanation": "Uses fixture response unless overridden."
      },
      {
        "code": "{\"title\": \"Public fixture\", \"url\": \"https://docs.example/source\", \"content\": \"Fixture candidate evidence.\"}]}",
        "explanation": "Defines explicit fictional source data."
      },
      {
        "code": "self.status = status",
        "explanation": "Stores HTTP status."
      }
    ],
    "interview": {
      "question": "Why use a reserved example domain in tests?",
      "answer": "It cannot be confused with a verified live research source."
    }
  },
  "step:62": {
    "title": "Exercise actual local correction and the real provider wire format",
    "overview": "The correction callback builds the exact prior index only on the local route. The mock handler records the true serialized HTTP request and returns controlled candidate data.",
    "lines": [
      {
        "code": "def correct(self, question):",
        "explanation": "Defines the actual lazy correction callback."
      },
      {
        "code": "self.local_calls.append(question)",
        "explanation": "Records the original input."
      },
      {
        "code": "embedder = get_embeddings(fixture=True)",
        "explanation": "Uses existing deterministic embeddings."
      },
      {
        "code": "index = build_index(self.chunks, embedder)",
        "explanation": "Builds actual local ranked index."
      },
      {
        "code": "return corrective_retrieve(correction_fixture(CORRECTIONS), question, index, embedder)",
        "explanation": "Runs the previous correction function."
      },
      {
        "code": "def handler(self, request):",
        "explanation": "Defines the mock HTTP handler."
      },
      {
        "code": "self.requests.append(request)",
        "explanation": "Stores each real serialized request."
      }
    ],
    "interview": {
      "question": "Why record request objects instead of assuming a call occurred?",
      "answer": "It proves what actually reached the HTTP transport."
    }
  },
  "step:63": {
    "title": "Open the actual Tavily client only inside the gate",
    "overview": "Use the real D01 Tavily constructor with an in-memory transport. Verify the expected HTTPS endpoint and single POST request while preventing all actual network access.",
    "lines": [
      {
        "code": "assert str(request.url) == \"https://api.tavily.com/search\"",
        "explanation": "Checks the actual Tavily endpoint."
      },
      {
        "code": "assert request.method == \"POST\"",
        "explanation": "Checks POST method."
      },
      {
        "code": "return httpx.Response(self.status, json=self.response)",
        "explanation": "Returns the controlled HTTP response."
      },
      {
        "code": "@contextmanager",
        "explanation": "Registers the lazy context manager."
      },
      {
        "code": "def provider(self):",
        "explanation": "Defines the observed provider factory."
      },
      {
        "code": "self.opens += 1",
        "explanation": "Records provider construction."
      },
      {
        "code": "with tavily_client(\"fixture-only\", transport=httpx.MockTransport(self.handler)) as client:",
        "explanation": "Uses real Tavily SDK configuration with mock HTTP."
      },
      {
        "code": "yield HttpSearchProvider(client)",
        "explanation": "Returns the actual previous search provider."
      }
    ],
    "interview": {
      "question": "Is a live Tavily API key needed here?",
      "answer": "No. The fake key and in-memory transport are used only in the test."
    }
  },
  "step:64": {
    "title": "Connect the real router to the integrated harness",
    "overview": "Each scenario should pass through actual route_query inside the public orchestration function. Use the actual router fixture object and enforce caller permission on the public entry point.",
    "lines": [
      {
        "code": "def run(self, question, allow_web=False):",
        "explanation": "Defines the integrated harness invocation."
      },
      {
        "code": "return resolve_evidence(question, self.chunks, router_fixture(ROUTES), self.correct,",
        "explanation": "Calls real routing and correction orchestration."
      },
      {
        "code": "self.provider, allow_web=allow_web)",
        "explanation": "Provides the lazy search factory and explicit permission."
      }
    ],
    "interview": {
      "question": "Is route classification bypassed in the harness?",
      "answer": "No. The actual router receives a deterministic scripted model response."
    }
  },
  "step:65": {
    "title": "Prove both denied web paths make zero requests",
    "overview": "Test a web recommendation and persistent local weakness with default or explicit false permission. Assert independent provider and request counters as well as the public refusal state.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"index\", [0, 3, 7])",
        "explanation": "Covers web and weak local routes."
      },
      {
        "code": "def test_deny_every_path(index):",
        "explanation": "Defines the zero-request test."
      },
      {
        "code": "h = Harness()",
        "explanation": "Creates independent spies."
      },
      {
        "code": "result = h.run(QUESTIONS[index])",
        "explanation": "Runs default-denied orchestration."
      },
      {
        "code": "assert (result.status, result.reason) == (\"refused\", \"web_permission_required\")",
        "explanation": "Checks a visible explicit refusal."
      },
      {
        "code": "assert result.web_calls == h.opens == len(h.requests) == 0",
        "explanation": "Checks actual factory and transport counters."
      },
      {
        "code": "assert not result.http_attempts and result.search_query is None",
        "explanation": "Checks external audit contains no attempted query."
      },
      {
        "code": "assert len(h.local_calls) == int(index in (3, 7))",
        "explanation": "Verifies local correction only on the local routes."
      }
    ],
    "interview": {
      "question": "What is the strongest proof that web is disabled?",
      "answer": "Zero provider constructions and zero transport requests on both paths."
    }
  },
  "step:66": {
    "title": "Assert permitted local evidence and direct tasks never search",
    "overview": "Even with permission enabled, strong or corrected local results should stay local. Direct text transformations do not require source evidence and should never open the provider either.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"index,status\", [(4, \"local_evidence\"), (5, \"local_evidence\"), (6, \"direct\")])",
        "explanation": "Covers strong, corrected and direct routes."
      },
      {
        "code": "def test_no_unnecessary_web(index, status):",
        "explanation": "Defines no-unnecessary-search test."
      },
      {
        "code": "h = Harness()",
        "explanation": "Constructs independent counters."
      },
      {
        "code": "state = h.run(QUESTIONS[index], True)",
        "explanation": "Runs with permission enabled."
      },
      {
        "code": "assert state.status == status",
        "explanation": "Checks expected route result."
      },
      {
        "code": "assert h.opens == len(h.requests) == state.web_calls == 0",
        "explanation": "Checks zero search operations."
      },
      {
        "code": "assert len(h.local_calls) == int(index != 6)",
        "explanation": "Checks lazy local correction counts."
      },
      {
        "code": "assert len(state.local_evidence) == (0 if index == 6 else 2)",
        "explanation": "Checks expected local evidence count."
      }
    ],
    "interview": {
      "question": "Does permission mean the orchestrator must use web search?",
      "answer": "No. Sufficient local evidence and direct tasks skip web entirely."
    }
  },
  "step:67": {
    "title": "Prove authorized web and weak local routes use one search",
    "overview": "With explicit true permission, send both actual web and weak local routes through the same gate. Verify the real HTTP body contains only sanitized original question terms.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"index\", [0, 3])",
        "explanation": "Covers both permitted web triggers."
      },
      {
        "code": "def test_allowed_paths(index):",
        "explanation": "Defines the positive integration test."
      },
      {
        "code": "h = Harness()",
        "explanation": "Creates recording transport."
      },
      {
        "code": "state = h.run(QUESTIONS[index], True)",
        "explanation": "Runs with explicit permission."
      },
      {
        "code": "assert state.status == \"web_evidence\"",
        "explanation": "Checks permitted web candidate state."
      },
      {
        "code": "assert h.opens == len(h.requests) == state.web_calls == len(state.http_attempts) == 1",
        "explanation": "Checks exactly one logical and HTTP request."
      },
      {
        "code": "assert json.loads(h.requests[0].content)[\"query\"] == QUESTIONS[index]",
        "explanation": "Checks the exact serialized original query."
      },
      {
        "code": "assert state.search_query == QUESTIONS[index]",
        "explanation": "Checks the retained sanitized audit query."
      }
    ],
    "interview": {
      "question": "Does the weak-local web query include retrieved passages?",
      "answer": "No. It contains only sanitized original question text."
    }
  },
  "step:68": {
    "title": "Check actual provider provenance and web candidate metadata",
    "overview": "The real D01 provider returns normalized SearchHit records. Verify the new evidence adapter preserves its exact provided URL, snippet, title and an explicitly tagged source identifier.",
    "lines": [
      {
        "code": "evidence = state.web_evidence[0]",
        "explanation": "Extracts returned candidate evidence."
      },
      {
        "code": "assert (evidence.id, evidence.source_type, evidence.url) == (\"W1\", \"web\", \"https://docs.example/source\")",
        "explanation": "Checks exact provider URL and web source identifier."
      },
      {
        "code": "assert evidence.text == \"Fixture candidate evidence.\"",
        "explanation": "Checks exact normalized snippet."
      },
      {
        "code": "assert (evidence.file, evidence.page, evidence.score) == (None, None, None)",
        "explanation": "Confirms no fabricated local provenance."
      },
      {
        "code": "assert state.local_status == (\"weak_evidence\" if index == 3 else None)",
        "explanation": "Checks actual local weakness for fallback."
      }
    ],
    "interview": {
      "question": "Do web candidates have made-up page numbers?",
      "answer": "No. They retain the actual URL and snippet, with local page metadata absent."
    }
  },
  "step:69": {
    "title": "Inspect actual sanitized wire payload and audit categories",
    "overview": "Use a query containing fictional email and telephone data. Capture the real HTTP serialization, prove that only public search terms are sent and check the audit categories.",
    "lines": [
      {
        "code": "def test_redaction_on_wire():",
        "explanation": "Defines actual redaction wire test."
      },
      {
        "code": "h = Harness()",
        "explanation": "Creates recording transport."
      },
      {
        "code": "state = h.run(QUESTIONS[1], True)",
        "explanation": "Executes the private-format fixture scenario."
      },
      {
        "code": "payload = json.loads(h.requests[0].content)",
        "explanation": "Reads actual HTTP body."
      },
      {
        "code": "assert payload == {\"query\": \"vector index\", \"max_results\": 5, \"search_depth\": \"basic\"}",
        "explanation": "Checks only sanitized public terms and bounded options."
      },
      {
        "code": "assert state.search_query == \"vector index\" and state.redactions == (\"email\", \"phone\")",
        "explanation": "Checks category-only audit."
      },
      {
        "code": "assert \"alice@example.com\" not in repr(state) and \"555-0100\" not in repr(state)",
        "explanation": "Ensures redacted values are not stored in terminal state."
      }
    ],
    "interview": {
      "question": "What is actually transmitted for the email and phone fixture?",
      "answer": "Only vector index, along with the existing search options."
    }
  },
  "step:70": {
    "title": "Reject dangerous or unsupported inputs without provider access",
    "overview": "Some sensitive text cannot reliably be scrubbed. Test a credential-marked query, redaction-only inputs, private path syntax, unsupported Unicode, controls and long token-like segments before search.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"question\", [",
        "explanation": "Starts unsafe-query test cases."
      },
      {
        "code": "\"vector index password=example-secret\", \"alice@example.com\", \"https://example.com/private\",",
        "explanation": "Includes password, email-only and URL-only queries."
      },
      {
        "code": "\"vector index /home/private\", \"café\", \"vector\\nindex\", \"vector abcdefghijklmnopqrstuvwxyz\",",
        "explanation": "Includes paths, unsupported Unicode, controls and tokens."
      },
      {
        "code": "\"vector account number 1234\", \"vector index @unknown\", \"1234-5678-9012-3456\"])",
        "explanation": "Includes explicit markers and ambiguous residual identifiers."
      },
      {
        "code": "def test_unsafe_sanitizer(question):",
        "explanation": "Defines direct sanitizer tests."
      },
      {
        "code": "with pytest.raises(ValueError):",
        "explanation": "Expects controlled rejection."
      },
      {
        "code": "sanitize_query(question)",
        "explanation": "Applies the actual sanitizer."
      }
    ],
    "interview": {
      "question": "Why not send a query that contains only a redacted identifier?",
      "answer": "There are no remaining meaningful public search terms."
    }
  },
  "step:71": {
    "title": "Observe credential refusal and enforce the exact Boolean contract",
    "overview": "A model recommendation and true permission are still insufficient when query safety fails. Test the credential-marked route and ensure truthy strings do not bypass the public permission contract.",
    "lines": [
      {
        "code": "def test_unsafe_gate():",
        "explanation": "Defines the integrated unsafe-query refusal test."
      },
      {
        "code": "h = Harness()",
        "explanation": "Creates independent factory and request counters."
      },
      {
        "code": "state = h.run(QUESTIONS[2], True)",
        "explanation": "Runs the credential-marked web route."
      },
      {
        "code": "assert (state.status, state.reason) == (\"refused\", \"unsafe_search_query\")",
        "explanation": "Checks reason without echoing credential content."
      },
      {
        "code": "assert h.opens == len(h.requests) == state.web_calls == 0",
        "explanation": "Checks zero provider and HTTP calls."
      },
      {
        "code": "with pytest.raises(ValueError):",
        "explanation": "Requires a validation error for nonboolean permission."
      },
      {
        "code": "h.run(QUESTIONS[0], \"false\")",
        "explanation": "Attempts a truthy string rather than actual true."
      }
    ],
    "interview": {
      "question": "Can the string false authorize the public pipeline?",
      "answer": "No. The pipeline requires an actual Boolean."
    }
  },
  "step:72": {
    "title": "Test configured default and strict environment parsing",
    "overview": "Environment values are strings, not Python booleans. Verify missing, true, false and malformed configuration independently and ensure the parser never accepts generic nonempty string truthiness.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"raw,expected\", [(None, False), (\"false\", False), (\"TRUE\", True), (\" true \", True)])",
        "explanation": "Parametrizes documented permission inputs."
      },
      {
        "code": "def test_valid_permission(raw, expected):",
        "explanation": "Defines valid configuration test."
      },
      {
        "code": "assert parse_allow_web(raw) is expected",
        "explanation": "Checks actual Boolean identity."
      },
      {
        "code": "@pytest.mark.parametrize(\"raw\", [\"\", \"yes\", \"1\", \"on\"])",
        "explanation": "Parametrizes ambiguous values."
      },
      {
        "code": "def test_invalid_permission(raw):",
        "explanation": "Defines invalid configuration test."
      },
      {
        "code": "with pytest.raises(ValueError): parse_allow_web(raw)",
        "explanation": "Requires controlled rejection."
      }
    ],
    "interview": {
      "question": "Will ALLOW_WEB=1 enable external search?",
      "answer": "No. Only the documented true spelling is accepted."
    }
  },
  "step:73": {
    "title": "Verify permitted empty and failed provider outcomes refuse",
    "overview": "A permitted web call can return no usable evidence or fail at the HTTP boundary. Test empty results, invalid URLs, malformed response and server failure without hidden retries.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"response,http_status,reason\", [",
        "explanation": "Parametrizes controlled failed-provider responses."
      },
      {
        "code": "({\"results\": []}, 200, \"no_web_evidence\"),",
        "explanation": "Includes an empty candidate list."
      },
      {
        "code": "({\"results\": [{\"title\": \"x\", \"url\": \"file:///private\", \"content\": \"x\"}]}, 200, \"search_invalid_url\"),",
        "explanation": "Includes a forbidden source URL."
      },
      {
        "code": "({\"results\": \"bad\"}, 200, \"search_invalid_results\"),",
        "explanation": "Includes malformed result structure."
      },
      {
        "code": "({\"error\": \"unavailable\"}, 503, \"search_transient_http\")])",
        "explanation": "Includes HTTP service failure."
      },
      {
        "code": "def test_failed_search(response, http_status, reason):",
        "explanation": "Defines the integrated failure test."
      },
      {
        "code": "h = Harness(response, http_status)",
        "explanation": "Creates the specified provider response."
      },
      {
        "code": "state = h.run(QUESTIONS[0], True)",
        "explanation": "Executes the actual permitted web path."
      }
    ],
    "interview": {
      "question": "What happens when permission is true but search fails?",
      "answer": "The system explicitly refuses instead of inventing evidence or retrying indefinitely."
    }
  },
  "step:74": {
    "title": "Assert failure counts and deduplicate returned URLs",
    "overview": "Search failures must not be hidden by retry or fallback. Assert one actual attempt and no returned evidence; independently verify deduplication of repeated exact URL records.",
    "lines": [
      {
        "code": "assert state.status == \"refused\" and state.reason == reason",
        "explanation": "Checks explicit refusal and reason."
      },
      {
        "code": "assert h.opens == len(h.requests) == state.web_calls == 1",
        "explanation": "Checks exactly one request and call."
      },
      {
        "code": "assert len(state.http_attempts) == 1 and not state.web_evidence",
        "explanation": "Checks the actual attempt and absent evidence."
      },
      {
        "code": "def test_duplicate_urls():",
        "explanation": "Defines duplicate-source test."
      },
      {
        "code": "item = {\"title\": \"x\", \"url\": \"https://docs.example/x\", \"content\": \"x\"}",
        "explanation": "Creates one normalized fixture source."
      },
      {
        "code": "state = Harness({\"results\": [item, item]}).run(QUESTIONS[0], True)",
        "explanation": "Returns it twice through actual search."
      },
      {
        "code": "assert len(state.web_evidence) == 1",
        "explanation": "Checks one retained URL."
      }
    ],
    "interview": {
      "question": "Why collapse duplicate exact URLs?",
      "answer": "Duplicated provider results must not inflate the number of distinct candidates."
    }
  },
  "step:75": {
    "title": "Retain previously accepted local evidence on refusal",
    "overview": "An invalid corrective rewrite can still leave one original local hit. Verify denied fallback preserves that original passage and its file metadata without presenting a grounded final answer.",
    "lines": [
      {
        "code": "def test_preserve_weak_local():",
        "explanation": "Defines weak-evidence preservation test."
      },
      {
        "code": "h = Harness()",
        "explanation": "Creates independent counters."
      },
      {
        "code": "state = h.run(QUESTIONS[7], False)",
        "explanation": "Runs the prior one-hit correction case."
      },
      {
        "code": "assert state.status == \"refused\" and state.local_status == \"weak_evidence\"",
        "explanation": "Checks explicit refusal despite one accepted passage."
      },
      {
        "code": "assert [e.id for e in state.local_evidence] == [\"E1\"]",
        "explanation": "Checks original evidence identity."
      },
      {
        "code": "assert state.local_evidence[0].source_type == \"local\"",
        "explanation": "Checks local source tag."
      },
      {
        "code": "assert state.local_evidence[0].file == \"fixture-cache.pdf\"",
        "explanation": "Checks original source file."
      },
      {
        "code": "assert h.opens == len(h.requests) == 0",
        "explanation": "Checks no external work."
      }
    ],
    "interview": {
      "question": "Does refusal erase previously accepted local evidence?",
      "answer": "No. It remains separately available with original metadata."
    }
  },
  "step:76": {
    "title": "Reject stale correction state before the guarded search",
    "overview": "A bad integration could pass a prior result for a different request. Deliberately modify the returned original question and prove the orchestrator refuses before any provider access.",
    "lines": [
      {
        "code": "def test_mismatched_correction():",
        "explanation": "Defines mismatched correction test."
      },
      {
        "code": "h = Harness()",
        "explanation": "Creates integrated harness."
      },
      {
        "code": "def stale(question):",
        "explanation": "Defines an altered correction callback."
      },
      {
        "code": "return replace(h.correct(question), original_question=\"different\")",
        "explanation": "Deliberately changes only the original question."
      },
      {
        "code": "state = resolve_evidence(QUESTIONS[3], h.chunks, router_fixture(ROUTES), stale, h.provider, allow_web=True)",
        "explanation": "Runs actual orchestration with the stale result."
      },
      {
        "code": "assert state.reason == \"local_state_mismatch\" and state.status == \"refused\"",
        "explanation": "Checks explicit mismatch refusal."
      },
      {
        "code": "assert h.opens == len(h.requests) == 0",
        "explanation": "Checks zero provider operations."
      }
    ],
    "interview": {
      "question": "Why refuse mismatched local state rather than search automatically?",
      "answer": "The evidence provenance is invalid and must not silently authorize a new external search."
    }
  },
  "step:77": {
    "title": "Verify CLI never constructs Tavily when permission is disabled",
    "overview": "Use the actual CLI with Tavily selected and no authorization. Patch only the constructor to record an independent failure if called; prove both external triggers remain blocked.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"index\", [0, 3])",
        "explanation": "Tests explicit web and local weakness triggers."
      },
      {
        "code": "def test_cli_tavily_denied(index, monkeypatch, capsys):",
        "explanation": "Defines actual CLI denial tests."
      },
      {
        "code": "monkeypatch.delenv(\"ALLOW_WEB\", raising=False)",
        "explanation": "Removes permission configuration."
      },
      {
        "code": "monkeypatch.setattr(cli, \"tavily_client\", lambda key: pytest.fail(\"Tavily constructed\"))",
        "explanation": "Makes unexpected Tavily construction fail the test."
      },
      {
        "code": "monkeypatch.setattr(\"sys.argv\", [\"web-fallback\", \"--corpus\", str(CORPUS), \"--route-labels\", str(ROUTES),",
        "explanation": "Sets actual CLI arguments and files."
      },
      {
        "code": "\"--correction-cases\", str(CORRECTIONS), \"--provider\", \"tavily\", QUESTIONS[index]])",
        "explanation": "Selects Tavily without permission."
      },
      {
        "code": "assert cli.main() == 0",
        "explanation": "Checks completed refusal exit."
      },
      {
        "code": "assert json.loads(capsys.readouterr().out)[\"reason\"] == \"web_permission_required\"",
        "explanation": "Checks the structured web permission denial."
      }
    ],
    "interview": {
      "question": "Does choosing Tavily itself authorize the CLI to open it?",
      "answer": "No. Both explicit web and weak local routes deny before construction."
    }
  },
  "step:78": {
    "title": "Inspect authored source files",
    "overview": "The authored code and fixture files are complete. List the actual source, test and label paths without generated files before checking the metadata and installing the project.",
    "lines": [
      {
        "code": "find src tests fixtures -type f \\( -name \"*.py\" -o -name \"*.jsonl\" \\) | sort",
        "explanation": "Lists the authored Python and fixture files."
      }
    ],
    "interview": {
      "question": "Why exclude generated cache files?",
      "answer": "They are produced by tooling rather than written as part of the lesson."
    }
  },
  "step:79": {
    "title": "Inspect complete package metadata",
    "overview": "Review the declared earlier packages, local source paths and console script. The installed project must use actual prior modules rather than hidden copied implementations or stand-ins.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Displays the authored metadata."
      }
    ],
    "interview": {
      "question": "Which console command invokes the new package?",
      "answer": "web-fallback."
    }
  },
  "step:80": {
    "title": "Generate a reproducible dependency lock",
    "overview": "Resolve exact pinned dependencies including all required local projects. Store the complete dependency lock in the repository so the tested installation can be repeated by other learners.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Resolves and records the dependency graph."
      }
    ],
    "interview": {
      "question": "What is captured in uv.lock?",
      "answer": "The resolved dependency versions and source locations."
    }
  },
  "step:81": {
    "title": "Install the locked project environment",
    "overview": "Install the locked package environment and existing integrations. Dependency installation may contact the package registry; no actual web search service or trained model is required for the tests.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the exact locked dependencies."
      }
    ],
    "interview": {
      "question": "Why use --locked during installation?",
      "answer": "It prevents silently changing the recorded dependency graph."
    }
  },
  "step:82": {
    "title": "Inspect installed project contents",
    "overview": "Inspect project files and the hidden environment after installation. The command and dependencies are now present; use them to demonstrate permission decisions without real external access.",
    "lines": [
      {
        "code": "ls -a",
        "explanation": "Displays hidden and ordinary project files."
      }
    ],
    "interview": {
      "question": "Where is the installed command on Unix?",
      "answer": "In the isolated .venv/bin directory."
    }
  },
  "step:83": {
    "title": "Deny the explicit web route before constructing Tavily",
    "overview": "First try a scripted web recommendation while permission is unset. Even with Tavily selected and no key configured, the command returns a refusal without constructing the provider.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl --provider tavily 'vector index'",
        "explanation": "Runs the actual default-denied web path."
      }
    ],
    "interview": {
      "question": "What is the recorded web request count?",
      "answer": "Zero. The provider is never opened."
    }
  },
  "step:84": {
    "title": "Deny web fallback after weak local correction",
    "overview": "Run the actual earlier persistent weak scenario with web permission explicitly false. The local retrieval and correction execute, but the same gate prevents any search request.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=false uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl --provider tavily 'Which backup protects data from power outages?'",
        "explanation": "Runs local correction and denies the weak-result web fallback."
      }
    ],
    "interview": {
      "question": "Does the correction rewrite grant web permission?",
      "answer": "No. The shared gate still denies the external request."
    }
  },
  "step:85": {
    "title": "Return permitted source-tagged candidates using the earlier fake search",
    "overview": "Now explicitly enable the web path while retaining the earlier fake transport. The real search function returns two normalized candidates, preserves their fixture URLs and records one request.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'vector index'",
        "explanation": "Runs the authorized search through the previous fake HTTP transport."
      }
    ],
    "interview": {
      "question": "Are these example-domain URLs verified live research sources?",
      "answer": "No. They are exact strings from the deterministic fake provider."
    }
  },
  "step:86": {
    "title": "Redact fictional email and phone data before search",
    "overview": "The original fixture contains a fictional email address and telephone number. The sanitizer removes both, and the earlier fake provider receives only the public search terms.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'vector index alice@example.com +1 (512) 555-0100'",
        "explanation": "Runs the actual sanitizer and fake search on public terms only."
      }
    ],
    "interview": {
      "question": "Which redaction kinds should appear in the audit?",
      "answer": "Email and phone, with no original sensitive values."
    }
  },
  "step:87": {
    "title": "Refuse a credential-marked question even with permission",
    "overview": "A trusted true flag does not permit unsafe content. The credential marker makes the query too risky for this limited sanitizer, so no provider is opened.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl --provider tavily 'vector index password=example-secret'",
        "explanation": "Exercises the second security boundary after explicit authorization."
      }
    ],
    "interview": {
      "question": "Can authorization override the mandatory query safety check?",
      "answer": "No. Unsafe input still refuses before creating Tavily."
    }
  },
  "step:88": {
    "title": "Prefer corrected sufficient local evidence despite web permission",
    "overview": "The exact earlier noisy query improves to two relevant passages after bounded correction. The orchestrator preserves those local records and never opens a search provider, despite permission.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'How does the query lookup work, not the cache, vector, model or backup?'",
        "explanation": "Runs actual bounded local correction and returns tagged local evidence."
      }
    ],
    "interview": {
      "question": "Which local evidence IDs remain selected here?",
      "answer": "E8 and E2 in their original selected retrieval order."
    }
  },
  "step:89": {
    "title": "Return the validated direct task without any source search",
    "overview": "A literal uppercase transformation requires no factual evidence. The existing router validates this direct task, and the fallback preserves the task without retrieval or web searching.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'Uppercase this text: \"local retrieval\"'",
        "explanation": "Returns the source-free direct task for later generation."
      }
    ],
    "interview": {
      "question": "Does the fallback itself generate a transformed answer?",
      "answer": "No. It preserves the validated transformation task for the next stage."
    }
  },
  "step:90": {
    "title": "Refuse permitted fallback with no returned candidates",
    "overview": "The same weak local question now has web permission. The original fake provider only supports its known vector-index query, so this permitted lookup returns no candidates and refuses.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'Which backup protects data from power outages?'",
        "explanation": "Runs the actual allowed weak path with an empty fixture response."
      }
    ],
    "interview": {
      "question": "Does a completed HTTP search establish that evidence exists?",
      "answer": "No. An empty result is explicitly refused."
    }
  },
  "step:91": {
    "title": "Reject ambiguous permission configuration",
    "overview": "Try an ambiguous permission value rather than the documented true or false strings. The command rejects configuration before constructing the router, correction pipeline or web provider.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=yes uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl 'vector index'",
        "explanation": "Exercises strict permission configuration validation."
      }
    ],
    "interview": {
      "question": "What exit status indicates malformed configuration?",
      "answer": "Exit one, with a generic controlled error."
    }
  },
  "step:92": {
    "title": "Run the integrated permission and wire contract tests",
    "overview": "Run every contract test, including default denial on both web paths, independent provider and HTTP counters, actual serialized sanitization, accepted candidate metadata and controlled refusal paths.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the complete locked test suite."
      }
    ],
    "interview": {
      "question": "How do the tests establish zero web requests?",
      "answer": "Independent spies check that the provider factory is never opened and the mock HTTP handler is never invoked."
    }
  },
  "step:93": {
    "title": "Optional: run genuine local routing and correction",
    "overview": "The fixture tests exercised actual pipeline functions but scripted all model responses. To later evaluate real classification and correction, first confirm the prior local Ollama setup.",
    "lines": [
      {
        "code": "ollama --version",
        "explanation": "Checks the optional local model runtime."
      }
    ],
    "interview": {
      "question": "Are real models necessary for the permission contract checks?",
      "answer": "No. The gate is deterministic code and the tests exercise it through actual integration paths."
    }
  },
  "step:94": {
    "title": "Optional: permit an authorized public Tavily search",
    "overview": "Only after public query approval, configure a valid Tavily key securely in your local environment. This optional command makes an actual external request if authorization and sanitization pass.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB ALLOW_WEB=true uv run --locked web-fallback --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --route-labels fixtures/routes.jsonl --correction-cases ../../ai-d03-m05-query-rewriter-corrective-retrieval/project/fixtures/cases.jsonl --provider tavily 'vector index'",
        "explanation": "Selects the actual Tavily provider for an approved query."
      }
    ],
    "interview": {
      "question": "What must be approved before a real search?",
      "answer": "The destination and public search content; the flag and configured key alone do not identify all private information."
    }
  },
  "intro": {
    "title": "Introduction — permission before external research",
    "intro": "Build a permission-gated evidence orchestrator that reuses the real Day 01 search tool, Day 03 router and bounded corrective retrieval. Both web recommendations and weak local evidence reach one fail-closed gate; only permitted sanitized original query text can reach a search provider. Prefer sufficient local evidence and keep direct tasks separate.",
    "sections": [
      {
        "title": "What we build",
        "text": "Both externally routed questions and weak local correction reach exactly the same gate. The orchestrator never opens a provider before checking explicit permission and the sanitizer."
      },
      {
        "title": "Why a single gate?",
        "text": "A model prediction may recommend web, but it cannot grant authorization. A centralized gate also protects the weak-local fallback path, which is easy to overlook."
      },
      {
        "title": "Prerequisites and limitations",
        "text": "Python 3.12, uv 0.13.15, D01-M03 web-search-tool, actual D03-M03 router, D03-M05 corrective retrieval and earlier packages. Uses actual local vector-store ranking on deterministic embeddings, scripted router/grade/rewrite responses and original fake or mocked real Tavily HTTP transport. No live Tavily or model inference executed; candidate relevance and original Day 02 comparison remain pending. The sanitizer is a limited ASCII teaching policy, not a complete private-data detector. This browser is a static guided replay."
      },
      {
        "title": "Learning roadmap",
        "text": "Install the actual earlier packages with pinned dependencies. → Parse trusted permission and sanitize supported identifier formats. → Define source-tagged evidence and one lazy provider gate. → Integrate web and weak-local routing paths with a default refusal. → Run the installed CLI through denied, permitted and direct/local cases. → Verify actual zero-call and sanitized wire contracts."
      },
      {
        "title": "Quick check",
        "text": "Why is a recommended web route not permission to make an external request?"
      }
    ],
    "interview": {
      "question": "How does permission differ from route classification?",
      "answer": "Classification recommends a way to obtain evidence; trusted permission independently decides whether external search is authorized."
    }
  },
  "step:95": {
    "title": "Your finished permission-gated web fallback",
    "overview": "The installed CLI returns actual typed refusal, local evidence, direct task or permitted web candidates. Independent request spies verify denied and allowed behavior, not real provider quality.",
    "lines": [],
    "interview": {
      "question": "Why do web candidates still need independent grounding checks?",
      "answer": "They may be irrelevant, inaccurate or malicious despite valid URLs and permission."
    }
  },
  "step:96": {
    "title": "Learning and confidence checklist",
    "overview": "Review the concrete authorization, sanitization, evidence and transport skills before integrating grounding. Revisit the corresponding actual code step if you cannot explain a required safety boundary.",
    "lines": [],
    "interview": {
      "question": "Which downstream component should validate the evidence before making claims?",
      "answer": "The next grounded draft and hallucination grader, with separate validation for direct tasks."
    },
    "review": true
  }
};
