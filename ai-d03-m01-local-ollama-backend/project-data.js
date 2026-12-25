window.MINI_REPLAY_DATA = {
  "revision": "ai-d03-m01-local-ollama-backend-1",
  "palette": {
    "Package foundations": "#65c9a8",
    "Backend configuration": "#efb675",
    "Model response contract": "#8aa9ef",
    "Backend selection": "#d2a1e6",
    "CLI and verification": "#ffab86",
    "Tests and demonstrations": "#94cbe9"
  },
  "descriptions": {
    "Package foundations": "Locked environment and installed package",
    "Backend configuration": "Explicit local/API configuration",
    "Model response contract": "Provider-neutral response contract",
    "Backend selection": "Real SDK selection and safe invocation",
    "CLI and verification": "Installed command and error display",
    "Tests and demonstrations": "Fixtures, wire tests and real CLI verification"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Pinned dependencies and explicit settings",
    "Application": "Adapter, contracts and CLI",
    "Testing": "Offline contract and transport checks"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Package foundations",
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
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Declare the build backend"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Name the backend adapter package",
          "start": 4,
          "end": 8,
          "highlight": [
            [
              5,
              8
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Name the backend adapter package"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Pin chat and validation dependencies",
          "start": 9,
          "end": 16,
          "highlight": [
            [
              9,
              16
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Pin chat and validation dependencies"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Expose the command and test dependency",
          "start": 17,
          "end": 25,
          "highlight": [
            [
              18,
              25
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Expose the command and test dependency"
        }
      ]
    },
    "src/switchable_llm/__init__.py": {
      "primary": "Package foundations",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/switchable_llm/__init__.py#block1",
          "name": "Record the public version",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Package foundations",
          "kind": "declaration",
          "comment": "Record the public version"
        }
      ]
    },
    "src/switchable_llm/config.py": {
      "primary": "Backend configuration",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/switchable_llm/config.py#block1",
          "name": "Import configuration building blocks",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Backend configuration",
          "kind": "import",
          "comment": "Import configuration building blocks"
        },
        {
          "id": "src/switchable_llm/config.py#block2",
          "name": "Define controlled backend errors",
          "start": 4,
          "end": 9,
          "highlight": [
            [
              6,
              9
            ]
          ],
          "domain": "Backend configuration",
          "kind": "type",
          "comment": "Define controlled backend errors"
        },
        {
          "id": "src/switchable_llm/config.py#block3",
          "name": "Define the settings record",
          "start": 10,
          "end": 16,
          "highlight": [
            [
              12,
              16
            ]
          ],
          "domain": "Backend configuration",
          "kind": "type",
          "comment": "Define the settings record"
        },
        {
          "id": "src/switchable_llm/config.py#block4",
          "name": "Default to local and reject unknown modes",
          "start": 17,
          "end": 24,
          "highlight": [
            [
              19,
              24
            ]
          ],
          "domain": "Backend configuration",
          "kind": "method",
          "comment": "Default to local and reject unknown modes"
        },
        {
          "id": "src/switchable_llm/config.py#block5",
          "name": "Require explicit API credentials and model",
          "start": 25,
          "end": 29,
          "highlight": [
            [
              25,
              29
            ]
          ],
          "domain": "Backend configuration",
          "kind": "declaration",
          "comment": "Require explicit API credentials and model"
        }
      ]
    },
    "src/switchable_llm/adapter.py": {
      "primary": "Model response contract",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/switchable_llm/adapter.py#block1",
          "name": "Import response and timing primitives",
          "start": 1,
          "end": 4,
          "highlight": [
            [
              1,
              4
            ]
          ],
          "domain": "Model response contract",
          "kind": "import",
          "comment": "Import response and timing primitives"
        },
        {
          "id": "src/switchable_llm/adapter.py#block2",
          "name": "Import pinned model integrations",
          "start": 5,
          "end": 12,
          "highlight": [
            [
              6,
              12
            ]
          ],
          "domain": "Model response contract",
          "kind": "import",
          "comment": "Import pinned model integrations"
        },
        {
          "id": "src/switchable_llm/adapter.py#block3",
          "name": "Describe the minimal chat client interface",
          "start": 13,
          "end": 16,
          "highlight": [
            [
              15,
              16
            ]
          ],
          "domain": "Model response contract",
          "kind": "type",
          "comment": "Describe the minimal chat client interface"
        },
        {
          "id": "src/switchable_llm/adapter.py#block4",
          "name": "Define the tiny structured output schema",
          "start": 17,
          "end": 22,
          "highlight": [
            [
              19,
              22
            ]
          ],
          "domain": "Model response contract",
          "kind": "type",
          "comment": "Define the tiny structured output schema"
        },
        {
          "id": "src/switchable_llm/adapter.py#block5",
          "name": "Define a provider-neutral reply",
          "start": 23,
          "end": 32,
          "highlight": [
            [
              25,
              32
            ]
          ],
          "domain": "Model response contract",
          "kind": "type",
          "comment": "Define a provider-neutral reply"
        },
        {
          "id": "src/switchable_llm/adapter.py#block6",
          "name": "Preserve usage and elapsed time",
          "start": 33,
          "end": 34,
          "highlight": [
            [
              33,
              34
            ]
          ],
          "domain": "Model response contract",
          "kind": "declaration",
          "comment": "Preserve usage and elapsed time"
        },
        {
          "id": "src/switchable_llm/adapter.py#block7",
          "name": "Add a deterministic fixture client",
          "start": 35,
          "end": 43,
          "highlight": [
            [
              37,
              43
            ]
          ],
          "domain": "Model response contract",
          "kind": "type",
          "comment": "Add a deterministic fixture client"
        },
        {
          "id": "src/switchable_llm/adapter.py#block8",
          "name": "Return fixture text and structured JSON",
          "start": 44,
          "end": 48,
          "highlight": [
            [
              44,
              48
            ]
          ],
          "domain": "Model response contract",
          "kind": "declaration",
          "comment": "Return fixture text and structured JSON"
        },
        {
          "id": "src/switchable_llm/adapter.py#block9",
          "name": "Connect the adapter to its chosen client",
          "start": 49,
          "end": 55,
          "highlight": [
            [
              51,
              55
            ]
          ],
          "domain": "Backend selection",
          "kind": "type",
          "comment": "Connect the adapter to its chosen client"
        },
        {
          "id": "src/switchable_llm/adapter.py#block10",
          "name": "Validate the prompt and build role messages",
          "start": 56,
          "end": 63,
          "highlight": [
            [
              57,
              63
            ]
          ],
          "domain": "Backend selection",
          "kind": "method",
          "comment": "Validate the prompt and build role messages"
        },
        {
          "id": "src/switchable_llm/adapter.py#block11",
          "name": "Invoke under a tracing-disabled boundary",
          "start": 64,
          "end": 71,
          "highlight": [
            [
              64,
              71
            ]
          ],
          "domain": "Backend selection",
          "kind": "declaration",
          "comment": "Invoke under a tracing-disabled boundary"
        },
        {
          "id": "src/switchable_llm/adapter.py#block12",
          "name": "Reject non-text and malformed structured output",
          "start": 72,
          "end": 79,
          "highlight": [
            [
              72,
              79
            ]
          ],
          "domain": "Backend selection",
          "kind": "declaration",
          "comment": "Reject non-text and malformed structured output"
        },
        {
          "id": "src/switchable_llm/adapter.py#block13",
          "name": "Return measured provenance and usage",
          "start": 80,
          "end": 85,
          "highlight": [
            [
              80,
              85
            ]
          ],
          "domain": "Backend selection",
          "kind": "declaration",
          "comment": "Return measured provenance and usage"
        },
        {
          "id": "src/switchable_llm/adapter.py#block14",
          "name": "Begin the backend factory",
          "start": 86,
          "end": 91,
          "highlight": [
            [
              88,
              91
            ]
          ],
          "domain": "Backend selection",
          "kind": "method",
          "comment": "Begin the backend factory"
        },
        {
          "id": "src/switchable_llm/adapter.py#block15",
          "name": "Instantiate the local ChatOllama model",
          "start": 92,
          "end": 98,
          "highlight": [
            [
              92,
              98
            ]
          ],
          "domain": "Backend selection",
          "kind": "declaration",
          "comment": "Instantiate the local ChatOllama model"
        },
        {
          "id": "src/switchable_llm/adapter.py#block16",
          "name": "Instantiate OpenAI only for the explicit API branch",
          "start": 99,
          "end": 105,
          "highlight": [
            [
              99,
              105
            ]
          ],
          "domain": "Backend selection",
          "kind": "declaration",
          "comment": "Instantiate OpenAI only for the explicit API branch"
        }
      ]
    },
    "src/switchable_llm/cli.py": {
      "primary": "CLI and verification",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/switchable_llm/cli.py#block1",
          "name": "Import CLI tools and adapter factory",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "CLI and verification",
          "kind": "import",
          "comment": "Import CLI tools and adapter factory"
        },
        {
          "id": "src/switchable_llm/cli.py#block2",
          "name": "Declare prompt and demonstration flags",
          "start": 6,
          "end": 13,
          "highlight": [
            [
              8,
              13
            ]
          ],
          "domain": "CLI and verification",
          "kind": "method",
          "comment": "Declare prompt and demonstration flags"
        },
        {
          "id": "src/switchable_llm/cli.py#block3",
          "name": "Handle model errors without tracebacks",
          "start": 14,
          "end": 18,
          "highlight": [
            [
              14,
              18
            ]
          ],
          "domain": "CLI and verification",
          "kind": "declaration",
          "comment": "Handle model errors without tracebacks"
        },
        {
          "id": "src/switchable_llm/cli.py#block4",
          "name": "Print the selected backend and result",
          "start": 19,
          "end": 21,
          "highlight": [
            [
              19,
              21
            ]
          ],
          "domain": "CLI and verification",
          "kind": "declaration",
          "comment": "Print the selected backend and result"
        }
      ]
    },
    "tests/test_adapter.py": {
      "primary": "Tests and demonstrations",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_adapter.py#block1",
          "name": "Import test helpers and the adapter module",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Tests and demonstrations",
          "kind": "import",
          "comment": "Import test helpers and the adapter module"
        },
        {
          "id": "tests/test_adapter.py#block2",
          "name": "Isolate environment configuration in every test",
          "start": 9,
          "end": 14,
          "highlight": [
            [
              11,
              14
            ]
          ],
          "domain": "Tests and demonstrations",
          "kind": "method",
          "comment": "Isolate environment configuration in every test"
        },
        {
          "id": "tests/test_adapter.py#block3",
          "name": "Test default local and reject invalid backend",
          "start": 15,
          "end": 25,
          "highlight": [
            [
              17,
              25
            ]
          ],
          "domain": "Tests and demonstrations",
          "kind": "method",
          "comment": "Test default local and reject invalid backend"
        },
        {
          "id": "tests/test_adapter.py#block4",
          "name": "Test the missing API configuration gate",
          "start": 26,
          "end": 32,
          "highlight": [
            [
              28,
              32
            ]
          ],
          "domain": "Tests and demonstrations",
          "kind": "method",
          "comment": "Test the missing API configuration gate"
        },
        {
          "id": "tests/test_adapter.py#block5",
          "name": "Test fixture text with unknown token counts",
          "start": 33,
          "end": 40,
          "highlight": [
            [
              35,
              40
            ]
          ],
          "domain": "Tests and demonstrations",
          "kind": "method",
          "comment": "Test fixture text with unknown token counts"
        },
        {
          "id": "tests/test_adapter.py#block6",
          "name": "Test the tiny structured reply",
          "start": 41,
          "end": 46,
          "highlight": [
            [
              43,
              46
            ]
          ],
          "domain": "Tests and demonstrations",
          "kind": "method",
          "comment": "Test the tiny structured reply"
        },
        {
          "id": "tests/test_adapter.py#block7",
          "name": "Test explicit failures through the same adapter",
          "start": 47,
          "end": 56,
          "highlight": [
            [
              49,
              56
            ]
          ],
          "domain": "Tests and demonstrations",
          "kind": "method",
          "comment": "Test explicit failures through the same adapter"
        },
        {
          "id": "tests/test_adapter.py#block8",
          "name": "Reject wrong JSON types instead of coercing them",
          "start": 57,
          "end": 64,
          "highlight": [
            [
              59,
              64
            ]
          ],
          "domain": "Tests and demonstrations",
          "kind": "method",
          "comment": "Reject wrong JSON types instead of coercing them"
        },
        {
          "id": "tests/test_adapter.py#block9",
          "name": "Verify blank prompt never invokes the client",
          "start": 65,
          "end": 71,
          "highlight": [
            [
              67,
              71
            ]
          ],
          "domain": "Tests and demonstrations",
          "kind": "method",
          "comment": "Verify blank prompt never invokes the client"
        },
        {
          "id": "tests/test_adapter.py#block10",
          "name": "Test explicit API fixture selection",
          "start": 72,
          "end": 80,
          "highlight": [
            [
              74,
              80
            ]
          ],
          "domain": "Tests and demonstrations",
          "kind": "method",
          "comment": "Test explicit API fixture selection"
        },
        {
          "id": "tests/test_adapter.py#block11",
          "name": "Capture the actual Ollama SDK request",
          "start": 81,
          "end": 90,
          "highlight": [
            [
              83,
              90
            ]
          ],
          "domain": "Tests and demonstrations",
          "kind": "method",
          "comment": "Capture the actual Ollama SDK request"
        },
        {
          "id": "tests/test_adapter.py#block12",
          "name": "Supply an Ollama protocol fixture and verify it",
          "start": 91,
          "end": 98,
          "highlight": [
            [
              91,
              98
            ]
          ],
          "domain": "Tests and demonstrations",
          "kind": "method",
          "comment": "Supply an Ollama protocol fixture and verify it"
        },
        {
          "id": "tests/test_adapter.py#block13",
          "name": "Assert local SDK reply and forbid API fallback",
          "start": 99,
          "end": 103,
          "highlight": [
            [
              99,
              103
            ]
          ],
          "domain": "Tests and demonstrations",
          "kind": "declaration",
          "comment": "Assert local SDK reply and forbid API fallback"
        },
        {
          "id": "tests/test_adapter.py#block14",
          "name": "Simulate an Ollama connection refusal",
          "start": 104,
          "end": 112,
          "highlight": [
            [
              106,
              112
            ]
          ],
          "domain": "Tests and demonstrations",
          "kind": "method",
          "comment": "Simulate an Ollama connection refusal"
        },
        {
          "id": "tests/test_adapter.py#block15",
          "name": "Confirm failure closes without external requests",
          "start": 113,
          "end": 117,
          "highlight": [
            [
              113,
              117
            ]
          ],
          "domain": "Tests and demonstrations",
          "kind": "declaration",
          "comment": "Confirm failure closes without external requests"
        },
        {
          "id": "tests/test_adapter.py#block16",
          "name": "Test explicit OpenAI SDK request configuration",
          "start": 118,
          "end": 127,
          "highlight": [
            [
              120,
              127
            ]
          ],
          "domain": "Tests and demonstrations",
          "kind": "method",
          "comment": "Test explicit OpenAI SDK request configuration"
        },
        {
          "id": "tests/test_adapter.py#block17",
          "name": "Return a scripted provider response",
          "start": 128,
          "end": 135,
          "highlight": [
            [
              128,
              135
            ]
          ],
          "domain": "Tests and demonstrations",
          "kind": "declaration",
          "comment": "Return a scripted provider response"
        },
        {
          "id": "tests/test_adapter.py#block18",
          "name": "Verify the API path without contacting OpenAI",
          "start": 136,
          "end": 142,
          "highlight": [
            [
              136,
              142
            ]
          ],
          "domain": "Tests and demonstrations",
          "kind": "method",
          "comment": "Verify the API path without contacting OpenAI"
        }
      ]
    }
  },
  "phases": [
    {
      "name": "01 · Package foundations",
      "ids": [
        "pyproject.toml#block1",
        "pyproject.toml#block2",
        "pyproject.toml#block3",
        "pyproject.toml#block4",
        "src/switchable_llm/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Backend configuration",
      "ids": [
        "src/switchable_llm/config.py#block1",
        "src/switchable_llm/config.py#block2",
        "src/switchable_llm/config.py#block3",
        "src/switchable_llm/config.py#block4",
        "src/switchable_llm/config.py#block5"
      ]
    },
    {
      "name": "03 · Model response contract",
      "ids": [
        "src/switchable_llm/adapter.py#block1",
        "src/switchable_llm/adapter.py#block2",
        "src/switchable_llm/adapter.py#block3",
        "src/switchable_llm/adapter.py#block4",
        "src/switchable_llm/adapter.py#block5",
        "src/switchable_llm/adapter.py#block6",
        "src/switchable_llm/adapter.py#block7",
        "src/switchable_llm/adapter.py#block8"
      ]
    },
    {
      "name": "04 · Backend selection",
      "ids": [
        "src/switchable_llm/adapter.py#block9",
        "src/switchable_llm/adapter.py#block10",
        "src/switchable_llm/adapter.py#block11",
        "src/switchable_llm/adapter.py#block12",
        "src/switchable_llm/adapter.py#block13",
        "src/switchable_llm/adapter.py#block14",
        "src/switchable_llm/adapter.py#block15",
        "src/switchable_llm/adapter.py#block16"
      ]
    },
    {
      "name": "05 · CLI and verification",
      "ids": [
        "src/switchable_llm/cli.py#block1",
        "src/switchable_llm/cli.py#block2",
        "src/switchable_llm/cli.py#block3",
        "src/switchable_llm/cli.py#block4"
      ]
    },
    {
      "name": "06 · Tests and demonstrations",
      "ids": [
        "tests/test_adapter.py#block1",
        "tests/test_adapter.py#block2",
        "tests/test_adapter.py#block3",
        "tests/test_adapter.py#block4",
        "tests/test_adapter.py#block5",
        "tests/test_adapter.py#block6",
        "tests/test_adapter.py#block7",
        "tests/test_adapter.py#block8",
        "tests/test_adapter.py#block9",
        "tests/test_adapter.py#block10",
        "tests/test_adapter.py#block11",
        "tests/test_adapter.py#block12",
        "tests/test_adapter.py#block13",
        "tests/test_adapter.py#block14",
        "tests/test_adapter.py#block15",
        "tests/test_adapter.py#block16",
        "tests/test_adapter.py#block17",
        "tests/test_adapter.py#block18"
      ]
    }
  ],
  "sections": [
    [
      "Build the adapter",
      [
        "Package foundations",
        "Backend configuration",
        "Model response contract",
        "Backend selection",
        "CLI and verification"
      ]
    ],
    [
      "Verify and run",
      [
        "Tests and demonstrations"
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
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: your practice directory."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create the project directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p ai-d03-m01-local-ollama-backend",
      "output": "Expected: project directory created.",
      "root": true
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the project",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "cd ai-d03-m01-local-ollama-backend",
      "output": "Expected: shell now inside the practice project."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Check Python",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "python --version",
      "output": "Python 3.12.16 (example verified environment)"
    },
    {
      "id": "step:5",
      "kind": "setup",
      "title": "Check uv",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "uv --version",
      "output": "uv 0.13.15 (example verified environment)"
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Check local Ollama availability",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "ollama --version",
      "output": "Expected when installed: Ollama version. If missing, install from https://ollama.com/download. Not available in the verification environment."
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create the source package directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p src/switchable_llm",
      "output": "Expected: src/switchable_llm created.",
      "folder": "src/switchable_llm"
    },
    {
      "id": "step:8",
      "kind": "setup",
      "title": "Create the test directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p tests",
      "output": "Expected: tests directory created.",
      "folder": "tests"
    },
    {
      "id": "file:pyproject.toml",
      "kind": "file",
      "title": "Create the Python project metadata",
      "path": "pyproject.toml",
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": "",
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created."
    },
    {
      "id": "step:10",
      "kind": "block",
      "title": "Declare the build backend",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block1",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:11",
      "kind": "block",
      "title": "Name the backend adapter package",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"switchable-llm\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Pin chat and validation dependencies",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"switchable-llm\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langchain-ollama==0.3.10\",\n    \"langchain-openai==0.3.35\",\n    \"pydantic==2.12.5\",\n    \"langchain-core==0.3.86\",\n    \"langsmith==0.18.3\",\n    \"httpx[socks]==0.28.1\",\n]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Expose the command and test dependency",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"switchable-llm\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langchain-ollama==0.3.10\",\n    \"langchain-openai==0.3.35\",\n    \"pydantic==2.12.5\",\n    \"langchain-core==0.3.86\",\n    \"langsmith==0.18.3\",\n    \"httpx[socks]==0.28.1\",\n]\n\n[project.scripts]\nswitchable-llm = \"switchable_llm.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/switchable_llm/__init__.py",
      "kind": "file",
      "title": "Create the package marker",
      "path": "src/switchable_llm/__init__.py",
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": "",
      "command": "touch src/switchable_llm/__init__.py",
      "output": "Expected: empty src/switchable_llm/__init__.py created."
    },
    {
      "id": "step:15",
      "kind": "block",
      "title": "Record the public version",
      "path": "src/switchable_llm/__init__.py",
      "blockId": "src/switchable_llm/__init__.py#block1",
      "phase": "01 · Package foundations",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/switchable_llm/config.py",
      "kind": "file",
      "title": "Create the backend configuration module",
      "path": "src/switchable_llm/config.py",
      "blockId": null,
      "phase": "02 · Backend configuration",
      "snapshot": "",
      "command": "touch src/switchable_llm/config.py",
      "output": "Expected: empty src/switchable_llm/config.py created."
    },
    {
      "id": "step:17",
      "kind": "block",
      "title": "Import configuration building blocks",
      "path": "src/switchable_llm/config.py",
      "blockId": "src/switchable_llm/config.py#block1",
      "phase": "02 · Backend configuration",
      "snapshot": "import os\nfrom dataclasses import dataclass, field\nfrom typing import Literal\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Define controlled backend errors",
      "path": "src/switchable_llm/config.py",
      "blockId": "src/switchable_llm/config.py#block2",
      "phase": "02 · Backend configuration",
      "snapshot": "import os\nfrom dataclasses import dataclass, field\nfrom typing import Literal\n\n\nclass BackendError(Exception):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Define the settings record",
      "path": "src/switchable_llm/config.py",
      "blockId": "src/switchable_llm/config.py#block3",
      "phase": "02 · Backend configuration",
      "snapshot": "import os\nfrom dataclasses import dataclass, field\nfrom typing import Literal\n\n\nclass BackendError(Exception):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n\n\n@dataclass(frozen=True)\nclass Settings:\n    backend: Literal[\"local\", \"api\"]\n    model: str\n    api_key: str | None = field(default=None, repr=False)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Default to local and reject unknown modes",
      "path": "src/switchable_llm/config.py",
      "blockId": "src/switchable_llm/config.py#block4",
      "phase": "02 · Backend configuration",
      "snapshot": "import os\nfrom dataclasses import dataclass, field\nfrom typing import Literal\n\n\nclass BackendError(Exception):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n\n\n@dataclass(frozen=True)\nclass Settings:\n    backend: Literal[\"local\", \"api\"]\n    model: str\n    api_key: str | None = field(default=None, repr=False)\n\n\ndef load_settings() -> Settings:\n    backend = os.getenv(\"MODEL_BACKEND\", \"local\").strip().lower()\n    if backend == \"local\":\n        return Settings(\"local\", \"llama3.1:8b\")\n    if backend != \"api\":\n        raise BackendError(\"invalid_backend\", \"Choose local or api.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Require explicit API credentials and model",
      "path": "src/switchable_llm/config.py",
      "blockId": "src/switchable_llm/config.py#block5",
      "phase": "02 · Backend configuration",
      "snapshot": "import os\nfrom dataclasses import dataclass, field\nfrom typing import Literal\n\n\nclass BackendError(Exception):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n\n\n@dataclass(frozen=True)\nclass Settings:\n    backend: Literal[\"local\", \"api\"]\n    model: str\n    api_key: str | None = field(default=None, repr=False)\n\n\ndef load_settings() -> Settings:\n    backend = os.getenv(\"MODEL_BACKEND\", \"local\").strip().lower()\n    if backend == \"local\":\n        return Settings(\"local\", \"llama3.1:8b\")\n    if backend != \"api\":\n        raise BackendError(\"invalid_backend\", \"Choose local or api.\")\n    key = os.getenv(\"OPENAI_API_KEY\", \"\").strip()\n    model = os.getenv(\"API_MODEL\", \"\").strip()\n    if not key or not model:\n        raise BackendError(\"missing_config\", \"Set OPENAI_API_KEY and API_MODEL.\")\n    return Settings(\"api\", model, key)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/switchable_llm/adapter.py",
      "kind": "file",
      "title": "Create the chat adapter module",
      "path": "src/switchable_llm/adapter.py",
      "blockId": null,
      "phase": "03 · Model response contract",
      "snapshot": "",
      "command": "touch src/switchable_llm/adapter.py",
      "output": "Expected: empty src/switchable_llm/adapter.py created."
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Import response and timing primitives",
      "path": "src/switchable_llm/adapter.py",
      "blockId": "src/switchable_llm/adapter.py#block1",
      "phase": "03 · Model response contract",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Import pinned model integrations",
      "path": "src/switchable_llm/adapter.py",
      "blockId": "src/switchable_llm/adapter.py#block2",
      "phase": "03 · Model response contract",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Describe the minimal chat client interface",
      "path": "src/switchable_llm/adapter.py",
      "blockId": "src/switchable_llm/adapter.py#block3",
      "phase": "03 · Model response contract",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Define the tiny structured output schema",
      "path": "src/switchable_llm/adapter.py",
      "blockId": "src/switchable_llm/adapter.py#block4",
      "phase": "03 · Model response contract",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Define a provider-neutral reply",
      "path": "src/switchable_llm/adapter.py",
      "blockId": "src/switchable_llm/adapter.py#block5",
      "phase": "03 · Model response contract",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Preserve usage and elapsed time",
      "path": "src/switchable_llm/adapter.py",
      "blockId": "src/switchable_llm/adapter.py#block6",
      "phase": "03 · Model response contract",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n    usage: dict[str, int] | None\n    elapsed_ms: float\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Add a deterministic fixture client",
      "path": "src/switchable_llm/adapter.py",
      "blockId": "src/switchable_llm/adapter.py#block7",
      "phase": "03 · Model response contract",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n    usage: dict[str, int] | None\n    elapsed_ms: float\n\n\nclass FixtureClient:\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:\n        prompt = messages[-1][1]\n        if prompt == \"unavailable\":\n            raise ConnectionError(\"fixture server unavailable\")\n        if prompt == \"malformed\":\n            return AIMessage(content=\"not-json\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Return fixture text and structured JSON",
      "path": "src/switchable_llm/adapter.py",
      "blockId": "src/switchable_llm/adapter.py#block8",
      "phase": "03 · Model response contract",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n    usage: dict[str, int] | None\n    elapsed_ms: float\n\n\nclass FixtureClient:\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:\n        prompt = messages[-1][1]\n        if prompt == \"unavailable\":\n            raise ConnectionError(\"fixture server unavailable\")\n        if prompt == \"malformed\":\n            return AIMessage(content=\"not-json\")\n        if prompt == \"empty\":\n            return AIMessage(content=\" \")\n        if \"JSON\" in messages[0][1]:\n            return AIMessage(content='{\"topic\":\"Ollama\",\"local\":true}')\n        return AIMessage(content=\"Ollama runs models on your machine.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Connect the adapter to its chosen client",
      "path": "src/switchable_llm/adapter.py",
      "blockId": "src/switchable_llm/adapter.py#block9",
      "phase": "04 · Backend selection",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n    usage: dict[str, int] | None\n    elapsed_ms: float\n\n\nclass FixtureClient:\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:\n        prompt = messages[-1][1]\n        if prompt == \"unavailable\":\n            raise ConnectionError(\"fixture server unavailable\")\n        if prompt == \"malformed\":\n            return AIMessage(content=\"not-json\")\n        if prompt == \"empty\":\n            return AIMessage(content=\" \")\n        if \"JSON\" in messages[0][1]:\n            return AIMessage(content='{\"topic\":\"Ollama\",\"local\":true}')\n        return AIMessage(content=\"Ollama runs models on your machine.\")\n\n\n@dataclass\nclass Adapter:\n    settings: Settings\n    client: ChatClient\n    mode: str\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Validate the prompt and build role messages",
      "path": "src/switchable_llm/adapter.py",
      "blockId": "src/switchable_llm/adapter.py#block10",
      "phase": "04 · Backend selection",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n    usage: dict[str, int] | None\n    elapsed_ms: float\n\n\nclass FixtureClient:\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:\n        prompt = messages[-1][1]\n        if prompt == \"unavailable\":\n            raise ConnectionError(\"fixture server unavailable\")\n        if prompt == \"malformed\":\n            return AIMessage(content=\"not-json\")\n        if prompt == \"empty\":\n            return AIMessage(content=\" \")\n        if \"JSON\" in messages[0][1]:\n            return AIMessage(content='{\"topic\":\"Ollama\",\"local\":true}')\n        return AIMessage(content=\"Ollama runs models on your machine.\")\n\n\n@dataclass\nclass Adapter:\n    settings: Settings\n    client: ChatClient\n    mode: str\n\n    def ask(self, prompt: str, structured: bool = False) -> Reply:\n        prompt = prompt.strip()\n        if not prompt:\n            raise BackendError(\"empty_prompt\", \"Prompt cannot be empty.\")\n        instruction = \"Answer briefly.\"\n        if structured:\n            instruction = \"Return only JSON with topic (nonempty string) and local (boolean).\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Invoke under a tracing-disabled boundary",
      "path": "src/switchable_llm/adapter.py",
      "blockId": "src/switchable_llm/adapter.py#block11",
      "phase": "04 · Backend selection",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n    usage: dict[str, int] | None\n    elapsed_ms: float\n\n\nclass FixtureClient:\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:\n        prompt = messages[-1][1]\n        if prompt == \"unavailable\":\n            raise ConnectionError(\"fixture server unavailable\")\n        if prompt == \"malformed\":\n            return AIMessage(content=\"not-json\")\n        if prompt == \"empty\":\n            return AIMessage(content=\" \")\n        if \"JSON\" in messages[0][1]:\n            return AIMessage(content='{\"topic\":\"Ollama\",\"local\":true}')\n        return AIMessage(content=\"Ollama runs models on your machine.\")\n\n\n@dataclass\nclass Adapter:\n    settings: Settings\n    client: ChatClient\n    mode: str\n\n    def ask(self, prompt: str, structured: bool = False) -> Reply:\n        prompt = prompt.strip()\n        if not prompt:\n            raise BackendError(\"empty_prompt\", \"Prompt cannot be empty.\")\n        instruction = \"Answer briefly.\"\n        if structured:\n            instruction = \"Return only JSON with topic (nonempty string) and local (boolean).\"\n        messages = [(\"system\", instruction), (\"human\", prompt)]\n        start = perf_counter()\n        call_id = str(uuid4())\n        try:\n            with tracing_context(enabled=False):\n                message = self.client.invoke(messages)\n        except Exception:\n            raise BackendError(\"request_failed\", \"Model request failed; check the selected backend.\") from None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Reject non-text and malformed structured output",
      "path": "src/switchable_llm/adapter.py",
      "blockId": "src/switchable_llm/adapter.py#block12",
      "phase": "04 · Backend selection",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n    usage: dict[str, int] | None\n    elapsed_ms: float\n\n\nclass FixtureClient:\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:\n        prompt = messages[-1][1]\n        if prompt == \"unavailable\":\n            raise ConnectionError(\"fixture server unavailable\")\n        if prompt == \"malformed\":\n            return AIMessage(content=\"not-json\")\n        if prompt == \"empty\":\n            return AIMessage(content=\" \")\n        if \"JSON\" in messages[0][1]:\n            return AIMessage(content='{\"topic\":\"Ollama\",\"local\":true}')\n        return AIMessage(content=\"Ollama runs models on your machine.\")\n\n\n@dataclass\nclass Adapter:\n    settings: Settings\n    client: ChatClient\n    mode: str\n\n    def ask(self, prompt: str, structured: bool = False) -> Reply:\n        prompt = prompt.strip()\n        if not prompt:\n            raise BackendError(\"empty_prompt\", \"Prompt cannot be empty.\")\n        instruction = \"Answer briefly.\"\n        if structured:\n            instruction = \"Return only JSON with topic (nonempty string) and local (boolean).\"\n        messages = [(\"system\", instruction), (\"human\", prompt)]\n        start = perf_counter()\n        call_id = str(uuid4())\n        try:\n            with tracing_context(enabled=False):\n                message = self.client.invoke(messages)\n        except Exception:\n            raise BackendError(\"request_failed\", \"Model request failed; check the selected backend.\") from None\n        if not isinstance(message.content, str) or not message.content.strip():\n            raise BackendError(\"empty_output\", \"Model returned no usable text.\")\n        data = None\n        if structured:\n            try:\n                data = Topic.model_validate_json(message.content)\n            except ValidationError:\n                raise BackendError(\"invalid_output\", \"Model output did not match Topic.\") from None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Return measured provenance and usage",
      "path": "src/switchable_llm/adapter.py",
      "blockId": "src/switchable_llm/adapter.py#block13",
      "phase": "04 · Backend selection",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n    usage: dict[str, int] | None\n    elapsed_ms: float\n\n\nclass FixtureClient:\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:\n        prompt = messages[-1][1]\n        if prompt == \"unavailable\":\n            raise ConnectionError(\"fixture server unavailable\")\n        if prompt == \"malformed\":\n            return AIMessage(content=\"not-json\")\n        if prompt == \"empty\":\n            return AIMessage(content=\" \")\n        if \"JSON\" in messages[0][1]:\n            return AIMessage(content='{\"topic\":\"Ollama\",\"local\":true}')\n        return AIMessage(content=\"Ollama runs models on your machine.\")\n\n\n@dataclass\nclass Adapter:\n    settings: Settings\n    client: ChatClient\n    mode: str\n\n    def ask(self, prompt: str, structured: bool = False) -> Reply:\n        prompt = prompt.strip()\n        if not prompt:\n            raise BackendError(\"empty_prompt\", \"Prompt cannot be empty.\")\n        instruction = \"Answer briefly.\"\n        if structured:\n            instruction = \"Return only JSON with topic (nonempty string) and local (boolean).\"\n        messages = [(\"system\", instruction), (\"human\", prompt)]\n        start = perf_counter()\n        call_id = str(uuid4())\n        try:\n            with tracing_context(enabled=False):\n                message = self.client.invoke(messages)\n        except Exception:\n            raise BackendError(\"request_failed\", \"Model request failed; check the selected backend.\") from None\n        if not isinstance(message.content, str) or not message.content.strip():\n            raise BackendError(\"empty_output\", \"Model returned no usable text.\")\n        data = None\n        if structured:\n            try:\n                data = Topic.model_validate_json(message.content)\n            except ValidationError:\n                raise BackendError(\"invalid_output\", \"Model output did not match Topic.\") from None\n        usage = message.usage_metadata\n        counts = {k: usage[k] for k in (\"input_tokens\", \"output_tokens\")} if usage else None\n        return Reply(\n            self.settings.backend, self.settings.model, self.mode, call_id,\n            message.content, data, counts, (perf_counter() - start) * 1000,\n        )\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Begin the backend factory",
      "path": "src/switchable_llm/adapter.py",
      "blockId": "src/switchable_llm/adapter.py#block14",
      "phase": "04 · Backend selection",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n    usage: dict[str, int] | None\n    elapsed_ms: float\n\n\nclass FixtureClient:\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:\n        prompt = messages[-1][1]\n        if prompt == \"unavailable\":\n            raise ConnectionError(\"fixture server unavailable\")\n        if prompt == \"malformed\":\n            return AIMessage(content=\"not-json\")\n        if prompt == \"empty\":\n            return AIMessage(content=\" \")\n        if \"JSON\" in messages[0][1]:\n            return AIMessage(content='{\"topic\":\"Ollama\",\"local\":true}')\n        return AIMessage(content=\"Ollama runs models on your machine.\")\n\n\n@dataclass\nclass Adapter:\n    settings: Settings\n    client: ChatClient\n    mode: str\n\n    def ask(self, prompt: str, structured: bool = False) -> Reply:\n        prompt = prompt.strip()\n        if not prompt:\n            raise BackendError(\"empty_prompt\", \"Prompt cannot be empty.\")\n        instruction = \"Answer briefly.\"\n        if structured:\n            instruction = \"Return only JSON with topic (nonempty string) and local (boolean).\"\n        messages = [(\"system\", instruction), (\"human\", prompt)]\n        start = perf_counter()\n        call_id = str(uuid4())\n        try:\n            with tracing_context(enabled=False):\n                message = self.client.invoke(messages)\n        except Exception:\n            raise BackendError(\"request_failed\", \"Model request failed; check the selected backend.\") from None\n        if not isinstance(message.content, str) or not message.content.strip():\n            raise BackendError(\"empty_output\", \"Model returned no usable text.\")\n        data = None\n        if structured:\n            try:\n                data = Topic.model_validate_json(message.content)\n            except ValidationError:\n                raise BackendError(\"invalid_output\", \"Model output did not match Topic.\") from None\n        usage = message.usage_metadata\n        counts = {k: usage[k] for k in (\"input_tokens\", \"output_tokens\")} if usage else None\n        return Reply(\n            self.settings.backend, self.settings.model, self.mode, call_id,\n            message.content, data, counts, (perf_counter() - start) * 1000,\n        )\n\n\ndef get_llm(*, fixture: bool = False) -> Adapter:\n    settings = load_settings()\n    if fixture:\n        return Adapter(settings, FixtureClient(), \"fixture\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Instantiate the local ChatOllama model",
      "path": "src/switchable_llm/adapter.py",
      "blockId": "src/switchable_llm/adapter.py#block15",
      "phase": "04 · Backend selection",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n    usage: dict[str, int] | None\n    elapsed_ms: float\n\n\nclass FixtureClient:\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:\n        prompt = messages[-1][1]\n        if prompt == \"unavailable\":\n            raise ConnectionError(\"fixture server unavailable\")\n        if prompt == \"malformed\":\n            return AIMessage(content=\"not-json\")\n        if prompt == \"empty\":\n            return AIMessage(content=\" \")\n        if \"JSON\" in messages[0][1]:\n            return AIMessage(content='{\"topic\":\"Ollama\",\"local\":true}')\n        return AIMessage(content=\"Ollama runs models on your machine.\")\n\n\n@dataclass\nclass Adapter:\n    settings: Settings\n    client: ChatClient\n    mode: str\n\n    def ask(self, prompt: str, structured: bool = False) -> Reply:\n        prompt = prompt.strip()\n        if not prompt:\n            raise BackendError(\"empty_prompt\", \"Prompt cannot be empty.\")\n        instruction = \"Answer briefly.\"\n        if structured:\n            instruction = \"Return only JSON with topic (nonempty string) and local (boolean).\"\n        messages = [(\"system\", instruction), (\"human\", prompt)]\n        start = perf_counter()\n        call_id = str(uuid4())\n        try:\n            with tracing_context(enabled=False):\n                message = self.client.invoke(messages)\n        except Exception:\n            raise BackendError(\"request_failed\", \"Model request failed; check the selected backend.\") from None\n        if not isinstance(message.content, str) or not message.content.strip():\n            raise BackendError(\"empty_output\", \"Model returned no usable text.\")\n        data = None\n        if structured:\n            try:\n                data = Topic.model_validate_json(message.content)\n            except ValidationError:\n                raise BackendError(\"invalid_output\", \"Model output did not match Topic.\") from None\n        usage = message.usage_metadata\n        counts = {k: usage[k] for k in (\"input_tokens\", \"output_tokens\")} if usage else None\n        return Reply(\n            self.settings.backend, self.settings.model, self.mode, call_id,\n            message.content, data, counts, (perf_counter() - start) * 1000,\n        )\n\n\ndef get_llm(*, fixture: bool = False) -> Adapter:\n    settings = load_settings()\n    if fixture:\n        return Adapter(settings, FixtureClient(), \"fixture\")\n    with tracing_context(enabled=False):\n        if settings.backend == \"local\":\n            client = ChatOllama(\n                model=settings.model, temperature=0, num_predict=150,\n                base_url=\"http://127.0.0.1:11434\",\n                client_kwargs={\"timeout\": 30, \"trust_env\": False},\n            )\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Instantiate OpenAI only for the explicit API branch",
      "path": "src/switchable_llm/adapter.py",
      "blockId": "src/switchable_llm/adapter.py#block16",
      "phase": "04 · Backend selection",
      "snapshot": "from dataclasses import dataclass\nfrom time import perf_counter\nfrom typing import Protocol\nfrom uuid import uuid4\n\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom langsmith import tracing_context\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\n\nfrom .config import BackendError, Settings, load_settings\n\n\nclass ChatClient(Protocol):\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage: ...\n\n\nclass Topic(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\", strict=True, str_strip_whitespace=True)\n    topic: str = Field(min_length=1)\n    local: bool\n\n\n@dataclass(frozen=True)\nclass Reply:\n    backend: str\n    model: str\n    mode: str\n    call_id: str\n    text: str\n    data: Topic | None\n    usage: dict[str, int] | None\n    elapsed_ms: float\n\n\nclass FixtureClient:\n    def invoke(self, messages: list[tuple[str, str]]) -> AIMessage:\n        prompt = messages[-1][1]\n        if prompt == \"unavailable\":\n            raise ConnectionError(\"fixture server unavailable\")\n        if prompt == \"malformed\":\n            return AIMessage(content=\"not-json\")\n        if prompt == \"empty\":\n            return AIMessage(content=\" \")\n        if \"JSON\" in messages[0][1]:\n            return AIMessage(content='{\"topic\":\"Ollama\",\"local\":true}')\n        return AIMessage(content=\"Ollama runs models on your machine.\")\n\n\n@dataclass\nclass Adapter:\n    settings: Settings\n    client: ChatClient\n    mode: str\n\n    def ask(self, prompt: str, structured: bool = False) -> Reply:\n        prompt = prompt.strip()\n        if not prompt:\n            raise BackendError(\"empty_prompt\", \"Prompt cannot be empty.\")\n        instruction = \"Answer briefly.\"\n        if structured:\n            instruction = \"Return only JSON with topic (nonempty string) and local (boolean).\"\n        messages = [(\"system\", instruction), (\"human\", prompt)]\n        start = perf_counter()\n        call_id = str(uuid4())\n        try:\n            with tracing_context(enabled=False):\n                message = self.client.invoke(messages)\n        except Exception:\n            raise BackendError(\"request_failed\", \"Model request failed; check the selected backend.\") from None\n        if not isinstance(message.content, str) or not message.content.strip():\n            raise BackendError(\"empty_output\", \"Model returned no usable text.\")\n        data = None\n        if structured:\n            try:\n                data = Topic.model_validate_json(message.content)\n            except ValidationError:\n                raise BackendError(\"invalid_output\", \"Model output did not match Topic.\") from None\n        usage = message.usage_metadata\n        counts = {k: usage[k] for k in (\"input_tokens\", \"output_tokens\")} if usage else None\n        return Reply(\n            self.settings.backend, self.settings.model, self.mode, call_id,\n            message.content, data, counts, (perf_counter() - start) * 1000,\n        )\n\n\ndef get_llm(*, fixture: bool = False) -> Adapter:\n    settings = load_settings()\n    if fixture:\n        return Adapter(settings, FixtureClient(), \"fixture\")\n    with tracing_context(enabled=False):\n        if settings.backend == \"local\":\n            client = ChatOllama(\n                model=settings.model, temperature=0, num_predict=150,\n                base_url=\"http://127.0.0.1:11434\",\n                client_kwargs={\"timeout\": 30, \"trust_env\": False},\n            )\n        else:\n            client = ChatOpenAI(\n                model=settings.model, api_key=settings.api_key,\n                base_url=\"https://api.openai.com/v1\", temperature=0,\n                max_tokens=150, max_retries=0, timeout=30,\n            )\n    return Adapter(settings, client, \"live\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/switchable_llm/cli.py",
      "kind": "file",
      "title": "Create the installed CLI module",
      "path": "src/switchable_llm/cli.py",
      "blockId": null,
      "phase": "05 · CLI and verification",
      "snapshot": "",
      "command": "touch src/switchable_llm/cli.py",
      "output": "Expected: empty src/switchable_llm/cli.py created."
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Import CLI tools and adapter factory",
      "path": "src/switchable_llm/cli.py",
      "blockId": "src/switchable_llm/cli.py#block1",
      "phase": "05 · CLI and verification",
      "snapshot": "import argparse\nimport sys\n\nfrom .adapter import get_llm\nfrom .config import BackendError\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Declare prompt and demonstration flags",
      "path": "src/switchable_llm/cli.py",
      "blockId": "src/switchable_llm/cli.py#block2",
      "phase": "05 · CLI and verification",
      "snapshot": "import argparse\nimport sys\n\nfrom .adapter import get_llm\nfrom .config import BackendError\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Ask a local or explicit API chat model.\")\n    parser.add_argument(\"prompt\")\n    parser.add_argument(\"--structured\", action=\"store_true\")\n    parser.add_argument(\"--fixture\", action=\"store_true\")\n    args = parser.parse_args()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Handle model errors without tracebacks",
      "path": "src/switchable_llm/cli.py",
      "blockId": "src/switchable_llm/cli.py#block3",
      "phase": "05 · CLI and verification",
      "snapshot": "import argparse\nimport sys\n\nfrom .adapter import get_llm\nfrom .config import BackendError\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Ask a local or explicit API chat model.\")\n    parser.add_argument(\"prompt\")\n    parser.add_argument(\"--structured\", action=\"store_true\")\n    parser.add_argument(\"--fixture\", action=\"store_true\")\n    args = parser.parse_args()\n    try:\n        reply = get_llm(fixture=args.fixture).ask(args.prompt, args.structured)\n    except BackendError as error:\n        print(f\"Error [{error.code}]: {error}\", file=sys.stderr)\n        return 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Print the selected backend and result",
      "path": "src/switchable_llm/cli.py",
      "blockId": "src/switchable_llm/cli.py#block4",
      "phase": "05 · CLI and verification",
      "snapshot": "import argparse\nimport sys\n\nfrom .adapter import get_llm\nfrom .config import BackendError\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Ask a local or explicit API chat model.\")\n    parser.add_argument(\"prompt\")\n    parser.add_argument(\"--structured\", action=\"store_true\")\n    parser.add_argument(\"--fixture\", action=\"store_true\")\n    args = parser.parse_args()\n    try:\n        reply = get_llm(fixture=args.fixture).ask(args.prompt, args.structured)\n    except BackendError as error:\n        print(f\"Error [{error.code}]: {error}\", file=sys.stderr)\n        return 1\n    print(f\"Backend: {reply.backend} | Model: {reply.model} | Mode: {reply.mode}\")\n    print(reply.data.model_dump_json() if reply.data else reply.text)\n    return 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:tests/test_adapter.py",
      "kind": "file",
      "title": "Create the backend contract tests",
      "path": "tests/test_adapter.py",
      "blockId": null,
      "phase": "06 · Tests and demonstrations",
      "snapshot": "",
      "command": "touch tests/test_adapter.py",
      "output": "Expected: empty tests/test_adapter.py created."
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Import test helpers and the adapter module",
      "path": "tests/test_adapter.py",
      "blockId": "tests/test_adapter.py#block1",
      "phase": "06 · Tests and demonstrations",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Isolate environment configuration in every test",
      "path": "tests/test_adapter.py",
      "blockId": "tests/test_adapter.py#block2",
      "phase": "06 · Tests and demonstrations",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Test default local and reject invalid backend",
      "path": "tests/test_adapter.py",
      "blockId": "tests/test_adapter.py#block3",
      "phase": "06 · Tests and demonstrations",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Test the missing API configuration gate",
      "path": "tests/test_adapter.py",
      "blockId": "tests/test_adapter.py#block4",
      "phase": "06 · Tests and demonstrations",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Test fixture text with unknown token counts",
      "path": "tests/test_adapter.py",
      "blockId": "tests/test_adapter.py#block5",
      "phase": "06 · Tests and demonstrations",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Test the tiny structured reply",
      "path": "tests/test_adapter.py",
      "blockId": "tests/test_adapter.py#block6",
      "phase": "06 · Tests and demonstrations",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Test explicit failures through the same adapter",
      "path": "tests/test_adapter.py",
      "blockId": "tests/test_adapter.py#block7",
      "phase": "06 · Tests and demonstrations",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Reject wrong JSON types instead of coercing them",
      "path": "tests/test_adapter.py",
      "blockId": "tests/test_adapter.py#block8",
      "phase": "06 · Tests and demonstrations",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n\n\ndef test_strict_schema(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))\n    with pytest.raises(BackendError) as caught:\n        llm.ask(\"classify\", True)\n    assert caught.value.code == \"invalid_output\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Verify blank prompt never invokes the client",
      "path": "tests/test_adapter.py",
      "blockId": "tests/test_adapter.py#block9",
      "phase": "06 · Tests and demonstrations",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n\n\ndef test_strict_schema(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))\n    with pytest.raises(BackendError) as caught:\n        llm.ask(\"classify\", True)\n    assert caught.value.code == \"invalid_output\"\n\n\ndef test_blank_prompt_no_call(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: pytest.fail(\"Unexpected call\"))\n    with pytest.raises(BackendError, match=\"Prompt cannot be empty\"):\n        llm.ask(\"   \")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:54",
      "kind": "block",
      "title": "Test explicit API fixture selection",
      "path": "tests/test_adapter.py",
      "blockId": "tests/test_adapter.py#block10",
      "phase": "06 · Tests and demonstrations",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n\n\ndef test_strict_schema(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))\n    with pytest.raises(BackendError) as caught:\n        llm.ask(\"classify\", True)\n    assert caught.value.code == \"invalid_output\"\n\n\ndef test_blank_prompt_no_call(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: pytest.fail(\"Unexpected call\"))\n    with pytest.raises(BackendError, match=\"Prompt cannot be empty\"):\n        llm.ask(\"   \")\n\n\ndef test_api_fixture(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API client\"))\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert (reply.backend, reply.model, reply.mode) == (\"api\", \"fixture-model\", \"fixture\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Capture the actual Ollama SDK request",
      "path": "tests/test_adapter.py",
      "blockId": "tests/test_adapter.py#block11",
      "phase": "06 · Tests and demonstrations",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n\n\ndef test_strict_schema(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))\n    with pytest.raises(BackendError) as caught:\n        llm.ask(\"classify\", True)\n    assert caught.value.code == \"invalid_output\"\n\n\ndef test_blank_prompt_no_call(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: pytest.fail(\"Unexpected call\"))\n    with pytest.raises(BackendError, match=\"Prompt cannot be empty\"):\n        llm.ask(\"   \")\n\n\ndef test_api_fixture(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API client\"))\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert (reply.backend, reply.model, reply.mode) == (\"api\", \"fixture-model\", \"fixture\")\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = adapter.ChatOllama\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"llama3.1:8b\"\n        assert payload[\"options\"][\"temperature\"] == 0\n        assert payload[\"options\"][\"num_predict\"] == 150\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Supply an Ollama protocol fixture and verify it",
      "path": "tests/test_adapter.py",
      "blockId": "tests/test_adapter.py#block12",
      "phase": "06 · Tests and demonstrations",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n\n\ndef test_strict_schema(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))\n    with pytest.raises(BackendError) as caught:\n        llm.ask(\"classify\", True)\n    assert caught.value.code == \"invalid_output\"\n\n\ndef test_blank_prompt_no_call(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: pytest.fail(\"Unexpected call\"))\n    with pytest.raises(BackendError, match=\"Prompt cannot be empty\"):\n        llm.ask(\"   \")\n\n\ndef test_api_fixture(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API client\"))\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert (reply.backend, reply.model, reply.mode) == (\"api\", \"fixture-model\", \"fixture\")\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = adapter.ChatOllama\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"llama3.1:8b\"\n        assert payload[\"options\"][\"temperature\"] == 0\n        assert payload[\"options\"][\"num_predict\"] == 150\n        assert payload[\"messages\"][-1][\"content\"] == \"wire check\"\n        return httpx.Response(200, json={\n            \"model\": \"llama3.1:8b\", \"message\": {\"role\": \"assistant\", \"content\": \"Wire fixture\"},\n            \"done\": True, \"prompt_eval_count\": 4, \"eval_count\": 2,\n        })\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:57",
      "kind": "block",
      "title": "Assert local SDK reply and forbid API fallback",
      "path": "tests/test_adapter.py",
      "blockId": "tests/test_adapter.py#block13",
      "phase": "06 · Tests and demonstrations",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n\n\ndef test_strict_schema(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))\n    with pytest.raises(BackendError) as caught:\n        llm.ask(\"classify\", True)\n    assert caught.value.code == \"invalid_output\"\n\n\ndef test_blank_prompt_no_call(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: pytest.fail(\"Unexpected call\"))\n    with pytest.raises(BackendError, match=\"Prompt cannot be empty\"):\n        llm.ask(\"   \")\n\n\ndef test_api_fixture(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API client\"))\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert (reply.backend, reply.model, reply.mode) == (\"api\", \"fixture-model\", \"fixture\")\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = adapter.ChatOllama\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"llama3.1:8b\"\n        assert payload[\"options\"][\"temperature\"] == 0\n        assert payload[\"options\"][\"num_predict\"] == 150\n        assert payload[\"messages\"][-1][\"content\"] == \"wire check\"\n        return httpx.Response(200, json={\n            \"model\": \"llama3.1:8b\", \"message\": {\"role\": \"assistant\", \"content\": \"Wire fixture\"},\n            \"done\": True, \"prompt_eval_count\": 4, \"eval_count\": 2,\n        })\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(adapter, \"ChatOllama\", factory)\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API\"))\n    reply = adapter.get_llm().ask(\"wire check\")\n    assert reply.text == \"Wire fixture\" and reply.mode == \"live\"\n    assert reply.usage == {\"input_tokens\": 4, \"output_tokens\": 2}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Simulate an Ollama connection refusal",
      "path": "tests/test_adapter.py",
      "blockId": "tests/test_adapter.py#block14",
      "phase": "06 · Tests and demonstrations",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n\n\ndef test_strict_schema(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))\n    with pytest.raises(BackendError) as caught:\n        llm.ask(\"classify\", True)\n    assert caught.value.code == \"invalid_output\"\n\n\ndef test_blank_prompt_no_call(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: pytest.fail(\"Unexpected call\"))\n    with pytest.raises(BackendError, match=\"Prompt cannot be empty\"):\n        llm.ask(\"   \")\n\n\ndef test_api_fixture(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API client\"))\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert (reply.backend, reply.model, reply.mode) == (\"api\", \"fixture-model\", \"fixture\")\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = adapter.ChatOllama\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"llama3.1:8b\"\n        assert payload[\"options\"][\"temperature\"] == 0\n        assert payload[\"options\"][\"num_predict\"] == 150\n        assert payload[\"messages\"][-1][\"content\"] == \"wire check\"\n        return httpx.Response(200, json={\n            \"model\": \"llama3.1:8b\", \"message\": {\"role\": \"assistant\", \"content\": \"Wire fixture\"},\n            \"done\": True, \"prompt_eval_count\": 4, \"eval_count\": 2,\n        })\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(adapter, \"ChatOllama\", factory)\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API\"))\n    reply = adapter.get_llm().ask(\"wire check\")\n    assert reply.text == \"Wire fixture\" and reply.mode == \"live\"\n    assert reply.usage == {\"input_tokens\": 4, \"output_tokens\": 2}\n\n\ndef test_ollama_connection_failure(monkeypatch):\n    original = adapter.ChatOllama\n    def fail(request):\n        raise httpx.ConnectError(\"fixture connection refused\", request=request)\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(fail)\n        return original(**kwargs)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Confirm failure closes without external requests",
      "path": "tests/test_adapter.py",
      "blockId": "tests/test_adapter.py#block15",
      "phase": "06 · Tests and demonstrations",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n\n\ndef test_strict_schema(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))\n    with pytest.raises(BackendError) as caught:\n        llm.ask(\"classify\", True)\n    assert caught.value.code == \"invalid_output\"\n\n\ndef test_blank_prompt_no_call(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: pytest.fail(\"Unexpected call\"))\n    with pytest.raises(BackendError, match=\"Prompt cannot be empty\"):\n        llm.ask(\"   \")\n\n\ndef test_api_fixture(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API client\"))\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert (reply.backend, reply.model, reply.mode) == (\"api\", \"fixture-model\", \"fixture\")\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = adapter.ChatOllama\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"llama3.1:8b\"\n        assert payload[\"options\"][\"temperature\"] == 0\n        assert payload[\"options\"][\"num_predict\"] == 150\n        assert payload[\"messages\"][-1][\"content\"] == \"wire check\"\n        return httpx.Response(200, json={\n            \"model\": \"llama3.1:8b\", \"message\": {\"role\": \"assistant\", \"content\": \"Wire fixture\"},\n            \"done\": True, \"prompt_eval_count\": 4, \"eval_count\": 2,\n        })\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(adapter, \"ChatOllama\", factory)\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API\"))\n    reply = adapter.get_llm().ask(\"wire check\")\n    assert reply.text == \"Wire fixture\" and reply.mode == \"live\"\n    assert reply.usage == {\"input_tokens\": 4, \"output_tokens\": 2}\n\n\ndef test_ollama_connection_failure(monkeypatch):\n    original = adapter.ChatOllama\n    def fail(request):\n        raise httpx.ConnectError(\"fixture connection refused\", request=request)\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(fail)\n        return original(**kwargs)\n    monkeypatch.setattr(adapter, \"ChatOllama\", factory)\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API\"))\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm().ask(\"wire check\")\n    assert caught.value.code == \"request_failed\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Test explicit OpenAI SDK request configuration",
      "path": "tests/test_adapter.py",
      "blockId": "tests/test_adapter.py#block16",
      "phase": "06 · Tests and demonstrations",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n\n\ndef test_strict_schema(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))\n    with pytest.raises(BackendError) as caught:\n        llm.ask(\"classify\", True)\n    assert caught.value.code == \"invalid_output\"\n\n\ndef test_blank_prompt_no_call(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: pytest.fail(\"Unexpected call\"))\n    with pytest.raises(BackendError, match=\"Prompt cannot be empty\"):\n        llm.ask(\"   \")\n\n\ndef test_api_fixture(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API client\"))\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert (reply.backend, reply.model, reply.mode) == (\"api\", \"fixture-model\", \"fixture\")\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = adapter.ChatOllama\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"llama3.1:8b\"\n        assert payload[\"options\"][\"temperature\"] == 0\n        assert payload[\"options\"][\"num_predict\"] == 150\n        assert payload[\"messages\"][-1][\"content\"] == \"wire check\"\n        return httpx.Response(200, json={\n            \"model\": \"llama3.1:8b\", \"message\": {\"role\": \"assistant\", \"content\": \"Wire fixture\"},\n            \"done\": True, \"prompt_eval_count\": 4, \"eval_count\": 2,\n        })\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(adapter, \"ChatOllama\", factory)\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API\"))\n    reply = adapter.get_llm().ask(\"wire check\")\n    assert reply.text == \"Wire fixture\" and reply.mode == \"live\"\n    assert reply.usage == {\"input_tokens\": 4, \"output_tokens\": 2}\n\n\ndef test_ollama_connection_failure(monkeypatch):\n    original = adapter.ChatOllama\n    def fail(request):\n        raise httpx.ConnectError(\"fixture connection refused\", request=request)\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(fail)\n        return original(**kwargs)\n    monkeypatch.setattr(adapter, \"ChatOllama\", factory)\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API\"))\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm().ask(\"wire check\")\n    assert caught.value.code == \"request_failed\"\n\n\ndef test_openai_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    original = adapter.ChatOpenAI\n    def handler(request):\n        assert str(request.url) == \"https://api.openai.com/v1/chat/completions\"\n        payload = json.loads(request.content)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Return a scripted provider response",
      "path": "tests/test_adapter.py",
      "blockId": "tests/test_adapter.py#block17",
      "phase": "06 · Tests and demonstrations",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n\n\ndef test_strict_schema(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))\n    with pytest.raises(BackendError) as caught:\n        llm.ask(\"classify\", True)\n    assert caught.value.code == \"invalid_output\"\n\n\ndef test_blank_prompt_no_call(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: pytest.fail(\"Unexpected call\"))\n    with pytest.raises(BackendError, match=\"Prompt cannot be empty\"):\n        llm.ask(\"   \")\n\n\ndef test_api_fixture(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API client\"))\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert (reply.backend, reply.model, reply.mode) == (\"api\", \"fixture-model\", \"fixture\")\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = adapter.ChatOllama\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"llama3.1:8b\"\n        assert payload[\"options\"][\"temperature\"] == 0\n        assert payload[\"options\"][\"num_predict\"] == 150\n        assert payload[\"messages\"][-1][\"content\"] == \"wire check\"\n        return httpx.Response(200, json={\n            \"model\": \"llama3.1:8b\", \"message\": {\"role\": \"assistant\", \"content\": \"Wire fixture\"},\n            \"done\": True, \"prompt_eval_count\": 4, \"eval_count\": 2,\n        })\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(adapter, \"ChatOllama\", factory)\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API\"))\n    reply = adapter.get_llm().ask(\"wire check\")\n    assert reply.text == \"Wire fixture\" and reply.mode == \"live\"\n    assert reply.usage == {\"input_tokens\": 4, \"output_tokens\": 2}\n\n\ndef test_ollama_connection_failure(monkeypatch):\n    original = adapter.ChatOllama\n    def fail(request):\n        raise httpx.ConnectError(\"fixture connection refused\", request=request)\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(fail)\n        return original(**kwargs)\n    monkeypatch.setattr(adapter, \"ChatOllama\", factory)\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API\"))\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm().ask(\"wire check\")\n    assert caught.value.code == \"request_failed\"\n\n\ndef test_openai_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    original = adapter.ChatOpenAI\n    def handler(request):\n        assert str(request.url) == \"https://api.openai.com/v1/chat/completions\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"fixture-model\"\n        assert payload[\"max_completion_tokens\"] == 150\n        assert payload[\"messages\"][-1][\"content\"] == \"wire check\"\n        return httpx.Response(200, json={\n            \"id\": \"fixture\", \"object\": \"chat.completion\", \"created\": 0, \"model\": \"fixture-model\",\n            \"choices\": [{\"index\": 0, \"message\": {\"role\": \"assistant\", \"content\": \"API wire fixture\"}, \"finish_reason\": \"stop\"}],\n            \"usage\": {\"prompt_tokens\": 4, \"completion_tokens\": 2, \"total_tokens\": 6},\n        })\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Verify the API path without contacting OpenAI",
      "path": "tests/test_adapter.py",
      "blockId": "tests/test_adapter.py#block18",
      "phase": "06 · Tests and demonstrations",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom langchain_core.messages import AIMessage\n\nfrom switchable_llm import adapter\nfrom switchable_llm.config import BackendError, load_settings\n\n\n@pytest.fixture(autouse=True)\ndef clean_environment(monkeypatch):\n    for key in (\"MODEL_BACKEND\", \"API_MODEL\", \"OPENAI_API_KEY\"):\n        monkeypatch.delenv(key, raising=False)\n\n\ndef test_default_local():\n    assert load_settings().backend == \"local\"\n    assert load_settings().model == \"llama3.1:8b\"\n\n\ndef test_invalid_backend(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"other\")\n    with pytest.raises(BackendError, match=\"Choose local or api\"):\n        load_settings()\n\n\ndef test_missing_api_credentials(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm()\n    assert caught.value.code == \"missing_config\"\n\n\ndef test_fixture_text():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert reply.backend == \"local\" and reply.mode == \"fixture\"\n    assert reply.text == \"Ollama runs models on your machine.\"\n    assert reply.usage is None and reply.elapsed_ms >= 0\n    assert reply.call_id\n\n\ndef test_structured_fixture():\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\", True)\n    assert isinstance(reply.data, adapter.Topic)\n    assert reply.data.model_dump() == {\"topic\": \"Ollama\", \"local\": True}\n\n\n@pytest.mark.parametrize(\"prompt,structured,code\", [\n    (\"unavailable\", False, \"request_failed\"), (\"malformed\", True, \"invalid_output\"),\n    (\"empty\", False, \"empty_output\"), (\" \", False, \"empty_prompt\"),\n])\ndef test_controlled_failures(prompt, structured, code):\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm(fixture=True).ask(prompt, structured)\n    assert caught.value.code == code\n\n\ndef test_strict_schema(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: AIMessage(content='{\"topic\":\"Ollama\",\"local\":\"true\"}'))\n    with pytest.raises(BackendError) as caught:\n        llm.ask(\"classify\", True)\n    assert caught.value.code == \"invalid_output\"\n\n\ndef test_blank_prompt_no_call(monkeypatch):\n    llm = adapter.get_llm(fixture=True)\n    monkeypatch.setattr(llm.client, \"invoke\", lambda _: pytest.fail(\"Unexpected call\"))\n    with pytest.raises(BackendError, match=\"Prompt cannot be empty\"):\n        llm.ask(\"   \")\n\n\ndef test_api_fixture(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API client\"))\n    reply = adapter.get_llm(fixture=True).ask(\"What is Ollama?\")\n    assert (reply.backend, reply.model, reply.mode) == (\"api\", \"fixture-model\", \"fixture\")\n\n\ndef test_ollama_sdk_wire(monkeypatch):\n    original = adapter.ChatOllama\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"llama3.1:8b\"\n        assert payload[\"options\"][\"temperature\"] == 0\n        assert payload[\"options\"][\"num_predict\"] == 150\n        assert payload[\"messages\"][-1][\"content\"] == \"wire check\"\n        return httpx.Response(200, json={\n            \"model\": \"llama3.1:8b\", \"message\": {\"role\": \"assistant\", \"content\": \"Wire fixture\"},\n            \"done\": True, \"prompt_eval_count\": 4, \"eval_count\": 2,\n        })\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(adapter, \"ChatOllama\", factory)\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API\"))\n    reply = adapter.get_llm().ask(\"wire check\")\n    assert reply.text == \"Wire fixture\" and reply.mode == \"live\"\n    assert reply.usage == {\"input_tokens\": 4, \"output_tokens\": 2}\n\n\ndef test_ollama_connection_failure(monkeypatch):\n    original = adapter.ChatOllama\n    def fail(request):\n        raise httpx.ConnectError(\"fixture connection refused\", request=request)\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(fail)\n        return original(**kwargs)\n    monkeypatch.setattr(adapter, \"ChatOllama\", factory)\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", lambda **_: pytest.fail(\"Unexpected API\"))\n    with pytest.raises(BackendError) as caught:\n        adapter.get_llm().ask(\"wire check\")\n    assert caught.value.code == \"request_failed\"\n\n\ndef test_openai_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"api\")\n    monkeypatch.setenv(\"API_MODEL\", \"fixture-model\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\", \"fixture-only\")\n    original = adapter.ChatOpenAI\n    def handler(request):\n        assert str(request.url) == \"https://api.openai.com/v1/chat/completions\"\n        payload = json.loads(request.content)\n        assert payload[\"model\"] == \"fixture-model\"\n        assert payload[\"max_completion_tokens\"] == 150\n        assert payload[\"messages\"][-1][\"content\"] == \"wire check\"\n        return httpx.Response(200, json={\n            \"id\": \"fixture\", \"object\": \"chat.completion\", \"created\": 0, \"model\": \"fixture-model\",\n            \"choices\": [{\"index\": 0, \"message\": {\"role\": \"assistant\", \"content\": \"API wire fixture\"}, \"finish_reason\": \"stop\"}],\n            \"usage\": {\"prompt_tokens\": 4, \"completion_tokens\": 2, \"total_tokens\": 6},\n        })\n    def factory(**kwargs):\n        kwargs[\"http_client\"] = httpx.Client(transport=httpx.MockTransport(handler))\n        return original(**kwargs)\n    monkeypatch.setattr(adapter, \"ChatOpenAI\", factory)\n    reply = adapter.get_llm().ask(\"wire check\")\n    assert reply.backend == \"api\" and reply.text == \"API wire fixture\"\n    assert reply.usage == {\"input_tokens\": 4, \"output_tokens\": 2}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "setup",
      "title": "Inspect the authored files",
      "path": null,
      "blockId": null,
      "phase": "06 · Tests and demonstrations",
      "snapshot": null,
      "command": "find src tests -type f -name \"*.py\" | sort",
      "output": "src/switchable_llm/__init__.py\nsrc/switchable_llm/adapter.py\nsrc/switchable_llm/cli.py\nsrc/switchable_llm/config.py\ntests/test_adapter.py"
    },
    {
      "id": "step:64",
      "kind": "setup",
      "title": "Inspect the project metadata",
      "path": null,
      "blockId": null,
      "phase": "06 · Tests and demonstrations",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"switchable-llm\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langchain-ollama==0.3.10\",\n    \"langchain-openai==0.3.35\",\n    \"pydantic==2.12.5\",\n    \"langchain-core==0.3.86\",\n    \"langsmith==0.18.3\",\n    \"httpx[socks]==0.28.1\",\n]\n\n[project.scripts]\nswitchable-llm = \"switchable_llm.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]"
    },
    {
      "id": "step:65",
      "kind": "setup",
      "title": "Generate the dependency lockfile",
      "path": null,
      "blockId": null,
      "phase": "06 · Tests and demonstrations",
      "snapshot": null,
      "command": "uv lock --python 3.12",
      "output": "Expected: resolves dependencies and creates uv.lock (47 packages in the verified environment)."
    },
    {
      "id": "step:66",
      "kind": "setup",
      "title": "Install the locked environment",
      "path": null,
      "blockId": null,
      "phase": "06 · Tests and demonstrations",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Expected: the locked packages and switchable-llm package are installed in .venv. Verified locally."
    },
    {
      "id": "step:67",
      "kind": "setup",
      "title": "Inspect the environment and project",
      "path": null,
      "blockId": null,
      "phase": "06 · Tests and demonstrations",
      "snapshot": null,
      "command": "ls -a",
      "output": "Expected: .venv  pyproject.toml  src  tests  uv.lock (plus any local tooling files)."
    },
    {
      "id": "step:68",
      "kind": "setup",
      "title": "Run the default local fixture",
      "path": null,
      "blockId": null,
      "phase": "06 · Tests and demonstrations",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked switchable-llm --fixture \"What is Ollama?\"",
      "output": "Backend: local | Model: llama3.1:8b | Mode: fixture\nOllama runs models on your machine."
    },
    {
      "id": "step:69",
      "kind": "setup",
      "title": "Request the tiny typed JSON response",
      "path": null,
      "blockId": null,
      "phase": "06 · Tests and demonstrations",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked switchable-llm --fixture --structured \"What is Ollama?\"",
      "output": "Backend: local | Model: llama3.1:8b | Mode: fixture\n{\"topic\":\"Ollama\",\"local\":true}"
    },
    {
      "id": "step:70",
      "kind": "setup",
      "title": "Switch to the API fixture explicitly",
      "path": null,
      "blockId": null,
      "phase": "06 · Tests and demonstrations",
      "snapshot": null,
      "command": "MODEL_BACKEND=api API_MODEL=fixture-model OPENAI_API_KEY=fixture-only uv run --locked switchable-llm --fixture \"What is Ollama?\"",
      "output": "Backend: api | Model: fixture-model | Mode: fixture\nOllama runs models on your machine."
    },
    {
      "id": "step:71",
      "kind": "setup",
      "title": "Reject malformed model output",
      "path": null,
      "blockId": null,
      "phase": "06 · Tests and demonstrations",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked switchable-llm --fixture --structured malformed",
      "output": "Error [invalid_output]: Model output did not match Topic."
    },
    {
      "id": "step:72",
      "kind": "setup",
      "title": "Handle a simulated unavailable local server",
      "path": null,
      "blockId": null,
      "phase": "06 · Tests and demonstrations",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked switchable-llm --fixture unavailable",
      "output": "Error [request_failed]: Model request failed; check the selected backend."
    },
    {
      "id": "step:73",
      "kind": "setup",
      "title": "Reject API selection without settings",
      "path": null,
      "blockId": null,
      "phase": "06 · Tests and demonstrations",
      "snapshot": null,
      "command": "env -u API_MODEL -u OPENAI_API_KEY MODEL_BACKEND=api uv run --locked switchable-llm --fixture \"What is Ollama?\"",
      "output": "Error [missing_config]: Set OPENAI_API_KEY and API_MODEL."
    },
    {
      "id": "step:74",
      "kind": "setup",
      "title": "Run the automated contract tests",
      "path": null,
      "blockId": null,
      "phase": "06 · Tests and demonstrations",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "15 passed (actual verified result; timing varies)."
    },
    {
      "id": "step:75",
      "kind": "setup",
      "title": "Optional: start the local daemon",
      "path": null,
      "blockId": null,
      "phase": "06 · Tests and demonstrations",
      "snapshot": null,
      "command": "ollama serve",
      "output": "Expected only if Ollama is installed and not already running: listens locally. Leave it running in a separate terminal. Not executed here."
    },
    {
      "id": "step:76",
      "kind": "setup",
      "title": "Optional: obtain the local model",
      "path": null,
      "blockId": null,
      "phase": "06 · Tests and demonstrations",
      "snapshot": null,
      "command": "ollama pull llama3.1:8b",
      "output": "Expected with network access and disk space: downloads or confirms the model. Not executed; requires separate user authorization for download."
    },
    {
      "id": "step:77",
      "kind": "setup",
      "title": "Optional: ask the actual local model",
      "path": null,
      "blockId": null,
      "phase": "06 · Tests and demonstrations",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked switchable-llm \"What is Ollama?\"",
      "output": "Expected with a running daemon and model: Backend: local | Model: llama3.1:8b | Mode: live, followed by variable model text. Not verified against a running model."
    },
    {
      "id": "step:78",
      "kind": "setup",
      "title": "Optional: request real structured output",
      "path": null,
      "blockId": null,
      "phase": "06 · Tests and demonstrations",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY uv run --locked switchable-llm --structured \"What is Ollama?\"",
      "output": "Expected with available local model: either validated Topic JSON or controlled invalid_output. Actual generated content is not guaranteed; not tested here."
    },
    {
      "id": "step:79",
      "kind": "result",
      "title": "Your finished switchable chat adapter",
      "path": null,
      "blockId": null,
      "phase": "07 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:80",
      "kind": "review",
      "title": "Learning and confidence checklist",
      "path": null,
      "blockId": null,
      "phase": "08 · Learning review",
      "snapshot": null,
      "command": null,
      "output": null
    }
  ],
  "edges": [
    {
      "from": "src/switchable_llm/config.py#block3",
      "to": "src/switchable_llm/config.py#block4",
      "evidence": "load_settings returns Settings for local."
    },
    {
      "from": "src/switchable_llm/config.py#block5",
      "to": "src/switchable_llm/config.py#block3",
      "evidence": "API configuration returns Settings with explicit model and key."
    },
    {
      "from": "src/switchable_llm/config.py#block4",
      "to": "src/switchable_llm/adapter.py#block14",
      "evidence": "get_llm calls load_settings."
    },
    {
      "from": "src/switchable_llm/adapter.py#block14",
      "to": "src/switchable_llm/adapter.py#block9",
      "evidence": "get_llm constructs the shared Adapter."
    },
    {
      "from": "src/switchable_llm/adapter.py#block14",
      "to": "src/switchable_llm/adapter.py#block7",
      "evidence": "The fixture branch constructs FixtureClient."
    },
    {
      "from": "src/switchable_llm/adapter.py#block15",
      "to": "src/switchable_llm/adapter.py#block9",
      "evidence": "ChatOllama becomes the client of the returned Adapter."
    },
    {
      "from": "src/switchable_llm/adapter.py#block16",
      "to": "src/switchable_llm/adapter.py#block9",
      "evidence": "ChatOpenAI becomes the client of the same Adapter."
    },
    {
      "from": "src/switchable_llm/adapter.py#block9",
      "to": "src/switchable_llm/adapter.py#block3",
      "evidence": "Adapter.client conforms to ChatClient."
    },
    {
      "from": "src/switchable_llm/adapter.py#block10",
      "to": "src/switchable_llm/adapter.py#block11",
      "evidence": "ask constructs and passes ordered messages to invoke."
    },
    {
      "from": "src/switchable_llm/adapter.py#block12",
      "to": "src/switchable_llm/adapter.py#block4",
      "evidence": "ask calls Topic.model_validate_json."
    },
    {
      "from": "src/switchable_llm/adapter.py#block12",
      "to": "src/switchable_llm/config.py#block2",
      "evidence": "Validation errors are mapped to BackendError."
    },
    {
      "from": "src/switchable_llm/adapter.py#block13",
      "to": "src/switchable_llm/adapter.py#block5",
      "evidence": "ask constructs the Reply dataclass."
    },
    {
      "from": "src/switchable_llm/cli.py#block3",
      "to": "src/switchable_llm/adapter.py#block14",
      "evidence": "The CLI calls get_llm before asking."
    },
    {
      "from": "src/switchable_llm/cli.py#block3",
      "to": "src/switchable_llm/adapter.py#block10",
      "evidence": "The CLI calls Adapter.ask."
    },
    {
      "from": "src/switchable_llm/cli.py#block4",
      "to": "src/switchable_llm/adapter.py#block13",
      "evidence": "The CLI prints Reply backend, model, mode and data/text."
    },
    {
      "from": "tests/test_adapter.py#block7",
      "to": "src/switchable_llm/adapter.py#block12",
      "evidence": "The tests assert malformed output is rejected."
    },
    {
      "from": "tests/test_adapter.py#block11",
      "to": "src/switchable_llm/adapter.py#block15",
      "evidence": "The wire test wraps the actual ChatOllama constructor."
    },
    {
      "from": "tests/test_adapter.py#block18",
      "to": "src/switchable_llm/adapter.py#block16",
      "evidence": "The wire test wraps the actual ChatOpenAI constructor."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {},
  "legacyIdMap": {}
};
