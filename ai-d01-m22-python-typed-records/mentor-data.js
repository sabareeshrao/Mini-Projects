window.MINI_MENTOR = {
  "step:1": {
    "title": "Locate your practice directory",
    "overview": "Previously we installed a small modular Python package. Find your current practice directory before creating a new package that will convert untrusted JSON into typed records.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Shows the directory where commands currently run."
      }
    ],
    "interview": {
      "question": "What does the working directory determine?",
      "answer": "It determines where relative paths and new files are resolved."
    }
  },
  "step:2": {
    "title": "Create the catalog project",
    "overview": "Keep the typed-record lesson isolated from the earlier prompt formatter. This directory will contain the source catalog package, fixed local JSON examples and automated tests.",
    "lines": [
      {
        "code": "mkdir -p ai-d01-m22-python-typed-records",
        "explanation": "Creates the new project directory."
      }
    ],
    "interview": {
      "question": "Why keep the earlier prompt formatter separate?",
      "answer": "The new project has a different purpose and must not overwrite the completed package."
    }
  },
  "step:3": {
    "title": "Enter the catalog directory",
    "overview": "Move into the new directory before adding files. All relative paths used by the following setup commands assume that we are inside this project directory.",
    "lines": [
      {
        "code": "cd ai-d01-m22-python-typed-records",
        "explanation": "Changes the current working directory."
      }
    ],
    "interview": {
      "question": "What changes when we use cd?",
      "answer": "The working directory changes; the files themselves do not move."
    }
  },
  "step:4": {
    "title": "Check Python",
    "overview": "Reconfirm the same Python minor version used by the prerequisite. The standard library includes dataclasses, typing and JSON tools, so no validation framework is needed yet.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Shows the active Python version."
      }
    ],
    "interview": {
      "question": "Which Python library will parse JSON in this project?",
      "answer": "The standard-library json module."
    }
  },
  "step:5": {
    "title": "Check uv",
    "overview": "Reuse the earlier environment workflow instead of introducing a new package manager. Confirm uv is available so we can install this project with a locked test environment.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Shows the uv version."
      }
    ],
    "interview": {
      "question": "Why reuse the previous environment workflow?",
      "answer": "It keeps package installation and dependency testing consistent."
    }
  },
  "step:6": {
    "title": "Open your editor (optional)",
    "overview": "If you have VS Code installed, open the current folder now. The browser simulator shows the code changes, but Python runs separately in a real environment.",
    "lines": [
      {
        "code": "code .",
        "explanation": "Opens the current project directory in VS Code."
      }
    ],
    "interview": {
      "question": "Is VS Code required to execute the package?",
      "answer": "No. Any editor and the local Python environment are sufficient."
    }
  },
  "step:7": {
    "title": "Create the package folder",
    "overview": "Use the src layout learned previously so imports resolve through package installation. Only source files for the catalog will live inside the source_catalog directory.",
    "lines": [
      {
        "code": "mkdir -p src/source_catalog",
        "explanation": "Creates the nested package directory."
      }
    ],
    "interview": {
      "question": "Which directory will contain importable catalog modules?",
      "answer": "src/source_catalog."
    }
  },
  "step:8": {
    "title": "Create the fixture folder",
    "overview": "Store known inputs separately from package logic. These small example files represent local source records that later research applications might receive from search or document pipelines.",
    "lines": [
      {
        "code": "mkdir -p examples",
        "explanation": "Creates a directory for local JSON fixtures."
      }
    ],
    "interview": {
      "question": "What is a fixture in this lesson?",
      "answer": "A fixed input file used to reproduce behavior."
    }
  },
  "step:9": {
    "title": "Create the tests folder",
    "overview": "Put automated tests in their own directory as before. We will test validation, data transformations and JSON round trips rather than rebuilding the earlier formatter.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the directory for automated checks."
      }
    ],
    "interview": {
      "question": "What behavior should these tests protect?",
      "answer": "Parsing, type validation, ID uniqueness, serialization, and error reporting."
    }
  },
  "step:10": {
    "title": "Inspect the starter directories",
    "overview": "Check the three directories before writing any source. Keeping fixtures, implementation and automated tests separate helps learners see which files belong to each responsibility.",
    "lines": [
      {
        "code": "ls",
        "explanation": "Lists the entries in the current project directory."
      }
    ],
    "interview": {
      "question": "What is the difference between ls and find?",
      "answer": "ls lists directory entries; find can recursively search for matching paths."
    }
  },
  "file:pyproject.toml": {
    "title": "Create the package metadata",
    "overview": "The new package needs its own installation metadata. Reuse the packaging structure from D01-M21 and specify the dependency versions that worked in that environment.",
    "lines": [
      {
        "code": "touch pyproject.toml",
        "explanation": "Creates an empty file without adding any code."
      }
    ],
    "interview": {
      "question": "Which prior mini-project taught the packaging workflow?",
      "answer": "D01-M21, Modular Python Project and Reproducible Test Environment."
    }
  },
  "step:12": {
    "title": "Reuse the pinned build configuration",
    "overview": "Declare the same pinned setuptools backend used in our prerequisite. The build configuration is unchanged in purpose, because the new learning objective is data types and serialization.",
    "lines": [
      {
        "line": 1,
        "code": "[build-system]",
        "explanation": "Begins the build configuration."
      },
      {
        "line": 2,
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins the build tool to the previous verified version."
      },
      {
        "line": 3,
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects the setuptools build backend."
      }
    ],
    "interview": {
      "question": "Why pin the same build backend version?",
      "answer": "It avoids unplanned build-tool changes while learning the new concepts."
    }
  },
  "step:13": {
    "title": "Name the independent package",
    "overview": "Give the new distribution its own name and version. We use the standard library for runtime parsing and validation, so there are no external runtime dependencies.",
    "lines": [
      {
        "line": 5,
        "code": "[project]",
        "explanation": "Begins the project metadata."
      },
      {
        "line": 6,
        "code": "name = \"source-catalog\"",
        "explanation": "Names the new distribution."
      },
      {
        "line": 7,
        "code": "version = \"0.1.0\"",
        "explanation": "Sets the first public version."
      },
      {
        "line": 8,
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Restricts execution to the Python 3.12 series."
      },
      {
        "line": 9,
        "code": "dependencies = []",
        "explanation": "Declares no third-party runtime dependencies."
      }
    ],
    "interview": {
      "question": "Why are Pydantic and a model SDK absent?",
      "answer": "This lesson teaches the underlying Python types and manual validation without live model calls."
    }
  },
  "step:14": {
    "title": "Reuse entry point, source layout and test pin",
    "overview": "Finish the familiar setup by connecting a new terminal command, locating the src package and pinning pytest. The following steps focus on the record contract itself.",
    "lines": [
      {
        "line": 11,
        "code": "[project.scripts]",
        "explanation": "Declares console commands."
      },
      {
        "line": 12,
        "code": "source-catalog = \"source_catalog.cli:main\"",
        "explanation": "Maps the command to the catalog CLI function."
      },
      {
        "line": 14,
        "code": "[tool.setuptools.packages.find]",
        "explanation": "Configures package discovery."
      },
      {
        "line": 15,
        "code": "where = [\"src\"]",
        "explanation": "Searches only the src directory for packages."
      },
      {
        "line": 17,
        "code": "[dependency-groups]",
        "explanation": "Declares development dependency groups."
      },
      {
        "line": 18,
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins the same pytest version used previously."
      }
    ],
    "interview": {
      "question": "Which function will the installed command invoke?",
      "answer": "source_catalog.cli.main."
    }
  },
  "step:15": {
    "title": "Inspect the metadata",
    "overview": "Before adding application code, inspect the metadata we just created. Confirm that the package name and command belong to this project rather than the earlier formatter.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Displays the full metadata file."
      }
    ],
    "interview": {
      "question": "What does cat do to a file?",
      "answer": "It prints the file contents without editing them."
    }
  },
  "file:src/source_catalog/__init__.py": {
    "title": "Create the package initializer",
    "overview": "The project metadata points to an importable source_catalog package. Create the initializer so Python can recognize the package and we can expose its version.",
    "lines": [
      {
        "code": "touch src/source_catalog/__init__.py",
        "explanation": "Creates an empty file without adding any code."
      }
    ],
    "interview": {
      "question": "What makes this an ordinary import package?",
      "answer": "The package directory contains an __init__.py file."
    }
  },
  "step:17": {
    "title": "Expose the version",
    "overview": "Record the public version here to match the distribution metadata. Future exercises can refer to this verified contract version when using catalog records or related concepts.",
    "lines": [
      {
        "line": 1,
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Defines the package version available to Python imports."
      }
    ],
    "interview": {
      "question": "What is the version of this record contract?",
      "answer": "0.1.0."
    }
  },
  "file:src/source_catalog/records.py": {
    "title": "Create the record module",
    "overview": "We need a specific shape for source records rather than arbitrary dictionaries. Start an empty module where we will define the serialized and in-memory types.",
    "lines": [
      {
        "code": "touch src/source_catalog/records.py",
        "explanation": "Creates an empty file without adding any code."
      }
    ],
    "interview": {
      "question": "Why define a record shape?",
      "answer": "It gives downstream code a predictable set of required and optional values."
    }
  },
  "step:19": {
    "title": "Import the standard-library type tools",
    "overview": "Import two standard-library tools with different responsibilities. A dataclass creates Python objects with named fields, while TypedDict describes which keys and value types a dictionary should contain.",
    "lines": [
      {
        "line": 1,
        "code": "from dataclasses import dataclass",
        "explanation": "Imports the decorator that generates data-object methods."
      },
      {
        "line": 2,
        "code": "from typing import TypedDict",
        "explanation": "Imports the type tool for dictionaries with named keys."
      }
    ],
    "interview": {
      "question": "Does either import introduce a third-party dependency?",
      "answer": "No, both are included in Python."
    }
  },
  "step:20": {
    "title": "Describe the JSON dictionary shape",
    "overview": "Define the normalized dictionary we will serialize. Each key has an expected value type, and the URL may be a string or None when unknown.",
    "lines": [
      {
        "line": 5,
        "code": "class SourceJSON(TypedDict):",
        "explanation": "Declares the typed dictionary shape."
      },
      {
        "line": 6,
        "code": "id: str",
        "explanation": "Specifies a string stable identifier."
      },
      {
        "line": 7,
        "code": "title: str",
        "explanation": "Specifies a string title."
      },
      {
        "line": 8,
        "code": "tags: list[str]",
        "explanation": "Specifies an ordered list of string tags."
      },
      {
        "line": 9,
        "code": "url: str | None",
        "explanation": "Allows a text URL or an unknown None value."
      }
    ],
    "interview": {
      "question": "Does TypedDict automatically reject invalid values at runtime?",
      "answer": "No. It describes expected dictionary keys and types for type checking."
    }
  },
  "step:21": {
    "title": "Define an immutable typed record",
    "overview": "Now define the in-memory record as a dataclass. Use a tuple for ordered immutable tags and allow an unknown URL without confusing it with an empty string.",
    "lines": [
      {
        "line": 12,
        "code": "@dataclass(frozen=True)",
        "explanation": "Generates a dataclass and prevents normal field reassignment."
      },
      {
        "line": 13,
        "code": "class SourceRecord:",
        "explanation": "Names the in-memory record class."
      },
      {
        "line": 14,
        "code": "id: str",
        "explanation": "Declares the identifier field."
      },
      {
        "line": 15,
        "code": "title: str",
        "explanation": "Declares the title field."
      },
      {
        "line": 16,
        "code": "tags: tuple[str, ...]",
        "explanation": "Declares an immutable sequence of string tags."
      },
      {
        "line": 17,
        "code": "url: str | None = None",
        "explanation": "Defaults the optional URL value to None."
      }
    ],
    "interview": {
      "question": "Why store the tags as a tuple in the dataclass?",
      "answer": "A tuple keeps their order while preventing changes to the tag sequence."
    }
  },
  "step:22": {
    "title": "Create a runtime text validator",
    "overview": "Type annotations describe our intent, but JSON may supply any data type. Define a small runtime guard that rejects nontext or blank values and normalizes valid text.",
    "lines": [
      {
        "line": 20,
        "code": "def require_text(value: object, field: str) -> str:",
        "explanation": "Accepts an unknown value and a field name."
      },
      {
        "line": 21,
        "code": "if not isinstance(value, str) or not value.strip():",
        "explanation": "Checks that the value is a nonblank string."
      },
      {
        "line": 22,
        "code": "raise ValueError(f\"{field} must be nonempty text.\")",
        "explanation": "Raises a field-specific validation exception."
      },
      {
        "line": 23,
        "code": "return value.strip()",
        "explanation": "Returns text with surrounding whitespace removed."
      }
    ],
    "interview": {
      "question": "Why do we use isinstance even with type hints?",
      "answer": "Type hints alone do not validate runtime values."
    }
  },
  "step:23": {
    "title": "Check object shape and required keys",
    "overview": "Start the boundary that turns untrusted JSON into a record. Verify the value is a dictionary and use set difference to discover required keys that are absent.",
    "lines": [
      {
        "line": 26,
        "code": "def parse_record(raw: object) -> SourceRecord:",
        "explanation": "Declares a parser accepting an unknown input."
      },
      {
        "line": 27,
        "code": "if not isinstance(raw, dict):",
        "explanation": "Checks that the item is a dictionary."
      },
      {
        "line": 28,
        "code": "raise ValueError(\"Record must be a JSON object.\")",
        "explanation": "Rejects another JSON value type."
      },
      {
        "line": 29,
        "code": "missing = {\"id\", \"title\", \"tags\"} - set(raw)",
        "explanation": "Finds required keys that are not present."
      },
      {
        "line": 30,
        "code": "if missing:",
        "explanation": "Checks whether any required keys are missing."
      },
      {
        "line": 31,
        "code": "raise ValueError(f\"Missing required fields: {', '.join(sorted(missing))}.\")",
        "explanation": "Raises a deterministic message listing missing fields."
      }
    ],
    "interview": {
      "question": "How does a set difference detect missing fields?",
      "answer": "It keeps required keys that are not present in the input dictionary."
    }
  },
  "step:24": {
    "title": "Reject unsupported fields",
    "overview": "Choose an explicit unknown-field policy rather than silently dropping input. Reject unrecognized keys so the programmer can notice unexpected schema changes before building downstream records.",
    "lines": [
      {
        "line": 32,
        "code": "unknown = set(raw) - {\"id\", \"title\", \"tags\", \"url\"}",
        "explanation": "Finds input keys outside the supported set."
      },
      {
        "line": 33,
        "code": "if unknown:",
        "explanation": "Checks whether extra keys exist."
      },
      {
        "line": 34,
        "code": "raise ValueError(f\"Unknown fields: {', '.join(sorted(unknown))}.\")",
        "explanation": "Reports unexpected field names in stable sorted order."
      }
    ],
    "interview": {
      "question": "Why reject unknown fields instead of silently dropping them?",
      "answer": "It makes schema mismatches visible and prevents accidental data loss."
    }
  },
  "step:25": {
    "title": "Validate the ID and title",
    "overview": "Check the two required text fields. Keep the stable identifier unchanged by rejecting surrounding whitespace, while the title may be trimmed as ordinary human-readable text.",
    "lines": [
      {
        "line": 35,
        "code": "record_id = require_text(raw[\"id\"], \"id\")",
        "explanation": "Validates and reads the record identifier."
      },
      {
        "line": 36,
        "code": "if record_id != raw[\"id\"]:",
        "explanation": "Checks that validation did not alter the identifier."
      },
      {
        "line": 37,
        "code": "raise ValueError(\"id must not have surrounding whitespace.\")",
        "explanation": "Rejects ambiguous IDs with surrounding whitespace."
      },
      {
        "line": 38,
        "code": "title = require_text(raw[\"title\"], \"title\")",
        "explanation": "Validates and normalizes the title."
      }
    ],
    "interview": {
      "question": "Why reject whitespace around IDs rather than silently trimming them?",
      "answer": "Stable identifiers should not change or collapse into another ID during normalization."
    }
  },
  "step:26": {
    "title": "Validate and deduplicate tags",
    "overview": "Tags from JSON must be a list, not a string or object. Create a set to track membership and a list to preserve the first-seen order.",
    "lines": [
      {
        "line": 39,
        "code": "raw_tags = raw[\"tags\"]",
        "explanation": "Retrieves the tag value from the dictionary."
      },
      {
        "line": 40,
        "code": "if not isinstance(raw_tags, list):",
        "explanation": "Checks that the tag container is a list."
      },
      {
        "line": 41,
        "code": "raise ValueError(\"tags must be a JSON array.\")",
        "explanation": "Rejects invalid tag container types."
      },
      {
        "line": 42,
        "code": "seen: set[str] = set()",
        "explanation": "Creates a set of tags already encountered."
      },
      {
        "line": 43,
        "code": "tags: list[str] = []",
        "explanation": "Creates an ordered list for the distinct tags."
      }
    ],
    "interview": {
      "question": "Why use both a set and a list?",
      "answer": "The set gives fast membership checks; the list preserves the input order."
    }
  },
  "step:27": {
    "title": "Keep each tag only once",
    "overview": "Iterate through the original list and validate every tag. Add a new tag to both structures only once, preserving the first appearance of each distinct value.",
    "lines": [
      {
        "line": 44,
        "code": "for value in raw_tags:",
        "explanation": "Visits every supplied tag."
      },
      {
        "line": 45,
        "code": "tag = require_text(value, \"tag\")",
        "explanation": "Checks and trims the current tag."
      },
      {
        "line": 46,
        "code": "if tag not in seen:",
        "explanation": "Tests whether the normalized tag is new."
      },
      {
        "line": 47,
        "code": "seen.add(tag)",
        "explanation": "Records it in the membership set."
      },
      {
        "line": 48,
        "code": "tags.append(tag)",
        "explanation": "Appends it to the ordered output list."
      }
    ],
    "interview": {
      "question": "What happens to tags AI, Research, AI?",
      "answer": "The output is AI followed by Research, with the duplicate AI removed."
    }
  },
  "step:28": {
    "title": "Handle the optional URL and construct the record",
    "overview": "A URL may be absent or explicitly null, so retrieve it with get and validate only supplied text. Construct the record from the normalized values.",
    "lines": [
      {
        "line": 49,
        "code": "url = raw.get(\"url\")",
        "explanation": "Reads the optional URL, defaulting to None."
      },
      {
        "line": 50,
        "code": "if url is not None:",
        "explanation": "Checks whether a URL value was supplied."
      },
      {
        "line": 51,
        "code": "url = require_text(url, \"url\")",
        "explanation": "Validates supplied URL text without fetching it."
      },
      {
        "line": 52,
        "code": "return SourceRecord(record_id, title, tuple(tags), url)",
        "explanation": "Builds the typed record with immutable tags."
      }
    ],
    "interview": {
      "question": "What does Python None become when serialized to JSON?",
      "answer": "It becomes JSON null."
    }
  },
  "step:29": {
    "title": "Convert the dataclass to a JSON dictionary",
    "overview": "Define the return boundary from Python object to predictable dictionary. Convert the tuple back into a list and preserve the identifier and optional URL exactly.",
    "lines": [
      {
        "line": 55,
        "code": "def to_json(record: SourceRecord) -> SourceJSON:",
        "explanation": "Declares conversion to the typed JSON dictionary."
      },
      {
        "line": 56,
        "code": "return {",
        "explanation": "Starts the returned dictionary."
      },
      {
        "line": 57,
        "code": "\"id\": record.id,",
        "explanation": "Copies the stable identifier."
      },
      {
        "line": 58,
        "code": "\"title\": record.title,",
        "explanation": "Copies the title."
      },
      {
        "line": 59,
        "code": "\"tags\": list(record.tags),",
        "explanation": "Converts tuple tags to a JSON-compatible list."
      },
      {
        "line": 60,
        "code": "\"url\": record.url,",
        "explanation": "Copies the string or None URL."
      },
      {
        "line": 61,
        "code": "}",
        "explanation": "Closes the dictionary."
      }
    ],
    "interview": {
      "question": "Why convert tags back into a list here?",
      "answer": "The public serialized dictionary uses lists to represent JSON arrays."
    }
  },
  "file:src/source_catalog/catalog.py": {
    "title": "Create the catalog module",
    "overview": "We can now validate one record. Create a separate module to load multiple records, reject duplicate identifiers, filter the source collection and serialize its contents.",
    "lines": [
      {
        "code": "touch src/source_catalog/catalog.py",
        "explanation": "Creates an empty file without adding any code."
      }
    ],
    "interview": {
      "question": "Why separate catalog operations from single-record validation?",
      "answer": "The catalog handles relationships between records while the parser handles one record."
    }
  },
  "step:31": {
    "title": "Import file and JSON helpers",
    "overview": "Import Python’s JSON and path tools along with the record functions we just wrote. The catalog layer will accept local files and expose typed collections.",
    "lines": [
      {
        "line": 1,
        "code": "import json",
        "explanation": "Imports the standard JSON encoder and decoder."
      },
      {
        "line": 2,
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem path objects."
      },
      {
        "line": 4,
        "code": "from .records import SourceRecord, parse_record, to_json",
        "explanation": "Imports the local record class and boundary conversions."
      }
    ],
    "interview": {
      "question": "What does deserialization mean?",
      "answer": "Converting serialized data into in-memory values."
    }
  },
  "step:32": {
    "title": "Build a dictionary index by stable ID",
    "overview": "Use the stable ID as a dictionary key to find records without repeatedly scanning the list. Reject duplicates so one source cannot silently replace another.",
    "lines": [
      {
        "line": 7,
        "code": "def index_by_id(records: list[SourceRecord]) -> dict[str, SourceRecord]:",
        "explanation": "Declares a mapping from IDs to typed records."
      },
      {
        "line": 8,
        "code": "index: dict[str, SourceRecord] = {}",
        "explanation": "Creates an empty dictionary."
      },
      {
        "line": 9,
        "code": "for record in records:",
        "explanation": "Visits each typed record."
      },
      {
        "line": 10,
        "code": "if record.id in index:",
        "explanation": "Checks whether its identifier already exists."
      },
      {
        "line": 11,
        "code": "raise ValueError(f\"Duplicate id: {record.id}.\")",
        "explanation": "Raises an explicit duplicate identifier error."
      },
      {
        "line": 12,
        "code": "index[record.id] = record",
        "explanation": "Stores the record at its identifier."
      },
      {
        "line": 13,
        "code": "return index",
        "explanation": "Returns the completed lookup dictionary."
      }
    ],
    "interview": {
      "question": "Why reject duplicate IDs before dictionary assignment?",
      "answer": "Otherwise the later record would silently overwrite the earlier one."
    }
  },
  "step:33": {
    "title": "Convert a JSON collection to typed records",
    "overview": "Check the top-level JSON shape before processing individual objects. Keep a typed list of results and track each input position so failures can identify the offending record.",
    "lines": [
      {
        "line": 16,
        "code": "def parse_catalog(raw: object) -> list[SourceRecord]:",
        "explanation": "Declares the parser for a complete collection."
      },
      {
        "line": 17,
        "code": "if not isinstance(raw, list):",
        "explanation": "Checks the top-level value is a list."
      },
      {
        "line": 18,
        "code": "raise ValueError(\"Catalog must be a JSON array.\")",
        "explanation": "Rejects an incorrect catalog shape."
      },
      {
        "line": 19,
        "code": "records: list[SourceRecord] = []",
        "explanation": "Creates the typed output list."
      },
      {
        "line": 20,
        "code": "for number, item in enumerate(raw, start=1):",
        "explanation": "Visits each item with a one-based position."
      },
      {
        "line": 21,
        "code": "try:",
        "explanation": "Starts guarded per-record parsing."
      },
      {
        "line": 22,
        "code": "records.append(parse_record(item))",
        "explanation": "Validates and appends the next record."
      }
    ],
    "interview": {
      "question": "Why check the top-level list separately?",
      "answer": "Valid JSON syntax does not guarantee a catalog-shaped input."
    }
  },
  "step:34": {
    "title": "Report bad records and enforce unique IDs",
    "overview": "A validation failure should identify its position in the collection. Add that context, then check the unique-ID invariant before returning the normalized list to callers.",
    "lines": [
      {
        "line": 23,
        "code": "except ValueError as error:",
        "explanation": "Catches a record validation failure."
      },
      {
        "line": 24,
        "code": "raise ValueError(f\"Record {number}: {error}\") from error",
        "explanation": "Adds the record number to the error message."
      },
      {
        "line": 25,
        "code": "index_by_id(records)",
        "explanation": "Rejects duplicate stable identifiers across the collection."
      },
      {
        "line": 26,
        "code": "return records",
        "explanation": "Returns the complete validated record list."
      }
    ],
    "interview": {
      "question": "What does Record 2 in an error tell you?",
      "answer": "The second item in the input array failed validation."
    }
  },
  "step:35": {
    "title": "Load JSON with a context manager",
    "overview": "Read a local file in a context manager so the file is closed automatically. Decode JSON into Python structures first, then enforce the typed catalog contract.",
    "lines": [
      {
        "line": 29,
        "code": "def load_catalog(path: Path) -> list[SourceRecord]:",
        "explanation": "Defines loading from an explicit filesystem path."
      },
      {
        "line": 30,
        "code": "with path.open(encoding=\"utf-8\") as handle:",
        "explanation": "Opens the input file and closes it automatically afterward."
      },
      {
        "line": 31,
        "code": "raw = json.load(handle)",
        "explanation": "Decodes JSON text into Python values."
      },
      {
        "line": 32,
        "code": "return parse_catalog(raw)",
        "explanation": "Validates and normalizes the decoded collection."
      }
    ],
    "interview": {
      "question": "What does json.load return before validation?",
      "answer": "Python values such as lists, dictionaries, strings, numbers, booleans and None."
    }
  },
  "step:36": {
    "title": "Filter by a tag",
    "overview": "Now that every record has typed tags, filter a collection using a list comprehension. It produces a new list containing only records with the requested tag.",
    "lines": [
      {
        "line": 35,
        "code": "def filter_by_tag(records: list[SourceRecord], tag: str) -> list[SourceRecord]:",
        "explanation": "Declares a filter that returns a catalog list."
      },
      {
        "line": 36,
        "code": "return [record for record in records if tag in record.tags]",
        "explanation": "Builds a new list with records that contain the tag."
      }
    ],
    "interview": {
      "question": "Does filtering change the original record list?",
      "answer": "No, it creates a new list of matching records."
    }
  },
  "step:37": {
    "title": "Serialize typed records as JSON text",
    "overview": "Convert each typed record into its JSON dictionary and serialize the list. Provide a safe file-writing helper that refuses to overwrite an existing file.",
    "lines": [
      {
        "line": 39,
        "code": "def dump_catalog(records: list[SourceRecord]) -> str:",
        "explanation": "Declares conversion from records to serialized text."
      },
      {
        "line": 40,
        "code": "return json.dumps([to_json(record) for record in records], ensure_ascii=False, indent=2)",
        "explanation": "Converts each record and encodes readable JSON."
      },
      {
        "line": 43,
        "code": "def write_catalog(path: Path, text: str) -> None:",
        "explanation": "Declares writing pre-serialized text to a path."
      },
      {
        "line": 44,
        "code": "with path.open(\"x\", encoding=\"utf-8\") as handle:",
        "explanation": "Creates a new UTF-8 file without overwriting."
      },
      {
        "line": 45,
        "code": "handle.write(text + \"\\n\")",
        "explanation": "Writes the JSON text followed by a newline."
      }
    ],
    "interview": {
      "question": "Why use file mode x for the output?",
      "answer": "It creates a new file and raises FileExistsError if the destination already exists."
    }
  },
  "file:examples/catalog.json": {
    "title": "Create the valid JSON fixture",
    "overview": "Create the first local catalog input. It will demonstrate two stable identifiers, duplicate tags, a known URL and an unknown URL without needing any network requests.",
    "lines": [
      {
        "code": "touch examples/catalog.json",
        "explanation": "Creates an empty file without adding any code."
      }
    ],
    "interview": {
      "question": "What is the purpose of this valid fixture?",
      "answer": "It checks normalization, filtering, lookup and null preservation."
    }
  },
  "step:39": {
    "title": "Add the valid catalog objects",
    "overview": "The first object contains duplicate AI tags and an unknown URL. The second has a different stable identifier, so filtering and dictionary lookup have visible outcomes.",
    "lines": [
      {
        "line": 1,
        "code": "[",
        "explanation": "Starts the JSON array of sources."
      },
      {
        "line": 2,
        "code": "{\"id\": \"E1\", \"title\": \"Intro\", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": null},",
        "explanation": "Adds the first record with repeated tags and explicit null."
      },
      {
        "line": 3,
        "code": "{\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"], \"url\": \"https://example.org/python\"}",
        "explanation": "Adds a second source with a different tag and an example URL."
      },
      {
        "line": 4,
        "code": "]",
        "explanation": "Closes the JSON array."
      }
    ],
    "interview": {
      "question": "What is the expected normalized tag list for E1?",
      "answer": "[\"AI\", \"Research\"] in first-seen order."
    }
  },
  "file:examples/invalid.json": {
    "title": "Create the invalid JSON fixture",
    "overview": "Make a second input that is syntactically valid JSON but contains a record missing its required identifier. This distinguishes JSON decoding from actual schema validation.",
    "lines": [
      {
        "code": "touch examples/invalid.json",
        "explanation": "Creates an empty file without adding any code."
      }
    ],
    "interview": {
      "question": "Can valid JSON still contain invalid application data?",
      "answer": "Yes. Its syntax may be valid while its fields violate the record contract."
    }
  },
  "step:41": {
    "title": "Add a record with a missing ID",
    "overview": "Use one valid record followed by an invalid object. The parser must reject the entire collection with the second record’s missing-field message, without serializing partial output.",
    "lines": [
      {
        "line": 1,
        "code": "[",
        "explanation": "Starts the JSON array."
      },
      {
        "line": 2,
        "code": "{\"id\": \"E1\", \"title\": \"Intro\", \"tags\": [\"AI\", \"AI\"]},",
        "explanation": "Adds the first complete record with an omitted optional URL."
      },
      {
        "line": 3,
        "code": "{\"title\": \"Missing identifier\", \"tags\": [\"AI\"]}",
        "explanation": "Adds a record without the required id key."
      },
      {
        "line": 4,
        "code": "]",
        "explanation": "Closes the JSON array."
      }
    ],
    "interview": {
      "question": "Why is this fixture not malformed JSON?",
      "answer": "Its brackets, strings and keys are valid JSON; the required id is missing."
    }
  },
  "file:src/source_catalog/cli.py": {
    "title": "Create the command-line module",
    "overview": "Create a command-line boundary for the local catalog. Users will select an input file and optionally filter by tag, look up an identifier or save normalized JSON.",
    "lines": [
      {
        "code": "touch src/source_catalog/cli.py",
        "explanation": "Creates an empty file without adding any code."
      }
    ],
    "interview": {
      "question": "What is the user-facing entry point?",
      "answer": "The installed source-catalog command."
    }
  },
  "step:43": {
    "title": "Import CLI and catalog operations",
    "overview": "Import the local catalog operations instead of duplicating validation in the command-line code. Arguments become paths or selectors, then the catalog functions perform the actual work.",
    "lines": [
      {
        "line": 1,
        "code": "import argparse",
        "explanation": "Imports the argument parser."
      },
      {
        "line": 2,
        "code": "import sys",
        "explanation": "Imports the standard error stream."
      },
      {
        "line": 3,
        "code": "from pathlib import Path",
        "explanation": "Imports a path type for file arguments."
      },
      {
        "line": 5,
        "code": "from .catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, write_catalog",
        "explanation": "Imports the existing catalog operations."
      }
    ],
    "interview": {
      "question": "Why does the CLI import the parser rather than reimplement validation?",
      "answer": "It uses the same tested validation boundary as other package callers."
    }
  },
  "step:44": {
    "title": "Declare input and optional output paths",
    "overview": "Declare a required input path and an optional new output file. The two alternative selectors are mutually exclusive because the lesson compares filtering with direct identifier lookup.",
    "lines": [
      {
        "line": 8,
        "code": "def main() -> int:",
        "explanation": "Declares the installed command entry point."
      },
      {
        "line": 9,
        "code": "parser = argparse.ArgumentParser(description=\"Inspect local source records.\")",
        "explanation": "Creates the argument parser."
      },
      {
        "line": 10,
        "code": "parser.add_argument(\"input\", type=Path)",
        "explanation": "Requires a catalog input file path."
      },
      {
        "line": 11,
        "code": "parser.add_argument(\"--output\", type=Path)",
        "explanation": "Allows an optional new output file path."
      },
      {
        "line": 12,
        "code": "selectors = parser.add_mutually_exclusive_group()",
        "explanation": "Creates a group permitting only one selection option."
      },
      {
        "line": 13,
        "code": "selectors.add_argument(\"--tag\")",
        "explanation": "Adds tag filtering."
      },
      {
        "line": 14,
        "code": "selectors.add_argument(\"--id\")",
        "explanation": "Adds stable-ID lookup."
      }
    ],
    "interview": {
      "question": "Why make the tag and ID selectors mutually exclusive?",
      "answer": "Each command demonstrates one clear selection strategy; conflicting options are rejected."
    }
  },
  "step:45": {
    "title": "Load and select typed records",
    "overview": "Read arguments and load the fully validated catalog. Filter by tag or perform dictionary lookup by ID; a missing identifier returns an empty output array.",
    "lines": [
      {
        "line": 15,
        "code": "args = parser.parse_args()",
        "explanation": "Reads the terminal arguments."
      },
      {
        "line": 16,
        "code": "try:",
        "explanation": "Starts the protected application operation."
      },
      {
        "line": 17,
        "code": "records = load_catalog(args.input)",
        "explanation": "Loads and validates the input file."
      },
      {
        "line": 18,
        "code": "if args.tag is not None:",
        "explanation": "Checks whether a tag selector was supplied."
      },
      {
        "line": 19,
        "code": "records = filter_by_tag(records, args.tag)",
        "explanation": "Keeps records with that tag."
      },
      {
        "line": 20,
        "code": "elif args.id is not None:",
        "explanation": "Checks whether an ID selector was supplied instead."
      },
      {
        "line": 21,
        "code": "record = index_by_id(records).get(args.id)",
        "explanation": "Looks up the ID and returns None if absent."
      },
      {
        "line": 22,
        "code": "records = [] if record is None else [record]",
        "explanation": "Wraps a found record in a list or uses an empty result."
      }
    ],
    "interview": {
      "question": "What is the result for an unknown ID?",
      "answer": "An empty JSON array, meaning no matching source."
    }
  },
  "step:46": {
    "title": "Serialize output and report errors",
    "overview": "Serialize only after validation succeeds, optionally saving a new file. Catch file errors and validation or decoding errors so malformed inputs produce clear messages without tracebacks.",
    "lines": [
      {
        "line": 23,
        "code": "text = dump_catalog(records)",
        "explanation": "Serializes the selected records to JSON text."
      },
      {
        "line": 24,
        "code": "if args.output is not None:",
        "explanation": "Checks whether the user requested an output file."
      },
      {
        "line": 25,
        "code": "write_catalog(args.output, text)",
        "explanation": "Writes a new output file safely."
      },
      {
        "line": 26,
        "code": "print(text)",
        "explanation": "Prints the normalized JSON array."
      },
      {
        "line": 27,
        "code": "return 0",
        "explanation": "Returns success to the terminal."
      },
      {
        "line": 28,
        "code": "except (OSError, ValueError) as error:",
        "explanation": "Catches filesystem, JSON decoding and validation errors."
      },
      {
        "line": 29,
        "code": "print(f\"Error: {error}\", file=sys.stderr)",
        "explanation": "Reports the error to standard error."
      },
      {
        "line": 30,
        "code": "return 1",
        "explanation": "Returns a nonzero status to the terminal."
      }
    ],
    "interview": {
      "question": "Why does JSONDecodeError reach this exception handler?",
      "answer": "JSONDecodeError is a subclass of ValueError."
    }
  },
  "file:tests/test_catalog.py": {
    "title": "Create the catalog test file",
    "overview": "The implementation now has a clear input and output contract. Add tests for key shapes, distinct values, runtime validation, collection semantics and file error handling.",
    "lines": [
      {
        "code": "touch tests/test_catalog.py",
        "explanation": "Creates an empty file without adding any code."
      }
    ],
    "interview": {
      "question": "Why test both functions and the CLI?",
      "answer": "Function tests isolate data rules; CLI tests verify the user-visible behavior."
    }
  },
  "step:48": {
    "title": "Import pytest and public functions",
    "overview": "Import the installed package functions and pytest. Tests can exercise public interfaces without modifying the source files or needing a provider, framework or remote catalog.",
    "lines": [
      {
        "line": 1,
        "code": "import json",
        "explanation": "Imports JSON helpers for round-trip assertions."
      },
      {
        "line": 3,
        "code": "import pytest",
        "explanation": "Imports the test framework."
      },
      {
        "line": 5,
        "code": "from source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog",
        "explanation": "Imports catalog operations through the public package."
      },
      {
        "line": 6,
        "code": "from source_catalog.cli import main",
        "explanation": "Imports the actual CLI entry point."
      },
      {
        "line": 7,
        "code": "from source_catalog.records import SourceRecord, parse_record, to_json",
        "explanation": "Imports the record type and conversion helpers."
      }
    ],
    "interview": {
      "question": "What does importing source_catalog in tests verify?",
      "answer": "The package was correctly installed and its public functions are accessible."
    }
  },
  "step:49": {
    "title": "Create an isolated source fixture",
    "overview": "Provide fresh raw data for each test. It includes duplicate tags, title whitespace, an explicit unknown URL and an omitted URL so normalization behavior is predictable.",
    "lines": [
      {
        "line": 10,
        "code": "@pytest.fixture",
        "explanation": "Marks a reusable pytest fixture."
      },
      {
        "line": 11,
        "code": "def raw_records():",
        "explanation": "Defines a new raw catalog for tests."
      },
      {
        "line": 12,
        "code": "return [",
        "explanation": "Starts the fixture list."
      },
      {
        "line": 13,
        "code": "{\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},",
        "explanation": "Adds a record with repeated tags and explicit None."
      },
      {
        "line": 14,
        "code": "{\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},",
        "explanation": "Adds a distinct record with no optional URL."
      },
      {
        "line": 15,
        "code": "]",
        "explanation": "Closes the list."
      }
    ],
    "interview": {
      "question": "Why return new fixture data for each test?",
      "answer": "Mutations made by one test should not affect the input of another."
    }
  },
  "step:50": {
    "title": "Test typed normalization and null handling",
    "overview": "Check that validation produces actual dataclass objects, not just arbitrary dictionaries. Assert that duplicate tags disappear in order and that missing optional values become explicit None.",
    "lines": [
      {
        "line": 18,
        "code": "def test_normalization(raw_records):",
        "explanation": "Defines a test for normalized typed records."
      },
      {
        "line": 19,
        "code": "records = parse_catalog(raw_records)",
        "explanation": "Parses the raw fixture."
      },
      {
        "line": 20,
        "code": "assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)",
        "explanation": "Checks the full normalized first dataclass."
      },
      {
        "line": 21,
        "code": "assert to_json(records[1])[\"url\"] is None",
        "explanation": "Checks the explicit unknown URL on serialization."
      }
    ],
    "interview": {
      "question": "What specific transformation is checked for the first record?",
      "answer": "Title whitespace is removed, duplicate tags are removed, and the ID and null URL remain."
    }
  },
  "step:51": {
    "title": "Test JSON file round trip",
    "overview": "Write the normalized records to a new temporary JSON file and load them again. Compare both the reconstructed Python objects and the actual decoded JSON dictionaries.",
    "lines": [
      {
        "line": 24,
        "code": "def test_file_round_trip(raw_records, tmp_path):",
        "explanation": "Defines a round-trip test using a temporary directory."
      },
      {
        "line": 25,
        "code": "records = parse_catalog(raw_records)",
        "explanation": "Parses the original raw catalog."
      },
      {
        "line": 26,
        "code": "path = tmp_path / \"normalized.json\"",
        "explanation": "Chooses a temporary output file."
      },
      {
        "line": 27,
        "code": "write_catalog(path, dump_catalog(records))",
        "explanation": "Writes serialized validated records."
      },
      {
        "line": 28,
        "code": "assert load_catalog(path) == records",
        "explanation": "Checks reconstructed dataclasses equal the originals."
      },
      {
        "line": 29,
        "code": "assert json.loads(path.read_text()) == [to_json(record) for record in records]",
        "explanation": "Checks the file contains the exact normalized JSON dictionaries."
      }
    ],
    "interview": {
      "question": "What does a successful round trip prove here?",
      "answer": "IDs, nulls, normalized tags and record values survive serialization and loading."
    }
  },
  "step:52": {
    "title": "Test dictionary lookup and tag filtering",
    "overview": "Verify both collection selection operations on the normalized fixture. A lookup uses the stable identifier, while filtering selects records by membership in their normalized tag tuple.",
    "lines": [
      {
        "line": 32,
        "code": "def test_lookup_and_filter(raw_records):",
        "explanation": "Defines a test for collection selection."
      },
      {
        "line": 33,
        "code": "records = parse_catalog(raw_records)",
        "explanation": "Normalizes the fixture."
      },
      {
        "line": 34,
        "code": "assert index_by_id(records)[\"E2\"] == records[1]",
        "explanation": "Checks direct dictionary ID lookup."
      },
      {
        "line": 35,
        "code": "assert index_by_id(records).get(\"E9\") is None",
        "explanation": "Checks the absent-ID result."
      },
      {
        "line": 36,
        "code": "assert filter_by_tag(records, \"AI\") == [records[0]]",
        "explanation": "Checks that AI selects only the first record."
      },
      {
        "line": 37,
        "code": "assert filter_by_tag(records, \"missing\") == []",
        "explanation": "Checks no-match filtering returns an empty list."
      }
    ],
    "interview": {
      "question": "How does lookup differ from filtering?",
      "answer": "Lookup selects one identifier; filtering can return any number of matching records."
    }
  },
  "step:53": {
    "title": "Specify malformed record cases",
    "overview": "Use pytest parameterization to test several invalid inputs with one test body. Begin with invalid object shape, missing ID, wrong ID type and ambiguous ID whitespace.",
    "lines": [
      {
        "line": 40,
        "code": "@pytest.mark.parametrize(\"raw, message\", [",
        "explanation": "Declares multiple inputs and expected messages for the same test."
      },
      {
        "line": 41,
        "code": "(42, \"JSON object\"),",
        "explanation": "Adds a non-object input."
      },
      {
        "line": 42,
        "code": "({\"title\": \"x\", \"tags\": []}, \"Missing required fields: id\"),",
        "explanation": "Adds an object missing the ID."
      },
      {
        "line": 43,
        "code": "({\"id\": 7, \"title\": \"x\", \"tags\": []}, \"id must be nonempty\"),",
        "explanation": "Adds a numeric identifier."
      },
      {
        "line": 44,
        "code": "({\"id\": \" E1 \", \"title\": \"x\", \"tags\": []}, \"surrounding whitespace\"),",
        "explanation": "Adds an identifier with surrounding whitespace."
      }
    ],
    "interview": {
      "question": "What does parameterization avoid?",
      "answer": "Repeating the same test body for every input case."
    }
  },
  "step:54": {
    "title": "Add type and unknown-field cases",
    "overview": "Complete the negative case table, then start the common assertion. The parser should reject invalid text, incorrect containers, nontext tags, wrong optional values and unknown fields.",
    "lines": [
      {
        "line": 45,
        "code": "({\"id\": \"E1\", \"title\": \" \", \"tags\": []}, \"title must be nonempty\"),",
        "explanation": "Adds a blank title case."
      },
      {
        "line": 46,
        "code": "({\"id\": \"E1\", \"title\": \"x\", \"tags\": \"AI\"}, \"JSON array\"),",
        "explanation": "Adds an invalid tag container case."
      },
      {
        "line": 47,
        "code": "({\"id\": \"E1\", \"title\": \"x\", \"tags\": [1]}, \"tag must be nonempty\"),",
        "explanation": "Adds a nontext individual tag case."
      },
      {
        "line": 48,
        "code": "({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"url\": False}, \"url must be nonempty\"),",
        "explanation": "Adds an invalid optional URL type."
      },
      {
        "line": 49,
        "code": "({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"extra\": 1}, \"Unknown fields\"),",
        "explanation": "Adds an unexpected field case."
      },
      {
        "line": 50,
        "code": "])",
        "explanation": "Closes the parameterized input list."
      },
      {
        "line": 51,
        "code": "def test_invalid_record(raw, message):",
        "explanation": "Defines the reusable invalid-record test."
      },
      {
        "line": 52,
        "code": "with pytest.raises(ValueError, match=message):",
        "explanation": "Expects a validation exception with the specified message."
      }
    ],
    "interview": {
      "question": "Why should a string not count as a tags list?",
      "answer": "A JSON string is one text value, not an array of individual tags."
    }
  },
  "step:55": {
    "title": "Run each invalid record assertion",
    "overview": "Complete the parameterized test by calling the parser on each supplied input. Every invalid case must raise the matching ValueError rather than return an incorrect record.",
    "lines": [
      {
        "line": 53,
        "code": "parse_record(raw)",
        "explanation": "Passes the parameterized input to the runtime validator."
      }
    ],
    "interview": {
      "question": "What if parse_record unexpectedly returns for a bad input?",
      "answer": "Pytest fails the case because the expected exception was not raised."
    }
  },
  "step:56": {
    "title": "Test catalog shape and duplicate IDs",
    "overview": "Test collection-level invariants independently from individual record fields. A dictionary cannot substitute for the catalog array, and duplicate identifiers must be detected before any lookup overwrites data.",
    "lines": [
      {
        "line": 56,
        "code": "def test_catalog_invariants(raw_records):",
        "explanation": "Defines a test for the collection contract."
      },
      {
        "line": 57,
        "code": "with pytest.raises(ValueError, match=\"JSON array\"):",
        "explanation": "Expects an invalid top-level shape error."
      },
      {
        "line": 58,
        "code": "parse_catalog({})",
        "explanation": "Supplies a dictionary instead of a list."
      },
      {
        "line": 59,
        "code": "with pytest.raises(ValueError, match=\"Duplicate id: E1\"):",
        "explanation": "Expects a duplicate ID error."
      },
      {
        "line": 60,
        "code": "parse_catalog([raw_records[0], raw_records[0]])",
        "explanation": "Supplies the same identifier twice."
      }
    ],
    "interview": {
      "question": "What can happen if duplicate IDs enter a dictionary unchecked?",
      "answer": "One record can overwrite another, destroying the intended identity mapping."
    }
  },
  "step:57": {
    "title": "Test malformed JSON and missing input",
    "overview": "Test file decoding and reading errors separately from record validation. Write broken JSON into an isolated path, then confirm that both invalid syntax and missing files raise errors.",
    "lines": [
      {
        "line": 63,
        "code": "def test_read_errors(tmp_path):",
        "explanation": "Defines a file error test."
      },
      {
        "line": 64,
        "code": "malformed = tmp_path / \"malformed.json\"",
        "explanation": "Chooses a temporary malformed file path."
      },
      {
        "line": 65,
        "code": "malformed.write_text(\"[{\", encoding=\"utf-8\")",
        "explanation": "Writes intentionally incomplete JSON."
      },
      {
        "line": 66,
        "code": "with pytest.raises(json.JSONDecodeError):",
        "explanation": "Expects the JSON decoding exception."
      },
      {
        "line": 67,
        "code": "load_catalog(malformed)",
        "explanation": "Attempts to load the malformed input."
      },
      {
        "line": 68,
        "code": "with pytest.raises(FileNotFoundError):",
        "explanation": "Expects an error for a nonexistent file."
      },
      {
        "line": 69,
        "code": "load_catalog(tmp_path / \"missing.json\")",
        "explanation": "Attempts to load that missing file."
      }
    ],
    "interview": {
      "question": "How do malformed JSON and a missing file differ?",
      "answer": "One fails parsing; the other fails opening the input path."
    }
  },
  "step:58": {
    "title": "Show why annotations are not validation",
    "overview": "Deliberately pass an integer to a dataclass field annotated as string. Python accepts it directly, but our parser rejects the same invalid value at the input boundary.",
    "lines": [
      {
        "line": 72,
        "code": "def test_hints_do_not_validate():",
        "explanation": "Defines a test contrasting annotation and runtime behavior."
      },
      {
        "line": 73,
        "code": "record = SourceRecord(123, \"Demo\", (), None)",
        "explanation": "Constructs an intentionally invalid dataclass directly."
      },
      {
        "line": 74,
        "code": "assert record.id == 123",
        "explanation": "Confirms Python did not enforce the str annotation."
      },
      {
        "line": 75,
        "code": "with pytest.raises(ValueError, match=\"id must be nonempty\"):",
        "explanation": "Expects the parser to reject a numeric identifier."
      },
      {
        "line": 76,
        "code": "parse_record({\"id\": 123, \"title\": \"Demo\", \"tags\": []})",
        "explanation": "Exercises the validated construction path."
      }
    ],
    "interview": {
      "question": "Does a dataclass constructor automatically enforce annotations?",
      "answer": "No. Explicit validation is needed to reject the wrong runtime type."
    }
  },
  "step:59": {
    "title": "Test CLI error and protect existing output",
    "overview": "Prepare invalid input and an existing destination file in a temporary directory. Replace command arguments so the real entry point can be exercised without writing project files.",
    "lines": [
      {
        "line": 79,
        "code": "def test_cli_failure(tmp_path, monkeypatch, capsys):",
        "explanation": "Defines an isolated CLI failure test."
      },
      {
        "line": 80,
        "code": "source = tmp_path / \"invalid.json\"",
        "explanation": "Chooses the invalid input path."
      },
      {
        "line": 81,
        "code": "source.write_text('[{\"title\":\"No id\",\"tags\":[]}]', encoding=\"utf-8\")",
        "explanation": "Writes a record with a missing identifier."
      },
      {
        "line": 82,
        "code": "output = tmp_path / \"existing.json\"",
        "explanation": "Chooses an existing destination path."
      },
      {
        "line": 83,
        "code": "output.write_text(\"keep me\", encoding=\"utf-8\")",
        "explanation": "Writes content that the application must preserve."
      },
      {
        "line": 84,
        "code": "monkeypatch.setattr(\"sys.argv\", [\"source-catalog\", str(source), \"--output\", str(output)])",
        "explanation": "Supplies the input and output arguments to the CLI."
      }
    ],
    "interview": {
      "question": "What must happen to existing output on validation failure?",
      "answer": "It must remain unchanged."
    }
  },
  "step:60": {
    "title": "Assert the controlled CLI failure",
    "overview": "Run the CLI and verify its observable behavior. A bad record yields a nonzero status and contextual error, emits no normalized stdout, and preserves the existing file.",
    "lines": [
      {
        "line": 85,
        "code": "assert main() == 1",
        "explanation": "Checks the exit status indicates failure."
      },
      {
        "line": 86,
        "code": "captured = capsys.readouterr()",
        "explanation": "Captures stdout and stderr."
      },
      {
        "line": 87,
        "code": "assert captured.out == \"\"",
        "explanation": "Checks no serialized collection was printed."
      },
      {
        "line": 88,
        "code": "assert \"Record 1: Missing required fields: id\" in captured.err",
        "explanation": "Checks the missing-ID error identifies its position."
      },
      {
        "line": 89,
        "code": "assert output.read_text() == \"keep me\"",
        "explanation": "Confirms the prior output contents were not modified."
      }
    ],
    "interview": {
      "question": "Why verify stdout is empty on invalid input?",
      "answer": "It prevents consumers from mistaking partial or invalid data for a successful JSON result."
    }
  },
  "step:61": {
    "title": "Test exclusive output creation",
    "overview": "Protect the output policy directly with a test that attempts to write a valid serialized array to an existing file. Confirm the original content is preserved.",
    "lines": [
      {
        "line": 92,
        "code": "def test_existing_output_is_not_overwritten(tmp_path):",
        "explanation": "Defines an output protection test."
      },
      {
        "line": 93,
        "code": "path = tmp_path / \"existing.json\"",
        "explanation": "Chooses the temporary destination."
      },
      {
        "line": 94,
        "code": "path.write_text(\"keep me\", encoding=\"utf-8\")",
        "explanation": "Creates an existing file."
      },
      {
        "line": 95,
        "code": "with pytest.raises(FileExistsError):",
        "explanation": "Expects exclusive file creation to reject the write."
      },
      {
        "line": 96,
        "code": "write_catalog(path, \"[]\")",
        "explanation": "Attempts to write valid JSON text to it."
      },
      {
        "line": 97,
        "code": "assert path.read_text() == \"keep me\"",
        "explanation": "Checks that the original text remains intact."
      }
    ],
    "interview": {
      "question": "What exception does exclusive creation raise for an existing path?",
      "answer": "FileExistsError."
    }
  },
  "step:62": {
    "title": "Generate the resolved lockfile",
    "overview": "We have reused the previous pinned build and pytest setup, but this package has its own identity. Generate the matching resolved lockfile rather than copying one blindly.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Resolves this package’s dependency graph into uv.lock."
      }
    ],
    "interview": {
      "question": "Why create a new lockfile for this package?",
      "answer": "The lockfile describes this package and its exact resolved environment."
    }
  },
  "step:63": {
    "title": "Synchronize the isolated project",
    "overview": "Install the newly created package and its test dependencies from the lockfile. The application code uses only standard-library tools, while pytest is installed for development.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Creates and synchronizes the environment without updating uv.lock."
      }
    ],
    "interview": {
      "question": "What is the benefit of the locked synchronization?",
      "answer": "It checks that the installed environment matches the committed dependency resolution."
    }
  },
  "step:64": {
    "title": "Observe type hints without validation",
    "overview": "Use a direct dataclass constructor with the wrong type to observe Python’s behavior. The annotation says string, but Python accepts an integer until our runtime parser checks it.",
    "lines": [
      {
        "code": "uv run --locked python -c 'from source_catalog.records import SourceRecord; print(type(SourceRecord(123, \"Demo\", (), None).id).__name__)'",
        "explanation": "Prints the runtime type of a deliberately invalid directly constructed ID."
      }
    ],
    "interview": {
      "question": "What does the printed int demonstrate?",
      "answer": "Python type hints are not automatic runtime validation."
    }
  },
  "step:65": {
    "title": "Inspect the valid catalog",
    "overview": "Run the installed command against the valid fixture. Inspect the normalized list, including deduplicated tags and the explicit null URL in the first source record.",
    "lines": [
      {
        "code": "uv run --locked source-catalog examples/catalog.json",
        "explanation": "Reads, validates and prints the JSON catalog."
      }
    ],
    "interview": {
      "question": "Why does the unknown URL remain visible as null?",
      "answer": "It records that the value is explicitly unknown rather than inventing a URL."
    }
  },
  "step:66": {
    "title": "Filter the catalog by tag",
    "overview": "Now request sources tagged AI instead of the whole collection. The output is a new JSON list with only the matching source and its original stable ID.",
    "lines": [
      {
        "code": "uv run --locked source-catalog examples/catalog.json --tag AI",
        "explanation": "Filters the catalog to records whose normalized tags contain AI."
      }
    ],
    "interview": {
      "question": "Why keep the original ID after filtering?",
      "answer": "A filtered record must remain traceable to its original identity."
    }
  },
  "step:67": {
    "title": "Look up one stable ID",
    "overview": "Compare tag filtering with direct dictionary lookup. Selecting the stable ID E2 returns one record without changing the catalog’s identities or relying on its list position.",
    "lines": [
      {
        "code": "uv run --locked source-catalog examples/catalog.json --id E2",
        "explanation": "Selects the record associated with the supplied identifier."
      }
    ],
    "interview": {
      "question": "What is better about ID lookup than assuming an item position?",
      "answer": "The identifier still refers to the same record if input order changes."
    }
  },
  "step:68": {
    "title": "Reject a record with a missing ID",
    "overview": "Run against the second fixture. The JSON syntax is valid but the second object lacks an ID, so the CLI reports a contextual error without emitting partial JSON.",
    "lines": [
      {
        "code": "uv run --locked source-catalog examples/invalid.json",
        "explanation": "Runs the same command against the invalid fixture."
      }
    ],
    "interview": {
      "question": "Why should this failure stop serialization?",
      "answer": "A partially validated catalog would not satisfy the stated record contract."
    }
  },
  "step:69": {
    "title": "Write a new normalized JSON file",
    "overview": "Save the normalized catalog to a new file and print the same serialized text. The output uses exclusive creation, so a repeated command refuses to overwrite it.",
    "lines": [
      {
        "code": "uv run --locked source-catalog examples/catalog.json --output normalized.json",
        "explanation": "Serializes the valid catalog and creates a new output file."
      }
    ],
    "interview": {
      "question": "Is it safe to rerun this command with the same output filename?",
      "answer": "It will refuse to overwrite the existing file; choose a new filename."
    }
  },
  "step:70": {
    "title": "Read the serialized output",
    "overview": "Inspect the actual saved output file. Notice the record IDs are unchanged, tags appear only once in order, and the unknown URL is still represented as null.",
    "lines": [
      {
        "code": "cat normalized.json",
        "explanation": "Displays the file created by the prior command."
      }
    ],
    "interview": {
      "question": "How is the serialized output different from the original fixture?",
      "answer": "It uses normalized text and distinct tags while preserving stable IDs and explicit null values."
    }
  },
  "step:71": {
    "title": "Run the automated contract tests",
    "overview": "Run the entire contract test suite against the installed package. The cases cover valid normalization, file round trips, lookup, filtering, malformed input and the distinction between hints and validation.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Executes the automated pytest suite in the locked environment."
      }
    ],
    "interview": {
      "question": "Why test both valid and malformed input?",
      "answer": "The contract must guarantee correct output and meaningful failure behavior."
    }
  },
  "step:72": {
    "title": "Inspect the authored package files",
    "overview": "Finish by checking the package layout. Each file has a clear responsibility and the typed record interface can be reused by a later project without invoking the CLI.",
    "lines": [
      {
        "code": "find src/source_catalog -maxdepth 1 -type f",
        "explanation": "Lists the source files without descending into Python caches."
      }
    ],
    "interview": {
      "question": "Which module defines the public record shape?",
      "answer": "records.py contains SourceJSON and SourceRecord."
    }
  },
  "intro": {
    "title": "Introduction — from flexible JSON to reliable records",
    "intro": "A research assistant must remember which source is which, even when input contains repeated tags, unknown information or missing fields. Build a local catalog inspector that turns raw JSON into typed Python records, then serializes valid data back into JSON. Reject malformed records before later AI components consume them.",
    "sections": [
      {
        "title": "What is the record contract?",
        "text": "Every record has an unchanged unique id, title and ordered distinct tags. The optional URL is a string or None. Unknown fields are rejected instead of silently lost."
      },
      {
        "title": "Before writing code",
        "text": "Complete D01-M21 first. Reuse its src layout, pinned uv/pytest environment and installed-command workflow. You need Python 3.12, uv and Bash/Git Bash. Installing the dependencies initially requires package-registry access; all app operations use local data. No Pydantic, model API, or internet search. A type hint describes a type; we will write the checks that enforce it. The simulator is a static replay, not a Python runner."
      },
      {
        "title": "Learning roadmap",
        "text": "Reuse the locked package foundations. → Define TypedDict and immutable dataclass records. → Validate input at runtime and normalize distinct tags. → Load and serialize local JSON, filter and index records. → Verify valid, invalid and round-trip behavior with pytest."
      },
      {
        "title": "Quick check",
        "text": "Why do we need explicit validation when input comes from JSON, even if our Python fields have type hints?"
      }
    ],
    "interview": {
      "question": "Do Python type annotations guarantee that JSON values have the expected type?",
      "answer": "No. Type annotations document or guide checking; runtime validation ensures incoming values have the intended shape."
    }
  },
  "step:73": {
    "title": "Your finished typed source catalog",
    "overview": "You now have a local catalog that validates JSON, builds typed records, filters matching sources and preserves stable IDs when serializing. Compare the actual terminal outcomes.",
    "lines": [],
    "interview": {
      "question": "What prevents a malformed record from entering a downstream catalog?",
      "answer": "The explicit parse_record checks and parse_catalog invariants validate raw input before serialization."
    }
  },
  "step:74": {
    "title": "Learning and confidence checklist",
    "overview": "Review the skills you can reproduce without the simulator before moving to model message and response controls. These data shapes will support later structured outputs and graph state.",
    "lines": [],
    "interview": {
      "question": "What is the key distinction between TypedDict, dataclass and runtime validation?",
      "answer": "TypedDict describes dictionary keys, dataclasses organize fields into objects, and explicit validation enforces actual incoming value types."
    },
    "review": true
  }
};
