window.MINI_REPLAY_DATA = {
  "revision": "ai-d01-m03-web-search-tool-1",
  "palette": {
    "Package foundations": "#65c9a8",
    "Search contract and validation": "#efb675",
    "Provider independence": "#8aa9ef",
    "Deterministic fixtures": "#d2a1e6",
    "Command interface": "#ffab86",
    "Test and verify": "#8fc5d4"
  },
  "descriptions": {
    "Package foundations": "Locked package setup",
    "Search contract and validation": "Provider interface and normalization",
    "Provider independence": "HTTP reuse",
    "Deterministic fixtures": "Local scripted search and provider selection",
    "Command interface": "Command entry point",
    "Test and verify": "Executable tests"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Pinned dependencies",
    "Application": "Search contract and provider CLI",
    "Testing": "Local behavior tests"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Package foundations",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Pin the build backend",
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
          "comment": "Pin the build backend"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Declare the reusable dependencies",
          "start": 5,
          "end": 9,
          "highlight": [
            [
              5,
              9
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Declare the reusable dependencies"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Expose the installed command",
          "start": 11,
          "end": 15,
          "highlight": [
            [
              11,
              15
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Expose the installed command"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Connect the local source packages",
          "start": 17,
          "end": 22,
          "highlight": [
            [
              17,
              22
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Connect the local source packages"
        }
      ]
    },
    "src/web_search_tool/__init__.py": {
      "primary": "Package foundations",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/web_search_tool/__init__.py#block1",
          "name": "Declare the package version",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Declare the package version"
        }
      ]
    },
    "src/web_search_tool/search.py": {
      "primary": "Search contract and validation",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/web_search_tool/search.py#block1",
          "name": "Import contract and validation tools",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Search contract and validation",
          "kind": "import",
          "comment": "Import contract and validation tools"
        },
        {
          "id": "src/web_search_tool/search.py#block2",
          "name": "Define normalized search hits",
          "start": 8,
          "end": 12,
          "highlight": [
            [
              8,
              12
            ]
          ],
          "domain": "Search contract and validation",
          "kind": "type",
          "comment": "Define normalized search hits"
        },
        {
          "id": "src/web_search_tool/search.py#block3",
          "name": "Define a provider interface",
          "start": 15,
          "end": 16,
          "highlight": [
            [
              15,
              16
            ]
          ],
          "domain": "Search contract and validation",
          "kind": "type",
          "comment": "Define a provider interface"
        },
        {
          "id": "src/web_search_tool/search.py#block4",
          "name": "Parse URLs and reject invalid ports",
          "start": 19,
          "end": 24,
          "highlight": [
            [
              19,
              24
            ]
          ],
          "domain": "Search contract and validation",
          "kind": "method",
          "comment": "Parse URLs and reject invalid ports"
        },
        {
          "id": "src/web_search_tool/search.py#block5",
          "name": "Restrict result URLs",
          "start": 25,
          "end": 29,
          "highlight": [
            [
              25,
              29
            ]
          ],
          "domain": "Search contract and validation",
          "kind": "method",
          "comment": "Restrict result URLs"
        },
        {
          "id": "src/web_search_tool/search.py#block6",
          "name": "Validate the response envelope",
          "start": 32,
          "end": 35,
          "highlight": [
            [
              32,
              35
            ]
          ],
          "domain": "Search contract and validation",
          "kind": "method",
          "comment": "Validate the response envelope"
        },
        {
          "id": "src/web_search_tool/search.py#block7",
          "name": "Cap and validate selected records",
          "start": 36,
          "end": 41,
          "highlight": [
            [
              36,
              41
            ]
          ],
          "domain": "Search contract and validation",
          "kind": "method",
          "comment": "Cap and validate selected records"
        },
        {
          "id": "src/web_search_tool/search.py#block8",
          "name": "Convert to normalized output",
          "start": 42,
          "end": 45,
          "highlight": [
            [
              42,
              45
            ]
          ],
          "domain": "Search contract and validation",
          "kind": "method",
          "comment": "Convert to normalized output"
        },
        {
          "id": "src/web_search_tool/search.py#block9",
          "name": "Validate query and limit before fetching",
          "start": 48,
          "end": 52,
          "highlight": [
            [
              48,
              52
            ]
          ],
          "domain": "Search contract and validation",
          "kind": "method",
          "comment": "Validate query and limit before fetching"
        },
        {
          "id": "src/web_search_tool/search.py#block10",
          "name": "Normalize or preserve the error trace",
          "start": 53,
          "end": 57,
          "highlight": [
            [
              53,
              57
            ]
          ],
          "domain": "Search contract and validation",
          "kind": "method",
          "comment": "Normalize or preserve the error trace"
        }
      ]
    },
    "src/web_search_tool/providers.py": {
      "primary": "Provider independence",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/web_search_tool/providers.py#block1",
          "name": "Import the shared HTTP adapter",
          "start": 1,
          "end": 4,
          "highlight": [
            [
              1,
              4
            ]
          ],
          "domain": "Provider independence",
          "kind": "import",
          "comment": "Import the shared HTTP adapter"
        },
        {
          "id": "src/web_search_tool/providers.py#block2",
          "name": "Name deterministic search scenarios",
          "start": 7,
          "end": 8,
          "highlight": [
            [
              7,
              8
            ]
          ],
          "domain": "Provider independence",
          "kind": "config",
          "comment": "Name deterministic search scenarios"
        },
        {
          "id": "src/web_search_tool/providers.py#block3",
          "name": "Inspect the HTTP request locally",
          "start": 11,
          "end": 15,
          "highlight": [
            [
              11,
              15
            ]
          ],
          "domain": "Deterministic fixtures",
          "kind": "method",
          "comment": "Inspect the HTTP request locally"
        },
        {
          "id": "src/web_search_tool/providers.py#block4",
          "name": "Script unavailable and empty responses",
          "start": 16,
          "end": 21,
          "highlight": [
            [
              16,
              21
            ]
          ],
          "domain": "Deterministic fixtures",
          "kind": "method",
          "comment": "Script unavailable and empty responses"
        },
        {
          "id": "src/web_search_tool/providers.py#block5",
          "name": "Create two invented fixture results",
          "start": 22,
          "end": 27,
          "highlight": [
            [
              22,
              27
            ]
          ],
          "domain": "Deterministic fixtures",
          "kind": "method",
          "comment": "Create two invented fixture results"
        },
        {
          "id": "src/web_search_tool/providers.py#block6",
          "name": "Return invalid or oversized fixture data",
          "start": 28,
          "end": 33,
          "highlight": [
            [
              28,
              33
            ]
          ],
          "domain": "Deterministic fixtures",
          "kind": "method",
          "comment": "Return invalid or oversized fixture data"
        },
        {
          "id": "src/web_search_tool/providers.py#block7",
          "name": "Expose the fixture transport",
          "start": 34,
          "end": 36,
          "highlight": [
            [
              34,
              36
            ]
          ],
          "domain": "Deterministic fixtures",
          "kind": "method",
          "comment": "Expose the fixture transport"
        },
        {
          "id": "src/web_search_tool/providers.py#block8",
          "name": "Implement the HTTP provider interface",
          "start": 39,
          "end": 45,
          "highlight": [
            [
              39,
              45
            ]
          ],
          "domain": "Deterministic fixtures",
          "kind": "method",
          "comment": "Implement the HTTP provider interface"
        },
        {
          "id": "src/web_search_tool/providers.py#block9",
          "name": "Configure the default fake client",
          "start": 48,
          "end": 50,
          "highlight": [
            [
              48,
              50
            ]
          ],
          "domain": "Deterministic fixtures",
          "kind": "method",
          "comment": "Configure the default fake client"
        },
        {
          "id": "src/web_search_tool/providers.py#block10",
          "name": "Configure explicit Tavily access",
          "start": 53,
          "end": 57,
          "highlight": [
            [
              53,
              57
            ]
          ],
          "domain": "Deterministic fixtures",
          "kind": "method",
          "comment": "Configure explicit Tavily access"
        }
      ]
    },
    "src/web_search_tool/cli.py": {
      "primary": "Command interface",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/web_search_tool/cli.py#block1",
          "name": "Import command and output helpers",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Command interface",
          "kind": "import",
          "comment": "Import command and output helpers"
        },
        {
          "id": "src/web_search_tool/cli.py#block2",
          "name": "Connect providers and search contract",
          "start": 9,
          "end": 10,
          "highlight": [
            [
              9,
              10
            ]
          ],
          "domain": "Command interface",
          "kind": "import",
          "comment": "Connect providers and search contract"
        },
        {
          "id": "src/web_search_tool/cli.py#block3",
          "name": "Declare the command options",
          "start": 13,
          "end": 19,
          "highlight": [
            [
              13,
              19
            ]
          ],
          "domain": "Command interface",
          "kind": "method",
          "comment": "Declare the command options"
        },
        {
          "id": "src/web_search_tool/cli.py#block4",
          "name": "Choose and run exactly one provider",
          "start": 20,
          "end": 26,
          "highlight": [
            [
              20,
              26
            ]
          ],
          "domain": "Command interface",
          "kind": "method",
          "comment": "Choose and run exactly one provider"
        },
        {
          "id": "src/web_search_tool/cli.py#block5",
          "name": "Report classified errors or normalized hits",
          "start": 27,
          "end": 33,
          "highlight": [
            [
              27,
              33
            ]
          ],
          "domain": "Command interface",
          "kind": "method",
          "comment": "Report classified errors or normalized hits"
        }
      ]
    },
    "tests/test_search.py": {
      "primary": "Test and verify",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_search.py#block1",
          "name": "Import testing and HTTP tools",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Test and verify",
          "kind": "import",
          "comment": "Import testing and HTTP tools"
        },
        {
          "id": "tests/test_search.py#block2",
          "name": "Import the application interfaces",
          "start": 7,
          "end": 9,
          "highlight": [
            [
              7,
              9
            ]
          ],
          "domain": "Test and verify",
          "kind": "import",
          "comment": "Import the application interfaces"
        },
        {
          "id": "tests/test_search.py#block3",
          "name": "Set up a repeatable fixture helper",
          "start": 12,
          "end": 14,
          "highlight": [
            [
              12,
              14
            ]
          ],
          "domain": "Test and verify",
          "kind": "method",
          "comment": "Set up a repeatable fixture helper"
        },
        {
          "id": "tests/test_search.py#block4",
          "name": "Compare the two normalized search records",
          "start": 17,
          "end": 24,
          "highlight": [
            [
              17,
              24
            ]
          ],
          "domain": "Test and verify",
          "kind": "method",
          "comment": "Compare the two normalized search records"
        },
        {
          "id": "tests/test_search.py#block5",
          "name": "Confirm the returned HTTP attempt",
          "start": 25,
          "end": 25,
          "highlight": [
            [
              25,
              25
            ]
          ],
          "domain": "Test and verify",
          "kind": "method",
          "comment": "Confirm the returned HTTP attempt"
        },
        {
          "id": "tests/test_search.py#block6",
          "name": "Reject invalid query values before fetch",
          "start": 28,
          "end": 32,
          "highlight": [
            [
              28,
              32
            ]
          ],
          "domain": "Test and verify",
          "kind": "method",
          "comment": "Reject invalid query values before fetch"
        },
        {
          "id": "tests/test_search.py#block7",
          "name": "Reject invalid result limits",
          "start": 35,
          "end": 39,
          "highlight": [
            [
              35,
              39
            ]
          ],
          "domain": "Test and verify",
          "kind": "method",
          "comment": "Reject invalid result limits"
        },
        {
          "id": "tests/test_search.py#block8",
          "name": "Confirm empty results are valid",
          "start": 42,
          "end": 44,
          "highlight": [
            [
              42,
              44
            ]
          ],
          "domain": "Test and verify",
          "kind": "method",
          "comment": "Confirm empty results are valid"
        },
        {
          "id": "tests/test_search.py#block9",
          "name": "Enforce the local cap",
          "start": 47,
          "end": 49,
          "highlight": [
            [
              47,
              49
            ]
          ],
          "domain": "Test and verify",
          "kind": "method",
          "comment": "Enforce the local cap"
        },
        {
          "id": "tests/test_search.py#block10",
          "name": "Specify distinct failure expectations",
          "start": 52,
          "end": 55,
          "highlight": [
            [
              52,
              55
            ]
          ],
          "domain": "Test and verify",
          "kind": "method",
          "comment": "Specify distinct failure expectations"
        },
        {
          "id": "tests/test_search.py#block11",
          "name": "Assert failures retain the original trace",
          "start": 56,
          "end": 60,
          "highlight": [
            [
              56,
              60
            ]
          ],
          "domain": "Test and verify",
          "kind": "method",
          "comment": "Assert failures retain the original trace"
        },
        {
          "id": "tests/test_search.py#block12",
          "name": "Test rejected URL syntax",
          "start": 63,
          "end": 68,
          "highlight": [
            [
              63,
              68
            ]
          ],
          "domain": "Test and verify",
          "kind": "method",
          "comment": "Test rejected URL syntax"
        },
        {
          "id": "tests/test_search.py#block13",
          "name": "Check the optional provider request",
          "start": 71,
          "end": 78,
          "highlight": [
            [
              71,
              78
            ]
          ],
          "domain": "Test and verify",
          "kind": "method",
          "comment": "Check the optional provider request"
        },
        {
          "id": "tests/test_search.py#block14",
          "name": "Check optional provider normalization",
          "start": 79,
          "end": 84,
          "highlight": [
            [
              79,
              84
            ]
          ],
          "domain": "Test and verify",
          "kind": "method",
          "comment": "Check optional provider normalization"
        },
        {
          "id": "tests/test_search.py#block15",
          "name": "Script a single service failure",
          "start": 87,
          "end": 91,
          "highlight": [
            [
              87,
              91
            ]
          ],
          "domain": "Test and verify",
          "kind": "method",
          "comment": "Script a single service failure"
        },
        {
          "id": "tests/test_search.py#block16",
          "name": "Verify no retry and sanitized error",
          "start": 92,
          "end": 96,
          "highlight": [
            [
              92,
              96
            ]
          ],
          "domain": "Test and verify",
          "kind": "method",
          "comment": "Verify no retry and sanitized error"
        },
        {
          "id": "tests/test_search.py#block17",
          "name": "Verify key requirements and the fake default",
          "start": 99,
          "end": 106,
          "highlight": [
            [
              99,
              106
            ]
          ],
          "domain": "Test and verify",
          "kind": "method",
          "comment": "Verify key requirements and the fake default"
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
        "src/web_search_tool/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Search contract and validation",
      "ids": [
        "src/web_search_tool/search.py#block1",
        "src/web_search_tool/search.py#block2",
        "src/web_search_tool/search.py#block3",
        "src/web_search_tool/search.py#block4",
        "src/web_search_tool/search.py#block5",
        "src/web_search_tool/search.py#block6",
        "src/web_search_tool/search.py#block7",
        "src/web_search_tool/search.py#block8",
        "src/web_search_tool/search.py#block9",
        "src/web_search_tool/search.py#block10"
      ]
    },
    {
      "name": "03 · Provider independence",
      "ids": [
        "src/web_search_tool/providers.py#block1",
        "src/web_search_tool/providers.py#block2"
      ]
    },
    {
      "name": "04 · Deterministic fixtures",
      "ids": [
        "src/web_search_tool/providers.py#block3",
        "src/web_search_tool/providers.py#block4",
        "src/web_search_tool/providers.py#block5",
        "src/web_search_tool/providers.py#block6",
        "src/web_search_tool/providers.py#block7",
        "src/web_search_tool/providers.py#block8",
        "src/web_search_tool/providers.py#block9",
        "src/web_search_tool/providers.py#block10"
      ]
    },
    {
      "name": "05 · Command interface",
      "ids": [
        "src/web_search_tool/cli.py#block1",
        "src/web_search_tool/cli.py#block2",
        "src/web_search_tool/cli.py#block3",
        "src/web_search_tool/cli.py#block4",
        "src/web_search_tool/cli.py#block5"
      ]
    },
    {
      "name": "06 · Test and verify",
      "ids": [
        "tests/test_search.py#block1",
        "tests/test_search.py#block2",
        "tests/test_search.py#block3",
        "tests/test_search.py#block4",
        "tests/test_search.py#block5",
        "tests/test_search.py#block6",
        "tests/test_search.py#block7",
        "tests/test_search.py#block8",
        "tests/test_search.py#block9",
        "tests/test_search.py#block10",
        "tests/test_search.py#block11",
        "tests/test_search.py#block12",
        "tests/test_search.py#block13",
        "tests/test_search.py#block14",
        "tests/test_search.py#block15",
        "tests/test_search.py#block16",
        "tests/test_search.py#block17"
      ]
    }
  ],
  "sections": [
    [
      "Build and run",
      [
        "Package foundations",
        "Search contract and validation",
        "Provider independence",
        "Deterministic fixtures",
        "Command interface"
      ]
    ],
    [
      "Verify",
      [
        "Test and verify"
      ]
    ]
  ],
  "events": [
    {
      "id": "step:1",
      "kind": "setup",
      "title": "Locate the repository",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: repository root Mini-Projects."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create the project directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p ai-d01-m03-web-search-tool/project",
      "output": "Expected: directory created."
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the source directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "cd ai-d01-m03-web-search-tool/project",
      "output": "Expected: project directory selected."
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
      "output": "Verified: Python 3.12.16"
    },
    {
      "id": "step:5",
      "kind": "setup",
      "title": "Check package tooling",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "uv --version",
      "output": "Verified: uv 0.13.15"
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Prepare the package folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p src/web_search_tool",
      "output": "Expected: directory created."
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Prepare the tests folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p tests",
      "output": "Expected: directory created."
    },
    {
      "id": "step:8",
      "kind": "setup",
      "title": "Inspect the workspace",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "ls",
      "output": "Expected: src  tests"
    },
    {
      "id": "file:pyproject.toml",
      "kind": "file",
      "title": "Create pyproject.toml",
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
      "title": "Pin the build backend",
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
      "title": "Declare the reusable dependencies",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"web-search-tool\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"httpx==0.28.1\", \"http-json-client==0.1.0\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Expose the installed command",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"web-search-tool\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"httpx==0.28.1\", \"http-json-client==0.1.0\"]\n\n[project.scripts]\nweb-search = \"web_search_tool.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Connect the local source packages",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"web-search-tool\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"httpx==0.28.1\", \"http-json-client==0.1.0\"]\n\n[project.scripts]\nweb-search = \"web_search_tool.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nhttp-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:14",
      "kind": "setup",
      "title": "Read the dependency settings",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "Expected:\n[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"web-search-tool\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"httpx==0.28.1\", \"http-json-client==0.1.0\"]\n\n[project.scripts]\nweb-search = \"web_search_tool.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nhttp-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]"
    },
    {
      "id": "file:src/web_search_tool/__init__.py",
      "kind": "file",
      "title": "Create src/web_search_tool/__init__.py",
      "path": "src/web_search_tool/__init__.py",
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": "",
      "command": "touch src/web_search_tool/__init__.py",
      "output": "Expected: empty src/web_search_tool/__init__.py created."
    },
    {
      "id": "step:16",
      "kind": "block",
      "title": "Declare the package version",
      "path": "src/web_search_tool/__init__.py",
      "blockId": "src/web_search_tool/__init__.py#block1",
      "phase": "01 · Package foundations",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/web_search_tool/search.py",
      "kind": "file",
      "title": "Create src/web_search_tool/search.py",
      "path": "src/web_search_tool/search.py",
      "blockId": null,
      "phase": "02 · Search contract and validation",
      "snapshot": "",
      "command": "touch src/web_search_tool/search.py",
      "output": "Expected: empty src/web_search_tool/search.py created."
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Import contract and validation tools",
      "path": "src/web_search_tool/search.py",
      "blockId": "src/web_search_tool/search.py#block1",
      "phase": "02 · Search contract and validation",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Protocol\nfrom urllib.parse import urlsplit\n\nfrom http_json_client.client import Attempt, ClientError\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Define normalized search hits",
      "path": "src/web_search_tool/search.py",
      "blockId": "src/web_search_tool/search.py#block2",
      "phase": "02 · Search contract and validation",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Protocol\nfrom urllib.parse import urlsplit\n\nfrom http_json_client.client import Attempt, ClientError\n\n\n@dataclass(frozen=True)\nclass SearchHit:\n    title: str\n    url: str\n    snippet: str\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Define a provider interface",
      "path": "src/web_search_tool/search.py",
      "blockId": "src/web_search_tool/search.py#block3",
      "phase": "02 · Search contract and validation",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Protocol\nfrom urllib.parse import urlsplit\n\nfrom http_json_client.client import Attempt, ClientError\n\n\n@dataclass(frozen=True)\nclass SearchHit:\n    title: str\n    url: str\n    snippet: str\n\n\nclass SearchProvider(Protocol):\n    def fetch(self, query: str, limit: int) -> tuple[object, tuple[Attempt, ...]]: ...\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Parse URLs and reject invalid ports",
      "path": "src/web_search_tool/search.py",
      "blockId": "src/web_search_tool/search.py#block4",
      "phase": "02 · Search contract and validation",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Protocol\nfrom urllib.parse import urlsplit\n\nfrom http_json_client.client import Attempt, ClientError\n\n\n@dataclass(frozen=True)\nclass SearchHit:\n    title: str\n    url: str\n    snippet: str\n\n\nclass SearchProvider(Protocol):\n    def fetch(self, query: str, limit: int) -> tuple[object, tuple[Attempt, ...]]: ...\n\n\ndef validate_url(value: str) -> None:\n    try:\n        parts = urlsplit(value)\n        port = parts.port\n    except ValueError:\n        raise ValueError(\"invalid_url\") from None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Restrict result URLs",
      "path": "src/web_search_tool/search.py",
      "blockId": "src/web_search_tool/search.py#block5",
      "phase": "02 · Search contract and validation",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Protocol\nfrom urllib.parse import urlsplit\n\nfrom http_json_client.client import Attempt, ClientError\n\n\n@dataclass(frozen=True)\nclass SearchHit:\n    title: str\n    url: str\n    snippet: str\n\n\nclass SearchProvider(Protocol):\n    def fetch(self, query: str, limit: int) -> tuple[object, tuple[Attempt, ...]]: ...\n\n\ndef validate_url(value: str) -> None:\n    try:\n        parts = urlsplit(value)\n        port = parts.port\n    except ValueError:\n        raise ValueError(\"invalid_url\") from None\n    if (parts.scheme not in (\"http\", \"https\") or not parts.hostname\n            or parts.username is not None or parts.password is not None\n            or any(c.isspace() or ord(c) < 32 or c == \"\\\\\" for c in value)\n            or port == 0):\n        raise ValueError(\"invalid_url\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Validate the response envelope",
      "path": "src/web_search_tool/search.py",
      "blockId": "src/web_search_tool/search.py#block6",
      "phase": "02 · Search contract and validation",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Protocol\nfrom urllib.parse import urlsplit\n\nfrom http_json_client.client import Attempt, ClientError\n\n\n@dataclass(frozen=True)\nclass SearchHit:\n    title: str\n    url: str\n    snippet: str\n\n\nclass SearchProvider(Protocol):\n    def fetch(self, query: str, limit: int) -> tuple[object, tuple[Attempt, ...]]: ...\n\n\ndef validate_url(value: str) -> None:\n    try:\n        parts = urlsplit(value)\n        port = parts.port\n    except ValueError:\n        raise ValueError(\"invalid_url\") from None\n    if (parts.scheme not in (\"http\", \"https\") or not parts.hostname\n            or parts.username is not None or parts.password is not None\n            or any(c.isspace() or ord(c) < 32 or c == \"\\\\\" for c in value)\n            or port == 0):\n        raise ValueError(\"invalid_url\")\n\n\ndef normalize(raw: object, limit: int) -> list[SearchHit]:\n    if not isinstance(raw, dict) or not isinstance(raw.get(\"results\"), list):\n        raise ValueError(\"invalid_results\")\n    hits = []\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Cap and validate selected records",
      "path": "src/web_search_tool/search.py",
      "blockId": "src/web_search_tool/search.py#block7",
      "phase": "02 · Search contract and validation",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Protocol\nfrom urllib.parse import urlsplit\n\nfrom http_json_client.client import Attempt, ClientError\n\n\n@dataclass(frozen=True)\nclass SearchHit:\n    title: str\n    url: str\n    snippet: str\n\n\nclass SearchProvider(Protocol):\n    def fetch(self, query: str, limit: int) -> tuple[object, tuple[Attempt, ...]]: ...\n\n\ndef validate_url(value: str) -> None:\n    try:\n        parts = urlsplit(value)\n        port = parts.port\n    except ValueError:\n        raise ValueError(\"invalid_url\") from None\n    if (parts.scheme not in (\"http\", \"https\") or not parts.hostname\n            or parts.username is not None or parts.password is not None\n            or any(c.isspace() or ord(c) < 32 or c == \"\\\\\" for c in value)\n            or port == 0):\n        raise ValueError(\"invalid_url\")\n\n\ndef normalize(raw: object, limit: int) -> list[SearchHit]:\n    if not isinstance(raw, dict) or not isinstance(raw.get(\"results\"), list):\n        raise ValueError(\"invalid_results\")\n    hits = []\n    for item in raw[\"results\"][:limit]:\n        if not isinstance(item, dict):\n            raise ValueError(\"invalid_results\")\n        fields = [item.get(key) for key in (\"title\", \"url\", \"content\")]\n        if not all(isinstance(value, str) and value.strip() for value in fields):\n            raise ValueError(\"invalid_results\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Convert to normalized output",
      "path": "src/web_search_tool/search.py",
      "blockId": "src/web_search_tool/search.py#block8",
      "phase": "02 · Search contract and validation",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Protocol\nfrom urllib.parse import urlsplit\n\nfrom http_json_client.client import Attempt, ClientError\n\n\n@dataclass(frozen=True)\nclass SearchHit:\n    title: str\n    url: str\n    snippet: str\n\n\nclass SearchProvider(Protocol):\n    def fetch(self, query: str, limit: int) -> tuple[object, tuple[Attempt, ...]]: ...\n\n\ndef validate_url(value: str) -> None:\n    try:\n        parts = urlsplit(value)\n        port = parts.port\n    except ValueError:\n        raise ValueError(\"invalid_url\") from None\n    if (parts.scheme not in (\"http\", \"https\") or not parts.hostname\n            or parts.username is not None or parts.password is not None\n            or any(c.isspace() or ord(c) < 32 or c == \"\\\\\" for c in value)\n            or port == 0):\n        raise ValueError(\"invalid_url\")\n\n\ndef normalize(raw: object, limit: int) -> list[SearchHit]:\n    if not isinstance(raw, dict) or not isinstance(raw.get(\"results\"), list):\n        raise ValueError(\"invalid_results\")\n    hits = []\n    for item in raw[\"results\"][:limit]:\n        if not isinstance(item, dict):\n            raise ValueError(\"invalid_results\")\n        fields = [item.get(key) for key in (\"title\", \"url\", \"content\")]\n        if not all(isinstance(value, str) and value.strip() for value in fields):\n            raise ValueError(\"invalid_results\")\n        title, url, snippet = (value.strip() for value in fields)\n        validate_url(url)\n        hits.append(SearchHit(title, url, snippet))\n    return hits\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Validate query and limit before fetching",
      "path": "src/web_search_tool/search.py",
      "blockId": "src/web_search_tool/search.py#block9",
      "phase": "02 · Search contract and validation",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Protocol\nfrom urllib.parse import urlsplit\n\nfrom http_json_client.client import Attempt, ClientError\n\n\n@dataclass(frozen=True)\nclass SearchHit:\n    title: str\n    url: str\n    snippet: str\n\n\nclass SearchProvider(Protocol):\n    def fetch(self, query: str, limit: int) -> tuple[object, tuple[Attempt, ...]]: ...\n\n\ndef validate_url(value: str) -> None:\n    try:\n        parts = urlsplit(value)\n        port = parts.port\n    except ValueError:\n        raise ValueError(\"invalid_url\") from None\n    if (parts.scheme not in (\"http\", \"https\") or not parts.hostname\n            or parts.username is not None or parts.password is not None\n            or any(c.isspace() or ord(c) < 32 or c == \"\\\\\" for c in value)\n            or port == 0):\n        raise ValueError(\"invalid_url\")\n\n\ndef normalize(raw: object, limit: int) -> list[SearchHit]:\n    if not isinstance(raw, dict) or not isinstance(raw.get(\"results\"), list):\n        raise ValueError(\"invalid_results\")\n    hits = []\n    for item in raw[\"results\"][:limit]:\n        if not isinstance(item, dict):\n            raise ValueError(\"invalid_results\")\n        fields = [item.get(key) for key in (\"title\", \"url\", \"content\")]\n        if not all(isinstance(value, str) and value.strip() for value in fields):\n            raise ValueError(\"invalid_results\")\n        title, url, snippet = (value.strip() for value in fields)\n        validate_url(url)\n        hits.append(SearchHit(title, url, snippet))\n    return hits\n\n\ndef search(query: str, provider: SearchProvider, limit: int = 5):\n    if not isinstance(query, str) or not query.strip() or len(query.strip()) > 400:\n        raise ClientError(\"invalid_query\", [])\n    if type(limit) is not int or not 1 <= limit <= 5:\n        raise ClientError(\"invalid_limit\", [])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Normalize or preserve the error trace",
      "path": "src/web_search_tool/search.py",
      "blockId": "src/web_search_tool/search.py#block10",
      "phase": "02 · Search contract and validation",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Protocol\nfrom urllib.parse import urlsplit\n\nfrom http_json_client.client import Attempt, ClientError\n\n\n@dataclass(frozen=True)\nclass SearchHit:\n    title: str\n    url: str\n    snippet: str\n\n\nclass SearchProvider(Protocol):\n    def fetch(self, query: str, limit: int) -> tuple[object, tuple[Attempt, ...]]: ...\n\n\ndef validate_url(value: str) -> None:\n    try:\n        parts = urlsplit(value)\n        port = parts.port\n    except ValueError:\n        raise ValueError(\"invalid_url\") from None\n    if (parts.scheme not in (\"http\", \"https\") or not parts.hostname\n            or parts.username is not None or parts.password is not None\n            or any(c.isspace() or ord(c) < 32 or c == \"\\\\\" for c in value)\n            or port == 0):\n        raise ValueError(\"invalid_url\")\n\n\ndef normalize(raw: object, limit: int) -> list[SearchHit]:\n    if not isinstance(raw, dict) or not isinstance(raw.get(\"results\"), list):\n        raise ValueError(\"invalid_results\")\n    hits = []\n    for item in raw[\"results\"][:limit]:\n        if not isinstance(item, dict):\n            raise ValueError(\"invalid_results\")\n        fields = [item.get(key) for key in (\"title\", \"url\", \"content\")]\n        if not all(isinstance(value, str) and value.strip() for value in fields):\n            raise ValueError(\"invalid_results\")\n        title, url, snippet = (value.strip() for value in fields)\n        validate_url(url)\n        hits.append(SearchHit(title, url, snippet))\n    return hits\n\n\ndef search(query: str, provider: SearchProvider, limit: int = 5):\n    if not isinstance(query, str) or not query.strip() or len(query.strip()) > 400:\n        raise ClientError(\"invalid_query\", [])\n    if type(limit) is not int or not 1 <= limit <= 5:\n        raise ClientError(\"invalid_limit\", [])\n    raw, trace = provider.fetch(query.strip(), limit)\n    try:\n        return normalize(raw, limit), trace\n    except ValueError as exc:\n        raise ClientError(str(exc), list(trace)) from None\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/web_search_tool/providers.py",
      "kind": "file",
      "title": "Create src/web_search_tool/providers.py",
      "path": "src/web_search_tool/providers.py",
      "blockId": null,
      "phase": "03 · Provider independence",
      "snapshot": "",
      "command": "touch src/web_search_tool/providers.py",
      "output": "Expected: empty src/web_search_tool/providers.py created."
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Import the shared HTTP adapter",
      "path": "src/web_search_tool/providers.py",
      "blockId": "src/web_search_tool/providers.py#block1",
      "phase": "03 · Provider independence",
      "snapshot": "import json\n\nimport httpx\nfrom http_json_client.client import ClientError, request_json\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Name deterministic search scenarios",
      "path": "src/web_search_tool/providers.py",
      "blockId": "src/web_search_tool/providers.py#block2",
      "phase": "03 · Provider independence",
      "snapshot": "import json\n\nimport httpx\nfrom http_json_client.client import ClientError, request_json\n\n\nFIXTURE_QUERY = \"vector index\"\nCASES = (\"ok\", \"empty\", \"many\", \"failure\", \"invalid-url\", \"malformed\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Inspect the HTTP request locally",
      "path": "src/web_search_tool/providers.py",
      "blockId": "src/web_search_tool/providers.py#block3",
      "phase": "04 · Deterministic fixtures",
      "snapshot": "import json\n\nimport httpx\nfrom http_json_client.client import ClientError, request_json\n\n\nFIXTURE_QUERY = \"vector index\"\nCASES = (\"ok\", \"empty\", \"many\", \"failure\", \"invalid-url\", \"malformed\")\n\n\ndef make_fixture(case: str) -> httpx.MockTransport:\n    def handle(request: httpx.Request) -> httpx.Response:\n        if request.method != \"POST\" or request.url.path != \"/search\":\n            return httpx.Response(405, json={})\n        payload = json.loads(request.content)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Script unavailable and empty responses",
      "path": "src/web_search_tool/providers.py",
      "blockId": "src/web_search_tool/providers.py#block4",
      "phase": "04 · Deterministic fixtures",
      "snapshot": "import json\n\nimport httpx\nfrom http_json_client.client import ClientError, request_json\n\n\nFIXTURE_QUERY = \"vector index\"\nCASES = (\"ok\", \"empty\", \"many\", \"failure\", \"invalid-url\", \"malformed\")\n\n\ndef make_fixture(case: str) -> httpx.MockTransport:\n    def handle(request: httpx.Request) -> httpx.Response:\n        if request.method != \"POST\" or request.url.path != \"/search\":\n            return httpx.Response(405, json={})\n        payload = json.loads(request.content)\n        if case == \"failure\":\n            return httpx.Response(503, json={\"error\": \"fixture unavailable\"})\n        if payload[\"query\"] != FIXTURE_QUERY or case == \"empty\":\n            return httpx.Response(200, json={\"results\": []})\n        if case == \"malformed\":\n            return httpx.Response(200, json={\"results\": \"not a list\"})\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Create two invented fixture results",
      "path": "src/web_search_tool/providers.py",
      "blockId": "src/web_search_tool/providers.py#block5",
      "phase": "04 · Deterministic fixtures",
      "snapshot": "import json\n\nimport httpx\nfrom http_json_client.client import ClientError, request_json\n\n\nFIXTURE_QUERY = \"vector index\"\nCASES = (\"ok\", \"empty\", \"many\", \"failure\", \"invalid-url\", \"malformed\")\n\n\ndef make_fixture(case: str) -> httpx.MockTransport:\n    def handle(request: httpx.Request) -> httpx.Response:\n        if request.method != \"POST\" or request.url.path != \"/search\":\n            return httpx.Response(405, json={})\n        payload = json.loads(request.content)\n        if case == \"failure\":\n            return httpx.Response(503, json={\"error\": \"fixture unavailable\"})\n        if payload[\"query\"] != FIXTURE_QUERY or case == \"empty\":\n            return httpx.Response(200, json={\"results\": []})\n        if case == \"malformed\":\n            return httpx.Response(200, json={\"results\": \"not a list\"})\n        hits = [\n            {\"title\": \"Vector index overview\", \"url\": \"https://docs.example/vector-index\",\n             \"content\": \"Fixture: an index organizes vectors for similarity search.\"},\n            {\"title\": \"Nearest neighbors\", \"url\": \"https://research.example/nearest-neighbors\",\n             \"content\": \"Fixture: nearest-neighbor search retrieves similar vectors.\"},\n        ]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Return invalid or oversized fixture data",
      "path": "src/web_search_tool/providers.py",
      "blockId": "src/web_search_tool/providers.py#block6",
      "phase": "04 · Deterministic fixtures",
      "snapshot": "import json\n\nimport httpx\nfrom http_json_client.client import ClientError, request_json\n\n\nFIXTURE_QUERY = \"vector index\"\nCASES = (\"ok\", \"empty\", \"many\", \"failure\", \"invalid-url\", \"malformed\")\n\n\ndef make_fixture(case: str) -> httpx.MockTransport:\n    def handle(request: httpx.Request) -> httpx.Response:\n        if request.method != \"POST\" or request.url.path != \"/search\":\n            return httpx.Response(405, json={})\n        payload = json.loads(request.content)\n        if case == \"failure\":\n            return httpx.Response(503, json={\"error\": \"fixture unavailable\"})\n        if payload[\"query\"] != FIXTURE_QUERY or case == \"empty\":\n            return httpx.Response(200, json={\"results\": []})\n        if case == \"malformed\":\n            return httpx.Response(200, json={\"results\": \"not a list\"})\n        hits = [\n            {\"title\": \"Vector index overview\", \"url\": \"https://docs.example/vector-index\",\n             \"content\": \"Fixture: an index organizes vectors for similarity search.\"},\n            {\"title\": \"Nearest neighbors\", \"url\": \"https://research.example/nearest-neighbors\",\n             \"content\": \"Fixture: nearest-neighbor search retrieves similar vectors.\"},\n        ]\n        if case == \"invalid-url\":\n            hits[0][\"url\"] = \"file:///private.txt\"\n        if case == \"many\":\n            hits.extend({\"title\": f\"Fixture hit {i}\", \"url\": f\"https://docs.example/hit-{i}\",\n                         \"content\": \"Fixture: additional result.\"} for i in range(3, 8))\n        return httpx.Response(200, json={\"results\": hits})\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Expose the fixture transport",
      "path": "src/web_search_tool/providers.py",
      "blockId": "src/web_search_tool/providers.py#block7",
      "phase": "04 · Deterministic fixtures",
      "snapshot": "import json\n\nimport httpx\nfrom http_json_client.client import ClientError, request_json\n\n\nFIXTURE_QUERY = \"vector index\"\nCASES = (\"ok\", \"empty\", \"many\", \"failure\", \"invalid-url\", \"malformed\")\n\n\ndef make_fixture(case: str) -> httpx.MockTransport:\n    def handle(request: httpx.Request) -> httpx.Response:\n        if request.method != \"POST\" or request.url.path != \"/search\":\n            return httpx.Response(405, json={})\n        payload = json.loads(request.content)\n        if case == \"failure\":\n            return httpx.Response(503, json={\"error\": \"fixture unavailable\"})\n        if payload[\"query\"] != FIXTURE_QUERY or case == \"empty\":\n            return httpx.Response(200, json={\"results\": []})\n        if case == \"malformed\":\n            return httpx.Response(200, json={\"results\": \"not a list\"})\n        hits = [\n            {\"title\": \"Vector index overview\", \"url\": \"https://docs.example/vector-index\",\n             \"content\": \"Fixture: an index organizes vectors for similarity search.\"},\n            {\"title\": \"Nearest neighbors\", \"url\": \"https://research.example/nearest-neighbors\",\n             \"content\": \"Fixture: nearest-neighbor search retrieves similar vectors.\"},\n        ]\n        if case == \"invalid-url\":\n            hits[0][\"url\"] = \"file:///private.txt\"\n        if case == \"many\":\n            hits.extend({\"title\": f\"Fixture hit {i}\", \"url\": f\"https://docs.example/hit-{i}\",\n                         \"content\": \"Fixture: additional result.\"} for i in range(3, 8))\n        return httpx.Response(200, json={\"results\": hits})\n    if case not in CASES:\n        raise ClientError(\"invalid_fixture\", [])\n    return httpx.MockTransport(handle)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Implement the HTTP provider interface",
      "path": "src/web_search_tool/providers.py",
      "blockId": "src/web_search_tool/providers.py#block8",
      "phase": "04 · Deterministic fixtures",
      "snapshot": "import json\n\nimport httpx\nfrom http_json_client.client import ClientError, request_json\n\n\nFIXTURE_QUERY = \"vector index\"\nCASES = (\"ok\", \"empty\", \"many\", \"failure\", \"invalid-url\", \"malformed\")\n\n\ndef make_fixture(case: str) -> httpx.MockTransport:\n    def handle(request: httpx.Request) -> httpx.Response:\n        if request.method != \"POST\" or request.url.path != \"/search\":\n            return httpx.Response(405, json={})\n        payload = json.loads(request.content)\n        if case == \"failure\":\n            return httpx.Response(503, json={\"error\": \"fixture unavailable\"})\n        if payload[\"query\"] != FIXTURE_QUERY or case == \"empty\":\n            return httpx.Response(200, json={\"results\": []})\n        if case == \"malformed\":\n            return httpx.Response(200, json={\"results\": \"not a list\"})\n        hits = [\n            {\"title\": \"Vector index overview\", \"url\": \"https://docs.example/vector-index\",\n             \"content\": \"Fixture: an index organizes vectors for similarity search.\"},\n            {\"title\": \"Nearest neighbors\", \"url\": \"https://research.example/nearest-neighbors\",\n             \"content\": \"Fixture: nearest-neighbor search retrieves similar vectors.\"},\n        ]\n        if case == \"invalid-url\":\n            hits[0][\"url\"] = \"file:///private.txt\"\n        if case == \"many\":\n            hits.extend({\"title\": f\"Fixture hit {i}\", \"url\": f\"https://docs.example/hit-{i}\",\n                         \"content\": \"Fixture: additional result.\"} for i in range(3, 8))\n        return httpx.Response(200, json={\"results\": hits})\n    if case not in CASES:\n        raise ClientError(\"invalid_fixture\", [])\n    return httpx.MockTransport(handle)\n\n\nclass HttpSearchProvider:\n    def __init__(self, client: httpx.Client):\n        self.client = client\n\n    def fetch(self, query: str, limit: int):\n        body = {\"query\": query, \"max_results\": limit, \"search_depth\": \"basic\"}\n        return request_json(self.client, \"POST\", \"/search\", body=body)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Configure the default fake client",
      "path": "src/web_search_tool/providers.py",
      "blockId": "src/web_search_tool/providers.py#block9",
      "phase": "04 · Deterministic fixtures",
      "snapshot": "import json\n\nimport httpx\nfrom http_json_client.client import ClientError, request_json\n\n\nFIXTURE_QUERY = \"vector index\"\nCASES = (\"ok\", \"empty\", \"many\", \"failure\", \"invalid-url\", \"malformed\")\n\n\ndef make_fixture(case: str) -> httpx.MockTransport:\n    def handle(request: httpx.Request) -> httpx.Response:\n        if request.method != \"POST\" or request.url.path != \"/search\":\n            return httpx.Response(405, json={})\n        payload = json.loads(request.content)\n        if case == \"failure\":\n            return httpx.Response(503, json={\"error\": \"fixture unavailable\"})\n        if payload[\"query\"] != FIXTURE_QUERY or case == \"empty\":\n            return httpx.Response(200, json={\"results\": []})\n        if case == \"malformed\":\n            return httpx.Response(200, json={\"results\": \"not a list\"})\n        hits = [\n            {\"title\": \"Vector index overview\", \"url\": \"https://docs.example/vector-index\",\n             \"content\": \"Fixture: an index organizes vectors for similarity search.\"},\n            {\"title\": \"Nearest neighbors\", \"url\": \"https://research.example/nearest-neighbors\",\n             \"content\": \"Fixture: nearest-neighbor search retrieves similar vectors.\"},\n        ]\n        if case == \"invalid-url\":\n            hits[0][\"url\"] = \"file:///private.txt\"\n        if case == \"many\":\n            hits.extend({\"title\": f\"Fixture hit {i}\", \"url\": f\"https://docs.example/hit-{i}\",\n                         \"content\": \"Fixture: additional result.\"} for i in range(3, 8))\n        return httpx.Response(200, json={\"results\": hits})\n    if case not in CASES:\n        raise ClientError(\"invalid_fixture\", [])\n    return httpx.MockTransport(handle)\n\n\nclass HttpSearchProvider:\n    def __init__(self, client: httpx.Client):\n        self.client = client\n\n    def fetch(self, query: str, limit: int):\n        body = {\"query\": query, \"max_results\": limit, \"search_depth\": \"basic\"}\n        return request_json(self.client, \"POST\", \"/search\", body=body)\n\n\ndef fake_client(case: str) -> httpx.Client:\n    return httpx.Client(base_url=\"https://fixture.example\", transport=make_fixture(case),\n                        timeout=10, trust_env=False)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Configure explicit Tavily access",
      "path": "src/web_search_tool/providers.py",
      "blockId": "src/web_search_tool/providers.py#block10",
      "phase": "04 · Deterministic fixtures",
      "snapshot": "import json\n\nimport httpx\nfrom http_json_client.client import ClientError, request_json\n\n\nFIXTURE_QUERY = \"vector index\"\nCASES = (\"ok\", \"empty\", \"many\", \"failure\", \"invalid-url\", \"malformed\")\n\n\ndef make_fixture(case: str) -> httpx.MockTransport:\n    def handle(request: httpx.Request) -> httpx.Response:\n        if request.method != \"POST\" or request.url.path != \"/search\":\n            return httpx.Response(405, json={})\n        payload = json.loads(request.content)\n        if case == \"failure\":\n            return httpx.Response(503, json={\"error\": \"fixture unavailable\"})\n        if payload[\"query\"] != FIXTURE_QUERY or case == \"empty\":\n            return httpx.Response(200, json={\"results\": []})\n        if case == \"malformed\":\n            return httpx.Response(200, json={\"results\": \"not a list\"})\n        hits = [\n            {\"title\": \"Vector index overview\", \"url\": \"https://docs.example/vector-index\",\n             \"content\": \"Fixture: an index organizes vectors for similarity search.\"},\n            {\"title\": \"Nearest neighbors\", \"url\": \"https://research.example/nearest-neighbors\",\n             \"content\": \"Fixture: nearest-neighbor search retrieves similar vectors.\"},\n        ]\n        if case == \"invalid-url\":\n            hits[0][\"url\"] = \"file:///private.txt\"\n        if case == \"many\":\n            hits.extend({\"title\": f\"Fixture hit {i}\", \"url\": f\"https://docs.example/hit-{i}\",\n                         \"content\": \"Fixture: additional result.\"} for i in range(3, 8))\n        return httpx.Response(200, json={\"results\": hits})\n    if case not in CASES:\n        raise ClientError(\"invalid_fixture\", [])\n    return httpx.MockTransport(handle)\n\n\nclass HttpSearchProvider:\n    def __init__(self, client: httpx.Client):\n        self.client = client\n\n    def fetch(self, query: str, limit: int):\n        body = {\"query\": query, \"max_results\": limit, \"search_depth\": \"basic\"}\n        return request_json(self.client, \"POST\", \"/search\", body=body)\n\n\ndef fake_client(case: str) -> httpx.Client:\n    return httpx.Client(base_url=\"https://fixture.example\", transport=make_fixture(case),\n                        timeout=10, trust_env=False)\n\n\ndef tavily_client(key: str | None, *, transport=None) -> httpx.Client:\n    if not key or not key.strip() or not key.isascii() or any(c.isspace() or not 33 <= ord(c) <= 126 for c in key):\n        raise ClientError(\"missing_or_invalid_key\", [])\n    return httpx.Client(base_url=\"https://api.tavily.com\", timeout=10, trust_env=False,\n                        headers={\"Authorization\": f\"Bearer {key}\"}, transport=transport)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/web_search_tool/cli.py",
      "kind": "file",
      "title": "Create src/web_search_tool/cli.py",
      "path": "src/web_search_tool/cli.py",
      "blockId": null,
      "phase": "05 · Command interface",
      "snapshot": "",
      "command": "touch src/web_search_tool/cli.py",
      "output": "Expected: empty src/web_search_tool/cli.py created."
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Import command and output helpers",
      "path": "src/web_search_tool/cli.py",
      "blockId": "src/web_search_tool/cli.py#block1",
      "phase": "05 · Command interface",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\n\nfrom http_json_client.client import ClientError\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Connect providers and search contract",
      "path": "src/web_search_tool/cli.py",
      "blockId": "src/web_search_tool/cli.py#block2",
      "phase": "05 · Command interface",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\n\nfrom http_json_client.client import ClientError\n\nfrom .providers import CASES, FIXTURE_QUERY, HttpSearchProvider, fake_client, tavily_client\nfrom .search import search\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Declare the command options",
      "path": "src/web_search_tool/cli.py",
      "blockId": "src/web_search_tool/cli.py#block3",
      "phase": "05 · Command interface",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\n\nfrom http_json_client.client import ClientError\n\nfrom .providers import CASES, FIXTURE_QUERY, HttpSearchProvider, fake_client, tavily_client\nfrom .search import search\n\n\ndef main(argv: list[str] | None = None) -> int:\n    parser = argparse.ArgumentParser(description=\"Read-only search tool\")\n    parser.add_argument(\"--query\", default=FIXTURE_QUERY)\n    parser.add_argument(\"--limit\", type=int, default=5)\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    parser.add_argument(\"--case\", choices=CASES)\n    args = parser.parse_args(argv)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Choose and run exactly one provider",
      "path": "src/web_search_tool/cli.py",
      "blockId": "src/web_search_tool/cli.py#block4",
      "phase": "05 · Command interface",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\n\nfrom http_json_client.client import ClientError\n\nfrom .providers import CASES, FIXTURE_QUERY, HttpSearchProvider, fake_client, tavily_client\nfrom .search import search\n\n\ndef main(argv: list[str] | None = None) -> int:\n    parser = argparse.ArgumentParser(description=\"Read-only search tool\")\n    parser.add_argument(\"--query\", default=FIXTURE_QUERY)\n    parser.add_argument(\"--limit\", type=int, default=5)\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    parser.add_argument(\"--case\", choices=CASES)\n    args = parser.parse_args(argv)\n    if args.provider == \"tavily\" and args.case is not None:\n        parser.error(\"--case is available only for the fake provider\")\n    try:\n        client = (fake_client(args.case or \"ok\") if args.provider == \"fake\"\n                  else tavily_client(os.getenv(\"TAVILY_API_KEY\")))\n        with client:\n            hits, trace = search(args.query, HttpSearchProvider(client), args.limit)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Report classified errors or normalized hits",
      "path": "src/web_search_tool/cli.py",
      "blockId": "src/web_search_tool/cli.py#block5",
      "phase": "05 · Command interface",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\n\nfrom http_json_client.client import ClientError\n\nfrom .providers import CASES, FIXTURE_QUERY, HttpSearchProvider, fake_client, tavily_client\nfrom .search import search\n\n\ndef main(argv: list[str] | None = None) -> int:\n    parser = argparse.ArgumentParser(description=\"Read-only search tool\")\n    parser.add_argument(\"--query\", default=FIXTURE_QUERY)\n    parser.add_argument(\"--limit\", type=int, default=5)\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    parser.add_argument(\"--case\", choices=CASES)\n    args = parser.parse_args(argv)\n    if args.provider == \"tavily\" and args.case is not None:\n        parser.error(\"--case is available only for the fake provider\")\n    try:\n        client = (fake_client(args.case or \"ok\") if args.provider == \"fake\"\n                  else tavily_client(os.getenv(\"TAVILY_API_KEY\")))\n        with client:\n            hits, trace = search(args.query, HttpSearchProvider(client), args.limit)\n    except ClientError as exc:\n        print(json.dumps({\"provider\": args.provider, \"error\": exc.category,\n                          \"trace\": [asdict(attempt) for attempt in exc.trace]}, indent=2), file=sys.stderr)\n        return 1\n    print(json.dumps({\"provider\": args.provider, \"results\": [asdict(hit) for hit in hits],\n                      \"trace\": [asdict(attempt) for attempt in trace]}, indent=2))\n    return 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:tests/test_search.py",
      "kind": "file",
      "title": "Create tests/test_search.py",
      "path": "tests/test_search.py",
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": "",
      "command": "touch tests/test_search.py",
      "output": "Expected: empty tests/test_search.py created."
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Import testing and HTTP tools",
      "path": "tests/test_search.py",
      "blockId": "tests/test_search.py#block1",
      "phase": "06 · Test and verify",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Import the application interfaces",
      "path": "tests/test_search.py",
      "blockId": "tests/test_search.py#block2",
      "phase": "06 · Test and verify",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Set up a repeatable fixture helper",
      "path": "tests/test_search.py",
      "blockId": "tests/test_search.py#block3",
      "phase": "06 · Test and verify",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Compare the two normalized search records",
      "path": "tests/test_search.py",
      "blockId": "tests/test_search.py#block4",
      "phase": "06 · Test and verify",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Confirm the returned HTTP attempt",
      "path": "tests/test_search.py",
      "blockId": "tests/test_search.py#block5",
      "phase": "06 · Test and verify",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Reject invalid query values before fetch",
      "path": "tests/test_search.py",
      "blockId": "tests/test_search.py#block6",
      "phase": "06 · Test and verify",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Reject invalid result limits",
      "path": "tests/test_search.py",
      "blockId": "tests/test_search.py#block7",
      "phase": "06 · Test and verify",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n\n\n@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])\ndef test_invalid_limit(limit):\n    with pytest.raises(ClientError) as error:\n        search(\"vector index\", None, limit)\n    assert error.value.category == \"invalid_limit\" and not error.value.trace\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Confirm empty results are valid",
      "path": "tests/test_search.py",
      "blockId": "tests/test_search.py#block8",
      "phase": "06 · Test and verify",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n\n\n@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])\ndef test_invalid_limit(limit):\n    with pytest.raises(ClientError) as error:\n        search(\"vector index\", None, limit)\n    assert error.value.category == \"invalid_limit\" and not error.value.trace\n\n\ndef test_empty():\n    assert run_case(\"empty\")[0] == []\n    assert run_case(query=\"unknown\")[0] == []\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:54",
      "kind": "block",
      "title": "Enforce the local cap",
      "path": "tests/test_search.py",
      "blockId": "tests/test_search.py#block9",
      "phase": "06 · Test and verify",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n\n\n@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])\ndef test_invalid_limit(limit):\n    with pytest.raises(ClientError) as error:\n        search(\"vector index\", None, limit)\n    assert error.value.category == \"invalid_limit\" and not error.value.trace\n\n\ndef test_empty():\n    assert run_case(\"empty\")[0] == []\n    assert run_case(query=\"unknown\")[0] == []\n\n\ndef test_cap():\n    assert len(run_case(\"many\")[0]) == 5\n    assert len(run_case(\"many\", limit=2)[0]) == 2\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Specify distinct failure expectations",
      "path": "tests/test_search.py",
      "blockId": "tests/test_search.py#block10",
      "phase": "06 · Test and verify",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n\n\n@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])\ndef test_invalid_limit(limit):\n    with pytest.raises(ClientError) as error:\n        search(\"vector index\", None, limit)\n    assert error.value.category == \"invalid_limit\" and not error.value.trace\n\n\ndef test_empty():\n    assert run_case(\"empty\")[0] == []\n    assert run_case(query=\"unknown\")[0] == []\n\n\ndef test_cap():\n    assert len(run_case(\"many\")[0]) == 5\n    assert len(run_case(\"many\", limit=2)[0]) == 2\n\n\n@pytest.mark.parametrize(\"case,category,status\", [\n    (\"failure\", \"transient_http\", 503), (\"invalid-url\", \"invalid_url\", 200),\n    (\"malformed\", \"invalid_results\", 200),\n])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Assert failures retain the original trace",
      "path": "tests/test_search.py",
      "blockId": "tests/test_search.py#block11",
      "phase": "06 · Test and verify",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n\n\n@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])\ndef test_invalid_limit(limit):\n    with pytest.raises(ClientError) as error:\n        search(\"vector index\", None, limit)\n    assert error.value.category == \"invalid_limit\" and not error.value.trace\n\n\ndef test_empty():\n    assert run_case(\"empty\")[0] == []\n    assert run_case(query=\"unknown\")[0] == []\n\n\ndef test_cap():\n    assert len(run_case(\"many\")[0]) == 5\n    assert len(run_case(\"many\", limit=2)[0]) == 2\n\n\n@pytest.mark.parametrize(\"case,category,status\", [\n    (\"failure\", \"transient_http\", 503), (\"invalid-url\", \"invalid_url\", 200),\n    (\"malformed\", \"invalid_results\", 200),\n])\ndef test_classified_errors(case, category, status):\n    with pytest.raises(ClientError) as error:\n        run_case(case)\n    assert error.value.category == category\n    assert [a.status for a in error.value.trace] == [status]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:57",
      "kind": "block",
      "title": "Test rejected URL syntax",
      "path": "tests/test_search.py",
      "blockId": "tests/test_search.py#block12",
      "phase": "06 · Test and verify",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n\n\n@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])\ndef test_invalid_limit(limit):\n    with pytest.raises(ClientError) as error:\n        search(\"vector index\", None, limit)\n    assert error.value.category == \"invalid_limit\" and not error.value.trace\n\n\ndef test_empty():\n    assert run_case(\"empty\")[0] == []\n    assert run_case(query=\"unknown\")[0] == []\n\n\ndef test_cap():\n    assert len(run_case(\"many\")[0]) == 5\n    assert len(run_case(\"many\", limit=2)[0]) == 2\n\n\n@pytest.mark.parametrize(\"case,category,status\", [\n    (\"failure\", \"transient_http\", 503), (\"invalid-url\", \"invalid_url\", 200),\n    (\"malformed\", \"invalid_results\", 200),\n])\ndef test_classified_errors(case, category, status):\n    with pytest.raises(ClientError) as error:\n        run_case(case)\n    assert error.value.category == category\n    assert [a.status for a in error.value.trace] == [status]\n\n\n@pytest.mark.parametrize(\"url\", [\"file:///x\", \"/relative\", \"https://\",\n                                  \"https://user:password@example.com\", \"https://a.com:xyz\",\n                                  \"https://a.com/a b\", \"https://a.com\\\\b\"])\ndef test_invalid_urls(url):\n    with pytest.raises(ValueError, match=\"invalid_url\"):\n        validate_url(url)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Check the optional provider request",
      "path": "tests/test_search.py",
      "blockId": "tests/test_search.py#block13",
      "phase": "06 · Test and verify",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n\n\n@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])\ndef test_invalid_limit(limit):\n    with pytest.raises(ClientError) as error:\n        search(\"vector index\", None, limit)\n    assert error.value.category == \"invalid_limit\" and not error.value.trace\n\n\ndef test_empty():\n    assert run_case(\"empty\")[0] == []\n    assert run_case(query=\"unknown\")[0] == []\n\n\ndef test_cap():\n    assert len(run_case(\"many\")[0]) == 5\n    assert len(run_case(\"many\", limit=2)[0]) == 2\n\n\n@pytest.mark.parametrize(\"case,category,status\", [\n    (\"failure\", \"transient_http\", 503), (\"invalid-url\", \"invalid_url\", 200),\n    (\"malformed\", \"invalid_results\", 200),\n])\ndef test_classified_errors(case, category, status):\n    with pytest.raises(ClientError) as error:\n        run_case(case)\n    assert error.value.category == category\n    assert [a.status for a in error.value.trace] == [status]\n\n\n@pytest.mark.parametrize(\"url\", [\"file:///x\", \"/relative\", \"https://\",\n                                  \"https://user:password@example.com\", \"https://a.com:xyz\",\n                                  \"https://a.com/a b\", \"https://a.com\\\\b\"])\ndef test_invalid_urls(url):\n    with pytest.raises(ValueError, match=\"invalid_url\"):\n        validate_url(url)\n\n\ndef test_provider_request_contract():\n    def handler(request):\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        assert request.headers[\"Authorization\"] == \"Bearer test-key\"\n        assert request.headers[\"Accept\"] == \"application/json\"\n        assert json.loads(request.content) == {\n            \"query\": \"vector index\", \"max_results\": 2, \"search_depth\": \"basic\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Check optional provider normalization",
      "path": "tests/test_search.py",
      "blockId": "tests/test_search.py#block14",
      "phase": "06 · Test and verify",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n\n\n@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])\ndef test_invalid_limit(limit):\n    with pytest.raises(ClientError) as error:\n        search(\"vector index\", None, limit)\n    assert error.value.category == \"invalid_limit\" and not error.value.trace\n\n\ndef test_empty():\n    assert run_case(\"empty\")[0] == []\n    assert run_case(query=\"unknown\")[0] == []\n\n\ndef test_cap():\n    assert len(run_case(\"many\")[0]) == 5\n    assert len(run_case(\"many\", limit=2)[0]) == 2\n\n\n@pytest.mark.parametrize(\"case,category,status\", [\n    (\"failure\", \"transient_http\", 503), (\"invalid-url\", \"invalid_url\", 200),\n    (\"malformed\", \"invalid_results\", 200),\n])\ndef test_classified_errors(case, category, status):\n    with pytest.raises(ClientError) as error:\n        run_case(case)\n    assert error.value.category == category\n    assert [a.status for a in error.value.trace] == [status]\n\n\n@pytest.mark.parametrize(\"url\", [\"file:///x\", \"/relative\", \"https://\",\n                                  \"https://user:password@example.com\", \"https://a.com:xyz\",\n                                  \"https://a.com/a b\", \"https://a.com\\\\b\"])\ndef test_invalid_urls(url):\n    with pytest.raises(ValueError, match=\"invalid_url\"):\n        validate_url(url)\n\n\ndef test_provider_request_contract():\n    def handler(request):\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        assert request.headers[\"Authorization\"] == \"Bearer test-key\"\n        assert request.headers[\"Accept\"] == \"application/json\"\n        assert json.loads(request.content) == {\n            \"query\": \"vector index\", \"max_results\": 2, \"search_depth\": \"basic\"}\n        return httpx.Response(200, json={\"results\": [\n            {\"title\": \" A \", \"url\": \"https://example.com/a\", \"content\": \" B \"}]})\n    with tavily_client(\"test-key\", transport=httpx.MockTransport(handler)) as client:\n        hits, trace = search(\"vector index\", HttpSearchProvider(client), 2)\n    assert hits == [SearchHit(\"A\", \"https://example.com/a\", \"B\")]\n    assert trace[0].status == 200\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Script a single service failure",
      "path": "tests/test_search.py",
      "blockId": "tests/test_search.py#block15",
      "phase": "06 · Test and verify",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n\n\n@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])\ndef test_invalid_limit(limit):\n    with pytest.raises(ClientError) as error:\n        search(\"vector index\", None, limit)\n    assert error.value.category == \"invalid_limit\" and not error.value.trace\n\n\ndef test_empty():\n    assert run_case(\"empty\")[0] == []\n    assert run_case(query=\"unknown\")[0] == []\n\n\ndef test_cap():\n    assert len(run_case(\"many\")[0]) == 5\n    assert len(run_case(\"many\", limit=2)[0]) == 2\n\n\n@pytest.mark.parametrize(\"case,category,status\", [\n    (\"failure\", \"transient_http\", 503), (\"invalid-url\", \"invalid_url\", 200),\n    (\"malformed\", \"invalid_results\", 200),\n])\ndef test_classified_errors(case, category, status):\n    with pytest.raises(ClientError) as error:\n        run_case(case)\n    assert error.value.category == category\n    assert [a.status for a in error.value.trace] == [status]\n\n\n@pytest.mark.parametrize(\"url\", [\"file:///x\", \"/relative\", \"https://\",\n                                  \"https://user:password@example.com\", \"https://a.com:xyz\",\n                                  \"https://a.com/a b\", \"https://a.com\\\\b\"])\ndef test_invalid_urls(url):\n    with pytest.raises(ValueError, match=\"invalid_url\"):\n        validate_url(url)\n\n\ndef test_provider_request_contract():\n    def handler(request):\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        assert request.headers[\"Authorization\"] == \"Bearer test-key\"\n        assert request.headers[\"Accept\"] == \"application/json\"\n        assert json.loads(request.content) == {\n            \"query\": \"vector index\", \"max_results\": 2, \"search_depth\": \"basic\"}\n        return httpx.Response(200, json={\"results\": [\n            {\"title\": \" A \", \"url\": \"https://example.com/a\", \"content\": \" B \"}]})\n    with tavily_client(\"test-key\", transport=httpx.MockTransport(handler)) as client:\n        hits, trace = search(\"vector index\", HttpSearchProvider(client), 2)\n    assert hits == [SearchHit(\"A\", \"https://example.com/a\", \"B\")]\n    assert trace[0].status == 200\n\n\ndef test_no_retry_or_fallback():\n    calls = []\n    def handler(request):\n        calls.append(request)\n        return httpx.Response(503, json={\"error\": \"test-key\"})\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Verify no retry and sanitized error",
      "path": "tests/test_search.py",
      "blockId": "tests/test_search.py#block16",
      "phase": "06 · Test and verify",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n\n\n@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])\ndef test_invalid_limit(limit):\n    with pytest.raises(ClientError) as error:\n        search(\"vector index\", None, limit)\n    assert error.value.category == \"invalid_limit\" and not error.value.trace\n\n\ndef test_empty():\n    assert run_case(\"empty\")[0] == []\n    assert run_case(query=\"unknown\")[0] == []\n\n\ndef test_cap():\n    assert len(run_case(\"many\")[0]) == 5\n    assert len(run_case(\"many\", limit=2)[0]) == 2\n\n\n@pytest.mark.parametrize(\"case,category,status\", [\n    (\"failure\", \"transient_http\", 503), (\"invalid-url\", \"invalid_url\", 200),\n    (\"malformed\", \"invalid_results\", 200),\n])\ndef test_classified_errors(case, category, status):\n    with pytest.raises(ClientError) as error:\n        run_case(case)\n    assert error.value.category == category\n    assert [a.status for a in error.value.trace] == [status]\n\n\n@pytest.mark.parametrize(\"url\", [\"file:///x\", \"/relative\", \"https://\",\n                                  \"https://user:password@example.com\", \"https://a.com:xyz\",\n                                  \"https://a.com/a b\", \"https://a.com\\\\b\"])\ndef test_invalid_urls(url):\n    with pytest.raises(ValueError, match=\"invalid_url\"):\n        validate_url(url)\n\n\ndef test_provider_request_contract():\n    def handler(request):\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        assert request.headers[\"Authorization\"] == \"Bearer test-key\"\n        assert request.headers[\"Accept\"] == \"application/json\"\n        assert json.loads(request.content) == {\n            \"query\": \"vector index\", \"max_results\": 2, \"search_depth\": \"basic\"}\n        return httpx.Response(200, json={\"results\": [\n            {\"title\": \" A \", \"url\": \"https://example.com/a\", \"content\": \" B \"}]})\n    with tavily_client(\"test-key\", transport=httpx.MockTransport(handler)) as client:\n        hits, trace = search(\"vector index\", HttpSearchProvider(client), 2)\n    assert hits == [SearchHit(\"A\", \"https://example.com/a\", \"B\")]\n    assert trace[0].status == 200\n\n\ndef test_no_retry_or_fallback():\n    calls = []\n    def handler(request):\n        calls.append(request)\n        return httpx.Response(503, json={\"error\": \"test-key\"})\n    with tavily_client(\"test-key\", transport=httpx.MockTransport(handler)) as client:\n        with pytest.raises(ClientError) as error:\n            search(\"vector index\", HttpSearchProvider(client))\n    assert len(calls) == 1 and error.value.category == \"transient_http\"\n    assert \"test-key\" not in str(error.value)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Verify key requirements and the fake default",
      "path": "tests/test_search.py",
      "blockId": "tests/test_search.py#block17",
      "phase": "06 · Test and verify",
      "snapshot": "import json\n\nimport httpx\nimport pytest\nfrom http_json_client.client import ClientError\n\nfrom web_search_tool.cli import main\nfrom web_search_tool.providers import HttpSearchProvider, fake_client, tavily_client\nfrom web_search_tool.search import SearchHit, search, validate_url\n\n\ndef run_case(case=\"ok\", query=\"vector index\", limit=5):\n    with fake_client(case) as client:\n        return search(query, HttpSearchProvider(client), limit)\n\n\ndef test_normalized_hits():\n    hits, trace = run_case(query=\" vector index \")\n    assert hits == [\n        SearchHit(\"Vector index overview\", \"https://docs.example/vector-index\",\n                  \"Fixture: an index organizes vectors for similarity search.\"),\n        SearchHit(\"Nearest neighbors\", \"https://research.example/nearest-neighbors\",\n                  \"Fixture: nearest-neighbor search retrieves similar vectors.\"),\n    ]\n    assert [(a.method, a.status, a.outcome) for a in trace] == [(\"POST\", 200, \"success\")]\n\n\n@pytest.mark.parametrize(\"query\", [\"\", \"  \", \"x\" * 401, None])\ndef test_invalid_query(query):\n    with pytest.raises(ClientError) as error:\n        search(query, None)\n    assert error.value.category == \"invalid_query\" and not error.value.trace\n\n\n@pytest.mark.parametrize(\"limit\", [0, 6, True, 2.5])\ndef test_invalid_limit(limit):\n    with pytest.raises(ClientError) as error:\n        search(\"vector index\", None, limit)\n    assert error.value.category == \"invalid_limit\" and not error.value.trace\n\n\ndef test_empty():\n    assert run_case(\"empty\")[0] == []\n    assert run_case(query=\"unknown\")[0] == []\n\n\ndef test_cap():\n    assert len(run_case(\"many\")[0]) == 5\n    assert len(run_case(\"many\", limit=2)[0]) == 2\n\n\n@pytest.mark.parametrize(\"case,category,status\", [\n    (\"failure\", \"transient_http\", 503), (\"invalid-url\", \"invalid_url\", 200),\n    (\"malformed\", \"invalid_results\", 200),\n])\ndef test_classified_errors(case, category, status):\n    with pytest.raises(ClientError) as error:\n        run_case(case)\n    assert error.value.category == category\n    assert [a.status for a in error.value.trace] == [status]\n\n\n@pytest.mark.parametrize(\"url\", [\"file:///x\", \"/relative\", \"https://\",\n                                  \"https://user:password@example.com\", \"https://a.com:xyz\",\n                                  \"https://a.com/a b\", \"https://a.com\\\\b\"])\ndef test_invalid_urls(url):\n    with pytest.raises(ValueError, match=\"invalid_url\"):\n        validate_url(url)\n\n\ndef test_provider_request_contract():\n    def handler(request):\n        assert str(request.url) == \"https://api.tavily.com/search\"\n        assert request.method == \"POST\"\n        assert request.headers[\"Authorization\"] == \"Bearer test-key\"\n        assert request.headers[\"Accept\"] == \"application/json\"\n        assert json.loads(request.content) == {\n            \"query\": \"vector index\", \"max_results\": 2, \"search_depth\": \"basic\"}\n        return httpx.Response(200, json={\"results\": [\n            {\"title\": \" A \", \"url\": \"https://example.com/a\", \"content\": \" B \"}]})\n    with tavily_client(\"test-key\", transport=httpx.MockTransport(handler)) as client:\n        hits, trace = search(\"vector index\", HttpSearchProvider(client), 2)\n    assert hits == [SearchHit(\"A\", \"https://example.com/a\", \"B\")]\n    assert trace[0].status == 200\n\n\ndef test_no_retry_or_fallback():\n    calls = []\n    def handler(request):\n        calls.append(request)\n        return httpx.Response(503, json={\"error\": \"test-key\"})\n    with tavily_client(\"test-key\", transport=httpx.MockTransport(handler)) as client:\n        with pytest.raises(ClientError) as error:\n            search(\"vector index\", HttpSearchProvider(client))\n    assert len(calls) == 1 and error.value.category == \"transient_http\"\n    assert \"test-key\" not in str(error.value)\n\n\ndef test_missing_key_and_fake_default(monkeypatch, capsys):\n    monkeypatch.delenv(\"TAVILY_API_KEY\", raising=False)\n    assert main([\"--provider\", \"tavily\"]) == 1\n    assert json.loads(capsys.readouterr().err)[\"error\"] == \"missing_or_invalid_key\"\n    monkeypatch.setenv(\"TAVILY_API_KEY\", \"test-key\")\n    assert main([]) == 0\n    output = capsys.readouterr().out\n    assert json.loads(output)[\"provider\"] == \"fake\" and \"test-key\" not in output\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "setup",
      "title": "Resolve dependencies",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv lock --python 3.12",
      "output": "Verified: resolved 15 packages."
    },
    {
      "id": "step:64",
      "kind": "setup",
      "title": "Install the locked project",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: installed web-search-tool and its pinned dependencies."
    },
    {
      "id": "step:65",
      "kind": "setup",
      "title": "Search the invented sample",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked web-search --query \"vector index\"",
      "output": "{\n  \"provider\": \"fake\",\n  \"results\": [\n    {\n      \"title\": \"Vector index overview\",\n      \"url\": \"https://docs.example/vector-index\",\n      \"snippet\": \"Fixture: an index organizes vectors for similarity search.\"\n    },\n    {\n      \"title\": \"Nearest neighbors\",\n      \"url\": \"https://research.example/nearest-neighbors\",\n      \"snippet\": \"Fixture: nearest-neighbor search retrieves similar vectors.\"\n    }\n  ],\n  \"trace\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.871,\n      \"outcome\": \"success\"\n    }\n  ]\n}\nExit 0\nElapsed milliseconds vary."
    },
    {
      "id": "step:66",
      "kind": "setup",
      "title": "Return an empty search",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked web-search --case empty",
      "output": "{\n  \"provider\": \"fake\",\n  \"results\": [],\n  \"trace\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.671,\n      \"outcome\": \"success\"\n    }\n  ]\n}\nExit 0\nElapsed milliseconds vary."
    },
    {
      "id": "step:67",
      "kind": "setup",
      "title": "Enforce five results",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked web-search --case many",
      "output": "{\n  \"provider\": \"fake\",\n  \"results\": [\n    {\n      \"title\": \"Vector index overview\",\n      \"url\": \"https://docs.example/vector-index\",\n      \"snippet\": \"Fixture: an index organizes vectors for similarity search.\"\n    },\n    {\n      \"title\": \"Nearest neighbors\",\n      \"url\": \"https://research.example/nearest-neighbors\",\n      \"snippet\": \"Fixture: nearest-neighbor search retrieves similar vectors.\"\n    },\n    {\n      \"title\": \"Fixture hit 3\",\n      \"url\": \"https://docs.example/hit-3\",\n      \"snippet\": \"Fixture: additional result.\"\n    },\n    {\n      \"title\": \"Fixture hit 4\",\n      \"url\": \"https://docs.example/hit-4\",\n      \"snippet\": \"Fixture: additional result.\"\n    },\n    {\n      \"title\": \"Fixture hit 5\",\n      \"url\": \"https://docs.example/hit-5\",\n      \"snippet\": \"Fixture: additional result.\"\n    }\n  ],\n  \"trace\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.64,\n      \"outcome\": \"success\"\n    }\n  ]\n}\nExit 0\nElapsed milliseconds vary."
    },
    {
      "id": "step:68",
      "kind": "setup",
      "title": "Report unavailable service",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked web-search --case failure",
      "output": "{\n  \"provider\": \"fake\",\n  \"error\": \"transient_http\",\n  \"trace\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 503,\n      \"elapsed_ms\": 0.584,\n      \"outcome\": \"transient_http\"\n    }\n  ]\n}\nExit 1\nElapsed milliseconds vary."
    },
    {
      "id": "step:69",
      "kind": "setup",
      "title": "Reject an unsupported URL",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked web-search --case invalid-url",
      "output": "{\n  \"provider\": \"fake\",\n  \"error\": \"invalid_url\",\n  \"trace\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.831,\n      \"outcome\": \"success\"\n    }\n  ]\n}\nExit 1\nElapsed milliseconds vary."
    },
    {
      "id": "step:70",
      "kind": "setup",
      "title": "Reject malformed search records",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked web-search --case malformed",
      "output": "{\n  \"provider\": \"fake\",\n  \"error\": \"invalid_results\",\n  \"trace\": [\n    {\n      \"method\": \"POST\",\n      \"status\": 200,\n      \"elapsed_ms\": 0.547,\n      \"outcome\": \"success\"\n    }\n  ]\n}\nExit 1\nElapsed milliseconds vary."
    },
    {
      "id": "step:71",
      "kind": "setup",
      "title": "Reject a blank query",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked web-search --query \"\"",
      "output": "{\n  \"provider\": \"fake\",\n  \"error\": \"invalid_query\",\n  \"trace\": []\n}\nExit 1\nElapsed milliseconds vary."
    },
    {
      "id": "step:72",
      "kind": "setup",
      "title": "Execute the automated tests",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "........................ [100%]\n24 passed (duration varies)"
    },
    {
      "id": "step:73",
      "kind": "setup",
      "title": "Inspect the completed source",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "find src/web_search_tool -maxdepth 1 -type f",
      "output": "Expected (order may vary):\nsrc/web_search_tool/__init__.py\nsrc/web_search_tool/search.py\nsrc/web_search_tool/providers.py\nsrc/web_search_tool/cli.py"
    },
    {
      "id": "step:74",
      "kind": "result",
      "title": "Your finished web search tool",
      "path": null,
      "blockId": null,
      "phase": "07 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:75",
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
      "to": "src/web_search_tool/search.py#block2",
      "evidence": "normalize constructs SearchHit records.",
      "from": "src/web_search_tool/search.py#block8"
    },
    {
      "to": "src/web_search_tool/search.py#block5",
      "evidence": "normalize calls validate_url on every selected record.",
      "from": "src/web_search_tool/search.py#block8"
    },
    {
      "to": "src/web_search_tool/search.py#block7",
      "evidence": "search delegates normalization to normalize.",
      "from": "src/web_search_tool/search.py#block10"
    },
    {
      "to": "src/web_search_tool/search.py#block3",
      "evidence": "search accepts an object implementing SearchProvider.",
      "from": "src/web_search_tool/search.py#block9"
    },
    {
      "to": "src/web_search_tool/providers.py#block1",
      "evidence": "fetch invokes the imported request_json function.",
      "from": "src/web_search_tool/providers.py#block8"
    },
    {
      "to": "src/web_search_tool/providers.py#block7",
      "evidence": "fake_client uses make_fixture as its transport.",
      "from": "src/web_search_tool/providers.py#block9"
    },
    {
      "to": "src/web_search_tool/providers.py#block9",
      "evidence": "CLI selects fake_client by default.",
      "from": "src/web_search_tool/cli.py#block4"
    },
    {
      "to": "src/web_search_tool/providers.py#block10",
      "evidence": "CLI selects tavily_client only when explicitly requested.",
      "from": "src/web_search_tool/cli.py#block4"
    },
    {
      "to": "src/web_search_tool/providers.py#block8",
      "evidence": "CLI injects HttpSearchProvider into search.",
      "from": "src/web_search_tool/cli.py#block4"
    },
    {
      "to": "src/web_search_tool/search.py#block9",
      "evidence": "CLI calls the public search interface.",
      "from": "src/web_search_tool/cli.py#block4"
    },
    {
      "to": "src/web_search_tool/search.py#block7",
      "evidence": "Cap test exercises result slicing.",
      "from": "tests/test_search.py#block9"
    },
    {
      "to": "src/web_search_tool/providers.py#block8",
      "evidence": "Test inspects the actual fetch request.",
      "from": "tests/test_search.py#block13"
    },
    {
      "to": "src/web_search_tool/search.py#block5",
      "evidence": "Test calls validate_url and checks its rejection.",
      "from": "tests/test_search.py#block12"
    },
    {
      "to": "src/web_search_tool/providers.py#block8",
      "evidence": "Test observes one call through the shared request function.",
      "from": "tests/test_search.py#block16"
    },
    {
      "to": "src/web_search_tool/cli.py#block4",
      "evidence": "Test invokes CLI provider selection.",
      "from": "tests/test_search.py#block17"
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
