window.MINI_REPLAY_DATA = {
  "revision": "ai-d02-m06-dense-vector-retriever-1",
  "palette": {
    "Set up the retrieval package": "#65c9a8",
    "Build typed ranked retrieval": "#8aa9ef",
    "Create the search command": "#d2a1e6",
    "Run fixture and real BGE searches": "#ffab86",
    "Verify result limits and evidence": "#77c7b8",
    "Final output": "#ffab86",
    "Learning review": "#ffab86"
  },
  "descriptions": {
    "Set up the retrieval package": "Set up the retrieval package",
    "Build typed ranked retrieval": "Build typed ranked retrieval",
    "Create the search command": "Create the search command",
    "Run fixture and real BGE searches": "Run fixture and real BGE searches",
    "Verify result limits and evidence": "Verify result limits and evidence",
    "Final output": "Final output",
    "Learning review": "Learning review"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Retrieval": "#8aa9ef",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Pinned package and source dependencies",
    "Retrieval": "Typed read-only search interface",
    "Application": "Local CLI and actual model query",
    "Testing": "Independent regression checks"
  },
  "manifest": {
    ".gitignore": {
      "primary": "Set up the retrieval package",
      "layer": "Configuration",
      "blocks": [
        {
          "id": ".gitignore#block1",
          "name": "Keep generated artifacts outside Git",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Set up the retrieval package",
          "kind": "method",
          "comment": "Keep generated artifacts outside Git"
        }
      ]
    },
    "pyproject.toml": {
      "primary": "Set up the retrieval package",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Define the retrieval distribution and reuse M05",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Set up the retrieval package",
          "kind": "configuration",
          "comment": "Define the retrieval distribution and reuse M05"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Register the retrieval command",
          "start": 11,
          "end": 15,
          "highlight": [
            [
              11,
              15
            ]
          ],
          "domain": "Set up the retrieval package",
          "kind": "configuration",
          "comment": "Register the retrieval command"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Resolve the previous local packages and test runner",
          "start": 17,
          "end": 25,
          "highlight": [
            [
              17,
              25
            ]
          ],
          "domain": "Set up the retrieval package",
          "kind": "configuration",
          "comment": "Resolve the previous local packages and test runner"
        }
      ]
    },
    "src/dense_vector_retriever/__init__.py": {
      "primary": "Set up the retrieval package",
      "layer": "Retrieval",
      "blocks": [
        {
          "id": "src/dense_vector_retriever/__init__.py#block1",
          "name": "Mark the read-only retrieval package",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Set up the retrieval package",
          "kind": "method",
          "comment": "Mark the read-only retrieval package"
        }
      ]
    },
    "src/dense_vector_retriever/retriever.py": {
      "primary": "Build typed ranked retrieval",
      "layer": "Retrieval",
      "blocks": [
        {
          "id": "src/dense_vector_retriever/retriever.py#block1",
          "name": "Import the prior index and define the search limit",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Build typed ranked retrieval",
          "kind": "method",
          "comment": "Import the prior index and define the search limit"
        },
        {
          "id": "src/dense_vector_retriever/retriever.py#block2",
          "name": "Reject unsupported values of k",
          "start": 12,
          "end": 14,
          "highlight": [
            [
              12,
              14
            ]
          ],
          "domain": "Build typed ranked retrieval",
          "kind": "method",
          "comment": "Reject unsupported values of k"
        },
        {
          "id": "src/dense_vector_retriever/retriever.py#block3",
          "name": "Extend the source hit with a rank",
          "start": 17,
          "end": 19,
          "highlight": [
            [
              17,
              19
            ]
          ],
          "domain": "Build typed ranked retrieval",
          "kind": "method",
          "comment": "Extend the source hit with a rank"
        },
        {
          "id": "src/dense_vector_retriever/retriever.py#block4",
          "name": "Define a typed search response",
          "start": 22,
          "end": 28,
          "highlight": [
            [
              22,
              28
            ]
          ],
          "domain": "Build typed ranked retrieval",
          "kind": "method",
          "comment": "Define a typed search response"
        },
        {
          "id": "src/dense_vector_retriever/retriever.py#block5",
          "name": "Connect one index to a compatible encoder",
          "start": 31,
          "end": 36,
          "highlight": [
            [
              31,
              36
            ]
          ],
          "domain": "Build typed ranked retrieval",
          "kind": "method",
          "comment": "Connect one index to a compatible encoder"
        },
        {
          "id": "src/dense_vector_retriever/retriever.py#block6",
          "name": "Validate and embed a question in query mode",
          "start": 38,
          "end": 43,
          "highlight": [
            [
              38,
              43
            ]
          ],
          "domain": "Build typed ranked retrieval",
          "kind": "method",
          "comment": "Validate and embed a question in query mode"
        },
        {
          "id": "src/dense_vector_retriever/retriever.py#block7",
          "name": "Return the question together with its retrieved evidence",
          "start": 44,
          "end": 46,
          "highlight": [
            [
              44,
              46
            ]
          ],
          "domain": "Build typed ranked retrieval",
          "kind": "method",
          "comment": "Return the question together with its retrieved evidence"
        },
        {
          "id": "src/dense_vector_retriever/retriever.py#block8",
          "name": "Request top-k from the actual Qdrant adapter",
          "start": 48,
          "end": 53,
          "highlight": [
            [
              48,
              53
            ]
          ],
          "domain": "Build typed ranked retrieval",
          "kind": "method",
          "comment": "Request top-k from the actual Qdrant adapter"
        },
        {
          "id": "src/dense_vector_retriever/retriever.py#block9",
          "name": "Validate the returned nodes, scores and identifiers",
          "start": 54,
          "end": 58,
          "highlight": [
            [
              54,
              58
            ]
          ],
          "domain": "Build typed ranked retrieval",
          "kind": "method",
          "comment": "Validate the returned nodes, scores and identifiers"
        },
        {
          "id": "src/dense_vector_retriever/retriever.py#block10",
          "name": "Validate each retrieved point identity",
          "start": 60,
          "end": 65,
          "highlight": [
            [
              60,
              65
            ]
          ],
          "domain": "Build typed ranked retrieval",
          "kind": "method",
          "comment": "Validate each retrieved point identity"
        },
        {
          "id": "src/dense_vector_retriever/retriever.py#block11",
          "name": "Verify file and physical page provenance",
          "start": 66,
          "end": 69,
          "highlight": [
            [
              66,
              69
            ]
          ],
          "domain": "Build typed ranked retrieval",
          "kind": "method",
          "comment": "Verify file and physical page provenance"
        },
        {
          "id": "src/dense_vector_retriever/retriever.py#block12",
          "name": "Check the exact retrieved character span",
          "start": 70,
          "end": 74,
          "highlight": [
            [
              70,
              74
            ]
          ],
          "domain": "Build typed ranked retrieval",
          "kind": "method",
          "comment": "Check the exact retrieved character span"
        },
        {
          "id": "src/dense_vector_retriever/retriever.py#block13",
          "name": "Preserve valid cosine scores and evidence",
          "start": 75,
          "end": 78,
          "highlight": [
            [
              75,
              78
            ]
          ],
          "domain": "Build typed ranked retrieval",
          "kind": "method",
          "comment": "Preserve valid cosine scores and evidence"
        },
        {
          "id": "src/dense_vector_retriever/retriever.py#block14",
          "name": "Sort the returned set and assign one-based ranks",
          "start": 80,
          "end": 82,
          "highlight": [
            [
              80,
              82
            ]
          ],
          "domain": "Build typed ranked retrieval",
          "kind": "method",
          "comment": "Sort the returned set and assign one-based ranks"
        }
      ]
    },
    "src/dense_vector_retriever/cli.py": {
      "primary": "Create the search command",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/dense_vector_retriever/cli.py#block1",
          "name": "Import command parsing and JSON utilities",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Create the search command",
          "kind": "method",
          "comment": "Import command parsing and JSON utilities"
        },
        {
          "id": "src/dense_vector_retriever/cli.py#block2",
          "name": "Import existing model and database connectors",
          "start": 7,
          "end": 13,
          "highlight": [
            [
              7,
              13
            ]
          ],
          "domain": "Create the search command",
          "kind": "method",
          "comment": "Import existing model and database connectors"
        },
        {
          "id": "src/dense_vector_retriever/cli.py#block3",
          "name": "Define the question, limit and index location",
          "start": 16,
          "end": 23,
          "highlight": [
            [
              16,
              23
            ]
          ],
          "domain": "Create the search command",
          "kind": "method",
          "comment": "Define the question, limit and index location"
        },
        {
          "id": "src/dense_vector_retriever/cli.py#block4",
          "name": "Select fixture mode or pinned BGE artifacts",
          "start": 24,
          "end": 28,
          "highlight": [
            [
              24,
              28
            ]
          ],
          "domain": "Create the search command",
          "kind": "method",
          "comment": "Select fixture mode or pinned BGE artifacts"
        },
        {
          "id": "src/dense_vector_retriever/cli.py#block5",
          "name": "Open the existing compatible collection",
          "start": 29,
          "end": 35,
          "highlight": [
            [
              29,
              35
            ]
          ],
          "domain": "Create the search command",
          "kind": "method",
          "comment": "Open the existing compatible collection"
        },
        {
          "id": "src/dense_vector_retriever/cli.py#block6",
          "name": "Run retrieval and report a machine-readable outcome",
          "start": 36,
          "end": 42,
          "highlight": [
            [
              36,
              42
            ]
          ],
          "domain": "Create the search command",
          "kind": "method",
          "comment": "Run retrieval and report a machine-readable outcome"
        },
        {
          "id": "src/dense_vector_retriever/cli.py#block7",
          "name": "Close the client and expose the entry point",
          "start": 43,
          "end": 50,
          "highlight": [
            [
              43,
              50
            ]
          ],
          "domain": "Create the search command",
          "kind": "method",
          "comment": "Close the client and expose the entry point"
        }
      ]
    },
    "tests/test_retriever.py": {
      "primary": "Verify result limits and evidence",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_retriever.py#block1",
          "name": "Import the real database and regression-test tools",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Verify result limits and evidence",
          "kind": "method",
          "comment": "Import the real database and regression-test tools"
        },
        {
          "id": "tests/test_retriever.py#block2",
          "name": "Construct an isolated temporary collection",
          "start": 11,
          "end": 17,
          "highlight": [
            [
              11,
              17
            ]
          ],
          "domain": "Verify result limits and evidence",
          "kind": "method",
          "comment": "Construct an isolated temporary collection"
        },
        {
          "id": "tests/test_retriever.py#block3",
          "name": "Prepare three original embedded chunks for tests",
          "start": 20,
          "end": 23,
          "highlight": [
            [
              20,
              23
            ]
          ],
          "domain": "Verify result limits and evidence",
          "kind": "method",
          "comment": "Prepare three original embedded chunks for tests"
        },
        {
          "id": "tests/test_retriever.py#block4",
          "name": "Prove the ranked top-two hits and gold page",
          "start": 26,
          "end": 33,
          "highlight": [
            [
              26,
              33
            ]
          ],
          "domain": "Verify result limits and evidence",
          "kind": "method",
          "comment": "Prove the ranked top-two hits and gold page"
        },
        {
          "id": "tests/test_retriever.py#block5",
          "name": "Check small and oversized valid requests",
          "start": 36,
          "end": 43,
          "highlight": [
            [
              36,
              43
            ]
          ],
          "domain": "Verify result limits and evidence",
          "kind": "method",
          "comment": "Check small and oversized valid requests"
        },
        {
          "id": "tests/test_retriever.py#block6",
          "name": "Reject six forms of invalid k",
          "start": 46,
          "end": 49,
          "highlight": [
            [
              46,
              49
            ]
          ],
          "domain": "Verify result limits and evidence",
          "kind": "method",
          "comment": "Reject six forms of invalid k"
        },
        {
          "id": "tests/test_retriever.py#block7",
          "name": "Distinguish valid empty results and blank questions",
          "start": 52,
          "end": 59,
          "highlight": [
            [
              52,
              59
            ]
          ],
          "domain": "Verify result limits and evidence",
          "kind": "method",
          "comment": "Distinguish valid empty results and blank questions"
        },
        {
          "id": "tests/test_retriever.py#block8",
          "name": "Normalize outer whitespace and refuse another model",
          "start": 62,
          "end": 70,
          "highlight": [
            [
              62,
              70
            ]
          ],
          "domain": "Verify result limits and evidence",
          "kind": "method",
          "comment": "Normalize outer whitespace and refuse another model"
        },
        {
          "id": "tests/test_retriever.py#block9",
          "name": "Reject incorrect dimensions and zero direction",
          "start": 73,
          "end": 81,
          "highlight": [
            [
              73,
              81
            ]
          ],
          "domain": "Verify result limits and evidence",
          "kind": "method",
          "comment": "Reject incorrect dimensions and zero direction"
        },
        {
          "id": "tests/test_retriever.py#block10",
          "name": "Reject an incompatible query encoder at construction",
          "start": 84,
          "end": 88,
          "highlight": [
            [
              84,
              88
            ]
          ],
          "domain": "Verify result limits and evidence",
          "kind": "method",
          "comment": "Reject an incompatible query encoder at construction"
        },
        {
          "id": "tests/test_retriever.py#block11",
          "name": "Capture ranked evidence before closing a disk client",
          "start": 91,
          "end": 97,
          "highlight": [
            [
              91,
              97
            ]
          ],
          "domain": "Verify result limits and evidence",
          "kind": "method",
          "comment": "Capture ranked evidence before closing a disk client"
        },
        {
          "id": "tests/test_retriever.py#block12",
          "name": "Reopen and compare source evidence with score tolerance",
          "start": 98,
          "end": 103,
          "highlight": [
            [
              98,
              103
            ]
          ],
          "domain": "Verify result limits and evidence",
          "kind": "method",
          "comment": "Reopen and compare source evidence with score tolerance"
        },
        {
          "id": "tests/test_retriever.py#block13",
          "name": "Verify missing collections are not created during reads",
          "start": 106,
          "end": 110,
          "highlight": [
            [
              106,
              110
            ]
          ],
          "domain": "Verify result limits and evidence",
          "kind": "method",
          "comment": "Verify missing collections are not created during reads"
        },
        {
          "id": "tests/test_retriever.py#block14",
          "name": "Order equal returned scores by point ID",
          "start": 113,
          "end": 119,
          "highlight": [
            [
              113,
              119
            ]
          ],
          "domain": "Verify result limits and evidence",
          "kind": "method",
          "comment": "Order equal returned scores by point ID"
        },
        {
          "id": "tests/test_retriever.py#block15",
          "name": "Reject a deliberately incomplete adapter response",
          "start": 122,
          "end": 126,
          "highlight": [
            [
              122,
              126
            ]
          ],
          "domain": "Verify result limits and evidence",
          "kind": "method",
          "comment": "Reject a deliberately incomplete adapter response"
        },
        {
          "id": "tests/test_retriever.py#block16",
          "name": "Reject score and identifier count mismatches",
          "start": 129,
          "end": 134,
          "highlight": [
            [
              129,
              134
            ]
          ],
          "domain": "Verify result limits and evidence",
          "kind": "method",
          "comment": "Reject score and identifier count mismatches"
        },
        {
          "id": "tests/test_retriever.py#block17",
          "name": "Reject invalid physical page evidence",
          "start": 137,
          "end": 143,
          "highlight": [
            [
              137,
              143
            ]
          ],
          "domain": "Verify result limits and evidence",
          "kind": "method",
          "comment": "Reject invalid physical page evidence"
        },
        {
          "id": "tests/test_retriever.py#block18",
          "name": "Reject nonfinite returned similarity",
          "start": 146,
          "end": 152,
          "highlight": [
            [
              146,
              152
            ]
          ],
          "domain": "Verify result limits and evidence",
          "kind": "method",
          "comment": "Reject nonfinite returned similarity"
        }
      ]
    }
  },
  "phases": [
    {
      "name": "01 · Set up the retrieval package",
      "ids": [
        ".gitignore#block1",
        "pyproject.toml#block1",
        "pyproject.toml#block2",
        "pyproject.toml#block3",
        "src/dense_vector_retriever/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Build typed ranked retrieval",
      "ids": [
        "src/dense_vector_retriever/retriever.py#block1",
        "src/dense_vector_retriever/retriever.py#block2",
        "src/dense_vector_retriever/retriever.py#block3",
        "src/dense_vector_retriever/retriever.py#block4",
        "src/dense_vector_retriever/retriever.py#block5",
        "src/dense_vector_retriever/retriever.py#block6",
        "src/dense_vector_retriever/retriever.py#block7",
        "src/dense_vector_retriever/retriever.py#block8",
        "src/dense_vector_retriever/retriever.py#block9",
        "src/dense_vector_retriever/retriever.py#block10",
        "src/dense_vector_retriever/retriever.py#block11",
        "src/dense_vector_retriever/retriever.py#block12",
        "src/dense_vector_retriever/retriever.py#block13",
        "src/dense_vector_retriever/retriever.py#block14"
      ]
    },
    {
      "name": "03 · Create the search command",
      "ids": [
        "src/dense_vector_retriever/cli.py#block1",
        "src/dense_vector_retriever/cli.py#block2",
        "src/dense_vector_retriever/cli.py#block3",
        "src/dense_vector_retriever/cli.py#block4",
        "src/dense_vector_retriever/cli.py#block5",
        "src/dense_vector_retriever/cli.py#block6",
        "src/dense_vector_retriever/cli.py#block7"
      ]
    },
    {
      "name": "04 · Run fixture and real BGE searches",
      "ids": []
    },
    {
      "name": "05 · Verify result limits and evidence",
      "ids": [
        "tests/test_retriever.py#block1",
        "tests/test_retriever.py#block2",
        "tests/test_retriever.py#block3",
        "tests/test_retriever.py#block4",
        "tests/test_retriever.py#block5",
        "tests/test_retriever.py#block6",
        "tests/test_retriever.py#block7",
        "tests/test_retriever.py#block8",
        "tests/test_retriever.py#block9",
        "tests/test_retriever.py#block10",
        "tests/test_retriever.py#block11",
        "tests/test_retriever.py#block12",
        "tests/test_retriever.py#block13",
        "tests/test_retriever.py#block14",
        "tests/test_retriever.py#block15",
        "tests/test_retriever.py#block16",
        "tests/test_retriever.py#block17",
        "tests/test_retriever.py#block18"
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
        "Set up the retrieval package",
        "Build typed ranked retrieval",
        "Create the search command",
        "Run fixture and real BGE searches"
      ]
    ],
    [
      "Verify",
      [
        "Verify result limits and evidence"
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
      "phase": "01 · Set up the retrieval package",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: the Mini-Projects checkout."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create the retrieval project",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the retrieval package",
      "snapshot": null,
      "command": "mkdir -p ai-d02-m06-dense-vector-retriever/project",
      "output": "Expected: directory created."
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the project directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the retrieval package",
      "snapshot": null,
      "command": "cd ai-d02-m06-dense-vector-retriever/project",
      "output": "Expected: inside the retrieval project."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Check Python",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the retrieval package",
      "snapshot": null,
      "command": "python --version",
      "output": "Observed: Python 3.12.16."
    },
    {
      "id": "step:5",
      "kind": "setup",
      "title": "Check uv",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the retrieval package",
      "snapshot": null,
      "command": "uv --version",
      "output": "Observed: uv 0.13.15."
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Create src/dense_vector_retriever",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the retrieval package",
      "snapshot": null,
      "command": "mkdir -p src/dense_vector_retriever",
      "output": "Expected: directory created."
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create tests",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the retrieval package",
      "snapshot": null,
      "command": "mkdir -p tests",
      "output": "Expected: directory created."
    },
    {
      "id": "file:.gitignore",
      "kind": "file",
      "title": "Create .gitignore",
      "path": ".gitignore",
      "blockId": null,
      "phase": "01 · Set up the retrieval package",
      "snapshot": "",
      "command": "touch .gitignore",
      "output": "Expected: empty .gitignore created."
    },
    {
      "id": "step:9",
      "kind": "block",
      "title": "Keep generated artifacts outside Git",
      "path": ".gitignore",
      "blockId": ".gitignore#block1",
      "phase": "01 · Set up the retrieval package",
      "snapshot": "__pycache__/\n.venv/\n.qdrant-index/\n.pytest_cache/\n*.egg-info/\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:pyproject.toml",
      "kind": "file",
      "title": "Create pyproject.toml",
      "path": "pyproject.toml",
      "blockId": null,
      "phase": "01 · Set up the retrieval package",
      "snapshot": "",
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created."
    },
    {
      "id": "step:11",
      "kind": "block",
      "title": "Define the retrieval distribution and reuse M05",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block1",
      "phase": "01 · Set up the retrieval package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"dense-vector-retriever\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"qdrant-document-index==0.1.0\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Register the retrieval command",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Set up the retrieval package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"dense-vector-retriever\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"qdrant-document-index==0.1.0\"]\n\n[project.scripts]\ndense-retrieve = \"dense_vector_retriever.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Resolve the previous local packages and test runner",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Set up the retrieval package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"dense-vector-retriever\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"qdrant-document-index==0.1.0\"]\n\n[project.scripts]\ndense-retrieve = \"dense_vector_retriever.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nqdrant-document-index = { path = \"../../ai-d02-m05-persistent-qdrant-index/project\", editable = true }\nlocal-text-embedding = { path = \"../../ai-d02-m04-local-text-embedding/project\", editable = true }\ndocument-chunker = { path = \"../../ai-d02-m03-token-based-document-chunker/project\", editable = true }\npage-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:14",
      "kind": "setup",
      "title": "Read back the package configuration",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the retrieval package",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "Expected: project metadata, console entry and five local source mappings."
    },
    {
      "id": "file:src/dense_vector_retriever/__init__.py",
      "kind": "file",
      "title": "Create src/dense_vector_retriever/__init__.py",
      "path": "src/dense_vector_retriever/__init__.py",
      "blockId": null,
      "phase": "01 · Set up the retrieval package",
      "snapshot": "",
      "command": "touch src/dense_vector_retriever/__init__.py",
      "output": "Expected: empty src/dense_vector_retriever/__init__.py created."
    },
    {
      "id": "step:16",
      "kind": "block",
      "title": "Mark the read-only retrieval package",
      "path": "src/dense_vector_retriever/__init__.py",
      "blockId": "src/dense_vector_retriever/__init__.py#block1",
      "phase": "01 · Set up the retrieval package",
      "snapshot": "\"\"\"Read-only ranked retrieval over the persistent M05 document index.\"\"\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/dense_vector_retriever/retriever.py",
      "kind": "file",
      "title": "Create src/dense_vector_retriever/retriever.py",
      "path": "src/dense_vector_retriever/retriever.py",
      "blockId": null,
      "phase": "02 · Build typed ranked retrieval",
      "snapshot": "",
      "command": "touch src/dense_vector_retriever/retriever.py",
      "output": "Expected: empty src/dense_vector_retriever/retriever.py created."
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Import the prior index and define the search limit",
      "path": "src/dense_vector_retriever/retriever.py",
      "blockId": "src/dense_vector_retriever/retriever.py#block1",
      "phase": "02 · Build typed ranked retrieval",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom local_text_embedding.pipeline import Encoder\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.index import DocumentIndex, Hit\n\nMAX_K = 50\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Reject unsupported values of k",
      "path": "src/dense_vector_retriever/retriever.py",
      "blockId": "src/dense_vector_retriever/retriever.py#block2",
      "phase": "02 · Build typed ranked retrieval",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom local_text_embedding.pipeline import Encoder\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.index import DocumentIndex, Hit\n\nMAX_K = 50\n\n\ndef validate_k(k: int) -> None:\n    if type(k) is not int or not 1 <= k <= MAX_K:\n        raise ValueError(f\"k must be an integer from 1 to {MAX_K}.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Extend the source hit with a rank",
      "path": "src/dense_vector_retriever/retriever.py",
      "blockId": "src/dense_vector_retriever/retriever.py#block3",
      "phase": "02 · Build typed ranked retrieval",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom local_text_embedding.pipeline import Encoder\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.index import DocumentIndex, Hit\n\nMAX_K = 50\n\n\ndef validate_k(k: int) -> None:\n    if type(k) is not int or not 1 <= k <= MAX_K:\n        raise ValueError(f\"k must be an integer from 1 to {MAX_K}.\")\n\n\n@dataclass(frozen=True)\nclass RankedHit(Hit):\n    rank: int\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Define a typed search response",
      "path": "src/dense_vector_retriever/retriever.py",
      "blockId": "src/dense_vector_retriever/retriever.py#block4",
      "phase": "02 · Build typed ranked retrieval",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom local_text_embedding.pipeline import Encoder\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.index import DocumentIndex, Hit\n\nMAX_K = 50\n\n\ndef validate_k(k: int) -> None:\n    if type(k) is not int or not 1 <= k <= MAX_K:\n        raise ValueError(f\"k must be an integer from 1 to {MAX_K}.\")\n\n\n@dataclass(frozen=True)\nclass RankedHit(Hit):\n    rank: int\n\n\n@dataclass(frozen=True)\nclass SearchResponse:\n    question: str\n    collection: str\n    model_id: str\n    k: int\n    hits: tuple[RankedHit, ...]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Connect one index to a compatible encoder",
      "path": "src/dense_vector_retriever/retriever.py",
      "blockId": "src/dense_vector_retriever/retriever.py#block5",
      "phase": "02 · Build typed ranked retrieval",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom local_text_embedding.pipeline import Encoder\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.index import DocumentIndex, Hit\n\nMAX_K = 50\n\n\ndef validate_k(k: int) -> None:\n    if type(k) is not int or not 1 <= k <= MAX_K:\n        raise ValueError(f\"k must be an integer from 1 to {MAX_K}.\")\n\n\n@dataclass(frozen=True)\nclass RankedHit(Hit):\n    rank: int\n\n\n@dataclass(frozen=True)\nclass SearchResponse:\n    question: str\n    collection: str\n    model_id: str\n    k: int\n    hits: tuple[RankedHit, ...]\n\n\nclass DenseRetriever:\n    def __init__(self, index: DocumentIndex, encoder: Encoder):\n        self.index = index\n        self.encoder = encoder\n        if encoder.model_id != index.contract.model_id:\n            raise ValueError(\"Query encoder model identity mismatch.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Validate and embed a question in query mode",
      "path": "src/dense_vector_retriever/retriever.py",
      "blockId": "src/dense_vector_retriever/retriever.py#block6",
      "phase": "02 · Build typed ranked retrieval",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom local_text_embedding.pipeline import Encoder\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.index import DocumentIndex, Hit\n\nMAX_K = 50\n\n\ndef validate_k(k: int) -> None:\n    if type(k) is not int or not 1 <= k <= MAX_K:\n        raise ValueError(f\"k must be an integer from 1 to {MAX_K}.\")\n\n\n@dataclass(frozen=True)\nclass RankedHit(Hit):\n    rank: int\n\n\n@dataclass(frozen=True)\nclass SearchResponse:\n    question: str\n    collection: str\n    model_id: str\n    k: int\n    hits: tuple[RankedHit, ...]\n\n\nclass DenseRetriever:\n    def __init__(self, index: DocumentIndex, encoder: Encoder):\n        self.index = index\n        self.encoder = encoder\n        if encoder.model_id != index.contract.model_id:\n            raise ValueError(\"Query encoder model identity mismatch.\")\n\n    def search(self, question: str, k: int = 3) -> SearchResponse:\n        validate_k(k)\n        if not isinstance(question, str) or not question.strip():\n            raise ValueError(\"Question must not be empty.\")\n        question = question.strip()\n        vector = self.encoder.encode(question, query=True)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Return the question together with its retrieved evidence",
      "path": "src/dense_vector_retriever/retriever.py",
      "blockId": "src/dense_vector_retriever/retriever.py#block7",
      "phase": "02 · Build typed ranked retrieval",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom local_text_embedding.pipeline import Encoder\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.index import DocumentIndex, Hit\n\nMAX_K = 50\n\n\ndef validate_k(k: int) -> None:\n    if type(k) is not int or not 1 <= k <= MAX_K:\n        raise ValueError(f\"k must be an integer from 1 to {MAX_K}.\")\n\n\n@dataclass(frozen=True)\nclass RankedHit(Hit):\n    rank: int\n\n\n@dataclass(frozen=True)\nclass SearchResponse:\n    question: str\n    collection: str\n    model_id: str\n    k: int\n    hits: tuple[RankedHit, ...]\n\n\nclass DenseRetriever:\n    def __init__(self, index: DocumentIndex, encoder: Encoder):\n        self.index = index\n        self.encoder = encoder\n        if encoder.model_id != index.contract.model_id:\n            raise ValueError(\"Query encoder model identity mismatch.\")\n\n    def search(self, question: str, k: int = 3) -> SearchResponse:\n        validate_k(k)\n        if not isinstance(question, str) or not question.strip():\n            raise ValueError(\"Question must not be empty.\")\n        question = question.strip()\n        vector = self.encoder.encode(question, query=True)\n        hits = self.search_vector(vector, k)\n        return SearchResponse(question, self.index.name,\n                              self.index.contract.model_id, k, hits)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Request top-k from the actual Qdrant adapter",
      "path": "src/dense_vector_retriever/retriever.py",
      "blockId": "src/dense_vector_retriever/retriever.py#block8",
      "phase": "02 · Build typed ranked retrieval",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom local_text_embedding.pipeline import Encoder\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.index import DocumentIndex, Hit\n\nMAX_K = 50\n\n\ndef validate_k(k: int) -> None:\n    if type(k) is not int or not 1 <= k <= MAX_K:\n        raise ValueError(f\"k must be an integer from 1 to {MAX_K}.\")\n\n\n@dataclass(frozen=True)\nclass RankedHit(Hit):\n    rank: int\n\n\n@dataclass(frozen=True)\nclass SearchResponse:\n    question: str\n    collection: str\n    model_id: str\n    k: int\n    hits: tuple[RankedHit, ...]\n\n\nclass DenseRetriever:\n    def __init__(self, index: DocumentIndex, encoder: Encoder):\n        self.index = index\n        self.encoder = encoder\n        if encoder.model_id != index.contract.model_id:\n            raise ValueError(\"Query encoder model identity mismatch.\")\n\n    def search(self, question: str, k: int = 3) -> SearchResponse:\n        validate_k(k)\n        if not isinstance(question, str) or not question.strip():\n            raise ValueError(\"Question must not be empty.\")\n        question = question.strip()\n        vector = self.encoder.encode(question, query=True)\n        hits = self.search_vector(vector, k)\n        return SearchResponse(question, self.index.name,\n                              self.index.contract.model_id, k, hits)\n\n    def search_vector(self, vector: Embedding, k: int) -> tuple[RankedHit, ...]:\n        validate_k(k)\n        self.index.check_contract()\n        normalized = self.index.contract.vector(vector)\n        result = self.index.store.query(VectorStoreQuery(\n            query_embedding=normalized, similarity_top_k=k))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Validate the returned nodes, scores and identifiers",
      "path": "src/dense_vector_retriever/retriever.py",
      "blockId": "src/dense_vector_retriever/retriever.py#block9",
      "phase": "02 · Build typed ranked retrieval",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom local_text_embedding.pipeline import Encoder\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.index import DocumentIndex, Hit\n\nMAX_K = 50\n\n\ndef validate_k(k: int) -> None:\n    if type(k) is not int or not 1 <= k <= MAX_K:\n        raise ValueError(f\"k must be an integer from 1 to {MAX_K}.\")\n\n\n@dataclass(frozen=True)\nclass RankedHit(Hit):\n    rank: int\n\n\n@dataclass(frozen=True)\nclass SearchResponse:\n    question: str\n    collection: str\n    model_id: str\n    k: int\n    hits: tuple[RankedHit, ...]\n\n\nclass DenseRetriever:\n    def __init__(self, index: DocumentIndex, encoder: Encoder):\n        self.index = index\n        self.encoder = encoder\n        if encoder.model_id != index.contract.model_id:\n            raise ValueError(\"Query encoder model identity mismatch.\")\n\n    def search(self, question: str, k: int = 3) -> SearchResponse:\n        validate_k(k)\n        if not isinstance(question, str) or not question.strip():\n            raise ValueError(\"Question must not be empty.\")\n        question = question.strip()\n        vector = self.encoder.encode(question, query=True)\n        hits = self.search_vector(vector, k)\n        return SearchResponse(question, self.index.name,\n                              self.index.contract.model_id, k, hits)\n\n    def search_vector(self, vector: Embedding, k: int) -> tuple[RankedHit, ...]:\n        validate_k(k)\n        self.index.check_contract()\n        normalized = self.index.contract.vector(vector)\n        result = self.index.store.query(VectorStoreQuery(\n            query_embedding=normalized, similarity_top_k=k))\n        nodes, scores, ids = result.nodes, result.similarities, result.ids\n        if nodes is None or scores is None or ids is None:\n            raise ValueError(\"Incomplete vector store response.\")\n        if not len(nodes) == len(scores) == len(ids) <= k or len(set(ids)) != len(ids):\n            raise ValueError(\"Invalid vector store result cardinality.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Validate each retrieved point identity",
      "path": "src/dense_vector_retriever/retriever.py",
      "blockId": "src/dense_vector_retriever/retriever.py#block10",
      "phase": "02 · Build typed ranked retrieval",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom local_text_embedding.pipeline import Encoder\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.index import DocumentIndex, Hit\n\nMAX_K = 50\n\n\ndef validate_k(k: int) -> None:\n    if type(k) is not int or not 1 <= k <= MAX_K:\n        raise ValueError(f\"k must be an integer from 1 to {MAX_K}.\")\n\n\n@dataclass(frozen=True)\nclass RankedHit(Hit):\n    rank: int\n\n\n@dataclass(frozen=True)\nclass SearchResponse:\n    question: str\n    collection: str\n    model_id: str\n    k: int\n    hits: tuple[RankedHit, ...]\n\n\nclass DenseRetriever:\n    def __init__(self, index: DocumentIndex, encoder: Encoder):\n        self.index = index\n        self.encoder = encoder\n        if encoder.model_id != index.contract.model_id:\n            raise ValueError(\"Query encoder model identity mismatch.\")\n\n    def search(self, question: str, k: int = 3) -> SearchResponse:\n        validate_k(k)\n        if not isinstance(question, str) or not question.strip():\n            raise ValueError(\"Question must not be empty.\")\n        question = question.strip()\n        vector = self.encoder.encode(question, query=True)\n        hits = self.search_vector(vector, k)\n        return SearchResponse(question, self.index.name,\n                              self.index.contract.model_id, k, hits)\n\n    def search_vector(self, vector: Embedding, k: int) -> tuple[RankedHit, ...]:\n        validate_k(k)\n        self.index.check_contract()\n        normalized = self.index.contract.vector(vector)\n        result = self.index.store.query(VectorStoreQuery(\n            query_embedding=normalized, similarity_top_k=k))\n        nodes, scores, ids = result.nodes, result.similarities, result.ids\n        if nodes is None or scores is None or ids is None:\n            raise ValueError(\"Incomplete vector store response.\")\n        if not len(nodes) == len(scores) == len(ids) <= k or len(set(ids)) != len(ids):\n            raise ValueError(\"Invalid vector store result cardinality.\")\n\n        matches = []\n        for node, score, identifier in zip(nodes, scores, ids, strict=True):\n            if identifier != node.node_id:\n                raise ValueError(\"Returned point identity mismatch.\")\n            m = node.metadata\n            self.index.check_payload(identifier, m)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Verify file and physical page provenance",
      "path": "src/dense_vector_retriever/retriever.py",
      "blockId": "src/dense_vector_retriever/retriever.py#block11",
      "phase": "02 · Build typed ranked retrieval",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom local_text_embedding.pipeline import Encoder\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.index import DocumentIndex, Hit\n\nMAX_K = 50\n\n\ndef validate_k(k: int) -> None:\n    if type(k) is not int or not 1 <= k <= MAX_K:\n        raise ValueError(f\"k must be an integer from 1 to {MAX_K}.\")\n\n\n@dataclass(frozen=True)\nclass RankedHit(Hit):\n    rank: int\n\n\n@dataclass(frozen=True)\nclass SearchResponse:\n    question: str\n    collection: str\n    model_id: str\n    k: int\n    hits: tuple[RankedHit, ...]\n\n\nclass DenseRetriever:\n    def __init__(self, index: DocumentIndex, encoder: Encoder):\n        self.index = index\n        self.encoder = encoder\n        if encoder.model_id != index.contract.model_id:\n            raise ValueError(\"Query encoder model identity mismatch.\")\n\n    def search(self, question: str, k: int = 3) -> SearchResponse:\n        validate_k(k)\n        if not isinstance(question, str) or not question.strip():\n            raise ValueError(\"Question must not be empty.\")\n        question = question.strip()\n        vector = self.encoder.encode(question, query=True)\n        hits = self.search_vector(vector, k)\n        return SearchResponse(question, self.index.name,\n                              self.index.contract.model_id, k, hits)\n\n    def search_vector(self, vector: Embedding, k: int) -> tuple[RankedHit, ...]:\n        validate_k(k)\n        self.index.check_contract()\n        normalized = self.index.contract.vector(vector)\n        result = self.index.store.query(VectorStoreQuery(\n            query_embedding=normalized, similarity_top_k=k))\n        nodes, scores, ids = result.nodes, result.similarities, result.ids\n        if nodes is None or scores is None or ids is None:\n            raise ValueError(\"Incomplete vector store response.\")\n        if not len(nodes) == len(scores) == len(ids) <= k or len(set(ids)) != len(ids):\n            raise ValueError(\"Invalid vector store result cardinality.\")\n\n        matches = []\n        for node, score, identifier in zip(nodes, scores, ids, strict=True):\n            if identifier != node.node_id:\n                raise ValueError(\"Returned point identity mismatch.\")\n            m = node.metadata\n            self.index.check_payload(identifier, m)\n            if (not isinstance(m.get(\"file\"), str) or not m[\"file\"].strip()\n                    or type(m.get(\"page\")) is not int or m[\"page\"] < 1\n                    or not isinstance(m.get(\"page_label\"), str)):\n                raise ValueError(\"Invalid stored source reference.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Check the exact retrieved character span",
      "path": "src/dense_vector_retriever/retriever.py",
      "blockId": "src/dense_vector_retriever/retriever.py#block12",
      "phase": "02 · Build typed ranked retrieval",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom local_text_embedding.pipeline import Encoder\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.index import DocumentIndex, Hit\n\nMAX_K = 50\n\n\ndef validate_k(k: int) -> None:\n    if type(k) is not int or not 1 <= k <= MAX_K:\n        raise ValueError(f\"k must be an integer from 1 to {MAX_K}.\")\n\n\n@dataclass(frozen=True)\nclass RankedHit(Hit):\n    rank: int\n\n\n@dataclass(frozen=True)\nclass SearchResponse:\n    question: str\n    collection: str\n    model_id: str\n    k: int\n    hits: tuple[RankedHit, ...]\n\n\nclass DenseRetriever:\n    def __init__(self, index: DocumentIndex, encoder: Encoder):\n        self.index = index\n        self.encoder = encoder\n        if encoder.model_id != index.contract.model_id:\n            raise ValueError(\"Query encoder model identity mismatch.\")\n\n    def search(self, question: str, k: int = 3) -> SearchResponse:\n        validate_k(k)\n        if not isinstance(question, str) or not question.strip():\n            raise ValueError(\"Question must not be empty.\")\n        question = question.strip()\n        vector = self.encoder.encode(question, query=True)\n        hits = self.search_vector(vector, k)\n        return SearchResponse(question, self.index.name,\n                              self.index.contract.model_id, k, hits)\n\n    def search_vector(self, vector: Embedding, k: int) -> tuple[RankedHit, ...]:\n        validate_k(k)\n        self.index.check_contract()\n        normalized = self.index.contract.vector(vector)\n        result = self.index.store.query(VectorStoreQuery(\n            query_embedding=normalized, similarity_top_k=k))\n        nodes, scores, ids = result.nodes, result.similarities, result.ids\n        if nodes is None or scores is None or ids is None:\n            raise ValueError(\"Incomplete vector store response.\")\n        if not len(nodes) == len(scores) == len(ids) <= k or len(set(ids)) != len(ids):\n            raise ValueError(\"Invalid vector store result cardinality.\")\n\n        matches = []\n        for node, score, identifier in zip(nodes, scores, ids, strict=True):\n            if identifier != node.node_id:\n                raise ValueError(\"Returned point identity mismatch.\")\n            m = node.metadata\n            self.index.check_payload(identifier, m)\n            if (not isinstance(m.get(\"file\"), str) or not m[\"file\"].strip()\n                    or type(m.get(\"page\")) is not int or m[\"page\"] < 1\n                    or not isinstance(m.get(\"page_label\"), str)):\n                raise ValueError(\"Invalid stored source reference.\")\n            text = node.text\n            if (type(m.get(\"start\")) is not int or type(m.get(\"end\")) is not int\n                    or m[\"start\"] < 0 or m[\"end\"] - m[\"start\"] != len(text)\n                    or not text.strip()):\n                raise ValueError(\"Invalid stored source span.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Preserve valid cosine scores and evidence",
      "path": "src/dense_vector_retriever/retriever.py",
      "blockId": "src/dense_vector_retriever/retriever.py#block13",
      "phase": "02 · Build typed ranked retrieval",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom local_text_embedding.pipeline import Encoder\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.index import DocumentIndex, Hit\n\nMAX_K = 50\n\n\ndef validate_k(k: int) -> None:\n    if type(k) is not int or not 1 <= k <= MAX_K:\n        raise ValueError(f\"k must be an integer from 1 to {MAX_K}.\")\n\n\n@dataclass(frozen=True)\nclass RankedHit(Hit):\n    rank: int\n\n\n@dataclass(frozen=True)\nclass SearchResponse:\n    question: str\n    collection: str\n    model_id: str\n    k: int\n    hits: tuple[RankedHit, ...]\n\n\nclass DenseRetriever:\n    def __init__(self, index: DocumentIndex, encoder: Encoder):\n        self.index = index\n        self.encoder = encoder\n        if encoder.model_id != index.contract.model_id:\n            raise ValueError(\"Query encoder model identity mismatch.\")\n\n    def search(self, question: str, k: int = 3) -> SearchResponse:\n        validate_k(k)\n        if not isinstance(question, str) or not question.strip():\n            raise ValueError(\"Question must not be empty.\")\n        question = question.strip()\n        vector = self.encoder.encode(question, query=True)\n        hits = self.search_vector(vector, k)\n        return SearchResponse(question, self.index.name,\n                              self.index.contract.model_id, k, hits)\n\n    def search_vector(self, vector: Embedding, k: int) -> tuple[RankedHit, ...]:\n        validate_k(k)\n        self.index.check_contract()\n        normalized = self.index.contract.vector(vector)\n        result = self.index.store.query(VectorStoreQuery(\n            query_embedding=normalized, similarity_top_k=k))\n        nodes, scores, ids = result.nodes, result.similarities, result.ids\n        if nodes is None or scores is None or ids is None:\n            raise ValueError(\"Incomplete vector store response.\")\n        if not len(nodes) == len(scores) == len(ids) <= k or len(set(ids)) != len(ids):\n            raise ValueError(\"Invalid vector store result cardinality.\")\n\n        matches = []\n        for node, score, identifier in zip(nodes, scores, ids, strict=True):\n            if identifier != node.node_id:\n                raise ValueError(\"Returned point identity mismatch.\")\n            m = node.metadata\n            self.index.check_payload(identifier, m)\n            if (not isinstance(m.get(\"file\"), str) or not m[\"file\"].strip()\n                    or type(m.get(\"page\")) is not int or m[\"page\"] < 1\n                    or not isinstance(m.get(\"page_label\"), str)):\n                raise ValueError(\"Invalid stored source reference.\")\n            text = node.text\n            if (type(m.get(\"start\")) is not int or type(m.get(\"end\")) is not int\n                    or m[\"start\"] < 0 or m[\"end\"] - m[\"start\"] != len(text)\n                    or not text.strip()):\n                raise ValueError(\"Invalid stored source span.\")\n            if not math.isfinite(score) or not -1.000001 <= score <= 1.000001:\n                raise ValueError(\"Invalid cosine similarity.\")\n            matches.append(Hit(identifier, m[\"node_id\"], m[\"file\"], m[\"page\"],\n                               m[\"page_label\"], m[\"start\"], m[\"end\"], text, float(score)))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Sort the returned set and assign one-based ranks",
      "path": "src/dense_vector_retriever/retriever.py",
      "blockId": "src/dense_vector_retriever/retriever.py#block14",
      "phase": "02 · Build typed ranked retrieval",
      "snapshot": "import math\nfrom dataclasses import dataclass\n\nfrom llama_index.core.vector_stores.types import VectorStoreQuery\nfrom local_text_embedding.pipeline import Encoder\nfrom local_text_embedding.records import Embedding\nfrom qdrant_document_index.index import DocumentIndex, Hit\n\nMAX_K = 50\n\n\ndef validate_k(k: int) -> None:\n    if type(k) is not int or not 1 <= k <= MAX_K:\n        raise ValueError(f\"k must be an integer from 1 to {MAX_K}.\")\n\n\n@dataclass(frozen=True)\nclass RankedHit(Hit):\n    rank: int\n\n\n@dataclass(frozen=True)\nclass SearchResponse:\n    question: str\n    collection: str\n    model_id: str\n    k: int\n    hits: tuple[RankedHit, ...]\n\n\nclass DenseRetriever:\n    def __init__(self, index: DocumentIndex, encoder: Encoder):\n        self.index = index\n        self.encoder = encoder\n        if encoder.model_id != index.contract.model_id:\n            raise ValueError(\"Query encoder model identity mismatch.\")\n\n    def search(self, question: str, k: int = 3) -> SearchResponse:\n        validate_k(k)\n        if not isinstance(question, str) or not question.strip():\n            raise ValueError(\"Question must not be empty.\")\n        question = question.strip()\n        vector = self.encoder.encode(question, query=True)\n        hits = self.search_vector(vector, k)\n        return SearchResponse(question, self.index.name,\n                              self.index.contract.model_id, k, hits)\n\n    def search_vector(self, vector: Embedding, k: int) -> tuple[RankedHit, ...]:\n        validate_k(k)\n        self.index.check_contract()\n        normalized = self.index.contract.vector(vector)\n        result = self.index.store.query(VectorStoreQuery(\n            query_embedding=normalized, similarity_top_k=k))\n        nodes, scores, ids = result.nodes, result.similarities, result.ids\n        if nodes is None or scores is None or ids is None:\n            raise ValueError(\"Incomplete vector store response.\")\n        if not len(nodes) == len(scores) == len(ids) <= k or len(set(ids)) != len(ids):\n            raise ValueError(\"Invalid vector store result cardinality.\")\n\n        matches = []\n        for node, score, identifier in zip(nodes, scores, ids, strict=True):\n            if identifier != node.node_id:\n                raise ValueError(\"Returned point identity mismatch.\")\n            m = node.metadata\n            self.index.check_payload(identifier, m)\n            if (not isinstance(m.get(\"file\"), str) or not m[\"file\"].strip()\n                    or type(m.get(\"page\")) is not int or m[\"page\"] < 1\n                    or not isinstance(m.get(\"page_label\"), str)):\n                raise ValueError(\"Invalid stored source reference.\")\n            text = node.text\n            if (type(m.get(\"start\")) is not int or type(m.get(\"end\")) is not int\n                    or m[\"start\"] < 0 or m[\"end\"] - m[\"start\"] != len(text)\n                    or not text.strip()):\n                raise ValueError(\"Invalid stored source span.\")\n            if not math.isfinite(score) or not -1.000001 <= score <= 1.000001:\n                raise ValueError(\"Invalid cosine similarity.\")\n            matches.append(Hit(identifier, m[\"node_id\"], m[\"file\"], m[\"page\"],\n                               m[\"page_label\"], m[\"start\"], m[\"end\"], text, float(score)))\n\n        matches.sort(key=lambda hit: (-hit.score, hit.point_id))\n        return tuple(RankedHit(**vars(hit), rank=i)\n                     for i, hit in enumerate(matches, 1))\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/dense_vector_retriever/cli.py",
      "kind": "file",
      "title": "Create src/dense_vector_retriever/cli.py",
      "path": "src/dense_vector_retriever/cli.py",
      "blockId": null,
      "phase": "03 · Create the search command",
      "snapshot": "",
      "command": "touch src/dense_vector_retriever/cli.py",
      "output": "Expected: empty src/dense_vector_retriever/cli.py created."
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Import command parsing and JSON utilities",
      "path": "src/dense_vector_retriever/cli.py",
      "blockId": "src/dense_vector_retriever/cli.py#block1",
      "phase": "03 · Create the search command",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Import existing model and database connectors",
      "path": "src/dense_vector_retriever/cli.py",
      "blockId": "src/dense_vector_retriever/cli.py#block2",
      "phase": "03 · Create the search command",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import DenseRetriever, validate_k\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Define the question, limit and index location",
      "path": "src/dense_vector_retriever/cli.py",
      "blockId": "src/dense_vector_retriever/cli.py#block3",
      "phase": "03 · Create the search command",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import DenseRetriever, validate_k\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Rank existing Qdrant document chunks.\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--k\", type=int, default=3)\n    storage = parser.add_mutually_exclusive_group()\n    storage.add_argument(\"--path\", type=Path, default=Path(\".qdrant-index\"))\n    storage.add_argument(\"--url\")\n    parser.add_argument(\"--collection\", default=\"documents\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Select fixture mode or pinned BGE artifacts",
      "path": "src/dense_vector_retriever/cli.py",
      "blockId": "src/dense_vector_retriever/cli.py#block4",
      "phase": "03 · Create the search command",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import DenseRetriever, validate_k\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Rank existing Qdrant document chunks.\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--k\", type=int, default=3)\n    storage = parser.add_mutually_exclusive_group()\n    storage.add_argument(\"--path\", type=Path, default=Path(\".qdrant-index\"))\n    storage.add_argument(\"--url\")\n    parser.add_argument(\"--collection\", default=\"documents\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    args = parser.parse_args()\n    client = None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Open the existing compatible collection",
      "path": "src/dense_vector_retriever/cli.py",
      "blockId": "src/dense_vector_retriever/cli.py#block5",
      "phase": "03 · Create the search command",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import DenseRetriever, validate_k\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Rank existing Qdrant document chunks.\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--k\", type=int, default=3)\n    storage = parser.add_mutually_exclusive_group()\n    storage.add_argument(\"--path\", type=Path, default=Path(\".qdrant-index\"))\n    storage.add_argument(\"--url\")\n    parser.add_argument(\"--collection\", default=\"documents\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    args = parser.parse_args()\n    client = None\n    try:\n        validate_k(args.k)\n        if not args.question.strip():\n            raise ValueError(\"Question must not be empty.\")\n        contract = Contract(FIXTURE_ID, 3) if args.fixture else Contract(MODEL_ID, DIMENSIONS)\n        client = make_client(args.path, args.url)\n        index = DocumentIndex(client, args.collection, contract)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Run retrieval and report a machine-readable outcome",
      "path": "src/dense_vector_retriever/cli.py",
      "blockId": "src/dense_vector_retriever/cli.py#block6",
      "phase": "03 · Create the search command",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import DenseRetriever, validate_k\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Rank existing Qdrant document chunks.\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--k\", type=int, default=3)\n    storage = parser.add_mutually_exclusive_group()\n    storage.add_argument(\"--path\", type=Path, default=Path(\".qdrant-index\"))\n    storage.add_argument(\"--url\")\n    parser.add_argument(\"--collection\", default=\"documents\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    args = parser.parse_args()\n    client = None\n    try:\n        validate_k(args.k)\n        if not args.question.strip():\n            raise ValueError(\"Question must not be empty.\")\n        contract = Contract(FIXTURE_ID, 3) if args.fixture else Contract(MODEL_ID, DIMENSIONS)\n        client = make_client(args.path, args.url)\n        index = DocumentIndex(client, args.collection, contract)\n        encoder = FixtureEncoder() if args.fixture else BgeEncoder(args.model_dir)\n        response = DenseRetriever(index, encoder).search(args.question, args.k)\n        print(json.dumps(asdict(response), indent=2, ensure_ascii=False))\n    except (ValueError, TypeError, OSError, RuntimeError, KeyError,\n            ResponseHandlingException, UnexpectedResponse) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Close the client and expose the entry point",
      "path": "src/dense_vector_retriever/cli.py",
      "blockId": "src/dense_vector_retriever/cli.py#block7",
      "phase": "03 · Create the search command",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom local_text_embedding.bge import BgeEncoder, DIMENSIONS, MODEL_ID\nfrom local_text_embedding.fixture import FixtureEncoder, FIXTURE_ID\nfrom qdrant_client.http.exceptions import ResponseHandlingException, UnexpectedResponse\nfrom qdrant_document_index.cli import make_client\nfrom qdrant_document_index.index import Contract, DocumentIndex\n\nfrom .retriever import DenseRetriever, validate_k\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Rank existing Qdrant document chunks.\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--k\", type=int, default=3)\n    storage = parser.add_mutually_exclusive_group()\n    storage.add_argument(\"--path\", type=Path, default=Path(\".qdrant-index\"))\n    storage.add_argument(\"--url\")\n    parser.add_argument(\"--collection\", default=\"documents\")\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--fixture\", action=\"store_true\")\n    mode.add_argument(\"--model-dir\", type=Path)\n    args = parser.parse_args()\n    client = None\n    try:\n        validate_k(args.k)\n        if not args.question.strip():\n            raise ValueError(\"Question must not be empty.\")\n        contract = Contract(FIXTURE_ID, 3) if args.fixture else Contract(MODEL_ID, DIMENSIONS)\n        client = make_client(args.path, args.url)\n        index = DocumentIndex(client, args.collection, contract)\n        encoder = FixtureEncoder() if args.fixture else BgeEncoder(args.model_dir)\n        response = DenseRetriever(index, encoder).search(args.question, args.k)\n        print(json.dumps(asdict(response), indent=2, ensure_ascii=False))\n    except (ValueError, TypeError, OSError, RuntimeError, KeyError,\n            ResponseHandlingException, UnexpectedResponse) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n    finally:\n        if client is not None:\n            client.close()\n    return 0\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "setup",
      "title": "Install the locked retrieval package",
      "path": null,
      "blockId": null,
      "phase": "04 · Run fixture and real BGE searches",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12 --link-mode copy",
      "output": "Observed: 92 packages resolved; 90 installed into the new environment."
    },
    {
      "id": "step:41",
      "kind": "setup",
      "title": "List the project files",
      "path": null,
      "blockId": null,
      "phase": "04 · Run fixture and real BGE searches",
      "snapshot": null,
      "command": "ls -a",
      "output": "Expected: .gitignore, .venv, pyproject.toml, README.md (after documentation), src, tests, uv.lock."
    },
    {
      "id": "step:42",
      "kind": "setup",
      "title": "Find the authored Python modules",
      "path": null,
      "blockId": null,
      "phase": "04 · Run fixture and real BGE searches",
      "snapshot": null,
      "command": "find src -name \"*.py\"",
      "output": "Expected: src/dense_vector_retriever/__init__.py, retriever.py, cli.py."
    },
    {
      "id": "step:43",
      "kind": "setup",
      "title": "Seed the earlier fixed-geometry index",
      "path": null,
      "blockId": null,
      "phase": "04 · Run fixture and real BGE searches",
      "snapshot": null,
      "command": "uv run --locked qdrant-index seed --fixture",
      "output": "{\n  \"upserted\": 3,\n  \"collection\": \"documents\",\n  \"schema\": \"d02-m05-v1\",\n  \"model_id\": \"fixture:geometry-v1\",\n  \"dimensions\": 3,\n  \"point_count\": 3,\n  \"sample\": {\n    \"point_id\": \"42179d54-8096-5532-92ab-2f24c44abaec\",\n    \"node_id\": \"db7c7dc81dbaa57935d0d800c33a2a8cfa0ed676d949a513acb1339600097ad2\",\n    \"file\": \"demo.pdf\",\n    \"page\": 1,\n    \"page_label\": \"1\",\n    \"start\": 0,\n    \"end\": 88,\n    \"model_id\": \"fixture:geometry-v1\"\n  }\n}"
    },
    {
      "id": "step:44",
      "kind": "setup",
      "title": "Retrieve two ranked fixture passages",
      "path": null,
      "blockId": null,
      "phase": "04 · Run fixture and real BGE searches",
      "snapshot": null,
      "command": "uv run --locked dense-retrieve \"fast database lookups\" --fixture --k 2",
      "output": "{\n  \"question\": \"fast database lookups\",\n  \"collection\": \"documents\",\n  \"model_id\": \"fixture:geometry-v1\",\n  \"k\": 2,\n  \"hits\": [\n    {\n      \"point_id\": \"42179d54-8096-5532-92ab-2f24c44abaec\",\n      \"node_id\": \"db7c7dc81dbaa57935d0d800c33a2a8cfa0ed676d949a513acb1339600097ad2\",\n      \"file\": \"demo.pdf\",\n      \"page\": 1,\n      \"page_label\": \"1\",\n      \"start\": 0,\n      \"end\": 88,\n      \"text\": \"A database index lets a query locate matching records quickly without scanning each row.\",\n      \"score\": 1.0,\n      \"rank\": 1\n    },\n    {\n      \"point_id\": \"88b49580-6efa-599d-a17e-d57d6bdeea5d\",\n      \"node_id\": \"947793de03b2bd09016d5b75b92f82f7d04875d2a5f3d6ae013ece42ae583652\",\n      \"file\": \"demo.pdf\",\n      \"page\": 2,\n      \"page_label\": \"2\",\n      \"start\": 0,\n      \"end\": 76,\n      \"text\": \"Database administrators schedule nightly backups and check storage capacity.\",\n      \"score\": 0.8,\n      \"rank\": 2\n    }\n  ]\n}"
    },
    {
      "id": "step:45",
      "kind": "setup",
      "title": "Request more matches than are available",
      "path": null,
      "blockId": null,
      "phase": "04 · Run fixture and real BGE searches",
      "snapshot": null,
      "command": "uv run --locked dense-retrieve \"fast database lookups\" --fixture --k 50",
      "output": "{\n  \"question\": \"fast database lookups\",\n  \"collection\": \"documents\",\n  \"model_id\": \"fixture:geometry-v1\",\n  \"k\": 50,\n  \"hits\": [\n    {\n      \"point_id\": \"42179d54-8096-5532-92ab-2f24c44abaec\",\n      \"node_id\": \"db7c7dc81dbaa57935d0d800c33a2a8cfa0ed676d949a513acb1339600097ad2\",\n      \"file\": \"demo.pdf\",\n      \"page\": 1,\n      \"page_label\": \"1\",\n      \"start\": 0,\n      \"end\": 88,\n      \"text\": \"A database index lets a query locate matching records quickly without scanning each row.\",\n      \"score\": 1.0,\n      \"rank\": 1\n    },\n    {\n      \"point_id\": \"88b49580-6efa-599d-a17e-d57d6bdeea5d\",\n      \"node_id\": \"947793de03b2bd09016d5b75b92f82f7d04875d2a5f3d6ae013ece42ae583652\",\n      \"file\": \"demo.pdf\",\n      \"page\": 2,\n      \"page_label\": \"2\",\n      \"start\": 0,\n      \"end\": 76,\n      \"text\": \"Database administrators schedule nightly backups and check storage capacity.\",\n      \"score\": 0.8,\n      \"rank\": 2\n    },\n    {\n      \"point_id\": \"7fb95c3b-51f0-5e18-96dd-bf81f2511829\",\n      \"node_id\": \"a3a2999f8685177718c29e6ac8a8fd981008bcbc78f043f1f619976d11315356\",\n      \"file\": \"demo.pdf\",\n      \"page\": 3,\n      \"page_label\": \"3\",\n      \"start\": 0,\n      \"end\": 53,\n      \"text\": \"A green parrot feeds on berries in a tropical forest.\",\n      \"score\": 0.0,\n      \"rank\": 3\n    }\n  ]\n}"
    },
    {
      "id": "step:46",
      "kind": "setup",
      "title": "Demonstrate the result-limit error",
      "path": null,
      "blockId": null,
      "phase": "04 · Run fixture and real BGE searches",
      "snapshot": null,
      "command": "uv run --locked dense-retrieve \"fast database lookups\" --fixture --k 0",
      "output": "Error: k must be an integer from 1 to 50."
    },
    {
      "id": "step:47",
      "kind": "setup",
      "title": "Create a compatible but empty collection",
      "path": null,
      "blockId": null,
      "phase": "04 · Run fixture and real BGE searches",
      "snapshot": null,
      "command": "uv run --locked python -c 'from qdrant_client import QdrantClient; from qdrant_document_index.index import Contract, DocumentIndex; from local_text_embedding.fixture import FIXTURE_ID; c=QdrantClient(path=\".qdrant-index\"); DocumentIndex(c,\"empty\",Contract(FIXTURE_ID,3),create=True); c.close()'",
      "output": "Observed: exit 0; an empty collection was created using the M05 contract."
    },
    {
      "id": "step:48",
      "kind": "setup",
      "title": "Query the empty compatible collection",
      "path": null,
      "blockId": null,
      "phase": "04 · Run fixture and real BGE searches",
      "snapshot": null,
      "command": "uv run --locked dense-retrieve \"fast database lookups\" --collection empty --fixture --k 3",
      "output": "{\n  \"question\": \"fast database lookups\",\n  \"collection\": \"empty\",\n  \"model_id\": \"fixture:geometry-v1\",\n  \"k\": 3,\n  \"hits\": []\n}"
    },
    {
      "id": "step:49",
      "kind": "setup",
      "title": "Locate the previously downloaded BGE artifacts",
      "path": null,
      "blockId": null,
      "phase": "04 · Run fixture and real BGE searches",
      "snapshot": null,
      "command": "model_dir=../../ai-d02-m04-local-text-embedding/project/model",
      "output": "Expected: model_dir points to the earlier pinned ONNX model and tokenizer."
    },
    {
      "id": "step:50",
      "kind": "setup",
      "title": "Seed three real BGE document vectors",
      "path": null,
      "blockId": null,
      "phase": "04 · Run fixture and real BGE searches",
      "snapshot": null,
      "command": "uv run --locked qdrant-index seed --collection documents_bge --model-dir \"$model_dir\"",
      "output": "{\n  \"upserted\": 3,\n  \"collection\": \"documents_bge\",\n  \"schema\": \"d02-m05-v1\",\n  \"model_id\": \"BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1\",\n  \"dimensions\": 384,\n  \"point_count\": 3,\n  \"sample\": {\n    \"point_id\": \"42179d54-8096-5532-92ab-2f24c44abaec\",\n    \"node_id\": \"db7c7dc81dbaa57935d0d800c33a2a8cfa0ed676d949a513acb1339600097ad2\",\n    \"file\": \"demo.pdf\",\n    \"page\": 1,\n    \"page_label\": \"1\",\n    \"start\": 0,\n    \"end\": 88,\n    \"model_id\": \"BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1\"\n  }\n}"
    },
    {
      "id": "step:51",
      "kind": "setup",
      "title": "Search using wording close to the source",
      "path": null,
      "blockId": null,
      "phase": "04 · Run fixture and real BGE searches",
      "snapshot": null,
      "command": "uv run --locked dense-retrieve \"How does a database index locate matching records quickly?\" --collection documents_bge --model-dir \"$model_dir\" --k 2",
      "output": "{\n  \"question\": \"How does a database index locate matching records quickly?\",\n  \"collection\": \"documents_bge\",\n  \"model_id\": \"BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1\",\n  \"k\": 2,\n  \"hits\": [\n    {\n      \"point_id\": \"42179d54-8096-5532-92ab-2f24c44abaec\",\n      \"node_id\": \"db7c7dc81dbaa57935d0d800c33a2a8cfa0ed676d949a513acb1339600097ad2\",\n      \"file\": \"demo.pdf\",\n      \"page\": 1,\n      \"page_label\": \"1\",\n      \"start\": 0,\n      \"end\": 88,\n      \"text\": \"A database index lets a query locate matching records quickly without scanning each row.\",\n      \"score\": 0.8741421166599902,\n      \"rank\": 1\n    },\n    {\n      \"point_id\": \"88b49580-6efa-599d-a17e-d57d6bdeea5d\",\n      \"node_id\": \"947793de03b2bd09016d5b75b92f82f7d04875d2a5f3d6ae013ece42ae583652\",\n      \"file\": \"demo.pdf\",\n      \"page\": 2,\n      \"page_label\": \"2\",\n      \"start\": 0,\n      \"end\": 76,\n      \"text\": \"Database administrators schedule nightly backups and check storage capacity.\",\n      \"score\": 0.5472868102418835,\n      \"rank\": 2\n    }\n  ]\n}"
    },
    {
      "id": "step:52",
      "kind": "setup",
      "title": "Search the same collection with a paraphrase",
      "path": null,
      "blockId": null,
      "phase": "04 · Run fixture and real BGE searches",
      "snapshot": null,
      "command": "uv run --locked dense-retrieve \"How can a search find rows without examining every record?\" --collection documents_bge --model-dir \"$model_dir\" --k 2",
      "output": "{\n  \"question\": \"How can a search find rows without examining every record?\",\n  \"collection\": \"documents_bge\",\n  \"model_id\": \"BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1\",\n  \"k\": 2,\n  \"hits\": [\n    {\n      \"point_id\": \"42179d54-8096-5532-92ab-2f24c44abaec\",\n      \"node_id\": \"db7c7dc81dbaa57935d0d800c33a2a8cfa0ed676d949a513acb1339600097ad2\",\n      \"file\": \"demo.pdf\",\n      \"page\": 1,\n      \"page_label\": \"1\",\n      \"start\": 0,\n      \"end\": 88,\n      \"text\": \"A database index lets a query locate matching records quickly without scanning each row.\",\n      \"score\": 0.8071288825216308,\n      \"rank\": 1\n    },\n    {\n      \"point_id\": \"88b49580-6efa-599d-a17e-d57d6bdeea5d\",\n      \"node_id\": \"947793de03b2bd09016d5b75b92f82f7d04875d2a5f3d6ae013ece42ae583652\",\n      \"file\": \"demo.pdf\",\n      \"page\": 2,\n      \"page_label\": \"2\",\n      \"start\": 0,\n      \"end\": 76,\n      \"text\": \"Database administrators schedule nightly backups and check storage capacity.\",\n      \"score\": 0.4758512736607056,\n      \"rank\": 2\n    }\n  ]\n}"
    },
    {
      "id": "step:53",
      "kind": "setup",
      "title": "Refuse an incompatible model at retrieval time",
      "path": null,
      "blockId": null,
      "phase": "04 · Run fixture and real BGE searches",
      "snapshot": null,
      "command": "uv run --locked dense-retrieve \"fast database lookups\" --collection documents_bge --fixture --k 2",
      "output": "Error: Collection model/schema identity mismatch; use a new collection."
    },
    {
      "id": "step:54",
      "kind": "setup",
      "title": "Verify the collection was unchanged by retrieval",
      "path": null,
      "blockId": null,
      "phase": "04 · Run fixture and real BGE searches",
      "snapshot": null,
      "command": "uv run --locked qdrant-index inspect --collection documents_bge --model-dir \"$model_dir\"",
      "output": "{\n  \"collection\": \"documents_bge\",\n  \"schema\": \"d02-m05-v1\",\n  \"model_id\": \"BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1\",\n  \"dimensions\": 384,\n  \"point_count\": 3,\n  \"sample\": {\n    \"point_id\": \"42179d54-8096-5532-92ab-2f24c44abaec\",\n    \"node_id\": \"db7c7dc81dbaa57935d0d800c33a2a8cfa0ed676d949a513acb1339600097ad2\",\n    \"file\": \"demo.pdf\",\n    \"page\": 1,\n    \"page_label\": \"1\",\n    \"start\": 0,\n    \"end\": 88,\n    \"model_id\": \"BAAI/bge-small-en-v1.5@5c38ec7c405ec4b44b94cc5a9bb96e735b38267a:cls-l2-query-prefix-v1\"\n  }\n}"
    },
    {
      "id": "file:tests/test_retriever.py",
      "kind": "file",
      "title": "Create tests/test_retriever.py",
      "path": "tests/test_retriever.py",
      "blockId": null,
      "phase": "05 · Verify result limits and evidence",
      "snapshot": "",
      "command": "touch tests/test_retriever.py",
      "output": "Expected: empty tests/test_retriever.py created."
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Import the real database and regression-test tools",
      "path": "tests/test_retriever.py",
      "blockId": "tests/test_retriever.py#block1",
      "phase": "05 · Verify result limits and evidence",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom local_text_embedding.fixture import FIXTURE_ID, QUERY, FixtureEncoder, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:57",
      "kind": "block",
      "title": "Construct an isolated temporary collection",
      "path": "tests/test_retriever.py",
      "blockId": "tests/test_retriever.py#block2",
      "phase": "05 · Verify result limits and evidence",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom local_text_embedding.fixture import FIXTURE_ID, QUERY, FixtureEncoder, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\n\nfrom dense_vector_retriever.retriever import DenseRetriever\n\n\n@pytest.fixture\ndef index(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"vectors\"))) as client:\n        yield DocumentIndex(client, \"documents\", Contract(FIXTURE_ID, 3), create=True)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Prepare three original embedded chunks for tests",
      "path": "tests/test_retriever.py",
      "blockId": "tests/test_retriever.py#block3",
      "phase": "05 · Verify result limits and evidence",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom local_text_embedding.fixture import FIXTURE_ID, QUERY, FixtureEncoder, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\n\nfrom dense_vector_retriever.retriever import DenseRetriever\n\n\n@pytest.fixture\ndef index(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"vectors\"))) as client:\n        yield DocumentIndex(client, \"documents\", Contract(FIXTURE_ID, 3), create=True)\n\n\n@pytest.fixture\ndef seeded(index):\n    index.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n    return index\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Prove the ranked top-two hits and gold page",
      "path": "tests/test_retriever.py",
      "blockId": "tests/test_retriever.py#block4",
      "phase": "05 · Verify result limits and evidence",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom local_text_embedding.fixture import FIXTURE_ID, QUERY, FixtureEncoder, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\n\nfrom dense_vector_retriever.retriever import DenseRetriever\n\n\n@pytest.fixture\ndef index(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"vectors\"))) as client:\n        yield DocumentIndex(client, \"documents\", Contract(FIXTURE_ID, 3), create=True)\n\n\n@pytest.fixture\ndef seeded(index):\n    index.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n    return index\n\n\ndef test_top_two_gold_page_and_scores(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)\n    assert response.k == 2 and response.model_id == FIXTURE_ID\n    assert [hit.rank for hit in response.hits] == [1, 2]\n    assert [(hit.file, hit.page) for hit in response.hits] == [(\"demo.pdf\", 1), (\"demo.pdf\", 2)]\n    assert [hit.score for hit in response.hits] == pytest.approx([1.0, 0.8])\n    assert response.hits[0].text == sample_chunks()[0].text\n    assert response.hits[0].node_id == sample_chunks()[0].node_id\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Check small and oversized valid requests",
      "path": "tests/test_retriever.py",
      "blockId": "tests/test_retriever.py#block5",
      "phase": "05 · Verify result limits and evidence",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom local_text_embedding.fixture import FIXTURE_ID, QUERY, FixtureEncoder, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\n\nfrom dense_vector_retriever.retriever import DenseRetriever\n\n\n@pytest.fixture\ndef index(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"vectors\"))) as client:\n        yield DocumentIndex(client, \"documents\", Contract(FIXTURE_ID, 3), create=True)\n\n\n@pytest.fixture\ndef seeded(index):\n    index.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n    return index\n\n\ndef test_top_two_gold_page_and_scores(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)\n    assert response.k == 2 and response.model_id == FIXTURE_ID\n    assert [hit.rank for hit in response.hits] == [1, 2]\n    assert [(hit.file, hit.page) for hit in response.hits] == [(\"demo.pdf\", 1), (\"demo.pdf\", 2)]\n    assert [hit.score for hit in response.hits] == pytest.approx([1.0, 0.8])\n    assert response.hits[0].text == sample_chunks()[0].text\n    assert response.hits[0].node_id == sample_chunks()[0].node_id\n\n\ndef test_limit_one(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1).hits\n    assert len(hits) == 1 and hits[0].page == 1\n\n\ndef test_k_larger_than_collection(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 50).hits\n    assert len(hits) == 3 and [h.page for h in hits] == [1, 2, 3]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Reject six forms of invalid k",
      "path": "tests/test_retriever.py",
      "blockId": "tests/test_retriever.py#block6",
      "phase": "05 · Verify result limits and evidence",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom local_text_embedding.fixture import FIXTURE_ID, QUERY, FixtureEncoder, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\n\nfrom dense_vector_retriever.retriever import DenseRetriever\n\n\n@pytest.fixture\ndef index(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"vectors\"))) as client:\n        yield DocumentIndex(client, \"documents\", Contract(FIXTURE_ID, 3), create=True)\n\n\n@pytest.fixture\ndef seeded(index):\n    index.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n    return index\n\n\ndef test_top_two_gold_page_and_scores(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)\n    assert response.k == 2 and response.model_id == FIXTURE_ID\n    assert [hit.rank for hit in response.hits] == [1, 2]\n    assert [(hit.file, hit.page) for hit in response.hits] == [(\"demo.pdf\", 1), (\"demo.pdf\", 2)]\n    assert [hit.score for hit in response.hits] == pytest.approx([1.0, 0.8])\n    assert response.hits[0].text == sample_chunks()[0].text\n    assert response.hits[0].node_id == sample_chunks()[0].node_id\n\n\ndef test_limit_one(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1).hits\n    assert len(hits) == 1 and hits[0].page == 1\n\n\ndef test_k_larger_than_collection(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 50).hits\n    assert len(hits) == 3 and [h.page for h in hits] == [1, 2, 3]\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, 51, True, 1.5, \"2\"])\ndef test_reject_invalid_k(seeded, k):\n    with pytest.raises(ValueError, match=\"k must be\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, k)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Distinguish valid empty results and blank questions",
      "path": "tests/test_retriever.py",
      "blockId": "tests/test_retriever.py#block7",
      "phase": "05 · Verify result limits and evidence",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom local_text_embedding.fixture import FIXTURE_ID, QUERY, FixtureEncoder, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\n\nfrom dense_vector_retriever.retriever import DenseRetriever\n\n\n@pytest.fixture\ndef index(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"vectors\"))) as client:\n        yield DocumentIndex(client, \"documents\", Contract(FIXTURE_ID, 3), create=True)\n\n\n@pytest.fixture\ndef seeded(index):\n    index.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n    return index\n\n\ndef test_top_two_gold_page_and_scores(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)\n    assert response.k == 2 and response.model_id == FIXTURE_ID\n    assert [hit.rank for hit in response.hits] == [1, 2]\n    assert [(hit.file, hit.page) for hit in response.hits] == [(\"demo.pdf\", 1), (\"demo.pdf\", 2)]\n    assert [hit.score for hit in response.hits] == pytest.approx([1.0, 0.8])\n    assert response.hits[0].text == sample_chunks()[0].text\n    assert response.hits[0].node_id == sample_chunks()[0].node_id\n\n\ndef test_limit_one(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1).hits\n    assert len(hits) == 1 and hits[0].page == 1\n\n\ndef test_k_larger_than_collection(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 50).hits\n    assert len(hits) == 3 and [h.page for h in hits] == [1, 2, 3]\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, 51, True, 1.5, \"2\"])\ndef test_reject_invalid_k(seeded, k):\n    with pytest.raises(ValueError, match=\"k must be\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, k)\n\n\ndef test_empty_collection(index):\n    assert DenseRetriever(index, FixtureEncoder()).search(QUERY, 3).hits == ()\n    assert index.count() == 0\n\n\ndef test_blank_question(seeded):\n    with pytest.raises(ValueError, match=\"Question must not be empty\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(\"   \", 2)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Normalize outer whitespace and refuse another model",
      "path": "tests/test_retriever.py",
      "blockId": "tests/test_retriever.py#block8",
      "phase": "05 · Verify result limits and evidence",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom local_text_embedding.fixture import FIXTURE_ID, QUERY, FixtureEncoder, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\n\nfrom dense_vector_retriever.retriever import DenseRetriever\n\n\n@pytest.fixture\ndef index(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"vectors\"))) as client:\n        yield DocumentIndex(client, \"documents\", Contract(FIXTURE_ID, 3), create=True)\n\n\n@pytest.fixture\ndef seeded(index):\n    index.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n    return index\n\n\ndef test_top_two_gold_page_and_scores(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)\n    assert response.k == 2 and response.model_id == FIXTURE_ID\n    assert [hit.rank for hit in response.hits] == [1, 2]\n    assert [(hit.file, hit.page) for hit in response.hits] == [(\"demo.pdf\", 1), (\"demo.pdf\", 2)]\n    assert [hit.score for hit in response.hits] == pytest.approx([1.0, 0.8])\n    assert response.hits[0].text == sample_chunks()[0].text\n    assert response.hits[0].node_id == sample_chunks()[0].node_id\n\n\ndef test_limit_one(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1).hits\n    assert len(hits) == 1 and hits[0].page == 1\n\n\ndef test_k_larger_than_collection(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 50).hits\n    assert len(hits) == 3 and [h.page for h in hits] == [1, 2, 3]\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, 51, True, 1.5, \"2\"])\ndef test_reject_invalid_k(seeded, k):\n    with pytest.raises(ValueError, match=\"k must be\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, k)\n\n\ndef test_empty_collection(index):\n    assert DenseRetriever(index, FixtureEncoder()).search(QUERY, 3).hits == ()\n    assert index.count() == 0\n\n\ndef test_blank_question(seeded):\n    with pytest.raises(ValueError, match=\"Question must not be empty\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(\"   \", 2)\n\n\ndef test_strips_outer_whitespace(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(\"  \" + QUERY + \" \", 2)\n    assert response.question == QUERY\n\n\ndef test_wrong_model_same_dimensions(seeded):\n    retriever = DenseRetriever(seeded, FixtureEncoder())\n    with pytest.raises(ValueError, match=\"Embedding model identity mismatch\"):\n        retriever.search_vector(Embedding(\"other:model\", (3, 4, 0)), 2)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:64",
      "kind": "block",
      "title": "Reject incorrect dimensions and zero direction",
      "path": "tests/test_retriever.py",
      "blockId": "tests/test_retriever.py#block9",
      "phase": "05 · Verify result limits and evidence",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom local_text_embedding.fixture import FIXTURE_ID, QUERY, FixtureEncoder, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\n\nfrom dense_vector_retriever.retriever import DenseRetriever\n\n\n@pytest.fixture\ndef index(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"vectors\"))) as client:\n        yield DocumentIndex(client, \"documents\", Contract(FIXTURE_ID, 3), create=True)\n\n\n@pytest.fixture\ndef seeded(index):\n    index.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n    return index\n\n\ndef test_top_two_gold_page_and_scores(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)\n    assert response.k == 2 and response.model_id == FIXTURE_ID\n    assert [hit.rank for hit in response.hits] == [1, 2]\n    assert [(hit.file, hit.page) for hit in response.hits] == [(\"demo.pdf\", 1), (\"demo.pdf\", 2)]\n    assert [hit.score for hit in response.hits] == pytest.approx([1.0, 0.8])\n    assert response.hits[0].text == sample_chunks()[0].text\n    assert response.hits[0].node_id == sample_chunks()[0].node_id\n\n\ndef test_limit_one(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1).hits\n    assert len(hits) == 1 and hits[0].page == 1\n\n\ndef test_k_larger_than_collection(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 50).hits\n    assert len(hits) == 3 and [h.page for h in hits] == [1, 2, 3]\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, 51, True, 1.5, \"2\"])\ndef test_reject_invalid_k(seeded, k):\n    with pytest.raises(ValueError, match=\"k must be\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, k)\n\n\ndef test_empty_collection(index):\n    assert DenseRetriever(index, FixtureEncoder()).search(QUERY, 3).hits == ()\n    assert index.count() == 0\n\n\ndef test_blank_question(seeded):\n    with pytest.raises(ValueError, match=\"Question must not be empty\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(\"   \", 2)\n\n\ndef test_strips_outer_whitespace(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(\"  \" + QUERY + \" \", 2)\n    assert response.question == QUERY\n\n\ndef test_wrong_model_same_dimensions(seeded):\n    retriever = DenseRetriever(seeded, FixtureEncoder())\n    with pytest.raises(ValueError, match=\"Embedding model identity mismatch\"):\n        retriever.search_vector(Embedding(\"other:model\", (3, 4, 0)), 2)\n\n\ndef test_wrong_dimensions(seeded):\n    retriever = DenseRetriever(seeded, FixtureEncoder())\n    with pytest.raises(ValueError, match=\"Embedding dimension mismatch\"):\n        retriever.search_vector(Embedding(FIXTURE_ID, (3, 4)), 2)\n\n\ndef test_zero_query(seeded):\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        DenseRetriever(seeded, FixtureEncoder()).search_vector(Embedding(FIXTURE_ID, (0, 0, 0)), 2)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Reject an incompatible query encoder at construction",
      "path": "tests/test_retriever.py",
      "blockId": "tests/test_retriever.py#block10",
      "phase": "05 · Verify result limits and evidence",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom local_text_embedding.fixture import FIXTURE_ID, QUERY, FixtureEncoder, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\n\nfrom dense_vector_retriever.retriever import DenseRetriever\n\n\n@pytest.fixture\ndef index(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"vectors\"))) as client:\n        yield DocumentIndex(client, \"documents\", Contract(FIXTURE_ID, 3), create=True)\n\n\n@pytest.fixture\ndef seeded(index):\n    index.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n    return index\n\n\ndef test_top_two_gold_page_and_scores(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)\n    assert response.k == 2 and response.model_id == FIXTURE_ID\n    assert [hit.rank for hit in response.hits] == [1, 2]\n    assert [(hit.file, hit.page) for hit in response.hits] == [(\"demo.pdf\", 1), (\"demo.pdf\", 2)]\n    assert [hit.score for hit in response.hits] == pytest.approx([1.0, 0.8])\n    assert response.hits[0].text == sample_chunks()[0].text\n    assert response.hits[0].node_id == sample_chunks()[0].node_id\n\n\ndef test_limit_one(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1).hits\n    assert len(hits) == 1 and hits[0].page == 1\n\n\ndef test_k_larger_than_collection(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 50).hits\n    assert len(hits) == 3 and [h.page for h in hits] == [1, 2, 3]\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, 51, True, 1.5, \"2\"])\ndef test_reject_invalid_k(seeded, k):\n    with pytest.raises(ValueError, match=\"k must be\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, k)\n\n\ndef test_empty_collection(index):\n    assert DenseRetriever(index, FixtureEncoder()).search(QUERY, 3).hits == ()\n    assert index.count() == 0\n\n\ndef test_blank_question(seeded):\n    with pytest.raises(ValueError, match=\"Question must not be empty\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(\"   \", 2)\n\n\ndef test_strips_outer_whitespace(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(\"  \" + QUERY + \" \", 2)\n    assert response.question == QUERY\n\n\ndef test_wrong_model_same_dimensions(seeded):\n    retriever = DenseRetriever(seeded, FixtureEncoder())\n    with pytest.raises(ValueError, match=\"Embedding model identity mismatch\"):\n        retriever.search_vector(Embedding(\"other:model\", (3, 4, 0)), 2)\n\n\ndef test_wrong_dimensions(seeded):\n    retriever = DenseRetriever(seeded, FixtureEncoder())\n    with pytest.raises(ValueError, match=\"Embedding dimension mismatch\"):\n        retriever.search_vector(Embedding(FIXTURE_ID, (3, 4)), 2)\n\n\ndef test_zero_query(seeded):\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        DenseRetriever(seeded, FixtureEncoder()).search_vector(Embedding(FIXTURE_ID, (0, 0, 0)), 2)\n\n\ndef test_wrong_encoder(seeded):\n    encoder = FixtureEncoder()\n    encoder.model_id = \"other:model\"\n    with pytest.raises(ValueError, match=\"Query encoder model identity mismatch\"):\n        DenseRetriever(seeded, encoder)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Capture ranked evidence before closing a disk client",
      "path": "tests/test_retriever.py",
      "blockId": "tests/test_retriever.py#block11",
      "phase": "05 · Verify result limits and evidence",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom local_text_embedding.fixture import FIXTURE_ID, QUERY, FixtureEncoder, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\n\nfrom dense_vector_retriever.retriever import DenseRetriever\n\n\n@pytest.fixture\ndef index(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"vectors\"))) as client:\n        yield DocumentIndex(client, \"documents\", Contract(FIXTURE_ID, 3), create=True)\n\n\n@pytest.fixture\ndef seeded(index):\n    index.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n    return index\n\n\ndef test_top_two_gold_page_and_scores(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)\n    assert response.k == 2 and response.model_id == FIXTURE_ID\n    assert [hit.rank for hit in response.hits] == [1, 2]\n    assert [(hit.file, hit.page) for hit in response.hits] == [(\"demo.pdf\", 1), (\"demo.pdf\", 2)]\n    assert [hit.score for hit in response.hits] == pytest.approx([1.0, 0.8])\n    assert response.hits[0].text == sample_chunks()[0].text\n    assert response.hits[0].node_id == sample_chunks()[0].node_id\n\n\ndef test_limit_one(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1).hits\n    assert len(hits) == 1 and hits[0].page == 1\n\n\ndef test_k_larger_than_collection(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 50).hits\n    assert len(hits) == 3 and [h.page for h in hits] == [1, 2, 3]\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, 51, True, 1.5, \"2\"])\ndef test_reject_invalid_k(seeded, k):\n    with pytest.raises(ValueError, match=\"k must be\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, k)\n\n\ndef test_empty_collection(index):\n    assert DenseRetriever(index, FixtureEncoder()).search(QUERY, 3).hits == ()\n    assert index.count() == 0\n\n\ndef test_blank_question(seeded):\n    with pytest.raises(ValueError, match=\"Question must not be empty\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(\"   \", 2)\n\n\ndef test_strips_outer_whitespace(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(\"  \" + QUERY + \" \", 2)\n    assert response.question == QUERY\n\n\ndef test_wrong_model_same_dimensions(seeded):\n    retriever = DenseRetriever(seeded, FixtureEncoder())\n    with pytest.raises(ValueError, match=\"Embedding model identity mismatch\"):\n        retriever.search_vector(Embedding(\"other:model\", (3, 4, 0)), 2)\n\n\ndef test_wrong_dimensions(seeded):\n    retriever = DenseRetriever(seeded, FixtureEncoder())\n    with pytest.raises(ValueError, match=\"Embedding dimension mismatch\"):\n        retriever.search_vector(Embedding(FIXTURE_ID, (3, 4)), 2)\n\n\ndef test_zero_query(seeded):\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        DenseRetriever(seeded, FixtureEncoder()).search_vector(Embedding(FIXTURE_ID, (0, 0, 0)), 2)\n\n\ndef test_wrong_encoder(seeded):\n    encoder = FixtureEncoder()\n    encoder.model_id = \"other:model\"\n    with pytest.raises(ValueError, match=\"Query encoder model identity mismatch\"):\n        DenseRetriever(seeded, encoder)\n\n\ndef test_reopen_without_writing(tmp_path):\n    folder = str(tmp_path / \"persisted\")\n    contract = Contract(FIXTURE_ID, 3)\n    with closing(QdrantClient(path=folder)) as client:\n        original = DocumentIndex(client, \"docs\", contract, create=True)\n        original.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n        before = DenseRetriever(original, FixtureEncoder()).search(QUERY, 3)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Reopen and compare source evidence with score tolerance",
      "path": "tests/test_retriever.py",
      "blockId": "tests/test_retriever.py#block12",
      "phase": "05 · Verify result limits and evidence",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom local_text_embedding.fixture import FIXTURE_ID, QUERY, FixtureEncoder, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\n\nfrom dense_vector_retriever.retriever import DenseRetriever\n\n\n@pytest.fixture\ndef index(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"vectors\"))) as client:\n        yield DocumentIndex(client, \"documents\", Contract(FIXTURE_ID, 3), create=True)\n\n\n@pytest.fixture\ndef seeded(index):\n    index.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n    return index\n\n\ndef test_top_two_gold_page_and_scores(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)\n    assert response.k == 2 and response.model_id == FIXTURE_ID\n    assert [hit.rank for hit in response.hits] == [1, 2]\n    assert [(hit.file, hit.page) for hit in response.hits] == [(\"demo.pdf\", 1), (\"demo.pdf\", 2)]\n    assert [hit.score for hit in response.hits] == pytest.approx([1.0, 0.8])\n    assert response.hits[0].text == sample_chunks()[0].text\n    assert response.hits[0].node_id == sample_chunks()[0].node_id\n\n\ndef test_limit_one(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1).hits\n    assert len(hits) == 1 and hits[0].page == 1\n\n\ndef test_k_larger_than_collection(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 50).hits\n    assert len(hits) == 3 and [h.page for h in hits] == [1, 2, 3]\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, 51, True, 1.5, \"2\"])\ndef test_reject_invalid_k(seeded, k):\n    with pytest.raises(ValueError, match=\"k must be\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, k)\n\n\ndef test_empty_collection(index):\n    assert DenseRetriever(index, FixtureEncoder()).search(QUERY, 3).hits == ()\n    assert index.count() == 0\n\n\ndef test_blank_question(seeded):\n    with pytest.raises(ValueError, match=\"Question must not be empty\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(\"   \", 2)\n\n\ndef test_strips_outer_whitespace(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(\"  \" + QUERY + \" \", 2)\n    assert response.question == QUERY\n\n\ndef test_wrong_model_same_dimensions(seeded):\n    retriever = DenseRetriever(seeded, FixtureEncoder())\n    with pytest.raises(ValueError, match=\"Embedding model identity mismatch\"):\n        retriever.search_vector(Embedding(\"other:model\", (3, 4, 0)), 2)\n\n\ndef test_wrong_dimensions(seeded):\n    retriever = DenseRetriever(seeded, FixtureEncoder())\n    with pytest.raises(ValueError, match=\"Embedding dimension mismatch\"):\n        retriever.search_vector(Embedding(FIXTURE_ID, (3, 4)), 2)\n\n\ndef test_zero_query(seeded):\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        DenseRetriever(seeded, FixtureEncoder()).search_vector(Embedding(FIXTURE_ID, (0, 0, 0)), 2)\n\n\ndef test_wrong_encoder(seeded):\n    encoder = FixtureEncoder()\n    encoder.model_id = \"other:model\"\n    with pytest.raises(ValueError, match=\"Query encoder model identity mismatch\"):\n        DenseRetriever(seeded, encoder)\n\n\ndef test_reopen_without_writing(tmp_path):\n    folder = str(tmp_path / \"persisted\")\n    contract = Contract(FIXTURE_ID, 3)\n    with closing(QdrantClient(path=folder)) as client:\n        original = DocumentIndex(client, \"docs\", contract, create=True)\n        original.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n        before = DenseRetriever(original, FixtureEncoder()).search(QUERY, 3)\n    with closing(QdrantClient(path=folder)) as client:\n        reopened = DocumentIndex(client, \"docs\", contract)\n        after = DenseRetriever(reopened, FixtureEncoder()).search(QUERY, 3)\n        assert [replace(h, score=0) for h in after.hits] == [replace(h, score=0) for h in before.hits]\n        assert [h.score for h in after.hits] == pytest.approx([h.score for h in before.hits])\n        assert reopened.count() == 3\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:68",
      "kind": "block",
      "title": "Verify missing collections are not created during reads",
      "path": "tests/test_retriever.py",
      "blockId": "tests/test_retriever.py#block13",
      "phase": "05 · Verify result limits and evidence",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom local_text_embedding.fixture import FIXTURE_ID, QUERY, FixtureEncoder, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\n\nfrom dense_vector_retriever.retriever import DenseRetriever\n\n\n@pytest.fixture\ndef index(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"vectors\"))) as client:\n        yield DocumentIndex(client, \"documents\", Contract(FIXTURE_ID, 3), create=True)\n\n\n@pytest.fixture\ndef seeded(index):\n    index.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n    return index\n\n\ndef test_top_two_gold_page_and_scores(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)\n    assert response.k == 2 and response.model_id == FIXTURE_ID\n    assert [hit.rank for hit in response.hits] == [1, 2]\n    assert [(hit.file, hit.page) for hit in response.hits] == [(\"demo.pdf\", 1), (\"demo.pdf\", 2)]\n    assert [hit.score for hit in response.hits] == pytest.approx([1.0, 0.8])\n    assert response.hits[0].text == sample_chunks()[0].text\n    assert response.hits[0].node_id == sample_chunks()[0].node_id\n\n\ndef test_limit_one(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1).hits\n    assert len(hits) == 1 and hits[0].page == 1\n\n\ndef test_k_larger_than_collection(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 50).hits\n    assert len(hits) == 3 and [h.page for h in hits] == [1, 2, 3]\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, 51, True, 1.5, \"2\"])\ndef test_reject_invalid_k(seeded, k):\n    with pytest.raises(ValueError, match=\"k must be\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, k)\n\n\ndef test_empty_collection(index):\n    assert DenseRetriever(index, FixtureEncoder()).search(QUERY, 3).hits == ()\n    assert index.count() == 0\n\n\ndef test_blank_question(seeded):\n    with pytest.raises(ValueError, match=\"Question must not be empty\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(\"   \", 2)\n\n\ndef test_strips_outer_whitespace(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(\"  \" + QUERY + \" \", 2)\n    assert response.question == QUERY\n\n\ndef test_wrong_model_same_dimensions(seeded):\n    retriever = DenseRetriever(seeded, FixtureEncoder())\n    with pytest.raises(ValueError, match=\"Embedding model identity mismatch\"):\n        retriever.search_vector(Embedding(\"other:model\", (3, 4, 0)), 2)\n\n\ndef test_wrong_dimensions(seeded):\n    retriever = DenseRetriever(seeded, FixtureEncoder())\n    with pytest.raises(ValueError, match=\"Embedding dimension mismatch\"):\n        retriever.search_vector(Embedding(FIXTURE_ID, (3, 4)), 2)\n\n\ndef test_zero_query(seeded):\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        DenseRetriever(seeded, FixtureEncoder()).search_vector(Embedding(FIXTURE_ID, (0, 0, 0)), 2)\n\n\ndef test_wrong_encoder(seeded):\n    encoder = FixtureEncoder()\n    encoder.model_id = \"other:model\"\n    with pytest.raises(ValueError, match=\"Query encoder model identity mismatch\"):\n        DenseRetriever(seeded, encoder)\n\n\ndef test_reopen_without_writing(tmp_path):\n    folder = str(tmp_path / \"persisted\")\n    contract = Contract(FIXTURE_ID, 3)\n    with closing(QdrantClient(path=folder)) as client:\n        original = DocumentIndex(client, \"docs\", contract, create=True)\n        original.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n        before = DenseRetriever(original, FixtureEncoder()).search(QUERY, 3)\n    with closing(QdrantClient(path=folder)) as client:\n        reopened = DocumentIndex(client, \"docs\", contract)\n        after = DenseRetriever(reopened, FixtureEncoder()).search(QUERY, 3)\n        assert [replace(h, score=0) for h in after.hits] == [replace(h, score=0) for h in before.hits]\n        assert [h.score for h in after.hits] == pytest.approx([h.score for h in before.hits])\n        assert reopened.count() == 3\n\n\ndef test_missing_collection_is_not_created(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"missing\"))) as client:\n        with pytest.raises(ValueError, match=\"Collection not found\"):\n            DocumentIndex(client, \"absent\", Contract(FIXTURE_ID, 3))\n        assert not client.collection_exists(\"absent\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Order equal returned scores by point ID",
      "path": "tests/test_retriever.py",
      "blockId": "tests/test_retriever.py#block14",
      "phase": "05 · Verify result limits and evidence",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom local_text_embedding.fixture import FIXTURE_ID, QUERY, FixtureEncoder, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\n\nfrom dense_vector_retriever.retriever import DenseRetriever\n\n\n@pytest.fixture\ndef index(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"vectors\"))) as client:\n        yield DocumentIndex(client, \"documents\", Contract(FIXTURE_ID, 3), create=True)\n\n\n@pytest.fixture\ndef seeded(index):\n    index.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n    return index\n\n\ndef test_top_two_gold_page_and_scores(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)\n    assert response.k == 2 and response.model_id == FIXTURE_ID\n    assert [hit.rank for hit in response.hits] == [1, 2]\n    assert [(hit.file, hit.page) for hit in response.hits] == [(\"demo.pdf\", 1), (\"demo.pdf\", 2)]\n    assert [hit.score for hit in response.hits] == pytest.approx([1.0, 0.8])\n    assert response.hits[0].text == sample_chunks()[0].text\n    assert response.hits[0].node_id == sample_chunks()[0].node_id\n\n\ndef test_limit_one(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1).hits\n    assert len(hits) == 1 and hits[0].page == 1\n\n\ndef test_k_larger_than_collection(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 50).hits\n    assert len(hits) == 3 and [h.page for h in hits] == [1, 2, 3]\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, 51, True, 1.5, \"2\"])\ndef test_reject_invalid_k(seeded, k):\n    with pytest.raises(ValueError, match=\"k must be\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, k)\n\n\ndef test_empty_collection(index):\n    assert DenseRetriever(index, FixtureEncoder()).search(QUERY, 3).hits == ()\n    assert index.count() == 0\n\n\ndef test_blank_question(seeded):\n    with pytest.raises(ValueError, match=\"Question must not be empty\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(\"   \", 2)\n\n\ndef test_strips_outer_whitespace(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(\"  \" + QUERY + \" \", 2)\n    assert response.question == QUERY\n\n\ndef test_wrong_model_same_dimensions(seeded):\n    retriever = DenseRetriever(seeded, FixtureEncoder())\n    with pytest.raises(ValueError, match=\"Embedding model identity mismatch\"):\n        retriever.search_vector(Embedding(\"other:model\", (3, 4, 0)), 2)\n\n\ndef test_wrong_dimensions(seeded):\n    retriever = DenseRetriever(seeded, FixtureEncoder())\n    with pytest.raises(ValueError, match=\"Embedding dimension mismatch\"):\n        retriever.search_vector(Embedding(FIXTURE_ID, (3, 4)), 2)\n\n\ndef test_zero_query(seeded):\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        DenseRetriever(seeded, FixtureEncoder()).search_vector(Embedding(FIXTURE_ID, (0, 0, 0)), 2)\n\n\ndef test_wrong_encoder(seeded):\n    encoder = FixtureEncoder()\n    encoder.model_id = \"other:model\"\n    with pytest.raises(ValueError, match=\"Query encoder model identity mismatch\"):\n        DenseRetriever(seeded, encoder)\n\n\ndef test_reopen_without_writing(tmp_path):\n    folder = str(tmp_path / \"persisted\")\n    contract = Contract(FIXTURE_ID, 3)\n    with closing(QdrantClient(path=folder)) as client:\n        original = DocumentIndex(client, \"docs\", contract, create=True)\n        original.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n        before = DenseRetriever(original, FixtureEncoder()).search(QUERY, 3)\n    with closing(QdrantClient(path=folder)) as client:\n        reopened = DocumentIndex(client, \"docs\", contract)\n        after = DenseRetriever(reopened, FixtureEncoder()).search(QUERY, 3)\n        assert [replace(h, score=0) for h in after.hits] == [replace(h, score=0) for h in before.hits]\n        assert [h.score for h in after.hits] == pytest.approx([h.score for h in before.hits])\n        assert reopened.count() == 3\n\n\ndef test_missing_collection_is_not_created(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"missing\"))) as client:\n        with pytest.raises(ValueError, match=\"Collection not found\"):\n            DocumentIndex(client, \"absent\", Contract(FIXTURE_ID, 3))\n        assert not client.collection_exists(\"absent\")\n\n\ndef test_tied_scores_order_within_returned_set(index):\n    items = embed_chunks(sample_chunks(), FixtureEncoder())\n    items = [replace(item, embedding=items[0].embedding) for item in items]\n    index.add(items)\n    hits = DenseRetriever(index, FixtureEncoder()).search(QUERY, 3).hits\n    assert [hit.point_id for hit in hits] == sorted(hit.point_id for hit in hits)\n    assert [hit.score for hit in hits] == pytest.approx([1, 1, 1])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Reject a deliberately incomplete adapter response",
      "path": "tests/test_retriever.py",
      "blockId": "tests/test_retriever.py#block15",
      "phase": "05 · Verify result limits and evidence",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom local_text_embedding.fixture import FIXTURE_ID, QUERY, FixtureEncoder, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\n\nfrom dense_vector_retriever.retriever import DenseRetriever\n\n\n@pytest.fixture\ndef index(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"vectors\"))) as client:\n        yield DocumentIndex(client, \"documents\", Contract(FIXTURE_ID, 3), create=True)\n\n\n@pytest.fixture\ndef seeded(index):\n    index.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n    return index\n\n\ndef test_top_two_gold_page_and_scores(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)\n    assert response.k == 2 and response.model_id == FIXTURE_ID\n    assert [hit.rank for hit in response.hits] == [1, 2]\n    assert [(hit.file, hit.page) for hit in response.hits] == [(\"demo.pdf\", 1), (\"demo.pdf\", 2)]\n    assert [hit.score for hit in response.hits] == pytest.approx([1.0, 0.8])\n    assert response.hits[0].text == sample_chunks()[0].text\n    assert response.hits[0].node_id == sample_chunks()[0].node_id\n\n\ndef test_limit_one(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1).hits\n    assert len(hits) == 1 and hits[0].page == 1\n\n\ndef test_k_larger_than_collection(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 50).hits\n    assert len(hits) == 3 and [h.page for h in hits] == [1, 2, 3]\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, 51, True, 1.5, \"2\"])\ndef test_reject_invalid_k(seeded, k):\n    with pytest.raises(ValueError, match=\"k must be\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, k)\n\n\ndef test_empty_collection(index):\n    assert DenseRetriever(index, FixtureEncoder()).search(QUERY, 3).hits == ()\n    assert index.count() == 0\n\n\ndef test_blank_question(seeded):\n    with pytest.raises(ValueError, match=\"Question must not be empty\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(\"   \", 2)\n\n\ndef test_strips_outer_whitespace(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(\"  \" + QUERY + \" \", 2)\n    assert response.question == QUERY\n\n\ndef test_wrong_model_same_dimensions(seeded):\n    retriever = DenseRetriever(seeded, FixtureEncoder())\n    with pytest.raises(ValueError, match=\"Embedding model identity mismatch\"):\n        retriever.search_vector(Embedding(\"other:model\", (3, 4, 0)), 2)\n\n\ndef test_wrong_dimensions(seeded):\n    retriever = DenseRetriever(seeded, FixtureEncoder())\n    with pytest.raises(ValueError, match=\"Embedding dimension mismatch\"):\n        retriever.search_vector(Embedding(FIXTURE_ID, (3, 4)), 2)\n\n\ndef test_zero_query(seeded):\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        DenseRetriever(seeded, FixtureEncoder()).search_vector(Embedding(FIXTURE_ID, (0, 0, 0)), 2)\n\n\ndef test_wrong_encoder(seeded):\n    encoder = FixtureEncoder()\n    encoder.model_id = \"other:model\"\n    with pytest.raises(ValueError, match=\"Query encoder model identity mismatch\"):\n        DenseRetriever(seeded, encoder)\n\n\ndef test_reopen_without_writing(tmp_path):\n    folder = str(tmp_path / \"persisted\")\n    contract = Contract(FIXTURE_ID, 3)\n    with closing(QdrantClient(path=folder)) as client:\n        original = DocumentIndex(client, \"docs\", contract, create=True)\n        original.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n        before = DenseRetriever(original, FixtureEncoder()).search(QUERY, 3)\n    with closing(QdrantClient(path=folder)) as client:\n        reopened = DocumentIndex(client, \"docs\", contract)\n        after = DenseRetriever(reopened, FixtureEncoder()).search(QUERY, 3)\n        assert [replace(h, score=0) for h in after.hits] == [replace(h, score=0) for h in before.hits]\n        assert [h.score for h in after.hits] == pytest.approx([h.score for h in before.hits])\n        assert reopened.count() == 3\n\n\ndef test_missing_collection_is_not_created(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"missing\"))) as client:\n        with pytest.raises(ValueError, match=\"Collection not found\"):\n            DocumentIndex(client, \"absent\", Contract(FIXTURE_ID, 3))\n        assert not client.collection_exists(\"absent\")\n\n\ndef test_tied_scores_order_within_returned_set(index):\n    items = embed_chunks(sample_chunks(), FixtureEncoder())\n    items = [replace(item, embedding=items[0].embedding) for item in items]\n    index.add(items)\n    hits = DenseRetriever(index, FixtureEncoder()).search(QUERY, 3).hits\n    assert [hit.point_id for hit in hits] == sorted(hit.point_id for hit in hits)\n    assert [hit.score for hit in hits] == pytest.approx([1, 1, 1])\n\n\ndef test_reject_incomplete_adapter_results(seeded, monkeypatch):\n    from llama_index.core.vector_stores.types import VectorStoreQueryResult\n    monkeypatch.setattr(type(seeded.store), \"query\", lambda *_: VectorStoreQueryResult())\n    with pytest.raises(ValueError, match=\"Incomplete vector store response\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "block",
      "title": "Reject score and identifier count mismatches",
      "path": "tests/test_retriever.py",
      "blockId": "tests/test_retriever.py#block16",
      "phase": "05 · Verify result limits and evidence",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom local_text_embedding.fixture import FIXTURE_ID, QUERY, FixtureEncoder, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\n\nfrom dense_vector_retriever.retriever import DenseRetriever\n\n\n@pytest.fixture\ndef index(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"vectors\"))) as client:\n        yield DocumentIndex(client, \"documents\", Contract(FIXTURE_ID, 3), create=True)\n\n\n@pytest.fixture\ndef seeded(index):\n    index.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n    return index\n\n\ndef test_top_two_gold_page_and_scores(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)\n    assert response.k == 2 and response.model_id == FIXTURE_ID\n    assert [hit.rank for hit in response.hits] == [1, 2]\n    assert [(hit.file, hit.page) for hit in response.hits] == [(\"demo.pdf\", 1), (\"demo.pdf\", 2)]\n    assert [hit.score for hit in response.hits] == pytest.approx([1.0, 0.8])\n    assert response.hits[0].text == sample_chunks()[0].text\n    assert response.hits[0].node_id == sample_chunks()[0].node_id\n\n\ndef test_limit_one(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1).hits\n    assert len(hits) == 1 and hits[0].page == 1\n\n\ndef test_k_larger_than_collection(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 50).hits\n    assert len(hits) == 3 and [h.page for h in hits] == [1, 2, 3]\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, 51, True, 1.5, \"2\"])\ndef test_reject_invalid_k(seeded, k):\n    with pytest.raises(ValueError, match=\"k must be\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, k)\n\n\ndef test_empty_collection(index):\n    assert DenseRetriever(index, FixtureEncoder()).search(QUERY, 3).hits == ()\n    assert index.count() == 0\n\n\ndef test_blank_question(seeded):\n    with pytest.raises(ValueError, match=\"Question must not be empty\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(\"   \", 2)\n\n\ndef test_strips_outer_whitespace(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(\"  \" + QUERY + \" \", 2)\n    assert response.question == QUERY\n\n\ndef test_wrong_model_same_dimensions(seeded):\n    retriever = DenseRetriever(seeded, FixtureEncoder())\n    with pytest.raises(ValueError, match=\"Embedding model identity mismatch\"):\n        retriever.search_vector(Embedding(\"other:model\", (3, 4, 0)), 2)\n\n\ndef test_wrong_dimensions(seeded):\n    retriever = DenseRetriever(seeded, FixtureEncoder())\n    with pytest.raises(ValueError, match=\"Embedding dimension mismatch\"):\n        retriever.search_vector(Embedding(FIXTURE_ID, (3, 4)), 2)\n\n\ndef test_zero_query(seeded):\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        DenseRetriever(seeded, FixtureEncoder()).search_vector(Embedding(FIXTURE_ID, (0, 0, 0)), 2)\n\n\ndef test_wrong_encoder(seeded):\n    encoder = FixtureEncoder()\n    encoder.model_id = \"other:model\"\n    with pytest.raises(ValueError, match=\"Query encoder model identity mismatch\"):\n        DenseRetriever(seeded, encoder)\n\n\ndef test_reopen_without_writing(tmp_path):\n    folder = str(tmp_path / \"persisted\")\n    contract = Contract(FIXTURE_ID, 3)\n    with closing(QdrantClient(path=folder)) as client:\n        original = DocumentIndex(client, \"docs\", contract, create=True)\n        original.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n        before = DenseRetriever(original, FixtureEncoder()).search(QUERY, 3)\n    with closing(QdrantClient(path=folder)) as client:\n        reopened = DocumentIndex(client, \"docs\", contract)\n        after = DenseRetriever(reopened, FixtureEncoder()).search(QUERY, 3)\n        assert [replace(h, score=0) for h in after.hits] == [replace(h, score=0) for h in before.hits]\n        assert [h.score for h in after.hits] == pytest.approx([h.score for h in before.hits])\n        assert reopened.count() == 3\n\n\ndef test_missing_collection_is_not_created(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"missing\"))) as client:\n        with pytest.raises(ValueError, match=\"Collection not found\"):\n            DocumentIndex(client, \"absent\", Contract(FIXTURE_ID, 3))\n        assert not client.collection_exists(\"absent\")\n\n\ndef test_tied_scores_order_within_returned_set(index):\n    items = embed_chunks(sample_chunks(), FixtureEncoder())\n    items = [replace(item, embedding=items[0].embedding) for item in items]\n    index.add(items)\n    hits = DenseRetriever(index, FixtureEncoder()).search(QUERY, 3).hits\n    assert [hit.point_id for hit in hits] == sorted(hit.point_id for hit in hits)\n    assert [hit.score for hit in hits] == pytest.approx([1, 1, 1])\n\n\ndef test_reject_incomplete_adapter_results(seeded, monkeypatch):\n    from llama_index.core.vector_stores.types import VectorStoreQueryResult\n    monkeypatch.setattr(type(seeded.store), \"query\", lambda *_: VectorStoreQueryResult())\n    with pytest.raises(ValueError, match=\"Incomplete vector store response\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)\n\n\ndef test_reject_misaligned_adapter_results(seeded, monkeypatch):\n    from llama_index.core.vector_stores.types import VectorStoreQueryResult\n    bad = VectorStoreQueryResult(nodes=[], similarities=[0.9], ids=[])\n    monkeypatch.setattr(type(seeded.store), \"query\", lambda *_: bad)\n    with pytest.raises(ValueError, match=\"result cardinality\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:72",
      "kind": "block",
      "title": "Reject invalid physical page evidence",
      "path": "tests/test_retriever.py",
      "blockId": "tests/test_retriever.py#block17",
      "phase": "05 · Verify result limits and evidence",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom local_text_embedding.fixture import FIXTURE_ID, QUERY, FixtureEncoder, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\n\nfrom dense_vector_retriever.retriever import DenseRetriever\n\n\n@pytest.fixture\ndef index(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"vectors\"))) as client:\n        yield DocumentIndex(client, \"documents\", Contract(FIXTURE_ID, 3), create=True)\n\n\n@pytest.fixture\ndef seeded(index):\n    index.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n    return index\n\n\ndef test_top_two_gold_page_and_scores(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)\n    assert response.k == 2 and response.model_id == FIXTURE_ID\n    assert [hit.rank for hit in response.hits] == [1, 2]\n    assert [(hit.file, hit.page) for hit in response.hits] == [(\"demo.pdf\", 1), (\"demo.pdf\", 2)]\n    assert [hit.score for hit in response.hits] == pytest.approx([1.0, 0.8])\n    assert response.hits[0].text == sample_chunks()[0].text\n    assert response.hits[0].node_id == sample_chunks()[0].node_id\n\n\ndef test_limit_one(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1).hits\n    assert len(hits) == 1 and hits[0].page == 1\n\n\ndef test_k_larger_than_collection(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 50).hits\n    assert len(hits) == 3 and [h.page for h in hits] == [1, 2, 3]\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, 51, True, 1.5, \"2\"])\ndef test_reject_invalid_k(seeded, k):\n    with pytest.raises(ValueError, match=\"k must be\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, k)\n\n\ndef test_empty_collection(index):\n    assert DenseRetriever(index, FixtureEncoder()).search(QUERY, 3).hits == ()\n    assert index.count() == 0\n\n\ndef test_blank_question(seeded):\n    with pytest.raises(ValueError, match=\"Question must not be empty\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(\"   \", 2)\n\n\ndef test_strips_outer_whitespace(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(\"  \" + QUERY + \" \", 2)\n    assert response.question == QUERY\n\n\ndef test_wrong_model_same_dimensions(seeded):\n    retriever = DenseRetriever(seeded, FixtureEncoder())\n    with pytest.raises(ValueError, match=\"Embedding model identity mismatch\"):\n        retriever.search_vector(Embedding(\"other:model\", (3, 4, 0)), 2)\n\n\ndef test_wrong_dimensions(seeded):\n    retriever = DenseRetriever(seeded, FixtureEncoder())\n    with pytest.raises(ValueError, match=\"Embedding dimension mismatch\"):\n        retriever.search_vector(Embedding(FIXTURE_ID, (3, 4)), 2)\n\n\ndef test_zero_query(seeded):\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        DenseRetriever(seeded, FixtureEncoder()).search_vector(Embedding(FIXTURE_ID, (0, 0, 0)), 2)\n\n\ndef test_wrong_encoder(seeded):\n    encoder = FixtureEncoder()\n    encoder.model_id = \"other:model\"\n    with pytest.raises(ValueError, match=\"Query encoder model identity mismatch\"):\n        DenseRetriever(seeded, encoder)\n\n\ndef test_reopen_without_writing(tmp_path):\n    folder = str(tmp_path / \"persisted\")\n    contract = Contract(FIXTURE_ID, 3)\n    with closing(QdrantClient(path=folder)) as client:\n        original = DocumentIndex(client, \"docs\", contract, create=True)\n        original.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n        before = DenseRetriever(original, FixtureEncoder()).search(QUERY, 3)\n    with closing(QdrantClient(path=folder)) as client:\n        reopened = DocumentIndex(client, \"docs\", contract)\n        after = DenseRetriever(reopened, FixtureEncoder()).search(QUERY, 3)\n        assert [replace(h, score=0) for h in after.hits] == [replace(h, score=0) for h in before.hits]\n        assert [h.score for h in after.hits] == pytest.approx([h.score for h in before.hits])\n        assert reopened.count() == 3\n\n\ndef test_missing_collection_is_not_created(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"missing\"))) as client:\n        with pytest.raises(ValueError, match=\"Collection not found\"):\n            DocumentIndex(client, \"absent\", Contract(FIXTURE_ID, 3))\n        assert not client.collection_exists(\"absent\")\n\n\ndef test_tied_scores_order_within_returned_set(index):\n    items = embed_chunks(sample_chunks(), FixtureEncoder())\n    items = [replace(item, embedding=items[0].embedding) for item in items]\n    index.add(items)\n    hits = DenseRetriever(index, FixtureEncoder()).search(QUERY, 3).hits\n    assert [hit.point_id for hit in hits] == sorted(hit.point_id for hit in hits)\n    assert [hit.score for hit in hits] == pytest.approx([1, 1, 1])\n\n\ndef test_reject_incomplete_adapter_results(seeded, monkeypatch):\n    from llama_index.core.vector_stores.types import VectorStoreQueryResult\n    monkeypatch.setattr(type(seeded.store), \"query\", lambda *_: VectorStoreQueryResult())\n    with pytest.raises(ValueError, match=\"Incomplete vector store response\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)\n\n\ndef test_reject_misaligned_adapter_results(seeded, monkeypatch):\n    from llama_index.core.vector_stores.types import VectorStoreQueryResult\n    bad = VectorStoreQueryResult(nodes=[], similarities=[0.9], ids=[])\n    monkeypatch.setattr(type(seeded.store), \"query\", lambda *_: bad)\n    with pytest.raises(ValueError, match=\"result cardinality\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)\n\n\ndef test_reject_malformed_source_reference(seeded, monkeypatch):\n    from llama_index.core.vector_stores.types import VectorStoreQuery\n    real = seeded.store.query(VectorStoreQuery(query_embedding=[0.6, 0.8, 0], similarity_top_k=1))\n    real.nodes[0].metadata[\"page\"] = 0\n    monkeypatch.setattr(type(seeded.store), \"query\", lambda *_: real)\n    with pytest.raises(ValueError, match=\"Invalid stored source reference\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Reject nonfinite returned similarity",
      "path": "tests/test_retriever.py",
      "blockId": "tests/test_retriever.py#block18",
      "phase": "05 · Verify result limits and evidence",
      "snapshot": "from contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom local_text_embedding.fixture import FIXTURE_ID, QUERY, FixtureEncoder, sample_chunks\nfrom local_text_embedding.pipeline import embed_chunks\nfrom local_text_embedding.records import Embedding\n\nfrom dense_vector_retriever.retriever import DenseRetriever\n\n\n@pytest.fixture\ndef index(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"vectors\"))) as client:\n        yield DocumentIndex(client, \"documents\", Contract(FIXTURE_ID, 3), create=True)\n\n\n@pytest.fixture\ndef seeded(index):\n    index.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n    return index\n\n\ndef test_top_two_gold_page_and_scores(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)\n    assert response.k == 2 and response.model_id == FIXTURE_ID\n    assert [hit.rank for hit in response.hits] == [1, 2]\n    assert [(hit.file, hit.page) for hit in response.hits] == [(\"demo.pdf\", 1), (\"demo.pdf\", 2)]\n    assert [hit.score for hit in response.hits] == pytest.approx([1.0, 0.8])\n    assert response.hits[0].text == sample_chunks()[0].text\n    assert response.hits[0].node_id == sample_chunks()[0].node_id\n\n\ndef test_limit_one(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1).hits\n    assert len(hits) == 1 and hits[0].page == 1\n\n\ndef test_k_larger_than_collection(seeded):\n    hits = DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 50).hits\n    assert len(hits) == 3 and [h.page for h in hits] == [1, 2, 3]\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, 51, True, 1.5, \"2\"])\ndef test_reject_invalid_k(seeded, k):\n    with pytest.raises(ValueError, match=\"k must be\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, k)\n\n\ndef test_empty_collection(index):\n    assert DenseRetriever(index, FixtureEncoder()).search(QUERY, 3).hits == ()\n    assert index.count() == 0\n\n\ndef test_blank_question(seeded):\n    with pytest.raises(ValueError, match=\"Question must not be empty\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(\"   \", 2)\n\n\ndef test_strips_outer_whitespace(seeded):\n    response = DenseRetriever(seeded, FixtureEncoder()).search(\"  \" + QUERY + \" \", 2)\n    assert response.question == QUERY\n\n\ndef test_wrong_model_same_dimensions(seeded):\n    retriever = DenseRetriever(seeded, FixtureEncoder())\n    with pytest.raises(ValueError, match=\"Embedding model identity mismatch\"):\n        retriever.search_vector(Embedding(\"other:model\", (3, 4, 0)), 2)\n\n\ndef test_wrong_dimensions(seeded):\n    retriever = DenseRetriever(seeded, FixtureEncoder())\n    with pytest.raises(ValueError, match=\"Embedding dimension mismatch\"):\n        retriever.search_vector(Embedding(FIXTURE_ID, (3, 4)), 2)\n\n\ndef test_zero_query(seeded):\n    with pytest.raises(ValueError, match=\"nonzero\"):\n        DenseRetriever(seeded, FixtureEncoder()).search_vector(Embedding(FIXTURE_ID, (0, 0, 0)), 2)\n\n\ndef test_wrong_encoder(seeded):\n    encoder = FixtureEncoder()\n    encoder.model_id = \"other:model\"\n    with pytest.raises(ValueError, match=\"Query encoder model identity mismatch\"):\n        DenseRetriever(seeded, encoder)\n\n\ndef test_reopen_without_writing(tmp_path):\n    folder = str(tmp_path / \"persisted\")\n    contract = Contract(FIXTURE_ID, 3)\n    with closing(QdrantClient(path=folder)) as client:\n        original = DocumentIndex(client, \"docs\", contract, create=True)\n        original.add(embed_chunks(sample_chunks(), FixtureEncoder()))\n        before = DenseRetriever(original, FixtureEncoder()).search(QUERY, 3)\n    with closing(QdrantClient(path=folder)) as client:\n        reopened = DocumentIndex(client, \"docs\", contract)\n        after = DenseRetriever(reopened, FixtureEncoder()).search(QUERY, 3)\n        assert [replace(h, score=0) for h in after.hits] == [replace(h, score=0) for h in before.hits]\n        assert [h.score for h in after.hits] == pytest.approx([h.score for h in before.hits])\n        assert reopened.count() == 3\n\n\ndef test_missing_collection_is_not_created(tmp_path):\n    with closing(QdrantClient(path=str(tmp_path / \"missing\"))) as client:\n        with pytest.raises(ValueError, match=\"Collection not found\"):\n            DocumentIndex(client, \"absent\", Contract(FIXTURE_ID, 3))\n        assert not client.collection_exists(\"absent\")\n\n\ndef test_tied_scores_order_within_returned_set(index):\n    items = embed_chunks(sample_chunks(), FixtureEncoder())\n    items = [replace(item, embedding=items[0].embedding) for item in items]\n    index.add(items)\n    hits = DenseRetriever(index, FixtureEncoder()).search(QUERY, 3).hits\n    assert [hit.point_id for hit in hits] == sorted(hit.point_id for hit in hits)\n    assert [hit.score for hit in hits] == pytest.approx([1, 1, 1])\n\n\ndef test_reject_incomplete_adapter_results(seeded, monkeypatch):\n    from llama_index.core.vector_stores.types import VectorStoreQueryResult\n    monkeypatch.setattr(type(seeded.store), \"query\", lambda *_: VectorStoreQueryResult())\n    with pytest.raises(ValueError, match=\"Incomplete vector store response\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)\n\n\ndef test_reject_misaligned_adapter_results(seeded, monkeypatch):\n    from llama_index.core.vector_stores.types import VectorStoreQueryResult\n    bad = VectorStoreQueryResult(nodes=[], similarities=[0.9], ids=[])\n    monkeypatch.setattr(type(seeded.store), \"query\", lambda *_: bad)\n    with pytest.raises(ValueError, match=\"result cardinality\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 2)\n\n\ndef test_reject_malformed_source_reference(seeded, monkeypatch):\n    from llama_index.core.vector_stores.types import VectorStoreQuery\n    real = seeded.store.query(VectorStoreQuery(query_embedding=[0.6, 0.8, 0], similarity_top_k=1))\n    real.nodes[0].metadata[\"page\"] = 0\n    monkeypatch.setattr(type(seeded.store), \"query\", lambda *_: real)\n    with pytest.raises(ValueError, match=\"Invalid stored source reference\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1)\n\n\ndef test_reject_nonfinite_score(seeded, monkeypatch):\n    from llama_index.core.vector_stores.types import VectorStoreQuery\n    real = seeded.store.query(VectorStoreQuery(query_embedding=[0.6, 0.8, 0], similarity_top_k=1))\n    real.similarities[0] = float(\"nan\")\n    monkeypatch.setattr(type(seeded.store), \"query\", lambda *_: real)\n    with pytest.raises(ValueError, match=\"Invalid cosine similarity\"):\n        DenseRetriever(seeded, FixtureEncoder()).search(QUERY, 1)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
      "kind": "setup",
      "title": "Run the 23 retrieval regression tests",
      "path": null,
      "blockId": null,
      "phase": "05 · Verify result limits and evidence",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "Observed: 23 passed (real local Qdrant and targeted malformed adapter responses)."
    },
    {
      "id": "step:75",
      "kind": "result",
      "title": "Inspect the finished ranked document retriever",
      "path": null,
      "blockId": null,
      "phase": "06 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "review",
      "title": "Review your dense retrieval skills",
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
      "to": "src/dense_vector_retriever/retriever.py#block2",
      "evidence": "search calls validate_k before embedding.",
      "from": "src/dense_vector_retriever/retriever.py#block6"
    },
    {
      "to": "src/dense_vector_retriever/retriever.py#block8",
      "evidence": "search delegates to search_vector with the encoded question.",
      "from": "src/dense_vector_retriever/retriever.py#block7"
    },
    {
      "to": "src/dense_vector_retriever/retriever.py#block2",
      "evidence": "search_vector validates k separately for direct callers.",
      "from": "src/dense_vector_retriever/retriever.py#block8"
    },
    {
      "to": "src/dense_vector_retriever/retriever.py#block3",
      "evidence": "RankedHit carries original Hit fields and one-based rank.",
      "from": "src/dense_vector_retriever/retriever.py#block14"
    },
    {
      "to": "src/dense_vector_retriever/retriever.py#block4",
      "evidence": "SearchResponse is constructed with question and ranked hits.",
      "from": "src/dense_vector_retriever/retriever.py#block7"
    },
    {
      "to": "src/dense_vector_retriever/retriever.py#block2",
      "evidence": "CLI calls the shared limit validator before opening Qdrant.",
      "from": "src/dense_vector_retriever/cli.py#block5"
    },
    {
      "to": "src/dense_vector_retriever/retriever.py#block5",
      "evidence": "CLI constructs DenseRetriever(index, encoder).",
      "from": "src/dense_vector_retriever/cli.py#block6"
    },
    {
      "to": "src/dense_vector_retriever/retriever.py#block6",
      "evidence": "CLI calls DenseRetriever.search and serializes response.",
      "from": "src/dense_vector_retriever/cli.py#block6"
    },
    {
      "to": "src/dense_vector_retriever/cli.py#block3",
      "evidence": "Console script maps to cli.main.",
      "from": "pyproject.toml#block2"
    },
    {
      "to": "src/dense_vector_retriever/retriever.py#block14",
      "evidence": "Test checks returned ranks, scores and source identities.",
      "from": "tests/test_retriever.py#block4"
    },
    {
      "to": "src/dense_vector_retriever/retriever.py#block9",
      "evidence": "Test checks missing lists.",
      "from": "tests/test_retriever.py#block15"
    },
    {
      "to": "src/dense_vector_retriever/retriever.py#block11",
      "evidence": "Test checks a corrupt physical page reference.",
      "from": "tests/test_retriever.py#block17"
    },
    {
      "to": "src/dense_vector_retriever/retriever.py#block2",
      "evidence": "Parameterized tests exercise invalid public search limits.",
      "from": "tests/test_retriever.py#block6"
    },
    {
      "to": "src/dense_vector_retriever/retriever.py#block13",
      "evidence": "Test injects a nonfinite score to exercise validation.",
      "from": "tests/test_retriever.py#block18"
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
