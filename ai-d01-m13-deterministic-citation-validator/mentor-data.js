window.MINI_MENTOR={
  "step:1": {
    "title": "Find the cloned repository",
    "overview": "Begin from the repository root because this lesson imports packages from existing sibling mini-projects. Keeping the same directory structure preserves those checked paths.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the shell working directory."
      }
    ],
    "interview": {
      "question": "Why start from the repository root?",
      "answer": "The new project uses sibling packages through relative paths."
    }
  },
  "step:2": {
    "title": "Make the validator directory",
    "overview": "Keep the next lesson isolated in its own directory. This creates a place for the new validator without editing the previous report writer source.",
    "lines": [
      {
        "code": "mkdir -p ai-d01-m13-deterministic-citation-validator/project",
        "explanation": "Creates the project source directory."
      }
    ],
    "interview": {
      "question": "What does mkdir -p do?",
      "answer": "Creates missing directories, including their parents."
    }
  },
  "step:3": {
    "title": "Enter the new directory",
    "overview": "Enter the source directory before using relative paths. From here the package manager can resolve the other mini-projects using their documented sibling locations.",
    "lines": [
      {
        "code": "cd ai-d01-m13-deterministic-citation-validator/project",
        "explanation": "Enters the project directory."
      }
    ],
    "interview": {
      "question": "What does cd change here?",
      "answer": "The shell's current working directory."
    }
  },
  "step:4": {
    "title": "Verify Python",
    "overview": "The earlier agent packages and this validator share Python three point twelve. Confirm its installed version before creating the new reproducible environment.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Reports the interpreter version."
      }
    ],
    "interview": {
      "question": "Which Python series must match the earlier projects?",
      "answer": "Python 3.12."
    }
  },
  "step:5": {
    "title": "Verify uv",
    "overview": "We use the same dependency manager as previous agent projects to install exact local package versions and prepare an environment for the citation tests.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Prints the uv version."
      }
    ],
    "interview": {
      "question": "Why use the same package manager?",
      "answer": "It resolves and installs the pinned prior packages consistently."
    }
  },
  "step:6": {
    "title": "Create the package folder",
    "overview": "Create a folder for the importable validator code. The src layout keeps implementation, tests and package metadata separate while supporting later reuse by agents.",
    "lines": [
      {
        "code": "mkdir -p src/citation_validator",
        "explanation": "Makes the package source folder."
      }
    ],
    "interview": {
      "question": "What is the purpose of the src folder?",
      "answer": "It contains the installable package source."
    }
  },
  "step:7": {
    "title": "Create a separate test folder",
    "overview": "Set aside a folder for checks that run the new parser and actual earlier writer. Tests belong outside the application so they can verify contracts independently.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the test directory."
      }
    ],
    "interview": {
      "question": "Why keep test source separate?",
      "answer": "Tests exercise the application without becoming production functions."
    }
  },
  "file:pyproject.toml": {
    "title": "Create pyproject.toml",
    "overview": "Create the empty file for this part of the citation validator before adding content, so the explorer tracks its real creation step.",
    "lines": [
      {
        "code": "touch pyproject.toml",
        "explanation": "Creates the empty file."
      }
    ],
    "interview": {
      "question": "Which command creates pyproject.toml before editing?",
      "answer": "touch pyproject.toml."
    }
  },
  "step:9": {
    "title": "Select the pinned build backend",
    "overview": "Start with the reproducible setuptools backend used throughout Day One. This tells uv how to turn the new source directory into an installable package.",
    "lines": [
      {
        "code": "[build-system]",
        "explanation": "Starts package build settings."
      },
      {
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins the tested setuptools version."
      },
      {
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects its build backend."
      }
    ],
    "interview": {
      "question": "Which backend builds the package?",
      "answer": "setuptools.build_meta."
    }
  },
  "step:10": {
    "title": "Require the actual sibling interfaces",
    "overview": "Declare our three direct dependencies instead of copying their code. They supply the source registry, earlier writer output and the safe ratio calculation.",
    "lines": [
      {
        "code": "[project]",
        "explanation": "Starts package project metadata."
      },
      {
        "code": "name = \"deterministic-citation-validator\"",
        "explanation": "Names the new distribution."
      },
      {
        "code": "version = \"0.1.0\"",
        "explanation": "Pins this interface version."
      },
      {
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Requires Python 3.12."
      },
      {
        "code": "dependencies = [\"citation-aware-report-writer==0.1.0\",",
        "explanation": "Pins the actual prior report writer."
      },
      {
        "code": "\"search-evidence-store==0.1.0\", \"evaluation-metrics==0.1.0\"]",
        "explanation": "Pins the actual registry and metric utilities."
      }
    ],
    "interview": {
      "question": "Why depend on evaluation-metrics?",
      "answer": "It supplies the shared denominator and undefined-rate policy."
    }
  },
  "step:11": {
    "title": "Register the validator command",
    "overview": "Expose a console command entry point so a user can run the validator after installation. Then tell setuptools where its importable Python package lives.",
    "lines": [
      {
        "code": "[project.scripts]",
        "explanation": "Starts console command settings."
      },
      {
        "code": "validate-citations = \"citation_validator.cli:main\"",
        "explanation": "Maps the command to its Python entry point."
      },
      {
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Starts package discovery settings."
      },
      {
        "code": "where = [\"src\"]",
        "explanation": "Looks for packages beneath src."
      }
    ],
    "interview": {
      "question": "Which function is called by validate-citations?",
      "answer": "citation_validator.cli.main."
    }
  },
  "step:12": {
    "title": "Resolve earlier research packages",
    "overview": "The report writer depends on the earlier research graph and evidence extraction packages. Point uv at those existing source directories so the actual implementation is used.",
    "lines": [
      {
        "code": "[tool.uv.sources]",
        "explanation": "Starts local dependency path mappings."
      },
      {
        "code": "bounded-research-loop = { path = \"../../ai-d01-m11-bounded-research-loop/project\" }",
        "explanation": "Maps the earlier bounded research loop."
      },
      {
        "code": "parallel-researchers = { path = \"../../ai-d01-m10-parallel-researchers/project\" }",
        "explanation": "Maps the parallel researcher implementation."
      },
      {
        "code": "research-question-planner = { path = \"../../ai-d01-m09-research-question-planner/project\" }",
        "explanation": "Maps the planning package."
      },
      {
        "code": "langgraph-state-reducers = { path = \"../../ai-d01-m08-langgraph-state-reducers/project\" }",
        "explanation": "Maps graph state and reducers."
      },
      {
        "code": "grounded-claim-extraction = { path = \"../../ai-d01-m07-grounded-claim-extraction/project\" }",
        "explanation": "Maps grounded claim extraction."
      },
      {
        "code": "structured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }",
        "explanation": "Maps the structured-output package."
      },
      {
        "code": "search-evidence-store = { path = \"../../ai-d01-m06-search-evidence-store/project\" }",
        "explanation": "Maps the evidence registry."
      }
    ],
    "interview": {
      "question": "Why map transitive sibling packages?",
      "answer": "The writer imports them and uv must find their source."
    }
  },
  "step:13": {
    "title": "Connect the registry writer and metrics",
    "overview": "Complete the local path mappings for supporting model, search, HTTP and record packages. The final two paths point directly to our earlier writer and metric utilities.",
    "lines": [
      {
        "code": "prompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }",
        "explanation": "Maps prompt-message controls."
      },
      {
        "code": "web-search-tool = { path = \"../../ai-d01-m03-web-search-tool/project\" }",
        "explanation": "Maps the search tool implementation."
      },
      {
        "code": "http-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }",
        "explanation": "Maps the HTTP client."
      },
      {
        "code": "source-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }",
        "explanation": "Maps the typed source catalog."
      },
      {
        "code": "citation-aware-report-writer = { path = \"../../ai-d01-m12-citation-aware-report-writer/project\" }",
        "explanation": "Maps the actual citation-aware report writer."
      },
      {
        "code": "evaluation-metrics = { path = \"../../ai-d01-m25-evaluation-metrics/project\" }",
        "explanation": "Maps the actual evaluation metric package."
      }
    ],
    "interview": {
      "question": "What must stay stable when reusing these paths?",
      "answer": "Each sibling package's published interface and version."
    }
  },
  "step:14": {
    "title": "Pin pytest for this project",
    "overview": "Add a reproducible development test runner while keeping the production dependency list limited to the existing packages that the validator actually uses for its behavior.",
    "lines": [
      {
        "code": "[dependency-groups]",
        "explanation": "Starts development dependency groups."
      },
      {
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins the test runner version."
      }
    ],
    "interview": {
      "question": "Why add pytest separately?",
      "answer": "It checks behavior but is not part of the runtime verifier."
    }
  },
  "file:src/citation_validator/__init__.py": {
    "title": "Create src/citation_validator/__init__.py",
    "overview": "Create the empty file for this part of the citation validator before adding content, so the explorer tracks its real creation step.",
    "lines": [
      {
        "code": "touch src/citation_validator/__init__.py",
        "explanation": "Creates the empty file."
      }
    ],
    "interview": {
      "question": "Which command creates src/citation_validator/__init__.py before editing?",
      "answer": "touch src/citation_validator/__init__.py."
    }
  },
  "step:16": {
    "title": "Expose the validator package version",
    "overview": "Publish the first interface version of this new build so later semantic validation and rewrite gates can depend on the actual package, not duplicated code.",
    "lines": [
      {
        "code": "\"\"\"Deterministic, versioned citation validation.\"\"\"",
        "explanation": "Describes the validator module."
      },
      {
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Exposes its public version."
      }
    ],
    "interview": {
      "question": "What is the validator version?",
      "answer": "0.1.0."
    }
  },
  "step:17": {
    "title": "Read the pinned configuration",
    "overview": "Inspect the package settings before writing more logic. The dependency paths reveal how the new project fits into the actual sequence of earlier reusable components.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Prints the authored package configuration."
      }
    ],
    "interview": {
      "question": "What does cat show?",
      "answer": "The contents of the chosen file."
    }
  },
  "file:src/citation_validator/parsing.py": {
    "title": "Create src/citation_validator/parsing.py",
    "overview": "Create the empty file for this part of the citation validator before adding content, so the explorer tracks its real creation step.",
    "lines": [
      {
        "code": "touch src/citation_validator/parsing.py",
        "explanation": "Creates the empty file."
      }
    ],
    "interview": {
      "question": "Which command creates src/citation_validator/parsing.py before editing?",
      "answer": "touch src/citation_validator/parsing.py."
    }
  },
  "step:19": {
    "title": "Import regular expression tools",
    "overview": "Regular expressions are small text patterns used to find structured fragments. Import Python's built-in pattern module and dataclass decorator to describe each detected marker.",
    "lines": [
      {
        "code": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"",
        "explanation": "Describes the restricted parsing grammar."
      },
      {
        "code": "import re",
        "explanation": "Imports regular expression operations."
      },
      {
        "code": "from dataclasses import dataclass",
        "explanation": "Imports typed record construction."
      }
    ],
    "interview": {
      "question": "What does the re module provide?",
      "answer": "Pattern matching and text substitution tools."
    }
  },
  "step:20": {
    "title": "Define the marker and sentence grammar",
    "overview": "Only bracketed positive integer markers are accepted. A separate token pattern also finds malformed brackets and escaped characters, while sentence boundaries and bullets use their own patterns.",
    "lines": [
      {
        "code": "# A backslash escapes its next character; other unescaped brackets are reserved.",
        "explanation": "Documents escaped literal behavior."
      },
      {
        "code": "TOKEN = re.compile(r\"\\\\.|\\[[^\\[\\]\\n]*(?:\\]|(?=\\[|$))|\\]\")",
        "explanation": "Recognizes escapes and bracket candidates."
      },
      {
        "code": "NUMBER = re.compile(r\"\\[([1-9][0-9]{0,8})\\]\")",
        "explanation": "Accepts canonical positive numeric references."
      },
      {
        "code": "END = re.compile(r\"[.!?](?=\\s|$)\")",
        "explanation": "Matches punctuation followed by whitespace or end."
      },
      {
        "code": "BULLET = re.compile(r\"^\\s*(?:[-*+]\\s+|[0-9]+\\.\\s+)\")",
        "explanation": "Recognizes an optional Markdown list prefix."
      }
    ],
    "interview": {
      "question": "Why detect malformed brackets separately from valid ones?",
      "answer": "Invalid candidates must be flagged instead of silently ignored."
    }
  },
  "step:21": {
    "title": "Create a typed marker record",
    "overview": "Record each citation candidate's starting position, ending position and original spelling. A valid numeric reference stores an integer; a malformed candidate stores no numeric ID.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Freezes each parsed marker record."
      },
      {
        "code": "class Marker:",
        "explanation": "Defines the marker record."
      },
      {
        "code": "start: int",
        "explanation": "Stores the start offset."
      },
      {
        "code": "end: int",
        "explanation": "Stores the exclusive end offset."
      },
      {
        "code": "raw: str",
        "explanation": "Keeps the original input token."
      },
      {
        "code": "source_id: int | None",
        "explanation": "Stores a parsed ID or None."
      }
    ],
    "interview": {
      "question": "Why keep both raw and parsed marker values?",
      "answer": "Errors can display the exact input even when parsing fails."
    }
  },
  "step:22": {
    "title": "Find candidates while honoring escapes",
    "overview": "Scan text from left to right using the candidate expression. Ignore backslash-escaped characters so literal square brackets in report content are not mistaken for actual citations.",
    "lines": [
      {
        "code": "def markers(text: str) -> list[Marker]:",
        "explanation": "Declares the candidate scanner."
      },
      {
        "code": "result = []",
        "explanation": "Starts the marker list."
      },
      {
        "code": "for token in TOKEN.finditer(text):",
        "explanation": "Iterates each regex match."
      },
      {
        "code": "raw = token.group()",
        "explanation": "Extracts original matched text."
      },
      {
        "code": "if raw.startswith(\"\\\\\"):",
        "explanation": "Detects an escaped token."
      },
      {
        "code": "continue",
        "explanation": "Skips the escaped character."
      }
    ],
    "interview": {
      "question": "What is an escaped bracket?",
      "answer": "A literal bracket preceded by a backslash."
    }
  },
  "step:23": {
    "title": "Accept only canonical numeric markers",
    "overview": "For each remaining candidate, check the complete token against the numeric expression. Convert a successful match to an integer and preserve malformed tokens with None.",
    "lines": [
      {
        "code": "match = NUMBER.fullmatch(raw)",
        "explanation": "Checks the complete token against the numeric grammar."
      },
      {
        "code": "number = int(match.group(1)) if match else None",
        "explanation": "Parses the number or records invalid syntax."
      },
      {
        "code": "result.append(Marker(token.start(), token.end(), raw, number))",
        "explanation": "Stores the exact span and parsed ID."
      },
      {
        "code": "return result",
        "explanation": "Returns the markers in encounter order."
      }
    ],
    "interview": {
      "question": "Why use fullmatch instead of search?",
      "answer": "The entire token must conform to the citation format."
    }
  },
  "step:24": {
    "title": "Prepare sentence splitting",
    "overview": "Remove ordinary list prefixes before examining punctuation. Build a mutable character list and a lookup map so punctuation inside citation tokens cannot create false sentence breaks.",
    "lines": [
      {
        "code": "def sentence_units(line: str) -> list[str]:",
        "explanation": "Declares the sentence splitting helper."
      },
      {
        "code": "\"\"\"Split at punctuation outside markers; attach trailing citations left.\"\"\"",
        "explanation": "Documents its boundary and attachment policy."
      },
      {
        "code": "text = BULLET.sub(\"\", line).strip()",
        "explanation": "Removes a bullet prefix and surrounding whitespace."
      },
      {
        "code": "found = markers(text)",
        "explanation": "Finds the citation candidates."
      },
      {
        "code": "masked = list(text)",
        "explanation": "Creates a mutable copy of characters."
      },
      {
        "code": "starts = {}",
        "explanation": "Prepares marker span lookup."
      }
    ],
    "interview": {
      "question": "Why mask markers before sentence splitting?",
      "answer": "Punctuation inside broken references should not split the claim."
    }
  },
  "step:25": {
    "title": "Mask tokens and scan boundaries",
    "overview": "Replace candidate characters with spaces while retaining their original positions. Then scan the masked text for punctuation boundaries and skip any already consumed by a previous sentence.",
    "lines": [
      {
        "code": "for marker in found:",
        "explanation": "Iterates detected markers."
      },
      {
        "code": "masked[marker.start:marker.end] = \" \" * (marker.end - marker.start)",
        "explanation": "Masks marker characters without shifting offsets."
      },
      {
        "code": "starts[marker.start] = marker.end",
        "explanation": "Maps each token start to its end."
      },
      {
        "code": "result = []",
        "explanation": "Starts the sentence list."
      },
      {
        "code": "start = 0",
        "explanation": "Points to the first unconsumed character."
      },
      {
        "code": "for boundary in END.finditer(\"\".join(masked)):",
        "explanation": "Finds punctuation outside candidate tokens."
      },
      {
        "code": "if boundary.end() <= start:",
        "explanation": "Checks already consumed boundaries."
      },
      {
        "code": "continue",
        "explanation": "Skips them."
      }
    ],
    "interview": {
      "question": "Why preserve character offsets during masking?",
      "answer": "They let the splitter return exact slices of the original line."
    }
  },
  "step:26": {
    "title": "Attach trailing citations to the prior sentence",
    "overview": "After terminal punctuation, advance over spaces and consecutive citation markers. Stop when the next ordinary character begins so a writer citation after punctuation stays with its claim.",
    "lines": [
      {
        "code": "stop = boundary.end()",
        "explanation": "Begins after the detected punctuation."
      },
      {
        "code": "while stop < len(text):",
        "explanation": "Continues until reaching the end of text."
      },
      {
        "code": "if text[stop].isspace():",
        "explanation": "Checks whitespace."
      },
      {
        "code": "stop += 1",
        "explanation": "Moves past one space character."
      },
      {
        "code": "elif stop in starts:",
        "explanation": "Checks for a token at this offset."
      },
      {
        "code": "stop = starts[stop]",
        "explanation": "Moves past the marker span."
      },
      {
        "code": "else:",
        "explanation": "Handles the next ordinary character."
      },
      {
        "code": "break",
        "explanation": "Ends extension."
      }
    ],
    "interview": {
      "question": "Where does a reference after a period belong?",
      "answer": "It attaches to the preceding sentence under this policy."
    }
  },
  "step:27": {
    "title": "Preserve each original sentence unit",
    "overview": "Append the original unmasked slice, then move to the next segment. Any final fragment without terminal punctuation is still returned because a draft may omit a period.",
    "lines": [
      {
        "code": "result.append(text[start:stop].strip())",
        "explanation": "Returns the original text slice for this unit."
      },
      {
        "code": "start = stop",
        "explanation": "Advances the next sentence start."
      },
      {
        "code": "if text[start:].strip():",
        "explanation": "Checks for a remaining nonblank fragment."
      },
      {
        "code": "result.append(text[start:].strip())",
        "explanation": "Appends the final fragment."
      },
      {
        "code": "return result",
        "explanation": "Returns all sentence units."
      }
    ],
    "interview": {
      "question": "Why preserve a final fragment without punctuation?",
      "answer": "It can still contain a factual candidate or a citation error."
    }
  },
  "step:28": {
    "title": "Remove references from claim text",
    "overview": "For semantic checking later, retain the original words around each marker. Collect text slices between reference spans instead of deleting unrelated punctuation or literal escaped brackets.",
    "lines": [
      {
        "code": "def claim_text(unit: str, references: list[Marker]) -> str:",
        "explanation": "Declares the claim text helper."
      },
      {
        "code": "\"\"\"Remove markers, not punctuation or escaped brackets.\"\"\"",
        "explanation": "Documents what gets removed."
      },
      {
        "code": "parts = []",
        "explanation": "Starts a list of kept text fragments."
      },
      {
        "code": "start = 0",
        "explanation": "Starts at the first character."
      },
      {
        "code": "for marker in references:",
        "explanation": "Iterates reference spans."
      },
      {
        "code": "parts.append(unit[start:marker.start])",
        "explanation": "Keeps words before this marker."
      },
      {
        "code": "start = marker.end",
        "explanation": "Advances past the marker."
      },
      {
        "code": "parts.append(unit[start:])",
        "explanation": "Keeps any remaining words."
      }
    ],
    "interview": {
      "question": "Why extract claim text separately from references?",
      "answer": "Later semantic checks need the statement and its source IDs separately."
    }
  },
  "step:29": {
    "title": "Normalize whitespace and punctuation",
    "overview": "After removing numeric markers, normalize whitespace and remove spaces immediately before punctuation. This produces readable claim text while preserving the original statement's words and literal escapes.",
    "lines": [
      {
        "code": "clean = \" \".join(\"\".join(parts).split())",
        "explanation": "Combines fragments and normalizes whitespace."
      },
      {
        "code": "return re.sub(r\"\\s+([.!?,;:])\", r\"\\1\", clean)",
        "explanation": "Removes spaces before common punctuation."
      }
    ],
    "interview": {
      "question": "Why remove spaces before punctuation after extracting a marker?",
      "answer": "Removing a marker can leave a space before punctuation."
    }
  },
  "file:src/citation_validator/validator.py": {
    "title": "Create src/citation_validator/validator.py",
    "overview": "Create the empty file for this part of the citation validator before adding content, so the explorer tracks its real creation step.",
    "lines": [
      {
        "code": "touch src/citation_validator/validator.py",
        "explanation": "Creates the empty file."
      }
    ],
    "interview": {
      "question": "Which command creates src/citation_validator/validator.py before editing?",
      "answer": "touch src/citation_validator/validator.py."
    }
  },
  "step:31": {
    "title": "Import the actual prior interfaces",
    "overview": "Connect the new parser to previously tested registry contracts and the shared ratio helper. The validator relies on those actual libraries rather than reinventing their behavior.",
    "lines": [
      {
        "code": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"",
        "explanation": "Describes mechanical validation scope."
      },
      {
        "code": "import re",
        "explanation": "Imports regular expressions."
      },
      {
        "code": "from dataclasses import dataclass",
        "explanation": "Imports dataclass construction."
      },
      {
        "code": "from cited_report.contracts import Source, evidence_index, numbered_registry",
        "explanation": "Imports actual source types and validators."
      },
      {
        "code": "from cited_report.writer import escape",
        "explanation": "Imports the real writer's escaping helper."
      },
      {
        "code": "from evidence_store.store import EvidenceStore",
        "explanation": "Imports the prior evidence registry."
      },
      {
        "code": "from eval_metrics.metrics import ratio",
        "explanation": "Reuses the earlier safe ratio formula."
      },
      {
        "code": "from .parsing import NUMBER, markers, sentence_units, claim_text",
        "explanation": "Imports the new parser functions."
      }
    ],
    "interview": {
      "question": "Which earlier module supplies ratio?",
      "answer": "eval_metrics.metrics from D01-M25."
    }
  },
  "step:32": {
    "title": "Recognize canonical writer sections",
    "overview": "A report from D01-M12 has specific section headings and a source-list format. Declare those fixed markers and the exact message used when evidence was insufficient.",
    "lines": [
      {
        "code": "SOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")",
        "explanation": "Matches the writer's numbered source entry format."
      },
      {
        "code": "SECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")",
        "explanation": "Defines the required heading order."
      },
      {
        "code": "EMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"",
        "explanation": "Records the known insufficient-evidence message."
      }
    ],
    "interview": {
      "question": "Why recognize the writer's source section separately?",
      "answer": "Source-list references are metadata, not inline citations."
    }
  },
  "step:33": {
    "title": "Model a validation issue",
    "overview": "A structured error must state what failed and where it failed. Capture the physical line, sentence index and offending marker rather than returning only an unexplained Boolean.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes issues immutable."
      },
      {
        "code": "class Issue:",
        "explanation": "Defines the issue type."
      },
      {
        "code": "code: str",
        "explanation": "Stores a machine-readable error code."
      },
      {
        "code": "line: int",
        "explanation": "Stores the physical line number."
      },
      {
        "code": "sentence: int",
        "explanation": "Stores the sentence number."
      },
      {
        "code": "marker: str = \"\"",
        "explanation": "Keeps an optional offending token."
      }
    ],
    "interview": {
      "question": "Why return a line and sentence number?",
      "answer": "A later rewrite gate can locate exactly what needs correction."
    }
  },
  "step:34": {
    "title": "Model a factual candidate",
    "overview": "Retain the extracted claim text with its original location and known numeric source IDs. Those IDs can later be resolved into source snippets for semantic checking.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes claim records immutable."
      },
      {
        "code": "class Claim:",
        "explanation": "Defines a candidate claim record."
      },
      {
        "code": "line: int",
        "explanation": "Stores the original line number."
      },
      {
        "code": "sentence: int",
        "explanation": "Stores the sentence number."
      },
      {
        "code": "text: str",
        "explanation": "Stores text excluding citation markers."
      },
      {
        "code": "source_ids: tuple[int, ...]",
        "explanation": "Stores registered IDs in order."
      }
    ],
    "interview": {
      "question": "What does source_ids contain?",
      "answer": "Only registered IDs associated with the claim."
    }
  },
  "step:35": {
    "title": "Expose report counts",
    "overview": "A useful evaluation report keeps raw counts alongside rates. Count factual candidates, cited candidates, registered-cited candidates and every reference occurrence before computing any metric.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes the report immutable."
      },
      {
        "code": "class Validation:",
        "explanation": "Defines the validation result type."
      },
      {
        "code": "claims: tuple[Claim, ...]",
        "explanation": "Stores candidate claims."
      },
      {
        "code": "issues: tuple[Issue, ...]",
        "explanation": "Stores error records."
      },
      {
        "code": "factual_sentences: int",
        "explanation": "Counts factual candidates."
      },
      {
        "code": "cited_sentences: int",
        "explanation": "Counts those with numeric markers."
      },
      {
        "code": "registered_cited_sentences: int",
        "explanation": "Counts those with a known source."
      },
      {
        "code": "reference_count: int",
        "explanation": "Counts all inline reference candidates."
      }
    ],
    "interview": {
      "question": "Why return reference counts as well as rates?",
      "answer": "Counts show the denominator and make results auditable."
    }
  },
  "step:36": {
    "title": "Expose rates and pass status",
    "overview": "Store the unknown and malformed counts separately, then allow undefined metrics when their denominators are empty. The validity property simply indicates whether structural issues remain.",
    "lines": [
      {
        "code": "unknown_count: int",
        "explanation": "Counts unregistered numeric markers."
      },
      {
        "code": "malformed_count: int",
        "explanation": "Counts malformed reference tokens."
      },
      {
        "code": "citation_coverage: float | None",
        "explanation": "Stores numeric marker coverage or None."
      },
      {
        "code": "registered_coverage: float | None",
        "explanation": "Stores known source coverage or None."
      },
      {
        "code": "broken_citation_rate: float | None",
        "explanation": "Stores broken-marker rate or None."
      },
      {
        "code": "@property",
        "explanation": "Exposes validity as a computed property."
      },
      {
        "code": "def valid(self) -> bool:",
        "explanation": "Defines the pass check."
      },
      {
        "code": "return not self.issues",
        "explanation": "Returns true only when issues are empty."
      }
    ],
    "interview": {
      "question": "Can citation coverage be undefined?",
      "answer": "Yes, when there are no factual candidates."
    }
  },
  "step:37": {
    "title": "Adapt the actual search registry",
    "overview": "M06 assigns numbers in ingestion order, but M12 numbers a finalized URL registry deterministically. Convert the snapshot by URL using M12's actual numbered-registry function before drafting.",
    "lines": [
      {
        "code": "def registry_from_store(store: EvidenceStore) -> dict[int, Source]:",
        "explanation": "Declares the M06-to-M12 adapter."
      },
      {
        "code": "\"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"",
        "explanation": "Documents the final numbering contract."
      },
      {
        "code": "sources = store.snapshot()[\"sources\"]",
        "explanation": "Reads the real evidence store snapshot."
      },
      {
        "code": "return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})",
        "explanation": "Rebuilds final IDs using M12's numbering function."
      }
    ],
    "interview": {
      "question": "Why not use M06 numeric IDs directly for writer references?",
      "answer": "M12's final sorted URL numbering may differ from ingestion order."
    }
  },
  "step:38": {
    "title": "Locate unique expected headings",
    "overview": "The canonical writer report must include three known section headings exactly once. Search the physical lines and reject missing or repeated headings instead of guessing scope.",
    "lines": [
      {
        "code": "def writer_sections(lines: list[str]) -> tuple[int, int, int]:",
        "explanation": "Declares the section locator."
      },
      {
        "code": "positions = []",
        "explanation": "Starts the list of heading positions."
      },
      {
        "code": "for heading in SECTIONS:",
        "explanation": "Iterates the canonical headings."
      },
      {
        "code": "matches = [i for i, line in enumerate(lines) if line.strip() == heading]",
        "explanation": "Finds physical lines matching the current heading."
      },
      {
        "code": "if len(matches) != 1:",
        "explanation": "Checks that it occurred exactly once."
      },
      {
        "code": "raise ValueError(\"writer_section_missing_or_repeated\")",
        "explanation": "Rejects missing or repeated headings."
      },
      {
        "code": "positions.append(matches[0])",
        "explanation": "Stores the unique position."
      }
    ],
    "interview": {
      "question": "Why reject repeated Findings headings?",
      "answer": "Ambiguous coverage boundaries could hide or double-count claims."
    }
  },
  "step:39": {
    "title": "Require the expected section order",
    "overview": "After locating each heading, compare their order with ascending line positions. This ensures findings come before unknowns and the source list follows both of them.",
    "lines": [
      {
        "code": "if positions != sorted(positions):",
        "explanation": "Checks whether the headings appear in the expected order."
      },
      {
        "code": "raise ValueError(\"writer_sections_out_of_order\")",
        "explanation": "Rejects a displaced heading."
      },
      {
        "code": "return tuple(positions)",
        "explanation": "Returns their positions as a tuple."
      }
    ],
    "interview": {
      "question": "Why check the section order?",
      "answer": "The validator needs reliable boundaries for coverage and source metadata."
    }
  },
  "step:40": {
    "title": "Validate the input and registry",
    "overview": "Before scanning a draft, cap the text length and reject unsupported modes. Then call the existing M12 evidence index to validate the actual source registry contract.",
    "lines": [
      {
        "code": "def validate(markdown: str, registry: dict[int, Source],",
        "explanation": "Declares the validation API and registry type."
      },
      {
        "code": "*, mode: str = \"plain\") -> Validation:",
        "explanation": "Accepts the selected report mode."
      },
      {
        "code": "if not isinstance(markdown, str) or len(markdown) > 60000:",
        "explanation": "Checks text type and length bound."
      },
      {
        "code": "raise ValueError(\"invalid_report\")",
        "explanation": "Rejects invalid report input."
      },
      {
        "code": "if mode not in (\"plain\", \"writer\"):",
        "explanation": "Checks allowed grammar modes."
      },
      {
        "code": "raise ValueError(\"invalid_mode\")",
        "explanation": "Rejects an unsupported mode."
      },
      {
        "code": "evidence_index([], registry)  # Reuse M12's strict source contract.",
        "explanation": "Invokes M12 registry checks."
      },
      {
        "code": "lines = markdown.splitlines()",
        "explanation": "Splits the report into physical lines."
      }
    ],
    "interview": {
      "question": "Why call the prior evidence-index validator?",
      "answer": "It checks source IDs and metadata without duplicating that contract."
    }
  },
  "step:41": {
    "title": "Prepare auditable result counters",
    "overview": "Initialize claim and issue collections alongside independent reference, coverage and source-list counts. Keeping these distinct prevents a source-list entry from artificially increasing the measured citation coverage.",
    "lines": [
      {
        "code": "issues = []",
        "explanation": "Starts the issue collection."
      },
      {
        "code": "claims = []",
        "explanation": "Starts the factual candidate list."
      },
      {
        "code": "cited = registered = refs = unknown = malformed = 0",
        "explanation": "Initializes coverage and marker counts."
      },
      {
        "code": "used = set()",
        "explanation": "Tracks registered IDs referenced inline."
      },
      {
        "code": "listed = set()",
        "explanation": "Tracks source-list IDs."
      },
      {
        "code": "empty_source_lines = 0",
        "explanation": "Counts explicit empty-source messages."
      },
      {
        "code": "insufficient = False",
        "explanation": "Starts with insufficient evidence unset."
      },
      {
        "code": "if mode == \"writer\":",
        "explanation": "Selects the writer-specific parsing branch."
      }
    ],
    "interview": {
      "question": "Why separate used and listed source ID sets?",
      "answer": "We later compare inline references against the source list."
    }
  },
  "step:42": {
    "title": "Preserve explicit insufficiency",
    "overview": "Locate actual writer sections and identify the exact insufficient status. A genuine insufficient report must preserve its no-findings message rather than disguising empty or malformed findings as success.",
    "lines": [
      {
        "code": "findings, unknowns, sources = writer_sections(lines)",
        "explanation": "Locates the canonical section boundaries."
      },
      {
        "code": "insufficient = \"**Evidence status:** insufficient\" in lines[:findings]",
        "explanation": "Checks the writer's insufficient status."
      },
      {
        "code": "finding_content = [line.strip() for line in lines[findings + 1:unknowns]",
        "explanation": "Collects nonblank content of Findings."
      },
      {
        "code": "if line.strip()]",
        "explanation": "Filters empty lines."
      },
      {
        "code": "if insufficient and finding_content != [EMPTY_FINDINGS]:",
        "explanation": "Checks the exact expected absence message."
      },
      {
        "code": "issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))",
        "explanation": "Reports invalid insufficient findings."
      },
      {
        "code": "else:",
        "explanation": "Handles plain report mode."
      },
      {
        "code": "findings, unknowns, sources = -1, len(lines), len(lines)",
        "explanation": "Sets plain coverage over the entire body."
      }
    ],
    "interview": {
      "question": "When can an empty writer report be structurally valid?",
      "answer": "Only with the expected insufficient status and no-findings message."
    }
  },
  "step:43": {
    "title": "Walk each physical report line",
    "overview": "Iterate source text with one-based line numbers for diagnostics. Skip blank lines, then route canonical source-list entries into a separate branch so they are checked without counting as claims.",
    "lines": [
      {
        "code": "for index, original in enumerate(lines):",
        "explanation": "Iterates physical lines with zero-based indexes."
      },
      {
        "code": "line = original.strip()",
        "explanation": "Normalizes surrounding whitespace."
      },
      {
        "code": "number = index + 1",
        "explanation": "Converts to one-based diagnostic line number."
      },
      {
        "code": "if not line:",
        "explanation": "Checks for a blank line."
      },
      {
        "code": "continue",
        "explanation": "Skips the blank line."
      },
      {
        "code": "if mode == \"writer\" and index > sources:",
        "explanation": "Selects lines after the canonical Sources heading."
      }
    ],
    "interview": {
      "question": "Why skip blank lines?",
      "answer": "They contain no claim or reference to validate."
    }
  },
  "step:44": {
    "title": "Parse source entries separately",
    "overview": "A source section either contains its explicit empty message or real numbered entries. Validate the whole source entry against the canonical pattern and flag malformed metadata lines.",
    "lines": [
      {
        "code": "if line == \"No sources cited.\":",
        "explanation": "Recognizes the canonical no-sources message."
      },
      {
        "code": "empty_source_lines += 1",
        "explanation": "Counts the explicit message."
      },
      {
        "code": "continue",
        "explanation": "Skips ordinary source entry parsing."
      },
      {
        "code": "match = SOURCE_LINE.fullmatch(line)",
        "explanation": "Matches the entire source-entry syntax."
      },
      {
        "code": "if not match:",
        "explanation": "Checks for a malformed entry."
      },
      {
        "code": "issues.append(Issue(\"malformed_source_entry\", number, 0, line))",
        "explanation": "Records the precise source-list error."
      },
      {
        "code": "continue",
        "explanation": "Skips the invalid entry."
      }
    ],
    "interview": {
      "question": "What is the only accepted empty source-list message?",
      "answer": "No sources cited."
    }
  },
  "step:45": {
    "title": "Detect duplicate source entries",
    "overview": "Extract the numeric source ID from the matched entry, look up the real registry record and check whether that ID has already appeared within the source list.",
    "lines": [
      {
        "code": "source_id = int(NUMBER.fullmatch(match.group(1)).group(1))",
        "explanation": "Extracts the source number from the valid entry."
      },
      {
        "code": "source = registry.get(source_id)",
        "explanation": "Retrieves the corresponding known source."
      },
      {
        "code": "if source_id in listed:",
        "explanation": "Checks if the ID was already listed."
      },
      {
        "code": "issues.append(Issue(\"duplicate_source_entry\", number, 0, match.group(1)))",
        "explanation": "Records duplicate source entry issue."
      },
      {
        "code": "listed.add(source_id)",
        "explanation": "Adds the ID to the listed set."
      }
    ],
    "interview": {
      "question": "Why flag a duplicate source entry?",
      "answer": "The canonical list should contain each used source ID once."
    }
  },
  "step:46": {
    "title": "Compare the source metadata",
    "overview": "A referenced number alone cannot establish a valid source-list entry. Compare the title and URL against the actual registered source using the writer's existing escaping contract.",
    "lines": [
      {
        "code": "if source is None:",
        "explanation": "Checks for an absent registry source."
      },
      {
        "code": "issues.append(Issue(\"unknown_source_entry\", number, 0, match.group(1)))",
        "explanation": "Reports an unknown source-list ID."
      },
      {
        "code": "elif (escape(source.title), source.url) != match.group(2, 3):",
        "explanation": "Compares canonical escaped title and exact URL."
      },
      {
        "code": "issues.append(Issue(\"source_metadata_mismatch\", number, 0, match.group(1)))",
        "explanation": "Reports inconsistent metadata."
      },
      {
        "code": "continue",
        "explanation": "Skips the inline coverage branch."
      }
    ],
    "interview": {
      "question": "What if a known ID has a different URL?",
      "answer": "A source metadata mismatch is recorded."
    }
  },
  "step:47": {
    "title": "Select factual candidates and citation tokens",
    "overview": "Coverage uses all prose lines in plain mode or only Findings in writer mode, excluding headings and the exact insufficient message. Inline markers are still scanned for errors.",
    "lines": [
      {
        "code": "factual_scope = findings < index < unknowns and not line.startswith(\"#\")",
        "explanation": "Selects factual lines by scope and heading rule."
      },
      {
        "code": "if mode == \"writer\" and insufficient and line == EMPTY_FINDINGS:",
        "explanation": "Recognizes the allowed insufficient message."
      },
      {
        "code": "factual_scope = False",
        "explanation": "Excludes the absence message from factual coverage."
      },
      {
        "code": "for sentence, unit in enumerate(sentence_units(line), 1):",
        "explanation": "Splits the line into numbered sentence units."
      },
      {
        "code": "found = markers(unit)",
        "explanation": "Finds all reference candidates in the unit."
      },
      {
        "code": "guesses = []",
        "explanation": "Starts numeric marker IDs."
      },
      {
        "code": "valid_ids = []",
        "explanation": "Starts registered marker IDs."
      }
    ],
    "interview": {
      "question": "Why exclude the writer's Unknowns section from coverage?",
      "answer": "Its purpose is to record uncertainty, not assert verified factual findings."
    }
  },
  "step:48": {
    "title": "Count malformed and valid numeric markers",
    "overview": "Examine each candidate exactly once and count it in the inline denominator. Separate malformed syntax from well-formed numeric guesses before checking those guesses against the source registry.",
    "lines": [
      {
        "code": "for marker in found:",
        "explanation": "Iterates detected markers."
      },
      {
        "code": "refs += 1",
        "explanation": "Increments the reference occurrence count."
      },
      {
        "code": "source_id = marker.source_id",
        "explanation": "Reads its parsed source ID."
      },
      {
        "code": "if source_id is None:",
        "explanation": "Checks whether syntax was malformed."
      },
      {
        "code": "malformed += 1",
        "explanation": "Counts invalid syntax."
      },
      {
        "code": "issues.append(Issue(\"malformed_marker\", number, sentence, marker.raw))",
        "explanation": "Records the exact bad token."
      },
      {
        "code": "else:",
        "explanation": "Handles a syntactically valid marker."
      },
      {
        "code": "guesses.append(source_id)",
        "explanation": "Stores the numeric guess."
      }
    ],
    "interview": {
      "question": "Does a malformed marker enter the reference denominator?",
      "answer": "Yes, every detected inline candidate counts."
    }
  },
  "step:49": {
    "title": "Check each guessed ID against the registry",
    "overview": "A well-formed number may still be unregistered. Count unknown references separately and retain only registered IDs for the later semantic validation step and source-list comparison.",
    "lines": [
      {
        "code": "if source_id not in registry:",
        "explanation": "Checks whether the ID exists in the registry."
      },
      {
        "code": "unknown += 1",
        "explanation": "Counts unknown source references."
      },
      {
        "code": "issues.append(Issue(\"unknown_id\", number, sentence, marker.raw))",
        "explanation": "Records the unknown ID and location."
      },
      {
        "code": "else:",
        "explanation": "Handles registered sources."
      },
      {
        "code": "valid_ids.append(source_id)",
        "explanation": "Records an accepted ID for this claim."
      },
      {
        "code": "used.add(source_id)",
        "explanation": "Adds the ID to the set of used sources."
      }
    ],
    "interview": {
      "question": "Does an unknown ID count as registered coverage?",
      "answer": "No, syntax alone cannot establish a known source."
    }
  },
  "step:50": {
    "title": "Extract claim and reject orphan markers",
    "overview": "Remove citations from the unit and check for real text. A reference without an alphanumeric claim is orphaned, while nonfactual-scope text does not count toward coverage.",
    "lines": [
      {
        "code": "text = claim_text(unit, found)",
        "explanation": "Extracts the statement without marker tokens."
      },
      {
        "code": "if found and not any(char.isalnum() for char in text):",
        "explanation": "Checks references without actual claim text."
      },
      {
        "code": "issues.append(Issue(\"orphan_marker\", number, sentence, unit))",
        "explanation": "Reports an orphan marker."
      },
      {
        "code": "if not factual_scope or not any(char.isalnum() for char in text):",
        "explanation": "Checks the factual scope and nonempty content."
      },
      {
        "code": "continue",
        "explanation": "Skips noncandidate units."
      },
      {
        "code": "claims.append(Claim(number, sentence, text, tuple(dict.fromkeys(valid_ids))))",
        "explanation": "Stores the claim and deduplicated known IDs."
      }
    ],
    "interview": {
      "question": "What is an orphan marker?",
      "answer": "A reference token with no alphanumeric claim text."
    }
  },
  "step:51": {
    "title": "Measure both forms of coverage",
    "overview": "Count each factual sentence once when it has a numeric citation and once when it has a registered citation. Flag missing numeric references without double-counting repeats.",
    "lines": [
      {
        "code": "cited += bool(guesses)",
        "explanation": "Increments numeric-marker coverage once per sentence."
      },
      {
        "code": "registered += bool(valid_ids)",
        "explanation": "Increments registered coverage once per sentence."
      },
      {
        "code": "if not guesses:",
        "explanation": "Checks for absent valid numeric tokens."
      },
      {
        "code": "issues.append(Issue(\"uncited_assertion\", number, sentence))",
        "explanation": "Records an uncited candidate."
      }
    ],
    "interview": {
      "question": "Why report both coverage rates?",
      "answer": "Syntax coverage can look high even when source IDs are unknown."
    }
  },
  "step:52": {
    "title": "Check the complete source list",
    "overview": "Compare the used and listed ID sets, validate the explicit empty-source convention, and reject drafts without factual candidates unless the writer declares genuine insufficiency.",
    "lines": [
      {
        "code": "if mode == \"writer\" and used != listed:",
        "explanation": "Checks canonical source-list membership."
      },
      {
        "code": "issues.append(Issue(\"source_list_mismatch\", sources + 1, 0))",
        "explanation": "Records a missing or extraneous source list."
      },
      {
        "code": "if mode == \"writer\" and (empty_source_lines != int(not listed)):",
        "explanation": "Checks whether the empty-list marker count matches the list."
      },
      {
        "code": "issues.append(Issue(\"invalid_empty_source_list\", sources + 1, 0))",
        "explanation": "Reports a contradictory or missing empty-source message."
      },
      {
        "code": "if not claims and not (mode == \"writer\" and insufficient):",
        "explanation": "Checks for no claims outside genuine insufficient mode."
      },
      {
        "code": "issues.append(Issue(\"empty_claims\", 0, 0))",
        "explanation": "Records an invalid empty draft."
      }
    ],
    "interview": {
      "question": "Why compare source ID sets at the end?",
      "answer": "It detects missing or extraneous source list entries."
    }
  },
  "step:53": {
    "title": "Return metrics with real denominators",
    "overview": "Return an immutable validation report with all claim and issue records. Calculate coverage and broken-reference rate using the actual earlier ratio function so zero denominators stay undefined.",
    "lines": [
      {
        "code": "return Validation(tuple(claims), tuple(issues), len(claims), cited, registered,",
        "explanation": "Returns the claims, issues and raw coverage counts."
      },
      {
        "code": "refs, unknown, malformed, ratio(cited, len(claims)),",
        "explanation": "Returns reference counts and syntactic coverage."
      },
      {
        "code": "ratio(registered, len(claims)), ratio(unknown + malformed, refs))",
        "explanation": "Computes registered coverage and broken-reference rate."
      }
    ],
    "interview": {
      "question": "What is the broken-reference rate in this validator?",
      "answer": "Unknown plus malformed inline occurrences divided by all inline reference occurrences."
    }
  },
  "file:src/citation_validator/cli.py": {
    "title": "Create src/citation_validator/cli.py",
    "overview": "Create the empty file for this part of the citation validator before adding content, so the explorer tracks its real creation step.",
    "lines": [
      {
        "code": "touch src/citation_validator/cli.py",
        "explanation": "Creates the empty file."
      }
    ],
    "interview": {
      "question": "Which command creates src/citation_validator/cli.py before editing?",
      "answer": "touch src/citation_validator/cli.py."
    }
  },
  "step:55": {
    "title": "Import the actual offline writer",
    "overview": "Set up a command-line demonstration using actual earlier fixture components. The fixture runs existing LangGraph and writer code without calling a live model or search service.",
    "lines": [
      {
        "code": "\"\"\"Demonstrate real upstream packages using offline fixtures.\"\"\"",
        "explanation": "Describes the offline integration."
      },
      {
        "code": "import argparse",
        "explanation": "Imports CLI argument parsing."
      },
      {
        "code": "import asyncio",
        "explanation": "Imports asynchronous execution."
      },
      {
        "code": "import json",
        "explanation": "Imports JSON formatting."
      },
      {
        "code": "from dataclasses import asdict",
        "explanation": "Imports dataclass serialization."
      },
      {
        "code": "from cited_report.contracts import numbered_registry",
        "explanation": "Imports M12 final registry numbering."
      },
      {
        "code": "from cited_report.fixture import FixtureWriter, research_fixture",
        "explanation": "Imports actual earlier writer and research fixtures."
      },
      {
        "code": "from cited_report.writer import report_from_state",
        "explanation": "Imports actual report generation."
      }
    ],
    "interview": {
      "question": "Why use an actual prior writer fixture?",
      "answer": "It verifies compatibility with the real Markdown contract."
    }
  },
  "step:56": {
    "title": "Connect the real registry and validator",
    "overview": "Bring in the previously implemented EvidenceStore and its typed search hit. Import our new adapter so fixture data becomes real registered sources before validation starts.",
    "lines": [
      {
        "code": "from evidence_store.store import EvidenceStore",
        "explanation": "Imports M06 evidence storage."
      },
      {
        "code": "from web_search_tool.search import SearchHit",
        "explanation": "Imports the earlier typed search result."
      },
      {
        "code": "from .validator import registry_from_store, validate",
        "explanation": "Imports the new registry adapter and validator."
      }
    ],
    "interview": {
      "question": "What creates stable source records in this example?",
      "answer": "The existing EvidenceStore from D01-M06."
    }
  },
  "step:57": {
    "title": "Create the requested broken draft",
    "overview": "Insert a single synthetic search hit through the real source registry, then return the three candidate statements from the brief, including missing and unregistered reference cases.",
    "lines": [
      {
        "code": "def demo():",
        "explanation": "Defines the direct demo fixture."
      },
      {
        "code": "store = EvidenceStore()",
        "explanation": "Instantiates the actual M06 store."
      },
      {
        "code": "store.ingest([SearchHit(\"Local fixture\", \"https://fixture.example/one\",",
        "explanation": "Submits a typed local search hit."
      },
      {
        "code": "\"This synthetic snippet contains one example claim.\")])",
        "explanation": "Supplies sufficiently long synthetic evidence text."
      },
      {
        "code": "return \"Claim [1]. Unsupported sentence. Another [99].\", registry_from_store(store)",
        "explanation": "Returns the broken draft and canonical registry."
      }
    ],
    "interview": {
      "question": "Which example ID is deliberately unregistered?",
      "answer": "99."
    }
  },
  "step:58": {
    "title": "Run the real writer and inject a failure",
    "overview": "Generate Markdown using the actual earlier research fixture and report writer, then optionally corrupt the first citation. Return the original final registry used to number the report.",
    "lines": [
      {
        "code": "async def upstream(case: str):",
        "explanation": "Defines an asynchronous writer fixture runner."
      },
      {
        "code": "state = await research_fixture(\"empty\" if case == \"empty\" else \"early\")",
        "explanation": "Runs the prior empty or normal research fixture."
      },
      {
        "code": "result = report_from_state(FixtureWriter(), state)",
        "explanation": "Calls the actual report generation function."
      },
      {
        "code": "markdown = result[\"markdown\"]",
        "explanation": "Extracts the generated Markdown."
      },
      {
        "code": "if case == \"tampered\":",
        "explanation": "Checks whether deliberate tampering is requested."
      },
      {
        "code": "markdown = markdown.replace(\"[1]\", \"[99]\", 1)",
        "explanation": "Replaces the first citation with an unknown number."
      },
      {
        "code": "return markdown, numbered_registry(state[\"sources\"])",
        "explanation": "Returns Markdown and its actual final registry."
      }
    ],
    "interview": {
      "question": "Why leave the registry unchanged when tampering?",
      "answer": "The validator must detect a reference the real writer never registered."
    }
  },
  "step:59": {
    "title": "Expose explicit CLI scenarios",
    "overview": "Create a console command with a choice of four known fixture scenarios. The user can compare valid, invalid, tampered and insufficient reports without supplying credentials.",
    "lines": [
      {
        "code": "def main() -> int:",
        "explanation": "Declares the installed command entry point."
      },
      {
        "code": "parser = argparse.ArgumentParser(description=\"Validate citation mechanics\")",
        "explanation": "Creates the argument parser."
      },
      {
        "code": "parser.add_argument(\"--case\", choices=(\"demo\", \"writer\", \"tampered\", \"empty\"),",
        "explanation": "Defines the allowed fixture scenarios."
      },
      {
        "code": "default=\"demo\")",
        "explanation": "Chooses demo as the default."
      },
      {
        "code": "args = parser.parse_args()",
        "explanation": "Parses the selected case."
      }
    ],
    "interview": {
      "question": "Which case uses the original three-sentence draft?",
      "answer": "demo."
    }
  },
  "step:60": {
    "title": "Select plain or canonical writer mode",
    "overview": "The three-sentence test uses plain grammar. All other cases call the real writer fixture and explicitly choose canonical writer mode, rather than inferring report grammar from text.",
    "lines": [
      {
        "code": "if args.case == \"demo\":",
        "explanation": "Checks for the plain demo case."
      },
      {
        "code": "markdown, registry = demo()",
        "explanation": "Loads its draft and registry."
      },
      {
        "code": "mode = \"plain\"",
        "explanation": "Selects plain parsing."
      },
      {
        "code": "else:",
        "explanation": "Handles all writer fixture cases."
      },
      {
        "code": "markdown, registry = asyncio.run(upstream(args.case))",
        "explanation": "Runs the actual asynchronous fixture."
      },
      {
        "code": "mode = \"writer\"",
        "explanation": "Selects canonical writer parsing."
      }
    ],
    "interview": {
      "question": "Why choose the validation mode explicitly?",
      "answer": "It prevents arbitrary text from automatically changing coverage rules."
    }
  },
  "step:61": {
    "title": "Print the structured report and exit status",
    "overview": "Call the validator and serialize all structured counts and error records as JSON. Return nonzero on a structural failure so a later agent can route to rewriting.",
    "lines": [
      {
        "code": "result = validate(markdown, registry, mode=mode)",
        "explanation": "Runs actual deterministic validation."
      },
      {
        "code": "print(json.dumps({\"valid\": result.valid, **asdict(result)}, indent=2))",
        "explanation": "Serializes result and pass status as JSON."
      },
      {
        "code": "return 0 if result.valid else 1",
        "explanation": "Returns zero or one based on validity."
      },
      {
        "code": "if __name__ == \"__main__\":",
        "explanation": "Checks direct module execution."
      },
      {
        "code": "raise SystemExit(main())",
        "explanation": "Exits using the returned status."
      }
    ],
    "interview": {
      "question": "What exit code signals a structurally invalid draft?",
      "answer": "1."
    }
  },
  "file:tests/test_validator.py": {
    "title": "Create tests/test_validator.py",
    "overview": "Create the empty file for this part of the citation validator before adding content, so the explorer tracks its real creation step.",
    "lines": [
      {
        "code": "touch tests/test_validator.py",
        "explanation": "Creates the empty file."
      }
    ],
    "interview": {
      "question": "Which command creates tests/test_validator.py before editing?",
      "answer": "touch tests/test_validator.py."
    }
  },
  "step:63": {
    "title": "Set up parser and actual integration tests",
    "overview": "Import pytest and the real prior packages used by our CLI. Tests will check parsing helpers, registry conversion and real generated report behavior, not only isolated mocks.",
    "lines": [
      {
        "code": "import asyncio",
        "explanation": "Imports asynchronous test execution tools."
      },
      {
        "code": "import pytest",
        "explanation": "Imports pytest assertions and parameterization."
      },
      {
        "code": "from cited_report.contracts import Source, numbered_registry",
        "explanation": "Imports M12 source and numbering contracts."
      },
      {
        "code": "from evidence_store.store import EvidenceStore",
        "explanation": "Imports the real evidence store."
      },
      {
        "code": "from web_search_tool.search import SearchHit",
        "explanation": "Imports typed search hits."
      },
      {
        "code": "from citation_validator.cli import demo, upstream",
        "explanation": "Imports scenario helpers."
      },
      {
        "code": "from citation_validator.parsing import markers, sentence_units, claim_text",
        "explanation": "Imports parser helpers."
      },
      {
        "code": "from citation_validator.validator import registry_from_store, validate",
        "explanation": "Imports the public validation functions."
      }
    ],
    "interview": {
      "question": "Why import the earlier Source type?",
      "answer": "Tests use the actual registry schema the writer expects."
    }
  },
  "step:64": {
    "title": "Share a tiny registry and issue helper",
    "overview": "Define a known source number with local fixture metadata. A helper extracts machine-readable issue codes from results so tests can compare expected errors without repetitive loops.",
    "lines": [
      {
        "code": "REGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}",
        "explanation": "Defines the known registry fixture."
      },
      {
        "code": "def codes(report):",
        "explanation": "Defines the issue-code extraction helper."
      },
      {
        "code": "return [issue.code for issue in report.issues]",
        "explanation": "Returns the issue codes in order."
      }
    ],
    "interview": {
      "question": "What registry ID exists in this fixture?",
      "answer": "Only ID 1."
    }
  },
  "step:65": {
    "title": "Verify the requested three-sentence example",
    "overview": "Use the actual demo fixture and check exact expected errors, counts and coverage rates. This independently confirms the arithmetic and the location of registered claim data.",
    "lines": [
      {
        "code": "def test_requested_draft():",
        "explanation": "Defines the requested fixture test."
      },
      {
        "code": "text, registry = demo()",
        "explanation": "Loads the draft through the real registry adapter."
      },
      {
        "code": "r = validate(text, registry)",
        "explanation": "Runs the public validator."
      },
      {
        "code": "assert not r.valid and r.factual_sentences == 3",
        "explanation": "Checks failure and three candidate claims."
      },
      {
        "code": "assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]",
        "explanation": "Checks the two exact issue types."
      },
      {
        "code": "assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3",
        "explanation": "Checks both coverage definitions."
      },
      {
        "code": "assert r.reference_count == 2 and r.broken_citation_rate == .5",
        "explanation": "Checks reference count and broken rate."
      },
      {
        "code": "assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)",
        "explanation": "Checks normalized claim text and source ID."
      }
    ],
    "interview": {
      "question": "What rates are expected for the requested draft?",
      "answer": "Citation coverage 2/3, registered coverage 1/3 and broken rate 1/2."
    }
  },
  "step:66": {
    "title": "Verify reference attachment before or after punctuation",
    "overview": "Parameterize four valid drafting styles with markers before and after periods, adjacent markers and bullet prefixes. They should all produce correct coverage with no broken references.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"text\", [",
        "explanation": "Starts parameterized valid input examples."
      },
      {
        "code": "\"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",",
        "explanation": "Provides separated markers on both sides of punctuation."
      },
      {
        "code": "\"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",",
        "explanation": "Provides adjacent markers and a bullet with repeats."
      },
      {
        "code": "])",
        "explanation": "Closes the parameterization."
      },
      {
        "code": "def test_valid_citation_positions(text):",
        "explanation": "Declares the valid-position test."
      },
      {
        "code": "r = validate(text, REGISTRY)",
        "explanation": "Validates each candidate draft."
      },
      {
        "code": "assert r.valid and r.citation_coverage == 1",
        "explanation": "Checks structural success and full coverage."
      },
      {
        "code": "assert r.broken_citation_rate == 0",
        "explanation": "Checks zero broken references."
      }
    ],
    "interview": {
      "question": "Why test a reference immediately after a period?",
      "answer": "The actual M12 writer uses trailing numeric citations."
    }
  },
  "step:67": {
    "title": "Reject malformed bracket formats",
    "overview": "Exercise invalid marker syntax including letters, zero, leading zeros, comma-separated numbers and unmatched brackets. Each detected bad token must increase the broken-rate numerator without adding coverage.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])",
        "explanation": "Lists malformed candidate tokens."
      },
      {
        "code": "def test_malformed_markers(token):",
        "explanation": "Defines the parameterized error test."
      },
      {
        "code": "r = validate(\"Claim \" + token, REGISTRY)",
        "explanation": "Constructs draft text with the malformed marker."
      },
      {
        "code": "assert not r.valid and \"malformed_marker\" in codes(r)",
        "explanation": "Checks the malformed-marker issue."
      },
      {
        "code": "assert r.malformed_count == 1 and r.broken_citation_rate == 1",
        "explanation": "Checks exactly one malformed occurrence and broken rate one."
      },
      {
        "code": "assert r.citation_coverage == 0",
        "explanation": "Checks zero numeric-marker coverage."
      }
    ],
    "interview": {
      "question": "Does a marker like [1,2] pass this grammar?",
      "answer": "No, separate markers such as [1] [2] are required."
    }
  },
  "step:68": {
    "title": "Count repeated and unknown references correctly",
    "overview": "A sentence can cite the same registered source more than once and also contain an unknown ID. Each occurrence enters the rate denominator but claim IDs remain deduplicated.",
    "lines": [
      {
        "code": "def test_multiple_markers_and_unknown():",
        "explanation": "Defines mixed reference scenario."
      },
      {
        "code": "r = validate(\"Claim [1] [99] [1].\", REGISTRY)",
        "explanation": "Checks known, unknown and repeated markers."
      },
      {
        "code": "assert not r.valid and r.reference_count == 3",
        "explanation": "Checks failure and three occurrences."
      },
      {
        "code": "assert r.broken_citation_rate == 1 / 3",
        "explanation": "Checks exactly one broken occurrence out of three."
      },
      {
        "code": "assert r.claims[0].source_ids == (1,)",
        "explanation": "Checks registered IDs are deduplicated."
      },
      {
        "code": "assert r.registered_coverage == 1",
        "explanation": "Checks the sentence still has registered coverage."
      }
    ],
    "interview": {
      "question": "If three occurrences include one unknown ID, what is the broken rate?",
      "answer": "One-third."
    }
  },
  "step:69": {
    "title": "Honor escaped literal brackets",
    "overview": "Validate a statement containing escaped square brackets and one actual numeric reference. Literal bracket contents must stay in claim text without becoming a fabricated citation error.",
    "lines": [
      {
        "code": "def test_escaped_brackets():",
        "explanation": "Defines the literal-bracket test."
      },
      {
        "code": "r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)",
        "explanation": "Validates one escaped pair and one real reference."
      },
      {
        "code": "assert r.valid and r.reference_count == 1",
        "explanation": "Checks exactly one counted reference."
      },
      {
        "code": "assert r.claims[0].text == r\"Array \\[99\\] is literal.\"",
        "explanation": "Checks literal text remains in the claim."
      }
    ],
    "interview": {
      "question": "How are literal brackets represented by the writer?",
      "answer": "They are escaped using backslashes."
    }
  },
  "step:70": {
    "title": "Test undefined coverage denominators",
    "overview": "Exercise an uncited statement and an entirely empty draft separately. Check that a meaningful zero coverage differs from a null rate when no eligible cases exist.",
    "lines": [
      {
        "code": "def test_missing_and_empty_denominators():",
        "explanation": "Defines the zero-denominator test."
      },
      {
        "code": "r = validate(\"Uncited assertion.\", REGISTRY)",
        "explanation": "Checks an uncited factual statement."
      },
      {
        "code": "assert r.citation_coverage == 0 and r.broken_citation_rate is None",
        "explanation": "Checks zero coverage and undefined broken rate."
      },
      {
        "code": "r = validate(\"\", REGISTRY)",
        "explanation": "Checks an empty draft."
      },
      {
        "code": "assert codes(r) == [\"empty_claims\"]",
        "explanation": "Requires the empty-claims issue."
      },
      {
        "code": "assert r.citation_coverage is None and r.broken_citation_rate is None",
        "explanation": "Checks both rates are undefined."
      }
    ],
    "interview": {
      "question": "What distinguishes zero coverage from null coverage?",
      "answer": "Zero has a positive denominator; null has none."
    }
  },
  "step:71": {
    "title": "Reject unsupported orphan references",
    "overview": "A numeric token without a statement does not prove a factual sentence was cited. Verify orphan detection and the zero factual candidate count in that case.",
    "lines": [
      {
        "code": "def test_orphan_marker():",
        "explanation": "Defines an orphan-reference test."
      },
      {
        "code": "r = validate(\"[1]\", REGISTRY)",
        "explanation": "Validates a marker-only input."
      },
      {
        "code": "assert \"orphan_marker\" in codes(r)",
        "explanation": "Checks the orphan-marker issue."
      },
      {
        "code": "assert r.factual_sentences == 0 and not r.valid",
        "explanation": "Checks no claims and failure."
      }
    ],
    "interview": {
      "question": "Does a lone [1] count as a factual candidate?",
      "answer": "No, it has no claim text."
    }
  },
  "step:72": {
    "title": "Exercise actual ID remapping",
    "overview": "Insert two source hits in reverse alphabetical URL order through the existing M06 store. Check insertion numbering, then convert to the M12 sorted registry before validation.",
    "lines": [
      {
        "code": "def test_source_registry_validation_and_remapping():",
        "explanation": "Defines the real registry integration test."
      },
      {
        "code": "store = EvidenceStore()",
        "explanation": "Creates the actual evidence store."
      },
      {
        "code": "hits = [SearchHit(\"Z\", \"https://fixture.example/z\", \"Z fixture evidence with adequate length.\"),",
        "explanation": "Creates the first typed source hit."
      },
      {
        "code": "SearchHit(\"A\", \"https://fixture.example/a\", \"A fixture evidence with adequate length.\")]",
        "explanation": "Creates the second typed source hit."
      },
      {
        "code": "assert store.ingest(hits)[\"accepted\"] == 2",
        "explanation": "Checks actual ingestion accepted both."
      },
      {
        "code": "assert store.snapshot()[\"sources\"][1][\"url\"].endswith(\"/z\")",
        "explanation": "Checks M06 insertion-order ID one."
      },
      {
        "code": "mapped = registry_from_store(store)",
        "explanation": "Calls the M12 numbering adapter."
      },
      {
        "code": "assert mapped[1].url.endswith(\"/a\") and mapped[2].url.endswith(\"/z\")",
        "explanation": "Checks final IDs follow sorted URLs."
      }
    ],
    "interview": {
      "question": "Why use two reversed source URLs?",
      "answer": "It shows that ingestion and finalized numbering can differ."
    }
  },
  "step:73": {
    "title": "Check strict registry source contracts",
    "overview": "Use a real converted registry to accept a valid reference, then pass a Boolean identifier deliberately. This verifies reuse of M12's strict invalid-source-ID handling.",
    "lines": [
      {
        "code": "assert validate(\"Claim [1].\", mapped).valid",
        "explanation": "Checks the converted registry accepts a known marker."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"invalid_source_id\"):",
        "explanation": "Expects the existing invalid-source-ID error."
      },
      {
        "code": "validate(\"Claim [1].\", {True: REGISTRY[1]})",
        "explanation": "Checks rejection of a Boolean ID."
      }
    ],
    "interview": {
      "question": "Why reject True as a registry ID?",
      "answer": "A Boolean is not an allowed canonical integer source ID."
    }
  },
  "step:74": {
    "title": "Run the actual writer fixture scenarios",
    "overview": "Parameterize the normal, deliberately tampered and explicit empty cases. Run each through the real earlier fixture and report writer before invoking the new structural validator.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"case,valid,count\", [",
        "explanation": "Starts writer integration scenario definitions."
      },
      {
        "code": "(\"writer\", True, 6), (\"tampered\", False, 6), (\"empty\", True, 0),",
        "explanation": "Lists expected pass and claim counts."
      },
      {
        "code": "])",
        "explanation": "Closes the scenario parameterization."
      },
      {
        "code": "def test_actual_upstream_writer(case, valid, count):",
        "explanation": "Declares one test per writer case."
      },
      {
        "code": "markdown, registry = asyncio.run(upstream(case))",
        "explanation": "Runs the actual asynchronous writer fixture."
      },
      {
        "code": "r = validate(markdown, registry, mode=\"writer\")",
        "explanation": "Validates its resulting Markdown and registry."
      }
    ],
    "interview": {
      "question": "How many findings are expected in the normal writer fixture?",
      "answer": "Six factual findings."
    }
  },
  "step:75": {
    "title": "Assert real writer validation results",
    "overview": "Check each case-specific outcome: normal output has complete registered coverage, tampered output reports unknown ID and source mismatch, and genuine insufficiency produces no invented rates.",
    "lines": [
      {
        "code": "assert r.valid is valid and r.factual_sentences == count",
        "explanation": "Checks actual expected validity and claim count."
      },
      {
        "code": "if case == \"writer\":",
        "explanation": "Selects the normal writer case."
      },
      {
        "code": "assert r.registered_coverage == 1 and r.broken_citation_rate == 0",
        "explanation": "Checks known coverage and zero broken references."
      },
      {
        "code": "elif case == \"tampered\":",
        "explanation": "Selects deliberate tampering."
      },
      {
        "code": "assert \"unknown_id\" in codes(r) and \"source_list_mismatch\" in codes(r)",
        "explanation": "Checks both expected structural errors."
      },
      {
        "code": "else:",
        "explanation": "Handles the insufficient report."
      },
      {
        "code": "assert r.citation_coverage is None and r.reference_count == 0",
        "explanation": "Checks no coverage denominator and no reference occurrences."
      }
    ],
    "interview": {
      "question": "What should happen when a writer citation is changed to 99?",
      "answer": "The report must fail with an unknown ID and source-list inconsistency."
    }
  },
  "step:76": {
    "title": "Exclude source metadata from coverage",
    "overview": "Construct a canonical-shaped report with an uncited statement and a source entry. This catches an implementation that mistakenly uses the sources list as evidence for the uncited claim.",
    "lines": [
      {
        "code": "def test_source_list_not_counted_as_evidence():",
        "explanation": "Defines the source-list exclusion check."
      },
      {
        "code": "markdown = (\"# Research brief\\n## Findings\\nClaim.\\n## What we don't know\\n\"",
        "explanation": "Begins a report with an uncited statement."
      },
      {
        "code": "\"Unverified information.\\n## Sources\\n- [1] Example — `https://fixture.example/one`\")",
        "explanation": "Adds unknowns and a registered source entry."
      },
      {
        "code": "r = validate(markdown, REGISTRY, mode=\"writer\")",
        "explanation": "Uses canonical writer validation."
      },
      {
        "code": "assert r.reference_count == 0 and r.registered_coverage == 0",
        "explanation": "Checks zero inline references and coverage."
      },
      {
        "code": "assert codes(r) == [\"uncited_assertion\", \"source_list_mismatch\"]",
        "explanation": "Checks uncited and extra-source errors."
      }
    ],
    "interview": {
      "question": "Can a source-list entry fix an uncited assertion?",
      "answer": "No, the assertion itself needs an inline reference."
    }
  },
  "step:77": {
    "title": "Detect duplicate and mismatched source metadata",
    "overview": "Create a report containing a valid inline citation but two source entries, one with the wrong title. The structural validator should identify both source-list contract violations.",
    "lines": [
      {
        "code": "def test_source_metadata_and_duplicate():",
        "explanation": "Defines source metadata regression test."
      },
      {
        "code": "markdown = (\"## Findings\\nClaim. [1]\\n## What we don't know\\n## Sources\\n\"",
        "explanation": "Begins a cited statement and canonical headings."
      },
      {
        "code": "\"- [1] Wrong — `https://fixture.example/one`\\n\"",
        "explanation": "Adds an intentionally wrong registered title."
      },
      {
        "code": "\"- [1] Example — `https://fixture.example/one`\")",
        "explanation": "Repeats the same source number."
      },
      {
        "code": "r = validate(markdown, REGISTRY, mode=\"writer\")",
        "explanation": "Validates the crafted report."
      },
      {
        "code": "assert codes(r) == [\"source_metadata_mismatch\", \"duplicate_source_entry\"]",
        "explanation": "Checks mismatch and duplicate issues."
      },
      {
        "code": "assert not r.valid",
        "explanation": "Checks overall failure."
      }
    ],
    "interview": {
      "question": "Can an existing source ID still be an invalid metadata entry?",
      "answer": "Yes, if the title or URL differs from the registry."
    }
  },
  "step:78": {
    "title": "Refuse an empty or structurally malformed writer draft",
    "overview": "Check an empty findings section, a falsely insufficient report and a missing or repeated heading. The expected valid no-evidence message must not be silently replaced with nothing.",
    "lines": [
      {
        "code": "def test_writer_empty_attempt_and_no_sources():",
        "explanation": "Defines empty writer regression test."
      },
      {
        "code": "report = \"## Findings\\n## What we don't know\\n## Sources\\nNo sources cited.\"",
        "explanation": "Creates empty findings with empty source list."
      },
      {
        "code": "assert codes(validate(report, {}, mode=\"writer\")) == [\"empty_claims\"]",
        "explanation": "Checks the empty-claims issue."
      },
      {
        "code": "bad = \"**Evidence status:** insufficient\\n\" + report",
        "explanation": "Adds insufficient status without required message."
      },
      {
        "code": "assert \"invalid_insufficient_findings\" in codes(validate(bad, {}, mode=\"writer\"))",
        "explanation": "Checks invalid insufficient findings."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"writer_section_missing_or_repeated\"):",
        "explanation": "Expects malformed section layout error."
      },
      {
        "code": "validate(\"## Findings\\n## Findings\", {}, mode=\"writer\")",
        "explanation": "Passes duplicate and missing headings."
      }
    ],
    "interview": {
      "question": "Why reject an empty Findings section without clear insufficiency?",
      "answer": "The validator must not treat omitted findings as a successful report."
    }
  },
  "step:79": {
    "title": "Test parsing boundaries directly",
    "overview": "Verify a trailing citation attaches left and a decimal value remains within its sentence. Then inspect exact parsed numeric IDs and normalized claim text from the helper functions.",
    "lines": [
      {
        "code": "def test_parse_boundaries():",
        "explanation": "Defines parsing boundary tests."
      },
      {
        "code": "assert sentence_units(\"Claim. [1] Next [2].\") == [\"Claim. [1]\", \"Next [2].\"]",
        "explanation": "Checks trailing citation attachment."
      },
      {
        "code": "assert sentence_units(\"Value 3.14 [1].\") == [\"Value 3.14 [1].\"]",
        "explanation": "Checks decimal handling."
      },
      {
        "code": "tokens = markers(\"[1] [2]\")",
        "explanation": "Parses two consecutive markers."
      },
      {
        "code": "assert [item.source_id for item in tokens] == [1, 2]",
        "explanation": "Checks both numeric IDs in order."
      },
      {
        "code": "assert claim_text(\"Claim [1].\", markers(\"Claim [1].\")) == \"Claim.\"",
        "explanation": "Checks marker removal preserves punctuation."
      }
    ],
    "interview": {
      "question": "Why keep the decimal value 3.14 together?",
      "answer": "A period inside a number is not a sentence boundary here."
    }
  },
  "step:80": {
    "title": "Inspect the source tree",
    "overview": "Inspect the newly created code and test modules before installing the package. Every file is visible because the replay tracks its actual creation and authored content.",
    "lines": [
      {
        "code": "find src tests -type f",
        "explanation": "Lists the authored source and test files."
      }
    ],
    "interview": {
      "question": "What does find list?",
      "answer": "All files beneath the requested directories."
    }
  },
  "step:81": {
    "title": "Inspect the project root",
    "overview": "Confirm the project's root contains the package metadata and the source and test directories. The next command will create a reproducible dependency lock for them.",
    "lines": [
      {
        "code": "ls",
        "explanation": "Lists the project root."
      }
    ],
    "interview": {
      "question": "What does ls show in this directory?",
      "answer": "The package metadata and working directories."
    }
  },
  "step:82": {
    "title": "Lock real sibling dependencies",
    "overview": "Resolve the actual sibling packages and their third-party dependencies into an exact lockfile. This preserves the tested dependency graph used for the new validator.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Resolves and writes the dependency lock."
      }
    ],
    "interview": {
      "question": "Why lock transitive dependencies too?",
      "answer": "The actual writer and graph require reproducible compatible libraries."
    }
  },
  "step:83": {
    "title": "Install the verified environment",
    "overview": "Use the generated lockfile to install the new package and all actual dependencies. This is a real Python environment, not a browser simulation of package installation.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the exact locked packages."
      }
    ],
    "interview": {
      "question": "What does uv sync --locked refuse?",
      "answer": "An installation whose project definition no longer matches its lockfile."
    }
  },
  "step:84": {
    "title": "Run the three-sentence broken draft",
    "overview": "Run the requested example through the real evidence registry and the new plain parser. Compare the coverage denominators and the two precisely reported issues by hand.",
    "lines": [
      {
        "code": "uv run --locked validate-citations --case demo",
        "explanation": "Executes the real offline validator scenario."
      }
    ],
    "interview": {
      "question": "What is the registered coverage in the demo?",
      "answer": "One out of three factual candidates, or about 33 percent."
    }
  },
  "step:85": {
    "title": "Validate an actual writer report",
    "overview": "Generate an original research report using real prior bounded graph and writer fixtures, then validate the canonical Markdown with its actual source registry and list.",
    "lines": [
      {
        "code": "uv run --locked validate-citations --case writer",
        "explanation": "Executes the real offline validator scenario."
      }
    ],
    "interview": {
      "question": "What is the valid writer fixture's broken-citation rate?",
      "answer": "Zero out of six references."
    }
  },
  "step:86": {
    "title": "Reject a deliberately altered report",
    "overview": "Run the same real writer fixture but replace one inline source number with an unknown number. The validator must catch that tampering and the source-list mismatch.",
    "lines": [
      {
        "code": "uv run --locked validate-citations --case tampered",
        "explanation": "Executes the real offline validator scenario."
      }
    ],
    "interview": {
      "question": "What causes the tampered writer report to fail?",
      "answer": "The unknown reference and inconsistency with the actual source list."
    }
  },
  "step:87": {
    "title": "Preserve insufficient evidence",
    "overview": "Generate the prior writer's insufficient result with no facts and no citations. Structure can be valid while coverage and broken-reference statistics remain undefined for lack of examples.",
    "lines": [
      {
        "code": "uv run --locked validate-citations --case empty",
        "explanation": "Executes the real offline validator scenario."
      }
    ],
    "interview": {
      "question": "Is an insufficient report proof of research success?",
      "answer": "No. It may be structurally valid but contains no established claims."
    }
  },
  "step:88": {
    "title": "Run the actual validation tests",
    "overview": "Execute all parser, grammar, denominator, registry and source-list regression cases with the real upstream fixtures. One known deprecation warning comes from the earlier LangGraph dependency.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the real automated tests."
      }
    ],
    "interview": {
      "question": "What does the upstream warning mean here?",
      "answer": "A future default will change; the current tests still pass."
    }
  },
  "intro": {
    "title": "Introduction — deterministic citation validator",
    "intro": "A research report can contain polished statements with invented citation numbers. Build a deterministic validator that parses [n] references, checks them against the actual source registry, flags uncited candidate sentences and produces explicit counts, coverage and errors. Structural correctness is not semantic truth.",
    "sections": [
      {
        "title": "What you will build",
        "text": "A research report can contain polished statements with invented citation numbers. Build a deterministic validator that parses [n] references, checks them against the actual source registry, flags uncited candidate sentences and produces explicit counts, coverage and errors. Structural correctness is not semantic truth."
      },
      {
        "title": "Before starting",
        "text": "Complete D01-M06, D01-M12 and D01-M25. Use Python 3.12, uv and the actual earlier sibling packages. No external model, web search, paid calls or credentials. The browser is a static teaching replay; commands and tests run in Python separately. Scope is the deliberately restricted citation grammar, not all Markdown or factual inference."
      },
      {
        "title": "Learning roadmap",
        "text": "Pin actual earlier source registry, report writer and metrics packages. → Recognize valid numeric markers and malformed candidates. → Split prose while attaching trailing markers to their claims. → Check registry membership, report coverage and source-list integrity. → Run actual valid, tampered and insufficient report fixtures and all tests."
      }
    ],
    "interview": {
      "question": "Why validate citation references before semantic support?",
      "answer": "A semantic checker cannot retrieve evidence for a missing, malformed or unregistered citation."
    }
  },
  "step:89": {
    "title": "Your finished citation validator",
    "overview": "Inspect actual output from the requested broken draft and three real writer fixtures. The reported claims, issues and rates reflect local structural checks, not semantic agreement.",
    "lines": [],
    "interview": {
      "question": "What does a valid citation report establish?",
      "answer": "The documented mechanical syntax, registry and coverage checks passed; the claims may still be unsupported."
    }
  },
  "step:90": {
    "title": "Learning and confidence checklist",
    "overview": "Check what you can reproduce independently, including regular expression parsing, source numbering, coverage math, structural error reporting and actual tests against the earlier writer.",
    "lines": [],
    "interview": {
      "question": "Why should semantic checking be a separate project?",
      "answer": "A registered source can still fail to support its cited assertion."
    },
    "review": true
  }
};
