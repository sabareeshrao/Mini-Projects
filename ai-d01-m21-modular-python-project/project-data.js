window.MINI_REPLAY_DATA = {
  "revision": "ai-d01-m21-modular-python-project-1",
  "palette": {
    "Project foundations": "#65c9a8",
    "Build the package": "#efb675",
    "Configuration and records": "#8aa9ef",
    "Connect the CLI": "#d2a1e6",
    "Verify from a clean environment": "#ffab86"
  },
  "descriptions": {
    "Project foundations": "Metadata and environment foundations",
    "Build the package": "Reusable formatting function",
    "Configuration and records": "Local configuration and records",
    "Connect the CLI": "Installed command interface",
    "Verify from a clean environment": "Real clean-directory tests"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Metadata and safe defaults",
    "Application": "Installed package and CLI",
    "Testing": "Independent pytest verification"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Project foundations",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Declare the build backend",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Project foundations",
          "kind": "config",
          "comment": "Declare the build backend"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Declare the package identity",
          "start": 5,
          "end": 9,
          "highlight": [
            [
              5,
              9
            ]
          ],
          "domain": "Project foundations",
          "kind": "config",
          "comment": "Declare the package identity"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Declare an installed CLI command",
          "start": 11,
          "end": 12,
          "highlight": [
            [
              11,
              12
            ]
          ],
          "domain": "Project foundations",
          "kind": "config",
          "comment": "Declare an installed CLI command"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Declare the src layout",
          "start": 14,
          "end": 15,
          "highlight": [
            [
              14,
              15
            ]
          ],
          "domain": "Project foundations",
          "kind": "config",
          "comment": "Declare the src layout"
        },
        {
          "id": "pyproject.toml#block5",
          "name": "Pin the test dependency",
          "start": 17,
          "end": 18,
          "highlight": [
            [
              17,
              18
            ]
          ],
          "domain": "Project foundations",
          "kind": "config",
          "comment": "Pin the test dependency"
        }
      ]
    },
    "src/prompt_formatter/__init__.py": {
      "primary": "Build the package",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/prompt_formatter/__init__.py#block1",
          "name": "Expose the package version",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Build the package",
          "kind": "type",
          "comment": "Expose the package version"
        }
      ]
    },
    "src/prompt_formatter/formatter.py": {
      "primary": "Build the package",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/prompt_formatter/formatter.py#block1",
          "name": "Define the formatter and validate input",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Build the package",
          "kind": "method",
          "comment": "Define the formatter and validate input"
        }
      ]
    },
    "src/prompt_formatter/config.py": {
      "primary": "Configuration and records",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "src/prompt_formatter/config.py#block1",
          "name": "Import configuration tools",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Configuration and records",
          "kind": "import",
          "comment": "Import configuration tools"
        },
        {
          "id": "src/prompt_formatter/config.py#block2",
          "name": "Read the environment override",
          "start": 6,
          "end": 10,
          "highlight": [
            [
              6,
              10
            ]
          ],
          "domain": "Configuration and records",
          "kind": "method",
          "comment": "Read the environment override"
        },
        {
          "id": "src/prompt_formatter/config.py#block3",
          "name": "Reject invalid configuration",
          "start": 11,
          "end": 13,
          "highlight": [
            [
              11,
              13
            ]
          ],
          "domain": "Configuration and records",
          "kind": "method",
          "comment": "Reject invalid configuration"
        }
      ]
    },
    "config.toml": {
      "primary": "Configuration and records",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "config.toml#block1",
          "name": "Set the local model label",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Configuration and records",
          "kind": "config",
          "comment": "Set the local model label"
        }
      ]
    },
    ".env.example": {
      "primary": "Configuration and records",
      "layer": "Configuration",
      "blocks": [
        {
          "id": ".env.example#block1",
          "name": "Document the environment variable",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Configuration and records",
          "kind": "config",
          "comment": "Document the environment variable"
        }
      ]
    },
    "prompts.txt": {
      "primary": "Configuration and records",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "prompts.txt#block1",
          "name": "Add one valid record and one blank record",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Configuration and records",
          "kind": "config",
          "comment": "Add one valid record and one blank record"
        }
      ]
    },
    "src/prompt_formatter/cli.py": {
      "primary": "Connect the CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/prompt_formatter/cli.py#block1",
          "name": "Import the application modules",
          "start": 1,
          "end": 6,
          "highlight": [
            [
              1,
              6
            ]
          ],
          "domain": "Connect the CLI",
          "kind": "import",
          "comment": "Import the application modules"
        },
        {
          "id": "src/prompt_formatter/cli.py#block2",
          "name": "Read explicit CLI paths",
          "start": 9,
          "end": 13,
          "highlight": [
            [
              9,
              13
            ]
          ],
          "domain": "Connect the CLI",
          "kind": "method",
          "comment": "Read explicit CLI paths"
        },
        {
          "id": "src/prompt_formatter/cli.py#block3",
          "name": "Handle missing files and configuration",
          "start": 14,
          "end": 19,
          "highlight": [
            [
              14,
              19
            ]
          ],
          "domain": "Connect the CLI",
          "kind": "method",
          "comment": "Handle missing files and configuration"
        },
        {
          "id": "src/prompt_formatter/cli.py#block4",
          "name": "Process one record at a time",
          "start": 20,
          "end": 27,
          "highlight": [
            [
              20,
              27
            ]
          ],
          "domain": "Connect the CLI",
          "kind": "method",
          "comment": "Process one record at a time"
        }
      ]
    },
    "tests/test_prompt_formatter.py": {
      "primary": "Verify from a clean environment",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_prompt_formatter.py#block1",
          "name": "Import test and package tools",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Verify from a clean environment",
          "kind": "import",
          "comment": "Import test and package tools"
        },
        {
          "id": "tests/test_prompt_formatter.py#block2",
          "name": "Create an isolated configuration fixture",
          "start": 8,
          "end": 13,
          "highlight": [
            [
              8,
              13
            ]
          ],
          "domain": "Verify from a clean environment",
          "kind": "method",
          "comment": "Create an isolated configuration fixture"
        },
        {
          "id": "tests/test_prompt_formatter.py#block3",
          "name": "Test prompt normalization and rejection",
          "start": 16,
          "end": 22,
          "highlight": [
            [
              16,
              22
            ]
          ],
          "domain": "Verify from a clean environment",
          "kind": "method",
          "comment": "Test prompt normalization and rejection"
        },
        {
          "id": "tests/test_prompt_formatter.py#block4",
          "name": "Test config fallback and override",
          "start": 25,
          "end": 31,
          "highlight": [
            [
              25,
              31
            ]
          ],
          "domain": "Verify from a clean environment",
          "kind": "method",
          "comment": "Test config fallback and override"
        },
        {
          "id": "tests/test_prompt_formatter.py#block5",
          "name": "Test missing and invalid configuration",
          "start": 34,
          "end": 42,
          "highlight": [
            [
              34,
              42
            ]
          ],
          "domain": "Verify from a clean environment",
          "kind": "method",
          "comment": "Test missing and invalid configuration"
        },
        {
          "id": "tests/test_prompt_formatter.py#block6",
          "name": "Prepare a mixed-record CLI test",
          "start": 45,
          "end": 50,
          "highlight": [
            [
              45,
              50
            ]
          ],
          "domain": "Verify from a clean environment",
          "kind": "method",
          "comment": "Prepare a mixed-record CLI test"
        },
        {
          "id": "tests/test_prompt_formatter.py#block7",
          "name": "Assert mixed CLI results",
          "start": 51,
          "end": 54,
          "highlight": [
            [
              51,
              54
            ]
          ],
          "domain": "Verify from a clean environment",
          "kind": "method",
          "comment": "Assert mixed CLI results"
        }
      ]
    }
  },
  "phases": [
    {
      "name": "01 · Project foundations",
      "ids": [
        "pyproject.toml#block1",
        "pyproject.toml#block2",
        "pyproject.toml#block3",
        "pyproject.toml#block4",
        "pyproject.toml#block5"
      ]
    },
    {
      "name": "02 · Build the package",
      "ids": [
        "src/prompt_formatter/__init__.py#block1",
        "src/prompt_formatter/formatter.py#block1"
      ]
    },
    {
      "name": "03 · Configuration and records",
      "ids": [
        "src/prompt_formatter/config.py#block1",
        "src/prompt_formatter/config.py#block2",
        "src/prompt_formatter/config.py#block3",
        "config.toml#block1",
        ".env.example#block1",
        "prompts.txt#block1"
      ]
    },
    {
      "name": "04 · Connect the CLI",
      "ids": [
        "src/prompt_formatter/cli.py#block1",
        "src/prompt_formatter/cli.py#block2",
        "src/prompt_formatter/cli.py#block3",
        "src/prompt_formatter/cli.py#block4"
      ]
    },
    {
      "name": "05 · Verify from a clean environment",
      "ids": [
        "tests/test_prompt_formatter.py#block1",
        "tests/test_prompt_formatter.py#block2",
        "tests/test_prompt_formatter.py#block3",
        "tests/test_prompt_formatter.py#block4",
        "tests/test_prompt_formatter.py#block5",
        "tests/test_prompt_formatter.py#block6",
        "tests/test_prompt_formatter.py#block7"
      ]
    },
    {
      "name": "06 · Final output",
      "ids": []
    },
    {
      "name": "07 · Learning review",
      "ids": []
    }
  ],
  "sections": [
    [
      "Build and run",
      [
        "Project foundations",
        "Build the package",
        "Configuration and records",
        "Connect the CLI"
      ]
    ],
    [
      "Verify",
      [
        "Verify from a clean environment"
      ]
    ]
  ],
  "events": [
    {
      "id": "step:1",
      "kind": "setup",
      "title": "Locate your workspace",
      "path": null,
      "blockId": null,
      "phase": "01 · Project foundations",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: your practice directory."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create a separate project",
      "path": null,
      "blockId": null,
      "phase": "01 · Project foundations",
      "snapshot": null,
      "command": "mkdir -p ai-d01-m21-modular-python-project",
      "output": "Expected: project directory created.",
      "root": true
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the project",
      "path": null,
      "blockId": null,
      "phase": "01 · Project foundations",
      "snapshot": null,
      "command": "cd ai-d01-m21-modular-python-project",
      "output": "Expected: terminal working directory is the new project."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Check the Python version",
      "path": null,
      "blockId": null,
      "phase": "01 · Project foundations",
      "snapshot": null,
      "command": "python --version",
      "output": "Expected: Python 3.12.x"
    },
    {
      "id": "step:5",
      "kind": "setup",
      "title": "Check the uv version",
      "path": null,
      "blockId": null,
      "phase": "01 · Project foundations",
      "snapshot": null,
      "command": "uv --version",
      "output": "Expected: uv 0.13.15 (or compatible uv)."
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Create the source directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Project foundations",
      "snapshot": null,
      "command": "mkdir -p src/prompt_formatter",
      "output": "Expected: src/prompt_formatter created."
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create the test directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Project foundations",
      "snapshot": null,
      "command": "mkdir -p tests",
      "output": "Expected: tests created."
    },
    {
      "id": "file:pyproject.toml",
      "kind": "file",
      "title": "Create the project metadata file",
      "path": "pyproject.toml",
      "blockId": null,
      "phase": "01 · Project foundations",
      "snapshot": "",
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created."
    },
    {
      "id": "step:9",
      "kind": "block",
      "title": "Declare the build backend",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block1",
      "phase": "01 · Project foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:10",
      "kind": "block",
      "title": "Declare the package identity",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Project foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"prompt-formatter\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:11",
      "kind": "block",
      "title": "Declare an installed CLI command",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Project foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"prompt-formatter\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n[project.scripts]\nprompt-format = \"prompt_formatter.cli:main\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Declare the src layout",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Project foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"prompt-formatter\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n[project.scripts]\nprompt-format = \"prompt_formatter.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Pin the test dependency",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block5",
      "phase": "01 · Project foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"prompt-formatter\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n[project.scripts]\nprompt-format = \"prompt_formatter.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/prompt_formatter/__init__.py",
      "kind": "file",
      "title": "Create the package initializer",
      "path": "src/prompt_formatter/__init__.py",
      "blockId": null,
      "phase": "02 · Build the package",
      "snapshot": "",
      "command": "touch src/prompt_formatter/__init__.py",
      "output": "Expected: empty src/prompt_formatter/__init__.py created."
    },
    {
      "id": "step:15",
      "kind": "block",
      "title": "Expose the package version",
      "path": "src/prompt_formatter/__init__.py",
      "blockId": "src/prompt_formatter/__init__.py#block1",
      "phase": "02 · Build the package",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/prompt_formatter/formatter.py",
      "kind": "file",
      "title": "Create the formatting module",
      "path": "src/prompt_formatter/formatter.py",
      "blockId": null,
      "phase": "02 · Build the package",
      "snapshot": "",
      "command": "touch src/prompt_formatter/formatter.py",
      "output": "Expected: empty src/prompt_formatter/formatter.py created."
    },
    {
      "id": "step:17",
      "kind": "block",
      "title": "Define the formatter and validate input",
      "path": "src/prompt_formatter/formatter.py",
      "blockId": "src/prompt_formatter/formatter.py#block1",
      "phase": "02 · Build the package",
      "snapshot": "def format_record(prompt: str, model: str) -> str:\n    prompt = prompt.strip()\n    if not prompt:\n        raise ValueError(\"Prompt cannot be empty.\")\n    return f\"[{model}] {prompt}\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/prompt_formatter/config.py",
      "kind": "file",
      "title": "Create the configuration module",
      "path": "src/prompt_formatter/config.py",
      "blockId": null,
      "phase": "03 · Configuration and records",
      "snapshot": "",
      "command": "touch src/prompt_formatter/config.py",
      "output": "Expected: empty src/prompt_formatter/config.py created."
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Import configuration tools",
      "path": "src/prompt_formatter/config.py",
      "blockId": "src/prompt_formatter/config.py#block1",
      "phase": "03 · Configuration and records",
      "snapshot": "import os\nimport tomllib\nfrom pathlib import Path\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Read the environment override",
      "path": "src/prompt_formatter/config.py",
      "blockId": "src/prompt_formatter/config.py#block2",
      "phase": "03 · Configuration and records",
      "snapshot": "import os\nimport tomllib\nfrom pathlib import Path\n\n\ndef load_model(config_path: Path) -> str:\n    model = os.getenv(\"FORMAT_MODEL\")\n    if model is None:\n        with config_path.open(\"rb\") as handle:\n            model = tomllib.load(handle).get(\"model\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Reject invalid configuration",
      "path": "src/prompt_formatter/config.py",
      "blockId": "src/prompt_formatter/config.py#block3",
      "phase": "03 · Configuration and records",
      "snapshot": "import os\nimport tomllib\nfrom pathlib import Path\n\n\ndef load_model(config_path: Path) -> str:\n    model = os.getenv(\"FORMAT_MODEL\")\n    if model is None:\n        with config_path.open(\"rb\") as handle:\n            model = tomllib.load(handle).get(\"model\")\n    if not isinstance(model, str) or not model.strip():\n        raise ValueError(\"Model must be nonempty text.\")\n    return model.strip()\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:config.toml",
      "kind": "file",
      "title": "Create the local configuration file",
      "path": "config.toml",
      "blockId": null,
      "phase": "03 · Configuration and records",
      "snapshot": "",
      "command": "touch config.toml",
      "output": "Expected: empty config.toml created."
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Set the local model label",
      "path": "config.toml",
      "blockId": "config.toml#block1",
      "phase": "03 · Configuration and records",
      "snapshot": "model = \"demo-model\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:.env.example",
      "kind": "file",
      "title": "Create an environment template",
      "path": ".env.example",
      "blockId": null,
      "phase": "03 · Configuration and records",
      "snapshot": "",
      "command": "touch .env.example",
      "output": "Expected: empty .env.example created."
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Document the environment variable",
      "path": ".env.example",
      "blockId": ".env.example#block1",
      "phase": "03 · Configuration and records",
      "snapshot": "FORMAT_MODEL=demo-model\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:prompts.txt",
      "kind": "file",
      "title": "Create the local input file",
      "path": "prompts.txt",
      "blockId": null,
      "phase": "03 · Configuration and records",
      "snapshot": "",
      "command": "touch prompts.txt",
      "output": "Expected: empty prompts.txt created."
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Add one valid record and one blank record",
      "path": "prompts.txt",
      "blockId": "prompts.txt#block1",
      "phase": "03 · Configuration and records",
      "snapshot": "Explain Python modules\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/prompt_formatter/cli.py",
      "kind": "file",
      "title": "Create the CLI module",
      "path": "src/prompt_formatter/cli.py",
      "blockId": null,
      "phase": "04 · Connect the CLI",
      "snapshot": "",
      "command": "touch src/prompt_formatter/cli.py",
      "output": "Expected: empty src/prompt_formatter/cli.py created."
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Import the application modules",
      "path": "src/prompt_formatter/cli.py",
      "blockId": "src/prompt_formatter/cli.py#block1",
      "phase": "04 · Connect the CLI",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom .config import load_model\nfrom .formatter import format_record\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Read explicit CLI paths",
      "path": "src/prompt_formatter/cli.py",
      "blockId": "src/prompt_formatter/cli.py#block2",
      "phase": "04 · Connect the CLI",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom .config import load_model\nfrom .formatter import format_record\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Format local prompt records.\")\n    parser.add_argument(\"--input\", required=True, type=Path)\n    parser.add_argument(\"--config\", required=True, type=Path)\n    args = parser.parse_args()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Handle missing files and configuration",
      "path": "src/prompt_formatter/cli.py",
      "blockId": "src/prompt_formatter/cli.py#block3",
      "phase": "04 · Connect the CLI",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom .config import load_model\nfrom .formatter import format_record\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Format local prompt records.\")\n    parser.add_argument(\"--input\", required=True, type=Path)\n    parser.add_argument(\"--config\", required=True, type=Path)\n    args = parser.parse_args()\n    try:\n        model = load_model(args.config)\n        records = args.input.read_text(encoding=\"utf-8\").splitlines()\n    except (OSError, ValueError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Process one record at a time",
      "path": "src/prompt_formatter/cli.py",
      "blockId": "src/prompt_formatter/cli.py#block4",
      "phase": "04 · Connect the CLI",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom .config import load_model\nfrom .formatter import format_record\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Format local prompt records.\")\n    parser.add_argument(\"--input\", required=True, type=Path)\n    parser.add_argument(\"--config\", required=True, type=Path)\n    args = parser.parse_args()\n    try:\n        model = load_model(args.config)\n        records = args.input.read_text(encoding=\"utf-8\").splitlines()\n    except (OSError, ValueError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    status = 0\n    for number, prompt in enumerate(records, start=1):\n        try:\n            print(format_record(prompt, model))\n        except ValueError as error:\n            print(f\"Record {number}: {error}\", file=sys.stderr)\n            status = 1\n    return status\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "setup",
      "title": "Generate the dependency lock",
      "path": null,
      "blockId": null,
      "phase": "05 · Verify from a clean environment",
      "snapshot": null,
      "command": "uv lock --python 3.12",
      "output": "Expected: uv.lock generated with resolved versions."
    },
    {
      "id": "step:34",
      "kind": "setup",
      "title": "Install into a fresh environment",
      "path": null,
      "blockId": null,
      "phase": "05 · Verify from a clean environment",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Expected: creates .venv, installs the package and locked test dependencies."
    },
    {
      "id": "step:35",
      "kind": "setup",
      "title": "Check installed package and version",
      "path": null,
      "blockId": null,
      "phase": "05 · Verify from a clean environment",
      "snapshot": null,
      "command": "uv run --locked python -c \"import prompt_formatter; print(prompt_formatter.__version__)\"",
      "output": "Expected:\n0.1.0"
    },
    {
      "id": "step:36",
      "kind": "setup",
      "title": "Run both local prompt records",
      "path": null,
      "blockId": null,
      "phase": "05 · Verify from a clean environment",
      "snapshot": null,
      "command": "uv run --locked prompt-format --input prompts.txt --config config.toml",
      "output": "Expected stdout:\n[demo-model] Explain Python modules\nExpected stderr:\nRecord 2: Prompt cannot be empty.\nExit 1 (intentional)"
    },
    {
      "id": "step:37",
      "kind": "setup",
      "title": "Override the model in the shell",
      "path": null,
      "blockId": null,
      "phase": "05 · Verify from a clean environment",
      "snapshot": null,
      "command": "FORMAT_MODEL=override-demo uv run --locked prompt-format --input prompts.txt --config config.toml",
      "output": "Expected stdout:\n[override-demo] Explain Python modules\nExpected stderr:\nRecord 2: Prompt cannot be empty.\nExit 1 (intentional)"
    },
    {
      "id": "file:tests/test_prompt_formatter.py",
      "kind": "file",
      "title": "Create the pytest file",
      "path": "tests/test_prompt_formatter.py",
      "blockId": null,
      "phase": "05 · Verify from a clean environment",
      "snapshot": "",
      "command": "touch tests/test_prompt_formatter.py",
      "output": "Expected: empty tests/test_prompt_formatter.py created."
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Import test and package tools",
      "path": "tests/test_prompt_formatter.py",
      "blockId": "tests/test_prompt_formatter.py#block1",
      "phase": "05 · Verify from a clean environment",
      "snapshot": "import pytest\n\nfrom prompt_formatter.cli import main\nfrom prompt_formatter.config import load_model\nfrom prompt_formatter.formatter import format_record\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Create an isolated configuration fixture",
      "path": "tests/test_prompt_formatter.py",
      "blockId": "tests/test_prompt_formatter.py#block2",
      "phase": "05 · Verify from a clean environment",
      "snapshot": "import pytest\n\nfrom prompt_formatter.cli import main\nfrom prompt_formatter.config import load_model\nfrom prompt_formatter.formatter import format_record\n\n\n@pytest.fixture\ndef local_config(tmp_path, monkeypatch):\n    monkeypatch.delenv(\"FORMAT_MODEL\", raising=False)\n    path = tmp_path / \"config.toml\"\n    path.write_text('model = \"fixture-model\"\\n', encoding=\"utf-8\")\n    return path\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Test prompt normalization and rejection",
      "path": "tests/test_prompt_formatter.py",
      "blockId": "tests/test_prompt_formatter.py#block3",
      "phase": "05 · Verify from a clean environment",
      "snapshot": "import pytest\n\nfrom prompt_formatter.cli import main\nfrom prompt_formatter.config import load_model\nfrom prompt_formatter.formatter import format_record\n\n\n@pytest.fixture\ndef local_config(tmp_path, monkeypatch):\n    monkeypatch.delenv(\"FORMAT_MODEL\", raising=False)\n    path = tmp_path / \"config.toml\"\n    path.write_text('model = \"fixture-model\"\\n', encoding=\"utf-8\")\n    return path\n\n\ndef test_format_record():\n    assert format_record(\"  Hello  \", \"demo\") == \"[demo] Hello\"\n\n\ndef test_blank_prompt():\n    with pytest.raises(ValueError, match=\"Prompt cannot be empty\"):\n        format_record(\"   \", \"demo\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Test config fallback and override",
      "path": "tests/test_prompt_formatter.py",
      "blockId": "tests/test_prompt_formatter.py#block4",
      "phase": "05 · Verify from a clean environment",
      "snapshot": "import pytest\n\nfrom prompt_formatter.cli import main\nfrom prompt_formatter.config import load_model\nfrom prompt_formatter.formatter import format_record\n\n\n@pytest.fixture\ndef local_config(tmp_path, monkeypatch):\n    monkeypatch.delenv(\"FORMAT_MODEL\", raising=False)\n    path = tmp_path / \"config.toml\"\n    path.write_text('model = \"fixture-model\"\\n', encoding=\"utf-8\")\n    return path\n\n\ndef test_format_record():\n    assert format_record(\"  Hello  \", \"demo\") == \"[demo] Hello\"\n\n\ndef test_blank_prompt():\n    with pytest.raises(ValueError, match=\"Prompt cannot be empty\"):\n        format_record(\"   \", \"demo\")\n\n\ndef test_config_file(local_config):\n    assert load_model(local_config) == \"fixture-model\"\n\n\ndef test_config_override(local_config, monkeypatch):\n    monkeypatch.setenv(\"FORMAT_MODEL\", \" override \")\n    assert load_model(local_config) == \"override\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Test missing and invalid configuration",
      "path": "tests/test_prompt_formatter.py",
      "blockId": "tests/test_prompt_formatter.py#block5",
      "phase": "05 · Verify from a clean environment",
      "snapshot": "import pytest\n\nfrom prompt_formatter.cli import main\nfrom prompt_formatter.config import load_model\nfrom prompt_formatter.formatter import format_record\n\n\n@pytest.fixture\ndef local_config(tmp_path, monkeypatch):\n    monkeypatch.delenv(\"FORMAT_MODEL\", raising=False)\n    path = tmp_path / \"config.toml\"\n    path.write_text('model = \"fixture-model\"\\n', encoding=\"utf-8\")\n    return path\n\n\ndef test_format_record():\n    assert format_record(\"  Hello  \", \"demo\") == \"[demo] Hello\"\n\n\ndef test_blank_prompt():\n    with pytest.raises(ValueError, match=\"Prompt cannot be empty\"):\n        format_record(\"   \", \"demo\")\n\n\ndef test_config_file(local_config):\n    assert load_model(local_config) == \"fixture-model\"\n\n\ndef test_config_override(local_config, monkeypatch):\n    monkeypatch.setenv(\"FORMAT_MODEL\", \" override \")\n    assert load_model(local_config) == \"override\"\n\n\ndef test_missing_config(local_config):\n    with pytest.raises(FileNotFoundError):\n        load_model(local_config.parent / \"missing.toml\")\n\n\ndef test_invalid_override(local_config, monkeypatch):\n    monkeypatch.setenv(\"FORMAT_MODEL\", \" \")\n    with pytest.raises(ValueError, match=\"Model must be nonempty\"):\n        load_model(local_config)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Prepare a mixed-record CLI test",
      "path": "tests/test_prompt_formatter.py",
      "blockId": "tests/test_prompt_formatter.py#block6",
      "phase": "05 · Verify from a clean environment",
      "snapshot": "import pytest\n\nfrom prompt_formatter.cli import main\nfrom prompt_formatter.config import load_model\nfrom prompt_formatter.formatter import format_record\n\n\n@pytest.fixture\ndef local_config(tmp_path, monkeypatch):\n    monkeypatch.delenv(\"FORMAT_MODEL\", raising=False)\n    path = tmp_path / \"config.toml\"\n    path.write_text('model = \"fixture-model\"\\n', encoding=\"utf-8\")\n    return path\n\n\ndef test_format_record():\n    assert format_record(\"  Hello  \", \"demo\") == \"[demo] Hello\"\n\n\ndef test_blank_prompt():\n    with pytest.raises(ValueError, match=\"Prompt cannot be empty\"):\n        format_record(\"   \", \"demo\")\n\n\ndef test_config_file(local_config):\n    assert load_model(local_config) == \"fixture-model\"\n\n\ndef test_config_override(local_config, monkeypatch):\n    monkeypatch.setenv(\"FORMAT_MODEL\", \" override \")\n    assert load_model(local_config) == \"override\"\n\n\ndef test_missing_config(local_config):\n    with pytest.raises(FileNotFoundError):\n        load_model(local_config.parent / \"missing.toml\")\n\n\ndef test_invalid_override(local_config, monkeypatch):\n    monkeypatch.setenv(\"FORMAT_MODEL\", \" \")\n    with pytest.raises(ValueError, match=\"Model must be nonempty\"):\n        load_model(local_config)\n\n\ndef test_mixed_cli(local_config, tmp_path, monkeypatch, capsys):\n    records = tmp_path / \"prompts.txt\"\n    records.write_text(\" Hello \\n\\n\", encoding=\"utf-8\")\n    monkeypatch.chdir(tmp_path)\n    monkeypatch.setattr(\"sys.argv\", [\"prompt-format\", \"--input\", \"prompts.txt\",\n                                    \"--config\", local_config.name])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Assert mixed CLI results",
      "path": "tests/test_prompt_formatter.py",
      "blockId": "tests/test_prompt_formatter.py#block7",
      "phase": "05 · Verify from a clean environment",
      "snapshot": "import pytest\n\nfrom prompt_formatter.cli import main\nfrom prompt_formatter.config import load_model\nfrom prompt_formatter.formatter import format_record\n\n\n@pytest.fixture\ndef local_config(tmp_path, monkeypatch):\n    monkeypatch.delenv(\"FORMAT_MODEL\", raising=False)\n    path = tmp_path / \"config.toml\"\n    path.write_text('model = \"fixture-model\"\\n', encoding=\"utf-8\")\n    return path\n\n\ndef test_format_record():\n    assert format_record(\"  Hello  \", \"demo\") == \"[demo] Hello\"\n\n\ndef test_blank_prompt():\n    with pytest.raises(ValueError, match=\"Prompt cannot be empty\"):\n        format_record(\"   \", \"demo\")\n\n\ndef test_config_file(local_config):\n    assert load_model(local_config) == \"fixture-model\"\n\n\ndef test_config_override(local_config, monkeypatch):\n    monkeypatch.setenv(\"FORMAT_MODEL\", \" override \")\n    assert load_model(local_config) == \"override\"\n\n\ndef test_missing_config(local_config):\n    with pytest.raises(FileNotFoundError):\n        load_model(local_config.parent / \"missing.toml\")\n\n\ndef test_invalid_override(local_config, monkeypatch):\n    monkeypatch.setenv(\"FORMAT_MODEL\", \" \")\n    with pytest.raises(ValueError, match=\"Model must be nonempty\"):\n        load_model(local_config)\n\n\ndef test_mixed_cli(local_config, tmp_path, monkeypatch, capsys):\n    records = tmp_path / \"prompts.txt\"\n    records.write_text(\" Hello \\n\\n\", encoding=\"utf-8\")\n    monkeypatch.chdir(tmp_path)\n    monkeypatch.setattr(\"sys.argv\", [\"prompt-format\", \"--input\", \"prompts.txt\",\n                                    \"--config\", local_config.name])\n    assert main() == 1\n    result = capsys.readouterr()\n    assert result.out == \"[fixture-model] Hello\\n\"\n    assert result.err == \"Record 2: Prompt cannot be empty.\\n\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "setup",
      "title": "Run pytest from a clean directory",
      "path": null,
      "blockId": null,
      "phase": "05 · Verify from a clean environment",
      "snapshot": null,
      "command": "PROJECT=\"$(pwd)\"; (cd \"$(mktemp -d)\" && \"$PROJECT/.venv/bin/python\" -m pytest -q \"$PROJECT/tests\")",
      "output": "Expected: 7 passed"
    },
    {
      "id": "step:47",
      "kind": "setup",
      "title": "Inspect the package source files",
      "path": null,
      "blockId": null,
      "phase": "05 · Verify from a clean environment",
      "snapshot": null,
      "command": "find src/prompt_formatter -maxdepth 1 -type f",
      "output": "Expected paths: __init__.py, formatter.py, config.py, cli.py (order may vary)."
    },
    {
      "id": "step:48",
      "kind": "result",
      "title": "Your finished installed prompt formatter",
      "path": null,
      "blockId": null,
      "phase": "06 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "review",
      "title": "Learning and confidence checklist",
      "path": null,
      "blockId": null,
      "phase": "07 · Learning review",
      "snapshot": null,
      "command": null,
      "output": null
    }
  ],
  "edges": [
    {
      "from": "pyproject.toml#block3",
      "to": "src/prompt_formatter/cli.py#block2",
      "evidence": "The entry point imports prompt_formatter.cli:main."
    },
    {
      "from": "src/prompt_formatter/cli.py#block1",
      "to": "src/prompt_formatter/formatter.py#block1",
      "evidence": "The CLI imports format_record from its sibling module."
    },
    {
      "from": "src/prompt_formatter/cli.py#block3",
      "to": "src/prompt_formatter/config.py#block2",
      "evidence": "main calls load_model with the chosen config path."
    },
    {
      "from": "src/prompt_formatter/cli.py#block4",
      "to": "src/prompt_formatter/formatter.py#block1",
      "evidence": "main calls format_record for each input record."
    },
    {
      "from": "tests/test_prompt_formatter.py#block3",
      "to": "src/prompt_formatter/formatter.py#block1",
      "evidence": "Tests exercise the formatting function directly."
    },
    {
      "from": "tests/test_prompt_formatter.py#block4",
      "to": "src/prompt_formatter/config.py#block2",
      "evidence": "Tests verify the precedence rules."
    },
    {
      "from": "tests/test_prompt_formatter.py#block7",
      "to": "src/prompt_formatter/cli.py#block4",
      "evidence": "The CLI test checks actual output and exit status."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
