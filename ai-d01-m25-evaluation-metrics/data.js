globalThis.MINI_PROJECT={
  "title": "Evaluation Dataset and Metrics Calculator",
  "projectId": "ai-d01-m25-evaluation-metrics",
  "stack": [
    "Python 3.12",
    "JSONL",
    "uv",
    "pytest"
  ],
  "files": [
    "pyproject.toml",
    "src/eval_metrics/__init__.py",
    "fixtures/gold.jsonl",
    "fixtures/manifest.json",
    "fixtures/dev-predictions.jsonl",
    "fixtures/holdout-predictions.jsonl",
    "src/eval_metrics/dataset.py",
    "src/eval_metrics/metrics.py",
    "src/eval_metrics/cli.py",
    "tests/test_metrics.py"
  ],
  "steps": [
    {
      "id": 1,
      "title": "Locate the repository",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate the repository",
      "mentor": [
        "Start in the cloned repository to keep the new lesson separate from the existing projects and to make relative paths predictable."
      ],
      "check": "What does pwd print?",
      "links": [],
      "command": "pwd",
      "output": "Expected: path to the Mini-Projects repository.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create the project directory",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the project directory",
      "mentor": [
        "Create a dedicated source directory for this lesson so its package, fixtures and tests remain independent of the already completed agent projects."
      ],
      "check": "Why use a separate project directory?",
      "links": [],
      "command": "mkdir -p ai-d01-m25-evaluation-metrics/project",
      "output": "Expected: directory created; no output.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the project",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the project",
      "mentor": [
        "Move into the newly created directory before creating files so the shell commands in this lesson act only on this evaluation project."
      ],
      "check": "What does cd change?",
      "links": [],
      "command": "cd ai-d01-m25-evaluation-metrics/project",
      "output": "Expected: current directory is ai-d01-m25-evaluation-metrics/project.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Confirm Python",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Confirm Python",
      "mentor": [
        "The project uses standard Python typed records and formulas, so confirm the same Python version as the earlier modular package before proceeding."
      ],
      "check": "Which Python version is used here?",
      "links": [],
      "command": "python --version",
      "output": "Verified: Python 3.12.16",
      "focus": null,
      "eventId": "step:4"
    },
    {
      "id": 5,
      "title": "Confirm uv",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Confirm uv",
      "mentor": [
        "Use uv to install a reproducible package and test environment, as learned in D01-M21, instead of modifying the shared Python installation."
      ],
      "check": "What does uv manage in this lesson?",
      "links": [],
      "command": "uv --version",
      "output": "Verified: uv 0.13.15",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create the source package folder",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the source package folder",
      "mentor": [
        "Use the familiar src layout to keep importable Python code separate from authored fixtures, tests and the package configuration at the project root."
      ],
      "check": "Why put packages under src?",
      "links": [],
      "command": "mkdir -p src/eval_metrics",
      "output": "Expected: directory created.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create the fixture folder",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the fixture folder",
      "mentor": [
        "Keep gold labels and predictions in separate local files; a fixture is small controlled data whose correct result can be checked by hand."
      ],
      "check": "Why put sample data in fixtures?",
      "links": [],
      "command": "mkdir -p fixtures",
      "output": "Expected: directory created.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Create the test folder",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the test folder",
      "mentor": [
        "Set aside a tests directory so automated checks can compare actual results against expected arithmetic without mixing validation code with the package implementation."
      ],
      "check": "Why separate tests from source?",
      "links": [],
      "command": "mkdir -p tests",
      "output": "Expected: directory created.",
      "focus": null,
      "eventId": "step:8"
    },
    {
      "id": 9,
      "title": "Create pyproject.toml",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create pyproject.toml",
      "mentor": [
        "Before writing the next part of the evaluation utility, create this empty file so the explorer reflects the actual project structure."
      ],
      "check": "Which command creates pyproject.toml before editing?",
      "links": [],
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created.",
      "focus": null,
      "eventId": "file:pyproject.toml"
    },
    {
      "id": 10,
      "title": "Pin the package builder",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Pin the package builder",
      "mentor": [
        "Start by selecting the same setuptools package builder previously learned in D01-M21. Pinning its version makes the build instructions reproducible across machines."
      ],
      "check": "What is a build backend?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Describe the package",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"evaluation-metrics\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n",
      "highlight": [
        [
          5,
          9
        ]
      ],
      "goal": "Describe the package",
      "mentor": [
        "The builder now has a named package and a supported Python range. The calculator needs only standard Python libraries at runtime."
      ],
      "check": "Why is dependencies empty?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 12,
      "title": "Expose the command",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"evaluation-metrics\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n[project.scripts]\neval-metrics = \"eval_metrics.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n",
      "highlight": [
        [
          11,
          15
        ]
      ],
      "goal": "Expose the command",
      "mentor": [
        "Expose a console command users can run after installation, then describe where setuptools should look for the actual importable source package."
      ],
      "check": "What function runs when eval-metrics is invoked?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Pin the test runner",
      "phase": "Package foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"evaluation-metrics\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n[project.scripts]\neval-metrics = \"eval_metrics.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          17,
          18
        ]
      ],
      "goal": "Pin the test runner",
      "mentor": [
        "Add pytest as a development dependency so the evaluation formulas can be checked automatically while keeping the runtime free from third-party packages."
      ],
      "check": "Why keep pytest as a development dependency?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 14,
      "title": "Create src/eval_metrics/__init__.py",
      "phase": "Package foundations",
      "path": "src/eval_metrics/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/eval_metrics/__init__.py",
      "mentor": [
        "Before writing the next part of the evaluation utility, create this empty file so the explorer reflects the actual project structure."
      ],
      "check": "Which command creates src/eval_metrics/__init__.py before editing?",
      "links": [],
      "command": "touch src/eval_metrics/__init__.py",
      "output": "Expected: empty src/eval_metrics/__init__.py created.",
      "focus": null,
      "eventId": "file:src/eval_metrics/__init__.py"
    },
    {
      "id": 15,
      "title": "Publish the interface version",
      "phase": "Package foundations",
      "path": "src/eval_metrics/__init__.py",
      "snapshot": "\"\"\"Versioned offline evaluation contracts.\"\"\"\n__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          2
        ]
      ],
      "goal": "Publish the interface version",
      "mentor": [
        "Make the package importable and expose its version so later mini-projects can explicitly reuse the calculator instead of copying its metric formulas."
      ],
      "check": "What is the package interface version?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:15"
    },
    {
      "id": 16,
      "title": "Inspect the package configuration",
      "phase": "Package foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the package configuration",
      "mentor": [
        "Read the actual completed configuration before installation to connect the package metadata, command definition and development dependency to the file we just created."
      ],
      "check": "What does cat display?",
      "links": [],
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"evaluation-metrics\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n[project.scripts]\neval-metrics = \"eval_metrics.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]",
      "focus": null,
      "eventId": "step:16"
    },
    {
      "id": 17,
      "title": "Create fixtures/gold.jsonl",
      "phase": "Freeze the dataset",
      "path": "fixtures/gold.jsonl",
      "snapshot": "",
      "highlight": [],
      "goal": "Create fixtures/gold.jsonl",
      "mentor": [
        "Before writing the next part of the evaluation utility, create this empty file so the explorer reflects the actual project structure."
      ],
      "check": "Which command creates fixtures/gold.jsonl before editing?",
      "links": [],
      "command": "touch fixtures/gold.jsonl",
      "output": "Expected: empty fixtures/gold.jsonl created.",
      "focus": null,
      "eventId": "file:fixtures/gold.jsonl"
    },
    {
      "id": 18,
      "title": "Author four development labels",
      "phase": "Freeze the dataset",
      "path": "fixtures/gold.jsonl",
      "snapshot": "{\"sample_id\":\"d1\",\"split\":\"dev\",\"label\":1,\"relevant_ids\":[\"a\"]}\n{\"sample_id\":\"d2\",\"split\":\"dev\",\"label\":1,\"relevant_ids\":[\"b\"]}\n{\"sample_id\":\"d3\",\"split\":\"dev\",\"label\":0,\"relevant_ids\":[]}\n{\"sample_id\":\"d4\",\"split\":\"dev\",\"label\":0,\"relevant_ids\":[\"c\"]}\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Author four development labels",
      "mentor": [
        "Gold labels are correct answers written before tuning. These four controlled development cases provide two positives and two negatives for a hand-checkable confusion matrix."
      ],
      "check": "What makes a gold label different from a prediction?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:18"
    },
    {
      "id": 19,
      "title": "Reserve independent holdout IDs",
      "phase": "Freeze the dataset",
      "path": "fixtures/gold.jsonl",
      "snapshot": "{\"sample_id\":\"d1\",\"split\":\"dev\",\"label\":1,\"relevant_ids\":[\"a\"]}\n{\"sample_id\":\"d2\",\"split\":\"dev\",\"label\":1,\"relevant_ids\":[\"b\"]}\n{\"sample_id\":\"d3\",\"split\":\"dev\",\"label\":0,\"relevant_ids\":[]}\n{\"sample_id\":\"d4\",\"split\":\"dev\",\"label\":0,\"relevant_ids\":[\"c\"]}\n{\"sample_id\":\"h1\",\"split\":\"holdout\",\"label\":1,\"relevant_ids\":[\"x\"]}\n{\"sample_id\":\"h2\",\"split\":\"holdout\",\"label\":0,\"relevant_ids\":[]}\n",
      "highlight": [
        [
          5,
          6
        ]
      ],
      "goal": "Reserve independent holdout IDs",
      "mentor": [
        "Add two separate holdout examples with unique IDs, so later measurement uses cases distinct from those available during the development and tuning process."
      ],
      "check": "Why keep development and holdout IDs disjoint?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Create fixtures/manifest.json",
      "phase": "Freeze the dataset",
      "path": "fixtures/manifest.json",
      "snapshot": "",
      "highlight": [],
      "goal": "Create fixtures/manifest.json",
      "mentor": [
        "Before writing the next part of the evaluation utility, create this empty file so the explorer reflects the actual project structure."
      ],
      "check": "Which command creates fixtures/manifest.json before editing?",
      "links": [],
      "command": "touch fixtures/manifest.json",
      "output": "Expected: empty fixtures/manifest.json created.",
      "focus": null,
      "eventId": "file:fixtures/manifest.json"
    },
    {
      "id": 21,
      "title": "Freeze the gold dataset",
      "phase": "Freeze the dataset",
      "path": "fixtures/manifest.json",
      "snapshot": "{\n  \"version\": \"fixture-v1\",\n  \"sha256\": \"ebf04ab64a33c18eddb34cd4c79cb0453d3dadea9b18847e6e7108535607c71b\"\n}\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Freeze the gold dataset",
      "mentor": [
        "Store the version and SHA-256 fingerprint of the exact gold bytes. The loader will compare that digest before scoring to detect accidental label edits."
      ],
      "check": "What does the gold hash detect?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Create fixtures/dev-predictions.jsonl",
      "phase": "Freeze the dataset",
      "path": "fixtures/dev-predictions.jsonl",
      "snapshot": "",
      "highlight": [],
      "goal": "Create fixtures/dev-predictions.jsonl",
      "mentor": [
        "Before writing the next part of the evaluation utility, create this empty file so the explorer reflects the actual project structure."
      ],
      "check": "Which command creates fixtures/dev-predictions.jsonl before editing?",
      "links": [],
      "command": "touch fixtures/dev-predictions.jsonl",
      "output": "Expected: empty fixtures/dev-predictions.jsonl created.",
      "focus": null,
      "eventId": "file:fixtures/dev-predictions.jsonl"
    },
    {
      "id": 23,
      "title": "Record independent development predictions",
      "phase": "Freeze the dataset",
      "path": "fixtures/dev-predictions.jsonl",
      "snapshot": "{\"dataset_version\":\"fixture-v1\",\"sample_id\":\"d1\",\"label\":1,\"ranked_ids\":[\"a\"],\"latency_ms\":10}\n{\"dataset_version\":\"fixture-v1\",\"sample_id\":\"d2\",\"label\":0,\"ranked_ids\":[\"z\",\"y\",\"b\"],\"latency_ms\":20}\n{\"dataset_version\":\"fixture-v1\",\"sample_id\":\"d3\",\"label\":1,\"ranked_ids\":[],\"latency_ms\":30}\n{\"dataset_version\":\"fixture-v1\",\"sample_id\":\"d4\",\"label\":0,\"ranked_ids\":[\"z\",\"c\"],\"latency_ms\":40}\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Record independent development predictions",
      "mentor": [
        "Predictions are distinct from gold labels and include their stable IDs, ranked results and scripted timing inputs. The four guesses create one of each outcome."
      ],
      "check": "Which case is a false positive?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Create fixtures/holdout-predictions.jsonl",
      "phase": "Freeze the dataset",
      "path": "fixtures/holdout-predictions.jsonl",
      "snapshot": "",
      "highlight": [],
      "goal": "Create fixtures/holdout-predictions.jsonl",
      "mentor": [
        "Before writing the next part of the evaluation utility, create this empty file so the explorer reflects the actual project structure."
      ],
      "check": "Which command creates fixtures/holdout-predictions.jsonl before editing?",
      "links": [],
      "command": "touch fixtures/holdout-predictions.jsonl",
      "output": "Expected: empty fixtures/holdout-predictions.jsonl created.",
      "focus": null,
      "eventId": "file:fixtures/holdout-predictions.jsonl"
    },
    {
      "id": 25,
      "title": "Represent an explicit abstention",
      "phase": "Freeze the dataset",
      "path": "fixtures/holdout-predictions.jsonl",
      "snapshot": "{\"dataset_version\":\"fixture-v1\",\"sample_id\":\"h1\",\"label\":null,\"ranked_ids\":[],\"latency_ms\":null}\n{\"dataset_version\":\"fixture-v1\",\"sample_id\":\"h2\",\"label\":0,\"ranked_ids\":[],\"latency_ms\":15}\n",
      "highlight": [
        [
          1,
          2
        ]
      ],
      "goal": "Represent an explicit abstention",
      "mentor": [
        "Use null when the system does not answer or provide timing. The sample must remain present so coverage cannot be inflated by silently omitting cases."
      ],
      "check": "Does an abstention mean the sample is missing?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Create src/eval_metrics/dataset.py",
      "phase": "Load and validate records",
      "path": "src/eval_metrics/dataset.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/eval_metrics/dataset.py",
      "mentor": [
        "Before writing the next part of the evaluation utility, create this empty file so the explorer reflects the actual project structure."
      ],
      "check": "Which command creates src/eval_metrics/dataset.py before editing?",
      "links": [],
      "command": "touch src/eval_metrics/dataset.py",
      "output": "Expected: empty src/eval_metrics/dataset.py created.",
      "focus": null,
      "eventId": "file:src/eval_metrics/dataset.py"
    },
    {
      "id": 27,
      "title": "Import local record tools",
      "phase": "Load and validate records",
      "path": "src/eval_metrics/dataset.py",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n",
      "highlight": [
        [
          1,
          6
        ]
      ],
      "goal": "Import local record tools",
      "mentor": [
        "Use standard library tools to parse JSON, calculate the gold fingerprint, validate finite timing values and create small typed records with explicit fields."
      ],
      "check": "Why import hashlib?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Define the gold record",
      "phase": "Load and validate records",
      "path": "src/eval_metrics/dataset.py",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n",
      "highlight": [
        [
          9,
          14
        ]
      ],
      "goal": "Define the gold record",
      "mentor": [
        "Represent each gold case as a frozen dataclass with a stable ID, partition, correct binary label and known relevant IDs for separately measuring retrieval."
      ],
      "check": "Why make the gold dataclass frozen?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:28"
    },
    {
      "id": 29,
      "title": "Define the prediction record",
      "phase": "Load and validate records",
      "path": "src/eval_metrics/dataset.py",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\n",
      "highlight": [
        [
          17,
          22
        ]
      ],
      "goal": "Define the prediction record",
      "mentor": [
        "A system prediction carries the same sample ID but its guessed label may be absent. Ranked IDs and optional latency are independent observations."
      ],
      "check": "What does int or None mean for label?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Read JSONL objects",
      "phase": "Load and validate records",
      "path": "src/eval_metrics/dataset.py",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\ndef read_jsonl(path: Path) -> list[dict]:\n    rows = []\n    for number, line in enumerate(path.read_text().splitlines(), 1):\n        row = json.loads(line)\n        if not isinstance(row, dict):\n            raise ValueError(f\"{path.name}:{number}: object required\")\n        rows.append(row)\n    return rows\n\n\n",
      "highlight": [
        [
          25,
          32
        ]
      ],
      "goal": "Read JSONL objects",
      "mentor": [
        "JSONL means one JSON value per line. Read each line separately, reject non-object values and preserve its line number for a useful error message."
      ],
      "check": "Why parse JSONL one line at a time?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 31,
      "title": "Require stable sample IDs",
      "phase": "Load and validate records",
      "path": "src/eval_metrics/dataset.py",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\ndef read_jsonl(path: Path) -> list[dict]:\n    rows = []\n    for number, line in enumerate(path.read_text().splitlines(), 1):\n        row = json.loads(line)\n        if not isinstance(row, dict):\n            raise ValueError(f\"{path.name}:{number}: object required\")\n        rows.append(row)\n    return rows\n\n\ndef text_id(value: object) -> str:\n    if not isinstance(value, str) or not value.strip() or value != value.strip():\n        raise ValueError(\"nonblank, trimmed ID required\")\n    return value\n\n\n",
      "highlight": [
        [
          35,
          38
        ]
      ],
      "goal": "Require stable sample IDs",
      "mentor": [
        "Before matching two datasets, reject empty strings, whitespace-only IDs and accidental surrounding spaces. That way similar-looking identifiers cannot silently match or diverge."
      ],
      "check": "Why reject surrounding ID whitespace?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Validate ranked and relevant IDs",
      "phase": "Load and validate records",
      "path": "src/eval_metrics/dataset.py",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\ndef read_jsonl(path: Path) -> list[dict]:\n    rows = []\n    for number, line in enumerate(path.read_text().splitlines(), 1):\n        row = json.loads(line)\n        if not isinstance(row, dict):\n            raise ValueError(f\"{path.name}:{number}: object required\")\n        rows.append(row)\n    return rows\n\n\ndef text_id(value: object) -> str:\n    if not isinstance(value, str) or not value.strip() or value != value.strip():\n        raise ValueError(\"nonblank, trimmed ID required\")\n    return value\n\n\ndef ids(value: object) -> tuple[str, ...]:\n    if not isinstance(value, list):\n        raise ValueError(\"ID list required\")\n    result = tuple(text_id(item) for item in value)\n    if len(set(result)) != len(result):\n        raise ValueError(\"duplicate ranked or relevant ID\")\n    return result\n\n\n",
      "highlight": [
        [
          41,
          47
        ]
      ],
      "goal": "Validate ranked and relevant IDs",
      "mentor": [
        "Both relevant and ranked items are lists of identifiers. Convert them into tuples after validation and reject duplicates rather than silently altering ranking positions."
      ],
      "check": "Why reject duplicate ranked IDs?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Require truly binary labels",
      "phase": "Load and validate records",
      "path": "src/eval_metrics/dataset.py",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\ndef read_jsonl(path: Path) -> list[dict]:\n    rows = []\n    for number, line in enumerate(path.read_text().splitlines(), 1):\n        row = json.loads(line)\n        if not isinstance(row, dict):\n            raise ValueError(f\"{path.name}:{number}: object required\")\n        rows.append(row)\n    return rows\n\n\ndef text_id(value: object) -> str:\n    if not isinstance(value, str) or not value.strip() or value != value.strip():\n        raise ValueError(\"nonblank, trimmed ID required\")\n    return value\n\n\ndef ids(value: object) -> tuple[str, ...]:\n    if not isinstance(value, list):\n        raise ValueError(\"ID list required\")\n    result = tuple(text_id(item) for item in value)\n    if len(set(result)) != len(result):\n        raise ValueError(\"duplicate ranked or relevant ID\")\n    return result\n\n\ndef binary(value: object) -> int:\n    if type(value) is not int or value not in (0, 1):\n        raise ValueError(\"label must be integer 0 or 1\")\n    return value\n\n\n",
      "highlight": [
        [
          50,
          53
        ]
      ],
      "goal": "Require truly binary labels",
      "mentor": [
        "Use an explicit integer type check as well as membership in zero and one. In Python, Boolean values otherwise compare equal to those integers."
      ],
      "check": "Why reject True as a binary label?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Validate recorded latency",
      "phase": "Load and validate records",
      "path": "src/eval_metrics/dataset.py",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\ndef read_jsonl(path: Path) -> list[dict]:\n    rows = []\n    for number, line in enumerate(path.read_text().splitlines(), 1):\n        row = json.loads(line)\n        if not isinstance(row, dict):\n            raise ValueError(f\"{path.name}:{number}: object required\")\n        rows.append(row)\n    return rows\n\n\ndef text_id(value: object) -> str:\n    if not isinstance(value, str) or not value.strip() or value != value.strip():\n        raise ValueError(\"nonblank, trimmed ID required\")\n    return value\n\n\ndef ids(value: object) -> tuple[str, ...]:\n    if not isinstance(value, list):\n        raise ValueError(\"ID list required\")\n    result = tuple(text_id(item) for item in value)\n    if len(set(result)) != len(result):\n        raise ValueError(\"duplicate ranked or relevant ID\")\n    return result\n\n\ndef binary(value: object) -> int:\n    if type(value) is not int or value not in (0, 1):\n        raise ValueError(\"label must be integer 0 or 1\")\n    return value\n\n\ndef latency(value: object) -> float | None:\n    if value is None:\n        return None\n    if type(value) not in (int, float) or not math.isfinite(value) or value < 0:\n        raise ValueError(\"latency must be finite nonnegative milliseconds\")\n    return float(value)\n\n\n",
      "highlight": [
        [
          56,
          61
        ]
      ],
      "goal": "Validate recorded latency",
      "mentor": [
        "A supplied timing must be a finite nonnegative number in milliseconds. A null value is allowed when no timing was captured for the sample."
      ],
      "check": "What does null latency mean?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Index records by unique IDs",
      "phase": "Load and validate records",
      "path": "src/eval_metrics/dataset.py",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\ndef read_jsonl(path: Path) -> list[dict]:\n    rows = []\n    for number, line in enumerate(path.read_text().splitlines(), 1):\n        row = json.loads(line)\n        if not isinstance(row, dict):\n            raise ValueError(f\"{path.name}:{number}: object required\")\n        rows.append(row)\n    return rows\n\n\ndef text_id(value: object) -> str:\n    if not isinstance(value, str) or not value.strip() or value != value.strip():\n        raise ValueError(\"nonblank, trimmed ID required\")\n    return value\n\n\ndef ids(value: object) -> tuple[str, ...]:\n    if not isinstance(value, list):\n        raise ValueError(\"ID list required\")\n    result = tuple(text_id(item) for item in value)\n    if len(set(result)) != len(result):\n        raise ValueError(\"duplicate ranked or relevant ID\")\n    return result\n\n\ndef binary(value: object) -> int:\n    if type(value) is not int or value not in (0, 1):\n        raise ValueError(\"label must be integer 0 or 1\")\n    return value\n\n\ndef latency(value: object) -> float | None:\n    if value is None:\n        return None\n    if type(value) not in (int, float) or not math.isfinite(value) or value < 0:\n        raise ValueError(\"latency must be finite nonnegative milliseconds\")\n    return float(value)\n\n\ndef keyed(records):\n    result = {}\n    for record in records:\n        if record.sample_id in result:\n            raise ValueError(f\"duplicate sample ID: {record.sample_id}\")\n        result[record.sample_id] = record\n    return result\n\n\n",
      "highlight": [
        [
          64,
          70
        ]
      ],
      "goal": "Index records by unique IDs",
      "mentor": [
        "Transform the validated records into a dictionary indexed by sample ID. Reject repeated IDs before inserting, because replacement could hide incorrect or duplicated examples."
      ],
      "check": "Why not overwrite a duplicate dictionary key?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 36,
      "title": "Verify the frozen label fingerprint",
      "phase": "Load and validate records",
      "path": "src/eval_metrics/dataset.py",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\ndef read_jsonl(path: Path) -> list[dict]:\n    rows = []\n    for number, line in enumerate(path.read_text().splitlines(), 1):\n        row = json.loads(line)\n        if not isinstance(row, dict):\n            raise ValueError(f\"{path.name}:{number}: object required\")\n        rows.append(row)\n    return rows\n\n\ndef text_id(value: object) -> str:\n    if not isinstance(value, str) or not value.strip() or value != value.strip():\n        raise ValueError(\"nonblank, trimmed ID required\")\n    return value\n\n\ndef ids(value: object) -> tuple[str, ...]:\n    if not isinstance(value, list):\n        raise ValueError(\"ID list required\")\n    result = tuple(text_id(item) for item in value)\n    if len(set(result)) != len(result):\n        raise ValueError(\"duplicate ranked or relevant ID\")\n    return result\n\n\ndef binary(value: object) -> int:\n    if type(value) is not int or value not in (0, 1):\n        raise ValueError(\"label must be integer 0 or 1\")\n    return value\n\n\ndef latency(value: object) -> float | None:\n    if value is None:\n        return None\n    if type(value) not in (int, float) or not math.isfinite(value) or value < 0:\n        raise ValueError(\"latency must be finite nonnegative milliseconds\")\n    return float(value)\n\n\ndef keyed(records):\n    result = {}\n    for record in records:\n        if record.sample_id in result:\n            raise ValueError(f\"duplicate sample ID: {record.sample_id}\")\n        result[record.sample_id] = record\n    return result\n\n\ndef frozen_gold(path: Path, manifest_path: Path) -> tuple[str, dict[str, Gold]]:\n    manifest = json.loads(manifest_path.read_text())\n    if not isinstance(manifest, dict):\n        raise ValueError(\"manifest must be an object\")\n    version = text_id(manifest[\"version\"])\n    digest = hashlib.sha256(path.read_bytes()).hexdigest()\n    if digest != manifest[\"sha256\"]:\n        raise ValueError(\"gold dataset hash mismatch\")\n",
      "highlight": [
        [
          73,
          80
        ]
      ],
      "goal": "Verify the frozen label fingerprint",
      "mentor": [
        "Read the committed manifest and compute SHA-256 from the exact gold file bytes before parsing the records. A mismatch means the reference labels changed."
      ],
      "check": "Why compare the fingerprint before evaluation?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Validate each gold case",
      "phase": "Load and validate records",
      "path": "src/eval_metrics/dataset.py",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\ndef read_jsonl(path: Path) -> list[dict]:\n    rows = []\n    for number, line in enumerate(path.read_text().splitlines(), 1):\n        row = json.loads(line)\n        if not isinstance(row, dict):\n            raise ValueError(f\"{path.name}:{number}: object required\")\n        rows.append(row)\n    return rows\n\n\ndef text_id(value: object) -> str:\n    if not isinstance(value, str) or not value.strip() or value != value.strip():\n        raise ValueError(\"nonblank, trimmed ID required\")\n    return value\n\n\ndef ids(value: object) -> tuple[str, ...]:\n    if not isinstance(value, list):\n        raise ValueError(\"ID list required\")\n    result = tuple(text_id(item) for item in value)\n    if len(set(result)) != len(result):\n        raise ValueError(\"duplicate ranked or relevant ID\")\n    return result\n\n\ndef binary(value: object) -> int:\n    if type(value) is not int or value not in (0, 1):\n        raise ValueError(\"label must be integer 0 or 1\")\n    return value\n\n\ndef latency(value: object) -> float | None:\n    if value is None:\n        return None\n    if type(value) not in (int, float) or not math.isfinite(value) or value < 0:\n        raise ValueError(\"latency must be finite nonnegative milliseconds\")\n    return float(value)\n\n\ndef keyed(records):\n    result = {}\n    for record in records:\n        if record.sample_id in result:\n            raise ValueError(f\"duplicate sample ID: {record.sample_id}\")\n        result[record.sample_id] = record\n    return result\n\n\ndef frozen_gold(path: Path, manifest_path: Path) -> tuple[str, dict[str, Gold]]:\n    manifest = json.loads(manifest_path.read_text())\n    if not isinstance(manifest, dict):\n        raise ValueError(\"manifest must be an object\")\n    version = text_id(manifest[\"version\"])\n    digest = hashlib.sha256(path.read_bytes()).hexdigest()\n    if digest != manifest[\"sha256\"]:\n        raise ValueError(\"gold dataset hash mismatch\")\n    records = []\n    for row in read_jsonl(path):\n        split = row[\"split\"]\n        if split not in (\"dev\", \"holdout\"):\n            raise ValueError(\"split must be dev or holdout\")\n        records.append(Gold(text_id(row[\"sample_id\"]), split,\n                            binary(row[\"label\"]), ids(row[\"relevant_ids\"])))\n",
      "highlight": [
        [
          81,
          87
        ]
      ],
      "goal": "Validate each gold case",
      "mentor": [
        "Now create typed gold records from the verified file. Require a known split, a valid binary label and a list of stable relevant identifiers."
      ],
      "check": "Which split values are accepted?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Enforce nonoverlapping partitions",
      "phase": "Load and validate records",
      "path": "src/eval_metrics/dataset.py",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\ndef read_jsonl(path: Path) -> list[dict]:\n    rows = []\n    for number, line in enumerate(path.read_text().splitlines(), 1):\n        row = json.loads(line)\n        if not isinstance(row, dict):\n            raise ValueError(f\"{path.name}:{number}: object required\")\n        rows.append(row)\n    return rows\n\n\ndef text_id(value: object) -> str:\n    if not isinstance(value, str) or not value.strip() or value != value.strip():\n        raise ValueError(\"nonblank, trimmed ID required\")\n    return value\n\n\ndef ids(value: object) -> tuple[str, ...]:\n    if not isinstance(value, list):\n        raise ValueError(\"ID list required\")\n    result = tuple(text_id(item) for item in value)\n    if len(set(result)) != len(result):\n        raise ValueError(\"duplicate ranked or relevant ID\")\n    return result\n\n\ndef binary(value: object) -> int:\n    if type(value) is not int or value not in (0, 1):\n        raise ValueError(\"label must be integer 0 or 1\")\n    return value\n\n\ndef latency(value: object) -> float | None:\n    if value is None:\n        return None\n    if type(value) not in (int, float) or not math.isfinite(value) or value < 0:\n        raise ValueError(\"latency must be finite nonnegative milliseconds\")\n    return float(value)\n\n\ndef keyed(records):\n    result = {}\n    for record in records:\n        if record.sample_id in result:\n            raise ValueError(f\"duplicate sample ID: {record.sample_id}\")\n        result[record.sample_id] = record\n    return result\n\n\ndef frozen_gold(path: Path, manifest_path: Path) -> tuple[str, dict[str, Gold]]:\n    manifest = json.loads(manifest_path.read_text())\n    if not isinstance(manifest, dict):\n        raise ValueError(\"manifest must be an object\")\n    version = text_id(manifest[\"version\"])\n    digest = hashlib.sha256(path.read_bytes()).hexdigest()\n    if digest != manifest[\"sha256\"]:\n        raise ValueError(\"gold dataset hash mismatch\")\n    records = []\n    for row in read_jsonl(path):\n        split = row[\"split\"]\n        if split not in (\"dev\", \"holdout\"):\n            raise ValueError(\"split must be dev or holdout\")\n        records.append(Gold(text_id(row[\"sample_id\"]), split,\n                            binary(row[\"label\"]), ids(row[\"relevant_ids\"])))\n    gold = keyed(records)\n    if {item.split for item in gold.values()} != {\"dev\", \"holdout\"}:\n        raise ValueError(\"both disjoint splits must be nonempty\")\n    return version, gold\n\n\n",
      "highlight": [
        [
          88,
          91
        ]
      ],
      "goal": "Enforce nonoverlapping partitions",
      "mentor": [
        "Index all gold cases together, not separately by split, so a duplicate identifier is rejected even if it appears in two different evaluation partitions."
      ],
      "check": "How do we enforce disjoint split IDs?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:38"
    },
    {
      "id": 39,
      "title": "Check prediction dataset version",
      "phase": "Load and validate records",
      "path": "src/eval_metrics/dataset.py",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\ndef read_jsonl(path: Path) -> list[dict]:\n    rows = []\n    for number, line in enumerate(path.read_text().splitlines(), 1):\n        row = json.loads(line)\n        if not isinstance(row, dict):\n            raise ValueError(f\"{path.name}:{number}: object required\")\n        rows.append(row)\n    return rows\n\n\ndef text_id(value: object) -> str:\n    if not isinstance(value, str) or not value.strip() or value != value.strip():\n        raise ValueError(\"nonblank, trimmed ID required\")\n    return value\n\n\ndef ids(value: object) -> tuple[str, ...]:\n    if not isinstance(value, list):\n        raise ValueError(\"ID list required\")\n    result = tuple(text_id(item) for item in value)\n    if len(set(result)) != len(result):\n        raise ValueError(\"duplicate ranked or relevant ID\")\n    return result\n\n\ndef binary(value: object) -> int:\n    if type(value) is not int or value not in (0, 1):\n        raise ValueError(\"label must be integer 0 or 1\")\n    return value\n\n\ndef latency(value: object) -> float | None:\n    if value is None:\n        return None\n    if type(value) not in (int, float) or not math.isfinite(value) or value < 0:\n        raise ValueError(\"latency must be finite nonnegative milliseconds\")\n    return float(value)\n\n\ndef keyed(records):\n    result = {}\n    for record in records:\n        if record.sample_id in result:\n            raise ValueError(f\"duplicate sample ID: {record.sample_id}\")\n        result[record.sample_id] = record\n    return result\n\n\ndef frozen_gold(path: Path, manifest_path: Path) -> tuple[str, dict[str, Gold]]:\n    manifest = json.loads(manifest_path.read_text())\n    if not isinstance(manifest, dict):\n        raise ValueError(\"manifest must be an object\")\n    version = text_id(manifest[\"version\"])\n    digest = hashlib.sha256(path.read_bytes()).hexdigest()\n    if digest != manifest[\"sha256\"]:\n        raise ValueError(\"gold dataset hash mismatch\")\n    records = []\n    for row in read_jsonl(path):\n        split = row[\"split\"]\n        if split not in (\"dev\", \"holdout\"):\n            raise ValueError(\"split must be dev or holdout\")\n        records.append(Gold(text_id(row[\"sample_id\"]), split,\n                            binary(row[\"label\"]), ids(row[\"relevant_ids\"])))\n    gold = keyed(records)\n    if {item.split for item in gold.values()} != {\"dev\", \"holdout\"}:\n        raise ValueError(\"both disjoint splits must be nonempty\")\n    return version, gold\n\n\ndef predictions(path: Path, version: str) -> dict[str, Prediction]:\n    records = []\n    for row in read_jsonl(path):\n        if row[\"dataset_version\"] != version:\n            raise ValueError(\"prediction dataset version mismatch\")\n        label = row[\"label\"]\n",
      "highlight": [
        [
          94,
          99
        ]
      ],
      "goal": "Check prediction dataset version",
      "mentor": [
        "Load prediction rows from a separate file and compare every row's dataset version with the validated gold version before constructing the typed prediction objects."
      ],
      "check": "Why store a dataset version on predictions?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Normalize predictions without changing meaning",
      "phase": "Load and validate records",
      "path": "src/eval_metrics/dataset.py",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\ndef read_jsonl(path: Path) -> list[dict]:\n    rows = []\n    for number, line in enumerate(path.read_text().splitlines(), 1):\n        row = json.loads(line)\n        if not isinstance(row, dict):\n            raise ValueError(f\"{path.name}:{number}: object required\")\n        rows.append(row)\n    return rows\n\n\ndef text_id(value: object) -> str:\n    if not isinstance(value, str) or not value.strip() or value != value.strip():\n        raise ValueError(\"nonblank, trimmed ID required\")\n    return value\n\n\ndef ids(value: object) -> tuple[str, ...]:\n    if not isinstance(value, list):\n        raise ValueError(\"ID list required\")\n    result = tuple(text_id(item) for item in value)\n    if len(set(result)) != len(result):\n        raise ValueError(\"duplicate ranked or relevant ID\")\n    return result\n\n\ndef binary(value: object) -> int:\n    if type(value) is not int or value not in (0, 1):\n        raise ValueError(\"label must be integer 0 or 1\")\n    return value\n\n\ndef latency(value: object) -> float | None:\n    if value is None:\n        return None\n    if type(value) not in (int, float) or not math.isfinite(value) or value < 0:\n        raise ValueError(\"latency must be finite nonnegative milliseconds\")\n    return float(value)\n\n\ndef keyed(records):\n    result = {}\n    for record in records:\n        if record.sample_id in result:\n            raise ValueError(f\"duplicate sample ID: {record.sample_id}\")\n        result[record.sample_id] = record\n    return result\n\n\ndef frozen_gold(path: Path, manifest_path: Path) -> tuple[str, dict[str, Gold]]:\n    manifest = json.loads(manifest_path.read_text())\n    if not isinstance(manifest, dict):\n        raise ValueError(\"manifest must be an object\")\n    version = text_id(manifest[\"version\"])\n    digest = hashlib.sha256(path.read_bytes()).hexdigest()\n    if digest != manifest[\"sha256\"]:\n        raise ValueError(\"gold dataset hash mismatch\")\n    records = []\n    for row in read_jsonl(path):\n        split = row[\"split\"]\n        if split not in (\"dev\", \"holdout\"):\n            raise ValueError(\"split must be dev or holdout\")\n        records.append(Gold(text_id(row[\"sample_id\"]), split,\n                            binary(row[\"label\"]), ids(row[\"relevant_ids\"])))\n    gold = keyed(records)\n    if {item.split for item in gold.values()} != {\"dev\", \"holdout\"}:\n        raise ValueError(\"both disjoint splits must be nonempty\")\n    return version, gold\n\n\ndef predictions(path: Path, version: str) -> dict[str, Prediction]:\n    records = []\n    for row in read_jsonl(path):\n        if row[\"dataset_version\"] != version:\n            raise ValueError(\"prediction dataset version mismatch\")\n        label = row[\"label\"]\n        records.append(Prediction(text_id(row[\"sample_id\"]),\n                                  None if label is None else binary(label),\n                                  ids(row[\"ranked_ids\"]), latency(row[\"latency_ms\"])))\n    return keyed(records)\n",
      "highlight": [
        [
          100,
          103
        ]
      ],
      "goal": "Normalize predictions without changing meaning",
      "mentor": [
        "Construct typed prediction records while preserving null abstentions, the order of ranked IDs and optional timing. Then enforce unique prediction IDs using the same indexing helper."
      ],
      "check": "What happens if a prediction ID repeats?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Create src/eval_metrics/metrics.py",
      "phase": "Calculate metrics",
      "path": "src/eval_metrics/metrics.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/eval_metrics/metrics.py",
      "mentor": [
        "Before writing the next part of the evaluation utility, create this empty file so the explorer reflects the actual project structure."
      ],
      "check": "Which command creates src/eval_metrics/metrics.py before editing?",
      "links": [],
      "command": "touch src/eval_metrics/metrics.py",
      "output": "Expected: empty src/eval_metrics/metrics.py created.",
      "focus": null,
      "eventId": "file:src/eval_metrics/metrics.py"
    },
    {
      "id": 42,
      "title": "Import the metric contracts",
      "phase": "Calculate metrics",
      "path": "src/eval_metrics/metrics.py",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\n",
      "highlight": [
        [
          1,
          4
        ]
      ],
      "goal": "Import the metric contracts",
      "mentor": [
        "The calculator now receives typed records from the loader. Import those contracts and the mathematical tools so scoring remains separate from parsing files and checking IDs."
      ],
      "check": "Why separate metrics from file loading?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Handle undefined denominators",
      "phase": "Calculate metrics",
      "path": "src/eval_metrics/metrics.py",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\n\n",
      "highlight": [
        [
          7,
          8
        ]
      ],
      "goal": "Handle undefined denominators",
      "mentor": [
        "Many metrics divide a count by another count. If that denominator is zero, return None instead of inventing a zero score or dividing by zero."
      ],
      "check": "What is precision with no predicted positives?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Validate percentile inputs",
      "phase": "Calculate metrics",
      "path": "src/eval_metrics/metrics.py",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\n\ndef nearest_rank(values: Sequence[float], percentile: int) -> float | None:\n    \"\"\"Nearest-rank percentile, without interpolation.\"\"\"\n    if type(percentile) is not int or not 1 <= percentile <= 100:\n        raise ValueError(\"percentile must be integer 1..100\")\n    if any(type(value) not in (int, float) or not math.isfinite(value)\n           or value < 0 for value in values):\n        raise ValueError(\"latencies must be finite nonnegative numbers\")\n",
      "highlight": [
        [
          11,
          17
        ]
      ],
      "goal": "Validate percentile inputs",
      "mentor": [
        "A percentile summarizes a list of recorded durations. Require a percentile between one and one hundred and finite nonnegative timing values before computing the rank."
      ],
      "check": "Why reject NaN latency?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Calculate nearest-rank latency",
      "phase": "Calculate metrics",
      "path": "src/eval_metrics/metrics.py",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\n\ndef nearest_rank(values: Sequence[float], percentile: int) -> float | None:\n    \"\"\"Nearest-rank percentile, without interpolation.\"\"\"\n    if type(percentile) is not int or not 1 <= percentile <= 100:\n        raise ValueError(\"percentile must be integer 1..100\")\n    if any(type(value) not in (int, float) or not math.isfinite(value)\n           or value < 0 for value in values):\n        raise ValueError(\"latencies must be finite nonnegative numbers\")\n    if not values:\n        return None\n    ordered = sorted(values)\n    return ordered[math.ceil(percentile * len(ordered) / 100) - 1]\n\n\n",
      "highlight": [
        [
          18,
          21
        ]
      ],
      "goal": "Calculate nearest-rank latency",
      "mentor": [
        "Sort the recorded values and select the ceiling of percentile times sample count divided by one hundred. An empty list has no observed percentile."
      ],
      "check": "What is p95 for 10, 20, 30, 40?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 46,
      "title": "Validate the evaluation request",
      "phase": "Calculate metrics",
      "path": "src/eval_metrics/metrics.py",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\n\ndef nearest_rank(values: Sequence[float], percentile: int) -> float | None:\n    \"\"\"Nearest-rank percentile, without interpolation.\"\"\"\n    if type(percentile) is not int or not 1 <= percentile <= 100:\n        raise ValueError(\"percentile must be integer 1..100\")\n    if any(type(value) not in (int, float) or not math.isfinite(value)\n           or value < 0 for value in values):\n        raise ValueError(\"latencies must be finite nonnegative numbers\")\n    if not values:\n        return None\n    ordered = sorted(values)\n    return ordered[math.ceil(percentile * len(ordered) / 100) - 1]\n\n\ndef evaluate(gold: dict[str, Gold], predicted: dict[str, Prediction],\n             split: str, k: int) -> dict:\n    \"\"\"Score one fixed split; every selected sample needs one prediction.\"\"\"\n    if split not in (\"dev\", \"holdout\"):\n        raise ValueError(\"unknown split\")\n    if type(k) is not int or k < 1:\n        raise ValueError(\"k must be a positive integer\")\n",
      "highlight": [
        [
          24,
          30
        ]
      ],
      "goal": "Validate the evaluation request",
      "mentor": [
        "The evaluator scores exactly one named partition and accepts a positive top-k cutoff. Validate these controls before counting classification, retrieval or latency outcomes."
      ],
      "check": "Why must k be positive?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Match both sides by stable ID",
      "phase": "Calculate metrics",
      "path": "src/eval_metrics/metrics.py",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\n\ndef nearest_rank(values: Sequence[float], percentile: int) -> float | None:\n    \"\"\"Nearest-rank percentile, without interpolation.\"\"\"\n    if type(percentile) is not int or not 1 <= percentile <= 100:\n        raise ValueError(\"percentile must be integer 1..100\")\n    if any(type(value) not in (int, float) or not math.isfinite(value)\n           or value < 0 for value in values):\n        raise ValueError(\"latencies must be finite nonnegative numbers\")\n    if not values:\n        return None\n    ordered = sorted(values)\n    return ordered[math.ceil(percentile * len(ordered) / 100) - 1]\n\n\ndef evaluate(gold: dict[str, Gold], predicted: dict[str, Prediction],\n             split: str, k: int) -> dict:\n    \"\"\"Score one fixed split; every selected sample needs one prediction.\"\"\"\n    if split not in (\"dev\", \"holdout\"):\n        raise ValueError(\"unknown split\")\n    if type(k) is not int or k < 1:\n        raise ValueError(\"k must be a positive integer\")\n    selected = {key: item for key, item in gold.items() if item.split == split}\n    missing = selected.keys() - predicted.keys()\n    unexpected = predicted.keys() - selected.keys()\n    if missing or unexpected:\n        raise ValueError(f\"prediction ID mismatch: missing={sorted(missing)}, \"\n                         f\"unexpected={sorted(unexpected)}\")\n\n",
      "highlight": [
        [
          31,
          36
        ]
      ],
      "goal": "Match both sides by stable ID",
      "mentor": [
        "Select the gold cases belonging to the requested partition and compare the selected key set with prediction keys. Missing and unexpected cases must fail visibly."
      ],
      "check": "Why reject extra prediction IDs?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:47"
    },
    {
      "id": 48,
      "title": "Initialize counters and coverage",
      "phase": "Calculate metrics",
      "path": "src/eval_metrics/metrics.py",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\n\ndef nearest_rank(values: Sequence[float], percentile: int) -> float | None:\n    \"\"\"Nearest-rank percentile, without interpolation.\"\"\"\n    if type(percentile) is not int or not 1 <= percentile <= 100:\n        raise ValueError(\"percentile must be integer 1..100\")\n    if any(type(value) not in (int, float) or not math.isfinite(value)\n           or value < 0 for value in values):\n        raise ValueError(\"latencies must be finite nonnegative numbers\")\n    if not values:\n        return None\n    ordered = sorted(values)\n    return ordered[math.ceil(percentile * len(ordered) / 100) - 1]\n\n\ndef evaluate(gold: dict[str, Gold], predicted: dict[str, Prediction],\n             split: str, k: int) -> dict:\n    \"\"\"Score one fixed split; every selected sample needs one prediction.\"\"\"\n    if split not in (\"dev\", \"holdout\"):\n        raise ValueError(\"unknown split\")\n    if type(k) is not int or k < 1:\n        raise ValueError(\"k must be a positive integer\")\n    selected = {key: item for key, item in gold.items() if item.split == split}\n    missing = selected.keys() - predicted.keys()\n    unexpected = predicted.keys() - selected.keys()\n    if missing or unexpected:\n        raise ValueError(f\"prediction ID mismatch: missing={sorted(missing)}, \"\n                         f\"unexpected={sorted(unexpected)}\")\n\n    tp = fp = fn = tn = answered = hits = rank_cases = 0\n    durations = []\n    for key, item in selected.items():\n        guess = predicted[key]\n        if guess.label is not None:\n            answered += 1\n",
      "highlight": [
        [
          38,
          43
        ]
      ],
      "goal": "Initialize counters and coverage",
      "mentor": [
        "Set all confusion and retrieval counts to zero. Iterate across matched cases, pairing each gold label with its prediction and counting only non-null guesses as answered."
      ],
      "check": "What counts toward coverage?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:48"
    },
    {
      "id": 49,
      "title": "Count the four classification outcomes",
      "phase": "Calculate metrics",
      "path": "src/eval_metrics/metrics.py",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\n\ndef nearest_rank(values: Sequence[float], percentile: int) -> float | None:\n    \"\"\"Nearest-rank percentile, without interpolation.\"\"\"\n    if type(percentile) is not int or not 1 <= percentile <= 100:\n        raise ValueError(\"percentile must be integer 1..100\")\n    if any(type(value) not in (int, float) or not math.isfinite(value)\n           or value < 0 for value in values):\n        raise ValueError(\"latencies must be finite nonnegative numbers\")\n    if not values:\n        return None\n    ordered = sorted(values)\n    return ordered[math.ceil(percentile * len(ordered) / 100) - 1]\n\n\ndef evaluate(gold: dict[str, Gold], predicted: dict[str, Prediction],\n             split: str, k: int) -> dict:\n    \"\"\"Score one fixed split; every selected sample needs one prediction.\"\"\"\n    if split not in (\"dev\", \"holdout\"):\n        raise ValueError(\"unknown split\")\n    if type(k) is not int or k < 1:\n        raise ValueError(\"k must be a positive integer\")\n    selected = {key: item for key, item in gold.items() if item.split == split}\n    missing = selected.keys() - predicted.keys()\n    unexpected = predicted.keys() - selected.keys()\n    if missing or unexpected:\n        raise ValueError(f\"prediction ID mismatch: missing={sorted(missing)}, \"\n                         f\"unexpected={sorted(unexpected)}\")\n\n    tp = fp = fn = tn = answered = hits = rank_cases = 0\n    durations = []\n    for key, item in selected.items():\n        guess = predicted[key]\n        if guess.label is not None:\n            answered += 1\n            if item.label == 1 and guess.label == 1:\n                tp += 1\n            elif item.label == 0 and guess.label == 1:\n                fp += 1\n            elif item.label == 1:\n                fn += 1\n            else:\n                tn += 1\n",
      "highlight": [
        [
          44,
          51
        ]
      ],
      "goal": "Count the four classification outcomes",
      "mentor": [
        "Compare the gold and predicted labels for every answered case. Positive and negative combinations yield true positives, false positives, false negatives and true negatives respectively."
      ],
      "check": "When is a false negative counted?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:49"
    },
    {
      "id": 50,
      "title": "Count top-k hits and observed timings",
      "phase": "Calculate metrics",
      "path": "src/eval_metrics/metrics.py",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\n\ndef nearest_rank(values: Sequence[float], percentile: int) -> float | None:\n    \"\"\"Nearest-rank percentile, without interpolation.\"\"\"\n    if type(percentile) is not int or not 1 <= percentile <= 100:\n        raise ValueError(\"percentile must be integer 1..100\")\n    if any(type(value) not in (int, float) or not math.isfinite(value)\n           or value < 0 for value in values):\n        raise ValueError(\"latencies must be finite nonnegative numbers\")\n    if not values:\n        return None\n    ordered = sorted(values)\n    return ordered[math.ceil(percentile * len(ordered) / 100) - 1]\n\n\ndef evaluate(gold: dict[str, Gold], predicted: dict[str, Prediction],\n             split: str, k: int) -> dict:\n    \"\"\"Score one fixed split; every selected sample needs one prediction.\"\"\"\n    if split not in (\"dev\", \"holdout\"):\n        raise ValueError(\"unknown split\")\n    if type(k) is not int or k < 1:\n        raise ValueError(\"k must be a positive integer\")\n    selected = {key: item for key, item in gold.items() if item.split == split}\n    missing = selected.keys() - predicted.keys()\n    unexpected = predicted.keys() - selected.keys()\n    if missing or unexpected:\n        raise ValueError(f\"prediction ID mismatch: missing={sorted(missing)}, \"\n                         f\"unexpected={sorted(unexpected)}\")\n\n    tp = fp = fn = tn = answered = hits = rank_cases = 0\n    durations = []\n    for key, item in selected.items():\n        guess = predicted[key]\n        if guess.label is not None:\n            answered += 1\n            if item.label == 1 and guess.label == 1:\n                tp += 1\n            elif item.label == 0 and guess.label == 1:\n                fp += 1\n            elif item.label == 1:\n                fn += 1\n            else:\n                tn += 1\n        if item.relevant_ids:\n            rank_cases += 1\n            hits += bool(set(item.relevant_ids) & set(guess.ranked_ids[:k]))\n        if guess.latency_ms is not None:\n            durations.append(guess.latency_ms)\n\n",
      "highlight": [
        [
          52,
          56
        ]
      ],
      "goal": "Count top-k hits and observed timings",
      "mentor": [
        "Score retrieval separately from the binary prediction. A case with relevant IDs is a ranking opportunity; record latency only when an actual value was supplied."
      ],
      "check": "Does an abstention automatically remove a retrieval case?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:50"
    },
    {
      "id": 51,
      "title": "Report counts and accuracy",
      "phase": "Calculate metrics",
      "path": "src/eval_metrics/metrics.py",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\n\ndef nearest_rank(values: Sequence[float], percentile: int) -> float | None:\n    \"\"\"Nearest-rank percentile, without interpolation.\"\"\"\n    if type(percentile) is not int or not 1 <= percentile <= 100:\n        raise ValueError(\"percentile must be integer 1..100\")\n    if any(type(value) not in (int, float) or not math.isfinite(value)\n           or value < 0 for value in values):\n        raise ValueError(\"latencies must be finite nonnegative numbers\")\n    if not values:\n        return None\n    ordered = sorted(values)\n    return ordered[math.ceil(percentile * len(ordered) / 100) - 1]\n\n\ndef evaluate(gold: dict[str, Gold], predicted: dict[str, Prediction],\n             split: str, k: int) -> dict:\n    \"\"\"Score one fixed split; every selected sample needs one prediction.\"\"\"\n    if split not in (\"dev\", \"holdout\"):\n        raise ValueError(\"unknown split\")\n    if type(k) is not int or k < 1:\n        raise ValueError(\"k must be a positive integer\")\n    selected = {key: item for key, item in gold.items() if item.split == split}\n    missing = selected.keys() - predicted.keys()\n    unexpected = predicted.keys() - selected.keys()\n    if missing or unexpected:\n        raise ValueError(f\"prediction ID mismatch: missing={sorted(missing)}, \"\n                         f\"unexpected={sorted(unexpected)}\")\n\n    tp = fp = fn = tn = answered = hits = rank_cases = 0\n    durations = []\n    for key, item in selected.items():\n        guess = predicted[key]\n        if guess.label is not None:\n            answered += 1\n            if item.label == 1 and guess.label == 1:\n                tp += 1\n            elif item.label == 0 and guess.label == 1:\n                fp += 1\n            elif item.label == 1:\n                fn += 1\n            else:\n                tn += 1\n        if item.relevant_ids:\n            rank_cases += 1\n            hits += bool(set(item.relevant_ids) & set(guess.ranked_ids[:k]))\n        if guess.latency_ms is not None:\n            durations.append(guess.latency_ms)\n\n    return {\n        \"split\": split, \"samples\": len(selected), \"answered\": answered,\n        \"abstained\": len(selected) - answered,\n        \"tp\": tp, \"fp\": fp, \"fn\": fn, \"tn\": tn,\n        \"accuracy\": ratio(tp + tn, answered),\n",
      "highlight": [
        [
          58,
          62
        ]
      ],
      "goal": "Report counts and accuracy",
      "mentor": [
        "Return counts alongside calculated rates so downstream reports reveal the sample size and number of abstentions. Accuracy is conditional on cases that were actually answered."
      ],
      "check": "What is the denominator of this accuracy?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:51"
    },
    {
      "id": 52,
      "title": "Calculate precision recall F1 and coverage",
      "phase": "Calculate metrics",
      "path": "src/eval_metrics/metrics.py",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\n\ndef nearest_rank(values: Sequence[float], percentile: int) -> float | None:\n    \"\"\"Nearest-rank percentile, without interpolation.\"\"\"\n    if type(percentile) is not int or not 1 <= percentile <= 100:\n        raise ValueError(\"percentile must be integer 1..100\")\n    if any(type(value) not in (int, float) or not math.isfinite(value)\n           or value < 0 for value in values):\n        raise ValueError(\"latencies must be finite nonnegative numbers\")\n    if not values:\n        return None\n    ordered = sorted(values)\n    return ordered[math.ceil(percentile * len(ordered) / 100) - 1]\n\n\ndef evaluate(gold: dict[str, Gold], predicted: dict[str, Prediction],\n             split: str, k: int) -> dict:\n    \"\"\"Score one fixed split; every selected sample needs one prediction.\"\"\"\n    if split not in (\"dev\", \"holdout\"):\n        raise ValueError(\"unknown split\")\n    if type(k) is not int or k < 1:\n        raise ValueError(\"k must be a positive integer\")\n    selected = {key: item for key, item in gold.items() if item.split == split}\n    missing = selected.keys() - predicted.keys()\n    unexpected = predicted.keys() - selected.keys()\n    if missing or unexpected:\n        raise ValueError(f\"prediction ID mismatch: missing={sorted(missing)}, \"\n                         f\"unexpected={sorted(unexpected)}\")\n\n    tp = fp = fn = tn = answered = hits = rank_cases = 0\n    durations = []\n    for key, item in selected.items():\n        guess = predicted[key]\n        if guess.label is not None:\n            answered += 1\n            if item.label == 1 and guess.label == 1:\n                tp += 1\n            elif item.label == 0 and guess.label == 1:\n                fp += 1\n            elif item.label == 1:\n                fn += 1\n            else:\n                tn += 1\n        if item.relevant_ids:\n            rank_cases += 1\n            hits += bool(set(item.relevant_ids) & set(guess.ranked_ids[:k]))\n        if guess.latency_ms is not None:\n            durations.append(guess.latency_ms)\n\n    return {\n        \"split\": split, \"samples\": len(selected), \"answered\": answered,\n        \"abstained\": len(selected) - answered,\n        \"tp\": tp, \"fp\": fp, \"fn\": fn, \"tn\": tn,\n        \"accuracy\": ratio(tp + tn, answered),\n        \"precision\": ratio(tp, tp + fp),\n        \"recall\": ratio(tp, tp + fn),\n        \"f1\": ratio(2 * tp, 2 * tp + fp + fn),\n        \"coverage\": ratio(answered, len(selected)),\n",
      "highlight": [
        [
          63,
          66
        ]
      ],
      "goal": "Calculate precision recall F1 and coverage",
      "mentor": [
        "Use reusable ratios to express precision, recall and F1 directly from the confusion counts. Coverage makes it visible when accuracy excludes a large share of cases."
      ],
      "check": "How is F1 computed from the counts?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:52"
    },
    {
      "id": 53,
      "title": "Calculate hit rate and latency percentiles",
      "phase": "Calculate metrics",
      "path": "src/eval_metrics/metrics.py",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\n\ndef nearest_rank(values: Sequence[float], percentile: int) -> float | None:\n    \"\"\"Nearest-rank percentile, without interpolation.\"\"\"\n    if type(percentile) is not int or not 1 <= percentile <= 100:\n        raise ValueError(\"percentile must be integer 1..100\")\n    if any(type(value) not in (int, float) or not math.isfinite(value)\n           or value < 0 for value in values):\n        raise ValueError(\"latencies must be finite nonnegative numbers\")\n    if not values:\n        return None\n    ordered = sorted(values)\n    return ordered[math.ceil(percentile * len(ordered) / 100) - 1]\n\n\ndef evaluate(gold: dict[str, Gold], predicted: dict[str, Prediction],\n             split: str, k: int) -> dict:\n    \"\"\"Score one fixed split; every selected sample needs one prediction.\"\"\"\n    if split not in (\"dev\", \"holdout\"):\n        raise ValueError(\"unknown split\")\n    if type(k) is not int or k < 1:\n        raise ValueError(\"k must be a positive integer\")\n    selected = {key: item for key, item in gold.items() if item.split == split}\n    missing = selected.keys() - predicted.keys()\n    unexpected = predicted.keys() - selected.keys()\n    if missing or unexpected:\n        raise ValueError(f\"prediction ID mismatch: missing={sorted(missing)}, \"\n                         f\"unexpected={sorted(unexpected)}\")\n\n    tp = fp = fn = tn = answered = hits = rank_cases = 0\n    durations = []\n    for key, item in selected.items():\n        guess = predicted[key]\n        if guess.label is not None:\n            answered += 1\n            if item.label == 1 and guess.label == 1:\n                tp += 1\n            elif item.label == 0 and guess.label == 1:\n                fp += 1\n            elif item.label == 1:\n                fn += 1\n            else:\n                tn += 1\n        if item.relevant_ids:\n            rank_cases += 1\n            hits += bool(set(item.relevant_ids) & set(guess.ranked_ids[:k]))\n        if guess.latency_ms is not None:\n            durations.append(guess.latency_ms)\n\n    return {\n        \"split\": split, \"samples\": len(selected), \"answered\": answered,\n        \"abstained\": len(selected) - answered,\n        \"tp\": tp, \"fp\": fp, \"fn\": fn, \"tn\": tn,\n        \"accuracy\": ratio(tp + tn, answered),\n        \"precision\": ratio(tp, tp + fp),\n        \"recall\": ratio(tp, tp + fn),\n        \"f1\": ratio(2 * tp, 2 * tp + fp + fn),\n        \"coverage\": ratio(answered, len(selected)),\n        \"k\": k, \"hits\": hits, \"ranking_samples\": rank_cases,\n        \"hit_rate_at_k\": ratio(hits, rank_cases),\n        \"latency_samples\": len(durations),\n        \"p50_ms\": nearest_rank(durations, 50),\n        \"p95_ms\": nearest_rank(durations, 95),\n    }\n",
      "highlight": [
        [
          67,
          72
        ]
      ],
      "goal": "Calculate hit rate and latency percentiles",
      "mentor": [
        "Finish the report with the top-k cutoff, hit count, ranking denominator and the number of recorded durations. Percentiles use only supplied timing values, not total samples."
      ],
      "check": "What is the hit rate denominator?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:53"
    },
    {
      "id": 54,
      "title": "Create src/eval_metrics/cli.py",
      "phase": "Build the CLI",
      "path": "src/eval_metrics/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create src/eval_metrics/cli.py",
      "mentor": [
        "Before writing the next part of the evaluation utility, create this empty file so the explorer reflects the actual project structure."
      ],
      "check": "Which command creates src/eval_metrics/cli.py before editing?",
      "links": [],
      "command": "touch src/eval_metrics/cli.py",
      "output": "Expected: empty src/eval_metrics/cli.py created.",
      "focus": null,
      "eventId": "file:src/eval_metrics/cli.py"
    },
    {
      "id": 55,
      "title": "Import command-line dependencies",
      "phase": "Build the CLI",
      "path": "src/eval_metrics/cli.py",
      "snapshot": "\"\"\"CLI for versioned JSONL evaluation reports.\"\"\"\nimport argparse\nimport json\nimport sys\nfrom pathlib import Path\nfrom .dataset import frozen_gold, predictions\nfrom .metrics import evaluate\n\n\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Import command-line dependencies",
      "mentor": [
        "Build a small installed command around the existing loaders and metric calculator. Import only standard library command parsing and output tools plus our package functions."
      ],
      "check": "What does argparse do?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:55"
    },
    {
      "id": 56,
      "title": "Declare input paths and evaluation controls",
      "phase": "Build the CLI",
      "path": "src/eval_metrics/cli.py",
      "snapshot": "\"\"\"CLI for versioned JSONL evaluation reports.\"\"\"\nimport argparse\nimport json\nimport sys\nfrom pathlib import Path\nfrom .dataset import frozen_gold, predictions\nfrom .metrics import evaluate\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Evaluate one frozen labeled split\")\n    parser.add_argument(\"--gold\", type=Path, required=True)\n    parser.add_argument(\"--manifest\", type=Path, required=True)\n    parser.add_argument(\"--predictions\", type=Path, required=True)\n    parser.add_argument(\"--split\", choices=(\"dev\", \"holdout\"), required=True)\n    parser.add_argument(\"--k\", type=int, default=2)\n    args = parser.parse_args()\n",
      "highlight": [
        [
          10,
          17
        ]
      ],
      "goal": "Declare input paths and evaluation controls",
      "mentor": [
        "Use named command arguments so learners explicitly select a gold file, a manifest, prediction records and the partition they want to evaluate with a chosen cutoff."
      ],
      "check": "Why require an explicit split?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:56"
    },
    {
      "id": 57,
      "title": "Load score and report controlled errors",
      "phase": "Build the CLI",
      "path": "src/eval_metrics/cli.py",
      "snapshot": "\"\"\"CLI for versioned JSONL evaluation reports.\"\"\"\nimport argparse\nimport json\nimport sys\nfrom pathlib import Path\nfrom .dataset import frozen_gold, predictions\nfrom .metrics import evaluate\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Evaluate one frozen labeled split\")\n    parser.add_argument(\"--gold\", type=Path, required=True)\n    parser.add_argument(\"--manifest\", type=Path, required=True)\n    parser.add_argument(\"--predictions\", type=Path, required=True)\n    parser.add_argument(\"--split\", choices=(\"dev\", \"holdout\"), required=True)\n    parser.add_argument(\"--k\", type=int, default=2)\n    args = parser.parse_args()\n    try:\n        version, gold = frozen_gold(args.gold, args.manifest)\n        predicted = predictions(args.predictions, version)\n        report = evaluate(gold, predicted, args.split, args.k)\n    except (ValueError, OSError, KeyError) as error:\n        print(f\"ERROR: {error}\", file=sys.stderr)\n        return 1\n",
      "highlight": [
        [
          18,
          24
        ]
      ],
      "goal": "Load score and report controlled errors",
      "mentor": [
        "Connect the three previously authored components in order: verify labels, validate predictions, then evaluate the chosen split. Return a nonzero exit code for invalid input."
      ],
      "check": "What should happen on a missing prediction ID?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:57"
    },
    {
      "id": 58,
      "title": "Emit the actual report as JSON",
      "phase": "Build the CLI",
      "path": "src/eval_metrics/cli.py",
      "snapshot": "\"\"\"CLI for versioned JSONL evaluation reports.\"\"\"\nimport argparse\nimport json\nimport sys\nfrom pathlib import Path\nfrom .dataset import frozen_gold, predictions\nfrom .metrics import evaluate\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Evaluate one frozen labeled split\")\n    parser.add_argument(\"--gold\", type=Path, required=True)\n    parser.add_argument(\"--manifest\", type=Path, required=True)\n    parser.add_argument(\"--predictions\", type=Path, required=True)\n    parser.add_argument(\"--split\", choices=(\"dev\", \"holdout\"), required=True)\n    parser.add_argument(\"--k\", type=int, default=2)\n    args = parser.parse_args()\n    try:\n        version, gold = frozen_gold(args.gold, args.manifest)\n        predicted = predictions(args.predictions, version)\n        report = evaluate(gold, predicted, args.split, args.k)\n    except (ValueError, OSError, KeyError) as error:\n        print(f\"ERROR: {error}\", file=sys.stderr)\n        return 1\n    print(json.dumps({\"dataset_version\": version, **report}, indent=2))\n    return 0\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "highlight": [
        [
          25,
          30
        ]
      ],
      "goal": "Emit the actual report as JSON",
      "mentor": [
        "Once validation and scoring succeed, render a readable JSON object with the dataset version and metric values. Return zero so calling scripts can recognize success."
      ],
      "check": "What does None become in JSON output?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:58"
    },
    {
      "id": 59,
      "title": "Create tests/test_metrics.py",
      "phase": "Test and verify",
      "path": "tests/test_metrics.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create tests/test_metrics.py",
      "mentor": [
        "Before writing the next part of the evaluation utility, create this empty file so the explorer reflects the actual project structure."
      ],
      "check": "Which command creates tests/test_metrics.py before editing?",
      "links": [],
      "command": "touch tests/test_metrics.py",
      "output": "Expected: empty tests/test_metrics.py created.",
      "focus": null,
      "eventId": "file:tests/test_metrics.py"
    },
    {
      "id": 60,
      "title": "Prepare reusable test dependencies",
      "phase": "Test and verify",
      "path": "tests/test_metrics.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n",
      "highlight": [
        [
          1,
          7
        ]
      ],
      "goal": "Prepare reusable test dependencies",
      "mentor": [
        "Tests should run independently of the current directory. Import the installed utility and use the file location to find the fixed companion fixtures reliably."
      ],
      "check": "Why resolve fixtures relative to the test file?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:60"
    },
    {
      "id": 61,
      "title": "Load frozen fixtures for tests",
      "phase": "Test and verify",
      "path": "tests/test_metrics.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\n",
      "highlight": [
        [
          10,
          11
        ]
      ],
      "goal": "Load frozen fixtures for tests",
      "mentor": [
        "Use a short helper to load the same committed gold records and manifest before each relevant check. This keeps tests focused on behavior rather than setup."
      ],
      "check": "What does the load helper return?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:61"
    },
    {
      "id": 62,
      "title": "Hand-check the confusion matrix",
      "phase": "Test and verify",
      "path": "tests/test_metrics.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n",
      "highlight": [
        [
          14,
          20
        ]
      ],
      "goal": "Hand-check the confusion matrix",
      "mentor": [
        "Compare the four computed counts with the expected one of each classification outcome. Then check all four binary rates and full coverage against exact hand calculations."
      ],
      "check": "What are the four confusion counts here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:62"
    },
    {
      "id": 63,
      "title": "Hand-check retrieval and latency",
      "phase": "Test and verify",
      "path": "tests/test_metrics.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\n",
      "highlight": [
        [
          21,
          22
        ]
      ],
      "goal": "Hand-check retrieval and latency",
      "mentor": [
        "Verify the two relevant items found within the top two across three eligible cases. Independently verify four timing inputs and both nearest-rank latency values."
      ],
      "check": "What is the example Hit Rate@2?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:63"
    },
    {
      "id": 64,
      "title": "Test abstention and undefined class rates",
      "phase": "Test and verify",
      "path": "tests/test_metrics.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n",
      "highlight": [
        [
          25,
          32
        ]
      ],
      "goal": "Test abstention and undefined class rates",
      "mentor": [
        "Score the separate holdout fixture without changing any labels. One correct answer and one abstention produce perfect conditional accuracy but only one-half coverage."
      ],
      "check": "Why can accuracy equal one while coverage equals one-half?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:64"
    },
    {
      "id": 65,
      "title": "Test empty denominators",
      "phase": "Test and verify",
      "path": "tests/test_metrics.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\n",
      "highlight": [
        [
          35,
          39
        ]
      ],
      "goal": "Test empty denominators",
      "mentor": [
        "Exercise the formulas with no cases so there is no evidence for any rate or percentile. Also distinguish a valid zero ratio from an undefined denominator."
      ],
      "check": "Is zero divided by zero a zero score?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:65"
    },
    {
      "id": 66,
      "title": "Test the ranking cutoff",
      "phase": "Test and verify",
      "path": "tests/test_metrics.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\ndef test_misses_and_k():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1\n    assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3\n\n\n",
      "highlight": [
        [
          42,
          46
        ]
      ],
      "goal": "Test the ranking cutoff",
      "mentor": [
        "Use the frozen development records again and vary only the retrieval cutoff. Increasing k includes more positions and must produce the expected number of eligible hits."
      ],
      "check": "How many example hits occur at k equals three?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:66"
    },
    {
      "id": 67,
      "title": "Reject invalid top-k inputs",
      "phase": "Test and verify",
      "path": "tests/test_metrics.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\ndef test_misses_and_k():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1\n    assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 2.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        evaluate({}, {}, \"dev\", k)\n\n\n",
      "highlight": [
        [
          49,
          52
        ]
      ],
      "goal": "Reject invalid top-k inputs",
      "mentor": [
        "Parameterize the validation check with four invalid cutoffs, including a Boolean. Each should fail independently rather than producing an ambiguous or meaningless ranking score."
      ],
      "check": "Why test True as a cutoff?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:67"
    },
    {
      "id": 68,
      "title": "Reject cross-split and missing cases",
      "phase": "Test and verify",
      "path": "tests/test_metrics.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\ndef test_misses_and_k():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1\n    assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 2.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        evaluate({}, {}, \"dev\", k)\n\n\ndef test_split_and_missing_ids():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    with pytest.raises(ValueError, match=\"unexpected\"):\n        evaluate(g, p, \"holdout\", 1)\n    p.pop(\"d1\")\n    with pytest.raises(ValueError, match=\"missing=.*d1\"):\n        evaluate(g, p, \"dev\", 1)\n\n",
      "highlight": [
        [
          55,
          62
        ]
      ],
      "goal": "Reject cross-split and missing cases",
      "mentor": [
        "Try evaluating development guesses against holdout labels, then remove one valid development prediction. Both mistakes must stop scoring instead of silently changing the evaluation population."
      ],
      "check": "What should a missing case trigger?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:68"
    },
    {
      "id": 69,
      "title": "Reject duplicate prediction IDs",
      "phase": "Test and verify",
      "path": "tests/test_metrics.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\ndef test_misses_and_k():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1\n    assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 2.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        evaluate({}, {}, \"dev\", k)\n\n\ndef test_split_and_missing_ids():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    with pytest.raises(ValueError, match=\"unexpected\"):\n        evaluate(g, p, \"holdout\", 1)\n    p.pop(\"d1\")\n    with pytest.raises(ValueError, match=\"missing=.*d1\"):\n        evaluate(g, p, \"dev\", 1)\n\n\ndef test_duplicate_prediction(tmp_path):\n    source = FIX / \"dev-predictions.jsonl\"\n    path = tmp_path / \"p.jsonl\"\n    path.write_text(source.read_text() + source.read_text())\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        predictions(path, \"fixture-v1\")\n\n\n",
      "highlight": [
        [
          65,
          70
        ]
      ],
      "goal": "Reject duplicate prediction IDs",
      "mentor": [
        "Write a temporary file containing the development predictions twice. The loader must reject duplicate identifiers, preventing a repeated row from overwriting the original result."
      ],
      "check": "Why use a temporary path here?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:69"
    },
    {
      "id": 70,
      "title": "Reject mismatched versions",
      "phase": "Test and verify",
      "path": "tests/test_metrics.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\ndef test_misses_and_k():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1\n    assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 2.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        evaluate({}, {}, \"dev\", k)\n\n\ndef test_split_and_missing_ids():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    with pytest.raises(ValueError, match=\"unexpected\"):\n        evaluate(g, p, \"holdout\", 1)\n    p.pop(\"d1\")\n    with pytest.raises(ValueError, match=\"missing=.*d1\"):\n        evaluate(g, p, \"dev\", 1)\n\n\ndef test_duplicate_prediction(tmp_path):\n    source = FIX / \"dev-predictions.jsonl\"\n    path = tmp_path / \"p.jsonl\"\n    path.write_text(source.read_text() + source.read_text())\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        predictions(path, \"fixture-v1\")\n\n\ndef test_bad_version():\n    with pytest.raises(ValueError, match=\"version mismatch\"):\n        predictions(FIX / \"dev-predictions.jsonl\", \"wrong\")\n\n\n",
      "highlight": [
        [
          73,
          75
        ]
      ],
      "goal": "Reject mismatched versions",
      "mentor": [
        "Pass an intentionally wrong dataset version to the prediction loader. This validates the version boundary without changing the independently committed gold dataset or prediction rows."
      ],
      "check": "Which version must prediction rows match?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:70"
    },
    {
      "id": 71,
      "title": "Detect mutated gold bytes",
      "phase": "Test and verify",
      "path": "tests/test_metrics.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\ndef test_misses_and_k():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1\n    assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 2.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        evaluate({}, {}, \"dev\", k)\n\n\ndef test_split_and_missing_ids():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    with pytest.raises(ValueError, match=\"unexpected\"):\n        evaluate(g, p, \"holdout\", 1)\n    p.pop(\"d1\")\n    with pytest.raises(ValueError, match=\"missing=.*d1\"):\n        evaluate(g, p, \"dev\", 1)\n\n\ndef test_duplicate_prediction(tmp_path):\n    source = FIX / \"dev-predictions.jsonl\"\n    path = tmp_path / \"p.jsonl\"\n    path.write_text(source.read_text() + source.read_text())\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        predictions(path, \"fixture-v1\")\n\n\ndef test_bad_version():\n    with pytest.raises(ValueError, match=\"version mismatch\"):\n        predictions(FIX / \"dev-predictions.jsonl\", \"wrong\")\n\n\ndef test_frozen_hash(tmp_path):\n    gold = tmp_path / \"gold.jsonl\"\n    gold.write_bytes((FIX / \"gold.jsonl\").read_bytes() + b\"\\n\")\n    with pytest.raises(ValueError, match=\"hash mismatch\"):\n        frozen_gold(gold, FIX / \"manifest.json\")\n\n\n",
      "highlight": [
        [
          78,
          82
        ]
      ],
      "goal": "Detect mutated gold bytes",
      "mentor": [
        "Create a temporary copy of the gold file with an added newline, then use the original manifest. Even this tiny byte change must break fingerprint verification."
      ],
      "check": "Why should one added newline fail the digest check?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:71"
    },
    {
      "id": 72,
      "title": "Construct a duplicate gold fixture",
      "phase": "Test and verify",
      "path": "tests/test_metrics.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\ndef test_misses_and_k():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1\n    assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 2.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        evaluate({}, {}, \"dev\", k)\n\n\ndef test_split_and_missing_ids():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    with pytest.raises(ValueError, match=\"unexpected\"):\n        evaluate(g, p, \"holdout\", 1)\n    p.pop(\"d1\")\n    with pytest.raises(ValueError, match=\"missing=.*d1\"):\n        evaluate(g, p, \"dev\", 1)\n\n\ndef test_duplicate_prediction(tmp_path):\n    source = FIX / \"dev-predictions.jsonl\"\n    path = tmp_path / \"p.jsonl\"\n    path.write_text(source.read_text() + source.read_text())\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        predictions(path, \"fixture-v1\")\n\n\ndef test_bad_version():\n    with pytest.raises(ValueError, match=\"version mismatch\"):\n        predictions(FIX / \"dev-predictions.jsonl\", \"wrong\")\n\n\ndef test_frozen_hash(tmp_path):\n    gold = tmp_path / \"gold.jsonl\"\n    gold.write_bytes((FIX / \"gold.jsonl\").read_bytes() + b\"\\n\")\n    with pytest.raises(ValueError, match=\"hash mismatch\"):\n        frozen_gold(gold, FIX / \"manifest.json\")\n\n\ndef test_duplicate_gold_across_splits(tmp_path):\n    import hashlib\n    gold = tmp_path / \"gold.jsonl\"\n    data = (FIX / \"gold.jsonl\").read_text().replace('\"h1\"', '\"d1\"')\n    gold.write_text(data)\n    manifest = tmp_path / \"manifest.json\"\n    manifest.write_text(json.dumps({\"version\": \"v2\", \"sha256\":\n                                    hashlib.sha256(gold.read_bytes()).hexdigest()}))\n",
      "highlight": [
        [
          85,
          92
        ]
      ],
      "goal": "Construct a duplicate gold fixture",
      "mentor": [
        "Prepare another temporary dataset where the first holdout identifier repeats a development identifier. Give this altered test dataset its own matching manifest so uniqueness is tested directly."
      ],
      "check": "Why calculate a valid digest for this invalid test fixture?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:72"
    },
    {
      "id": 73,
      "title": "Prove global gold ID uniqueness",
      "phase": "Test and verify",
      "path": "tests/test_metrics.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\ndef test_misses_and_k():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1\n    assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 2.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        evaluate({}, {}, \"dev\", k)\n\n\ndef test_split_and_missing_ids():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    with pytest.raises(ValueError, match=\"unexpected\"):\n        evaluate(g, p, \"holdout\", 1)\n    p.pop(\"d1\")\n    with pytest.raises(ValueError, match=\"missing=.*d1\"):\n        evaluate(g, p, \"dev\", 1)\n\n\ndef test_duplicate_prediction(tmp_path):\n    source = FIX / \"dev-predictions.jsonl\"\n    path = tmp_path / \"p.jsonl\"\n    path.write_text(source.read_text() + source.read_text())\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        predictions(path, \"fixture-v1\")\n\n\ndef test_bad_version():\n    with pytest.raises(ValueError, match=\"version mismatch\"):\n        predictions(FIX / \"dev-predictions.jsonl\", \"wrong\")\n\n\ndef test_frozen_hash(tmp_path):\n    gold = tmp_path / \"gold.jsonl\"\n    gold.write_bytes((FIX / \"gold.jsonl\").read_bytes() + b\"\\n\")\n    with pytest.raises(ValueError, match=\"hash mismatch\"):\n        frozen_gold(gold, FIX / \"manifest.json\")\n\n\ndef test_duplicate_gold_across_splits(tmp_path):\n    import hashlib\n    gold = tmp_path / \"gold.jsonl\"\n    data = (FIX / \"gold.jsonl\").read_text().replace('\"h1\"', '\"d1\"')\n    gold.write_text(data)\n    manifest = tmp_path / \"manifest.json\"\n    manifest.write_text(json.dumps({\"version\": \"v2\", \"sha256\":\n                                    hashlib.sha256(gold.read_bytes()).hexdigest()}))\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        frozen_gold(gold, manifest)\n\n\n",
      "highlight": [
        [
          93,
          94
        ]
      ],
      "goal": "Prove global gold ID uniqueness",
      "mentor": [
        "Load the altered test dataset using its matching manifest. The expected failure now comes from seeing the same ID across the development and holdout partitions."
      ],
      "check": "Which loader rejects overlapping case IDs?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:73"
    },
    {
      "id": 74,
      "title": "List malformed prediction scenarios",
      "phase": "Test and verify",
      "path": "tests/test_metrics.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\ndef test_misses_and_k():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1\n    assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 2.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        evaluate({}, {}, \"dev\", k)\n\n\ndef test_split_and_missing_ids():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    with pytest.raises(ValueError, match=\"unexpected\"):\n        evaluate(g, p, \"holdout\", 1)\n    p.pop(\"d1\")\n    with pytest.raises(ValueError, match=\"missing=.*d1\"):\n        evaluate(g, p, \"dev\", 1)\n\n\ndef test_duplicate_prediction(tmp_path):\n    source = FIX / \"dev-predictions.jsonl\"\n    path = tmp_path / \"p.jsonl\"\n    path.write_text(source.read_text() + source.read_text())\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        predictions(path, \"fixture-v1\")\n\n\ndef test_bad_version():\n    with pytest.raises(ValueError, match=\"version mismatch\"):\n        predictions(FIX / \"dev-predictions.jsonl\", \"wrong\")\n\n\ndef test_frozen_hash(tmp_path):\n    gold = tmp_path / \"gold.jsonl\"\n    gold.write_bytes((FIX / \"gold.jsonl\").read_bytes() + b\"\\n\")\n    with pytest.raises(ValueError, match=\"hash mismatch\"):\n        frozen_gold(gold, FIX / \"manifest.json\")\n\n\ndef test_duplicate_gold_across_splits(tmp_path):\n    import hashlib\n    gold = tmp_path / \"gold.jsonl\"\n    data = (FIX / \"gold.jsonl\").read_text().replace('\"h1\"', '\"d1\"')\n    gold.write_text(data)\n    manifest = tmp_path / \"manifest.json\"\n    manifest.write_text(json.dumps({\"version\": \"v2\", \"sha256\":\n                                    hashlib.sha256(gold.read_bytes()).hexdigest()}))\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        frozen_gold(gold, manifest)\n\n\n@pytest.mark.parametrize(\"field,value\", [\n    (\"label\", True), (\"label\", 2), (\"ranked_ids\", [\"a\", \"a\"]),\n    (\"latency_ms\", -1), (\"latency_ms\", float(\"nan\")), (\"sample_id\", \"\"),\n])\n",
      "highlight": [
        [
          97,
          100
        ]
      ],
      "goal": "List malformed prediction scenarios",
      "mentor": [
        "Create a set of bad input variants for the prediction loader. Each represents a separate contract violation involving a label, ranking list, duration or identifier."
      ],
      "check": "Why reject nonfinite timing values?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:74"
    },
    {
      "id": 75,
      "title": "Check malformed input failures",
      "phase": "Test and verify",
      "path": "tests/test_metrics.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\ndef test_misses_and_k():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1\n    assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 2.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        evaluate({}, {}, \"dev\", k)\n\n\ndef test_split_and_missing_ids():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    with pytest.raises(ValueError, match=\"unexpected\"):\n        evaluate(g, p, \"holdout\", 1)\n    p.pop(\"d1\")\n    with pytest.raises(ValueError, match=\"missing=.*d1\"):\n        evaluate(g, p, \"dev\", 1)\n\n\ndef test_duplicate_prediction(tmp_path):\n    source = FIX / \"dev-predictions.jsonl\"\n    path = tmp_path / \"p.jsonl\"\n    path.write_text(source.read_text() + source.read_text())\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        predictions(path, \"fixture-v1\")\n\n\ndef test_bad_version():\n    with pytest.raises(ValueError, match=\"version mismatch\"):\n        predictions(FIX / \"dev-predictions.jsonl\", \"wrong\")\n\n\ndef test_frozen_hash(tmp_path):\n    gold = tmp_path / \"gold.jsonl\"\n    gold.write_bytes((FIX / \"gold.jsonl\").read_bytes() + b\"\\n\")\n    with pytest.raises(ValueError, match=\"hash mismatch\"):\n        frozen_gold(gold, FIX / \"manifest.json\")\n\n\ndef test_duplicate_gold_across_splits(tmp_path):\n    import hashlib\n    gold = tmp_path / \"gold.jsonl\"\n    data = (FIX / \"gold.jsonl\").read_text().replace('\"h1\"', '\"d1\"')\n    gold.write_text(data)\n    manifest = tmp_path / \"manifest.json\"\n    manifest.write_text(json.dumps({\"version\": \"v2\", \"sha256\":\n                                    hashlib.sha256(gold.read_bytes()).hexdigest()}))\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        frozen_gold(gold, manifest)\n\n\n@pytest.mark.parametrize(\"field,value\", [\n    (\"label\", True), (\"label\", 2), (\"ranked_ids\", [\"a\", \"a\"]),\n    (\"latency_ms\", -1), (\"latency_ms\", float(\"nan\")), (\"sample_id\", \"\"),\n])\ndef test_invalid_prediction_fields(tmp_path, field, value):\n    row = json.loads((FIX / \"dev-predictions.jsonl\").read_text().splitlines()[0])\n    row[field] = value\n    path = tmp_path / \"p.jsonl\"\n    path.write_text(json.dumps(row) + \"\\n\")\n    with pytest.raises(ValueError):\n        predictions(path, \"fixture-v1\")\n\n\n",
      "highlight": [
        [
          101,
          107
        ]
      ],
      "goal": "Check malformed input failures",
      "mentor": [
        "Modify one field in a copied prediction row and write it under a temporary path. Verify every malformed value fails validation without changing original fixtures."
      ],
      "check": "How do parameterized tests isolate field errors?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:75"
    },
    {
      "id": 76,
      "title": "Check nearest-rank boundaries",
      "phase": "Test and verify",
      "path": "tests/test_metrics.py",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\ndef test_misses_and_k():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1\n    assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 2.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        evaluate({}, {}, \"dev\", k)\n\n\ndef test_split_and_missing_ids():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    with pytest.raises(ValueError, match=\"unexpected\"):\n        evaluate(g, p, \"holdout\", 1)\n    p.pop(\"d1\")\n    with pytest.raises(ValueError, match=\"missing=.*d1\"):\n        evaluate(g, p, \"dev\", 1)\n\n\ndef test_duplicate_prediction(tmp_path):\n    source = FIX / \"dev-predictions.jsonl\"\n    path = tmp_path / \"p.jsonl\"\n    path.write_text(source.read_text() + source.read_text())\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        predictions(path, \"fixture-v1\")\n\n\ndef test_bad_version():\n    with pytest.raises(ValueError, match=\"version mismatch\"):\n        predictions(FIX / \"dev-predictions.jsonl\", \"wrong\")\n\n\ndef test_frozen_hash(tmp_path):\n    gold = tmp_path / \"gold.jsonl\"\n    gold.write_bytes((FIX / \"gold.jsonl\").read_bytes() + b\"\\n\")\n    with pytest.raises(ValueError, match=\"hash mismatch\"):\n        frozen_gold(gold, FIX / \"manifest.json\")\n\n\ndef test_duplicate_gold_across_splits(tmp_path):\n    import hashlib\n    gold = tmp_path / \"gold.jsonl\"\n    data = (FIX / \"gold.jsonl\").read_text().replace('\"h1\"', '\"d1\"')\n    gold.write_text(data)\n    manifest = tmp_path / \"manifest.json\"\n    manifest.write_text(json.dumps({\"version\": \"v2\", \"sha256\":\n                                    hashlib.sha256(gold.read_bytes()).hexdigest()}))\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        frozen_gold(gold, manifest)\n\n\n@pytest.mark.parametrize(\"field,value\", [\n    (\"label\", True), (\"label\", 2), (\"ranked_ids\", [\"a\", \"a\"]),\n    (\"latency_ms\", -1), (\"latency_ms\", float(\"nan\")), (\"sample_id\", \"\"),\n])\ndef test_invalid_prediction_fields(tmp_path, field, value):\n    row = json.loads((FIX / \"dev-predictions.jsonl\").read_text().splitlines()[0])\n    row[field] = value\n    path = tmp_path / \"p.jsonl\"\n    path.write_text(json.dumps(row) + \"\\n\")\n    with pytest.raises(ValueError):\n        predictions(path, \"fixture-v1\")\n\n\ndef test_nearest_rank():\n    assert nearest_rank([40, 20, 10, 30], 50) == 20\n    assert nearest_rank([40, 20, 10, 30], 95) == 40\n    assert nearest_rank([], 95) is None\n    with pytest.raises(ValueError):\n        nearest_rank([1], 0)\n",
      "highlight": [
        [
          110,
          115
        ]
      ],
      "goal": "Check nearest-rank boundaries",
      "mentor": [
        "Check the exact expected median and 95th percentile for an unsorted sequence, then test empty inputs and an invalid percentile boundary using the actual metric helper."
      ],
      "check": "Why sort the latency list in the percentile helper?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:76"
    },
    {
      "id": 77,
      "title": "Inspect the completed file list",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the completed file list",
      "mentor": [
        "Inspect the files we created before installing the package. Each source file, fixed input and test belongs to this project and has a distinct role."
      ],
      "check": "What does find list here?",
      "links": [],
      "command": "find src fixtures tests -type f",
      "output": "Expected paths (order may vary):\nsrc/eval_metrics/__init__.py\nfixtures/gold.jsonl\nfixtures/manifest.json\nfixtures/dev-predictions.jsonl\nfixtures/holdout-predictions.jsonl\nsrc/eval_metrics/dataset.py\nsrc/eval_metrics/metrics.py\nsrc/eval_metrics/cli.py\ntests/test_metrics.py",
      "focus": null,
      "eventId": "step:77"
    },
    {
      "id": 78,
      "title": "List the project root",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "List the project root",
      "mentor": [
        "List the project root to confirm the configuration and three working folders are present before the dependency manager creates an isolated Python environment."
      ],
      "check": "Why use ls after creating files?",
      "links": [],
      "command": "ls",
      "output": "Expected: fixtures  pyproject.toml  src  tests",
      "focus": null,
      "eventId": "step:78"
    },
    {
      "id": 79,
      "title": "Generate the dependency lock",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Generate the dependency lock",
      "mentor": [
        "Resolve the test dependencies and save the lockfile. This records exact versions and package artifact hashes for reproducible installation with the selected Python version."
      ],
      "check": "Why commit uv.lock?",
      "links": [],
      "command": "uv lock --python 3.12",
      "output": "Verified: resolved 6 packages; generated uv.lock.",
      "focus": null,
      "eventId": "step:79"
    },
    {
      "id": 80,
      "title": "Install the locked environment",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install the locked environment",
      "mentor": [
        "Create the isolated environment and install our package using the verified dependency lock. The installed console script now points to the CLI implementation."
      ],
      "check": "What does --locked ensure during sync?",
      "links": [],
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: evaluation-metrics 0.1.0 installed; pytest 8.3.5 installed.",
      "focus": null,
      "eventId": "step:80"
    },
    {
      "id": 81,
      "title": "Run the four-case development calculator",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the four-case development calculator",
      "mentor": [
        "Run the actual installed calculator with the independent development predictions and fixed gold dataset. Compare the emitted counts, formulas and timing-input percentiles against the hand calculation."
      ],
      "check": "How many false positives were observed in the development fixture?",
      "links": [],
      "command": "uv run --locked eval-metrics --gold fixtures/gold.jsonl --manifest fixtures/manifest.json --predictions fixtures/dev-predictions.jsonl --split dev --k 2",
      "output": "{\n  \"dataset_version\": \"fixture-v1\",\n  \"split\": \"dev\",\n  \"samples\": 4,\n  \"answered\": 4,\n  \"abstained\": 0,\n  \"tp\": 1,\n  \"fp\": 1,\n  \"fn\": 1,\n  \"tn\": 1,\n  \"accuracy\": 0.5,\n  \"precision\": 0.5,\n  \"recall\": 0.5,\n  \"f1\": 0.5,\n  \"coverage\": 1.0,\n  \"k\": 2,\n  \"hits\": 2,\n  \"ranking_samples\": 3,\n  \"hit_rate_at_k\": 0.6666666666666666,\n  \"latency_samples\": 4,\n  \"p50_ms\": 20.0,\n  \"p95_ms\": 40.0\n}",
      "focus": null,
      "eventId": "step:81"
    },
    {
      "id": 82,
      "title": "Run the held-out abstention example",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run the held-out abstention example",
      "mentor": [
        "Use the separately authored holdout predictions to demonstrate coverage and undefined metrics. This tiny synthetic example is not a model comparison or holdout tuning result."
      ],
      "check": "What is coverage for two samples with one abstention?",
      "links": [],
      "command": "uv run --locked eval-metrics --gold fixtures/gold.jsonl --manifest fixtures/manifest.json --predictions fixtures/holdout-predictions.jsonl --split holdout --k 2",
      "output": "{\n  \"dataset_version\": \"fixture-v1\",\n  \"split\": \"holdout\",\n  \"samples\": 2,\n  \"answered\": 1,\n  \"abstained\": 1,\n  \"tp\": 0,\n  \"fp\": 0,\n  \"fn\": 0,\n  \"tn\": 1,\n  \"accuracy\": 1.0,\n  \"precision\": null,\n  \"recall\": null,\n  \"f1\": null,\n  \"coverage\": 0.5,\n  \"k\": 2,\n  \"hits\": 0,\n  \"ranking_samples\": 1,\n  \"hit_rate_at_k\": 0.0,\n  \"latency_samples\": 1,\n  \"p50_ms\": 15.0,\n  \"p95_ms\": 15.0\n}",
      "focus": null,
      "eventId": "step:82"
    },
    {
      "id": 83,
      "title": "Reject predictions for the wrong split",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Reject predictions for the wrong split",
      "mentor": [
        "Deliberately pass the development prediction file while selecting holdout. The real command refuses the mismatched case IDs rather than scoring an incorrect population."
      ],
      "check": "Should the CLI return metrics for wrong-split predictions?",
      "links": [],
      "command": "uv run --locked eval-metrics --gold fixtures/gold.jsonl --manifest fixtures/manifest.json --predictions fixtures/dev-predictions.jsonl --split holdout --k 2",
      "output": "ERROR: prediction ID mismatch: missing=['h1', 'h2'], unexpected=['d1', 'd2', 'd3', 'd4']",
      "focus": null,
      "eventId": "step:83"
    },
    {
      "id": 84,
      "title": "Run actual automated tests",
      "phase": "Test and verify",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run actual automated tests",
      "mentor": [
        "Run the complete suite to verify arithmetic, undefined metrics, ranking cutoffs, data version, frozen fingerprint, split boundaries, ID matching and malformed inputs in Python."
      ],
      "check": "What does a passing pytest check prove here?",
      "links": [],
      "command": "uv run --locked pytest -q",
      "output": ".................... [100%]\n20 passed (duration varies)",
      "focus": null,
      "eventId": "step:84"
    }
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — evaluation dataset and metrics calculator",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Build a reusable offline evaluator that compares frozen gold labels with independent predictions by stable IDs. Compute confusion counts, explicit metrics, coverage, Hit Rate@k and nearest-rank latency summaries. Never invent measurements or treat abstention as a missing record.",
    "mentor": [
      "Build a reusable offline evaluator that compares frozen gold labels with independent predictions by stable IDs. Compute confusion counts, explicit metrics, coverage, Hit Rate@k and nearest-rank latency summaries. Never invent measurements or treat abstention as a missing record.",
      "Complete D01-M21 (Python packaging, uv and pytest) and D01-M22 (typed records and JSON). Use Python 3.12 with Bash and uv. No model, credentials, paid calls or production benchmark. Timing input is a scripted fixture; the web simulator is static and actual Python execution is separate."
    ],
    "check": "Why freeze labels before evaluating?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Evaluation Dataset and Metrics Calculator",
      "description": "Build a reusable offline evaluator that compares frozen gold labels with independent predictions by stable IDs. Compute confusion counts, explicit metrics, coverage, Hit Rate@k and nearest-rank latency summaries. Never invent measurements or treat abstention as a missing record.",
      "flow": [
        {
          "label": "Frozen gold",
          "detail": "Versioned labels and disjoint case IDs"
        },
        {
          "label": "Predictions",
          "detail": "Independent guesses, rankings and supplied timings"
        },
        {
          "label": "Match + score",
          "detail": "Strict IDs and explicit metric denominators"
        },
        {
          "label": "JSON report",
          "detail": "Counts, rates, coverage and latency samples"
        }
      ],
      "examples": [
        {
          "request": "Development · 4 cases",
          "status": "0.5 accuracy / precision / recall / F1",
          "body": "One of each confusion outcome."
        },
        {
          "request": "Holdout · 2 cases",
          "status": "0.5 coverage",
          "body": "One abstention; conditional accuracy 1.0."
        },
        {
          "request": "Wrong split",
          "status": "Rejected · exit 1",
          "body": "Missing and unexpected IDs reported."
        }
      ],
      "prerequisites": "Complete D01-M21 (Python packaging, uv and pytest) and D01-M22 (typed records and JSON). Use Python 3.12 with Bash and uv. No model, credentials, paid calls or production benchmark. Timing input is a scripted fixture; the web simulator is static and actual Python execution is separate.",
      "roadmap": [
        "Create a reproducible Python package.",
        "Freeze independently authored JSONL gold labels and reserve holdout IDs.",
        "Validate prediction records and match the selected partition.",
        "Calculate classification metrics, coverage, top-k hits and latency percentiles.",
        "Run the CLI and test both valid and rejected inputs."
      ],
      "concepts": [
        {
          "name": "Gold label",
          "description": "A reference outcome authored before tuning."
        },
        {
          "name": "Stable sample ID",
          "description": "A unique key joining predictions to the correct case."
        },
        {
          "name": "Dev vs holdout",
          "description": "Separate populations for development and final assessment."
        },
        {
          "name": "Confusion matrix",
          "description": "Counts each correct or incorrect answered binary guess."
        },
        {
          "name": "Coverage",
          "description": "The fraction of the selected cases that received a label."
        },
        {
          "name": "Hit Rate@k",
          "description": "Fraction of eligible cases with any relevant top-k result."
        },
        {
          "name": "Nearest-rank percentile",
          "description": "A specified rank in sorted recorded durations."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · AI 01 · D01-M25",
          "Learning-order position 18."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Typed records and deterministic formulas."
        ],
        [
          "Data format",
          "JSONL / JSON",
          "Separate frozen labels, predictions and report."
        ],
        [
          "Build tool",
          "uv · setuptools",
          "Locked package installation."
        ],
        [
          "Testing",
          "pytest 8.3.5",
          "20 passed actual cases."
        ],
        [
          "Terminal",
          "Bash",
          "Runs install, CLI and tests locally."
        ],
        [
          "Infrastructure",
          "Local files only",
          "No model or external service."
        ]
      ]
    }
  },
  "result": {
    "id": 85,
    "title": "Your finished evaluation calculator",
    "description": "Actual outputs captured from the installed Python CLI. These are fixed teaching fixtures; no live model or latency benchmark was used.",
    "examples": [
      {
        "title": "Run the four-case development calculator",
        "url": "uv run --locked eval-metrics --gold fixtures/gold.jsonl --manifest fixtures/manifest.json --predictions fixtures/dev-predictions.jsonl --split dev --k 2",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"dataset_version\": \"fixture-v1\",\n  \"split\": \"dev\",\n  \"samples\": 4,\n  \"answered\": 4,\n  \"abstained\": 0,\n  \"tp\": 1,\n  \"fp\": 1,\n  \"fn\": 1,\n  \"tn\": 1,\n  \"accuracy\": 0.5,\n  \"precision\": 0.5,\n  \"recall\": 0.5,\n  \"f1\": 0.5,\n  \"coverage\": 1.0,\n  \"k\": 2,\n  \"hits\": 2,\n  \"ranking_samples\": 3,\n  \"hit_rate_at_k\": 0.6666666666666666,\n  \"latency_samples\": 4,\n  \"p50_ms\": 20.0,\n  \"p95_ms\": 40.0\n}",
        "bodyLabel": "stdout · actual synthetic-input report",
        "step": 81
      },
      {
        "title": "Run the held-out abstention example",
        "url": "uv run --locked eval-metrics --gold fixtures/gold.jsonl --manifest fixtures/manifest.json --predictions fixtures/holdout-predictions.jsonl --split holdout --k 2",
        "method": "CLI",
        "status": "Exit 0",
        "body": "{\n  \"dataset_version\": \"fixture-v1\",\n  \"split\": \"holdout\",\n  \"samples\": 2,\n  \"answered\": 1,\n  \"abstained\": 1,\n  \"tp\": 0,\n  \"fp\": 0,\n  \"fn\": 0,\n  \"tn\": 1,\n  \"accuracy\": 1.0,\n  \"precision\": null,\n  \"recall\": null,\n  \"f1\": null,\n  \"coverage\": 0.5,\n  \"k\": 2,\n  \"hits\": 0,\n  \"ranking_samples\": 1,\n  \"hit_rate_at_k\": 0.0,\n  \"latency_samples\": 1,\n  \"p50_ms\": 15.0,\n  \"p95_ms\": 15.0\n}",
        "bodyLabel": "stdout · actual synthetic-input report",
        "step": 82
      },
      {
        "title": "Reject predictions for the wrong split",
        "url": "uv run --locked eval-metrics --gold fixtures/gold.jsonl --manifest fixtures/manifest.json --predictions fixtures/dev-predictions.jsonl --split holdout --k 2",
        "method": "CLI",
        "status": "Exit 1 · rejected",
        "body": "ERROR: prediction ID mismatch: missing=['h1', 'h2'], unexpected=['d1', 'd2', 'd3', 'd4']",
        "bodyLabel": "stderr · actual rejection",
        "step": 83
      }
    ],
    "tests": {
      "command": "uv run --locked pytest -q",
      "total": 20,
      "failures": 0,
      "errors": 0,
      "result": "20 passed",
      "step": 84
    },
    "note": "Four development examples: one of each confusion outcome. Nearest-rank timing inputs and holdout abstention are both shown. A wrong-split request is rejected."
  },
  "review": {
    "id": 86,
    "title": "Learning and confidence checklist",
    "description": "Check skills you can reproduce without help.",
    "items": [
      {
        "id": "gold",
        "label": "I can author distinct development and holdout labels.",
        "step": 19
      },
      {
        "id": "freeze",
        "label": "I can check a frozen label fingerprint.",
        "step": 35
      },
      {
        "id": "prediction",
        "label": "I can preserve an abstention in a prediction record.",
        "step": 25
      },
      {
        "id": "match",
        "label": "I can reject missing, unexpected or duplicate IDs.",
        "step": 46
      },
      {
        "id": "confusion",
        "label": "I can hand-calculate all four confusion counts.",
        "step": 48
      },
      {
        "id": "ratios",
        "label": "I can calculate precision, recall, F1 and coverage.",
        "step": 51
      },
      {
        "id": "rank",
        "label": "I can compare relevant IDs with the top-k results.",
        "step": 49
      },
      {
        "id": "latency",
        "label": "I can compute nearest-rank percentiles.",
        "step": 45
      },
      {
        "id": "tests",
        "label": "I can run and interpret the actual Python tests.",
        "step": 84
      }
    ]
  }
};
