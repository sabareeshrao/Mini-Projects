window.MINI_MENTOR={
  "step:1": {
    "title": "Locate the repository",
    "overview": "Start in the cloned repository to keep the new lesson separate from the existing projects and to make relative paths predictable.",
    "lines": [
      {
        "code": "pwd",
        "explanation": "Prints the current directory."
      }
    ],
    "interview": {
      "question": "What does pwd print?",
      "answer": "The current working directory."
    }
  },
  "step:2": {
    "title": "Create the project directory",
    "overview": "Create a dedicated source directory for this lesson so its package, fixtures and tests remain independent of the already completed agent projects.",
    "lines": [
      {
        "code": "mkdir -p ai-d01-m25-evaluation-metrics/project",
        "explanation": "Creates nested folders if needed."
      }
    ],
    "interview": {
      "question": "Why use a separate project directory?",
      "answer": "It keeps the new runnable package isolated."
    }
  },
  "step:3": {
    "title": "Enter the project",
    "overview": "Move into the newly created directory before creating files so the shell commands in this lesson act only on this evaluation project.",
    "lines": [
      {
        "code": "cd ai-d01-m25-evaluation-metrics/project",
        "explanation": "Changes into the source directory."
      }
    ],
    "interview": {
      "question": "What does cd change?",
      "answer": "The shell's working directory."
    }
  },
  "step:4": {
    "title": "Confirm Python",
    "overview": "The project uses standard Python typed records and formulas, so confirm the same Python version as the earlier modular package before proceeding.",
    "lines": [
      {
        "code": "python --version",
        "explanation": "Prints the Python interpreter version."
      }
    ],
    "interview": {
      "question": "Which Python version is used here?",
      "answer": "Python 3.12."
    }
  },
  "step:5": {
    "title": "Confirm uv",
    "overview": "Use uv to install a reproducible package and test environment, as learned in D01-M21, instead of modifying the shared Python installation.",
    "lines": [
      {
        "code": "uv --version",
        "explanation": "Prints the uv version."
      }
    ],
    "interview": {
      "question": "What does uv manage in this lesson?",
      "answer": "The isolated environment and locked dependencies."
    }
  },
  "step:6": {
    "title": "Create the source package folder",
    "overview": "Use the familiar src layout to keep importable Python code separate from authored fixtures, tests and the package configuration at the project root.",
    "lines": [
      {
        "code": "mkdir -p src/eval_metrics",
        "explanation": "Creates the importable package folder."
      }
    ],
    "interview": {
      "question": "Why put packages under src?",
      "answer": "It separates installable source from repository files."
    }
  },
  "step:7": {
    "title": "Create the fixture folder",
    "overview": "Keep gold labels and predictions in separate local files; a fixture is small controlled data whose correct result can be checked by hand.",
    "lines": [
      {
        "code": "mkdir -p fixtures",
        "explanation": "Creates a folder for controlled inputs."
      }
    ],
    "interview": {
      "question": "Why put sample data in fixtures?",
      "answer": "It makes controlled input easy to find and reproduce."
    }
  },
  "step:8": {
    "title": "Create the test folder",
    "overview": "Set aside a tests directory so automated checks can compare actual results against expected arithmetic without mixing validation code with the package implementation.",
    "lines": [
      {
        "code": "mkdir -p tests",
        "explanation": "Creates the test directory."
      }
    ],
    "interview": {
      "question": "Why separate tests from source?",
      "answer": "Tests check behavior without becoming application logic."
    }
  },
  "file:pyproject.toml": {
    "title": "Create pyproject.toml",
    "overview": "Before writing the next part of the evaluation utility, create this empty file so the explorer reflects the actual project structure.",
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
  "step:10": {
    "title": "Pin the package builder",
    "overview": "Start by selecting the same setuptools package builder previously learned in D01-M21. Pinning its version makes the build instructions reproducible across machines.",
    "lines": [
      {
        "code": "[build-system]",
        "explanation": "Starts build settings."
      },
      {
        "code": "requires = [\"setuptools==80.9.0\"]",
        "explanation": "Pins the setuptools release."
      },
      {
        "code": "build-backend = \"setuptools.build_meta\"",
        "explanation": "Selects the build backend."
      }
    ],
    "interview": {
      "question": "What is a build backend?",
      "answer": "A tool that turns source into an installable package."
    }
  },
  "step:11": {
    "title": "Describe the package",
    "overview": "The builder now has a named package and a supported Python range. The calculator needs only standard Python libraries at runtime.",
    "lines": [
      {
        "code": "[project]",
        "explanation": "Starts package metadata."
      },
      {
        "code": "name = \"evaluation-metrics\"",
        "explanation": "Names the distribution."
      },
      {
        "code": "version = \"0.1.0\"",
        "explanation": "Sets the public API version."
      },
      {
        "code": "requires-python = \">=3.12,<3.13\"",
        "explanation": "Requires Python 3.12."
      },
      {
        "code": "dependencies = []",
        "explanation": "Declares no runtime dependencies."
      }
    ],
    "interview": {
      "question": "Why is dependencies empty?",
      "answer": "The calculator uses only Python's standard library."
    }
  },
  "step:12": {
    "title": "Expose the command",
    "overview": "Expose a console command users can run after installation, then describe where setuptools should look for the actual importable source package.",
    "lines": [
      {
        "code": "[project.scripts]",
        "explanation": "Starts installed command definitions."
      },
      {
        "code": "eval-metrics = \"eval_metrics.cli:main\"",
        "explanation": "Connects the command to the CLI function."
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
      "question": "What function runs when eval-metrics is invoked?",
      "answer": "eval_metrics.cli.main."
    }
  },
  "step:13": {
    "title": "Pin the test runner",
    "overview": "Add pytest as a development dependency so the evaluation formulas can be checked automatically while keeping the runtime free from third-party packages.",
    "lines": [
      {
        "code": "[dependency-groups]",
        "explanation": "Starts dependency groups."
      },
      {
        "code": "dev = [\"pytest==8.3.5\"]",
        "explanation": "Pins pytest for repeatable tests."
      }
    ],
    "interview": {
      "question": "Why keep pytest as a development dependency?",
      "answer": "It is needed for tests, not the calculator itself."
    }
  },
  "file:src/eval_metrics/__init__.py": {
    "title": "Create src/eval_metrics/__init__.py",
    "overview": "Before writing the next part of the evaluation utility, create this empty file so the explorer reflects the actual project structure.",
    "lines": [
      {
        "code": "touch src/eval_metrics/__init__.py",
        "explanation": "Creates the empty file."
      }
    ],
    "interview": {
      "question": "Which command creates src/eval_metrics/__init__.py before editing?",
      "answer": "touch src/eval_metrics/__init__.py."
    }
  },
  "step:15": {
    "title": "Publish the interface version",
    "overview": "Make the package importable and expose its version so later mini-projects can explicitly reuse the calculator instead of copying its metric formulas.",
    "lines": [
      {
        "code": "\"\"\"Versioned offline evaluation contracts.\"\"\"",
        "explanation": "Describes the package."
      },
      {
        "code": "__version__ = \"0.1.0\"",
        "explanation": "Exposes the version."
      }
    ],
    "interview": {
      "question": "What is the package interface version?",
      "answer": "0.1.0."
    }
  },
  "step:16": {
    "title": "Inspect the package configuration",
    "overview": "Read the actual completed configuration before installation to connect the package metadata, command definition and development dependency to the file we just created.",
    "lines": [
      {
        "code": "cat pyproject.toml",
        "explanation": "Prints the package configuration."
      }
    ],
    "interview": {
      "question": "What does cat display?",
      "answer": "The contents of a file."
    }
  },
  "file:fixtures/gold.jsonl": {
    "title": "Create fixtures/gold.jsonl",
    "overview": "Before writing the next part of the evaluation utility, create this empty file so the explorer reflects the actual project structure.",
    "lines": [
      {
        "code": "touch fixtures/gold.jsonl",
        "explanation": "Creates the empty file."
      }
    ],
    "interview": {
      "question": "Which command creates fixtures/gold.jsonl before editing?",
      "answer": "touch fixtures/gold.jsonl."
    }
  },
  "step:18": {
    "title": "Author four development labels",
    "overview": "Gold labels are correct answers written before tuning. These four controlled development cases provide two positives and two negatives for a hand-checkable confusion matrix.",
    "lines": [
      {
        "code": "{\"sample_id\":\"d1\",\"split\":\"dev\",\"label\":1,\"relevant_ids\":[\"a\"]}",
        "explanation": "First positive with relevant item a."
      },
      {
        "code": "{\"sample_id\":\"d2\",\"split\":\"dev\",\"label\":1,\"relevant_ids\":[\"b\"]}",
        "explanation": "Second positive with relevant item b."
      },
      {
        "code": "{\"sample_id\":\"d3\",\"split\":\"dev\",\"label\":0,\"relevant_ids\":[]}",
        "explanation": "Negative with no known relevant item."
      },
      {
        "code": "{\"sample_id\":\"d4\",\"split\":\"dev\",\"label\":0,\"relevant_ids\":[\"c\"]}",
        "explanation": "Negative decision with a separately relevant ranked item."
      }
    ],
    "interview": {
      "question": "What makes a gold label different from a prediction?",
      "answer": "A gold label is the reference answer, not the system's guess."
    }
  },
  "step:19": {
    "title": "Reserve independent holdout IDs",
    "overview": "Add two separate holdout examples with unique IDs, so later measurement uses cases distinct from those available during the development and tuning process.",
    "lines": [
      {
        "code": "{\"sample_id\":\"h1\",\"split\":\"holdout\",\"label\":1,\"relevant_ids\":[\"x\"]}",
        "explanation": "Adds an independent positive holdout case."
      },
      {
        "code": "{\"sample_id\":\"h2\",\"split\":\"holdout\",\"label\":0,\"relevant_ids\":[]}",
        "explanation": "Adds an independent negative holdout case."
      }
    ],
    "interview": {
      "question": "Why keep development and holdout IDs disjoint?",
      "answer": "A repeated sample would leak evaluation information across splits."
    }
  },
  "file:fixtures/manifest.json": {
    "title": "Create fixtures/manifest.json",
    "overview": "Before writing the next part of the evaluation utility, create this empty file so the explorer reflects the actual project structure.",
    "lines": [
      {
        "code": "touch fixtures/manifest.json",
        "explanation": "Creates the empty file."
      }
    ],
    "interview": {
      "question": "Which command creates fixtures/manifest.json before editing?",
      "answer": "touch fixtures/manifest.json."
    }
  },
  "step:21": {
    "title": "Freeze the gold dataset",
    "overview": "Store the version and SHA-256 fingerprint of the exact gold bytes. The loader will compare that digest before scoring to detect accidental label edits.",
    "lines": [
      {
        "code": "{",
        "explanation": "Opens the manifest object."
      },
      {
        "code": "\"version\": \"fixture-v1\",",
        "explanation": "Names the frozen dataset version."
      },
      {
        "code": "\"sha256\": \"ebf04ab64a33c18eddb34cd4c79cb0453d3dadea9b18847e6e7108535607c71b\"",
        "explanation": "Stores the SHA-256 digest of the exact gold file."
      },
      {
        "code": "}",
        "explanation": "Closes the manifest object."
      }
    ],
    "interview": {
      "question": "What does the gold hash detect?",
      "answer": "A changed gold file relative to its frozen manifest."
    }
  },
  "file:fixtures/dev-predictions.jsonl": {
    "title": "Create fixtures/dev-predictions.jsonl",
    "overview": "Before writing the next part of the evaluation utility, create this empty file so the explorer reflects the actual project structure.",
    "lines": [
      {
        "code": "touch fixtures/dev-predictions.jsonl",
        "explanation": "Creates the empty file."
      }
    ],
    "interview": {
      "question": "Which command creates fixtures/dev-predictions.jsonl before editing?",
      "answer": "touch fixtures/dev-predictions.jsonl."
    }
  },
  "step:23": {
    "title": "Record independent development predictions",
    "overview": "Predictions are distinct from gold labels and include their stable IDs, ranked results and scripted timing inputs. The four guesses create one of each outcome.",
    "lines": [
      {
        "code": "{\"dataset_version\":\"fixture-v1\",\"sample_id\":\"d1\",\"label\":1,\"ranked_ids\":[\"a\"],\"latency_ms\":10}",
        "explanation": "Correct positive; rank hit and 10 ms input."
      },
      {
        "code": "{\"dataset_version\":\"fixture-v1\",\"sample_id\":\"d2\",\"label\":0,\"ranked_ids\":[\"z\",\"y\",\"b\"],\"latency_ms\":20}",
        "explanation": "False negative; relevant item is third."
      },
      {
        "code": "{\"dataset_version\":\"fixture-v1\",\"sample_id\":\"d3\",\"label\":1,\"ranked_ids\":[],\"latency_ms\":30}",
        "explanation": "False positive; no ranked results."
      },
      {
        "code": "{\"dataset_version\":\"fixture-v1\",\"sample_id\":\"d4\",\"label\":0,\"ranked_ids\":[\"z\",\"c\"],\"latency_ms\":40}",
        "explanation": "Correct negative; relevant item is second."
      }
    ],
    "interview": {
      "question": "Which case is a false positive?",
      "answer": "d3: gold is 0 and prediction is 1."
    }
  },
  "file:fixtures/holdout-predictions.jsonl": {
    "title": "Create fixtures/holdout-predictions.jsonl",
    "overview": "Before writing the next part of the evaluation utility, create this empty file so the explorer reflects the actual project structure.",
    "lines": [
      {
        "code": "touch fixtures/holdout-predictions.jsonl",
        "explanation": "Creates the empty file."
      }
    ],
    "interview": {
      "question": "Which command creates fixtures/holdout-predictions.jsonl before editing?",
      "answer": "touch fixtures/holdout-predictions.jsonl."
    }
  },
  "step:25": {
    "title": "Represent an explicit abstention",
    "overview": "Use null when the system does not answer or provide timing. The sample must remain present so coverage cannot be inflated by silently omitting cases.",
    "lines": [
      {
        "code": "{\"dataset_version\":\"fixture-v1\",\"sample_id\":\"h1\",\"label\":null,\"ranked_ids\":[],\"latency_ms\":null}",
        "explanation": "Stores a deliberate abstention without timing."
      },
      {
        "code": "{\"dataset_version\":\"fixture-v1\",\"sample_id\":\"h2\",\"label\":0,\"ranked_ids\":[],\"latency_ms\":15}",
        "explanation": "Stores a correct negative with example latency."
      }
    ],
    "interview": {
      "question": "Does an abstention mean the sample is missing?",
      "answer": "No, the prediction record exists with a null label."
    }
  },
  "file:src/eval_metrics/dataset.py": {
    "title": "Create src/eval_metrics/dataset.py",
    "overview": "Before writing the next part of the evaluation utility, create this empty file so the explorer reflects the actual project structure.",
    "lines": [
      {
        "code": "touch src/eval_metrics/dataset.py",
        "explanation": "Creates the empty file."
      }
    ],
    "interview": {
      "question": "Which command creates src/eval_metrics/dataset.py before editing?",
      "answer": "touch src/eval_metrics/dataset.py."
    }
  },
  "step:27": {
    "title": "Import local record tools",
    "overview": "Use standard library tools to parse JSON, calculate the gold fingerprint, validate finite timing values and create small typed records with explicit fields.",
    "lines": [
      {
        "code": "\"\"\"Load frozen labels separately from predictions.\"\"\"",
        "explanation": "Describes loader responsibility."
      },
      {
        "code": "import hashlib",
        "explanation": "Imports hash algorithms."
      },
      {
        "code": "import json",
        "explanation": "Imports JSON parsing."
      },
      {
        "code": "import math",
        "explanation": "Imports mathematical validation."
      },
      {
        "code": "from dataclasses import dataclass",
        "explanation": "Imports the dataclass decorator."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem paths."
      }
    ],
    "interview": {
      "question": "Why import hashlib?",
      "answer": "It computes the fingerprint used to detect changes."
    }
  },
  "step:28": {
    "title": "Define the gold record",
    "overview": "Represent each gold case as a frozen dataclass with a stable ID, partition, correct binary label and known relevant IDs for separately measuring retrieval.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes the record immutable at field level."
      },
      {
        "code": "class Gold:",
        "explanation": "Defines the reference record."
      },
      {
        "code": "sample_id: str",
        "explanation": "Stores a stable case identifier."
      },
      {
        "code": "split: str",
        "explanation": "Stores its dev or holdout partition."
      },
      {
        "code": "label: int",
        "explanation": "Stores the correct binary label."
      },
      {
        "code": "relevant_ids: tuple[str, ...]",
        "explanation": "Stores relevant item IDs in a tuple."
      }
    ],
    "interview": {
      "question": "Why make the gold dataclass frozen?",
      "answer": "It prevents field reassignment after construction."
    }
  },
  "step:29": {
    "title": "Define the prediction record",
    "overview": "A system prediction carries the same sample ID but its guessed label may be absent. Ranked IDs and optional latency are independent observations.",
    "lines": [
      {
        "code": "@dataclass(frozen=True)",
        "explanation": "Makes the prediction record immutable."
      },
      {
        "code": "class Prediction:",
        "explanation": "Defines the prediction shape."
      },
      {
        "code": "sample_id: str",
        "explanation": "Matches a stable gold identifier."
      },
      {
        "code": "label: int | None",
        "explanation": "Allows a binary guess or null."
      },
      {
        "code": "ranked_ids: tuple[str, ...]",
        "explanation": "Preserves result order in a tuple."
      },
      {
        "code": "latency_ms: float | None",
        "explanation": "Allows recorded milliseconds or null."
      }
    ],
    "interview": {
      "question": "What does int or None mean for label?",
      "answer": "The prediction is a binary integer or an explicit abstention."
    }
  },
  "step:30": {
    "title": "Read JSONL objects",
    "overview": "JSONL means one JSON value per line. Read each line separately, reject non-object values and preserve its line number for a useful error message.",
    "lines": [
      {
        "code": "def read_jsonl(path: Path) -> list[dict]:",
        "explanation": "Declares a loader returning dictionaries."
      },
      {
        "code": "rows = []",
        "explanation": "Starts the collection."
      },
      {
        "code": "for number, line in enumerate(path.read_text().splitlines(), 1):",
        "explanation": "Iterates file lines with one-based numbers."
      },
      {
        "code": "row = json.loads(line)",
        "explanation": "Decodes one JSON record."
      },
      {
        "code": "if not isinstance(row, dict):",
        "explanation": "Checks that the record is an object."
      },
      {
        "code": "raise ValueError(f\"{path.name}:{number}: object required\")",
        "explanation": "Raises a location-specific validation error."
      },
      {
        "code": "rows.append(row)",
        "explanation": "Collects the validated object."
      },
      {
        "code": "return rows",
        "explanation": "Returns all parsed objects."
      }
    ],
    "interview": {
      "question": "Why parse JSONL one line at a time?",
      "answer": "Each line is a separate case record."
    }
  },
  "step:31": {
    "title": "Require stable sample IDs",
    "overview": "Before matching two datasets, reject empty strings, whitespace-only IDs and accidental surrounding spaces. That way similar-looking identifiers cannot silently match or diverge.",
    "lines": [
      {
        "code": "def text_id(value: object) -> str:",
        "explanation": "Defines the ID validator."
      },
      {
        "code": "if not isinstance(value, str) or not value.strip() or value != value.strip():",
        "explanation": "Checks string type, nonblankness and trimming."
      },
      {
        "code": "raise ValueError(\"nonblank, trimmed ID required\")",
        "explanation": "Rejects malformed identifiers."
      },
      {
        "code": "return value",
        "explanation": "Returns the unchanged stable ID."
      }
    ],
    "interview": {
      "question": "Why reject surrounding ID whitespace?",
      "answer": "It prevents ambiguous or accidental ID mismatches."
    }
  },
  "step:32": {
    "title": "Validate ranked and relevant IDs",
    "overview": "Both relevant and ranked items are lists of identifiers. Convert them into tuples after validation and reject duplicates rather than silently altering ranking positions.",
    "lines": [
      {
        "code": "def ids(value: object) -> tuple[str, ...]:",
        "explanation": "Declares the list-to-tuple validator."
      },
      {
        "code": "if not isinstance(value, list):",
        "explanation": "Checks JSON list shape."
      },
      {
        "code": "raise ValueError(\"ID list required\")",
        "explanation": "Rejects non-list values."
      },
      {
        "code": "result = tuple(text_id(item) for item in value)",
        "explanation": "Validates every element as an ID."
      },
      {
        "code": "if len(set(result)) != len(result):",
        "explanation": "Compares unique count with total count."
      },
      {
        "code": "raise ValueError(\"duplicate ranked or relevant ID\")",
        "explanation": "Rejects duplicated IDs."
      },
      {
        "code": "return result",
        "explanation": "Returns the validated ordered tuple."
      }
    ],
    "interview": {
      "question": "Why reject duplicate ranked IDs?",
      "answer": "They could occupy multiple positions and distort top-k evaluation."
    }
  },
  "step:33": {
    "title": "Require truly binary labels",
    "overview": "Use an explicit integer type check as well as membership in zero and one. In Python, Boolean values otherwise compare equal to those integers.",
    "lines": [
      {
        "code": "def binary(value: object) -> int:",
        "explanation": "Declares the binary validation helper."
      },
      {
        "code": "if type(value) is not int or value not in (0, 1):",
        "explanation": "Checks exact integer type and allowed values."
      },
      {
        "code": "raise ValueError(\"label must be integer 0 or 1\")",
        "explanation": "Raises a targeted label error."
      },
      {
        "code": "return value",
        "explanation": "Returns the valid label."
      }
    ],
    "interview": {
      "question": "Why reject True as a binary label?",
      "answer": "The input contract requires an actual integer, not a Boolean."
    }
  },
  "step:34": {
    "title": "Validate recorded latency",
    "overview": "A supplied timing must be a finite nonnegative number in milliseconds. A null value is allowed when no timing was captured for the sample.",
    "lines": [
      {
        "code": "def latency(value: object) -> float | None:",
        "explanation": "Declares optional latency validation."
      },
      {
        "code": "if value is None:",
        "explanation": "Checks the missing-value marker."
      },
      {
        "code": "return None",
        "explanation": "Preserves the absence of a measurement."
      },
      {
        "code": "if type(value) not in (int, float) or not math.isfinite(value) or value < 0:",
        "explanation": "Checks numeric type, finiteness and nonnegativity."
      },
      {
        "code": "raise ValueError(\"latency must be finite nonnegative milliseconds\")",
        "explanation": "Rejects invalid duration values."
      },
      {
        "code": "return float(value)",
        "explanation": "Normalizes numeric input to float."
      }
    ],
    "interview": {
      "question": "What does null latency mean?",
      "answer": "No timing was recorded for that sample."
    }
  },
  "step:35": {
    "title": "Index records by unique IDs",
    "overview": "Transform the validated records into a dictionary indexed by sample ID. Reject repeated IDs before inserting, because replacement could hide incorrect or duplicated examples.",
    "lines": [
      {
        "code": "def keyed(records):",
        "explanation": "Defines a shared indexing function."
      },
      {
        "code": "result = {}",
        "explanation": "Starts an empty index."
      },
      {
        "code": "for record in records:",
        "explanation": "Iterates through the records."
      },
      {
        "code": "if record.sample_id in result:",
        "explanation": "Detects a previously seen sample ID."
      },
      {
        "code": "raise ValueError(f\"duplicate sample ID: {record.sample_id}\")",
        "explanation": "Raises rather than overwriting."
      },
      {
        "code": "result[record.sample_id] = record",
        "explanation": "Stores the record under its ID."
      },
      {
        "code": "return result",
        "explanation": "Returns the unique index."
      }
    ],
    "interview": {
      "question": "Why not overwrite a duplicate dictionary key?",
      "answer": "It could hide a duplicated or conflicting case."
    }
  },
  "step:36": {
    "title": "Verify the frozen label fingerprint",
    "overview": "Read the committed manifest and compute SHA-256 from the exact gold file bytes before parsing the records. A mismatch means the reference labels changed.",
    "lines": [
      {
        "code": "def frozen_gold(path: Path, manifest_path: Path) -> tuple[str, dict[str, Gold]]:",
        "explanation": "Declares the versioned gold loader."
      },
      {
        "code": "manifest = json.loads(manifest_path.read_text())",
        "explanation": "Parses the manifest file."
      },
      {
        "code": "if not isinstance(manifest, dict):",
        "explanation": "Checks its object shape."
      },
      {
        "code": "raise ValueError(\"manifest must be an object\")",
        "explanation": "Rejects a malformed manifest."
      },
      {
        "code": "version = text_id(manifest[\"version\"])",
        "explanation": "Validates the dataset version string."
      },
      {
        "code": "digest = hashlib.sha256(path.read_bytes()).hexdigest()",
        "explanation": "Computes the file SHA-256."
      },
      {
        "code": "if digest != manifest[\"sha256\"]:",
        "explanation": "Compares digest with frozen value."
      },
      {
        "code": "raise ValueError(\"gold dataset hash mismatch\")",
        "explanation": "Stops on any mismatch."
      }
    ],
    "interview": {
      "question": "Why compare the fingerprint before evaluation?",
      "answer": "It detects modifications relative to the frozen labels."
    }
  },
  "step:37": {
    "title": "Validate each gold case",
    "overview": "Now create typed gold records from the verified file. Require a known split, a valid binary label and a list of stable relevant identifiers.",
    "lines": [
      {
        "code": "records = []",
        "explanation": "Starts the gold record list."
      },
      {
        "code": "for row in read_jsonl(path):",
        "explanation": "Reads the verified label rows."
      },
      {
        "code": "split = row[\"split\"]",
        "explanation": "Gets the split field."
      },
      {
        "code": "if split not in (\"dev\", \"holdout\"):",
        "explanation": "Checks the allowed partitions."
      },
      {
        "code": "raise ValueError(\"split must be dev or holdout\")",
        "explanation": "Rejects unknown partitions."
      },
      {
        "code": "records.append(Gold(text_id(row[\"sample_id\"]), split,",
        "explanation": "Constructs a Gold object with identity and split."
      },
      {
        "code": "binary(row[\"label\"]), ids(row[\"relevant_ids\"])))",
        "explanation": "Validates the label and relevant IDs."
      }
    ],
    "interview": {
      "question": "Which split values are accepted?",
      "answer": "dev and holdout only."
    }
  },
  "step:38": {
    "title": "Enforce nonoverlapping partitions",
    "overview": "Index all gold cases together, not separately by split, so a duplicate identifier is rejected even if it appears in two different evaluation partitions.",
    "lines": [
      {
        "code": "gold = keyed(records)",
        "explanation": "Indexes gold records globally."
      },
      {
        "code": "if {item.split for item in gold.values()} != {\"dev\", \"holdout\"}:",
        "explanation": "Checks that both partitions contain cases."
      },
      {
        "code": "raise ValueError(\"both disjoint splits must be nonempty\")",
        "explanation": "Rejects a missing partition."
      },
      {
        "code": "return version, gold",
        "explanation": "Returns version and indexed labels."
      }
    ],
    "interview": {
      "question": "How do we enforce disjoint split IDs?",
      "answer": "Global ID uniqueness prevents duplicates across the splits."
    }
  },
  "step:39": {
    "title": "Check prediction dataset version",
    "overview": "Load prediction rows from a separate file and compare every row's dataset version with the validated gold version before constructing the typed prediction objects.",
    "lines": [
      {
        "code": "def predictions(path: Path, version: str) -> dict[str, Prediction]:",
        "explanation": "Declares the prediction loader."
      },
      {
        "code": "records = []",
        "explanation": "Starts a prediction list."
      },
      {
        "code": "for row in read_jsonl(path):",
        "explanation": "Iterates independent prediction rows."
      },
      {
        "code": "if row[\"dataset_version\"] != version:",
        "explanation": "Compares the declared version."
      },
      {
        "code": "raise ValueError(\"prediction dataset version mismatch\")",
        "explanation": "Rejects mismatched dataset versions."
      },
      {
        "code": "label = row[\"label\"]",
        "explanation": "Reads the guessed label."
      }
    ],
    "interview": {
      "question": "Why store a dataset version on predictions?",
      "answer": "It prevents scoring against an accidentally different labeled dataset."
    }
  },
  "step:40": {
    "title": "Normalize predictions without changing meaning",
    "overview": "Construct typed prediction records while preserving null abstentions, the order of ranked IDs and optional timing. Then enforce unique prediction IDs using the same indexing helper.",
    "lines": [
      {
        "code": "records.append(Prediction(text_id(row[\"sample_id\"]),",
        "explanation": "Constructs the prediction with its ID."
      },
      {
        "code": "None if label is None else binary(label),",
        "explanation": "Preserves null or validates a binary label."
      },
      {
        "code": "ids(row[\"ranked_ids\"]), latency(row[\"latency_ms\"])))",
        "explanation": "Validates ranking IDs and latency."
      },
      {
        "code": "return keyed(records)",
        "explanation": "Returns a unique prediction index."
      }
    ],
    "interview": {
      "question": "What happens if a prediction ID repeats?",
      "answer": "The indexing helper raises an error."
    }
  },
  "file:src/eval_metrics/metrics.py": {
    "title": "Create src/eval_metrics/metrics.py",
    "overview": "Before writing the next part of the evaluation utility, create this empty file so the explorer reflects the actual project structure.",
    "lines": [
      {
        "code": "touch src/eval_metrics/metrics.py",
        "explanation": "Creates the empty file."
      }
    ],
    "interview": {
      "question": "Which command creates src/eval_metrics/metrics.py before editing?",
      "answer": "touch src/eval_metrics/metrics.py."
    }
  },
  "step:42": {
    "title": "Import the metric contracts",
    "overview": "The calculator now receives typed records from the loader. Import those contracts and the mathematical tools so scoring remains separate from parsing files and checking IDs.",
    "lines": [
      {
        "code": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"",
        "explanation": "Describes deterministic formulas."
      },
      {
        "code": "import math",
        "explanation": "Imports mathematical functions."
      },
      {
        "code": "from collections.abc import Sequence",
        "explanation": "Imports a sequence type for timing inputs."
      },
      {
        "code": "from .dataset import Gold, Prediction",
        "explanation": "Imports gold and prediction record types."
      }
    ],
    "interview": {
      "question": "Why separate metrics from file loading?",
      "answer": "Later agents can reuse the formulas with already validated records."
    }
  },
  "step:43": {
    "title": "Handle undefined denominators",
    "overview": "Many metrics divide a count by another count. If that denominator is zero, return None instead of inventing a zero score or dividing by zero.",
    "lines": [
      {
        "code": "def ratio(numerator: int, denominator: int) -> float | None:",
        "explanation": "Defines a reusable ratio helper."
      },
      {
        "code": "return numerator / denominator if denominator else None",
        "explanation": "Divides when possible or returns None."
      }
    ],
    "interview": {
      "question": "What is precision with no predicted positives?",
      "answer": "It is undefined under this policy."
    }
  },
  "step:44": {
    "title": "Validate percentile inputs",
    "overview": "A percentile summarizes a list of recorded durations. Require a percentile between one and one hundred and finite nonnegative timing values before computing the rank.",
    "lines": [
      {
        "code": "def nearest_rank(values: Sequence[float], percentile: int) -> float | None:",
        "explanation": "Declares the nearest-rank helper."
      },
      {
        "code": "\"\"\"Nearest-rank percentile, without interpolation.\"\"\"",
        "explanation": "Documents the chosen percentile convention."
      },
      {
        "code": "if type(percentile) is not int or not 1 <= percentile <= 100:",
        "explanation": "Checks percentile bounds and integer type."
      },
      {
        "code": "raise ValueError(\"percentile must be integer 1..100\")",
        "explanation": "Rejects invalid percentile values."
      },
      {
        "code": "if any(type(value) not in (int, float) or not math.isfinite(value)",
        "explanation": "Starts validation of numeric timings."
      },
      {
        "code": "or value < 0 for value in values):",
        "explanation": "Checks finite, nonnegative values across the sequence."
      },
      {
        "code": "raise ValueError(\"latencies must be finite nonnegative numbers\")",
        "explanation": "Raises on invalid durations."
      }
    ],
    "interview": {
      "question": "Why reject NaN latency?",
      "answer": "It has no meaningful numeric order or measured duration."
    }
  },
  "step:45": {
    "title": "Calculate nearest-rank latency",
    "overview": "Sort the recorded values and select the ceiling of percentile times sample count divided by one hundred. An empty list has no observed percentile.",
    "lines": [
      {
        "code": "if not values:",
        "explanation": "Detects a missing timing sample set."
      },
      {
        "code": "return None",
        "explanation": "Returns undefined percentile."
      },
      {
        "code": "ordered = sorted(values)",
        "explanation": "Sorts durations ascending."
      },
      {
        "code": "return ordered[math.ceil(percentile * len(ordered) / 100) - 1]",
        "explanation": "Converts one-based nearest rank into zero-based indexing."
      }
    ],
    "interview": {
      "question": "What is p95 for 10, 20, 30, 40?",
      "answer": "40 milliseconds using nearest rank."
    }
  },
  "step:46": {
    "title": "Validate the evaluation request",
    "overview": "The evaluator scores exactly one named partition and accepts a positive top-k cutoff. Validate these controls before counting classification, retrieval or latency outcomes.",
    "lines": [
      {
        "code": "def evaluate(gold: dict[str, Gold], predicted: dict[str, Prediction],",
        "explanation": "Declares the evaluator's records."
      },
      {
        "code": "split: str, k: int) -> dict:",
        "explanation": "Accepts split and top-k controls."
      },
      {
        "code": "\"\"\"Score one fixed split; every selected sample needs one prediction.\"\"\"",
        "explanation": "Documents the one-partition contract."
      },
      {
        "code": "if split not in (\"dev\", \"holdout\"):",
        "explanation": "Checks the requested partition."
      },
      {
        "code": "raise ValueError(\"unknown split\")",
        "explanation": "Rejects an unknown partition."
      },
      {
        "code": "if type(k) is not int or k < 1:",
        "explanation": "Checks positive integer k."
      },
      {
        "code": "raise ValueError(\"k must be a positive integer\")",
        "explanation": "Rejects invalid ranking cutoffs."
      }
    ],
    "interview": {
      "question": "Why must k be positive?",
      "answer": "Top-k ranking requires at least one position."
    }
  },
  "step:47": {
    "title": "Match both sides by stable ID",
    "overview": "Select the gold cases belonging to the requested partition and compare the selected key set with prediction keys. Missing and unexpected cases must fail visibly.",
    "lines": [
      {
        "code": "selected = {key: item for key, item in gold.items() if item.split == split}",
        "explanation": "Selects only the requested gold split."
      },
      {
        "code": "missing = selected.keys() - predicted.keys()",
        "explanation": "Finds missing prediction IDs."
      },
      {
        "code": "unexpected = predicted.keys() - selected.keys()",
        "explanation": "Finds unexpected prediction IDs."
      },
      {
        "code": "if missing or unexpected:",
        "explanation": "Checks for either mismatch."
      },
      {
        "code": "raise ValueError(f\"prediction ID mismatch: missing={sorted(missing)}, \"",
        "explanation": "Reports missing IDs in the error."
      },
      {
        "code": "f\"unexpected={sorted(unexpected)}\")",
        "explanation": "Reports unexpected IDs as well."
      }
    ],
    "interview": {
      "question": "Why reject extra prediction IDs?",
      "answer": "They may be from the wrong dataset or split."
    }
  },
  "step:48": {
    "title": "Initialize counters and coverage",
    "overview": "Set all confusion and retrieval counts to zero. Iterate across matched cases, pairing each gold label with its prediction and counting only non-null guesses as answered.",
    "lines": [
      {
        "code": "tp = fp = fn = tn = answered = hits = rank_cases = 0",
        "explanation": "Initializes classification and retrieval counters."
      },
      {
        "code": "durations = []",
        "explanation": "Starts recorded latency list."
      },
      {
        "code": "for key, item in selected.items():",
        "explanation": "Iterates selected gold records."
      },
      {
        "code": "guess = predicted[key]",
        "explanation": "Finds matching prediction by ID."
      },
      {
        "code": "if guess.label is not None:",
        "explanation": "Checks whether the model answered."
      },
      {
        "code": "answered += 1",
        "explanation": "Counts the answered case."
      }
    ],
    "interview": {
      "question": "What counts toward coverage?",
      "answer": "Each selected sample whose predicted label is not null."
    }
  },
  "step:49": {
    "title": "Count the four classification outcomes",
    "overview": "Compare the gold and predicted labels for every answered case. Positive and negative combinations yield true positives, false positives, false negatives and true negatives respectively.",
    "lines": [
      {
        "code": "if item.label == 1 and guess.label == 1:",
        "explanation": "Checks for a correctly predicted positive."
      },
      {
        "code": "tp += 1",
        "explanation": "Increments true positives."
      },
      {
        "code": "elif item.label == 0 and guess.label == 1:",
        "explanation": "Checks for an incorrectly predicted positive."
      },
      {
        "code": "fp += 1",
        "explanation": "Increments false positives."
      },
      {
        "code": "elif item.label == 1:",
        "explanation": "Checks the remaining actual positive."
      },
      {
        "code": "fn += 1",
        "explanation": "Increments false negatives."
      },
      {
        "code": "else:",
        "explanation": "Handles the remaining correct negative."
      },
      {
        "code": "tn += 1",
        "explanation": "Increments true negatives."
      }
    ],
    "interview": {
      "question": "When is a false negative counted?",
      "answer": "Gold is 1 but the prediction is 0."
    }
  },
  "step:50": {
    "title": "Count top-k hits and observed timings",
    "overview": "Score retrieval separately from the binary prediction. A case with relevant IDs is a ranking opportunity; record latency only when an actual value was supplied.",
    "lines": [
      {
        "code": "if item.relevant_ids:",
        "explanation": "Checks for known relevant items."
      },
      {
        "code": "rank_cases += 1",
        "explanation": "Counts a ranking-eligible case."
      },
      {
        "code": "hits += bool(set(item.relevant_ids) & set(guess.ranked_ids[:k]))",
        "explanation": "Adds one if top-k and gold IDs intersect."
      },
      {
        "code": "if guess.latency_ms is not None:",
        "explanation": "Checks for a supplied duration."
      },
      {
        "code": "durations.append(guess.latency_ms)",
        "explanation": "Collects the timing input."
      }
    ],
    "interview": {
      "question": "Does an abstention automatically remove a retrieval case?",
      "answer": "No, ranking eligibility depends on nonempty gold relevance IDs."
    }
  },
  "step:51": {
    "title": "Report counts and accuracy",
    "overview": "Return counts alongside calculated rates so downstream reports reveal the sample size and number of abstentions. Accuracy is conditional on cases that were actually answered.",
    "lines": [
      {
        "code": "return {",
        "explanation": "Begins the report dictionary."
      },
      {
        "code": "\"split\": split, \"samples\": len(selected), \"answered\": answered,",
        "explanation": "Stores split and sample counts."
      },
      {
        "code": "\"abstained\": len(selected) - answered,",
        "explanation": "Reports unanswered records."
      },
      {
        "code": "\"tp\": tp, \"fp\": fp, \"fn\": fn, \"tn\": tn,",
        "explanation": "Reports the four confusion counts."
      },
      {
        "code": "\"accuracy\": ratio(tp + tn, answered),",
        "explanation": "Divides correct answered guesses by answered count."
      }
    ],
    "interview": {
      "question": "What is the denominator of this accuracy?",
      "answer": "The number of answered examples."
    }
  },
  "step:52": {
    "title": "Calculate precision recall F1 and coverage",
    "overview": "Use reusable ratios to express precision, recall and F1 directly from the confusion counts. Coverage makes it visible when accuracy excludes a large share of cases.",
    "lines": [
      {
        "code": "\"precision\": ratio(tp, tp + fp),",
        "explanation": "Divides true positives by predicted positives."
      },
      {
        "code": "\"recall\": ratio(tp, tp + fn),",
        "explanation": "Divides true positives by actual answered positives."
      },
      {
        "code": "\"f1\": ratio(2 * tp, 2 * tp + fp + fn),",
        "explanation": "Calculates count-based F1."
      },
      {
        "code": "\"coverage\": ratio(answered, len(selected)),",
        "explanation": "Divides answered cases by all selected cases."
      }
    ],
    "interview": {
      "question": "How is F1 computed from the counts?",
      "answer": "2 TP divided by 2 TP plus FP plus FN."
    }
  },
  "step:53": {
    "title": "Calculate hit rate and latency percentiles",
    "overview": "Finish the report with the top-k cutoff, hit count, ranking denominator and the number of recorded durations. Percentiles use only supplied timing values, not total samples.",
    "lines": [
      {
        "code": "\"k\": k, \"hits\": hits, \"ranking_samples\": rank_cases,",
        "explanation": "Reports ranking cutoff and counts."
      },
      {
        "code": "\"hit_rate_at_k\": ratio(hits, rank_cases),",
        "explanation": "Divides hits by ranking-eligible cases."
      },
      {
        "code": "\"latency_samples\": len(durations),",
        "explanation": "Reports the count of supplied timings."
      },
      {
        "code": "\"p50_ms\": nearest_rank(durations, 50),",
        "explanation": "Calculates nearest-rank median percentile."
      },
      {
        "code": "\"p95_ms\": nearest_rank(durations, 95),",
        "explanation": "Calculates nearest-rank 95th percentile."
      },
      {
        "code": "}",
        "explanation": "Closes the report dictionary."
      }
    ],
    "interview": {
      "question": "What is the hit rate denominator?",
      "answer": "Cases with at least one known relevant item."
    }
  },
  "file:src/eval_metrics/cli.py": {
    "title": "Create src/eval_metrics/cli.py",
    "overview": "Before writing the next part of the evaluation utility, create this empty file so the explorer reflects the actual project structure.",
    "lines": [
      {
        "code": "touch src/eval_metrics/cli.py",
        "explanation": "Creates the empty file."
      }
    ],
    "interview": {
      "question": "Which command creates src/eval_metrics/cli.py before editing?",
      "answer": "touch src/eval_metrics/cli.py."
    }
  },
  "step:55": {
    "title": "Import command-line dependencies",
    "overview": "Build a small installed command around the existing loaders and metric calculator. Import only standard library command parsing and output tools plus our package functions.",
    "lines": [
      {
        "code": "\"\"\"CLI for versioned JSONL evaluation reports.\"\"\"",
        "explanation": "Describes CLI responsibilities."
      },
      {
        "code": "import argparse",
        "explanation": "Imports argument parsing."
      },
      {
        "code": "import json",
        "explanation": "Imports JSON rendering."
      },
      {
        "code": "import sys",
        "explanation": "Imports standard streams."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports local file paths."
      },
      {
        "code": "from .dataset import frozen_gold, predictions",
        "explanation": "Imports the validated data loaders."
      },
      {
        "code": "from .metrics import evaluate",
        "explanation": "Imports the metric evaluator."
      }
    ],
    "interview": {
      "question": "What does argparse do?",
      "answer": "Parses arguments supplied to a command-line program."
    }
  },
  "step:56": {
    "title": "Declare input paths and evaluation controls",
    "overview": "Use named command arguments so learners explicitly select a gold file, a manifest, prediction records and the partition they want to evaluate with a chosen cutoff.",
    "lines": [
      {
        "code": "def main() -> int:",
        "explanation": "Declares the CLI entry point."
      },
      {
        "code": "parser = argparse.ArgumentParser(description=\"Evaluate one frozen labeled split\")",
        "explanation": "Creates the parser and description."
      },
      {
        "code": "parser.add_argument(\"--gold\", type=Path, required=True)",
        "explanation": "Requires a gold file path."
      },
      {
        "code": "parser.add_argument(\"--manifest\", type=Path, required=True)",
        "explanation": "Requires a manifest file path."
      },
      {
        "code": "parser.add_argument(\"--predictions\", type=Path, required=True)",
        "explanation": "Requires a prediction file path."
      },
      {
        "code": "parser.add_argument(\"--split\", choices=(\"dev\", \"holdout\"), required=True)",
        "explanation": "Restricts split to named choices."
      },
      {
        "code": "parser.add_argument(\"--k\", type=int, default=2)",
        "explanation": "Defines an integer ranking cutoff."
      },
      {
        "code": "args = parser.parse_args()",
        "explanation": "Parses arguments into a namespace."
      }
    ],
    "interview": {
      "question": "Why require an explicit split?",
      "answer": "It avoids accidentally mixing development and holdout cases."
    }
  },
  "step:57": {
    "title": "Load score and report controlled errors",
    "overview": "Connect the three previously authored components in order: verify labels, validate predictions, then evaluate the chosen split. Return a nonzero exit code for invalid input.",
    "lines": [
      {
        "code": "try:",
        "explanation": "Opens the guarded execution block."
      },
      {
        "code": "version, gold = frozen_gold(args.gold, args.manifest)",
        "explanation": "Loads the verified gold dataset."
      },
      {
        "code": "predicted = predictions(args.predictions, version)",
        "explanation": "Loads version-matched predictions."
      },
      {
        "code": "report = evaluate(gold, predicted, args.split, args.k)",
        "explanation": "Calculates metrics on one split."
      },
      {
        "code": "except (ValueError, OSError, KeyError) as error:",
        "explanation": "Catches input and file failures."
      },
      {
        "code": "print(f\"ERROR: {error}\", file=sys.stderr)",
        "explanation": "Prints the error to stderr."
      },
      {
        "code": "return 1",
        "explanation": "Returns failure exit status."
      }
    ],
    "interview": {
      "question": "What should happen on a missing prediction ID?",
      "answer": "The command prints an error and exits nonzero."
    }
  },
  "step:58": {
    "title": "Emit the actual report as JSON",
    "overview": "Once validation and scoring succeed, render a readable JSON object with the dataset version and metric values. Return zero so calling scripts can recognize success.",
    "lines": [
      {
        "code": "print(json.dumps({\"dataset_version\": version, **report}, indent=2))",
        "explanation": "Prints the versioned report as formatted JSON."
      },
      {
        "code": "return 0",
        "explanation": "Returns a successful exit code."
      },
      {
        "code": "if __name__ == \"__main__\":",
        "explanation": "Checks whether Python runs this module directly."
      },
      {
        "code": "raise SystemExit(main())",
        "explanation": "Exits with the CLI's returned status."
      }
    ],
    "interview": {
      "question": "What does None become in JSON output?",
      "answer": "null, which denotes an undefined or missing value."
    }
  },
  "file:tests/test_metrics.py": {
    "title": "Create tests/test_metrics.py",
    "overview": "Before writing the next part of the evaluation utility, create this empty file so the explorer reflects the actual project structure.",
    "lines": [
      {
        "code": "touch tests/test_metrics.py",
        "explanation": "Creates the empty file."
      }
    ],
    "interview": {
      "question": "Which command creates tests/test_metrics.py before editing?",
      "answer": "touch tests/test_metrics.py."
    }
  },
  "step:60": {
    "title": "Prepare reusable test dependencies",
    "overview": "Tests should run independently of the current directory. Import the installed utility and use the file location to find the fixed companion fixtures reliably.",
    "lines": [
      {
        "code": "import json",
        "explanation": "Imports JSON for malformed input fixtures."
      },
      {
        "code": "from pathlib import Path",
        "explanation": "Imports filesystem paths."
      },
      {
        "code": "import pytest",
        "explanation": "Imports pytest test helpers."
      },
      {
        "code": "from eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions",
        "explanation": "Imports loader contracts and functions."
      },
      {
        "code": "from eval_metrics.metrics import evaluate, nearest_rank, ratio",
        "explanation": "Imports formulas and evaluator."
      },
      {
        "code": "FIX = Path(__file__).resolve().parents[1] / \"fixtures\"",
        "explanation": "Resolves the fixed fixture folder."
      }
    ],
    "interview": {
      "question": "Why resolve fixtures relative to the test file?",
      "answer": "Tests remain runnable from another working directory."
    }
  },
  "step:61": {
    "title": "Load frozen fixtures for tests",
    "overview": "Use a short helper to load the same committed gold records and manifest before each relevant check. This keeps tests focused on behavior rather than setup.",
    "lines": [
      {
        "code": "def load():",
        "explanation": "Defines shared fixture loader."
      },
      {
        "code": "return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")",
        "explanation": "Loads the labels and verifies their digest."
      }
    ],
    "interview": {
      "question": "What does the load helper return?",
      "answer": "The frozen dataset version and gold record index."
    }
  },
  "step:62": {
    "title": "Hand-check the confusion matrix",
    "overview": "Compare the four computed counts with the expected one of each classification outcome. Then check all four binary rates and full coverage against exact hand calculations.",
    "lines": [
      {
        "code": "def test_hand_calculated():",
        "explanation": "Defines the hand-calculated regression test."
      },
      {
        "code": "version, gold = load()",
        "explanation": "Loads versioned gold records."
      },
      {
        "code": "p = predictions(FIX / \"dev-predictions.jsonl\", version)",
        "explanation": "Loads matching development guesses."
      },
      {
        "code": "r = evaluate(gold, p, \"dev\", 2)",
        "explanation": "Evaluates development at cutoff two."
      },
      {
        "code": "assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]",
        "explanation": "Checks all four expected confusion counts."
      },
      {
        "code": "assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))",
        "explanation": "Checks the four rates equal one-half."
      },
      {
        "code": "assert r[\"coverage\"] == 1",
        "explanation": "Checks that all samples were answered."
      }
    ],
    "interview": {
      "question": "What are the four confusion counts here?",
      "answer": "TP, FP, FN and TN are each 1."
    }
  },
  "step:63": {
    "title": "Hand-check retrieval and latency",
    "overview": "Verify the two relevant items found within the top two across three eligible cases. Independently verify four timing inputs and both nearest-rank latency values.",
    "lines": [
      {
        "code": "assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)",
        "explanation": "Checks two hits, three eligible cases and their ratio."
      },
      {
        "code": "assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)",
        "explanation": "Checks timing count and both percentiles."
      }
    ],
    "interview": {
      "question": "What is the example Hit Rate@2?",
      "answer": "Two divided by three ranking-eligible samples."
    }
  },
  "step:64": {
    "title": "Test abstention and undefined class rates",
    "overview": "Score the separate holdout fixture without changing any labels. One correct answer and one abstention produce perfect conditional accuracy but only one-half coverage.",
    "lines": [
      {
        "code": "def test_holdout_abstention():",
        "explanation": "Defines the holdout test."
      },
      {
        "code": "version, gold = load()",
        "explanation": "Loads valid labels."
      },
      {
        "code": "r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),",
        "explanation": "Loads the separate holdout predictions."
      },
      {
        "code": "\"holdout\", 2)",
        "explanation": "Selects holdout and top-two settings."
      },
      {
        "code": "assert r[\"samples\"] == 2 and r[\"answered\"] == 1",
        "explanation": "Checks total and answered counts."
      },
      {
        "code": "assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1",
        "explanation": "Checks coverage and conditional accuracy."
      },
      {
        "code": "assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None",
        "explanation": "Checks undefined class metrics."
      },
      {
        "code": "assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1",
        "explanation": "Checks no retrieval hit and one timing."
      }
    ],
    "interview": {
      "question": "Why can accuracy equal one while coverage equals one-half?",
      "answer": "Only the single answered case enters accuracy."
    }
  },
  "step:65": {
    "title": "Test empty denominators",
    "overview": "Exercise the formulas with no cases so there is no evidence for any rate or percentile. Also distinguish a valid zero ratio from an undefined denominator.",
    "lines": [
      {
        "code": "def test_empty_metrics():",
        "explanation": "Defines the empty-metrics test."
      },
      {
        "code": "r = evaluate({}, {}, \"dev\", 1)",
        "explanation": "Evaluates empty case mappings."
      },
      {
        "code": "assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",",
        "explanation": "Starts checking all rate values are None."
      },
      {
        "code": "\"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))",
        "explanation": "Includes coverage, retrieval and latency checks."
      },
      {
        "code": "assert ratio(0, 3) == 0 and ratio(0, 0) is None",
        "explanation": "Distinguishes defined zero and undefined ratio."
      }
    ],
    "interview": {
      "question": "Is zero divided by zero a zero score?",
      "answer": "No, it is undefined."
    }
  },
  "step:66": {
    "title": "Test the ranking cutoff",
    "overview": "Use the frozen development records again and vary only the retrieval cutoff. Increasing k includes more positions and must produce the expected number of eligible hits.",
    "lines": [
      {
        "code": "def test_misses_and_k():",
        "explanation": "Defines the ranking cutoff test."
      },
      {
        "code": "v, g = load()",
        "explanation": "Loads the frozen labels."
      },
      {
        "code": "p = predictions(FIX / \"dev-predictions.jsonl\", v)",
        "explanation": "Loads the development predictions."
      },
      {
        "code": "assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1",
        "explanation": "Checks exactly one first-position hit."
      },
      {
        "code": "assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3",
        "explanation": "Checks all three hit within three positions."
      }
    ],
    "interview": {
      "question": "How many example hits occur at k equals three?",
      "answer": "All three ranking-eligible cases have a hit."
    }
  },
  "step:67": {
    "title": "Reject invalid top-k inputs",
    "overview": "Parameterize the validation check with four invalid cutoffs, including a Boolean. Each should fail independently rather than producing an ambiguous or meaningless ranking score.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"k\", [0, -1, True, 2.5])",
        "explanation": "Enumerates invalid cutoff cases."
      },
      {
        "code": "def test_invalid_k(k):",
        "explanation": "Defines the parameterized test."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"positive integer\"):",
        "explanation": "Expect a targeted ValueError."
      },
      {
        "code": "evaluate({}, {}, \"dev\", k)",
        "explanation": "Calls the evaluator using the invalid cutoff."
      }
    ],
    "interview": {
      "question": "Why test True as a cutoff?",
      "answer": "Boolean is not an accepted integer cutoff."
    }
  },
  "step:68": {
    "title": "Reject cross-split and missing cases",
    "overview": "Try evaluating development guesses against holdout labels, then remove one valid development prediction. Both mistakes must stop scoring instead of silently changing the evaluation population.",
    "lines": [
      {
        "code": "def test_split_and_missing_ids():",
        "explanation": "Defines the split and ID mismatch test."
      },
      {
        "code": "v, g = load()",
        "explanation": "Loads the labels."
      },
      {
        "code": "p = predictions(FIX / \"dev-predictions.jsonl\", v)",
        "explanation": "Loads development predictions."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"unexpected\"):",
        "explanation": "Expects an unexpected-ID error."
      },
      {
        "code": "evaluate(g, p, \"holdout\", 1)",
        "explanation": "Requests the wrong partition."
      },
      {
        "code": "p.pop(\"d1\")",
        "explanation": "Removes one required case."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"missing=.*d1\"):",
        "explanation": "Expects an error naming d1."
      },
      {
        "code": "evaluate(g, p, \"dev\", 1)",
        "explanation": "Requests the appropriate partition with incomplete predictions."
      }
    ],
    "interview": {
      "question": "What should a missing case trigger?",
      "answer": "A prediction ID mismatch error."
    }
  },
  "step:69": {
    "title": "Reject duplicate prediction IDs",
    "overview": "Write a temporary file containing the development predictions twice. The loader must reject duplicate identifiers, preventing a repeated row from overwriting the original result.",
    "lines": [
      {
        "code": "def test_duplicate_prediction(tmp_path):",
        "explanation": "Defines a duplicate-ID test."
      },
      {
        "code": "source = FIX / \"dev-predictions.jsonl\"",
        "explanation": "Locates the fixed predictions."
      },
      {
        "code": "path = tmp_path / \"p.jsonl\"",
        "explanation": "Chooses a temporary output path."
      },
      {
        "code": "path.write_text(source.read_text() + source.read_text())",
        "explanation": "Writes the same rows twice."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"duplicate sample ID\"):",
        "explanation": "Expects a duplicate-ID validation error."
      },
      {
        "code": "predictions(path, \"fixture-v1\")",
        "explanation": "Loads the invalid prediction file."
      }
    ],
    "interview": {
      "question": "Why use a temporary path here?",
      "answer": "The test must not modify the committed fixture."
    }
  },
  "step:70": {
    "title": "Reject mismatched versions",
    "overview": "Pass an intentionally wrong dataset version to the prediction loader. This validates the version boundary without changing the independently committed gold dataset or prediction rows.",
    "lines": [
      {
        "code": "def test_bad_version():",
        "explanation": "Defines wrong-version test."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"version mismatch\"):",
        "explanation": "Expects a version mismatch."
      },
      {
        "code": "predictions(FIX / \"dev-predictions.jsonl\", \"wrong\")",
        "explanation": "Loads predictions with an incompatible version."
      }
    ],
    "interview": {
      "question": "Which version must prediction rows match?",
      "answer": "The version declared in the gold manifest."
    }
  },
  "step:71": {
    "title": "Detect mutated gold bytes",
    "overview": "Create a temporary copy of the gold file with an added newline, then use the original manifest. Even this tiny byte change must break fingerprint verification.",
    "lines": [
      {
        "code": "def test_frozen_hash(tmp_path):",
        "explanation": "Defines the integrity test."
      },
      {
        "code": "gold = tmp_path / \"gold.jsonl\"",
        "explanation": "Chooses a temporary gold path."
      },
      {
        "code": "gold.write_bytes((FIX / \"gold.jsonl\").read_bytes() + b\"\\n\")",
        "explanation": "Copies original bytes plus a newline."
      },
      {
        "code": "with pytest.raises(ValueError, match=\"hash mismatch\"):",
        "explanation": "Expects a fingerprint mismatch."
      },
      {
        "code": "frozen_gold(gold, FIX / \"manifest.json\")",
        "explanation": "Attempts to load with the original manifest."
      }
    ],
    "interview": {
      "question": "Why should one added newline fail the digest check?",
      "answer": "The digest identifies exact file bytes, not only interpreted values."
    }
  },
  "step:72": {
    "title": "Construct a duplicate gold fixture",
    "overview": "Prepare another temporary dataset where the first holdout identifier repeats a development identifier. Give this altered test dataset its own matching manifest so uniqueness is tested directly.",
    "lines": [
      {
        "code": "def test_duplicate_gold_across_splits(tmp_path):",
        "explanation": "Defines the cross-split duplicate test."
      },
      {
        "code": "import hashlib",
        "explanation": "Imports SHA-256 support."
      },
      {
        "code": "gold = tmp_path / \"gold.jsonl\"",
        "explanation": "Chooses temporary gold data path."
      },
      {
        "code": "data = (FIX / \"gold.jsonl\").read_text().replace('\"h1\"', '\"d1\"')",
        "explanation": "Changes a holdout ID to a development ID."
      },
      {
        "code": "gold.write_text(data)",
        "explanation": "Writes the altered labels."
      },
      {
        "code": "manifest = tmp_path / \"manifest.json\"",
        "explanation": "Chooses a temporary manifest path."
      },
      {
        "code": "manifest.write_text(json.dumps({\"version\": \"v2\", \"sha256\":",
        "explanation": "Sets a distinct test version."
      },
      {
        "code": "hashlib.sha256(gold.read_bytes()).hexdigest()}))",
        "explanation": "Computes its matching test digest."
      }
    ],
    "interview": {
      "question": "Why calculate a valid digest for this invalid test fixture?",
      "answer": "It reaches ID validation instead of stopping at the hash check."
    }
  },
  "step:73": {
    "title": "Prove global gold ID uniqueness",
    "overview": "Load the altered test dataset using its matching manifest. The expected failure now comes from seeing the same ID across the development and holdout partitions.",
    "lines": [
      {
        "code": "with pytest.raises(ValueError, match=\"duplicate sample ID\"):",
        "explanation": "Expects a duplicate sample error."
      },
      {
        "code": "frozen_gold(gold, manifest)",
        "explanation": "Loads the intentionally duplicated gold records."
      }
    ],
    "interview": {
      "question": "Which loader rejects overlapping case IDs?",
      "answer": "frozen_gold, using the shared keyed index."
    }
  },
  "step:74": {
    "title": "List malformed prediction scenarios",
    "overview": "Create a set of bad input variants for the prediction loader. Each represents a separate contract violation involving a label, ranking list, duration or identifier.",
    "lines": [
      {
        "code": "@pytest.mark.parametrize(\"field,value\", [",
        "explanation": "Starts parameterized field-value pairs."
      },
      {
        "code": "(\"label\", True), (\"label\", 2), (\"ranked_ids\", [\"a\", \"a\"]),",
        "explanation": "Lists invalid label and ranking cases."
      },
      {
        "code": "(\"latency_ms\", -1), (\"latency_ms\", float(\"nan\")), (\"sample_id\", \"\"),",
        "explanation": "Lists negative, NaN and blank-ID cases."
      },
      {
        "code": "])",
        "explanation": "Closes the parameterization."
      }
    ],
    "interview": {
      "question": "Why reject nonfinite timing values?",
      "answer": "They cannot represent a valid observed duration."
    }
  },
  "step:75": {
    "title": "Check malformed input failures",
    "overview": "Modify one field in a copied prediction row and write it under a temporary path. Verify every malformed value fails validation without changing original fixtures.",
    "lines": [
      {
        "code": "def test_invalid_prediction_fields(tmp_path, field, value):",
        "explanation": "Defines a test receiving field and value."
      },
      {
        "code": "row = json.loads((FIX / \"dev-predictions.jsonl\").read_text().splitlines()[0])",
        "explanation": "Decodes the first valid fixture record."
      },
      {
        "code": "row[field] = value",
        "explanation": "Replaces the selected field."
      },
      {
        "code": "path = tmp_path / \"p.jsonl\"",
        "explanation": "Selects a temporary prediction file."
      },
      {
        "code": "path.write_text(json.dumps(row) + \"\\n\")",
        "explanation": "Writes the modified JSONL row."
      },
      {
        "code": "with pytest.raises(ValueError):",
        "explanation": "Expects a validation error."
      },
      {
        "code": "predictions(path, \"fixture-v1\")",
        "explanation": "Calls the real prediction loader."
      }
    ],
    "interview": {
      "question": "How do parameterized tests isolate field errors?",
      "answer": "They change one field at a time in a valid record."
    }
  },
  "step:76": {
    "title": "Check nearest-rank boundaries",
    "overview": "Check the exact expected median and 95th percentile for an unsorted sequence, then test empty inputs and an invalid percentile boundary using the actual metric helper.",
    "lines": [
      {
        "code": "def test_nearest_rank():",
        "explanation": "Defines percentile boundary test."
      },
      {
        "code": "assert nearest_rank([40, 20, 10, 30], 50) == 20",
        "explanation": "Checks the rank-two value for p50."
      },
      {
        "code": "assert nearest_rank([40, 20, 10, 30], 95) == 40",
        "explanation": "Checks the rank-four value for p95."
      },
      {
        "code": "assert nearest_rank([], 95) is None",
        "explanation": "Checks empty timing values return None."
      },
      {
        "code": "with pytest.raises(ValueError):",
        "explanation": "Expects an invalid-percentile error."
      },
      {
        "code": "nearest_rank([1], 0)",
        "explanation": "Calls the helper with percentile zero."
      }
    ],
    "interview": {
      "question": "Why sort the latency list in the percentile helper?",
      "answer": "Percentile ranks refer to ordered values."
    }
  },
  "step:77": {
    "title": "Inspect the completed file list",
    "overview": "Inspect the files we created before installing the package. Each source file, fixed input and test belongs to this project and has a distinct role.",
    "lines": [
      {
        "code": "find src fixtures tests -type f",
        "explanation": "Lists authored files before Python execution."
      }
    ],
    "interview": {
      "question": "What does find list here?",
      "answer": "Files beneath the selected directories."
    }
  },
  "step:78": {
    "title": "List the project root",
    "overview": "List the project root to confirm the configuration and three working folders are present before the dependency manager creates an isolated Python environment.",
    "lines": [
      {
        "code": "ls",
        "explanation": "Lists the current directory contents."
      }
    ],
    "interview": {
      "question": "Why use ls after creating files?",
      "answer": "It checks which files and directories exist."
    }
  },
  "step:79": {
    "title": "Generate the dependency lock",
    "overview": "Resolve the test dependencies and save the lockfile. This records exact versions and package artifact hashes for reproducible installation with the selected Python version.",
    "lines": [
      {
        "code": "uv lock --python 3.12",
        "explanation": "Resolves and locks the dependency graph."
      }
    ],
    "interview": {
      "question": "Why commit uv.lock?",
      "answer": "It pins the resolved dependencies for later installations."
    }
  },
  "step:80": {
    "title": "Install the locked environment",
    "overview": "Create the isolated environment and install our package using the verified dependency lock. The installed console script now points to the CLI implementation.",
    "lines": [
      {
        "code": "uv sync --locked --python 3.12",
        "explanation": "Installs the locked package and test dependencies."
      }
    ],
    "interview": {
      "question": "What does --locked ensure during sync?",
      "answer": "The dependency lock must already match the project."
    }
  },
  "step:81": {
    "title": "Run the four-case development calculator",
    "overview": "Run the actual installed calculator with the independent development predictions and fixed gold dataset. Compare the emitted counts, formulas and timing-input percentiles against the hand calculation.",
    "lines": [
      {
        "code": "uv run --locked eval-metrics --gold fixtures/gold.jsonl --manifest fixtures/manifest.json --predictions fixtures/dev-predictions.jsonl --split dev --k 2",
        "explanation": "Runs the installed evaluator against the selected fixture."
      }
    ],
    "interview": {
      "question": "How many false positives were observed in the development fixture?",
      "answer": "One, at sample d3."
    }
  },
  "step:82": {
    "title": "Run the held-out abstention example",
    "overview": "Use the separately authored holdout predictions to demonstrate coverage and undefined metrics. This tiny synthetic example is not a model comparison or holdout tuning result.",
    "lines": [
      {
        "code": "uv run --locked eval-metrics --gold fixtures/gold.jsonl --manifest fixtures/manifest.json --predictions fixtures/holdout-predictions.jsonl --split holdout --k 2",
        "explanation": "Runs the installed evaluator against the selected fixture."
      }
    ],
    "interview": {
      "question": "What is coverage for two samples with one abstention?",
      "answer": "One answered out of two, or 50 percent."
    }
  },
  "step:83": {
    "title": "Reject predictions for the wrong split",
    "overview": "Deliberately pass the development prediction file while selecting holdout. The real command refuses the mismatched case IDs rather than scoring an incorrect population.",
    "lines": [
      {
        "code": "uv run --locked eval-metrics --gold fixtures/gold.jsonl --manifest fixtures/manifest.json --predictions fixtures/dev-predictions.jsonl --split holdout --k 2",
        "explanation": "Runs the installed evaluator against the selected fixture."
      }
    ],
    "interview": {
      "question": "Should the CLI return metrics for wrong-split predictions?",
      "answer": "No, it exits with an ID mismatch error."
    }
  },
  "step:84": {
    "title": "Run actual automated tests",
    "overview": "Run the complete suite to verify arithmetic, undefined metrics, ranking cutoffs, data version, frozen fingerprint, split boundaries, ID matching and malformed inputs in Python.",
    "lines": [
      {
        "code": "uv run --locked pytest -q",
        "explanation": "Executes the real test suite."
      }
    ],
    "interview": {
      "question": "What does a passing pytest check prove here?",
      "answer": "The implemented behavior matches its explicit test assertions."
    }
  },
  "intro": {
    "title": "Introduction — evaluation dataset and metrics calculator",
    "intro": "Build a reusable offline evaluator that compares frozen gold labels with independent predictions by stable IDs. Compute confusion counts, explicit metrics, coverage, Hit Rate@k and nearest-rank latency summaries. Never invent measurements or treat abstention as a missing record.",
    "sections": [
      {
        "title": "What you will build",
        "text": "Build a reusable offline evaluator that compares frozen gold labels with independent predictions by stable IDs. Compute confusion counts, explicit metrics, coverage, Hit Rate@k and nearest-rank latency summaries. Never invent measurements or treat abstention as a missing record."
      },
      {
        "title": "Before starting",
        "text": "Complete D01-M21 (Python packaging, uv and pytest) and D01-M22 (typed records and JSON). Use Python 3.12 with Bash and uv. No model, credentials, paid calls or production benchmark. Timing input is a scripted fixture; the web simulator is static and actual Python execution is separate."
      },
      {
        "title": "Learning roadmap",
        "text": "Create a reproducible Python package. → Freeze independently authored JSONL gold labels and reserve holdout IDs. → Validate prediction records and match the selected partition. → Calculate classification metrics, coverage, top-k hits and latency percentiles. → Run the CLI and test both valid and rejected inputs."
      }
    ],
    "interview": {
      "question": "Why freeze labels before evaluating?",
      "answer": "To prevent changing the chosen answers after seeing system predictions."
    }
  },
  "step:85": {
    "title": "Your finished evaluation calculator",
    "overview": "Review the actual output of two controlled fixture evaluations and one rejected input. Counts and metrics are calculated locally; scripted timings are not runtime measurements.",
    "lines": [],
    "interview": {
      "question": "What does the final report establish?",
      "answer": "Correct deterministic scoring of the supplied synthetic cases, not a model's actual performance."
    }
  },
  "step:86": {
    "title": "Learning and confidence checklist",
    "overview": "Check only the skills that you can reproduce yourself, from separating gold labels and predictions to interpreting denominators and enforcing dataset boundaries with tests.",
    "lines": [],
    "interview": {
      "question": "Why should a learner interpret accuracy alongside coverage?",
      "answer": "High accuracy on answered cases can hide many unanswered samples."
    },
    "review": true
  }
};
