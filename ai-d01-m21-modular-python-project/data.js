globalThis.MINI_PROJECT = {
  "title": "Modular Python Project and Reproducible Test Environment",
  "projectId": "ai-d01-m21-modular-python-project",
  "stack": "Python 3.12 · uv · pytest · CLI",
  "files": [
    "pyproject.toml",
    "src/prompt_formatter/__init__.py",
    "src/prompt_formatter/formatter.py",
    "src/prompt_formatter/config.py",
    "config.toml",
    ".env.example",
    "prompts.txt",
    "src/prompt_formatter/cli.py",
    "tests/test_prompt_formatter.py"
  ],
  "intro": {
    "id": 0,
    "title": "Introduction — turn a script into a package",
    "phase": "Before you write code",
    "path": null,
    "snapshot": null,
    "highlight": [],
    "goal": "Build an installed, testable Python package with reproducible dependencies.",
    "mentor": [
      "The first mini-project ran a single Python script. Now turn a small prompt formatter into an installable package that can be imported and run from other directories. No language model is called.",
      "Complete Basic LLM Application first. Use Bash or Git Bash, Python 3.12, uv, and an optional editor. The first environment sync downloads pinned packages; the formatter and tests themselves need no paid API or network. The browser is a static replay, not an execution environment."
    ],
    "check": "Can you explain why installing a package differs from running a single script?",
    "links": [],
    "command": null,
    "output": null,
    "overview": {
      "headline": "Modular Python Project and Reproducible Test Environment",
      "description": "The first mini-project ran a single Python script. Now turn a small prompt formatter into an installable package that can be imported and run from other directories. No language model is called.",
      "flow": [
        {
          "label": "Local records",
          "detail": "Text file + blank record"
        },
        {
          "label": "Configuration",
          "detail": "TOML or FORMAT_MODEL"
        },
        {
          "label": "Installed package",
          "detail": "Validate + format each record"
        },
        {
          "label": "Terminal result",
          "detail": "Output, error and exit status"
        }
      ],
      "examples": [
        {
          "request": "prompt-format --input prompts.txt --config config.toml",
          "status": "Valid record",
          "body": "[demo-model] Explain Python modules"
        },
        {
          "request": "Blank second record",
          "status": "Rejected",
          "body": "Record 2: Prompt cannot be empty."
        }
      ],
      "prerequisites": "Complete Basic LLM Application first. Use Bash or Git Bash, Python 3.12, uv, and an optional editor. The first environment sync downloads pinned packages; the formatter and tests themselves need no paid API or network. The browser is a static replay, not an execution environment.",
      "roadmap": [
        "Check Python and uv; create a src layout.",
        "Declare project metadata, environment and CLI.",
        "Build the formatter and configuration module.",
        "Wire the installed CLI and generate uv.lock.",
        "Run automated tests from a clean directory."
      ],
      "concepts": [
        {
          "name": "Package",
          "description": "Related importable Python modules."
        },
        {
          "name": "Virtual environment",
          "description": "An isolated Python installation and its dependencies."
        },
        {
          "name": "Lockfile",
          "description": "Resolved dependency versions and hashes."
        },
        {
          "name": "Fixture",
          "description": "Controlled test data and setup."
        }
      ],
      "metadata": [
        [
          "Difficulty",
          "Beginner · AI 01",
          "After the Basic LLM Application."
        ],
        [
          "Programming language",
          "Python 3.12",
          "Build a reusable package."
        ],
        [
          "Framework",
          "None",
          "Standard-library runtime."
        ],
        [
          "Build tool",
          "uv + setuptools",
          "Create an isolated locked environment."
        ],
        [
          "Testing",
          "pytest",
          "Fixtures, assertions and captured output."
        ],
        [
          "Interface",
          "Installed CLI",
          "Format a local text file."
        ],
        [
          "Infrastructure",
          "Local",
          "No model calls or keys."
        ],
        [
          "Terminal",
          "Bash / Git Bash",
          "Practice relative paths and environment overrides."
        ]
      ]
    }
  },
  "steps": [
    {
      "id": 1,
      "title": "Locate your workspace",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Locate your workspace",
      "mentor": [
        "Locate your practice directory before creating the project. This matters because relative paths are interpreted from the current directory unless we explicitly choose another base."
      ],
      "check": "How do you discover your current directory?",
      "links": [],
      "command": "pwd",
      "output": "Expected: your practice directory.",
      "focus": null,
      "eventId": "step:1"
    },
    {
      "id": 2,
      "title": "Create a separate project",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create a separate project",
      "mentor": [
        "Unlike our first single-file application, this project will have a structured source directory and tests. Start by creating an empty directory for those files."
      ],
      "check": "Why isolate each mini-project in its own directory?",
      "links": [],
      "command": "mkdir -p ai-d01-m21-modular-python-project",
      "output": "Expected: project directory created.",
      "focus": null,
      "eventId": "step:2"
    },
    {
      "id": 3,
      "title": "Enter the project",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Enter the project",
      "mentor": [
        "The directory now exists. Move into it before making any files because the project commands and configuration paths in this lesson start from here."
      ],
      "check": "Does mkdir also move you into a folder?",
      "links": [],
      "command": "cd ai-d01-m21-modular-python-project",
      "output": "Expected: terminal working directory is the new project.",
      "focus": null,
      "eventId": "step:3"
    },
    {
      "id": 4,
      "title": "Check the Python version",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check the Python version",
      "mentor": [
        "Confirm the interpreter before installing libraries. We require Python 3.12 in this lesson so the learner and test environment use the same supported minor version."
      ],
      "check": "Why specify a Python version range?",
      "links": [],
      "command": "python --version",
      "output": "Expected: Python 3.12.x",
      "focus": null,
      "eventId": "step:4"
    },
    {
      "id": 5,
      "title": "Check the uv version",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check the uv version",
      "mentor": [
        "Check that uv is installed before managing dependencies. It resolves versions, writes a lockfile, creates a virtual environment and runs installed project commands."
      ],
      "check": "What does uv manage here?",
      "links": [],
      "command": "uv --version",
      "output": "Expected: uv 0.13.15 (or compatible uv).",
      "focus": null,
      "eventId": "step:5"
    },
    {
      "id": 6,
      "title": "Create the source directory",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the source directory",
      "mentor": [
        "Our package will live inside src instead of at the repository root. This makes package imports depend on installing the project rather than incidental directory visibility."
      ],
      "check": "Why use a src layout?",
      "links": [],
      "command": "mkdir -p src/prompt_formatter",
      "output": "Expected: src/prompt_formatter created.",
      "focus": null,
      "eventId": "step:6"
    },
    {
      "id": 7,
      "title": "Create the test directory",
      "phase": "Project foundations",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Create the test directory",
      "mentor": [
        "Separate implementation from tests so that automated checks exercise the public package interface. Later we will run pytest independently of the current working directory."
      ],
      "check": "What is stored in tests rather than src?",
      "links": [],
      "command": "mkdir -p tests",
      "output": "Expected: tests created.",
      "focus": null,
      "eventId": "step:7"
    },
    {
      "id": 8,
      "title": "Create the project metadata file",
      "phase": "Project foundations",
      "path": "pyproject.toml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the project metadata file",
      "mentor": [
        "A Python project needs metadata before uv can install it. Create an empty pyproject.toml to describe our package, Python version and build configuration."
      ],
      "check": "What is pyproject.toml?",
      "links": [],
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created.",
      "focus": null,
      "eventId": "file:pyproject.toml"
    },
    {
      "id": 9,
      "title": "Declare the build backend",
      "phase": "Project foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Declare the build backend",
      "mentor": [
        "The build system tells uv how to turn the source directory into an installable package. Pin the backend so isolated builds use a known version."
      ],
      "check": "What performs the actual package build?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:9"
    },
    {
      "id": 10,
      "title": "Declare the package identity",
      "phase": "Project foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"prompt-formatter\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n",
      "highlight": [
        [
          5,
          9
        ]
      ],
      "goal": "Declare the package identity",
      "mentor": [
        "Next record the distribution name and version. The supported interpreter range stays within Python 3.12, and the package itself needs no third-party runtime library."
      ],
      "check": "Is the distribution name identical to the import name?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:10"
    },
    {
      "id": 11,
      "title": "Declare an installed CLI command",
      "phase": "Project foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"prompt-formatter\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n[project.scripts]\nprompt-format = \"prompt_formatter.cli:main\"\n",
      "highlight": [
        [
          11,
          12
        ]
      ],
      "goal": "Declare an installed CLI command",
      "mentor": [
        "A script entry point connects a terminal command to a callable inside an installed package. We will implement the target function after declaring this stable interface."
      ],
      "check": "How does the terminal know what prompt-format runs?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:11"
    },
    {
      "id": 12,
      "title": "Declare the src layout",
      "phase": "Project foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"prompt-formatter\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n[project.scripts]\nprompt-format = \"prompt_formatter.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "highlight": [
        [
          14,
          15
        ]
      ],
      "goal": "Declare the src layout",
      "mentor": [
        "Setuptools needs to discover our package in the source directory. Declare that location rather than relying on Python discovering modules in the current working directory."
      ],
      "check": "What directory does the build backend search for packages?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:12"
    },
    {
      "id": 13,
      "title": "Pin the test dependency",
      "phase": "Project foundations",
      "path": "pyproject.toml",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"prompt-formatter\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n[project.scripts]\nprompt-format = \"prompt_formatter.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "highlight": [
        [
          17,
          18
        ]
      ],
      "goal": "Pin the test dependency",
      "mentor": [
        "The app requires no third-party runtime packages, but our development environment needs pytest. Pin its direct version and later let uv lock its transitive dependencies."
      ],
      "check": "Why separate pytest from runtime dependencies?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:13"
    },
    {
      "id": 14,
      "title": "Create the package initializer",
      "phase": "Build the package",
      "path": "src/prompt_formatter/__init__.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the package initializer",
      "mentor": [
        "Python needs a package directory that can be imported under its own name. The initializer marks this package and exposes its small public version identifier."
      ],
      "check": "What is the role of __init__.py?",
      "links": [],
      "command": "touch src/prompt_formatter/__init__.py",
      "output": "Expected: empty src/prompt_formatter/__init__.py created.",
      "focus": null,
      "eventId": "file:src/prompt_formatter/__init__.py"
    },
    {
      "id": 15,
      "title": "Expose the package version",
      "phase": "Build the package",
      "path": "src/prompt_formatter/__init__.py",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Expose the package version",
      "mentor": [
        "Store a small version identifier now. We will import it from a different directory after installation to demonstrate that Python resolves the installed package correctly."
      ],
      "check": "What can an import and version check demonstrate?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:15"
    },
    {
      "id": 16,
      "title": "Create the formatting module",
      "phase": "Build the package",
      "path": "src/prompt_formatter/formatter.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the formatting module",
      "mentor": [
        "The first application placed its logic in a single file. Here we isolate the deterministic text formatting operation so it can be imported and tested independently."
      ],
      "check": "Why separate formatting from the CLI?",
      "links": [],
      "command": "touch src/prompt_formatter/formatter.py",
      "output": "Expected: empty src/prompt_formatter/formatter.py created.",
      "focus": null,
      "eventId": "file:src/prompt_formatter/formatter.py"
    },
    {
      "id": 17,
      "title": "Define the formatter and validate input",
      "phase": "Build the package",
      "path": "src/prompt_formatter/formatter.py",
      "snapshot": "def format_record(prompt: str, model: str) -> str:\n    prompt = prompt.strip()\n    if not prompt:\n        raise ValueError(\"Prompt cannot be empty.\")\n    return f\"[{model}] {prompt}\"\n",
      "highlight": [
        [
          1,
          5
        ]
      ],
      "goal": "Define the formatter and validate input",
      "mentor": [
        "Define a reusable function with typed text inputs. Trim the prompt, reject empty records explicitly, and return a labeled record without talking to a language model."
      ],
      "check": "Does this formatter generate text using a language model?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:17"
    },
    {
      "id": 18,
      "title": "Create the configuration module",
      "phase": "Configuration and records",
      "path": "src/prompt_formatter/config.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the configuration module",
      "mentor": [
        "Formatting needs a model label but should not hardcode that setting inside the formatting function. Create a separate module responsible for selecting and validating the model."
      ],
      "check": "Why separate configuration from formatting?",
      "links": [],
      "command": "touch src/prompt_formatter/config.py",
      "output": "Expected: empty src/prompt_formatter/config.py created.",
      "focus": null,
      "eventId": "file:src/prompt_formatter/config.py"
    },
    {
      "id": 19,
      "title": "Import configuration tools",
      "phase": "Configuration and records",
      "path": "src/prompt_formatter/config.py",
      "snapshot": "import os\nimport tomllib\nfrom pathlib import Path\n",
      "highlight": [
        [
          1,
          3
        ]
      ],
      "goal": "Import configuration tools",
      "mentor": [
        "Python already includes tools for environment variables, TOML configuration and filesystem paths. Import only those tools so the configuration module requires no third-party runtime dependencies."
      ],
      "check": "Do we need an extra library to read TOML on Python 3.12?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:19"
    },
    {
      "id": 20,
      "title": "Read the environment override",
      "phase": "Configuration and records",
      "path": "src/prompt_formatter/config.py",
      "snapshot": "import os\nimport tomllib\nfrom pathlib import Path\n\n\ndef load_model(config_path: Path) -> str:\n    model = os.getenv(\"FORMAT_MODEL\")\n    if model is None:\n        with config_path.open(\"rb\") as handle:\n            model = tomllib.load(handle).get(\"model\")\n",
      "highlight": [
        [
          6,
          10
        ]
      ],
      "goal": "Read the environment override",
      "mentor": [
        "Choose the environment value first when present. Otherwise read the model from the supplied TOML file; this explicit priority permits deployment overrides without editing source."
      ],
      "check": "Which setting wins if both environment and TOML specify a model?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:20"
    },
    {
      "id": 21,
      "title": "Reject invalid configuration",
      "phase": "Configuration and records",
      "path": "src/prompt_formatter/config.py",
      "snapshot": "import os\nimport tomllib\nfrom pathlib import Path\n\n\ndef load_model(config_path: Path) -> str:\n    model = os.getenv(\"FORMAT_MODEL\")\n    if model is None:\n        with config_path.open(\"rb\") as handle:\n            model = tomllib.load(handle).get(\"model\")\n    if not isinstance(model, str) or not model.strip():\n        raise ValueError(\"Model must be nonempty text.\")\n    return model.strip()\n",
      "highlight": [
        [
          11,
          13
        ]
      ],
      "goal": "Reject invalid configuration",
      "mentor": [
        "The model may be missing from the file or may contain only spaces. Validate its type and contents before handing it to the formatter."
      ],
      "check": "Why does an empty environment override fail instead of falling back?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:21"
    },
    {
      "id": 22,
      "title": "Create the local configuration file",
      "phase": "Configuration and records",
      "path": "config.toml",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the local configuration file",
      "mentor": [
        "Create a small TOML file for the default fake model name. It contains ordinary settings rather than credentials, and every example can run completely offline."
      ],
      "check": "Where is the ordinary default stored?",
      "links": [],
      "command": "touch config.toml",
      "output": "Expected: empty config.toml created.",
      "focus": null,
      "eventId": "file:config.toml"
    },
    {
      "id": 23,
      "title": "Set the local model label",
      "phase": "Configuration and records",
      "path": "config.toml",
      "snapshot": "model = \"demo-model\"\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Set the local model label",
      "mentor": [
        "Set a deterministic demonstration label, not an actual provider model. All output and tests can now use a known value with no service access."
      ],
      "check": "Is demo-model an API credential?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:23"
    },
    {
      "id": 24,
      "title": "Create an environment template",
      "phase": "Configuration and records",
      "path": ".env.example",
      "snapshot": "",
      "highlight": [],
      "goal": "Create an environment template",
      "mentor": [
        "Environment settings are process values, not Python constants. Create a template indicating which variable may be provided, without placing private values or credentials in version control."
      ],
      "check": "What is the purpose of .env.example?",
      "links": [],
      "command": "touch .env.example",
      "output": "Expected: empty .env.example created.",
      "focus": null,
      "eventId": "file:.env.example"
    },
    {
      "id": 25,
      "title": "Document the environment variable",
      "phase": "Configuration and records",
      "path": ".env.example",
      "snapshot": "FORMAT_MODEL=demo-model\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Document the environment variable",
      "mentor": [
        "Record a harmless example of the override variable. This file is documentation: the program does not automatically load it, and our examples set the variable explicitly."
      ],
      "check": "Does this file automatically populate os.getenv?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:25"
    },
    {
      "id": 26,
      "title": "Create the local input file",
      "phase": "Configuration and records",
      "path": "prompts.txt",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the local input file",
      "mentor": [
        "A fixture is a controlled input used to reproduce behavior. Create a plain text file containing prompt records so the CLI can demonstrate success and rejection."
      ],
      "check": "What is the purpose of a local input fixture?",
      "links": [],
      "command": "touch prompts.txt",
      "output": "Expected: empty prompts.txt created.",
      "focus": null,
      "eventId": "file:prompts.txt"
    },
    {
      "id": 27,
      "title": "Add one valid record and one blank record",
      "phase": "Configuration and records",
      "path": "prompts.txt",
      "snapshot": "Explain Python modules\n\n",
      "highlight": [
        [
          1,
          1
        ]
      ],
      "goal": "Add one valid record and one blank record",
      "mentor": [
        "Each line is one record, including the empty second line. Our CLI will preserve that blank record so validation can report its exact position."
      ],
      "check": "Why retain the blank line in this fixture?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:27"
    },
    {
      "id": 28,
      "title": "Create the CLI module",
      "phase": "Connect the CLI",
      "path": "src/prompt_formatter/cli.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the CLI module",
      "mentor": [
        "Our formatting and configuration functions exist independently. Create the module that connects them to command-line inputs and terminal outputs, without embedding model or formatting rules again."
      ],
      "check": "What boundary does the CLI module handle?",
      "links": [],
      "command": "touch src/prompt_formatter/cli.py",
      "output": "Expected: empty src/prompt_formatter/cli.py created.",
      "focus": null,
      "eventId": "file:src/prompt_formatter/cli.py"
    },
    {
      "id": 29,
      "title": "Import the application modules",
      "phase": "Connect the CLI",
      "path": "src/prompt_formatter/cli.py",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom .config import load_model\nfrom .formatter import format_record\n",
      "highlight": [
        [
          1,
          6
        ]
      ],
      "goal": "Import the application modules",
      "mentor": [
        "Import the argument parser and path helpers, then the two sibling modules through package-relative imports. These imports work when the installed package is invoked."
      ],
      "check": "What does the leading dot in .config mean?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:29"
    },
    {
      "id": 30,
      "title": "Read explicit CLI paths",
      "phase": "Connect the CLI",
      "path": "src/prompt_formatter/cli.py",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom .config import load_model\nfrom .formatter import format_record\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Format local prompt records.\")\n    parser.add_argument(\"--input\", required=True, type=Path)\n    parser.add_argument(\"--config\", required=True, type=Path)\n    args = parser.parse_args()\n",
      "highlight": [
        [
          9,
          13
        ]
      ],
      "goal": "Read explicit CLI paths",
      "mentor": [
        "Declare the installed entry point and its two required file paths. A relative path resolves from the caller’s working directory, while an absolute path works independently."
      ],
      "check": "Why use explicit file paths instead of assuming the source directory?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:30"
    },
    {
      "id": 31,
      "title": "Handle missing files and configuration",
      "phase": "Connect the CLI",
      "path": "src/prompt_formatter/cli.py",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom .config import load_model\nfrom .formatter import format_record\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Format local prompt records.\")\n    parser.add_argument(\"--input\", required=True, type=Path)\n    parser.add_argument(\"--config\", required=True, type=Path)\n    args = parser.parse_args()\n    try:\n        model = load_model(args.config)\n        records = args.input.read_text(encoding=\"utf-8\").splitlines()\n    except (OSError, ValueError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n",
      "highlight": [
        [
          14,
          19
        ]
      ],
      "goal": "Handle missing files and configuration",
      "mentor": [
        "Read the selected configuration and input file inside one guarded operation. Invalid settings or inaccessible files should produce a clear terminal error instead of a traceback."
      ],
      "check": "Which output stream receives file and configuration errors?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:31"
    },
    {
      "id": 32,
      "title": "Process one record at a time",
      "phase": "Connect the CLI",
      "path": "src/prompt_formatter/cli.py",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom .config import load_model\nfrom .formatter import format_record\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Format local prompt records.\")\n    parser.add_argument(\"--input\", required=True, type=Path)\n    parser.add_argument(\"--config\", required=True, type=Path)\n    args = parser.parse_args()\n    try:\n        model = load_model(args.config)\n        records = args.input.read_text(encoding=\"utf-8\").splitlines()\n    except (OSError, ValueError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    status = 0\n    for number, prompt in enumerate(records, start=1):\n        try:\n            print(format_record(prompt, model))\n        except ValueError as error:\n            print(f\"Record {number}: {error}\", file=sys.stderr)\n            status = 1\n    return status\n",
      "highlight": [
        [
          20,
          27
        ]
      ],
      "goal": "Process one record at a time",
      "mentor": [
        "Process every record independently and keep its original line number. A blank record reports a controlled error while other valid records still produce normal output."
      ],
      "check": "Why continue after a bad record?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:32"
    },
    {
      "id": 33,
      "title": "Generate the dependency lock",
      "phase": "Verify from a clean environment",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Generate the dependency lock",
      "mentor": [
        "We have pinned direct dependencies and completed the package interface. Generate the lockfile so collaborators can reproduce the resolved dependency graph instead of silently updating packages."
      ],
      "check": "How is uv.lock different from pyproject.toml?",
      "links": [],
      "command": "uv lock --python 3.12",
      "output": "Expected: uv.lock generated with resolved versions.",
      "focus": null,
      "eventId": "step:33"
    },
    {
      "id": 34,
      "title": "Install into a fresh environment",
      "phase": "Verify from a clean environment",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Install into a fresh environment",
      "mentor": [
        "Synchronize the environment using the committed lockfile. The locked flag prevents uv from modifying the resolution, and the installed package provides the new terminal command."
      ],
      "check": "What does --locked prevent?",
      "links": [],
      "command": "uv sync --locked --python 3.12",
      "output": "Expected: creates .venv, installs the package and locked test dependencies.",
      "focus": null,
      "eventId": "step:34"
    },
    {
      "id": 35,
      "title": "Check installed package and version",
      "phase": "Verify from a clean environment",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Check installed package and version",
      "mentor": [
        "Import the installed package and print its version using the environment managed by uv. This confirms Python can locate the package without a custom PYTHONPATH."
      ],
      "check": "Why not add src to PYTHONPATH manually?",
      "links": [],
      "command": "uv run --locked python -c \"import prompt_formatter; print(prompt_formatter.__version__)\"",
      "output": "Expected:\n0.1.0",
      "focus": null,
      "eventId": "step:35"
    },
    {
      "id": 36,
      "title": "Run both local prompt records",
      "phase": "Verify from a clean environment",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run both local prompt records",
      "mentor": [
        "Run the installed command against both input records. Observe that the valid record is formatted, the empty record reports its line number, and the process fails appropriately."
      ],
      "check": "Why is this command expected to exit with status one?",
      "links": [],
      "command": "uv run --locked prompt-format --input prompts.txt --config config.toml",
      "output": "Expected stdout:\n[demo-model] Explain Python modules\nExpected stderr:\nRecord 2: Prompt cannot be empty.\nExit 1 (intentional)",
      "focus": null,
      "eventId": "step:36"
    },
    {
      "id": 37,
      "title": "Override the model in the shell",
      "phase": "Verify from a clean environment",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Override the model in the shell",
      "mentor": [
        "Use a temporary environment override without editing the TOML file. The result illustrates configuration precedence while preserving the same validation behavior for the blank record."
      ],
      "check": "Does this override edit config.toml?",
      "links": [],
      "command": "FORMAT_MODEL=override-demo uv run --locked prompt-format --input prompts.txt --config config.toml",
      "output": "Expected stdout:\n[override-demo] Explain Python modules\nExpected stderr:\nRecord 2: Prompt cannot be empty.\nExit 1 (intentional)",
      "focus": null,
      "eventId": "step:37"
    },
    {
      "id": 38,
      "title": "Create the pytest file",
      "phase": "Verify from a clean environment",
      "path": "tests/test_prompt_formatter.py",
      "snapshot": "",
      "highlight": [],
      "goal": "Create the pytest file",
      "mentor": [
        "Now the package is installed and the CLI has demonstrated its behavior. Add automated tests against the public functions and command entry point to protect these expectations."
      ],
      "check": "How does pytest discover this file?",
      "links": [],
      "command": "touch tests/test_prompt_formatter.py",
      "output": "Expected: empty tests/test_prompt_formatter.py created.",
      "focus": null,
      "eventId": "file:tests/test_prompt_formatter.py"
    },
    {
      "id": 39,
      "title": "Import test and package tools",
      "phase": "Verify from a clean environment",
      "path": "tests/test_prompt_formatter.py",
      "snapshot": "import pytest\n\nfrom prompt_formatter.cli import main\nfrom prompt_formatter.config import load_model\nfrom prompt_formatter.formatter import format_record\n",
      "highlight": [
        [
          1,
          5
        ]
      ],
      "goal": "Import test and package tools",
      "mentor": [
        "Import pytest and our package functions using their absolute package names. These imports exercise installation rather than reaching directly into the source directory from the tests."
      ],
      "check": "Why do these tests import prompt_formatter rather than src.prompt_formatter?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:39"
    },
    {
      "id": 40,
      "title": "Create an isolated configuration fixture",
      "phase": "Verify from a clean environment",
      "path": "tests/test_prompt_formatter.py",
      "snapshot": "import pytest\n\nfrom prompt_formatter.cli import main\nfrom prompt_formatter.config import load_model\nfrom prompt_formatter.formatter import format_record\n\n\n@pytest.fixture\ndef local_config(tmp_path, monkeypatch):\n    monkeypatch.delenv(\"FORMAT_MODEL\", raising=False)\n    path = tmp_path / \"config.toml\"\n    path.write_text('model = \"fixture-model\"\\n', encoding=\"utf-8\")\n    return path\n",
      "highlight": [
        [
          8,
          13
        ]
      ],
      "goal": "Create an isolated configuration fixture",
      "mentor": [
        "Build a reusable fixture in a temporary test directory. Clear the override for predictable config-file tests; pytest automatically restores the real environment when the test ends."
      ],
      "check": "Why use tmp_path instead of editing the real config?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:40"
    },
    {
      "id": 41,
      "title": "Test prompt normalization and rejection",
      "phase": "Verify from a clean environment",
      "path": "tests/test_prompt_formatter.py",
      "snapshot": "import pytest\n\nfrom prompt_formatter.cli import main\nfrom prompt_formatter.config import load_model\nfrom prompt_formatter.formatter import format_record\n\n\n@pytest.fixture\ndef local_config(tmp_path, monkeypatch):\n    monkeypatch.delenv(\"FORMAT_MODEL\", raising=False)\n    path = tmp_path / \"config.toml\"\n    path.write_text('model = \"fixture-model\"\\n', encoding=\"utf-8\")\n    return path\n\n\ndef test_format_record():\n    assert format_record(\"  Hello  \", \"demo\") == \"[demo] Hello\"\n\n\ndef test_blank_prompt():\n    with pytest.raises(ValueError, match=\"Prompt cannot be empty\"):\n        format_record(\"   \", \"demo\")\n",
      "highlight": [
        [
          16,
          22
        ]
      ],
      "goal": "Test prompt normalization and rejection",
      "mentor": [
        "Start with the two core formatting outcomes: a normal prompt loses surrounding whitespace and a blank prompt raises a meaningful validation exception rather than producing output."
      ],
      "check": "What does pytest.raises verify?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:41"
    },
    {
      "id": 42,
      "title": "Test config fallback and override",
      "phase": "Verify from a clean environment",
      "path": "tests/test_prompt_formatter.py",
      "snapshot": "import pytest\n\nfrom prompt_formatter.cli import main\nfrom prompt_formatter.config import load_model\nfrom prompt_formatter.formatter import format_record\n\n\n@pytest.fixture\ndef local_config(tmp_path, monkeypatch):\n    monkeypatch.delenv(\"FORMAT_MODEL\", raising=False)\n    path = tmp_path / \"config.toml\"\n    path.write_text('model = \"fixture-model\"\\n', encoding=\"utf-8\")\n    return path\n\n\ndef test_format_record():\n    assert format_record(\"  Hello  \", \"demo\") == \"[demo] Hello\"\n\n\ndef test_blank_prompt():\n    with pytest.raises(ValueError, match=\"Prompt cannot be empty\"):\n        format_record(\"   \", \"demo\")\n\n\ndef test_config_file(local_config):\n    assert load_model(local_config) == \"fixture-model\"\n\n\ndef test_config_override(local_config, monkeypatch):\n    monkeypatch.setenv(\"FORMAT_MODEL\", \" override \")\n    assert load_model(local_config) == \"override\"\n",
      "highlight": [
        [
          25,
          31
        ]
      ],
      "goal": "Test config fallback and override",
      "mentor": [
        "Test the configured model using a real temporary TOML file, then override it with an environment variable. Both tests are deterministic because the fixture controls their inputs."
      ],
      "check": "What restores the environment after the override test?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:42"
    },
    {
      "id": 43,
      "title": "Test missing and invalid configuration",
      "phase": "Verify from a clean environment",
      "path": "tests/test_prompt_formatter.py",
      "snapshot": "import pytest\n\nfrom prompt_formatter.cli import main\nfrom prompt_formatter.config import load_model\nfrom prompt_formatter.formatter import format_record\n\n\n@pytest.fixture\ndef local_config(tmp_path, monkeypatch):\n    monkeypatch.delenv(\"FORMAT_MODEL\", raising=False)\n    path = tmp_path / \"config.toml\"\n    path.write_text('model = \"fixture-model\"\\n', encoding=\"utf-8\")\n    return path\n\n\ndef test_format_record():\n    assert format_record(\"  Hello  \", \"demo\") == \"[demo] Hello\"\n\n\ndef test_blank_prompt():\n    with pytest.raises(ValueError, match=\"Prompt cannot be empty\"):\n        format_record(\"   \", \"demo\")\n\n\ndef test_config_file(local_config):\n    assert load_model(local_config) == \"fixture-model\"\n\n\ndef test_config_override(local_config, monkeypatch):\n    monkeypatch.setenv(\"FORMAT_MODEL\", \" override \")\n    assert load_model(local_config) == \"override\"\n\n\ndef test_missing_config(local_config):\n    with pytest.raises(FileNotFoundError):\n        load_model(local_config.parent / \"missing.toml\")\n\n\ndef test_invalid_override(local_config, monkeypatch):\n    monkeypatch.setenv(\"FORMAT_MODEL\", \" \")\n    with pytest.raises(ValueError, match=\"Model must be nonempty\"):\n        load_model(local_config)\n",
      "highlight": [
        [
          34,
          42
        ]
      ],
      "goal": "Test missing and invalid configuration",
      "mentor": [
        "Verify that a missing file fails explicitly and that a blank override is not silently ignored. These tests document exactly what invalid configuration means for callers."
      ],
      "check": "Should a blank override be treated as a valid model?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:43"
    },
    {
      "id": 44,
      "title": "Prepare a mixed-record CLI test",
      "phase": "Verify from a clean environment",
      "path": "tests/test_prompt_formatter.py",
      "snapshot": "import pytest\n\nfrom prompt_formatter.cli import main\nfrom prompt_formatter.config import load_model\nfrom prompt_formatter.formatter import format_record\n\n\n@pytest.fixture\ndef local_config(tmp_path, monkeypatch):\n    monkeypatch.delenv(\"FORMAT_MODEL\", raising=False)\n    path = tmp_path / \"config.toml\"\n    path.write_text('model = \"fixture-model\"\\n', encoding=\"utf-8\")\n    return path\n\n\ndef test_format_record():\n    assert format_record(\"  Hello  \", \"demo\") == \"[demo] Hello\"\n\n\ndef test_blank_prompt():\n    with pytest.raises(ValueError, match=\"Prompt cannot be empty\"):\n        format_record(\"   \", \"demo\")\n\n\ndef test_config_file(local_config):\n    assert load_model(local_config) == \"fixture-model\"\n\n\ndef test_config_override(local_config, monkeypatch):\n    monkeypatch.setenv(\"FORMAT_MODEL\", \" override \")\n    assert load_model(local_config) == \"override\"\n\n\ndef test_missing_config(local_config):\n    with pytest.raises(FileNotFoundError):\n        load_model(local_config.parent / \"missing.toml\")\n\n\ndef test_invalid_override(local_config, monkeypatch):\n    monkeypatch.setenv(\"FORMAT_MODEL\", \" \")\n    with pytest.raises(ValueError, match=\"Model must be nonempty\"):\n        load_model(local_config)\n\n\ndef test_mixed_cli(local_config, tmp_path, monkeypatch, capsys):\n    records = tmp_path / \"prompts.txt\"\n    records.write_text(\" Hello \\n\\n\", encoding=\"utf-8\")\n    monkeypatch.chdir(tmp_path)\n    monkeypatch.setattr(\"sys.argv\", [\"prompt-format\", \"--input\", \"prompts.txt\",\n                                    \"--config\", local_config.name])\n",
      "highlight": [
        [
          45,
          50
        ]
      ],
      "goal": "Prepare a mixed-record CLI test",
      "mentor": [
        "Prepare a temporary input file and change into its directory. Supply only relative argument paths to demonstrate that they refer to the caller’s current working directory."
      ],
      "check": "What does monkeypatch.chdir let us exercise?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:44"
    },
    {
      "id": 45,
      "title": "Assert mixed CLI results",
      "phase": "Verify from a clean environment",
      "path": "tests/test_prompt_formatter.py",
      "snapshot": "import pytest\n\nfrom prompt_formatter.cli import main\nfrom prompt_formatter.config import load_model\nfrom prompt_formatter.formatter import format_record\n\n\n@pytest.fixture\ndef local_config(tmp_path, monkeypatch):\n    monkeypatch.delenv(\"FORMAT_MODEL\", raising=False)\n    path = tmp_path / \"config.toml\"\n    path.write_text('model = \"fixture-model\"\\n', encoding=\"utf-8\")\n    return path\n\n\ndef test_format_record():\n    assert format_record(\"  Hello  \", \"demo\") == \"[demo] Hello\"\n\n\ndef test_blank_prompt():\n    with pytest.raises(ValueError, match=\"Prompt cannot be empty\"):\n        format_record(\"   \", \"demo\")\n\n\ndef test_config_file(local_config):\n    assert load_model(local_config) == \"fixture-model\"\n\n\ndef test_config_override(local_config, monkeypatch):\n    monkeypatch.setenv(\"FORMAT_MODEL\", \" override \")\n    assert load_model(local_config) == \"override\"\n\n\ndef test_missing_config(local_config):\n    with pytest.raises(FileNotFoundError):\n        load_model(local_config.parent / \"missing.toml\")\n\n\ndef test_invalid_override(local_config, monkeypatch):\n    monkeypatch.setenv(\"FORMAT_MODEL\", \" \")\n    with pytest.raises(ValueError, match=\"Model must be nonempty\"):\n        load_model(local_config)\n\n\ndef test_mixed_cli(local_config, tmp_path, monkeypatch, capsys):\n    records = tmp_path / \"prompts.txt\"\n    records.write_text(\" Hello \\n\\n\", encoding=\"utf-8\")\n    monkeypatch.chdir(tmp_path)\n    monkeypatch.setattr(\"sys.argv\", [\"prompt-format\", \"--input\", \"prompts.txt\",\n                                    \"--config\", local_config.name])\n    assert main() == 1\n    result = capsys.readouterr()\n    assert result.out == \"[fixture-model] Hello\\n\"\n    assert result.err == \"Record 2: Prompt cannot be empty.\\n\"\n",
      "highlight": [
        [
          51,
          54
        ]
      ],
      "goal": "Assert mixed CLI results",
      "mentor": [
        "Execute the CLI function and inspect its output streams. Assert that valid output reaches standard output, validation reaches standard error, and the exit status indicates failure."
      ],
      "check": "What does capsys capture?",
      "links": [],
      "command": null,
      "output": null,
      "focus": null,
      "eventId": "step:45"
    },
    {
      "id": 46,
      "title": "Run pytest from a clean directory",
      "phase": "Verify from a clean environment",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Run pytest from a clean directory",
      "mentor": [
        "Run the complete test suite inside the locked environment. Pytest uses temporary directories for input fixtures and the CLI test deliberately changes into an isolated directory."
      ],
      "check": "Why does the CLI test use a temporary working directory?",
      "links": [],
      "command": "PROJECT=\"$(pwd)\"; (cd \"$(mktemp -d)\" && \"$PROJECT/.venv/bin/python\" -m pytest -q \"$PROJECT/tests\")",
      "output": "Expected: 7 passed",
      "focus": null,
      "eventId": "step:46"
    },
    {
      "id": 47,
      "title": "Inspect the package source files",
      "phase": "Verify from a clean environment",
      "path": null,
      "snapshot": null,
      "highlight": [],
      "goal": "Inspect the package source files",
      "mentor": [
        "Inspect the source layout after the tests complete. The modules remain separate, with clear responsibilities, while the installed package is importable from outside the project root."
      ],
      "check": "Are source files and the virtual environment the same thing?",
      "links": [],
      "command": "find src/prompt_formatter -maxdepth 1 -type f",
      "output": "Expected paths: __init__.py, formatter.py, config.py, cli.py (order may vary).",
      "focus": null,
      "eventId": "step:47"
    }
  ],
  "result": {
    "id": 48,
    "title": "Your finished installed prompt formatter",
    "description": "The installed CLI reads explicit file paths, formats valid prompts, and reports invalid records.",
    "examples": [
      {
        "title": "Configured model and blank record",
        "url": "uv run --locked prompt-format --input prompts.txt --config config.toml",
        "method": "CLI",
        "status": "Exit 1 (intentional)",
        "body": "[demo-model] Explain Python modules\nRecord 2: Prompt cannot be empty.",
        "bodyLabel": "stdout and stderr",
        "step": 36
      },
      {
        "title": "Environment override",
        "url": "FORMAT_MODEL=override-demo uv run --locked prompt-format --input prompts.txt --config config.toml",
        "method": "CLI",
        "status": "Exit 1 (intentional)",
        "body": "[override-demo] Explain Python modules\nRecord 2: Prompt cannot be empty.",
        "bodyLabel": "stdout and stderr",
        "step": 37
      }
    ],
    "tests": {
      "command": "PROJECT=\"$(pwd)\"; (cd \"$(mktemp -d)\" && \"$PROJECT/.venv/bin/python\" -m pytest -q \"$PROJECT/tests\")",
      "total": 7,
      "failures": 0,
      "errors": 0,
      "result": "7 passed",
      "step": 46
    },
    "note": "uv lock and clean uv sync were verified using Python 3.12.16 and uv 0.13.15; seven pytest tests passed from a temporary working directory. The initial dependency setup uses the package registry; application execution is local. No real model requests."
  },
  "review": {
    "id": 49,
    "title": "Learning and confidence checklist",
    "description": "Check only abilities you can reproduce independently. This is a self-assessment, not a measured score.",
    "items": [
      {
        "id": "layout",
        "label": "I can explain why src layout prevents accidental imports.",
        "step": 6
      },
      {
        "id": "metadata",
        "label": "I can describe the project metadata and Python version range.",
        "step": 10
      },
      {
        "id": "entry",
        "label": "I can map an installed command to a Python callable.",
        "step": 11
      },
      {
        "id": "dependency",
        "label": "I can explain pinned development dependencies.",
        "step": 13
      },
      {
        "id": "lock",
        "label": "I can generate and synchronize a lockfile.",
        "step": 34
      },
      {
        "id": "import",
        "label": "I can import installed modules without changing PYTHONPATH.",
        "step": 35
      },
      {
        "id": "validation",
        "label": "I can reject blank input in a reusable function.",
        "step": 17
      },
      {
        "id": "config",
        "label": "I can explain environment variable precedence.",
        "step": 20
      },
      {
        "id": "paths",
        "label": "I can pass file paths relative to the working directory.",
        "step": 30
      },
      {
        "id": "errors",
        "label": "I can separate stdout, stderr and exit status.",
        "step": 32
      },
      {
        "id": "fixture",
        "label": "I can build a temporary pytest fixture.",
        "step": 40
      },
      {
        "id": "test",
        "label": "I can run tests from an unrelated directory.",
        "step": 46
      }
    ]
  }
};
