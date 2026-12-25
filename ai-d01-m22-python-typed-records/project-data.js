window.MINI_REPLAY_DATA = {
  "revision": "ai-d01-m22-python-typed-records-1",
  "palette": {
    "Package foundations": "#65c9a8",
    "Define and validate typed records": "#efb675",
    "Load, index and serialize catalogs": "#8aa9ef",
    "Build the local CLI and fixtures": "#d2a1e6",
    "Verify the record contract": "#ffab86"
  },
  "descriptions": {
    "Package foundations": "Reusable locked package setup",
    "Define and validate typed records": "Record types and validation",
    "Load, index and serialize catalogs": "Catalog loading, selection and serialization",
    "Build the local CLI and fixtures": "Local fixture and CLI interface",
    "Verify the record contract": "Real pytest checks and terminal examples"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Application": "#a3d5ef",
    "Fixtures": "#83cbb3",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Pinned package setup",
    "Application": "Record and catalog logic",
    "Fixtures": "Local JSON data",
    "Testing": "Executable contract tests"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Package foundations",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Reuse the pinned build configuration",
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
          "comment": "Reuse the pinned build configuration"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Name the independent package",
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
          "comment": "Name the independent package"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Reuse entry point, source layout and test pin",
          "start": 11,
          "end": 18,
          "highlight": [
            [
              11,
              18
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Reuse entry point, source layout and test pin"
        }
      ]
    },
    "src/source_catalog/__init__.py": {
      "primary": "Package foundations",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/source_catalog/__init__.py#block1",
          "name": "Expose the version",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Package foundations",
          "kind": "type",
          "comment": "Expose the version"
        }
      ]
    },
    "src/source_catalog/records.py": {
      "primary": "Define and validate typed records",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/source_catalog/records.py#block1",
          "name": "Import the standard-library type tools",
          "start": 1,
          "end": 2,
          "highlight": [
            [
              1,
              2
            ]
          ],
          "domain": "Define and validate typed records",
          "kind": "import",
          "comment": "Import the standard-library type tools"
        },
        {
          "id": "src/source_catalog/records.py#block2",
          "name": "Describe the JSON dictionary shape",
          "start": 5,
          "end": 9,
          "highlight": [
            [
              5,
              9
            ]
          ],
          "domain": "Define and validate typed records",
          "kind": "type",
          "comment": "Describe the JSON dictionary shape"
        },
        {
          "id": "src/source_catalog/records.py#block3",
          "name": "Define an immutable typed record",
          "start": 12,
          "end": 17,
          "highlight": [
            [
              12,
              17
            ]
          ],
          "domain": "Define and validate typed records",
          "kind": "type",
          "comment": "Define an immutable typed record"
        },
        {
          "id": "src/source_catalog/records.py#block4",
          "name": "Create a runtime text validator",
          "start": 20,
          "end": 23,
          "highlight": [
            [
              20,
              23
            ]
          ],
          "domain": "Define and validate typed records",
          "kind": "method",
          "comment": "Create a runtime text validator"
        },
        {
          "id": "src/source_catalog/records.py#block5",
          "name": "Check object shape and required keys",
          "start": 26,
          "end": 31,
          "highlight": [
            [
              26,
              31
            ]
          ],
          "domain": "Define and validate typed records",
          "kind": "method",
          "comment": "Check object shape and required keys"
        },
        {
          "id": "src/source_catalog/records.py#block6",
          "name": "Reject unsupported fields",
          "start": 32,
          "end": 34,
          "highlight": [
            [
              32,
              34
            ]
          ],
          "domain": "Define and validate typed records",
          "kind": "method",
          "comment": "Reject unsupported fields"
        },
        {
          "id": "src/source_catalog/records.py#block7",
          "name": "Validate the ID and title",
          "start": 35,
          "end": 38,
          "highlight": [
            [
              35,
              38
            ]
          ],
          "domain": "Define and validate typed records",
          "kind": "method",
          "comment": "Validate the ID and title"
        },
        {
          "id": "src/source_catalog/records.py#block8",
          "name": "Validate and deduplicate tags",
          "start": 39,
          "end": 43,
          "highlight": [
            [
              39,
              43
            ]
          ],
          "domain": "Define and validate typed records",
          "kind": "method",
          "comment": "Validate and deduplicate tags"
        },
        {
          "id": "src/source_catalog/records.py#block9",
          "name": "Keep each tag only once",
          "start": 44,
          "end": 48,
          "highlight": [
            [
              44,
              48
            ]
          ],
          "domain": "Define and validate typed records",
          "kind": "method",
          "comment": "Keep each tag only once"
        },
        {
          "id": "src/source_catalog/records.py#block10",
          "name": "Handle the optional URL and construct the record",
          "start": 49,
          "end": 52,
          "highlight": [
            [
              49,
              52
            ]
          ],
          "domain": "Define and validate typed records",
          "kind": "method",
          "comment": "Handle the optional URL and construct the record"
        },
        {
          "id": "src/source_catalog/records.py#block11",
          "name": "Convert the dataclass to a JSON dictionary",
          "start": 55,
          "end": 61,
          "highlight": [
            [
              55,
              61
            ]
          ],
          "domain": "Define and validate typed records",
          "kind": "method",
          "comment": "Convert the dataclass to a JSON dictionary"
        }
      ]
    },
    "src/source_catalog/catalog.py": {
      "primary": "Load, index and serialize catalogs",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/source_catalog/catalog.py#block1",
          "name": "Import file and JSON helpers",
          "start": 1,
          "end": 4,
          "highlight": [
            [
              1,
              4
            ]
          ],
          "domain": "Load, index and serialize catalogs",
          "kind": "import",
          "comment": "Import file and JSON helpers"
        },
        {
          "id": "src/source_catalog/catalog.py#block2",
          "name": "Build a dictionary index by stable ID",
          "start": 7,
          "end": 13,
          "highlight": [
            [
              7,
              13
            ]
          ],
          "domain": "Load, index and serialize catalogs",
          "kind": "method",
          "comment": "Build a dictionary index by stable ID"
        },
        {
          "id": "src/source_catalog/catalog.py#block3",
          "name": "Convert a JSON collection to typed records",
          "start": 16,
          "end": 22,
          "highlight": [
            [
              16,
              22
            ]
          ],
          "domain": "Load, index and serialize catalogs",
          "kind": "method",
          "comment": "Convert a JSON collection to typed records"
        },
        {
          "id": "src/source_catalog/catalog.py#block4",
          "name": "Report bad records and enforce unique IDs",
          "start": 23,
          "end": 26,
          "highlight": [
            [
              23,
              26
            ]
          ],
          "domain": "Load, index and serialize catalogs",
          "kind": "method",
          "comment": "Report bad records and enforce unique IDs"
        },
        {
          "id": "src/source_catalog/catalog.py#block5",
          "name": "Load JSON with a context manager",
          "start": 29,
          "end": 32,
          "highlight": [
            [
              29,
              32
            ]
          ],
          "domain": "Load, index and serialize catalogs",
          "kind": "method",
          "comment": "Load JSON with a context manager"
        },
        {
          "id": "src/source_catalog/catalog.py#block6",
          "name": "Filter by a tag",
          "start": 35,
          "end": 36,
          "highlight": [
            [
              35,
              36
            ]
          ],
          "domain": "Load, index and serialize catalogs",
          "kind": "method",
          "comment": "Filter by a tag"
        },
        {
          "id": "src/source_catalog/catalog.py#block7",
          "name": "Serialize typed records as JSON text",
          "start": 39,
          "end": 45,
          "highlight": [
            [
              39,
              45
            ]
          ],
          "domain": "Load, index and serialize catalogs",
          "kind": "method",
          "comment": "Serialize typed records as JSON text"
        }
      ]
    },
    "examples/catalog.json": {
      "primary": "Build the local CLI and fixtures",
      "layer": "Fixtures",
      "blocks": [
        {
          "id": "examples/catalog.json#block1",
          "name": "Add the valid catalog objects",
          "start": 1,
          "end": 4,
          "highlight": [
            [
              1,
              4
            ]
          ],
          "domain": "Build the local CLI and fixtures",
          "kind": "config",
          "comment": "Add the valid catalog objects"
        }
      ]
    },
    "examples/invalid.json": {
      "primary": "Build the local CLI and fixtures",
      "layer": "Fixtures",
      "blocks": [
        {
          "id": "examples/invalid.json#block1",
          "name": "Add a record with a missing ID",
          "start": 1,
          "end": 4,
          "highlight": [
            [
              1,
              4
            ]
          ],
          "domain": "Build the local CLI and fixtures",
          "kind": "config",
          "comment": "Add a record with a missing ID"
        }
      ]
    },
    "src/source_catalog/cli.py": {
      "primary": "Build the local CLI and fixtures",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/source_catalog/cli.py#block1",
          "name": "Import CLI and catalog operations",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Build the local CLI and fixtures",
          "kind": "import",
          "comment": "Import CLI and catalog operations"
        },
        {
          "id": "src/source_catalog/cli.py#block2",
          "name": "Declare input and optional output paths",
          "start": 8,
          "end": 14,
          "highlight": [
            [
              8,
              14
            ]
          ],
          "domain": "Build the local CLI and fixtures",
          "kind": "method",
          "comment": "Declare input and optional output paths"
        },
        {
          "id": "src/source_catalog/cli.py#block3",
          "name": "Load and select typed records",
          "start": 15,
          "end": 22,
          "highlight": [
            [
              15,
              22
            ]
          ],
          "domain": "Build the local CLI and fixtures",
          "kind": "method",
          "comment": "Load and select typed records"
        },
        {
          "id": "src/source_catalog/cli.py#block4",
          "name": "Serialize output and report errors",
          "start": 23,
          "end": 30,
          "highlight": [
            [
              23,
              30
            ]
          ],
          "domain": "Build the local CLI and fixtures",
          "kind": "method",
          "comment": "Serialize output and report errors"
        }
      ]
    },
    "tests/test_catalog.py": {
      "primary": "Verify the record contract",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_catalog.py#block1",
          "name": "Import pytest and public functions",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Verify the record contract",
          "kind": "import",
          "comment": "Import pytest and public functions"
        },
        {
          "id": "tests/test_catalog.py#block2",
          "name": "Create an isolated source fixture",
          "start": 10,
          "end": 15,
          "highlight": [
            [
              10,
              15
            ]
          ],
          "domain": "Verify the record contract",
          "kind": "method",
          "comment": "Create an isolated source fixture"
        },
        {
          "id": "tests/test_catalog.py#block3",
          "name": "Test typed normalization and null handling",
          "start": 18,
          "end": 21,
          "highlight": [
            [
              18,
              21
            ]
          ],
          "domain": "Verify the record contract",
          "kind": "method",
          "comment": "Test typed normalization and null handling"
        },
        {
          "id": "tests/test_catalog.py#block4",
          "name": "Test JSON file round trip",
          "start": 24,
          "end": 29,
          "highlight": [
            [
              24,
              29
            ]
          ],
          "domain": "Verify the record contract",
          "kind": "method",
          "comment": "Test JSON file round trip"
        },
        {
          "id": "tests/test_catalog.py#block5",
          "name": "Test dictionary lookup and tag filtering",
          "start": 32,
          "end": 37,
          "highlight": [
            [
              32,
              37
            ]
          ],
          "domain": "Verify the record contract",
          "kind": "method",
          "comment": "Test dictionary lookup and tag filtering"
        },
        {
          "id": "tests/test_catalog.py#block6",
          "name": "Specify malformed record cases",
          "start": 40,
          "end": 44,
          "highlight": [
            [
              40,
              44
            ]
          ],
          "domain": "Verify the record contract",
          "kind": "method",
          "comment": "Specify malformed record cases"
        },
        {
          "id": "tests/test_catalog.py#block7",
          "name": "Add type and unknown-field cases",
          "start": 45,
          "end": 52,
          "highlight": [
            [
              45,
              52
            ]
          ],
          "domain": "Verify the record contract",
          "kind": "method",
          "comment": "Add type and unknown-field cases"
        },
        {
          "id": "tests/test_catalog.py#block8",
          "name": "Run each invalid record assertion",
          "start": 53,
          "end": 53,
          "highlight": [
            [
              53,
              53
            ]
          ],
          "domain": "Verify the record contract",
          "kind": "method",
          "comment": "Run each invalid record assertion"
        },
        {
          "id": "tests/test_catalog.py#block9",
          "name": "Test catalog shape and duplicate IDs",
          "start": 56,
          "end": 60,
          "highlight": [
            [
              56,
              60
            ]
          ],
          "domain": "Verify the record contract",
          "kind": "method",
          "comment": "Test catalog shape and duplicate IDs"
        },
        {
          "id": "tests/test_catalog.py#block10",
          "name": "Test malformed JSON and missing input",
          "start": 63,
          "end": 69,
          "highlight": [
            [
              63,
              69
            ]
          ],
          "domain": "Verify the record contract",
          "kind": "method",
          "comment": "Test malformed JSON and missing input"
        },
        {
          "id": "tests/test_catalog.py#block11",
          "name": "Show why annotations are not validation",
          "start": 72,
          "end": 76,
          "highlight": [
            [
              72,
              76
            ]
          ],
          "domain": "Verify the record contract",
          "kind": "method",
          "comment": "Show why annotations are not validation"
        },
        {
          "id": "tests/test_catalog.py#block12",
          "name": "Test CLI error and protect existing output",
          "start": 79,
          "end": 84,
          "highlight": [
            [
              79,
              84
            ]
          ],
          "domain": "Verify the record contract",
          "kind": "method",
          "comment": "Test CLI error and protect existing output"
        },
        {
          "id": "tests/test_catalog.py#block13",
          "name": "Assert the controlled CLI failure",
          "start": 85,
          "end": 89,
          "highlight": [
            [
              85,
              89
            ]
          ],
          "domain": "Verify the record contract",
          "kind": "method",
          "comment": "Assert the controlled CLI failure"
        },
        {
          "id": "tests/test_catalog.py#block14",
          "name": "Test exclusive output creation",
          "start": 92,
          "end": 97,
          "highlight": [
            [
              92,
              97
            ]
          ],
          "domain": "Verify the record contract",
          "kind": "method",
          "comment": "Test exclusive output creation"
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
        "src/source_catalog/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Define and validate typed records",
      "ids": [
        "src/source_catalog/records.py#block1",
        "src/source_catalog/records.py#block2",
        "src/source_catalog/records.py#block3",
        "src/source_catalog/records.py#block4",
        "src/source_catalog/records.py#block5",
        "src/source_catalog/records.py#block6",
        "src/source_catalog/records.py#block7",
        "src/source_catalog/records.py#block8",
        "src/source_catalog/records.py#block9",
        "src/source_catalog/records.py#block10",
        "src/source_catalog/records.py#block11"
      ]
    },
    {
      "name": "03 · Load, index and serialize catalogs",
      "ids": [
        "src/source_catalog/catalog.py#block1",
        "src/source_catalog/catalog.py#block2",
        "src/source_catalog/catalog.py#block3",
        "src/source_catalog/catalog.py#block4",
        "src/source_catalog/catalog.py#block5",
        "src/source_catalog/catalog.py#block6",
        "src/source_catalog/catalog.py#block7"
      ]
    },
    {
      "name": "04 · Build the local CLI and fixtures",
      "ids": [
        "examples/catalog.json#block1",
        "examples/invalid.json#block1",
        "src/source_catalog/cli.py#block1",
        "src/source_catalog/cli.py#block2",
        "src/source_catalog/cli.py#block3",
        "src/source_catalog/cli.py#block4"
      ]
    },
    {
      "name": "05 · Verify the record contract",
      "ids": [
        "tests/test_catalog.py#block1",
        "tests/test_catalog.py#block2",
        "tests/test_catalog.py#block3",
        "tests/test_catalog.py#block4",
        "tests/test_catalog.py#block5",
        "tests/test_catalog.py#block6",
        "tests/test_catalog.py#block7",
        "tests/test_catalog.py#block8",
        "tests/test_catalog.py#block9",
        "tests/test_catalog.py#block10",
        "tests/test_catalog.py#block11",
        "tests/test_catalog.py#block12",
        "tests/test_catalog.py#block13",
        "tests/test_catalog.py#block14"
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
        "Package foundations",
        "Define and validate typed records",
        "Load, index and serialize catalogs",
        "Build the local CLI and fixtures"
      ]
    ],
    [
      "Verify",
      [
        "Verify the record contract"
      ]
    ]
  ],
  "events": [
    {
      "id": "step:1",
      "kind": "setup",
      "title": "Locate your practice directory",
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
      "title": "Create the catalog project",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p ai-d01-m22-python-typed-records",
      "output": "Expected: new project directory.",
      "root": true
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the catalog directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "cd ai-d01-m22-python-typed-records",
      "output": "Expected: terminal in the new project directory."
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
      "output": "Expected: Python 3.12.x"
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
      "output": "Expected: uv 0.13.15 or compatible."
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Open your editor (optional)",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "code .",
      "output": "Expected: VS Code opens the current project if its launcher is installed."
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create the package folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p src/source_catalog",
      "output": "Expected: src/source_catalog created."
    },
    {
      "id": "step:8",
      "kind": "setup",
      "title": "Create the fixture folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p examples",
      "output": "Expected: examples created."
    },
    {
      "id": "step:9",
      "kind": "setup",
      "title": "Create the tests folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p tests",
      "output": "Expected: tests created."
    },
    {
      "id": "step:10",
      "kind": "setup",
      "title": "Inspect the starter directories",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "ls",
      "output": "Expected: examples  src  tests (order may vary)."
    },
    {
      "id": "file:pyproject.toml",
      "kind": "file",
      "title": "Create the package metadata",
      "path": "pyproject.toml",
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": "",
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created."
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Reuse the pinned build configuration",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block1",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Name the independent package",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"source-catalog\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:14",
      "kind": "block",
      "title": "Reuse entry point, source layout and test pin",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"source-catalog\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n[project.scripts]\nsource-catalog = \"source_catalog.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:15",
      "kind": "setup",
      "title": "Inspect the metadata",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "Expected: source-catalog metadata and pinned pytest dependency as written."
    },
    {
      "id": "file:src/source_catalog/__init__.py",
      "kind": "file",
      "title": "Create the package initializer",
      "path": "src/source_catalog/__init__.py",
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": "",
      "command": "touch src/source_catalog/__init__.py",
      "output": "Expected: empty src/source_catalog/__init__.py created."
    },
    {
      "id": "step:17",
      "kind": "block",
      "title": "Expose the version",
      "path": "src/source_catalog/__init__.py",
      "blockId": "src/source_catalog/__init__.py#block1",
      "phase": "01 · Package foundations",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/source_catalog/records.py",
      "kind": "file",
      "title": "Create the record module",
      "path": "src/source_catalog/records.py",
      "blockId": null,
      "phase": "02 · Define and validate typed records",
      "snapshot": "",
      "command": "touch src/source_catalog/records.py",
      "output": "Expected: empty src/source_catalog/records.py created."
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Import the standard-library type tools",
      "path": "src/source_catalog/records.py",
      "blockId": "src/source_catalog/records.py#block1",
      "phase": "02 · Define and validate typed records",
      "snapshot": "from dataclasses import dataclass\nfrom typing import TypedDict\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Describe the JSON dictionary shape",
      "path": "src/source_catalog/records.py",
      "blockId": "src/source_catalog/records.py#block2",
      "phase": "02 · Define and validate typed records",
      "snapshot": "from dataclasses import dataclass\nfrom typing import TypedDict\n\n\nclass SourceJSON(TypedDict):\n    id: str\n    title: str\n    tags: list[str]\n    url: str | None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Define an immutable typed record",
      "path": "src/source_catalog/records.py",
      "blockId": "src/source_catalog/records.py#block3",
      "phase": "02 · Define and validate typed records",
      "snapshot": "from dataclasses import dataclass\nfrom typing import TypedDict\n\n\nclass SourceJSON(TypedDict):\n    id: str\n    title: str\n    tags: list[str]\n    url: str | None\n\n\n@dataclass(frozen=True)\nclass SourceRecord:\n    id: str\n    title: str\n    tags: tuple[str, ...]\n    url: str | None = None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Create a runtime text validator",
      "path": "src/source_catalog/records.py",
      "blockId": "src/source_catalog/records.py#block4",
      "phase": "02 · Define and validate typed records",
      "snapshot": "from dataclasses import dataclass\nfrom typing import TypedDict\n\n\nclass SourceJSON(TypedDict):\n    id: str\n    title: str\n    tags: list[str]\n    url: str | None\n\n\n@dataclass(frozen=True)\nclass SourceRecord:\n    id: str\n    title: str\n    tags: tuple[str, ...]\n    url: str | None = None\n\n\ndef require_text(value: object, field: str) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(f\"{field} must be nonempty text.\")\n    return value.strip()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Check object shape and required keys",
      "path": "src/source_catalog/records.py",
      "blockId": "src/source_catalog/records.py#block5",
      "phase": "02 · Define and validate typed records",
      "snapshot": "from dataclasses import dataclass\nfrom typing import TypedDict\n\n\nclass SourceJSON(TypedDict):\n    id: str\n    title: str\n    tags: list[str]\n    url: str | None\n\n\n@dataclass(frozen=True)\nclass SourceRecord:\n    id: str\n    title: str\n    tags: tuple[str, ...]\n    url: str | None = None\n\n\ndef require_text(value: object, field: str) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(f\"{field} must be nonempty text.\")\n    return value.strip()\n\n\ndef parse_record(raw: object) -> SourceRecord:\n    if not isinstance(raw, dict):\n        raise ValueError(\"Record must be a JSON object.\")\n    missing = {\"id\", \"title\", \"tags\"} - set(raw)\n    if missing:\n        raise ValueError(f\"Missing required fields: {', '.join(sorted(missing))}.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Reject unsupported fields",
      "path": "src/source_catalog/records.py",
      "blockId": "src/source_catalog/records.py#block6",
      "phase": "02 · Define and validate typed records",
      "snapshot": "from dataclasses import dataclass\nfrom typing import TypedDict\n\n\nclass SourceJSON(TypedDict):\n    id: str\n    title: str\n    tags: list[str]\n    url: str | None\n\n\n@dataclass(frozen=True)\nclass SourceRecord:\n    id: str\n    title: str\n    tags: tuple[str, ...]\n    url: str | None = None\n\n\ndef require_text(value: object, field: str) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(f\"{field} must be nonempty text.\")\n    return value.strip()\n\n\ndef parse_record(raw: object) -> SourceRecord:\n    if not isinstance(raw, dict):\n        raise ValueError(\"Record must be a JSON object.\")\n    missing = {\"id\", \"title\", \"tags\"} - set(raw)\n    if missing:\n        raise ValueError(f\"Missing required fields: {', '.join(sorted(missing))}.\")\n    unknown = set(raw) - {\"id\", \"title\", \"tags\", \"url\"}\n    if unknown:\n        raise ValueError(f\"Unknown fields: {', '.join(sorted(unknown))}.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Validate the ID and title",
      "path": "src/source_catalog/records.py",
      "blockId": "src/source_catalog/records.py#block7",
      "phase": "02 · Define and validate typed records",
      "snapshot": "from dataclasses import dataclass\nfrom typing import TypedDict\n\n\nclass SourceJSON(TypedDict):\n    id: str\n    title: str\n    tags: list[str]\n    url: str | None\n\n\n@dataclass(frozen=True)\nclass SourceRecord:\n    id: str\n    title: str\n    tags: tuple[str, ...]\n    url: str | None = None\n\n\ndef require_text(value: object, field: str) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(f\"{field} must be nonempty text.\")\n    return value.strip()\n\n\ndef parse_record(raw: object) -> SourceRecord:\n    if not isinstance(raw, dict):\n        raise ValueError(\"Record must be a JSON object.\")\n    missing = {\"id\", \"title\", \"tags\"} - set(raw)\n    if missing:\n        raise ValueError(f\"Missing required fields: {', '.join(sorted(missing))}.\")\n    unknown = set(raw) - {\"id\", \"title\", \"tags\", \"url\"}\n    if unknown:\n        raise ValueError(f\"Unknown fields: {', '.join(sorted(unknown))}.\")\n    record_id = require_text(raw[\"id\"], \"id\")\n    if record_id != raw[\"id\"]:\n        raise ValueError(\"id must not have surrounding whitespace.\")\n    title = require_text(raw[\"title\"], \"title\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Validate and deduplicate tags",
      "path": "src/source_catalog/records.py",
      "blockId": "src/source_catalog/records.py#block8",
      "phase": "02 · Define and validate typed records",
      "snapshot": "from dataclasses import dataclass\nfrom typing import TypedDict\n\n\nclass SourceJSON(TypedDict):\n    id: str\n    title: str\n    tags: list[str]\n    url: str | None\n\n\n@dataclass(frozen=True)\nclass SourceRecord:\n    id: str\n    title: str\n    tags: tuple[str, ...]\n    url: str | None = None\n\n\ndef require_text(value: object, field: str) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(f\"{field} must be nonempty text.\")\n    return value.strip()\n\n\ndef parse_record(raw: object) -> SourceRecord:\n    if not isinstance(raw, dict):\n        raise ValueError(\"Record must be a JSON object.\")\n    missing = {\"id\", \"title\", \"tags\"} - set(raw)\n    if missing:\n        raise ValueError(f\"Missing required fields: {', '.join(sorted(missing))}.\")\n    unknown = set(raw) - {\"id\", \"title\", \"tags\", \"url\"}\n    if unknown:\n        raise ValueError(f\"Unknown fields: {', '.join(sorted(unknown))}.\")\n    record_id = require_text(raw[\"id\"], \"id\")\n    if record_id != raw[\"id\"]:\n        raise ValueError(\"id must not have surrounding whitespace.\")\n    title = require_text(raw[\"title\"], \"title\")\n    raw_tags = raw[\"tags\"]\n    if not isinstance(raw_tags, list):\n        raise ValueError(\"tags must be a JSON array.\")\n    seen: set[str] = set()\n    tags: list[str] = []\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Keep each tag only once",
      "path": "src/source_catalog/records.py",
      "blockId": "src/source_catalog/records.py#block9",
      "phase": "02 · Define and validate typed records",
      "snapshot": "from dataclasses import dataclass\nfrom typing import TypedDict\n\n\nclass SourceJSON(TypedDict):\n    id: str\n    title: str\n    tags: list[str]\n    url: str | None\n\n\n@dataclass(frozen=True)\nclass SourceRecord:\n    id: str\n    title: str\n    tags: tuple[str, ...]\n    url: str | None = None\n\n\ndef require_text(value: object, field: str) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(f\"{field} must be nonempty text.\")\n    return value.strip()\n\n\ndef parse_record(raw: object) -> SourceRecord:\n    if not isinstance(raw, dict):\n        raise ValueError(\"Record must be a JSON object.\")\n    missing = {\"id\", \"title\", \"tags\"} - set(raw)\n    if missing:\n        raise ValueError(f\"Missing required fields: {', '.join(sorted(missing))}.\")\n    unknown = set(raw) - {\"id\", \"title\", \"tags\", \"url\"}\n    if unknown:\n        raise ValueError(f\"Unknown fields: {', '.join(sorted(unknown))}.\")\n    record_id = require_text(raw[\"id\"], \"id\")\n    if record_id != raw[\"id\"]:\n        raise ValueError(\"id must not have surrounding whitespace.\")\n    title = require_text(raw[\"title\"], \"title\")\n    raw_tags = raw[\"tags\"]\n    if not isinstance(raw_tags, list):\n        raise ValueError(\"tags must be a JSON array.\")\n    seen: set[str] = set()\n    tags: list[str] = []\n    for value in raw_tags:\n        tag = require_text(value, \"tag\")\n        if tag not in seen:\n            seen.add(tag)\n            tags.append(tag)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Handle the optional URL and construct the record",
      "path": "src/source_catalog/records.py",
      "blockId": "src/source_catalog/records.py#block10",
      "phase": "02 · Define and validate typed records",
      "snapshot": "from dataclasses import dataclass\nfrom typing import TypedDict\n\n\nclass SourceJSON(TypedDict):\n    id: str\n    title: str\n    tags: list[str]\n    url: str | None\n\n\n@dataclass(frozen=True)\nclass SourceRecord:\n    id: str\n    title: str\n    tags: tuple[str, ...]\n    url: str | None = None\n\n\ndef require_text(value: object, field: str) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(f\"{field} must be nonempty text.\")\n    return value.strip()\n\n\ndef parse_record(raw: object) -> SourceRecord:\n    if not isinstance(raw, dict):\n        raise ValueError(\"Record must be a JSON object.\")\n    missing = {\"id\", \"title\", \"tags\"} - set(raw)\n    if missing:\n        raise ValueError(f\"Missing required fields: {', '.join(sorted(missing))}.\")\n    unknown = set(raw) - {\"id\", \"title\", \"tags\", \"url\"}\n    if unknown:\n        raise ValueError(f\"Unknown fields: {', '.join(sorted(unknown))}.\")\n    record_id = require_text(raw[\"id\"], \"id\")\n    if record_id != raw[\"id\"]:\n        raise ValueError(\"id must not have surrounding whitespace.\")\n    title = require_text(raw[\"title\"], \"title\")\n    raw_tags = raw[\"tags\"]\n    if not isinstance(raw_tags, list):\n        raise ValueError(\"tags must be a JSON array.\")\n    seen: set[str] = set()\n    tags: list[str] = []\n    for value in raw_tags:\n        tag = require_text(value, \"tag\")\n        if tag not in seen:\n            seen.add(tag)\n            tags.append(tag)\n    url = raw.get(\"url\")\n    if url is not None:\n        url = require_text(url, \"url\")\n    return SourceRecord(record_id, title, tuple(tags), url)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Convert the dataclass to a JSON dictionary",
      "path": "src/source_catalog/records.py",
      "blockId": "src/source_catalog/records.py#block11",
      "phase": "02 · Define and validate typed records",
      "snapshot": "from dataclasses import dataclass\nfrom typing import TypedDict\n\n\nclass SourceJSON(TypedDict):\n    id: str\n    title: str\n    tags: list[str]\n    url: str | None\n\n\n@dataclass(frozen=True)\nclass SourceRecord:\n    id: str\n    title: str\n    tags: tuple[str, ...]\n    url: str | None = None\n\n\ndef require_text(value: object, field: str) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(f\"{field} must be nonempty text.\")\n    return value.strip()\n\n\ndef parse_record(raw: object) -> SourceRecord:\n    if not isinstance(raw, dict):\n        raise ValueError(\"Record must be a JSON object.\")\n    missing = {\"id\", \"title\", \"tags\"} - set(raw)\n    if missing:\n        raise ValueError(f\"Missing required fields: {', '.join(sorted(missing))}.\")\n    unknown = set(raw) - {\"id\", \"title\", \"tags\", \"url\"}\n    if unknown:\n        raise ValueError(f\"Unknown fields: {', '.join(sorted(unknown))}.\")\n    record_id = require_text(raw[\"id\"], \"id\")\n    if record_id != raw[\"id\"]:\n        raise ValueError(\"id must not have surrounding whitespace.\")\n    title = require_text(raw[\"title\"], \"title\")\n    raw_tags = raw[\"tags\"]\n    if not isinstance(raw_tags, list):\n        raise ValueError(\"tags must be a JSON array.\")\n    seen: set[str] = set()\n    tags: list[str] = []\n    for value in raw_tags:\n        tag = require_text(value, \"tag\")\n        if tag not in seen:\n            seen.add(tag)\n            tags.append(tag)\n    url = raw.get(\"url\")\n    if url is not None:\n        url = require_text(url, \"url\")\n    return SourceRecord(record_id, title, tuple(tags), url)\n\n\ndef to_json(record: SourceRecord) -> SourceJSON:\n    return {\n        \"id\": record.id,\n        \"title\": record.title,\n        \"tags\": list(record.tags),\n        \"url\": record.url,\n    }\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/source_catalog/catalog.py",
      "kind": "file",
      "title": "Create the catalog module",
      "path": "src/source_catalog/catalog.py",
      "blockId": null,
      "phase": "03 · Load, index and serialize catalogs",
      "snapshot": "",
      "command": "touch src/source_catalog/catalog.py",
      "output": "Expected: empty src/source_catalog/catalog.py created."
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Import file and JSON helpers",
      "path": "src/source_catalog/catalog.py",
      "blockId": "src/source_catalog/catalog.py#block1",
      "phase": "03 · Load, index and serialize catalogs",
      "snapshot": "import json\nfrom pathlib import Path\n\nfrom .records import SourceRecord, parse_record, to_json\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Build a dictionary index by stable ID",
      "path": "src/source_catalog/catalog.py",
      "blockId": "src/source_catalog/catalog.py#block2",
      "phase": "03 · Load, index and serialize catalogs",
      "snapshot": "import json\nfrom pathlib import Path\n\nfrom .records import SourceRecord, parse_record, to_json\n\n\ndef index_by_id(records: list[SourceRecord]) -> dict[str, SourceRecord]:\n    index: dict[str, SourceRecord] = {}\n    for record in records:\n        if record.id in index:\n            raise ValueError(f\"Duplicate id: {record.id}.\")\n        index[record.id] = record\n    return index\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Convert a JSON collection to typed records",
      "path": "src/source_catalog/catalog.py",
      "blockId": "src/source_catalog/catalog.py#block3",
      "phase": "03 · Load, index and serialize catalogs",
      "snapshot": "import json\nfrom pathlib import Path\n\nfrom .records import SourceRecord, parse_record, to_json\n\n\ndef index_by_id(records: list[SourceRecord]) -> dict[str, SourceRecord]:\n    index: dict[str, SourceRecord] = {}\n    for record in records:\n        if record.id in index:\n            raise ValueError(f\"Duplicate id: {record.id}.\")\n        index[record.id] = record\n    return index\n\n\ndef parse_catalog(raw: object) -> list[SourceRecord]:\n    if not isinstance(raw, list):\n        raise ValueError(\"Catalog must be a JSON array.\")\n    records: list[SourceRecord] = []\n    for number, item in enumerate(raw, start=1):\n        try:\n            records.append(parse_record(item))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Report bad records and enforce unique IDs",
      "path": "src/source_catalog/catalog.py",
      "blockId": "src/source_catalog/catalog.py#block4",
      "phase": "03 · Load, index and serialize catalogs",
      "snapshot": "import json\nfrom pathlib import Path\n\nfrom .records import SourceRecord, parse_record, to_json\n\n\ndef index_by_id(records: list[SourceRecord]) -> dict[str, SourceRecord]:\n    index: dict[str, SourceRecord] = {}\n    for record in records:\n        if record.id in index:\n            raise ValueError(f\"Duplicate id: {record.id}.\")\n        index[record.id] = record\n    return index\n\n\ndef parse_catalog(raw: object) -> list[SourceRecord]:\n    if not isinstance(raw, list):\n        raise ValueError(\"Catalog must be a JSON array.\")\n    records: list[SourceRecord] = []\n    for number, item in enumerate(raw, start=1):\n        try:\n            records.append(parse_record(item))\n        except ValueError as error:\n            raise ValueError(f\"Record {number}: {error}\") from error\n    index_by_id(records)\n    return records\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Load JSON with a context manager",
      "path": "src/source_catalog/catalog.py",
      "blockId": "src/source_catalog/catalog.py#block5",
      "phase": "03 · Load, index and serialize catalogs",
      "snapshot": "import json\nfrom pathlib import Path\n\nfrom .records import SourceRecord, parse_record, to_json\n\n\ndef index_by_id(records: list[SourceRecord]) -> dict[str, SourceRecord]:\n    index: dict[str, SourceRecord] = {}\n    for record in records:\n        if record.id in index:\n            raise ValueError(f\"Duplicate id: {record.id}.\")\n        index[record.id] = record\n    return index\n\n\ndef parse_catalog(raw: object) -> list[SourceRecord]:\n    if not isinstance(raw, list):\n        raise ValueError(\"Catalog must be a JSON array.\")\n    records: list[SourceRecord] = []\n    for number, item in enumerate(raw, start=1):\n        try:\n            records.append(parse_record(item))\n        except ValueError as error:\n            raise ValueError(f\"Record {number}: {error}\") from error\n    index_by_id(records)\n    return records\n\n\ndef load_catalog(path: Path) -> list[SourceRecord]:\n    with path.open(encoding=\"utf-8\") as handle:\n        raw = json.load(handle)\n    return parse_catalog(raw)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Filter by a tag",
      "path": "src/source_catalog/catalog.py",
      "blockId": "src/source_catalog/catalog.py#block6",
      "phase": "03 · Load, index and serialize catalogs",
      "snapshot": "import json\nfrom pathlib import Path\n\nfrom .records import SourceRecord, parse_record, to_json\n\n\ndef index_by_id(records: list[SourceRecord]) -> dict[str, SourceRecord]:\n    index: dict[str, SourceRecord] = {}\n    for record in records:\n        if record.id in index:\n            raise ValueError(f\"Duplicate id: {record.id}.\")\n        index[record.id] = record\n    return index\n\n\ndef parse_catalog(raw: object) -> list[SourceRecord]:\n    if not isinstance(raw, list):\n        raise ValueError(\"Catalog must be a JSON array.\")\n    records: list[SourceRecord] = []\n    for number, item in enumerate(raw, start=1):\n        try:\n            records.append(parse_record(item))\n        except ValueError as error:\n            raise ValueError(f\"Record {number}: {error}\") from error\n    index_by_id(records)\n    return records\n\n\ndef load_catalog(path: Path) -> list[SourceRecord]:\n    with path.open(encoding=\"utf-8\") as handle:\n        raw = json.load(handle)\n    return parse_catalog(raw)\n\n\ndef filter_by_tag(records: list[SourceRecord], tag: str) -> list[SourceRecord]:\n    return [record for record in records if tag in record.tags]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Serialize typed records as JSON text",
      "path": "src/source_catalog/catalog.py",
      "blockId": "src/source_catalog/catalog.py#block7",
      "phase": "03 · Load, index and serialize catalogs",
      "snapshot": "import json\nfrom pathlib import Path\n\nfrom .records import SourceRecord, parse_record, to_json\n\n\ndef index_by_id(records: list[SourceRecord]) -> dict[str, SourceRecord]:\n    index: dict[str, SourceRecord] = {}\n    for record in records:\n        if record.id in index:\n            raise ValueError(f\"Duplicate id: {record.id}.\")\n        index[record.id] = record\n    return index\n\n\ndef parse_catalog(raw: object) -> list[SourceRecord]:\n    if not isinstance(raw, list):\n        raise ValueError(\"Catalog must be a JSON array.\")\n    records: list[SourceRecord] = []\n    for number, item in enumerate(raw, start=1):\n        try:\n            records.append(parse_record(item))\n        except ValueError as error:\n            raise ValueError(f\"Record {number}: {error}\") from error\n    index_by_id(records)\n    return records\n\n\ndef load_catalog(path: Path) -> list[SourceRecord]:\n    with path.open(encoding=\"utf-8\") as handle:\n        raw = json.load(handle)\n    return parse_catalog(raw)\n\n\ndef filter_by_tag(records: list[SourceRecord], tag: str) -> list[SourceRecord]:\n    return [record for record in records if tag in record.tags]\n\n\ndef dump_catalog(records: list[SourceRecord]) -> str:\n    return json.dumps([to_json(record) for record in records], ensure_ascii=False, indent=2)\n\n\ndef write_catalog(path: Path, text: str) -> None:\n    with path.open(\"x\", encoding=\"utf-8\") as handle:\n        handle.write(text + \"\\n\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:examples/catalog.json",
      "kind": "file",
      "title": "Create the valid JSON fixture",
      "path": "examples/catalog.json",
      "blockId": null,
      "phase": "04 · Build the local CLI and fixtures",
      "snapshot": "",
      "command": "touch examples/catalog.json",
      "output": "Expected: empty examples/catalog.json created."
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Add the valid catalog objects",
      "path": "examples/catalog.json",
      "blockId": "examples/catalog.json#block1",
      "phase": "04 · Build the local CLI and fixtures",
      "snapshot": "[\n  {\"id\": \"E1\", \"title\": \"Intro\", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": null},\n  {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"], \"url\": \"https://example.org/python\"}\n]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:examples/invalid.json",
      "kind": "file",
      "title": "Create the invalid JSON fixture",
      "path": "examples/invalid.json",
      "blockId": null,
      "phase": "04 · Build the local CLI and fixtures",
      "snapshot": "",
      "command": "touch examples/invalid.json",
      "output": "Expected: empty examples/invalid.json created."
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Add a record with a missing ID",
      "path": "examples/invalid.json",
      "blockId": "examples/invalid.json#block1",
      "phase": "04 · Build the local CLI and fixtures",
      "snapshot": "[\n  {\"id\": \"E1\", \"title\": \"Intro\", \"tags\": [\"AI\", \"AI\"]},\n  {\"title\": \"Missing identifier\", \"tags\": [\"AI\"]}\n]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/source_catalog/cli.py",
      "kind": "file",
      "title": "Create the command-line module",
      "path": "src/source_catalog/cli.py",
      "blockId": null,
      "phase": "04 · Build the local CLI and fixtures",
      "snapshot": "",
      "command": "touch src/source_catalog/cli.py",
      "output": "Expected: empty src/source_catalog/cli.py created."
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Import CLI and catalog operations",
      "path": "src/source_catalog/cli.py",
      "blockId": "src/source_catalog/cli.py#block1",
      "phase": "04 · Build the local CLI and fixtures",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom .catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, write_catalog\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Declare input and optional output paths",
      "path": "src/source_catalog/cli.py",
      "blockId": "src/source_catalog/cli.py#block2",
      "phase": "04 · Build the local CLI and fixtures",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom .catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, write_catalog\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Inspect local source records.\")\n    parser.add_argument(\"input\", type=Path)\n    parser.add_argument(\"--output\", type=Path)\n    selectors = parser.add_mutually_exclusive_group()\n    selectors.add_argument(\"--tag\")\n    selectors.add_argument(\"--id\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Load and select typed records",
      "path": "src/source_catalog/cli.py",
      "blockId": "src/source_catalog/cli.py#block3",
      "phase": "04 · Build the local CLI and fixtures",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom .catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, write_catalog\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Inspect local source records.\")\n    parser.add_argument(\"input\", type=Path)\n    parser.add_argument(\"--output\", type=Path)\n    selectors = parser.add_mutually_exclusive_group()\n    selectors.add_argument(\"--tag\")\n    selectors.add_argument(\"--id\")\n    args = parser.parse_args()\n    try:\n        records = load_catalog(args.input)\n        if args.tag is not None:\n            records = filter_by_tag(records, args.tag)\n        elif args.id is not None:\n            record = index_by_id(records).get(args.id)\n            records = [] if record is None else [record]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Serialize output and report errors",
      "path": "src/source_catalog/cli.py",
      "blockId": "src/source_catalog/cli.py#block4",
      "phase": "04 · Build the local CLI and fixtures",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom .catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, write_catalog\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Inspect local source records.\")\n    parser.add_argument(\"input\", type=Path)\n    parser.add_argument(\"--output\", type=Path)\n    selectors = parser.add_mutually_exclusive_group()\n    selectors.add_argument(\"--tag\")\n    selectors.add_argument(\"--id\")\n    args = parser.parse_args()\n    try:\n        records = load_catalog(args.input)\n        if args.tag is not None:\n            records = filter_by_tag(records, args.tag)\n        elif args.id is not None:\n            record = index_by_id(records).get(args.id)\n            records = [] if record is None else [record]\n        text = dump_catalog(records)\n        if args.output is not None:\n            write_catalog(args.output, text)\n        print(text)\n        return 0\n    except (OSError, ValueError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:tests/test_catalog.py",
      "kind": "file",
      "title": "Create the catalog test file",
      "path": "tests/test_catalog.py",
      "blockId": null,
      "phase": "05 · Verify the record contract",
      "snapshot": "",
      "command": "touch tests/test_catalog.py",
      "output": "Expected: empty tests/test_catalog.py created."
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Import pytest and public functions",
      "path": "tests/test_catalog.py",
      "blockId": "tests/test_catalog.py#block1",
      "phase": "05 · Verify the record contract",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Create an isolated source fixture",
      "path": "tests/test_catalog.py",
      "blockId": "tests/test_catalog.py#block2",
      "phase": "05 · Verify the record contract",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Test typed normalization and null handling",
      "path": "tests/test_catalog.py",
      "blockId": "tests/test_catalog.py#block3",
      "phase": "05 · Verify the record contract",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Test JSON file round trip",
      "path": "tests/test_catalog.py",
      "blockId": "tests/test_catalog.py#block4",
      "phase": "05 · Verify the record contract",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n\n\ndef test_file_round_trip(raw_records, tmp_path):\n    records = parse_catalog(raw_records)\n    path = tmp_path / \"normalized.json\"\n    write_catalog(path, dump_catalog(records))\n    assert load_catalog(path) == records\n    assert json.loads(path.read_text()) == [to_json(record) for record in records]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Test dictionary lookup and tag filtering",
      "path": "tests/test_catalog.py",
      "blockId": "tests/test_catalog.py#block5",
      "phase": "05 · Verify the record contract",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n\n\ndef test_file_round_trip(raw_records, tmp_path):\n    records = parse_catalog(raw_records)\n    path = tmp_path / \"normalized.json\"\n    write_catalog(path, dump_catalog(records))\n    assert load_catalog(path) == records\n    assert json.loads(path.read_text()) == [to_json(record) for record in records]\n\n\ndef test_lookup_and_filter(raw_records):\n    records = parse_catalog(raw_records)\n    assert index_by_id(records)[\"E2\"] == records[1]\n    assert index_by_id(records).get(\"E9\") is None\n    assert filter_by_tag(records, \"AI\") == [records[0]]\n    assert filter_by_tag(records, \"missing\") == []\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Specify malformed record cases",
      "path": "tests/test_catalog.py",
      "blockId": "tests/test_catalog.py#block6",
      "phase": "05 · Verify the record contract",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n\n\ndef test_file_round_trip(raw_records, tmp_path):\n    records = parse_catalog(raw_records)\n    path = tmp_path / \"normalized.json\"\n    write_catalog(path, dump_catalog(records))\n    assert load_catalog(path) == records\n    assert json.loads(path.read_text()) == [to_json(record) for record in records]\n\n\ndef test_lookup_and_filter(raw_records):\n    records = parse_catalog(raw_records)\n    assert index_by_id(records)[\"E2\"] == records[1]\n    assert index_by_id(records).get(\"E9\") is None\n    assert filter_by_tag(records, \"AI\") == [records[0]]\n    assert filter_by_tag(records, \"missing\") == []\n\n\n@pytest.mark.parametrize(\"raw, message\", [\n    (42, \"JSON object\"),\n    ({\"title\": \"x\", \"tags\": []}, \"Missing required fields: id\"),\n    ({\"id\": 7, \"title\": \"x\", \"tags\": []}, \"id must be nonempty\"),\n    ({\"id\": \" E1 \", \"title\": \"x\", \"tags\": []}, \"surrounding whitespace\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:54",
      "kind": "block",
      "title": "Add type and unknown-field cases",
      "path": "tests/test_catalog.py",
      "blockId": "tests/test_catalog.py#block7",
      "phase": "05 · Verify the record contract",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n\n\ndef test_file_round_trip(raw_records, tmp_path):\n    records = parse_catalog(raw_records)\n    path = tmp_path / \"normalized.json\"\n    write_catalog(path, dump_catalog(records))\n    assert load_catalog(path) == records\n    assert json.loads(path.read_text()) == [to_json(record) for record in records]\n\n\ndef test_lookup_and_filter(raw_records):\n    records = parse_catalog(raw_records)\n    assert index_by_id(records)[\"E2\"] == records[1]\n    assert index_by_id(records).get(\"E9\") is None\n    assert filter_by_tag(records, \"AI\") == [records[0]]\n    assert filter_by_tag(records, \"missing\") == []\n\n\n@pytest.mark.parametrize(\"raw, message\", [\n    (42, \"JSON object\"),\n    ({\"title\": \"x\", \"tags\": []}, \"Missing required fields: id\"),\n    ({\"id\": 7, \"title\": \"x\", \"tags\": []}, \"id must be nonempty\"),\n    ({\"id\": \" E1 \", \"title\": \"x\", \"tags\": []}, \"surrounding whitespace\"),\n    ({\"id\": \"E1\", \"title\": \" \", \"tags\": []}, \"title must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": \"AI\"}, \"JSON array\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [1]}, \"tag must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"url\": False}, \"url must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"extra\": 1}, \"Unknown fields\"),\n])\ndef test_invalid_record(raw, message):\n    with pytest.raises(ValueError, match=message):\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Run each invalid record assertion",
      "path": "tests/test_catalog.py",
      "blockId": "tests/test_catalog.py#block8",
      "phase": "05 · Verify the record contract",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n\n\ndef test_file_round_trip(raw_records, tmp_path):\n    records = parse_catalog(raw_records)\n    path = tmp_path / \"normalized.json\"\n    write_catalog(path, dump_catalog(records))\n    assert load_catalog(path) == records\n    assert json.loads(path.read_text()) == [to_json(record) for record in records]\n\n\ndef test_lookup_and_filter(raw_records):\n    records = parse_catalog(raw_records)\n    assert index_by_id(records)[\"E2\"] == records[1]\n    assert index_by_id(records).get(\"E9\") is None\n    assert filter_by_tag(records, \"AI\") == [records[0]]\n    assert filter_by_tag(records, \"missing\") == []\n\n\n@pytest.mark.parametrize(\"raw, message\", [\n    (42, \"JSON object\"),\n    ({\"title\": \"x\", \"tags\": []}, \"Missing required fields: id\"),\n    ({\"id\": 7, \"title\": \"x\", \"tags\": []}, \"id must be nonempty\"),\n    ({\"id\": \" E1 \", \"title\": \"x\", \"tags\": []}, \"surrounding whitespace\"),\n    ({\"id\": \"E1\", \"title\": \" \", \"tags\": []}, \"title must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": \"AI\"}, \"JSON array\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [1]}, \"tag must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"url\": False}, \"url must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"extra\": 1}, \"Unknown fields\"),\n])\ndef test_invalid_record(raw, message):\n    with pytest.raises(ValueError, match=message):\n        parse_record(raw)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Test catalog shape and duplicate IDs",
      "path": "tests/test_catalog.py",
      "blockId": "tests/test_catalog.py#block9",
      "phase": "05 · Verify the record contract",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n\n\ndef test_file_round_trip(raw_records, tmp_path):\n    records = parse_catalog(raw_records)\n    path = tmp_path / \"normalized.json\"\n    write_catalog(path, dump_catalog(records))\n    assert load_catalog(path) == records\n    assert json.loads(path.read_text()) == [to_json(record) for record in records]\n\n\ndef test_lookup_and_filter(raw_records):\n    records = parse_catalog(raw_records)\n    assert index_by_id(records)[\"E2\"] == records[1]\n    assert index_by_id(records).get(\"E9\") is None\n    assert filter_by_tag(records, \"AI\") == [records[0]]\n    assert filter_by_tag(records, \"missing\") == []\n\n\n@pytest.mark.parametrize(\"raw, message\", [\n    (42, \"JSON object\"),\n    ({\"title\": \"x\", \"tags\": []}, \"Missing required fields: id\"),\n    ({\"id\": 7, \"title\": \"x\", \"tags\": []}, \"id must be nonempty\"),\n    ({\"id\": \" E1 \", \"title\": \"x\", \"tags\": []}, \"surrounding whitespace\"),\n    ({\"id\": \"E1\", \"title\": \" \", \"tags\": []}, \"title must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": \"AI\"}, \"JSON array\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [1]}, \"tag must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"url\": False}, \"url must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"extra\": 1}, \"Unknown fields\"),\n])\ndef test_invalid_record(raw, message):\n    with pytest.raises(ValueError, match=message):\n        parse_record(raw)\n\n\ndef test_catalog_invariants(raw_records):\n    with pytest.raises(ValueError, match=\"JSON array\"):\n        parse_catalog({})\n    with pytest.raises(ValueError, match=\"Duplicate id: E1\"):\n        parse_catalog([raw_records[0], raw_records[0]])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:57",
      "kind": "block",
      "title": "Test malformed JSON and missing input",
      "path": "tests/test_catalog.py",
      "blockId": "tests/test_catalog.py#block10",
      "phase": "05 · Verify the record contract",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n\n\ndef test_file_round_trip(raw_records, tmp_path):\n    records = parse_catalog(raw_records)\n    path = tmp_path / \"normalized.json\"\n    write_catalog(path, dump_catalog(records))\n    assert load_catalog(path) == records\n    assert json.loads(path.read_text()) == [to_json(record) for record in records]\n\n\ndef test_lookup_and_filter(raw_records):\n    records = parse_catalog(raw_records)\n    assert index_by_id(records)[\"E2\"] == records[1]\n    assert index_by_id(records).get(\"E9\") is None\n    assert filter_by_tag(records, \"AI\") == [records[0]]\n    assert filter_by_tag(records, \"missing\") == []\n\n\n@pytest.mark.parametrize(\"raw, message\", [\n    (42, \"JSON object\"),\n    ({\"title\": \"x\", \"tags\": []}, \"Missing required fields: id\"),\n    ({\"id\": 7, \"title\": \"x\", \"tags\": []}, \"id must be nonempty\"),\n    ({\"id\": \" E1 \", \"title\": \"x\", \"tags\": []}, \"surrounding whitespace\"),\n    ({\"id\": \"E1\", \"title\": \" \", \"tags\": []}, \"title must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": \"AI\"}, \"JSON array\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [1]}, \"tag must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"url\": False}, \"url must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"extra\": 1}, \"Unknown fields\"),\n])\ndef test_invalid_record(raw, message):\n    with pytest.raises(ValueError, match=message):\n        parse_record(raw)\n\n\ndef test_catalog_invariants(raw_records):\n    with pytest.raises(ValueError, match=\"JSON array\"):\n        parse_catalog({})\n    with pytest.raises(ValueError, match=\"Duplicate id: E1\"):\n        parse_catalog([raw_records[0], raw_records[0]])\n\n\ndef test_read_errors(tmp_path):\n    malformed = tmp_path / \"malformed.json\"\n    malformed.write_text(\"[{\", encoding=\"utf-8\")\n    with pytest.raises(json.JSONDecodeError):\n        load_catalog(malformed)\n    with pytest.raises(FileNotFoundError):\n        load_catalog(tmp_path / \"missing.json\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Show why annotations are not validation",
      "path": "tests/test_catalog.py",
      "blockId": "tests/test_catalog.py#block11",
      "phase": "05 · Verify the record contract",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n\n\ndef test_file_round_trip(raw_records, tmp_path):\n    records = parse_catalog(raw_records)\n    path = tmp_path / \"normalized.json\"\n    write_catalog(path, dump_catalog(records))\n    assert load_catalog(path) == records\n    assert json.loads(path.read_text()) == [to_json(record) for record in records]\n\n\ndef test_lookup_and_filter(raw_records):\n    records = parse_catalog(raw_records)\n    assert index_by_id(records)[\"E2\"] == records[1]\n    assert index_by_id(records).get(\"E9\") is None\n    assert filter_by_tag(records, \"AI\") == [records[0]]\n    assert filter_by_tag(records, \"missing\") == []\n\n\n@pytest.mark.parametrize(\"raw, message\", [\n    (42, \"JSON object\"),\n    ({\"title\": \"x\", \"tags\": []}, \"Missing required fields: id\"),\n    ({\"id\": 7, \"title\": \"x\", \"tags\": []}, \"id must be nonempty\"),\n    ({\"id\": \" E1 \", \"title\": \"x\", \"tags\": []}, \"surrounding whitespace\"),\n    ({\"id\": \"E1\", \"title\": \" \", \"tags\": []}, \"title must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": \"AI\"}, \"JSON array\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [1]}, \"tag must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"url\": False}, \"url must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"extra\": 1}, \"Unknown fields\"),\n])\ndef test_invalid_record(raw, message):\n    with pytest.raises(ValueError, match=message):\n        parse_record(raw)\n\n\ndef test_catalog_invariants(raw_records):\n    with pytest.raises(ValueError, match=\"JSON array\"):\n        parse_catalog({})\n    with pytest.raises(ValueError, match=\"Duplicate id: E1\"):\n        parse_catalog([raw_records[0], raw_records[0]])\n\n\ndef test_read_errors(tmp_path):\n    malformed = tmp_path / \"malformed.json\"\n    malformed.write_text(\"[{\", encoding=\"utf-8\")\n    with pytest.raises(json.JSONDecodeError):\n        load_catalog(malformed)\n    with pytest.raises(FileNotFoundError):\n        load_catalog(tmp_path / \"missing.json\")\n\n\ndef test_hints_do_not_validate():\n    record = SourceRecord(123, \"Demo\", (), None)\n    assert record.id == 123\n    with pytest.raises(ValueError, match=\"id must be nonempty\"):\n        parse_record({\"id\": 123, \"title\": \"Demo\", \"tags\": []})\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Test CLI error and protect existing output",
      "path": "tests/test_catalog.py",
      "blockId": "tests/test_catalog.py#block12",
      "phase": "05 · Verify the record contract",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n\n\ndef test_file_round_trip(raw_records, tmp_path):\n    records = parse_catalog(raw_records)\n    path = tmp_path / \"normalized.json\"\n    write_catalog(path, dump_catalog(records))\n    assert load_catalog(path) == records\n    assert json.loads(path.read_text()) == [to_json(record) for record in records]\n\n\ndef test_lookup_and_filter(raw_records):\n    records = parse_catalog(raw_records)\n    assert index_by_id(records)[\"E2\"] == records[1]\n    assert index_by_id(records).get(\"E9\") is None\n    assert filter_by_tag(records, \"AI\") == [records[0]]\n    assert filter_by_tag(records, \"missing\") == []\n\n\n@pytest.mark.parametrize(\"raw, message\", [\n    (42, \"JSON object\"),\n    ({\"title\": \"x\", \"tags\": []}, \"Missing required fields: id\"),\n    ({\"id\": 7, \"title\": \"x\", \"tags\": []}, \"id must be nonempty\"),\n    ({\"id\": \" E1 \", \"title\": \"x\", \"tags\": []}, \"surrounding whitespace\"),\n    ({\"id\": \"E1\", \"title\": \" \", \"tags\": []}, \"title must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": \"AI\"}, \"JSON array\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [1]}, \"tag must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"url\": False}, \"url must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"extra\": 1}, \"Unknown fields\"),\n])\ndef test_invalid_record(raw, message):\n    with pytest.raises(ValueError, match=message):\n        parse_record(raw)\n\n\ndef test_catalog_invariants(raw_records):\n    with pytest.raises(ValueError, match=\"JSON array\"):\n        parse_catalog({})\n    with pytest.raises(ValueError, match=\"Duplicate id: E1\"):\n        parse_catalog([raw_records[0], raw_records[0]])\n\n\ndef test_read_errors(tmp_path):\n    malformed = tmp_path / \"malformed.json\"\n    malformed.write_text(\"[{\", encoding=\"utf-8\")\n    with pytest.raises(json.JSONDecodeError):\n        load_catalog(malformed)\n    with pytest.raises(FileNotFoundError):\n        load_catalog(tmp_path / \"missing.json\")\n\n\ndef test_hints_do_not_validate():\n    record = SourceRecord(123, \"Demo\", (), None)\n    assert record.id == 123\n    with pytest.raises(ValueError, match=\"id must be nonempty\"):\n        parse_record({\"id\": 123, \"title\": \"Demo\", \"tags\": []})\n\n\ndef test_cli_failure(tmp_path, monkeypatch, capsys):\n    source = tmp_path / \"invalid.json\"\n    source.write_text('[{\"title\":\"No id\",\"tags\":[]}]', encoding=\"utf-8\")\n    output = tmp_path / \"existing.json\"\n    output.write_text(\"keep me\", encoding=\"utf-8\")\n    monkeypatch.setattr(\"sys.argv\", [\"source-catalog\", str(source), \"--output\", str(output)])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Assert the controlled CLI failure",
      "path": "tests/test_catalog.py",
      "blockId": "tests/test_catalog.py#block13",
      "phase": "05 · Verify the record contract",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n\n\ndef test_file_round_trip(raw_records, tmp_path):\n    records = parse_catalog(raw_records)\n    path = tmp_path / \"normalized.json\"\n    write_catalog(path, dump_catalog(records))\n    assert load_catalog(path) == records\n    assert json.loads(path.read_text()) == [to_json(record) for record in records]\n\n\ndef test_lookup_and_filter(raw_records):\n    records = parse_catalog(raw_records)\n    assert index_by_id(records)[\"E2\"] == records[1]\n    assert index_by_id(records).get(\"E9\") is None\n    assert filter_by_tag(records, \"AI\") == [records[0]]\n    assert filter_by_tag(records, \"missing\") == []\n\n\n@pytest.mark.parametrize(\"raw, message\", [\n    (42, \"JSON object\"),\n    ({\"title\": \"x\", \"tags\": []}, \"Missing required fields: id\"),\n    ({\"id\": 7, \"title\": \"x\", \"tags\": []}, \"id must be nonempty\"),\n    ({\"id\": \" E1 \", \"title\": \"x\", \"tags\": []}, \"surrounding whitespace\"),\n    ({\"id\": \"E1\", \"title\": \" \", \"tags\": []}, \"title must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": \"AI\"}, \"JSON array\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [1]}, \"tag must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"url\": False}, \"url must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"extra\": 1}, \"Unknown fields\"),\n])\ndef test_invalid_record(raw, message):\n    with pytest.raises(ValueError, match=message):\n        parse_record(raw)\n\n\ndef test_catalog_invariants(raw_records):\n    with pytest.raises(ValueError, match=\"JSON array\"):\n        parse_catalog({})\n    with pytest.raises(ValueError, match=\"Duplicate id: E1\"):\n        parse_catalog([raw_records[0], raw_records[0]])\n\n\ndef test_read_errors(tmp_path):\n    malformed = tmp_path / \"malformed.json\"\n    malformed.write_text(\"[{\", encoding=\"utf-8\")\n    with pytest.raises(json.JSONDecodeError):\n        load_catalog(malformed)\n    with pytest.raises(FileNotFoundError):\n        load_catalog(tmp_path / \"missing.json\")\n\n\ndef test_hints_do_not_validate():\n    record = SourceRecord(123, \"Demo\", (), None)\n    assert record.id == 123\n    with pytest.raises(ValueError, match=\"id must be nonempty\"):\n        parse_record({\"id\": 123, \"title\": \"Demo\", \"tags\": []})\n\n\ndef test_cli_failure(tmp_path, monkeypatch, capsys):\n    source = tmp_path / \"invalid.json\"\n    source.write_text('[{\"title\":\"No id\",\"tags\":[]}]', encoding=\"utf-8\")\n    output = tmp_path / \"existing.json\"\n    output.write_text(\"keep me\", encoding=\"utf-8\")\n    monkeypatch.setattr(\"sys.argv\", [\"source-catalog\", str(source), \"--output\", str(output)])\n    assert main() == 1\n    captured = capsys.readouterr()\n    assert captured.out == \"\"\n    assert \"Record 1: Missing required fields: id\" in captured.err\n    assert output.read_text() == \"keep me\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Test exclusive output creation",
      "path": "tests/test_catalog.py",
      "blockId": "tests/test_catalog.py#block14",
      "phase": "05 · Verify the record contract",
      "snapshot": "import json\n\nimport pytest\n\nfrom source_catalog.catalog import dump_catalog, filter_by_tag, index_by_id, load_catalog, parse_catalog, write_catalog\nfrom source_catalog.cli import main\nfrom source_catalog.records import SourceRecord, parse_record, to_json\n\n\n@pytest.fixture\ndef raw_records():\n    return [\n        {\"id\": \"E1\", \"title\": \" Intro \", \"tags\": [\"AI\", \"AI\", \"Research\"], \"url\": None},\n        {\"id\": \"E2\", \"title\": \"Python\", \"tags\": [\"Python\"]},\n    ]\n\n\ndef test_normalization(raw_records):\n    records = parse_catalog(raw_records)\n    assert records[0] == SourceRecord(\"E1\", \"Intro\", (\"AI\", \"Research\"), None)\n    assert to_json(records[1])[\"url\"] is None\n\n\ndef test_file_round_trip(raw_records, tmp_path):\n    records = parse_catalog(raw_records)\n    path = tmp_path / \"normalized.json\"\n    write_catalog(path, dump_catalog(records))\n    assert load_catalog(path) == records\n    assert json.loads(path.read_text()) == [to_json(record) for record in records]\n\n\ndef test_lookup_and_filter(raw_records):\n    records = parse_catalog(raw_records)\n    assert index_by_id(records)[\"E2\"] == records[1]\n    assert index_by_id(records).get(\"E9\") is None\n    assert filter_by_tag(records, \"AI\") == [records[0]]\n    assert filter_by_tag(records, \"missing\") == []\n\n\n@pytest.mark.parametrize(\"raw, message\", [\n    (42, \"JSON object\"),\n    ({\"title\": \"x\", \"tags\": []}, \"Missing required fields: id\"),\n    ({\"id\": 7, \"title\": \"x\", \"tags\": []}, \"id must be nonempty\"),\n    ({\"id\": \" E1 \", \"title\": \"x\", \"tags\": []}, \"surrounding whitespace\"),\n    ({\"id\": \"E1\", \"title\": \" \", \"tags\": []}, \"title must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": \"AI\"}, \"JSON array\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [1]}, \"tag must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"url\": False}, \"url must be nonempty\"),\n    ({\"id\": \"E1\", \"title\": \"x\", \"tags\": [], \"extra\": 1}, \"Unknown fields\"),\n])\ndef test_invalid_record(raw, message):\n    with pytest.raises(ValueError, match=message):\n        parse_record(raw)\n\n\ndef test_catalog_invariants(raw_records):\n    with pytest.raises(ValueError, match=\"JSON array\"):\n        parse_catalog({})\n    with pytest.raises(ValueError, match=\"Duplicate id: E1\"):\n        parse_catalog([raw_records[0], raw_records[0]])\n\n\ndef test_read_errors(tmp_path):\n    malformed = tmp_path / \"malformed.json\"\n    malformed.write_text(\"[{\", encoding=\"utf-8\")\n    with pytest.raises(json.JSONDecodeError):\n        load_catalog(malformed)\n    with pytest.raises(FileNotFoundError):\n        load_catalog(tmp_path / \"missing.json\")\n\n\ndef test_hints_do_not_validate():\n    record = SourceRecord(123, \"Demo\", (), None)\n    assert record.id == 123\n    with pytest.raises(ValueError, match=\"id must be nonempty\"):\n        parse_record({\"id\": 123, \"title\": \"Demo\", \"tags\": []})\n\n\ndef test_cli_failure(tmp_path, monkeypatch, capsys):\n    source = tmp_path / \"invalid.json\"\n    source.write_text('[{\"title\":\"No id\",\"tags\":[]}]', encoding=\"utf-8\")\n    output = tmp_path / \"existing.json\"\n    output.write_text(\"keep me\", encoding=\"utf-8\")\n    monkeypatch.setattr(\"sys.argv\", [\"source-catalog\", str(source), \"--output\", str(output)])\n    assert main() == 1\n    captured = capsys.readouterr()\n    assert captured.out == \"\"\n    assert \"Record 1: Missing required fields: id\" in captured.err\n    assert output.read_text() == \"keep me\"\n\n\ndef test_existing_output_is_not_overwritten(tmp_path):\n    path = tmp_path / \"existing.json\"\n    path.write_text(\"keep me\", encoding=\"utf-8\")\n    with pytest.raises(FileExistsError):\n        write_catalog(path, \"[]\")\n    assert path.read_text() == \"keep me\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "setup",
      "title": "Generate the resolved lockfile",
      "path": null,
      "blockId": null,
      "phase": "05 · Verify the record contract",
      "snapshot": null,
      "command": "uv lock --python 3.12",
      "output": "Expected: uv.lock created."
    },
    {
      "id": "step:63",
      "kind": "setup",
      "title": "Synchronize the isolated project",
      "path": null,
      "blockId": null,
      "phase": "05 · Verify the record contract",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Expected: installed source-catalog and pytest in .venv."
    },
    {
      "id": "step:64",
      "kind": "setup",
      "title": "Observe type hints without validation",
      "path": null,
      "blockId": null,
      "phase": "05 · Verify the record contract",
      "snapshot": null,
      "command": "uv run --locked python -c 'from source_catalog.records import SourceRecord; print(type(SourceRecord(123, \"Demo\", (), None).id).__name__)'",
      "output": "Expected:\nint"
    },
    {
      "id": "step:65",
      "kind": "setup",
      "title": "Inspect the valid catalog",
      "path": null,
      "blockId": null,
      "phase": "05 · Verify the record contract",
      "snapshot": null,
      "command": "uv run --locked source-catalog examples/catalog.json",
      "output": "Expected stdout:\n[\n  {\n    \"id\": \"E1\",\n    \"title\": \"Intro\",\n    \"tags\": [\n      \"AI\",\n      \"Research\"\n    ],\n    \"url\": null\n  },\n  {\n    \"id\": \"E2\",\n    \"title\": \"Python\",\n    \"tags\": [\n      \"Python\"\n    ],\n    \"url\": \"https://example.org/python\"\n  }\n]\nExit 0."
    },
    {
      "id": "step:66",
      "kind": "setup",
      "title": "Filter the catalog by tag",
      "path": null,
      "blockId": null,
      "phase": "05 · Verify the record contract",
      "snapshot": null,
      "command": "uv run --locked source-catalog examples/catalog.json --tag AI",
      "output": "Expected stdout:\n[\n  {\n    \"id\": \"E1\",\n    \"title\": \"Intro\",\n    \"tags\": [\n      \"AI\",\n      \"Research\"\n    ],\n    \"url\": null\n  }\n]\nExit 0."
    },
    {
      "id": "step:67",
      "kind": "setup",
      "title": "Look up one stable ID",
      "path": null,
      "blockId": null,
      "phase": "05 · Verify the record contract",
      "snapshot": null,
      "command": "uv run --locked source-catalog examples/catalog.json --id E2",
      "output": "Expected stdout:\n[\n  {\n    \"id\": \"E2\",\n    \"title\": \"Python\",\n    \"tags\": [\n      \"Python\"\n    ],\n    \"url\": \"https://example.org/python\"\n  }\n]\nExit 0."
    },
    {
      "id": "step:68",
      "kind": "setup",
      "title": "Reject a record with a missing ID",
      "path": null,
      "blockId": null,
      "phase": "05 · Verify the record contract",
      "snapshot": null,
      "command": "uv run --locked source-catalog examples/invalid.json",
      "output": "Expected stderr:\nError: Record 2: Missing required fields: id.\nExit 1."
    },
    {
      "id": "step:69",
      "kind": "setup",
      "title": "Write a new normalized JSON file",
      "path": null,
      "blockId": null,
      "phase": "05 · Verify the record contract",
      "snapshot": null,
      "command": "uv run --locked source-catalog examples/catalog.json --output normalized.json",
      "output": "Expected:\n[\n  {\n    \"id\": \"E1\",\n    \"title\": \"Intro\",\n    \"tags\": [\n      \"AI\",\n      \"Research\"\n    ],\n    \"url\": null\n  },\n  {\n    \"id\": \"E2\",\n    \"title\": \"Python\",\n    \"tags\": [\n      \"Python\"\n    ],\n    \"url\": \"https://example.org/python\"\n  }\n]\nSaved to normalized.json. Exit 0 on first run."
    },
    {
      "id": "step:70",
      "kind": "setup",
      "title": "Read the serialized output",
      "path": null,
      "blockId": null,
      "phase": "05 · Verify the record contract",
      "snapshot": null,
      "command": "cat normalized.json",
      "output": "Expected:\n[\n  {\n    \"id\": \"E1\",\n    \"title\": \"Intro\",\n    \"tags\": [\n      \"AI\",\n      \"Research\"\n    ],\n    \"url\": null\n  },\n  {\n    \"id\": \"E2\",\n    \"title\": \"Python\",\n    \"tags\": [\n      \"Python\"\n    ],\n    \"url\": \"https://example.org/python\"\n  }\n]"
    },
    {
      "id": "step:71",
      "kind": "setup",
      "title": "Run the automated contract tests",
      "path": null,
      "blockId": null,
      "phase": "05 · Verify the record contract",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "Expected: 17 passed."
    },
    {
      "id": "step:72",
      "kind": "setup",
      "title": "Inspect the authored package files",
      "path": null,
      "blockId": null,
      "phase": "05 · Verify the record contract",
      "snapshot": null,
      "command": "find src/source_catalog -maxdepth 1 -type f",
      "output": "Expected: __init__.py, records.py, catalog.py, cli.py (order may vary)."
    },
    {
      "id": "step:73",
      "kind": "result",
      "title": "Your finished typed source catalog",
      "path": null,
      "blockId": null,
      "phase": "06 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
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
      "from": "src/source_catalog/records.py#block5",
      "to": "src/source_catalog/records.py#block3",
      "evidence": "parse_record returns SourceRecord."
    },
    {
      "from": "src/source_catalog/records.py#block7",
      "to": "src/source_catalog/records.py#block4",
      "evidence": "The parser calls require_text for identifier and title."
    },
    {
      "from": "src/source_catalog/records.py#block9",
      "to": "src/source_catalog/records.py#block4",
      "evidence": "Tag validation calls require_text for each list element."
    },
    {
      "from": "src/source_catalog/records.py#block10",
      "to": "src/source_catalog/records.py#block3",
      "evidence": "The parser constructs a SourceRecord with tuple tags."
    },
    {
      "from": "src/source_catalog/records.py#block11",
      "to": "src/source_catalog/records.py#block2",
      "evidence": "to_json returns the declared SourceJSON dictionary shape."
    },
    {
      "from": "src/source_catalog/catalog.py#block3",
      "to": "src/source_catalog/records.py#block5",
      "evidence": "Each array item is passed to parse_record."
    },
    {
      "from": "src/source_catalog/catalog.py#block4",
      "to": "src/source_catalog/catalog.py#block2",
      "evidence": "parse_catalog calls index_by_id to detect duplicate IDs."
    },
    {
      "from": "src/source_catalog/catalog.py#block5",
      "to": "src/source_catalog/catalog.py#block3",
      "evidence": "load_catalog passes decoded JSON to parse_catalog."
    },
    {
      "from": "src/source_catalog/catalog.py#block7",
      "to": "src/source_catalog/records.py#block11",
      "evidence": "dump_catalog calls to_json for each record."
    },
    {
      "from": "src/source_catalog/cli.py#block3",
      "to": "src/source_catalog/catalog.py#block5",
      "evidence": "The CLI loads the input using load_catalog."
    },
    {
      "from": "src/source_catalog/cli.py#block3",
      "to": "src/source_catalog/catalog.py#block6",
      "evidence": "The tag selector calls filter_by_tag."
    },
    {
      "from": "src/source_catalog/cli.py#block3",
      "to": "src/source_catalog/catalog.py#block2",
      "evidence": "The ID selector uses the ID dictionary."
    },
    {
      "from": "src/source_catalog/cli.py#block4",
      "to": "src/source_catalog/catalog.py#block7",
      "evidence": "The CLI serializes the collection and optionally writes it."
    },
    {
      "from": "tests/test_catalog.py#block4",
      "to": "src/source_catalog/catalog.py#block7",
      "evidence": "The test exercises output and reload behavior."
    },
    {
      "from": "tests/test_catalog.py#block11",
      "to": "src/source_catalog/records.py#block4",
      "evidence": "The invalid direct dataclass is contrasted with the runtime parser."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
