window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate the repository workspace",
    "overview": "We will use the previously built chat backend package as a real dependency. Locate your cloned repository before creating this separate retrieval practice project.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Shows the current working directory."
      }
    ],
    "interview": {
      "question": "Why start inside the cloned repository?",
      "answer": "The package will use a relative path to the previously built chat adapter."
    }
  },
  "step:2": {
    "title": "Create the retrieval project folder",
    "overview": "The previous exercise selected a chat model, while this exercise selects evidence. Create a separate project directory for the retrieval pipeline and its fixtures.",
    "lines": [
      {
        "code": "mkdir -p ai-d03-m02-local-embedding-retrieval/project",
        "explanation": "Creates the nested project directory."
      }
    ],
    "interview": {
      "question": "Why separate retrieval from chat model invocation?",
      "answer": "Retrieval should work independently of any text generation backend."
    }
  },
  "step:3": {
    "title": "Enter the runnable project",
    "overview": "Enter the newly created project directory before adding metadata or code. The relative dependency path will be resolved from this location inside the repository.",
    "lines": [
      {
        "code": "cd ai-d03-m02-local-embedding-retrieval/project",
        "explanation": "Changes the working directory to the runnable package."
      }
    ],
    "interview": {
      "question": "Where are relative project paths resolved?",
      "answer": "From the current directory or the declaring metadata file, depending on the tool."
    }
  },
  "step:4": {
    "title": "Verify Python",
    "overview": "Use the same supported interpreter version as our prior project. This allows the package manager to resolve and install both Python packages together without conflicts.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Shows the active Python interpreter version."
      }
    ],
    "interview": {
      "question": "Why match the upstream Python version?",
      "answer": "Both packages must support the interpreter used by their shared environment."
    }
  },
  "step:5": {
    "title": "Verify uv",
    "overview": "Python executes code; uv handles the locked project dependencies. Check the tool before installing the local package and its numerical and vector store dependencies.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Reports the available uv version."
      }
    ],
    "interview": {
      "question": "What is uv responsible for in this lesson?",
      "answer": "Dependency resolution, locking, environment installation and command execution."
    }
  },
  "step:6": {
    "title": "Create the source directory",
    "overview": "Like our earlier modules, retrieval belongs in an importable source package. Create the nested directory before writing any of the data and embedding code.",
    "lines": [
      {
        "code": "mkdir -p src/local_retrieval",
        "explanation": "Creates the importable source layout."
      }
    ],
    "interview": {
      "question": "What does the src directory contain?",
      "answer": "The Python packages installed into the project environment."
    }
  },
  "step:7": {
    "title": "Create the fixture directory",
    "overview": "The Day 02 document corpus is not implemented yet. Reserve a directory for explicitly synthetic, page-aware chunks and questions instead of pretending those assets exist.",
    "lines": [
      {
        "code": "mkdir -p fixtures",
        "explanation": "Creates a dedicated directory for synthetic data."
      }
    ],
    "interview": {
      "question": "Are these fixtures the real Day 02 corpus?",
      "answer": "No. They are a small synthetic stand-in for deterministic contract tests."
    }
  },
  "step:8": {
    "title": "Create the test directory",
    "overview": "We need checks for vector compatibility, source metadata and backend independence. Create a separate test directory so verification remains independent of the runnable package.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the directory for automated checks."
      }
    ],
    "interview": {
      "question": "Why keep contract tests separate?",
      "answer": "They verify the package through its public interfaces and controlled fixtures."
    }
  },
  "file:pyproject.toml": {
    "title": "Create the package metadata",
    "overview": "Our source and test directories exist. Create the metadata file to describe the independent retrieval project and its dependency on the earlier chat backend. ",
    "lines": [
      {
        "code": "touch pyproject.toml",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Which file declares package dependencies?",
      "answer": "pyproject.toml contains the project metadata and dependency declarations."
    }
  },
  "step:10": {
    "title": "Reuse the pinned build backend",
    "overview": "Before declaring application dependencies, select the same build backend used in the previous Python packages. The project remains installable with the established source layout.",
    "lines": [
      {
        "code": "[build-system]",
        "explanation": "Starts the build system configuration."
      },
      {
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins the build tool version."
      },
      {
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Names the build backend."
      }
    ],
    "interview": {
      "question": "What does setuptools do here?",
      "answer": "It builds the project as an installable Python package."
    }
  },
  "step:11": {
    "title": "Define the package identity",
    "overview": "Give the retrieval package its own name and version so that it can be installed alongside, rather than in place of, the previous chat adapter.",
    "lines": [
      {
        "code": "[project]",
        "explanation": "Starts package metadata."
      },
      {
        "code": "name = \"local-retrieval\"",
        "explanation": "Names the installed distribution."
      },
      {
        "code": "version = \"0.1.0\"",
        "explanation": "Defines the first interface version."
      },
      {
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Restricts execution to Python 3.12."
      }
    ],
    "interview": {
      "question": "Does the distribution name replace the earlier package?",
      "answer": "No. It is an independently named package."
    }
  },
  "step:12": {
    "title": "Pin the existing chat and vector tools",
    "overview": "Declare the actual earlier chat package and pinned libraries required by our vector store. NumPy supplies numerical operations for LangChain in-memory cosine similarity implementation.",
    "lines": [
      {
        "code": "dependencies = [",
        "explanation": "Opens the runtime dependencies."
      },
      {
        "code": "\"switchable-llm==0.1.0\",",
        "explanation": "Reuses the actual D03-M01 package."
      },
      {
        "code": "\"langchain-core==0.3.86\",",
        "explanation": "Pins shared document and vector store interfaces."
      },
      {
        "code": "\"langchain-ollama==0.3.10\",",
        "explanation": "Pins the local Ollama integration."
      },
      {
        "code": "\"langsmith==0.18.3\",",
        "explanation": "Pins tracing controls."
      },
      {
        "code": "\"httpx[socks]==0.28.1\",",
        "explanation": "Pins the HTTP transport dependency."
      },
      {
        "code": "\"numpy==2.4.1\",",
        "explanation": "Pins numerical array operations used by vector search."
      },
      {
        "code": "]",
        "explanation": "Closes the dependency list."
      }
    ],
    "interview": {
      "question": "Why pin the upstream chat package?",
      "answer": "This preserves the specific configuration and backend settings contract used by retrieval."
    }
  },
  "step:13": {
    "title": "Resolve the actual upstream source",
    "overview": "The previous adapter is a local repository project rather than a published package. Tell uv exactly where to find that source so we do not duplicate it.",
    "lines": [
      {
        "code": "[tool.uv.sources]",
        "explanation": "Declares uv-specific dependency sources."
      },
      {
        "code": "switchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}",
        "explanation": "Resolves the package from the existing repository directory."
      }
    ],
    "interview": {
      "question": "Why use a relative local source dependency?",
      "answer": "The previous package is reused from its actual source tree rather than copied or mocked."
    }
  },
  "step:14": {
    "title": "Install a CLI and pin development checks",
    "overview": "Now expose our future retrieval command through a console script. Keep the established source-folder discovery and pytest dependency so this package can run from other directories.",
    "lines": [
      {
        "code": "[project.scripts]",
        "explanation": "Declares installed commands."
      },
      {
        "code": "local-retrieve = \"local_retrieval.cli:main\"",
        "explanation": "Maps local-retrieve to the CLI function."
      },
      {
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Configures package discovery."
      },
      {
        "code": "where = [\"src\"]",
        "explanation": "Finds Python modules inside src."
      },
      {
        "code": "[dependency-groups]",
        "explanation": "Starts development dependency settings."
      },
      {
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins pytest."
      }
    ],
    "interview": {
      "question": "What makes local-retrieve runnable after installation?",
      "answer": "The console entry point calls local_retrieval.cli.main."
    }
  },
  "file:src/local_retrieval/__init__.py": {
    "title": "Create the package initializer",
    "overview": "Package discovery is configured. Create a small initializer inside the source tree so Python recognizes the package and can report its public interface version. ",
    "lines": [
      {
        "code": "touch src/local_retrieval/__init__.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "What is a package initializer?",
      "answer": "An __init__.py file marks a regular Python package."
    }
  },
  "step:16": {
    "title": "Expose a version for downstream reuse",
    "overview": "The file is empty. Add a version constant matching the distribution metadata, which later routing exercises can record when depending on this retrieval interface.",
    "lines": [
      {
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Exposes the package interface version."
      }
    ],
    "interview": {
      "question": "Why record an interface version?",
      "answer": "Future consumers can identify which contract they have tested."
    }
  },
  "file:src/local_retrieval/records.py": {
    "title": "Create the page-aware records module",
    "overview": "Before embedding text we need stable document evidence. Create a module that validates page-aware chunks before they can be passed to the vector store. ",
    "lines": [
      {
        "code": "touch src/local_retrieval/records.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "What is a document chunk?",
      "answer": "A small passage of source text with metadata linking it to its original document and page."
    }
  },
  "step:18": {
    "title": "Import JSON and typed record utilities",
    "overview": "Raw fixture files contain untrusted values. Import JSON parsing, immutable data containers and filesystem paths so we can construct explicit records and handle invalid input.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Reads and writes structured JSON data."
      },
      {
        "code": "from dataclasses import dataclass",
        "explanation": "Creates Python records with named fields."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Represents safe filesystem paths."
      }
    ],
    "interview": {
      "question": "What is JSON deserialization?",
      "answer": "Converting JSON text into Python values."
    }
  },
  "step:19": {
    "title": "Define a controlled retrieval error",
    "overview": "Every invalid document or embedding must fail safely rather than silently enter the index. Define one error with a stable code for later CLI handling.",
    "lines": [
      {
        "code": "class RetrievalError(Exception):",
        "explanation": "Declares an application-specific exception."
      },
      {
        "code": "def __init__(self, code: str, message: str):",
        "explanation": "Accepts a machine code and explanation."
      },
      {
        "code": "super().__init__(message)",
        "explanation": "Stores the safe explanatory message."
      },
      {
        "code": "self.code = code",
        "explanation": "Stores a stable failure identifier."
      }
    ],
    "interview": {
      "question": "Why separate the code from the error message?",
      "answer": "Callers can handle a particular failure without parsing presentation text."
    }
  },
  "step:20": {
    "title": "Define stable source and page metadata",
    "overview": "The document text alone cannot support a citation. Store its stable chunk identifier, source file, page number and exact supplied passage in an immutable record.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes each chunk record immutable."
      },
      {
        "code": "class Chunk:",
        "explanation": "Defines the page-aware chunk type."
      },
      {
        "code": "id: str",
        "explanation": "Stores the stable evidence identifier."
      },
      {
        "code": "file: str",
        "explanation": "Stores the original source filename."
      },
      {
        "code": "page: int",
        "explanation": "Stores the one-based page number."
      },
      {
        "code": "text: str",
        "explanation": "Preserves the supplied passage text."
      }
    ],
    "interview": {
      "question": "Why preserve a page number with a chunk?",
      "answer": "It lets a later answer link evidence back to the relevant source page."
    }
  },
  "step:21": {
    "title": "Require a nonempty array of chunk records",
    "overview": "A typed dataclass describes the shape but does not validate arbitrary JSON. Begin an input boundary that checks the outer collection and prepares validated records.",
    "lines": [
      {
        "code": "def parse_chunks(raw: object) -> tuple[Chunk, ...]:",
        "explanation": "Defines a function returning immutable chunk sequences."
      },
      {
        "code": "if not isinstance(raw, list) or not raw:",
        "explanation": "Checks the outer JSON array and its length."
      },
      {
        "code": "raise RetrievalError(\"invalid_corpus\", \"Expected a nonempty JSON array.\")",
        "explanation": "Rejects a missing or empty collection."
      },
      {
        "code": "chunks = []",
        "explanation": "Collects validated chunk values."
      },
      {
        "code": "seen = set()",
        "explanation": "Tracks unique identifiers in a set."
      },
      {
        "code": "for item in raw:",
        "explanation": "Visits one raw record at a time."
      }
    ],
    "interview": {
      "question": "Why reject an empty corpus before embedding?",
      "answer": "There is no evidence to index or retrieve from an empty collection."
    }
  },
  "step:22": {
    "title": "Validate fields before reading them",
    "overview": "Each array entry must have the documented keys and usable values. Reject unknown shapes and blank text before constructing a typed record; preserve the original passage.",
    "lines": [
      {
        "code": "if not isinstance(item, dict) or set(item) != {\"id\", \"file\", \"page\", \"text\"}:",
        "explanation": "Checks the record is an object with exactly the documented keys."
      },
      {
        "code": "raise RetrievalError(\"invalid_corpus\", \"Chunk fields must be id, file, page and text.\")",
        "explanation": "Rejects a missing or unexpected field."
      },
      {
        "code": "if any(not isinstance(item[k], str) or not item[k].strip() for k in (\"id\", \"file\", \"text\")):",
        "explanation": "Checks that the identity, filename and text are nonblank strings."
      },
      {
        "code": "raise RetrievalError(\"invalid_corpus\", \"Chunk id, file and text must be nonempty.\")",
        "explanation": "Reports the controlled string validation failure."
      },
      {
        "code": "if type(item[\"page\"]) is not int or item[\"page\"] < 1:",
        "explanation": "Requires a true positive integer rather than a boolean."
      },
      {
        "code": "raise RetrievalError(\"invalid_corpus\", \"Page must be a positive integer.\")",
        "explanation": "Reports invalid page metadata."
      }
    ],
    "interview": {
      "question": "Why use type(page) is int instead of isinstance(page, int)?",
      "answer": "In Python, a boolean is also an int subclass; a page must be an actual integer."
    }
  },
  "step:23": {
    "title": "Preserve stable identities and reject duplicates",
    "overview": "After validating each value, enforce stable identity and uniqueness. Return records in a deterministic order so rebuilding the same corpus produces reproducible evidence ordering.",
    "lines": [
      {
        "code": "if item[\"id\"] != item[\"id\"].strip() or item[\"id\"] in seen:",
        "explanation": "Rejects whitespace-changing or duplicate identifiers."
      },
      {
        "code": "raise RetrievalError(\"invalid_corpus\", \"Chunk IDs must be unique and trimmed.\")",
        "explanation": "Reports an ambiguous source identity."
      },
      {
        "code": "seen.add(item[\"id\"])",
        "explanation": "Records the identifier as seen."
      },
      {
        "code": "chunks.append(Chunk(**item))",
        "explanation": "Constructs a typed chunk using validated fields."
      },
      {
        "code": "return tuple(sorted(chunks, key=lambda chunk: chunk.id))",
        "explanation": "Returns a stable ID-sorted tuple."
      }
    ],
    "interview": {
      "question": "Why reject duplicate IDs instead of overwriting them?",
      "answer": "Different passages must not silently share the same evidence identity."
    }
  },
  "step:24": {
    "title": "Load the local JSON file safely",
    "overview": "The parser operates on Python values. Connect it to a JSON file using a context manager; malformed or unreadable input should produce a controlled corpus error.",
    "lines": [
      {
        "code": "def load_chunks(path: Path) -> tuple[Chunk, ...]:",
        "explanation": "Defines the public file-loading function."
      },
      {
        "code": "try:",
        "explanation": "Begins a controlled file error boundary."
      },
      {
        "code": "with path.open(encoding=\"utf-8\") as handle:",
        "explanation": "Opens UTF-8 input and ensures it gets closed."
      },
      {
        "code": "raw = json.load(handle)",
        "explanation": "Decodes the JSON document."
      },
      {
        "code": "except (OSError, ValueError):",
        "explanation": "Handles filesystem and decoding failures."
      },
      {
        "code": "raise RetrievalError(\"invalid_corpus\", \"Cannot read the corpus JSON.\") from None",
        "explanation": "Returns a safe message without raw file contents."
      },
      {
        "code": "return parse_chunks(raw)",
        "explanation": "Validates the decoded records."
      }
    ],
    "interview": {
      "question": "Does json.load enforce the Chunk schema?",
      "answer": "No. The explicit parse_chunks function validates the decoded values."
    }
  },
  "file:fixtures/chunks.json": {
    "title": "Create the synthetic page-aware corpus",
    "overview": "The loader needs data with a known answer and reliable metadata. Create an empty fixture file; these fictional filenames represent example pages, not actual PDF files.",
    "lines": [
      {
        "code": "touch fixtures/chunks.json",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Why use clearly fictional filenames?",
      "answer": "They make provenance examples reproducible without falsely claiming a real document source."
    }
  },
  "step:26": {
    "title": "Add the first labeled fixture passages",
    "overview": "Start the synthetic array with cache and index passages. Each record has one evidence ID, a fictional filename, a positive page and the exact passage.",
    "lines": [
      {
        "code": "[",
        "explanation": "Opens the JSON array."
      },
      {
        "code": "{\"id\": \"E1\", \"file\": \"fixture-cache.pdf\", \"page\": 1, \"text\": \"Cache stores repeated query results in memory.\"},",
        "explanation": "Adds the cache passage with evidence E1."
      },
      {
        "code": "{\"id\": \"E2\", \"file\": \"fixture-index.pdf\", \"page\": 2, \"text\": \"Index maps keys to fast lookup.\"},",
        "explanation": "Adds the index passage with evidence E2."
      }
    ],
    "interview": {
      "question": "What fields will the retrieval result preserve?",
      "answer": "The evidence ID, file, page, text and similarity score."
    }
  },
  "step:27": {
    "title": "Add vector and source-reference passages",
    "overview": "The first passages concern lookup. Add embedding and page-reference examples so the retrieval can distinguish related technical vocabulary from provenance-focused records in the same corpus.",
    "lines": [
      {
        "code": "{\"id\": \"E3\", \"file\": \"fixture-embedding.pdf\", \"page\": 3, \"text\": \"Embedding converts text into a vector of numbers.\"},",
        "explanation": "Adds the embedding passage and page metadata."
      },
      {
        "code": "{\"id\": \"E4\", \"file\": \"fixture-evidence.pdf\", \"page\": 4, \"text\": \"Page references connect a passage to its original file.\"},",
        "explanation": "Adds the page-reference passage with its evidence ID."
      }
    ],
    "interview": {
      "question": "Does the fixture actually contain PDF files?",
      "answer": "No. The records are fictional pre-chunked passages with sample page labels."
    }
  },
  "step:28": {
    "title": "Add search, model, backup and final lookup passages",
    "overview": "Complete the eight-passage corpus with vector search, model consistency, backup and a combined lookup example. The last entry is designed for a hand-checkable ranking.",
    "lines": [
      {
        "code": "{\"id\": \"E5\", \"file\": \"fixture-vector.pdf\", \"page\": 5, \"text\": \"Vector search compares candidates against a query.\"},",
        "explanation": "Adds the vector search passage."
      },
      {
        "code": "{\"id\": \"E6\", \"file\": \"fixture-model.pdf\", \"page\": 6, \"text\": \"Model identity must match the embedding used at indexing time.\"},",
        "explanation": "Adds the embedding-model consistency passage."
      },
      {
        "code": "{\"id\": \"E7\", \"file\": \"fixture-backup.pdf\", \"page\": 7, \"text\": \"Backup copies protect data from accidental deletion.\"},",
        "explanation": "Adds an unrelated backup passage."
      },
      {
        "code": "{\"id\": \"E8\", \"file\": \"fixture-search.pdf\", \"page\": 8, \"text\": \"Index lookup narrows the query to relevant records.\"}",
        "explanation": "Adds a passage mentioning both index and query."
      },
      {
        "code": "]",
        "explanation": "Closes the JSON array."
      }
    ],
    "interview": {
      "question": "Why include a passage unrelated to the query?",
      "answer": "It helps demonstrate that lower-scoring candidates should rank below relevant ones."
    }
  },
  "file:fixtures/qa.jsonl": {
    "title": "Create a separate synthetic evaluation question set",
    "overview": "Day 02 gold questions do not match this synthetic corpus. Add a clearly synthetic thirty-question set with known evidence labels solely for downstream contract and dataset-shape checks.",
    "lines": [
      {
        "code": "touch fixtures/qa.jsonl",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Is this the production Day 02 evaluation dataset?",
      "answer": "No. It is a separate synthetic stand-in with fictional source records."
    }
  },
  "step:30": {
    "title": "Add fixture questions 1–5",
    "overview": "Add five single-passage questions with stable IDs and explicit gold evidence labels. These synthetic records exercise dataset shape only, not measured real retrieval accuracy.",
    "lines": [
      {
        "code": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What stores repeated query results?\", \"reference_answer\": \"Cache\", \"gold_ids\": [\"E1\"]}",
        "explanation": "Records Q01 with the supplied answer and E1 evidence."
      },
      {
        "code": "{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"Where does the cache store repeated query results?\", \"reference_answer\": \"In memory\", \"gold_ids\": [\"E1\"]}",
        "explanation": "Records Q02 with the supplied answer and E1 evidence."
      },
      {
        "code": "{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What is remembered by a cache?\", \"reference_answer\": \"Repeated query results\", \"gold_ids\": [\"E1\"]}",
        "explanation": "Records Q03 with the supplied answer and E1 evidence."
      },
      {
        "code": "{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"What maps keys to fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}",
        "explanation": "Records Q04 with the supplied answer and E2 evidence."
      },
      {
        "code": "{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"What does an index map?\", \"reference_answer\": \"Keys to fast lookup\", \"gold_ids\": [\"E2\"]}",
        "explanation": "Records Q05 with the supplied answer and E2 evidence."
      }
    ],
    "interview": {
      "question": "What makes questions Q01–Q05 single-passage?",
      "answer": "They have gold labels covering one passage each."
    }
  },
  "step:31": {
    "title": "Add fixture questions 6–10",
    "overview": "Add five single-passage questions with stable IDs and explicit gold evidence labels. These synthetic records exercise dataset shape only, not measured real retrieval accuracy.",
    "lines": [
      {
        "code": "{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"Which structure is associated with fast lookup?\", \"reference_answer\": \"Index\", \"gold_ids\": [\"E2\"]}",
        "explanation": "Records Q06 with the supplied answer and E2 evidence."
      },
      {
        "code": "{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What converts text into a vector?\", \"reference_answer\": \"Embedding\", \"gold_ids\": [\"E3\"]}",
        "explanation": "Records Q07 with the supplied answer and E3 evidence."
      },
      {
        "code": "{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What does an embedding produce?\", \"reference_answer\": \"A vector of numbers\", \"gold_ids\": [\"E3\"]}",
        "explanation": "Records Q08 with the supplied answer and E3 evidence."
      },
      {
        "code": "{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What is represented numerically by an embedding?\", \"reference_answer\": \"Text\", \"gold_ids\": [\"E3\"]}",
        "explanation": "Records Q09 with the supplied answer and E3 evidence."
      },
      {
        "code": "{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"What connects a passage to its original file?\", \"reference_answer\": \"Page references\", \"gold_ids\": [\"E4\"]}",
        "explanation": "Records Q10 with the supplied answer and E4 evidence."
      }
    ],
    "interview": {
      "question": "What makes questions Q06–Q10 single-passage?",
      "answer": "They have gold labels covering one passage each."
    }
  },
  "step:32": {
    "title": "Add fixture questions 11–15",
    "overview": "Add five single-passage questions with stable IDs and explicit gold evidence labels. These synthetic records exercise dataset shape only, not measured real retrieval accuracy.",
    "lines": [
      {
        "code": "{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"What does a page reference preserve?\", \"reference_answer\": \"Connection to the original file\", \"gold_ids\": [\"E4\"]}",
        "explanation": "Records Q11 with the supplied answer and E4 evidence."
      },
      {
        "code": "{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"What compares candidates against a query?\", \"reference_answer\": \"Vector search\", \"gold_ids\": [\"E5\"]}",
        "explanation": "Records Q12 with the supplied answer and E5 evidence."
      },
      {
        "code": "{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"What are candidates compared against in vector search?\", \"reference_answer\": \"A query\", \"gold_ids\": [\"E5\"]}",
        "explanation": "Records Q13 with the supplied answer and E5 evidence."
      },
      {
        "code": "{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What must match the embedding used at indexing time?\", \"reference_answer\": \"Model identity\", \"gold_ids\": [\"E6\"]}",
        "explanation": "Records Q14 with the supplied answer and E6 evidence."
      },
      {
        "code": "{\"id\": \"Q15\", \"kind\": \"single\", \"question\": \"When was the comparison embedding used?\", \"reference_answer\": \"At indexing time\", \"gold_ids\": [\"E6\"]}",
        "explanation": "Records Q15 with the supplied answer and E6 evidence."
      }
    ],
    "interview": {
      "question": "What makes questions Q11–Q15 single-passage?",
      "answer": "They have gold labels covering one passage each."
    }
  },
  "step:33": {
    "title": "Add fixture questions 16–20",
    "overview": "Add five single-passage questions with stable IDs and explicit gold evidence labels. These synthetic records exercise dataset shape only, not measured real retrieval accuracy.",
    "lines": [
      {
        "code": "{\"id\": \"Q16\", \"kind\": \"single\", \"question\": \"What protects data from accidental deletion?\", \"reference_answer\": \"Backup copies\", \"gold_ids\": [\"E7\"]}",
        "explanation": "Records Q16 with the supplied answer and E7 evidence."
      },
      {
        "code": "{\"id\": \"Q17\", \"kind\": \"single\", \"question\": \"What risk do backup copies protect against?\", \"reference_answer\": \"Accidental deletion\", \"gold_ids\": [\"E7\"]}",
        "explanation": "Records Q17 with the supplied answer and E7 evidence."
      },
      {
        "code": "{\"id\": \"Q18\", \"kind\": \"single\", \"question\": \"What narrows the query to relevant records?\", \"reference_answer\": \"Index lookup\", \"gold_ids\": [\"E8\"]}",
        "explanation": "Records Q18 with the supplied answer and E8 evidence."
      },
      {
        "code": "{\"id\": \"Q19\", \"kind\": \"single\", \"question\": \"What does index lookup narrow?\", \"reference_answer\": \"The query\", \"gold_ids\": [\"E8\"]}",
        "explanation": "Records Q19 with the supplied answer and E8 evidence."
      },
      {
        "code": "{\"id\": \"Q20\", \"kind\": \"single\", \"question\": \"What are the target records in index lookup?\", \"reference_answer\": \"Relevant records\", \"gold_ids\": [\"E8\"]}",
        "explanation": "Records Q20 with the supplied answer and E8 evidence."
      }
    ],
    "interview": {
      "question": "What makes questions Q16–Q20 single-passage?",
      "answer": "They have gold labels covering one passage each."
    }
  },
  "step:34": {
    "title": "Add fixture questions 21–25",
    "overview": "Add five multi-passage questions with stable IDs and explicit gold evidence labels. These synthetic records exercise dataset shape only, not measured real retrieval accuracy.",
    "lines": [
      {
        "code": "{\"id\": \"Q21\", \"kind\": \"multi\", \"question\": \"What stores repeated results and what maps keys?\", \"reference_answer\": \"Cache stores repeated query results; index maps keys.\", \"gold_ids\": [\"E1\", \"E2\"]}",
        "explanation": "Records Q21 with the supplied answer and E1, E2 evidence."
      },
      {
        "code": "{\"id\": \"Q22\", \"kind\": \"multi\", \"question\": \"What converts text and what compares candidates?\", \"reference_answer\": \"Embedding converts text; vector search compares candidates.\", \"gold_ids\": [\"E3\", \"E5\"]}",
        "explanation": "Records Q22 with the supplied answer and E3, E5 evidence."
      },
      {
        "code": "{\"id\": \"Q23\", \"kind\": \"multi\", \"question\": \"What connects the passage and what must match the embedding?\", \"reference_answer\": \"Page references connect the source; model identity must match.\", \"gold_ids\": [\"E4\", \"E6\"]}",
        "explanation": "Records Q23 with the supplied answer and E4, E6 evidence."
      },
      {
        "code": "{\"id\": \"Q24\", \"kind\": \"multi\", \"question\": \"What protects data and what stores repeated results?\", \"reference_answer\": \"Backup copies protect data; cache stores repeated results.\", \"gold_ids\": [\"E7\", \"E1\"]}",
        "explanation": "Records Q24 with the supplied answer and E7, E1 evidence."
      },
      {
        "code": "{\"id\": \"Q25\", \"kind\": \"multi\", \"question\": \"What maps keys and what narrows queries?\", \"reference_answer\": \"Index maps keys; index lookup narrows the query.\", \"gold_ids\": [\"E2\", \"E8\"]}",
        "explanation": "Records Q25 with the supplied answer and E2, E8 evidence."
      }
    ],
    "interview": {
      "question": "What makes questions Q21–Q25 multi-passage?",
      "answer": "They have gold labels covering multiple supporting passages each."
    }
  },
  "step:35": {
    "title": "Add fixture questions 26–30",
    "overview": "Add five unanswerable questions with stable IDs and explicit gold evidence labels. These synthetic records exercise dataset shape only, not measured real retrieval accuracy.",
    "lines": [
      {
        "code": "{\"id\": \"Q26\", \"kind\": \"unanswerable\", \"question\": \"Which database version is installed?\", \"reference_answer\": null, \"gold_ids\": []}",
        "explanation": "Records Q26 with no gold evidence and a null answer."
      },
      {
        "code": "{\"id\": \"Q27\", \"kind\": \"unanswerable\", \"question\": \"What is the model download size?\", \"reference_answer\": null, \"gold_ids\": []}",
        "explanation": "Records Q27 with no gold evidence and a null answer."
      },
      {
        "code": "{\"id\": \"Q28\", \"kind\": \"unanswerable\", \"question\": \"What port does Qdrant use?\", \"reference_answer\": null, \"gold_ids\": []}",
        "explanation": "Records Q28 with no gold evidence and a null answer."
      },
      {
        "code": "{\"id\": \"Q29\", \"kind\": \"unanswerable\", \"question\": \"What is the latency of the production search service?\", \"reference_answer\": null, \"gold_ids\": []}",
        "explanation": "Records Q29 with no gold evidence and a null answer."
      },
      {
        "code": "{\"id\": \"Q30\", \"kind\": \"unanswerable\", \"question\": \"Which actual PDF contains a security policy?\", \"reference_answer\": null, \"gold_ids\": []}",
        "explanation": "Records Q30 with no gold evidence and a null answer."
      }
    ],
    "interview": {
      "question": "What makes questions Q26–Q30 unanswerable?",
      "answer": "They have no supporting evidence and no reference answer."
    }
  },
  "file:src/local_retrieval/embeddings.py": {
    "title": "Create the local embedding adapter",
    "overview": "The source records and their labels are ready. Create a separate module to turn passages and questions into compatible vectors before the index can rank them. ",
    "lines": [
      {
        "code": "touch src/local_retrieval/embeddings.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "What is an embedding vector?",
      "answer": "A sequence of numerical values representing features of a text in a chosen representation."
    }
  },
  "step:37": {
    "title": "Import numerical and SDK tools",
    "overview": "We need a local embedding SDK and a deterministic teaching substitute. Import numeric validation, token matching, the shared embeddings interface and tracing control before implementing either provider.",
    "lines": [
      {
        "code": "import math",
        "explanation": "Provides finite-number and vector-norm calculations."
      },
      {
        "code": "import re",
        "explanation": "Matches words in the synthetic embedding fixture."
      },
      {
        "code": "from langchain_core.embeddings import Embeddings",
        "explanation": "Imports a provider-neutral embedding interface."
      },
      {
        "code": "from langchain_ollama import OllamaEmbeddings",
        "explanation": "Imports the actual local Ollama embedding client."
      },
      {
        "code": "from langsmith import tracing_context",
        "explanation": "Controls SDK telemetry during requests."
      },
      {
        "code": "from .records import RetrievalError",
        "explanation": "Reuses our controlled application error."
      }
    ],
    "interview": {
      "question": "Why implement the common Embeddings interface?",
      "answer": "The vector store can accept either a fixture or actual provider through the same methods."
    }
  },
  "step:38": {
    "title": "Define the fixed synthetic vocabulary",
    "overview": "Start with a completely deterministic vector fixture that counts words in eight known categories. This makes score ordering hand-checkable without suggesting it is real semantic inference.",
    "lines": [
      {
        "code": "VOCABULARY = (\"cache\", \"index\", \"query\", \"embedding\", \"page\", \"vector\", \"model\", \"backup\")",
        "explanation": "Defines the eight fixed vector dimensions."
      },
      {
        "code": "class KeywordFixture(Embeddings):",
        "explanation": "Creates a deterministic Embeddings implementation."
      },
      {
        "code": "def embed_query(self, text: str) -> list[float]:",
        "explanation": "Defines query encoding using the fixed vocabulary."
      },
      {
        "code": "words = re.findall(r\"[a-z]+\", text.lower())",
        "explanation": "Extracts lowercase alphabetic words."
      },
      {
        "code": "return [float(words.count(word)) for word in VOCABULARY]",
        "explanation": "Counts each term in its fixed dimension."
      }
    ],
    "interview": {
      "question": "Does the keyword fixture understand paraphrases semantically?",
      "answer": "No. It counts a fixed vocabulary; it is not a trained language model."
    }
  },
  "step:39": {
    "title": "Reuse one transformation for every document",
    "overview": "Queries and documents must inhabit the same vector space. The fixture applies exactly the same term-count calculation to each passage, rather than using a second representation.",
    "lines": [
      {
        "code": "def embed_documents(self, texts: list[str]) -> list[list[float]]:",
        "explanation": "Defines the batch-document embedding method."
      },
      {
        "code": "return [self.embed_query(text) for text in texts]",
        "explanation": "Applies the identical query transformation to each document."
      }
    ],
    "interview": {
      "question": "Why must query and document vectors share the same vocabulary order?",
      "answer": "A dimension must mean the same thing in both vectors for similarity to be meaningful."
    }
  },
  "step:40": {
    "title": "Bind an embedding provider to an identity",
    "overview": "The fixture and real models have different vector spaces. Wrap a provider with a stable declared identity and a dimension learned from its first verified batch.",
    "lines": [
      {
        "code": "class CheckedEmbeddings(Embeddings):",
        "explanation": "Defines the validating wrapper used by the index."
      },
      {
        "code": "def __init__(self, identity: str, raw: Embeddings):",
        "explanation": "Accepts a declared identity and actual embedding client."
      },
      {
        "code": "self.identity = identity",
        "explanation": "Stores the identity of the vector space."
      },
      {
        "code": "self.raw = raw",
        "explanation": "Stores the selected client."
      },
      {
        "code": "self.dimension: int | None = None",
        "explanation": "Starts with an unknown dimension."
      }
    ],
    "interview": {
      "question": "Can equal vector dimensions prove different models are compatible?",
      "answer": "No. Their coordinates may encode entirely different representations."
    }
  },
  "step:41": {
    "title": "Validate vector count before indexing",
    "overview": "An embedding backend can fail or return unexpected data. Validate the number and basic shape of returned vectors before exposing them to the vector store.",
    "lines": [
      {
        "code": "def _validate(self, vectors: object, count: int) -> list[list[float]]:",
        "explanation": "Defines the internal vector validation boundary."
      },
      {
        "code": "if not isinstance(vectors, list) or len(vectors) != count:",
        "explanation": "Checks that one vector exists per supplied input."
      },
      {
        "code": "raise RetrievalError(\"invalid_vector\", \"Unexpected embedding count.\")",
        "explanation": "Rejects the unexpected embedding batch size."
      },
      {
        "code": "output = []",
        "explanation": "Collects validated numeric vectors."
      },
      {
        "code": "dimension = self.dimension",
        "explanation": "Uses the existing known dimension when available."
      },
      {
        "code": "for vector in vectors:",
        "explanation": "Visits each vector in the returned batch."
      }
    ],
    "interview": {
      "question": "Why verify the number of vectors?",
      "answer": "Each returned vector must correspond to exactly one input passage or question."
    }
  },
  "step:42": {
    "title": "Reject nonnumeric, nonfinite and zero vectors",
    "overview": "Cosine similarity requires finite numerical coordinates and nonzero vector norms. Validate those properties before indexing so malformed provider output cannot create meaningless or undefined scores.",
    "lines": [
      {
        "code": "if not isinstance(vector, list) or not vector:",
        "explanation": "Checks that coordinates are a nonempty list."
      },
      {
        "code": "raise RetrievalError(\"invalid_vector\", \"Embedding must be a nonempty vector.\")",
        "explanation": "Rejects an invalid vector shape."
      },
      {
        "code": "if any(type(n) not in (float, int) or not math.isfinite(n) for n in vector):",
        "explanation": "Rejects nonnumeric or nonfinite coordinates."
      },
      {
        "code": "raise RetrievalError(\"invalid_vector\", \"Embedding values must be finite numbers.\")",
        "explanation": "Reports an invalid numeric value."
      },
      {
        "code": "if not math.isfinite(math.hypot(*vector)) or math.hypot(*vector) == 0:",
        "explanation": "Calculates the Euclidean norm and rejects zero or nonfinite results."
      },
      {
        "code": "raise RetrievalError(\"invalid_vector\", \"Embedding norm must be finite and nonzero.\")",
        "explanation": "Reports an invalid norm before cosine calculation."
      }
    ],
    "interview": {
      "question": "Why is a zero vector invalid for cosine similarity?",
      "answer": "Cosine divides by vector norms, so a zero norm makes the calculation undefined."
    }
  },
  "step:43": {
    "title": "Enforce a single vector dimension",
    "overview": "The numbers are valid. Require every vector to match the first established dimension, including later query vectors, and update the recorded dimension only after validation succeeds.",
    "lines": [
      {
        "code": "if dimension is None:",
        "explanation": "Checks whether this batch establishes a dimension."
      },
      {
        "code": "dimension = len(vector)",
        "explanation": "Learns the vector length from the first valid result."
      },
      {
        "code": "if len(vector) != dimension:",
        "explanation": "Compares subsequent vector lengths to that dimension."
      },
      {
        "code": "raise RetrievalError(\"embedding_mismatch\", \"Embedding dimensions changed.\")",
        "explanation": "Rejects a dimension change."
      },
      {
        "code": "output.append([float(n) for n in vector])",
        "explanation": "Normalizes numerical coordinates to floats."
      },
      {
        "code": "self.dimension = dimension",
        "explanation": "Commits the verified vector width."
      },
      {
        "code": "return output",
        "explanation": "Returns the validated batch."
      }
    ],
    "interview": {
      "question": "Why reject a changed vector width?",
      "answer": "An index and its queries need coordinates in one compatible vector space."
    }
  },
  "step:44": {
    "title": "Wrap document embedding calls safely",
    "overview": "Connect the validation wrapper to the actual document embedding method. Disable SDK tracing, handle provider failures without leaking internal details, and validate the batch before returning.",
    "lines": [
      {
        "code": "def embed_documents(self, texts: list[str]) -> list[list[float]]:",
        "explanation": "Implements the shared document embedding method."
      },
      {
        "code": "try:",
        "explanation": "Starts the provider error boundary."
      },
      {
        "code": "with tracing_context(enabled=False):",
        "explanation": "Disables LangSmith tracing for the request."
      },
      {
        "code": "vectors = self.raw.embed_documents(texts)",
        "explanation": "Calls the selected embedding client."
      },
      {
        "code": "except Exception:",
        "explanation": "Catches provider errors at the boundary."
      },
      {
        "code": "raise RetrievalError(\"embedding_failed\", \"Local embedding request failed.\") from None",
        "explanation": "Maps errors to a safe application message."
      },
      {
        "code": "return self._validate(vectors, len(texts))",
        "explanation": "Validates one result per passage."
      }
    ],
    "interview": {
      "question": "Does an unavailable local embedding provider trigger external fallback?",
      "answer": "No. The wrapper raises embedding_failed without switching providers."
    }
  },
  "step:45": {
    "title": "Wrap query embedding with the same checks",
    "overview": "The document path is validated. Apply the same wrapper to a query, including the dimension learned during indexing, so incompatible or malformed coordinates are rejected.",
    "lines": [
      {
        "code": "def embed_query(self, text: str) -> list[float]:",
        "explanation": "Defines the shared query embedding method."
      },
      {
        "code": "try:",
        "explanation": "Starts the controlled provider boundary."
      },
      {
        "code": "with tracing_context(enabled=False):",
        "explanation": "Disables SDK tracing during query encoding."
      },
      {
        "code": "vector = self.raw.embed_query(text)",
        "explanation": "Encodes the query using the same raw client."
      },
      {
        "code": "except Exception:",
        "explanation": "Handles transport or provider errors."
      },
      {
        "code": "raise RetrievalError(\"embedding_failed\", \"Local embedding request failed.\") from None",
        "explanation": "Returns a safe failure without fallback."
      },
      {
        "code": "return self._validate([vector], 1)[0]",
        "explanation": "Validates one vector and returns it."
      }
    ],
    "interview": {
      "question": "Which dimension does query validation use?",
      "answer": "The dimension established by the document vectors in this same wrapper."
    }
  },
  "step:46": {
    "title": "Select the fixture or the real local model",
    "overview": "The wrapper is ready. Create one factory that either returns the explicit keyword fixture or constructs the actual Ollama embedding SDK on the local loopback address.",
    "lines": [
      {
        "code": "def get_embeddings(*, fixture: bool = False) -> CheckedEmbeddings:",
        "explanation": "Defines the embedding factory with an explicit fixture flag."
      },
      {
        "code": "if fixture:",
        "explanation": "Checks for scripted fixture mode."
      },
      {
        "code": "return CheckedEmbeddings(\"fixture:keywords-v1\", KeywordFixture())",
        "explanation": "Binds the fixture vocabulary to a distinct identity."
      },
      {
        "code": "raw = OllamaEmbeddings(",
        "explanation": "Builds the actual local Ollama embedding client."
      },
      {
        "code": "model=\"nomic-embed-text\", base_url=\"http://127.0.0.1:11434\",",
        "explanation": "Pins the embedding model and loopback endpoint."
      },
      {
        "code": "client_kwargs={\"timeout\": 30, \"trust_env\": False},",
        "explanation": "Bounds HTTP timeout and ignores environment proxy routing."
      },
      {
        "code": ")",
        "explanation": "Completes provider configuration."
      },
      {
        "code": "return CheckedEmbeddings(\"ollama:nomic-embed-text\", raw)",
        "explanation": "Binds the real provider to its own model identity."
      }
    ],
    "interview": {
      "question": "Does MODEL_BACKEND change the embedding model?",
      "answer": "No. Chat configuration is independent; retrieval uses this fixed local embedding factory."
    }
  },
  "file:src/local_retrieval/retrieval.py": {
    "title": "Create the retrieval and vector index module",
    "overview": "We now have validated chunks and compatible embedding methods. Create the index module to attach metadata to documents and return the most similar evidence records. ",
    "lines": [
      {
        "code": "touch src/local_retrieval/retrieval.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "What does a vector index hold?",
      "answer": "Numerical vectors and their original document metadata for similarity-based lookup."
    }
  },
  "step:48": {
    "title": "Import the vector store and the actual chat contract",
    "overview": "Use LangChain real in-memory vector store and its document type. Import the earlier chat settings contract directly so changing its backend remains separate from embeddings.",
    "lines": [
      {
        "code": "import hashlib",
        "explanation": "Computes a stable corpus fingerprint."
      },
      {
        "code": "import json",
        "explanation": "Serializes canonical source data."
      },
      {
        "code": "from dataclasses import asdict, dataclass",
        "explanation": "Imports record conversion and dataclasses."
      },
      {
        "code": "from langchain_core.documents import Document",
        "explanation": "Imports LangChain documents with metadata."
      },
      {
        "code": "from langchain_core.vectorstores import InMemoryVectorStore",
        "explanation": "Imports the real in-memory vector store."
      },
      {
        "code": "from switchable_llm.config import Settings",
        "explanation": "Reuses the actual D03-M01 chat settings type."
      },
      {
        "code": "from .embeddings import CheckedEmbeddings",
        "explanation": "Imports the validated embedding wrapper."
      },
      {
        "code": "from .records import Chunk, RetrievalError, parse_chunks",
        "explanation": "Imports source records and runtime validation."
      }
    ],
    "interview": {
      "question": "Why import Settings from the earlier project?",
      "answer": "Both projects use the actual upstream chat configuration contract rather than a copied definition."
    }
  },
  "step:49": {
    "title": "Define an immutable index binding",
    "overview": "An index should not accidentally accept a query from another model or a different embedding instance. Bind the store to its provider identity, dimension and corpus fingerprint.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes the index binding immutable."
      },
      {
        "code": "class Index:",
        "explanation": "Defines the retrieval index record."
      },
      {
        "code": "store: InMemoryVectorStore",
        "explanation": "Holds the actual memory vector store."
      },
      {
        "code": "embedder: CheckedEmbeddings",
        "explanation": "Holds the original embedding wrapper."
      },
      {
        "code": "embedding_id: str",
        "explanation": "Records the declared embedding identity."
      },
      {
        "code": "dimension: int",
        "explanation": "Stores the established vector width."
      },
      {
        "code": "corpus_sha256: str",
        "explanation": "Stores the canonical corpus fingerprint."
      },
      {
        "code": "count: int",
        "explanation": "Records how many chunks are indexed."
      }
    ],
    "interview": {
      "question": "Why bind both model identity and dimension?",
      "answer": "Different models can have equal vector lengths but incompatible representations."
    }
  },
  "step:50": {
    "title": "Define ranked evidence and retrieval output",
    "overview": "The caller needs the original source and score, not just a vector. Define a ranked hit record and a result envelope with explicit retrieval provenance.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes each ranked hit immutable."
      },
      {
        "code": "class Hit:",
        "explanation": "Defines the evidence result type."
      },
      {
        "code": "id: str",
        "explanation": "Preserves the stable evidence identifier."
      },
      {
        "code": "file: str",
        "explanation": "Preserves the source file."
      },
      {
        "code": "page: int",
        "explanation": "Preserves the page number."
      },
      {
        "code": "text: str",
        "explanation": "Preserves the exact original passage."
      },
      {
        "code": "score: float",
        "explanation": "Includes the measured cosine score."
      }
    ],
    "interview": {
      "question": "Why retain text together with the score?",
      "answer": "The downstream agent needs the exact retrieved evidence, not just a numeric rank."
    }
  },
  "step:51": {
    "title": "Keep chat selection and embedding identity separate",
    "overview": "The hit records are ready. Wrap them with the selected chat backend and index details so a caller can compare retrieval results without confusing chat generation with embedding.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Creates an immutable retrieval response."
      },
      {
        "code": "class SearchReply:",
        "explanation": "Names the public result envelope."
      },
      {
        "code": "chat_backend: str",
        "explanation": "Reports selected chat settings without invoking chat."
      },
      {
        "code": "embedding_id: str",
        "explanation": "Reports the embedding space identity."
      },
      {
        "code": "dimension: int",
        "explanation": "Preserves the established dimension."
      },
      {
        "code": "corpus_sha256: str",
        "explanation": "Identifies the exact indexed corpus."
      },
      {
        "code": "hits: tuple[Hit, ...]",
        "explanation": "Stores ranked evidence results."
      }
    ],
    "interview": {
      "question": "Can two chat backends share one retrieval index?",
      "answer": "Yes, when they use exactly the same corpus and embedding space."
    }
  },
  "step:52": {
    "title": "Fingerprint the validated corpus",
    "overview": "A comparison requires the same documents and metadata, not merely the same number of chunks. Canonically serialize the typed records and compute a reproducible SHA-256 fingerprint.",
    "lines": [
      {
        "code": "def corpus_hash(chunks: tuple[Chunk, ...]) -> str:",
        "explanation": "Defines a function returning a corpus hash."
      },
      {
        "code": "payload = json.dumps([asdict(c) for c in chunks], sort_keys=True, ensure_ascii=False)",
        "explanation": "Serializes ordered records with deterministic field ordering."
      },
      {
        "code": "return hashlib.sha256(payload.encode(\"utf-8\")).hexdigest()",
        "explanation": "Hashes the encoded source data."
      }
    ],
    "interview": {
      "question": "What changes when a page or passage changes?",
      "answer": "The canonical corpus fingerprint changes, so comparisons can detect the difference."
    }
  },
  "step:53": {
    "title": "Build metadata-rich LangChain documents",
    "overview": "Before adding vectors, validate the supplied records again and create documents with the exact supplied passage. Attach the stable ID, file and page as metadata.",
    "lines": [
      {
        "code": "def build_index(chunks: tuple[Chunk, ...], embedder: CheckedEmbeddings) -> Index:",
        "explanation": "Defines the public in-memory index builder."
      },
      {
        "code": "chunks = parse_chunks([asdict(chunk) for chunk in chunks])",
        "explanation": "Revalidates the typed inputs and canonical ordering."
      },
      {
        "code": "documents = [",
        "explanation": "Begins the document list."
      },
      {
        "code": "Document(id=c.id, page_content=c.text, metadata={\"id\": c.id, \"file\": c.file, \"page\": c.page})",
        "explanation": "Preserves stable ID, exact text and page metadata."
      },
      {
        "code": "for c in chunks",
        "explanation": "Creates a document for each validated chunk."
      },
      {
        "code": "]",
        "explanation": "Closes the list."
      }
    ],
    "interview": {
      "question": "Where does LangChain Document store the passage?",
      "answer": "In page_content, with the source identifiers in its metadata."
    }
  },
  "step:54": {
    "title": "Index the documents and record the vector width",
    "overview": "The document objects now contain real metadata. Add them to the actual LangChain vector store using stable IDs, then return a bound index with its fingerprint.",
    "lines": [
      {
        "code": "store = InMemoryVectorStore(embedder)",
        "explanation": "Constructs the real in-memory vector store."
      },
      {
        "code": "store.add_documents(documents, ids=[c.id for c in chunks])",
        "explanation": "Embeds and inserts documents using stable identifiers."
      },
      {
        "code": "if embedder.dimension is None:",
        "explanation": "Checks that indexing established a valid width."
      },
      {
        "code": "raise RetrievalError(\"invalid_vector\", \"No embedding dimension established.\")",
        "explanation": "Rejects missing vector dimension."
      },
      {
        "code": "return Index(store, embedder, embedder.identity, embedder.dimension, corpus_hash(chunks), len(chunks))",
        "explanation": "Returns the bound index with model and corpus provenance."
      }
    ],
    "interview": {
      "question": "Is InMemoryVectorStore persistent across processes?",
      "answer": "No. It holds the vectors in memory and is rebuilt each run."
    }
  },
  "step:55": {
    "title": "Validate the query and its embedding binding",
    "overview": "The index has both a vector dimension and the embedding wrapper used at indexing. Reject blank queries and any changed provider or identity before encoding a query.",
    "lines": [
      {
        "code": "def retrieve(index: Index, query: str, embedder: CheckedEmbeddings, chat: Settings) -> SearchReply:",
        "explanation": "Defines retrieval with explicit index, provider and chat settings."
      },
      {
        "code": "if not query.strip():",
        "explanation": "Rejects whitespace-only questions."
      },
      {
        "code": "raise RetrievalError(\"empty_query\", \"Query cannot be empty.\")",
        "explanation": "Returns a controlled blank-query error."
      },
      {
        "code": "if embedder is not index.embedder or embedder.identity != index.embedding_id or embedder.dimension != index.dimension:",
        "explanation": "Checks provider instance, identity and dimension against the bound index."
      },
      {
        "code": "raise RetrievalError(\"embedding_mismatch\", \"Use the original index embedding provider.\")",
        "explanation": "Rejects incompatible embedding reuse before requesting a vector."
      },
      {
        "code": "vector = embedder.embed_query(query)",
        "explanation": "Embeds the query through the original validated wrapper."
      }
    ],
    "interview": {
      "question": "Why also check the provider instance?",
      "answer": "This memory index cannot verify equivalence of a separately constructed provider, even with the same tag."
    }
  },
  "step:56": {
    "title": "Score and deterministically select the top six",
    "overview": "The query vector passed compatibility checks. Ask the actual store for cosine-ranked documents, then sort ties by stable ID and return no more than six entries.",
    "lines": [
      {
        "code": "scored = index.store.similarity_search_with_score_by_vector(vector, k=index.count)",
        "explanation": "Requests cosine scores for this small in-memory corpus."
      },
      {
        "code": "ranked = sorted(scored, key=lambda pair: (-float(pair[1]), pair[0].metadata[\"id\"]))[:6]",
        "explanation": "Sorts descending score, breaks ties by ID and takes six."
      },
      {
        "code": "hits = tuple(",
        "explanation": "Starts the immutable ranked hit sequence."
      },
      {
        "code": "Hit(doc.metadata[\"id\"], doc.metadata[\"file\"], doc.metadata[\"page\"], doc.page_content, float(score))",
        "explanation": "Copies exact original metadata, text and similarity."
      },
      {
        "code": "for doc, score in ranked",
        "explanation": "Builds a hit from each ranked pair."
      },
      {
        "code": ")",
        "explanation": "Closes the hit sequence."
      },
      {
        "code": "return SearchReply(chat.backend, index.embedding_id, index.dimension, index.corpus_sha256, hits)",
        "explanation": "Returns retrieval provenance with chat selection only."
      }
    ],
    "interview": {
      "question": "Why sort equal scores by ID?",
      "answer": "It produces stable ordering rather than depending on an arbitrary tied-vector order."
    }
  },
  "file:src/local_retrieval/cli.py": {
    "title": "Create the installed command module",
    "overview": "The retrieval function now returns typed evidence. Add a small CLI that reads the local corpus, selects a local embedding mode and presents the result. ",
    "lines": [
      {
        "code": "touch src/local_retrieval/cli.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Why keep the CLI thin?",
      "answer": "Downstream agents and tests can call the reusable retrieval functions without a command shell."
    }
  },
  "step:58": {
    "title": "Import command and project interfaces",
    "overview": "The CLI needs input parsing, JSON presentation and the actual upstream configuration loader. Import those tools and the reusable functions without constructing any chat client.",
    "lines": [
      {
        "code": "import argparse",
        "explanation": "Defines terminal arguments."
      },
      {
        "code": "import json",
        "explanation": "Serializes the result as JSON."
      },
      {
        "code": "import sys",
        "explanation": "Provides the error output stream."
      },
      {
        "code": "from dataclasses import asdict",
        "explanation": "Converts typed results into dictionaries."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Represents the supplied corpus path."
      },
      {
        "code": "from switchable_llm.config import BackendError, load_settings",
        "explanation": "Imports the earlier project’s configuration loader and error type."
      }
    ],
    "interview": {
      "question": "Does importing load_settings send a model request?",
      "answer": "No. It only provides a function that reads and validates configuration."
    }
  },
  "step:59": {
    "title": "Import the retrieval pipeline",
    "overview": "Connect the command to our own modules. Each function retains one responsibility: load validated chunks, choose embeddings, build the index, and retrieve relevant source evidence.",
    "lines": [
      {
        "code": "from .embeddings import get_embeddings",
        "explanation": "Imports the local embedding factory."
      },
      {
        "code": "from .records import RetrievalError, load_chunks",
        "explanation": "Imports corpus loading and controlled errors."
      },
      {
        "code": "from .retrieval import build_index, retrieve",
        "explanation": "Imports index construction and ranked retrieval."
      }
    ],
    "interview": {
      "question": "Which function owns vector index creation?",
      "answer": "build_index constructs and populates the in-memory vector store."
    }
  },
  "step:60": {
    "title": "Declare the query, corpus and fixture options",
    "overview": "The command is ready to accept input. Require an explicit corpus file, provide the query as text, and make the synthetic embedding fixture an opt-in mode.",
    "lines": [
      {
        "code": "def main() -> int:",
        "explanation": "Defines the installed CLI entry point."
      },
      {
        "code": "parser = argparse.ArgumentParser(description=\"Retrieve page-linked chunks with local embeddings.\")",
        "explanation": "Defines the help text."
      },
      {
        "code": "parser.add_argument(\"query\")",
        "explanation": "Requires the query text."
      },
      {
        "code": "parser.add_argument(\"--corpus\", type=Path, required=True)",
        "explanation": "Requires a path to the page-aware corpus."
      },
      {
        "code": "parser.add_argument(\"--fixture\", action=\"store_true\")",
        "explanation": "Enables explicit synthetic embedding mode."
      },
      {
        "code": "args = parser.parse_args()",
        "explanation": "Parses the supplied arguments."
      }
    ],
    "interview": {
      "question": "What happens without --fixture?",
      "answer": "The embedding factory selects the real local Ollama model."
    }
  },
  "step:61": {
    "title": "Load real chat settings but never invoke chat",
    "overview": "The CLI inputs are defined. Read the previous chat adapter configuration, then independently construct the local embedding provider and index; no chat client needs to run.",
    "lines": [
      {
        "code": "try:",
        "explanation": "Starts the controlled execution boundary."
      },
      {
        "code": "chat = load_settings()",
        "explanation": "Reuses actual D03-M01 chat configuration."
      },
      {
        "code": "chunks = load_chunks(args.corpus)",
        "explanation": "Loads and validates the selected corpus."
      },
      {
        "code": "embeddings = get_embeddings(fixture=args.fixture)",
        "explanation": "Chooses the local embedding space independently."
      },
      {
        "code": "index = build_index(chunks, embeddings)",
        "explanation": "Builds the bound memory index."
      },
      {
        "code": "reply = retrieve(index, args.query, embeddings, chat)",
        "explanation": "Queries the same index and embedding wrapper."
      }
    ],
    "interview": {
      "question": "Does API chat selection cause an external embedding call?",
      "answer": "No. Chat settings are only recorded; embeddings remain local or explicitly scripted."
    }
  },
  "step:62": {
    "title": "Report controlled errors and ranked evidence",
    "overview": "When the pipeline runs, return safe failure codes or structured result JSON. Round display scores only, retaining the original floating-point scores in the Python response.",
    "lines": [
      {
        "code": "except (RetrievalError, BackendError) as error:",
        "explanation": "Handles known corpus, embedding and chat configuration errors."
      },
      {
        "code": "print(f\"Error [{error.code}]: {error}\", file=sys.stderr)",
        "explanation": "Prints the stable code and safe message to stderr."
      },
      {
        "code": "return 1",
        "explanation": "Returns nonzero on failure."
      },
      {
        "code": "payload = asdict(reply)",
        "explanation": "Converts typed records into serializable data."
      },
      {
        "code": "for hit in payload[\"hits\"]:",
        "explanation": "Visits each displayed hit."
      },
      {
        "code": "hit[\"score\"] = round(hit[\"score\"], 6)",
        "explanation": "Rounds only the presentation score."
      },
      {
        "code": "print(json.dumps(payload, ensure_ascii=False, indent=2))",
        "explanation": "Prints readable JSON including preserved provenance."
      },
      {
        "code": "return 0",
        "explanation": "Returns success to the shell."
      }
    ],
    "interview": {
      "question": "Why round scores only for display?",
      "answer": "Ranking must use the full calculated score before formatting the result."
    }
  },
  "file:tests/test_retrieval.py": {
    "title": "Create independent retrieval contract tests",
    "overview": "The full pipeline now has a runnable command. Write tests that exercise genuine vector store behavior, deterministic sample data, compatibility failures and real SDK request serialization.",
    "lines": [
      {
        "code": "touch tests/test_retrieval.py",
        "explanation": "Creates an empty file before our first code change."
      }
    ],
    "interview": {
      "question": "Why test the real vector store with a fixture?",
      "answer": "It verifies actual ranking and metadata handling without relying on a running embedding service."
    }
  },
  "step:64": {
    "title": "Import test and HTTP helpers",
    "overview": "Use pytest and the in-memory HTTP transport library to test both deterministic behavior and the actual Ollama SDK boundary without making any real provider requests.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Decodes fixture files and wire payloads."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Resolves fixture files with paths."
      },
      {
        "code": "import httpx",
        "explanation": "Imports the mock HTTP transport tools."
      },
      {
        "code": "import pytest",
        "explanation": "Imports pytest assertions and fixtures."
      },
      {
        "code": "from switchable_llm.config import Settings, load_settings",
        "explanation": "Imports the real upstream settings and loader."
      }
    ],
    "interview": {
      "question": "What does a mock HTTP transport replace?",
      "answer": "It replaces network delivery while preserving the SDK’s request and response processing."
    }
  },
  "step:65": {
    "title": "Import the tested public retrieval interfaces",
    "overview": "The test tools are available. Import the actual pipeline modules and locate the fixture directory relative to this test file, not the caller’s working directory.",
    "lines": [
      {
        "code": "from local_retrieval import embeddings as module",
        "explanation": "Imports the embedding module for constructor substitution."
      },
      {
        "code": "from local_retrieval.embeddings import CheckedEmbeddings, KeywordFixture, get_embeddings",
        "explanation": "Imports the public embedding wrappers and factory."
      },
      {
        "code": "from local_retrieval.records import RetrievalError, load_chunks, parse_chunks",
        "explanation": "Imports corpus loading and validation tools."
      },
      {
        "code": "from local_retrieval.retrieval import build_index, retrieve",
        "explanation": "Imports index building and retrieval."
      },
      {
        "code": "FIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"",
        "explanation": "Locates fixture files independently of shell location."
      },
      {
        "code": "LOCAL = Settings(\"local\", \"llama3.1:8b\")",
        "explanation": "Uses the actual upstream Settings contract for local chat."
      }
    ],
    "interview": {
      "question": "Why locate fixtures from __file__?",
      "answer": "Tests can run from another directory without changing the fixture path."
    }
  },
  "step:66": {
    "title": "Create a reusable real-index test fixture",
    "overview": "Initialize the actual memory store with the synthetic corpus and vocabulary. Return the bound index and provider so individual tests exercise the same verified representation.",
    "lines": [
      {
        "code": "@pytest.fixture",
        "explanation": "Declares a reusable pytest fixture."
      },
      {
        "code": "def indexed():",
        "explanation": "Defines the setup function."
      },
      {
        "code": "chunks = load_chunks(FIXTURES / \"chunks.json\")",
        "explanation": "Loads the exact synthetic source records."
      },
      {
        "code": "embedder = get_embeddings(fixture=True)",
        "explanation": "Selects the explicit deterministic provider."
      },
      {
        "code": "return build_index(chunks, embedder), embedder",
        "explanation": "Builds a genuine index and returns its original embedder."
      }
    ],
    "interview": {
      "question": "What does pytest inject into tests requesting indexed?",
      "answer": "A fresh actual vector index and its bound deterministic embedding provider."
    }
  },
  "step:67": {
    "title": "Verify the hand-checkable top-six ranking",
    "overview": "The real index is ready. Query two known vocabulary terms and verify the expected order, exact count, full score for the matching passage and preserved page metadata.",
    "lines": [
      {
        "code": "def test_top_six(indexed):",
        "explanation": "Defines the deterministic ranking check."
      },
      {
        "code": "index, embedder = indexed",
        "explanation": "Unpacks the actual vector store and provider."
      },
      {
        "code": "reply = retrieve(index, \"index query\", embedder, LOCAL)",
        "explanation": "Retrieves six page-linked chunks."
      },
      {
        "code": "assert [hit.id for hit in reply.hits] == [\"E8\", \"E2\", \"E1\", \"E5\", \"E3\", \"E4\"]",
        "explanation": "Asserts the exact score and tie order of six IDs."
      },
      {
        "code": "assert reply.hits[0].score == pytest.approx(1.0)",
        "explanation": "Checks the perfect cosine match within floating-point tolerance."
      },
      {
        "code": "assert (reply.hits[0].file, reply.hits[0].page) == (\"fixture-search.pdf\", 8)",
        "explanation": "Checks the original source filename and page."
      },
      {
        "code": "assert reply.hits[0].text == \"Index lookup narrows the query to relevant records.\"",
        "explanation": "Checks the exact passage text."
      }
    ],
    "interview": {
      "question": "Why can the first fixture score be approximately one?",
      "answer": "The query and first passage have identical nonzero coordinates in the fixed vocabulary."
    }
  },
  "step:68": {
    "title": "Test independent chat configurations with one index",
    "overview": "Retrieve from the same index using real upstream chat configuration for both local and API selected modes. Confirm the ranked evidence and corpus fingerprint remain unchanged.",
    "lines": [
      {
        "code": "def test_chat_backend_independence(indexed, monkeypatch):",
        "explanation": "Defines the backend-independent retrieval test."
      },
      {
        "code": "index, embedder = indexed",
        "explanation": "Reuses the same store and embedder."
      },
      {
        "code": "monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")",
        "explanation": "Selects local chat explicitly."
      },
      {
        "code": "local = retrieve(index, \"index query\", embedder, load_settings())",
        "explanation": "Loads actual local settings and retrieves evidence."
      },
      {
        "code": "monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")",
        "explanation": "Selects the alternate chat backend."
      },
      {
        "code": "monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")",
        "explanation": "Supplies a nonreal test model name."
      },
      {
        "code": "monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")",
        "explanation": "Supplies a non-secret fixture credential."
      }
    ],
    "interview": {
      "question": "Is a fake API key used to call OpenAI?",
      "answer": "No; it only satisfies the upstream configuration validator."
    }
  },
  "step:69": {
    "title": "Compare exact retrieval results across backend labels",
    "overview": "Both configurations have been selected through the actual upstream settings loader. Compare the outputs and verify that only the reported chat backend changes, not the evidence.",
    "lines": [
      {
        "code": "api = retrieve(index, \"index query\", embedder, load_settings())",
        "explanation": "Retrieves using actual explicitly configured API settings."
      },
      {
        "code": "assert (local.chat_backend, api.chat_backend) == (\"local\", \"api\")",
        "explanation": "Checks the two independent configuration labels."
      },
      {
        "code": "assert local.hits == api.hits",
        "explanation": "Compares all ranked evidence records and scores."
      },
      {
        "code": "assert local.corpus_sha256 == api.corpus_sha256 == index.corpus_sha256",
        "explanation": "Checks both results use the identical corpus fingerprint."
      },
      {
        "code": "assert local.embedding_id == api.embedding_id == index.embedding_id",
        "explanation": "Checks both results bind to the same embedding identity."
      }
    ],
    "interview": {
      "question": "What does the identical fingerprint demonstrate?",
      "answer": "The comparison used exactly the same canonical source records."
    }
  },
  "step:70": {
    "title": "Reject different embedding instances and identifiers",
    "overview": "Changing the chat backend is safe, but changing the index embedding provider is not. Test that equal-sized vectors from a different wrapper cannot query this index.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"identity\", [\"fixture:keywords-v1\", \"fixture:other-v1\"])",
        "explanation": "Tests both same-tag new instance and different identity."
      },
      {
        "code": "def test_incompatible_provider(indexed, identity):",
        "explanation": "Defines a reusable incompatibility check."
      },
      {
        "code": "index, _ = indexed",
        "explanation": "Uses the existing bound index."
      },
      {
        "code": "other = CheckedEmbeddings(identity, KeywordFixture())",
        "explanation": "Constructs an unrelated wrapper."
      },
      {
        "code": "other.dimension = index.dimension",
        "explanation": "Deliberately gives it an equal dimension."
      },
      {
        "code": "with pytest.raises(RetrievalError) as caught:",
        "explanation": "Captures the controlled compatibility failure."
      },
      {
        "code": "retrieve(index, \"index query\", other, LOCAL)",
        "explanation": "Attempts retrieval using the unrelated provider."
      },
      {
        "code": "assert caught.value.code == \"embedding_mismatch\"",
        "explanation": "Checks the exact mismatch error code."
      }
    ],
    "interview": {
      "question": "Why test an unrelated wrapper with the same dimension?",
      "answer": "Equal vector length alone cannot establish representation compatibility."
    }
  },
  "step:71": {
    "title": "Reject malformed vector outputs",
    "overview": "Provider compatibility is necessary but the numeric values must also be valid. Inject a malformed query vector with wrong shape, zero norm or invalid numeric coordinates.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"vector\", [[1.0], [0.0]*8, [float(\"nan\")]*8, [\"x\"]*8, [True]*8])",
        "explanation": "Supplies five deliberately malformed vector cases."
      },
      {
        "code": "def test_invalid_query_vectors(indexed, monkeypatch, vector):",
        "explanation": "Defines one parameterized validation test."
      },
      {
        "code": "index, embedder = indexed",
        "explanation": "Unpacks the actual bound store."
      },
      {
        "code": "monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: vector)",
        "explanation": "Injects an invalid provider response for the query."
      },
      {
        "code": "with pytest.raises(RetrievalError) as caught:",
        "explanation": "Captures the controlled error."
      },
      {
        "code": "retrieve(index, \"index query\", embedder, LOCAL)",
        "explanation": "Exercises the public retrieval method."
      },
      {
        "code": "assert caught.value.code in {\"embedding_mismatch\", \"invalid_vector\"}",
        "explanation": "Confirms validation prevented unsafe scoring."
      }
    ],
    "interview": {
      "question": "Why reject NaN before calculating similarity?",
      "answer": "It can propagate through numerical operations and produce meaningless ranking results."
    }
  },
  "step:72": {
    "title": "Reject blank queries before invoking embeddings",
    "overview": "A missing question should not cause a model request. Replace the provider query method with one that fails if executed and verify the blank input guard.",
    "lines": [
      {
        "code": "def test_blank_query_does_not_embed(indexed, monkeypatch):",
        "explanation": "Defines a no-call validation test."
      },
      {
        "code": "index, embedder = indexed",
        "explanation": "Uses a valid constructed index."
      },
      {
        "code": "monkeypatch.setattr(embedder.raw, \"embed_query\", lambda _: pytest.fail(\"Unexpected embedding\"))",
        "explanation": "Makes unexpected embedding execution fail the test."
      },
      {
        "code": "with pytest.raises(RetrievalError, match=\"Query cannot be empty\"):",
        "explanation": "Expects the specific blank-query message."
      },
      {
        "code": "retrieve(index, \"   \", embedder, LOCAL)",
        "explanation": "Submits whitespace-only input."
      }
    ],
    "interview": {
      "question": "Why check blank input before calling the client?",
      "answer": "It avoids unnecessary provider work and gives the caller a clear error."
    }
  },
  "step:73": {
    "title": "Check malformed or duplicate source records",
    "overview": "Invalid metadata can make downstream citations misleading. Test an empty corpus, malformed page value and duplicate ID to show invalid evidence cannot silently enter the index.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"raw\", [[], [{\"id\":\"E1\",\"file\":\"x\",\"page\":True,\"text\":\"index\"}],",
        "explanation": "Supplies empty and boolean-page corpus cases."
      },
      {
        "code": "[{\"id\":\"E1\",\"file\":\"x\",\"page\":1,\"text\":\"index\"}]*2])",
        "explanation": "Adds a duplicate-ID corpus case."
      },
      {
        "code": "def test_invalid_corpus(raw):",
        "explanation": "Defines a parameterized input-validation test."
      },
      {
        "code": "with pytest.raises(RetrievalError) as caught:",
        "explanation": "Captures the controlled retrieval error."
      },
      {
        "code": "parse_chunks(raw)",
        "explanation": "Validates the incoming raw records."
      },
      {
        "code": "assert caught.value.code == \"invalid_corpus\"",
        "explanation": "Checks the documented corpus error code."
      }
    ],
    "interview": {
      "question": "Why reject duplicate evidence IDs before indexing?",
      "answer": "The store could otherwise overwrite one record and corrupt its source provenance."
    }
  },
  "step:74": {
    "title": "Verify synthetic evaluation labels and corpus links",
    "overview": "Our sample questions are not a production evaluation corpus. Check their count, separation of answerable and unanswerable cases, and every gold ID against known source records.",
    "lines": [
      {
        "code": "def test_synthetic_question_set():",
        "explanation": "Defines the dataset contract check."
      },
      {
        "code": "ids = {c.id for c in load_chunks(FIXTURES / \"chunks.json\")}",
        "explanation": "Builds a set of real fixture evidence IDs."
      },
      {
        "code": "rows = [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]",
        "explanation": "Loads each synthetic JSONL question."
      },
      {
        "code": "assert len(rows) == len({row[\"id\"] for row in rows}) == 30",
        "explanation": "Checks count and unique question IDs."
      },
      {
        "code": "assert [sum(r[\"kind\"] == kind for r in rows) for kind in (\"single\",\"multi\",\"unanswerable\")] == [20,5,5]",
        "explanation": "Checks the required three question categories."
      },
      {
        "code": "assert all(set(r[\"gold_ids\"]) <= ids for r in rows)",
        "explanation": "Checks that every gold ID belongs to the corpus."
      },
      {
        "code": "assert all(bool(r[\"gold_ids\"]) == bool(r[\"reference_answer\"]) for r in rows)",
        "explanation": "Checks that only answerable rows have evidence and reference answers."
      }
    ],
    "interview": {
      "question": "Does this test establish real retrieval accuracy?",
      "answer": "No. It validates dataset shape and evidence links only."
    }
  },
  "step:75": {
    "title": "Use a real Ollama embedding SDK with mock HTTP",
    "overview": "The fixture ranking passes but we also need the actual provider contract. Capture real Ollama SDK payloads through an in-memory transport, never a real model call.",
    "lines": [
      {
        "code": "def test_ollama_sdk_wire(monkeypatch):",
        "explanation": "Defines the real SDK wire-contract check."
      },
      {
        "code": "original = module.OllamaEmbeddings",
        "explanation": "Retains the actual Ollama constructor."
      },
      {
        "code": "calls = []",
        "explanation": "Collects observed request input batches."
      },
      {
        "code": "def handler(request):",
        "explanation": "Creates the in-memory HTTP handler."
      },
      {
        "code": "assert str(request.url) == \"http://127.0.0.1:11434/api/embed\"",
        "explanation": "Checks the local embedding endpoint."
      },
      {
        "code": "payload = json.loads(request.content)",
        "explanation": "Decodes the actual SDK request JSON."
      },
      {
        "code": "assert payload[\"model\"] == \"nomic-embed-text\"",
        "explanation": "Verifies the requested model name."
      }
    ],
    "interview": {
      "question": "What endpoint should the embedding SDK target?",
      "answer": "The fixed loopback Ollama /api/embed endpoint."
    }
  },
  "step:76": {
    "title": "Return synthetic wire vectors and inject the transport",
    "overview": "Now return controlled vectors in the real Ollama response format. Wrap the actual client constructor with the mock transport, retaining the same production adapter selection logic.",
    "lines": [
      {
        "code": "calls.append(payload[\"input\"])",
        "explanation": "Records the actual document or question input batch."
      },
      {
        "code": "vectors = KeywordFixture().embed_documents(payload[\"input\"])",
        "explanation": "Creates deterministic response coordinates only for the transport test."
      },
      {
        "code": "return httpx.Response(200, json={\"model\": \"nomic-embed-text\", \"embeddings\": vectors})",
        "explanation": "Returns the expected Ollama protocol fields."
      },
      {
        "code": "def factory(**kwargs):",
        "explanation": "Defines the actual client constructor wrapper."
      },
      {
        "code": "assert kwargs[\"client_kwargs\"][\"trust_env\"] is False",
        "explanation": "Checks that environment HTTP proxy routing is disabled."
      },
      {
        "code": "kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)",
        "explanation": "Injects the in-memory transport."
      },
      {
        "code": "return original(**kwargs)",
        "explanation": "Constructs the real SDK object."
      },
      {
        "code": "monkeypatch.setattr(module, \"OllamaEmbeddings\", factory)",
        "explanation": "Replaces only the constructor used by the factory."
      }
    ],
    "interview": {
      "question": "Are these SDK vectors generated by the actual Nomic model?",
      "answer": "No. They are deterministic mock response coordinates used to verify serialization and decoding."
    }
  },
  "step:77": {
    "title": "Verify real SDK indexing and query paths",
    "overview": "The transport is configured. Use the real embedding factory, index all eight documents and perform one retrieval to prove the same client handles document and question inputs.",
    "lines": [
      {
        "code": "embedder = get_embeddings()",
        "explanation": "Selects the actual SDK path rather than the fixture factory."
      },
      {
        "code": "chunks = load_chunks(FIXTURES / \"chunks.json\")",
        "explanation": "Loads the validated corpus."
      },
      {
        "code": "index = build_index(chunks, embedder)",
        "explanation": "Indexes through the real client with mock delivery."
      },
      {
        "code": "reply = retrieve(index, \"index query\", embedder, LOCAL)",
        "explanation": "Retrieves using the same real client."
      },
      {
        "code": "assert reply.embedding_id == \"ollama:nomic-embed-text\"",
        "explanation": "Verifies the declared local embedding identity."
      },
      {
        "code": "assert reply.hits[0].id == \"E8\" and len(calls) == 2",
        "explanation": "Checks expected ranking and exactly two SDK requests."
      },
      {
        "code": "assert calls == [[c.text for c in chunks], [\"index query\"]]",
        "explanation": "Checks the exact batched document texts followed by the query."
      }
    ],
    "interview": {
      "question": "How many SDK calls are expected for one build and search?",
      "answer": "One batch embed call for all chunks and one embed call for the query."
    }
  },
  "step:78": {
    "title": "Simulate absence of the local daemon",
    "overview": "A running model is not guaranteed on every learner machine. Exercise the real SDK connection-error boundary with an in-memory transport that simulates an unreachable local server.",
    "lines": [
      {
        "code": "def test_ollama_connection_failure(monkeypatch):",
        "explanation": "Defines a transport-level connection error test."
      },
      {
        "code": "original = module.OllamaEmbeddings",
        "explanation": "Retains the real Ollama SDK class."
      },
      {
        "code": "def handler(request):",
        "explanation": "Defines an intentionally failing HTTP handler."
      },
      {
        "code": "raise httpx.ConnectError(\"fixture refused\", request=request)",
        "explanation": "Raises a simulated refused connection."
      },
      {
        "code": "def factory(**kwargs):",
        "explanation": "Defines the SDK constructor wrapper."
      },
      {
        "code": "kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)",
        "explanation": "Installs the failing in-memory transport."
      },
      {
        "code": "return original(**kwargs)",
        "explanation": "Constructs the real local client."
      }
    ],
    "interview": {
      "question": "Why simulate connection refusal in the SDK path?",
      "answer": "It checks real error propagation without starting or stopping a service."
    }
  },
  "step:79": {
    "title": "Confirm no fallback after the SDK failure",
    "overview": "With the failing transport installed, try to build the local index. The expected error must be controlled and no external embedding provider should be substituted.",
    "lines": [
      {
        "code": "monkeypatch.setattr(module, \"OllamaEmbeddings\", factory)",
        "explanation": "Injects the failed connection into the SDK factory."
      },
      {
        "code": "with pytest.raises(RetrievalError) as caught:",
        "explanation": "Captures the controlled error."
      },
      {
        "code": "build_index(load_chunks(FIXTURES / \"chunks.json\"), get_embeddings())",
        "explanation": "Runs the actual local indexing path."
      },
      {
        "code": "assert caught.value.code == \"embedding_failed\"",
        "explanation": "Confirms the expected embedding failure code."
      }
    ],
    "interview": {
      "question": "What happens when the daemon is unavailable?",
      "answer": "The provider failure is reported and index construction stops."
    }
  },
  "step:80": {
    "title": "Inspect the authored files",
    "overview": "All source, fixture and test files now exist. List their paths while excluding generated caches and compare the result with the files in the replay explorer.",
    "lines": [
      {
        "code": "find src tests fixtures -type f \\( -name \"*.py\" -o -name \"*.json\" -o -name \"*.jsonl\" \\) | sort",
        "explanation": "Lists authored Python and fixture files."
      }
    ],
    "interview": {
      "question": "Why include fixture paths in this inspection?",
      "answer": "The runnable command requires a corpus file as well as source code."
    }
  },
  "step:81": {
    "title": "Inspect the declared dependencies",
    "overview": "Before installing dependencies, inspect the actual metadata we authored. Confirm the local D03-M01 dependency, pinned embedding SDK, numerical library and console script are present.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Displays the actual package metadata."
      }
    ],
    "interview": {
      "question": "Where is the upstream local package resolved?",
      "answer": "The path under tool.uv.sources resolves relative to the current pyproject.toml."
    }
  },
  "step:82": {
    "title": "Lock the dependency graph",
    "overview": "The metadata pins the direct dependencies. Generate the lockfile so the indirect packages and local source dependency can be installed consistently by another learner.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Resolves and records the entire dependency graph."
      }
    ],
    "interview": {
      "question": "What is the purpose of the lockfile?",
      "answer": "It records exact resolved dependencies and sources for reproducible installation."
    }
  },
  "step:83": {
    "title": "Install the isolated environment",
    "overview": "The lockfile is ready. Install only the locked versions, including both actual local packages; the initial dependency setup can require registry access but not model inference.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the lockfile into the isolated environment."
      }
    ],
    "interview": {
      "question": "Why use --locked during synchronization?",
      "answer": "It refuses a stale lockfile rather than silently changing the resolved dependencies."
    }
  },
  "step:84": {
    "title": "Inspect the environment",
    "overview": "Our source is now installable and the command entry point is configured. List hidden entries to see the environment alongside the source and fixture directories.",
    "lines": [
      {
        "code": "ls -a",
        "explanation": "Lists project files including hidden entries."
      }
    ],
    "interview": {
      "question": "What directory contains the installed CLI?",
      "answer": "The project virtual environment contains its executable, normally under .venv/bin on Unix."
    }
  },
  "step:85": {
    "title": "Run the default local configuration",
    "overview": "Use the explicit synthetic fixture flag and a query containing two known terms. Inspect the six ranked evidence records, their source pages and the representation label.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked local-retrieve --corpus fixtures/chunks.json --fixture \"index query\"",
        "explanation": "Runs actual in-memory ranking with deterministic keyword vectors."
      }
    ],
    "interview": {
      "question": "What proves this result is synthetic rather than Ollama inference?",
      "answer": "The embedding_id is fixture:keywords-v1 and the command explicitly selects --fixture."
    }
  },
  "step:86": {
    "title": "Switch chat configuration without changing retrieval",
    "overview": "Select API chat configuration with clearly fake settings while keeping the same corpus and local fixture embeddings. Compare the resulting evidence, scores and fingerprint with local mode.",
    "lines": [
      {
        "code": "MODEL_BACKEND=api API_MODEL=fixture-model OPENAI_API_KEY=fixture-only uv run --locked local-retrieve --corpus fixtures/chunks.json --fixture \"index query\"",
        "explanation": "Changes the chat configuration label without invoking a chat model."
      }
    ],
    "interview": {
      "question": "Which part changes when selecting API chat configuration?",
      "answer": "Only chat_backend changes; the embedding representation and ranked evidence remain identical."
    }
  },
  "step:87": {
    "title": "Reject a blank query",
    "overview": "A blank search cannot provide a useful evidence request. Send whitespace as the query and observe a controlled application error rather than interpreting empty text as evidence.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked local-retrieve --corpus fixtures/chunks.json --fixture \"   \"",
        "explanation": "Exercises the empty query validation path."
      }
    ],
    "interview": {
      "question": "What is the CLI exit status for a blank query?",
      "answer": "It returns a nonzero exit status and an empty_query error."
    }
  },
  "step:88": {
    "title": "Reject a zero-norm synthetic query",
    "overview": "The synthetic fixture only counts its eight known terms. Try an unknown term to demonstrate explicit zero-vector rejection, not a claim about real semantic embedding models.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked local-retrieve --corpus fixtures/chunks.json --fixture \"unseen\"",
        "explanation": "Exercises the synthetic zero-vector validation path."
      }
    ],
    "interview": {
      "question": "Why reject a zero-norm query vector?",
      "answer": "Cosine similarity is not defined for a zero-length vector norm."
    }
  },
  "step:89": {
    "title": "Reject a missing corpus file",
    "overview": "Retrieval needs a valid corpus before ranking. Provide a nonexistent file to demonstrate the controlled error boundary without printing internal exceptions or accepting fabricated evidence.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked local-retrieve --corpus fixtures/absent.json --fixture \"index query\"",
        "explanation": "Exercises the file-loading failure path."
      }
    ],
    "interview": {
      "question": "Can an unreadable corpus produce verified evidence?",
      "answer": "No. Corpus loading fails and the pipeline stops before indexing."
    }
  },
  "step:90": {
    "title": "Run the automated retrieval contract tests",
    "overview": "The CLI cases verified success and controlled failures. Run the complete suite, including real SDK wire contracts, metadata preservation and embedding compatibility, without a model server.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Runs the complete pytest suite from the locked environment."
      }
    ],
    "interview": {
      "question": "Does passing the mock transport test prove model quality?",
      "answer": "No. It verifies actual SDK request and response handling against scripted HTTP responses."
    }
  },
  "step:91": {
    "title": "Optional: start Ollama locally",
    "overview": "The synthetic pipeline and wire checks pass without Ollama. To obtain actual trained embeddings, start the local daemon separately on a machine where Ollama is installed.",
    "lines": [
      {
        "code": "ollama serve",
        "explanation": "Starts the local server when necessary."
      }
    ],
    "interview": {
      "question": "What does the local daemon provide?",
      "answer": "It serves the installed model through a loopback HTTP interface."
    }
  },
  "step:92": {
    "title": "Optional: obtain the local embedding model",
    "overview": "The daemon needs the chosen embedding model installed before real retrieval. Download it only with consent and adequate disk space; this verification environment lacks the daemon.",
    "lines": [
      {
        "code": "ollama pull nomic-embed-text",
        "explanation": "Downloads the local embedding model when authorized."
      }
    ],
    "interview": {
      "question": "Is downloading weights the same as using a hosted inference API?",
      "answer": "No. After download, the local daemon can perform inference on the local machine."
    }
  },
  "step:93": {
    "title": "Optional: use actual local embeddings",
    "overview": "Omit the fixture flag only when the actual daemon and model are ready. The same source records will be embedded locally; the fixture ranking is not promised.",
    "lines": [
      {
        "code": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked local-retrieve --corpus fixtures/chunks.json \"index query\"",
        "explanation": "Uses the real SDK for document and query embeddings."
      }
    ],
    "interview": {
      "question": "What must be repeated with the actual Day 02 corpus?",
      "answer": "Run real local embeddings over the same original chunks and evaluate against the original Day 02 baseline."
    }
  },
  "intro": {
    "title": "Introduction — local embeddings and page-linked retrieval",
    "intro": "Build a page-aware local retrieval baseline using the real D03-M01 chat configuration, OllamaEmbeddings and LangChain InMemoryVectorStore. Check compatible vectors, six ranked passages, and source metadata independently of the chat backend.",
    "sections": [
      {
        "title": "What we build",
        "text": "Build a page-aware local retrieval baseline using the real D03-M01 chat configuration, OllamaEmbeddings and LangChain InMemoryVectorStore. Check compatible vectors, six ranked passages, and source metadata independently of the chat backend."
      },
      {
        "title": "Prerequisites and limitations",
        "text": "Python 3.12, uv 0.13.15 and the actual D03-M01 package in this repository. Day 02 chunking, embedding, Qdrant and baseline evaluation are pending; eight fictional chunks and 30 synthetic questions stand in only for contract testing. Real computation requires a local Ollama daemon and nomic-embed-text. No actual model inference or Day 02 comparison verified."
      },
      {
        "title": "Learning roadmap",
        "text": "Create a locked Python package and reuse D03-M01 settings. → Validate page-aware records and label synthetic fixtures. → Wrap the real local embedding SDK with vector validation. → Build a compatible in-memory index and return top-six evidence. → Expose the CLI and verify retrieval across backend settings. → Test real SDK wire behavior separately from model quality."
      },
      {
        "title": "Quick check",
        "text": "Why must query and document embeddings use the same representation?"
      }
    ],
    "interview": {
      "question": "Why keep retrieval independent of the chat backend?",
      "answer": "Evidence selection should remain consistent when the generation backend changes."
    }
  },
  "step:94": {
    "title": "Your finished page-aware retrieval baseline",
    "overview": "The actual memory store returned reproducible evidence under both chat configurations. The synthetic test fixture and SDK wire checks establish interface behavior, not real semantic quality.",
    "lines": [],
    "interview": {
      "question": "What remains before the baseline meets the original roadmap?",
      "answer": "Real model inference and the identical Day 02 corpus and evaluation comparison."
    }
  },
  "step:95": {
    "title": "Learning and confidence checklist",
    "overview": "Review your ability to load evidence, validate vector spaces and preserve source metadata. Revisit relevant steps before integrating retrieval into the adaptive query router.",
    "lines": [],
    "interview": {
      "question": "What should determine whether a retrieved passage supports an answer?",
      "answer": "A separate relevance and grounding check, not simply the fact that a passage ranked in the top six."
    },
    "review": true
  }
};
