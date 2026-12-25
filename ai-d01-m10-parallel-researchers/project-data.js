window.MINI_REPLAY_DATA = {
  "revision": "ai-d01-m10-parallel-researchers-1",
  "palette": {
    "Package foundations": "#65c9a8",
    "Typed branch state and Send": "#efb675",
    "Bound researchers and merge": "#8aa9ef",
    "Script local search and extraction": "#d2a1e6",
    "Build the CLI": "#ffab86",
    "Test and verify": "#8fc5d4"
  },
  "descriptions": {
    "Package foundations": "Pinned actual previous packages",
    "Typed branch state and Send": "Typed branch state and dynamic Send",
    "Bound researchers and merge": "Bounded researcher and merged updates",
    "Script local search and extraction": "Scripted search and model evidence",
    "Build the CLI": "Actual async CLI",
    "Test and verify": "Real graph testing"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Application": "#a3d5ef",
    "Fixtures": "#83cbb3",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Pinned dependencies",
    "Application": "Actual graph execution",
    "Fixtures": "Scripted search and model response",
    "Testing": "Graph integration and runtime checks"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Package foundations",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Pin the existing build system",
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
          "comment": "Pin the existing build system"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Declare the dynamic graph package",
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
          "comment": "Declare the dynamic graph package"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Register the installed command",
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
          "comment": "Register the installed command"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Resolve actual earlier research packages",
          "start": 17,
          "end": 24,
          "highlight": [
            [
              17,
              24
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Resolve actual earlier research packages"
        },
        {
          "id": "pyproject.toml#block5",
          "name": "Pin remaining contracts and tests",
          "start": 25,
          "end": 29,
          "highlight": [
            [
              25,
              29
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Pin remaining contracts and tests"
        }
      ]
    },
    "src/parallel_research/__init__.py": {
      "primary": "Package foundations",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/parallel_research/__init__.py#block1",
          "name": "Expose the package version",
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
          "comment": "Expose the package version"
        }
      ]
    },
    "src/parallel_research/graph.py": {
      "primary": "Typed branch state and Send",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/parallel_research/graph.py#block1",
          "name": "Import asynchronous and typed state utilities",
          "start": 1,
          "end": 6,
          "highlight": [
            [
              1,
              6
            ]
          ],
          "domain": "Typed branch state and Send",
          "kind": "import",
          "comment": "Import asynchronous and typed state utilities"
        },
        {
          "id": "src/parallel_research/graph.py#block2",
          "name": "Import real graph and previously built components",
          "start": 8,
          "end": 15,
          "highlight": [
            [
              8,
              15
            ]
          ],
          "domain": "Typed branch state and Send",
          "kind": "method",
          "comment": "Import real graph and previously built components"
        },
        {
          "id": "src/parallel_research/graph.py#block3",
          "name": "Define a typed branch input",
          "start": 16,
          "end": 21,
          "highlight": [
            [
              16,
              21
            ]
          ],
          "domain": "Typed branch state and Send",
          "kind": "type",
          "comment": "Define a typed branch input"
        },
        {
          "id": "src/parallel_research/graph.py#block4",
          "name": "Define independent branch outcomes",
          "start": 24,
          "end": 29,
          "highlight": [
            [
              24,
              29
            ]
          ],
          "domain": "Typed branch state and Send",
          "kind": "type",
          "comment": "Define independent branch outcomes"
        },
        {
          "id": "src/parallel_research/graph.py#block5",
          "name": "Extend the prior state with a reducer",
          "start": 32,
          "end": 38,
          "highlight": [
            [
              32,
              38
            ]
          ],
          "domain": "Typed branch state and Send",
          "kind": "type",
          "comment": "Extend the prior state with a reducer"
        },
        {
          "id": "src/parallel_research/graph.py#block6",
          "name": "Measure active researchers and finishing order",
          "start": 41,
          "end": 45,
          "highlight": [
            [
              41,
              45
            ]
          ],
          "domain": "Typed branch state and Send",
          "kind": "type",
          "comment": "Measure active researchers and finishing order"
        },
        {
          "id": "src/parallel_research/graph.py#block7",
          "name": "Generate one Send packet per question",
          "start": 48,
          "end": 51,
          "highlight": [
            [
              48,
              51
            ]
          ],
          "domain": "Typed branch state and Send",
          "kind": "method",
          "comment": "Generate one Send packet per question"
        },
        {
          "id": "src/parallel_research/graph.py#block8",
          "name": "Verify exact branch coverage before merging",
          "start": 54,
          "end": 58,
          "highlight": [
            [
              54,
              58
            ]
          ],
          "domain": "Typed branch state and Send",
          "kind": "method",
          "comment": "Verify exact branch coverage before merging"
        },
        {
          "id": "src/parallel_research/graph.py#block9",
          "name": "Merge sources without overwriting and classify the batch",
          "start": 59,
          "end": 66,
          "highlight": [
            [
              59,
              66
            ]
          ],
          "domain": "Typed branch state and Send",
          "kind": "method",
          "comment": "Merge sources without overwriting and classify the batch"
        },
        {
          "id": "src/parallel_research/graph.py#block10",
          "name": "Wrap the actual validated planner",
          "start": 69,
          "end": 72,
          "highlight": [
            [
              69,
              72
            ]
          ],
          "domain": "Bound researchers and merge",
          "kind": "method",
          "comment": "Wrap the actual validated planner"
        },
        {
          "id": "src/parallel_research/graph.py#block11",
          "name": "Initialize independent researcher state",
          "start": 74,
          "end": 81,
          "highlight": [
            [
              74,
              81
            ]
          ],
          "domain": "Bound researchers and merge",
          "kind": "method",
          "comment": "Initialize independent researcher state"
        },
        {
          "id": "src/parallel_research/graph.py#block12",
          "name": "Await search under one admitted deadline",
          "start": 82,
          "end": 87,
          "highlight": [
            [
              82,
              87
            ]
          ],
          "domain": "Bound researchers and merge",
          "kind": "method",
          "comment": "Await search under one admitted deadline"
        },
        {
          "id": "src/parallel_research/graph.py#block13",
          "name": "Retry only transient HTTP failures",
          "start": 88,
          "end": 91,
          "highlight": [
            [
              88,
              91
            ]
          ],
          "domain": "Bound researchers and merge",
          "kind": "method",
          "comment": "Retry only transient HTTP failures"
        },
        {
          "id": "src/parallel_research/graph.py#block14",
          "name": "Clean evidence and validate the extracted findings",
          "start": 92,
          "end": 98,
          "highlight": [
            [
              92,
              98
            ]
          ],
          "domain": "Bound researchers and merge",
          "kind": "method",
          "comment": "Clean evidence and validate the extracted findings"
        },
        {
          "id": "src/parallel_research/graph.py#block15",
          "name": "Isolate branch errors and release active count",
          "start": 99,
          "end": 106,
          "highlight": [
            [
              99,
              106
            ]
          ],
          "domain": "Bound researchers and merge",
          "kind": "method",
          "comment": "Isolate branch errors and release active count"
        },
        {
          "id": "src/parallel_research/graph.py#block16",
          "name": "Return additive updates rather than full state",
          "start": 107,
          "end": 110,
          "highlight": [
            [
              107,
              110
            ]
          ],
          "domain": "Bound researchers and merge",
          "kind": "method",
          "comment": "Return additive updates rather than full state"
        },
        {
          "id": "src/parallel_research/graph.py#block17",
          "name": "Register planner researcher and merge nodes",
          "start": 112,
          "end": 118,
          "highlight": [
            [
              112,
              118
            ]
          ],
          "domain": "Bound researchers and merge",
          "kind": "method",
          "comment": "Register planner researcher and merge nodes"
        },
        {
          "id": "src/parallel_research/graph.py#block18",
          "name": "Connect dynamic fan-out and join",
          "start": 119,
          "end": 123,
          "highlight": [
            [
              119,
              123
            ]
          ],
          "domain": "Bound researchers and merge",
          "kind": "method",
          "comment": "Connect dynamic fan-out and join"
        },
        {
          "id": "src/parallel_research/graph.py#block19",
          "name": "Validate runtime bounds before graph execution",
          "start": 126,
          "end": 133,
          "highlight": [
            [
              126,
              133
            ]
          ],
          "domain": "Bound researchers and merge",
          "kind": "method",
          "comment": "Validate runtime bounds before graph execution"
        },
        {
          "id": "src/parallel_research/graph.py#block20",
          "name": "Invoke LangGraph with a real concurrency limit",
          "start": 134,
          "end": 140,
          "highlight": [
            [
              134,
              140
            ]
          ],
          "domain": "Bound researchers and merge",
          "kind": "method",
          "comment": "Invoke LangGraph with a real concurrency limit"
        },
        {
          "id": "src/parallel_research/graph.py#block21",
          "name": "Assert the observed concurrency invariant",
          "start": 141,
          "end": 143,
          "highlight": [
            [
              141,
              143
            ]
          ],
          "domain": "Bound researchers and merge",
          "kind": "method",
          "comment": "Assert the observed concurrency invariant"
        }
      ]
    },
    "src/parallel_research/fixture.py": {
      "primary": "Script local search and extraction",
      "layer": "Fixtures",
      "blocks": [
        {
          "id": "src/parallel_research/fixture.py#block1",
          "name": "Import fixture and previous validation interfaces",
          "start": 1,
          "end": 10,
          "highlight": [
            [
              1,
              10
            ]
          ],
          "domain": "Script local search and extraction",
          "kind": "import",
          "comment": "Import fixture and previous validation interfaces"
        },
        {
          "id": "src/parallel_research/fixture.py#block2",
          "name": "Declare seven cases and traffic evidence examples",
          "start": 13,
          "end": 20,
          "highlight": [
            [
              13,
              20
            ]
          ],
          "domain": "Script local search and extraction",
          "kind": "method",
          "comment": "Declare seven cases and traffic evidence examples"
        },
        {
          "id": "src/parallel_research/fixture.py#block3",
          "name": "Create one local provider per attempt",
          "start": 21,
          "end": 27,
          "highlight": [
            [
              21,
              27
            ]
          ],
          "domain": "Script local search and extraction",
          "kind": "method",
          "comment": "Create one local provider per attempt"
        },
        {
          "id": "src/parallel_research/fixture.py#block4",
          "name": "Simulate permanent and rate-limit errors",
          "start": 29,
          "end": 36,
          "highlight": [
            [
              29,
              36
            ]
          ],
          "domain": "Script local search and extraction",
          "kind": "method",
          "comment": "Simulate permanent and rate-limit errors"
        },
        {
          "id": "src/parallel_research/fixture.py#block5",
          "name": "Return raw evidence for actual normalization",
          "start": 37,
          "end": 44,
          "highlight": [
            [
              37,
              44
            ]
          ],
          "domain": "Script local search and extraction",
          "kind": "method",
          "comment": "Return raw evidence for actual normalization"
        },
        {
          "id": "src/parallel_research/fixture.py#block6",
          "name": "Expose the asynchronous local search adapter",
          "start": 45,
          "end": 52,
          "highlight": [
            [
              45,
              52
            ]
          ],
          "domain": "Script local search and extraction",
          "kind": "method",
          "comment": "Expose the asynchronous local search adapter"
        },
        {
          "id": "src/parallel_research/fixture.py#block7",
          "name": "Call the previous search cleaner",
          "start": 53,
          "end": 57,
          "highlight": [
            [
              53,
              57
            ]
          ],
          "domain": "Script local search and extraction",
          "kind": "method",
          "comment": "Call the previous search cleaner"
        },
        {
          "id": "src/parallel_research/fixture.py#block8",
          "name": "Create a local extraction client",
          "start": 60,
          "end": 67,
          "highlight": [
            [
              60,
              67
            ]
          ],
          "domain": "Script local search and extraction",
          "kind": "method",
          "comment": "Create a local extraction client"
        },
        {
          "id": "src/parallel_research/fixture.py#block9",
          "name": "Build candidate claims from exact supplied snippets",
          "start": 68,
          "end": 73,
          "highlight": [
            [
              68,
              73
            ]
          ],
          "domain": "Script local search and extraction",
          "kind": "method",
          "comment": "Build candidate claims from exact supplied snippets"
        },
        {
          "id": "src/parallel_research/fixture.py#block10",
          "name": "Script insufficiency and a forged-reference rejection",
          "start": 74,
          "end": 80,
          "highlight": [
            [
              74,
              80
            ]
          ],
          "domain": "Script local search and extraction",
          "kind": "method",
          "comment": "Script insufficiency and a forged-reference rejection"
        },
        {
          "id": "src/parallel_research/fixture.py#block11",
          "name": "Create a new extractor for each branch",
          "start": 83,
          "end": 84,
          "highlight": [
            [
              83,
              84
            ]
          ],
          "domain": "Script local search and extraction",
          "kind": "method",
          "comment": "Create a new extractor for each branch"
        }
      ]
    },
    "src/parallel_research/cli.py": {
      "primary": "Build the CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/parallel_research/cli.py#block1",
          "name": "Connect the CLI to actual graph components",
          "start": 1,
          "end": 10,
          "highlight": [
            [
              1,
              10
            ]
          ],
          "domain": "Build the CLI",
          "kind": "import",
          "comment": "Connect the CLI to actual graph components"
        },
        {
          "id": "src/parallel_research/cli.py#block2",
          "name": "Parse fixture plan and concurrency options",
          "start": 13,
          "end": 19,
          "highlight": [
            [
              13,
              19
            ]
          ],
          "domain": "Build the CLI",
          "kind": "method",
          "comment": "Parse fixture plan and concurrency options"
        },
        {
          "id": "src/parallel_research/cli.py#block3",
          "name": "Run the actual async graph and serialize state",
          "start": 20,
          "end": 26,
          "highlight": [
            [
              20,
              26
            ]
          ],
          "domain": "Build the CLI",
          "kind": "method",
          "comment": "Run the actual async graph and serialize state"
        },
        {
          "id": "src/parallel_research/cli.py#block4",
          "name": "Expose a direct script entry point",
          "start": 29,
          "end": 30,
          "highlight": [
            [
              29,
              30
            ]
          ],
          "domain": "Build the CLI",
          "kind": "method",
          "comment": "Expose a direct script entry point"
        }
      ]
    },
    "tests/test_parallel.py": {
      "primary": "Test and verify",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_parallel.py#block1",
          "name": "Import runtime and assertion utilities",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Test and verify",
          "kind": "import",
          "comment": "Import runtime and assertion utilities"
        },
        {
          "id": "tests/test_parallel.py#block2",
          "name": "Import real graph and fixture functions",
          "start": 8,
          "end": 15,
          "highlight": [
            [
              8,
              15
            ]
          ],
          "domain": "Test and verify",
          "kind": "import",
          "comment": "Import real graph and fixture functions"
        },
        {
          "id": "tests/test_parallel.py#block3",
          "name": "Create reusable test invocation helpers",
          "start": 18,
          "end": 24,
          "highlight": [
            [
              18,
              24
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Create reusable test invocation helpers"
        },
        {
          "id": "tests/test_parallel.py#block4",
          "name": "Test actual Send packet identity and question mapping",
          "start": 27,
          "end": 33,
          "highlight": [
            [
              27,
              33
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Test actual Send packet identity and question mapping"
        },
        {
          "id": "tests/test_parallel.py#block5",
          "name": "Parameterize success and failure expectations",
          "start": 36,
          "end": 41,
          "highlight": [
            [
              36,
              41
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Parameterize success and failure expectations"
        },
        {
          "id": "tests/test_parallel.py#block6",
          "name": "Check all branches and inherited findings survive",
          "start": 42,
          "end": 49,
          "highlight": [
            [
              42,
              49
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Check all branches and inherited findings survive"
        },
        {
          "id": "tests/test_parallel.py#block7",
          "name": "Check every claim retains scoped source evidence",
          "start": 50,
          "end": 57,
          "highlight": [
            [
              50,
              57
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Check every claim retains scoped source evidence"
        },
        {
          "id": "tests/test_parallel.py#block8",
          "name": "Compare merged findings as a multiset",
          "start": 58,
          "end": 61,
          "highlight": [
            [
              58,
              61
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Compare merged findings as a multiset"
        },
        {
          "id": "tests/test_parallel.py#block9",
          "name": "Measure actual parallelism with an independent counter",
          "start": 64,
          "end": 72,
          "highlight": [
            [
              64,
              72
            ]
          ],
          "domain": "Test and verify",
          "kind": "method",
          "comment": "Measure actual parallelism with an independent counter"
        },
        {
          "id": "tests/test_parallel.py#block10",
          "name": "Verify five-way fan-out and independently measured peak",
          "start": 73,
          "end": 81,
          "highlight": [
            [
              73,
              81
            ]
          ],
          "domain": "Test and verify",
          "kind": "method",
          "comment": "Verify five-way fan-out and independently measured peak"
        },
        {
          "id": "tests/test_parallel.py#block11",
          "name": "Check every five-way finding and source",
          "start": 82,
          "end": 85,
          "highlight": [
            [
              82,
              85
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Check every five-way finding and source"
        },
        {
          "id": "tests/test_parallel.py#block12",
          "name": "Capture retry attempt times",
          "start": 88,
          "end": 96,
          "highlight": [
            [
              88,
              96
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Capture retry attempt times"
        },
        {
          "id": "tests/test_parallel.py#block13",
          "name": "Assert exactly two attempts and actual backoff",
          "start": 98,
          "end": 104,
          "highlight": [
            [
              98,
              104
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Assert exactly two attempts and actual backoff"
        },
        {
          "id": "tests/test_parallel.py#block14",
          "name": "Preserve findings from an earlier round",
          "start": 107,
          "end": 114,
          "highlight": [
            [
              107,
              114
            ]
          ],
          "domain": "Test and verify",
          "kind": "method",
          "comment": "Preserve findings from an earlier round"
        },
        {
          "id": "tests/test_parallel.py#block15",
          "name": "Assert old state and new branch identities coexist",
          "start": 115,
          "end": 118,
          "highlight": [
            [
              115,
              118
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Assert old state and new branch identities coexist"
        },
        {
          "id": "tests/test_parallel.py#block16",
          "name": "Test shared URLs with branch-local evidence",
          "start": 121,
          "end": 129,
          "highlight": [
            [
              121,
              129
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Test shared URLs with branch-local evidence"
        },
        {
          "id": "tests/test_parallel.py#block17",
          "name": "Check scoped IDs and distinct claims",
          "start": 130,
          "end": 132,
          "highlight": [
            [
              130,
              132
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Check scoped IDs and distinct claims"
        },
        {
          "id": "tests/test_parallel.py#block18",
          "name": "Verify all failed branches are accounted for",
          "start": 135,
          "end": 142,
          "highlight": [
            [
              135,
              142
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Verify all failed branches are accounted for"
        },
        {
          "id": "tests/test_parallel.py#block19",
          "name": "Prove fabricated references never become findings",
          "start": 145,
          "end": 150,
          "highlight": [
            [
              145,
              150
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Prove fabricated references never become findings"
        },
        {
          "id": "tests/test_parallel.py#block20",
          "name": "Verify duplicate and too-short evidence cleanup",
          "start": 153,
          "end": 160,
          "highlight": [
            [
              153,
              160
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Verify duplicate and too-short evidence cleanup"
        },
        {
          "id": "tests/test_parallel.py#block21",
          "name": "Reject invalid scheduling settings before I/O",
          "start": 163,
          "end": 169,
          "highlight": [
            [
              163,
              169
            ]
          ],
          "domain": "Test and verify",
          "kind": "method",
          "comment": "Reject invalid scheduling settings before I/O"
        },
        {
          "id": "tests/test_parallel.py#block22",
          "name": "Prove invalid bounds and malformed plans never dispatch",
          "start": 171,
          "end": 180,
          "highlight": [
            [
              171,
              180
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Prove invalid bounds and malformed plans never dispatch"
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
        "pyproject.toml#block5",
        "src/parallel_research/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Typed branch state and Send",
      "ids": [
        "src/parallel_research/graph.py#block1",
        "src/parallel_research/graph.py#block2",
        "src/parallel_research/graph.py#block3",
        "src/parallel_research/graph.py#block4",
        "src/parallel_research/graph.py#block5",
        "src/parallel_research/graph.py#block6",
        "src/parallel_research/graph.py#block7",
        "src/parallel_research/graph.py#block8",
        "src/parallel_research/graph.py#block9"
      ]
    },
    {
      "name": "03 · Bound researchers and merge",
      "ids": [
        "src/parallel_research/graph.py#block10",
        "src/parallel_research/graph.py#block11",
        "src/parallel_research/graph.py#block12",
        "src/parallel_research/graph.py#block13",
        "src/parallel_research/graph.py#block14",
        "src/parallel_research/graph.py#block15",
        "src/parallel_research/graph.py#block16",
        "src/parallel_research/graph.py#block17",
        "src/parallel_research/graph.py#block18",
        "src/parallel_research/graph.py#block19",
        "src/parallel_research/graph.py#block20",
        "src/parallel_research/graph.py#block21"
      ]
    },
    {
      "name": "04 · Script local search and extraction",
      "ids": [
        "src/parallel_research/fixture.py#block1",
        "src/parallel_research/fixture.py#block2",
        "src/parallel_research/fixture.py#block3",
        "src/parallel_research/fixture.py#block4",
        "src/parallel_research/fixture.py#block5",
        "src/parallel_research/fixture.py#block6",
        "src/parallel_research/fixture.py#block7",
        "src/parallel_research/fixture.py#block8",
        "src/parallel_research/fixture.py#block9",
        "src/parallel_research/fixture.py#block10",
        "src/parallel_research/fixture.py#block11"
      ]
    },
    {
      "name": "05 · Build the CLI",
      "ids": [
        "src/parallel_research/cli.py#block1",
        "src/parallel_research/cli.py#block2",
        "src/parallel_research/cli.py#block3",
        "src/parallel_research/cli.py#block4"
      ]
    },
    {
      "name": "06 · Test and verify",
      "ids": [
        "tests/test_parallel.py#block1",
        "tests/test_parallel.py#block2",
        "tests/test_parallel.py#block3",
        "tests/test_parallel.py#block4",
        "tests/test_parallel.py#block5",
        "tests/test_parallel.py#block6",
        "tests/test_parallel.py#block7",
        "tests/test_parallel.py#block8",
        "tests/test_parallel.py#block9",
        "tests/test_parallel.py#block10",
        "tests/test_parallel.py#block11",
        "tests/test_parallel.py#block12",
        "tests/test_parallel.py#block13",
        "tests/test_parallel.py#block14",
        "tests/test_parallel.py#block15",
        "tests/test_parallel.py#block16",
        "tests/test_parallel.py#block17",
        "tests/test_parallel.py#block18",
        "tests/test_parallel.py#block19",
        "tests/test_parallel.py#block20",
        "tests/test_parallel.py#block21",
        "tests/test_parallel.py#block22"
      ]
    }
  ],
  "sections": [
    [
      "Build and run",
      [
        "Package foundations",
        "Typed branch state and Send",
        "Bound researchers and merge",
        "Script local search and extraction",
        "Build the CLI"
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
      "output": "Expected: path ending in Mini-Projects."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create a separate project",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p ai-d01-m10-parallel-researchers/project",
      "output": "Expected: directory created; no output on success."
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the source directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "cd ai-d01-m10-parallel-researchers/project",
      "output": "Expected: current directory is ai-d01-m10-parallel-researchers/project."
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
      "output": "Verified environment: Python 3.12.16"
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
      "output": "Verified environment: uv 0.13.15"
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Create the package folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p src/parallel_research",
      "output": "Expected: directory created."
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create the test folder",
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
      "title": "Inspect the starting folders",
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
      "title": "Pin the existing build system",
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
      "title": "Declare the dynamic graph package",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"parallel-researchers\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"research-question-planner==0.1.0\", \"langgraph==1.0.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Register the installed command",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"parallel-researchers\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"research-question-planner==0.1.0\", \"langgraph==1.0.5\"]\n\n[project.scripts]\nparallel-research = \"parallel_research.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Resolve actual earlier research packages",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"parallel-researchers\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"research-question-planner==0.1.0\", \"langgraph==1.0.5\"]\n\n[project.scripts]\nparallel-research = \"parallel_research.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nresearch-question-planner = { path = \"../../ai-d01-m09-research-question-planner/project\" }\nlanggraph-state-reducers = { path = \"../../ai-d01-m08-langgraph-state-reducers/project\" }\ngrounded-claim-extraction = { path = \"../../ai-d01-m07-grounded-claim-extraction/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nsearch-evidence-store = { path = \"../../ai-d01-m06-search-evidence-store/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\nweb-search-tool = { path = \"../../ai-d01-m03-web-search-tool/project\" }\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:14",
      "kind": "block",
      "title": "Pin remaining contracts and tests",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block5",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"parallel-researchers\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"research-question-planner==0.1.0\", \"langgraph==1.0.5\"]\n\n[project.scripts]\nparallel-research = \"parallel_research.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nresearch-question-planner = { path = \"../../ai-d01-m09-research-question-planner/project\" }\nlanggraph-state-reducers = { path = \"../../ai-d01-m08-langgraph-state-reducers/project\" }\ngrounded-claim-extraction = { path = \"../../ai-d01-m07-grounded-claim-extraction/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nsearch-evidence-store = { path = \"../../ai-d01-m06-search-evidence-store/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\nweb-search-tool = { path = \"../../ai-d01-m03-web-search-tool/project\" }\nhttp-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:15",
      "kind": "setup",
      "title": "Inspect dependency metadata",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "Expected:\n[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"parallel-researchers\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"research-question-planner==0.1.0\", \"langgraph==1.0.5\"]\n\n[project.scripts]\nparallel-research = \"parallel_research.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nresearch-question-planner = { path = \"../../ai-d01-m09-research-question-planner/project\" }\nlanggraph-state-reducers = { path = \"../../ai-d01-m08-langgraph-state-reducers/project\" }\ngrounded-claim-extraction = { path = \"../../ai-d01-m07-grounded-claim-extraction/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nsearch-evidence-store = { path = \"../../ai-d01-m06-search-evidence-store/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\nweb-search-tool = { path = \"../../ai-d01-m03-web-search-tool/project\" }\nhttp-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]"
    },
    {
      "id": "file:src/parallel_research/__init__.py",
      "kind": "file",
      "title": "Create src/parallel_research/__init__.py",
      "path": "src/parallel_research/__init__.py",
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": "",
      "command": "touch src/parallel_research/__init__.py",
      "output": "Expected: empty src/parallel_research/__init__.py created."
    },
    {
      "id": "step:17",
      "kind": "block",
      "title": "Expose the package version",
      "path": "src/parallel_research/__init__.py",
      "blockId": "src/parallel_research/__init__.py#block1",
      "phase": "01 · Package foundations",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/parallel_research/graph.py",
      "kind": "file",
      "title": "Create src/parallel_research/graph.py",
      "path": "src/parallel_research/graph.py",
      "blockId": null,
      "phase": "02 · Typed branch state and Send",
      "snapshot": "",
      "command": "touch src/parallel_research/graph.py",
      "output": "Expected: empty src/parallel_research/graph.py created."
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Import asynchronous and typed state utilities",
      "path": "src/parallel_research/graph.py",
      "blockId": "src/parallel_research/graph.py#block1",
      "phase": "02 · Typed branch state and Send",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Import real graph and previously built components",
      "path": "src/parallel_research/graph.py",
      "blockId": "src/parallel_research/graph.py#block2",
      "phase": "02 · Typed branch state and Send",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Define a typed branch input",
      "path": "src/parallel_research/graph.py",
      "blockId": "src/parallel_research/graph.py#block3",
      "phase": "02 · Typed branch state and Send",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Define independent branch outcomes",
      "path": "src/parallel_research/graph.py",
      "blockId": "src/parallel_research/graph.py#block4",
      "phase": "02 · Typed branch state and Send",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Extend the prior state with a reducer",
      "path": "src/parallel_research/graph.py",
      "blockId": "src/parallel_research/graph.py#block5",
      "phase": "02 · Typed branch state and Send",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Measure active researchers and finishing order",
      "path": "src/parallel_research/graph.py",
      "blockId": "src/parallel_research/graph.py#block6",
      "phase": "02 · Typed branch state and Send",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Generate one Send packet per question",
      "path": "src/parallel_research/graph.py",
      "blockId": "src/parallel_research/graph.py#block7",
      "phase": "02 · Typed branch state and Send",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Verify exact branch coverage before merging",
      "path": "src/parallel_research/graph.py",
      "blockId": "src/parallel_research/graph.py#block8",
      "phase": "02 · Typed branch state and Send",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Merge sources without overwriting and classify the batch",
      "path": "src/parallel_research/graph.py",
      "blockId": "src/parallel_research/graph.py#block9",
      "phase": "02 · Typed branch state and Send",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Wrap the actual validated planner",
      "path": "src/parallel_research/graph.py",
      "blockId": "src/parallel_research/graph.py#block10",
      "phase": "03 · Bound researchers and merge",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Initialize independent researcher state",
      "path": "src/parallel_research/graph.py",
      "blockId": "src/parallel_research/graph.py#block11",
      "phase": "03 · Bound researchers and merge",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n\n    async def researcher(job: BranchInput) -> dict:\n        store = EvidenceStore()\n        attempts = 0\n        findings: list[Finding] = []\n        claims: list[dict] = []\n        status, error = \"error\", \"search_failed\"\n        meter.active += 1\n        meter.peak = max(meter.peak, meter.active)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Await search under one admitted deadline",
      "path": "src/parallel_research/graph.py",
      "blockId": "src/parallel_research/graph.py#block12",
      "phase": "03 · Bound researchers and merge",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n\n    async def researcher(job: BranchInput) -> dict:\n        store = EvidenceStore()\n        attempts = 0\n        findings: list[Finding] = []\n        claims: list[dict] = []\n        status, error = \"error\", \"search_failed\"\n        meter.active += 1\n        meter.peak = max(meter.peak, meter.active)\n        try:\n            async with asyncio.timeout(timeout):\n                for attempts in range(1, 3):\n                    try:\n                        hits = await searcher(job, attempts)\n                        break\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Retry only transient HTTP failures",
      "path": "src/parallel_research/graph.py",
      "blockId": "src/parallel_research/graph.py#block13",
      "phase": "03 · Bound researchers and merge",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n\n    async def researcher(job: BranchInput) -> dict:\n        store = EvidenceStore()\n        attempts = 0\n        findings: list[Finding] = []\n        claims: list[dict] = []\n        status, error = \"error\", \"search_failed\"\n        meter.active += 1\n        meter.peak = max(meter.peak, meter.active)\n        try:\n            async with asyncio.timeout(timeout):\n                for attempts in range(1, 3):\n                    try:\n                        hits = await searcher(job, attempts)\n                        break\n                    except ClientError as exc:\n                        if exc.category != \"transient_http\" or attempts == 2:\n                            raise\n                        await asyncio.sleep(backoff)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Clean evidence and validate the extracted findings",
      "path": "src/parallel_research/graph.py",
      "blockId": "src/parallel_research/graph.py#block14",
      "phase": "03 · Bound researchers and merge",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n\n    async def researcher(job: BranchInput) -> dict:\n        store = EvidenceStore()\n        attempts = 0\n        findings: list[Finding] = []\n        claims: list[dict] = []\n        status, error = \"error\", \"search_failed\"\n        meter.active += 1\n        meter.peak = max(meter.peak, meter.active)\n        try:\n            async with asyncio.timeout(timeout):\n                for attempts in range(1, 3):\n                    try:\n                        hits = await searcher(job, attempts)\n                        break\n                    except ClientError as exc:\n                        if exc.category != \"transient_http\" or attempts == 2:\n                            raise\n                        await asyncio.sleep(backoff)\n                store.ingest(hits)\n                error = \"extraction_rejected\"\n                raw = extract(extractor_factory(job), job[\"sub_question\"], store)\n                claims = raw[\"findings\"]\n                findings = [Finding.model_validate({\n                    key: item[key] for key in Finding.model_fields}) for item in claims]\n                status, error = raw[\"status\"], None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Isolate branch errors and release active count",
      "path": "src/parallel_research/graph.py",
      "blockId": "src/parallel_research/graph.py#block15",
      "phase": "03 · Bound researchers and merge",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n\n    async def researcher(job: BranchInput) -> dict:\n        store = EvidenceStore()\n        attempts = 0\n        findings: list[Finding] = []\n        claims: list[dict] = []\n        status, error = \"error\", \"search_failed\"\n        meter.active += 1\n        meter.peak = max(meter.peak, meter.active)\n        try:\n            async with asyncio.timeout(timeout):\n                for attempts in range(1, 3):\n                    try:\n                        hits = await searcher(job, attempts)\n                        break\n                    except ClientError as exc:\n                        if exc.category != \"transient_http\" or attempts == 2:\n                            raise\n                        await asyncio.sleep(backoff)\n                store.ingest(hits)\n                error = \"extraction_rejected\"\n                raw = extract(extractor_factory(job), job[\"sub_question\"], store)\n                claims = raw[\"findings\"]\n                findings = [Finding.model_validate({\n                    key: item[key] for key in Finding.model_fields}) for item in claims]\n                status, error = raw[\"status\"], None\n        except ClientError as exc:\n            error = exc.category if exc.category in (\"transient_http\", \"client_http\") else \"search_failed\"\n        except TimeoutError:\n            status, error = \"timeout\", \"timeout\"\n        except Exception:\n            pass\n        finally:\n            meter.active -= 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Return additive updates rather than full state",
      "path": "src/parallel_research/graph.py",
      "blockId": "src/parallel_research/graph.py#block16",
      "phase": "03 · Bound researchers and merge",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n\n    async def researcher(job: BranchInput) -> dict:\n        store = EvidenceStore()\n        attempts = 0\n        findings: list[Finding] = []\n        claims: list[dict] = []\n        status, error = \"error\", \"search_failed\"\n        meter.active += 1\n        meter.peak = max(meter.peak, meter.active)\n        try:\n            async with asyncio.timeout(timeout):\n                for attempts in range(1, 3):\n                    try:\n                        hits = await searcher(job, attempts)\n                        break\n                    except ClientError as exc:\n                        if exc.category != \"transient_http\" or attempts == 2:\n                            raise\n                        await asyncio.sleep(backoff)\n                store.ingest(hits)\n                error = \"extraction_rejected\"\n                raw = extract(extractor_factory(job), job[\"sub_question\"], store)\n                claims = raw[\"findings\"]\n                findings = [Finding.model_validate({\n                    key: item[key] for key in Finding.model_fields}) for item in claims]\n                status, error = raw[\"status\"], None\n        except ClientError as exc:\n            error = exc.category if exc.category in (\"transient_http\", \"client_http\") else \"search_failed\"\n        except TimeoutError:\n            status, error = \"timeout\", \"timeout\"\n        except Exception:\n            pass\n        finally:\n            meter.active -= 1\n        meter.completed.append(job[\"id\"])\n        result: BranchResult = {**job, \"status\": status, \"attempts\": attempts,\n                                \"error\": error, \"evidence\": store.snapshot(), \"claims\": claims}\n        return {\"branches\": [result], \"findings\": findings}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Register planner researcher and merge nodes",
      "path": "src/parallel_research/graph.py",
      "blockId": "src/parallel_research/graph.py#block17",
      "phase": "03 · Bound researchers and merge",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n\n    async def researcher(job: BranchInput) -> dict:\n        store = EvidenceStore()\n        attempts = 0\n        findings: list[Finding] = []\n        claims: list[dict] = []\n        status, error = \"error\", \"search_failed\"\n        meter.active += 1\n        meter.peak = max(meter.peak, meter.active)\n        try:\n            async with asyncio.timeout(timeout):\n                for attempts in range(1, 3):\n                    try:\n                        hits = await searcher(job, attempts)\n                        break\n                    except ClientError as exc:\n                        if exc.category != \"transient_http\" or attempts == 2:\n                            raise\n                        await asyncio.sleep(backoff)\n                store.ingest(hits)\n                error = \"extraction_rejected\"\n                raw = extract(extractor_factory(job), job[\"sub_question\"], store)\n                claims = raw[\"findings\"]\n                findings = [Finding.model_validate({\n                    key: item[key] for key in Finding.model_fields}) for item in claims]\n                status, error = raw[\"status\"], None\n        except ClientError as exc:\n            error = exc.category if exc.category in (\"transient_http\", \"client_http\") else \"search_failed\"\n        except TimeoutError:\n            status, error = \"timeout\", \"timeout\"\n        except Exception:\n            pass\n        finally:\n            meter.active -= 1\n        meter.completed.append(job[\"id\"])\n        result: BranchResult = {**job, \"status\": status, \"attempts\": attempts,\n                                \"error\": error, \"evidence\": store.snapshot(), \"claims\": claims}\n        return {\"branches\": [result], \"findings\": findings}\n\n    def merge(state: ParallelState) -> dict:\n        return finish(state, meter)\n\n    builder = StateGraph(ParallelState)\n    builder.add_node(\"plan\", plan)\n    builder.add_node(\"researcher\", researcher, input_schema=BranchInput)\n    builder.add_node(\"merge\", merge)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Connect dynamic fan-out and join",
      "path": "src/parallel_research/graph.py",
      "blockId": "src/parallel_research/graph.py#block18",
      "phase": "03 · Bound researchers and merge",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n\n    async def researcher(job: BranchInput) -> dict:\n        store = EvidenceStore()\n        attempts = 0\n        findings: list[Finding] = []\n        claims: list[dict] = []\n        status, error = \"error\", \"search_failed\"\n        meter.active += 1\n        meter.peak = max(meter.peak, meter.active)\n        try:\n            async with asyncio.timeout(timeout):\n                for attempts in range(1, 3):\n                    try:\n                        hits = await searcher(job, attempts)\n                        break\n                    except ClientError as exc:\n                        if exc.category != \"transient_http\" or attempts == 2:\n                            raise\n                        await asyncio.sleep(backoff)\n                store.ingest(hits)\n                error = \"extraction_rejected\"\n                raw = extract(extractor_factory(job), job[\"sub_question\"], store)\n                claims = raw[\"findings\"]\n                findings = [Finding.model_validate({\n                    key: item[key] for key in Finding.model_fields}) for item in claims]\n                status, error = raw[\"status\"], None\n        except ClientError as exc:\n            error = exc.category if exc.category in (\"transient_http\", \"client_http\") else \"search_failed\"\n        except TimeoutError:\n            status, error = \"timeout\", \"timeout\"\n        except Exception:\n            pass\n        finally:\n            meter.active -= 1\n        meter.completed.append(job[\"id\"])\n        result: BranchResult = {**job, \"status\": status, \"attempts\": attempts,\n                                \"error\": error, \"evidence\": store.snapshot(), \"claims\": claims}\n        return {\"branches\": [result], \"findings\": findings}\n\n    def merge(state: ParallelState) -> dict:\n        return finish(state, meter)\n\n    builder = StateGraph(ParallelState)\n    builder.add_node(\"plan\", plan)\n    builder.add_node(\"researcher\", researcher, input_schema=BranchInput)\n    builder.add_node(\"merge\", merge)\n    builder.add_edge(START, \"plan\")\n    builder.add_conditional_edges(\"plan\", send_researchers, [\"researcher\"])\n    builder.add_edge(\"researcher\", \"merge\")\n    builder.add_edge(\"merge\", END)\n    return builder.compile()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Validate runtime bounds before graph execution",
      "path": "src/parallel_research/graph.py",
      "blockId": "src/parallel_research/graph.py#block19",
      "phase": "03 · Bound researchers and merge",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n\n    async def researcher(job: BranchInput) -> dict:\n        store = EvidenceStore()\n        attempts = 0\n        findings: list[Finding] = []\n        claims: list[dict] = []\n        status, error = \"error\", \"search_failed\"\n        meter.active += 1\n        meter.peak = max(meter.peak, meter.active)\n        try:\n            async with asyncio.timeout(timeout):\n                for attempts in range(1, 3):\n                    try:\n                        hits = await searcher(job, attempts)\n                        break\n                    except ClientError as exc:\n                        if exc.category != \"transient_http\" or attempts == 2:\n                            raise\n                        await asyncio.sleep(backoff)\n                store.ingest(hits)\n                error = \"extraction_rejected\"\n                raw = extract(extractor_factory(job), job[\"sub_question\"], store)\n                claims = raw[\"findings\"]\n                findings = [Finding.model_validate({\n                    key: item[key] for key in Finding.model_fields}) for item in claims]\n                status, error = raw[\"status\"], None\n        except ClientError as exc:\n            error = exc.category if exc.category in (\"transient_http\", \"client_http\") else \"search_failed\"\n        except TimeoutError:\n            status, error = \"timeout\", \"timeout\"\n        except Exception:\n            pass\n        finally:\n            meter.active -= 1\n        meter.completed.append(job[\"id\"])\n        result: BranchResult = {**job, \"status\": status, \"attempts\": attempts,\n                                \"error\": error, \"evidence\": store.snapshot(), \"claims\": claims}\n        return {\"branches\": [result], \"findings\": findings}\n\n    def merge(state: ParallelState) -> dict:\n        return finish(state, meter)\n\n    builder = StateGraph(ParallelState)\n    builder.add_node(\"plan\", plan)\n    builder.add_node(\"researcher\", researcher, input_schema=BranchInput)\n    builder.add_node(\"merge\", merge)\n    builder.add_edge(START, \"plan\")\n    builder.add_conditional_edges(\"plan\", send_researchers, [\"researcher\"])\n    builder.add_edge(\"researcher\", \"merge\")\n    builder.add_edge(\"merge\", END)\n    return builder.compile()\n\n\nasync def run_parallel(state: ResearchState, model, searcher: Search, extractor_factory: Callable,\n                       *, limit: int = 2, backoff: float = 0.01,\n                       timeout: float = 0.5) -> ParallelState:\n    if type(limit) is not int or not 1 <= limit <= 5:\n        raise ValueError(\"invalid_concurrency_limit\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"invalid_backoff\")\n    if not isfinite(timeout) or timeout <= 0:\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Invoke LangGraph with a real concurrency limit",
      "path": "src/parallel_research/graph.py",
      "blockId": "src/parallel_research/graph.py#block20",
      "phase": "03 · Bound researchers and merge",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n\n    async def researcher(job: BranchInput) -> dict:\n        store = EvidenceStore()\n        attempts = 0\n        findings: list[Finding] = []\n        claims: list[dict] = []\n        status, error = \"error\", \"search_failed\"\n        meter.active += 1\n        meter.peak = max(meter.peak, meter.active)\n        try:\n            async with asyncio.timeout(timeout):\n                for attempts in range(1, 3):\n                    try:\n                        hits = await searcher(job, attempts)\n                        break\n                    except ClientError as exc:\n                        if exc.category != \"transient_http\" or attempts == 2:\n                            raise\n                        await asyncio.sleep(backoff)\n                store.ingest(hits)\n                error = \"extraction_rejected\"\n                raw = extract(extractor_factory(job), job[\"sub_question\"], store)\n                claims = raw[\"findings\"]\n                findings = [Finding.model_validate({\n                    key: item[key] for key in Finding.model_fields}) for item in claims]\n                status, error = raw[\"status\"], None\n        except ClientError as exc:\n            error = exc.category if exc.category in (\"transient_http\", \"client_http\") else \"search_failed\"\n        except TimeoutError:\n            status, error = \"timeout\", \"timeout\"\n        except Exception:\n            pass\n        finally:\n            meter.active -= 1\n        meter.completed.append(job[\"id\"])\n        result: BranchResult = {**job, \"status\": status, \"attempts\": attempts,\n                                \"error\": error, \"evidence\": store.snapshot(), \"claims\": claims}\n        return {\"branches\": [result], \"findings\": findings}\n\n    def merge(state: ParallelState) -> dict:\n        return finish(state, meter)\n\n    builder = StateGraph(ParallelState)\n    builder.add_node(\"plan\", plan)\n    builder.add_node(\"researcher\", researcher, input_schema=BranchInput)\n    builder.add_node(\"merge\", merge)\n    builder.add_edge(START, \"plan\")\n    builder.add_conditional_edges(\"plan\", send_researchers, [\"researcher\"])\n    builder.add_edge(\"researcher\", \"merge\")\n    builder.add_edge(\"merge\", END)\n    return builder.compile()\n\n\nasync def run_parallel(state: ResearchState, model, searcher: Search, extractor_factory: Callable,\n                       *, limit: int = 2, backoff: float = 0.01,\n                       timeout: float = 0.5) -> ParallelState:\n    if type(limit) is not int or not 1 <= limit <= 5:\n        raise ValueError(\"invalid_concurrency_limit\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"invalid_backoff\")\n    if not isfinite(timeout) or timeout <= 0:\n        raise ValueError(\"invalid_timeout\")\n    meter = Meter()\n    graph = build_graph(model, searcher, extractor_factory,\n                        backoff=backoff, timeout=timeout, meter=meter)\n    with tracing_context(enabled=False):\n        result = await graph.ainvoke({**state, \"branches\": []},\n                                     config={\"max_concurrency\": limit, \"recursion_limit\": 8})\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Assert the observed concurrency invariant",
      "path": "src/parallel_research/graph.py",
      "blockId": "src/parallel_research/graph.py#block21",
      "phase": "03 · Bound researchers and merge",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable\nfrom dataclasses import dataclass, field\nfrom math import isfinite\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom langgraph.graph import END, START, StateGraph\nfrom langgraph.types import Send\nfrom langsmith import tracing_context\nfrom evidence_store.store import EvidenceStore\nfrom grounded_claims.extract import Finding, extract\nfrom http_json_client.client import ClientError\nfrom research_graph.state import ResearchState\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\n\nclass BranchInput(TypedDict):\n    id: str\n    sub_question: str\n\n\nclass BranchResult(BranchInput):\n    status: str\n    attempts: int\n    error: str | None\n    evidence: dict\n    claims: list[dict]\n\n\nclass ParallelState(ResearchState):\n    branches: Annotated[list[BranchResult], add]\n    peak_active: int\n    completion_order: list[str]\n\n\nSearch = Callable[[BranchInput, int], Awaitable[list[SearchHit]]]\n\n\n@dataclass\nclass Meter:\n    active: int = 0\n    peak: int = 0\n    completed: list[str] = field(default_factory=list)\n\n\ndef send_researchers(state: ParallelState) -> list[Send]:\n    return [Send(\"researcher\", {\"id\": f\"r{state['round']}-q{i}\",\n                                \"sub_question\": question})\n            for i, question in enumerate(state[\"sub_questions\"], 1)]\n\n\ndef finish(state: ParallelState, meter: Meter) -> dict:\n    expected = {packet.arg[\"id\"] for packet in send_researchers(state)}\n    branches = sorted(state[\"branches\"], key=lambda item: item[\"id\"])\n    if {item[\"id\"] for item in branches} != expected or len(branches) != len(expected):\n        raise RuntimeError(\"incomplete_or_duplicate_branches\")\n    sources = dict(state[\"sources\"])\n    for branch in branches:\n        for item in branch[\"evidence\"][\"evidence\"]:\n            sources.setdefault(item[\"url\"], item[\"title\"])\n    successes = sum(branch[\"status\"] == \"findings\" for branch in branches)\n    verdict = \"complete\" if successes == len(branches) else \"partial\" if successes else \"failed\"\n    return {\"sources\": sources, \"verdict\": verdict,\n            \"peak_active\": meter.peak, \"completion_order\": list(meter.completed)}\n\n\ndef build_graph(model, searcher: Search, extractor_factory: Callable,\n                *, backoff: float, timeout: float, meter: Meter):\n    def plan(state: ParallelState) -> dict:\n        return plan_node(state, model=model)\n\n    async def researcher(job: BranchInput) -> dict:\n        store = EvidenceStore()\n        attempts = 0\n        findings: list[Finding] = []\n        claims: list[dict] = []\n        status, error = \"error\", \"search_failed\"\n        meter.active += 1\n        meter.peak = max(meter.peak, meter.active)\n        try:\n            async with asyncio.timeout(timeout):\n                for attempts in range(1, 3):\n                    try:\n                        hits = await searcher(job, attempts)\n                        break\n                    except ClientError as exc:\n                        if exc.category != \"transient_http\" or attempts == 2:\n                            raise\n                        await asyncio.sleep(backoff)\n                store.ingest(hits)\n                error = \"extraction_rejected\"\n                raw = extract(extractor_factory(job), job[\"sub_question\"], store)\n                claims = raw[\"findings\"]\n                findings = [Finding.model_validate({\n                    key: item[key] for key in Finding.model_fields}) for item in claims]\n                status, error = raw[\"status\"], None\n        except ClientError as exc:\n            error = exc.category if exc.category in (\"transient_http\", \"client_http\") else \"search_failed\"\n        except TimeoutError:\n            status, error = \"timeout\", \"timeout\"\n        except Exception:\n            pass\n        finally:\n            meter.active -= 1\n        meter.completed.append(job[\"id\"])\n        result: BranchResult = {**job, \"status\": status, \"attempts\": attempts,\n                                \"error\": error, \"evidence\": store.snapshot(), \"claims\": claims}\n        return {\"branches\": [result], \"findings\": findings}\n\n    def merge(state: ParallelState) -> dict:\n        return finish(state, meter)\n\n    builder = StateGraph(ParallelState)\n    builder.add_node(\"plan\", plan)\n    builder.add_node(\"researcher\", researcher, input_schema=BranchInput)\n    builder.add_node(\"merge\", merge)\n    builder.add_edge(START, \"plan\")\n    builder.add_conditional_edges(\"plan\", send_researchers, [\"researcher\"])\n    builder.add_edge(\"researcher\", \"merge\")\n    builder.add_edge(\"merge\", END)\n    return builder.compile()\n\n\nasync def run_parallel(state: ResearchState, model, searcher: Search, extractor_factory: Callable,\n                       *, limit: int = 2, backoff: float = 0.01,\n                       timeout: float = 0.5) -> ParallelState:\n    if type(limit) is not int or not 1 <= limit <= 5:\n        raise ValueError(\"invalid_concurrency_limit\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"invalid_backoff\")\n    if not isfinite(timeout) or timeout <= 0:\n        raise ValueError(\"invalid_timeout\")\n    meter = Meter()\n    graph = build_graph(model, searcher, extractor_factory,\n                        backoff=backoff, timeout=timeout, meter=meter)\n    with tracing_context(enabled=False):\n        result = await graph.ainvoke({**state, \"branches\": []},\n                                     config={\"max_concurrency\": limit, \"recursion_limit\": 8})\n    if meter.active != 0 or meter.peak > limit:\n        raise RuntimeError(\"concurrency_invariant\")\n    return result\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/parallel_research/fixture.py",
      "kind": "file",
      "title": "Create src/parallel_research/fixture.py",
      "path": "src/parallel_research/fixture.py",
      "blockId": null,
      "phase": "04 · Script local search and extraction",
      "snapshot": "",
      "command": "touch src/parallel_research/fixture.py",
      "output": "Expected: empty src/parallel_research/fixture.py created."
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Import fixture and previous validation interfaces",
      "path": "src/parallel_research/fixture.py",
      "blockId": "src/parallel_research/fixture.py#block1",
      "phase": "04 · Script local search and extraction",
      "snapshot": "import asyncio\nimport json\n\nfrom grounded_claims.extract import INSUFFICIENT, sentences\nfrom http_json_client.client import Attempt, ClientError\nfrom prompt_controls.provider import Reply\nfrom research_planner.fixtures import SAMPLES\nfrom web_search_tool.search import search\n\nfrom .graph import BranchInput\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Declare seven cases and traffic evidence examples",
      "path": "src/parallel_research/fixture.py",
      "blockId": "src/parallel_research/fixture.py#block2",
      "phase": "04 · Script local search and extraction",
      "snapshot": "import asyncio\nimport json\n\nfrom grounded_claims.extract import INSUFFICIENT, sentences\nfrom http_json_client.client import Attempt, ClientError\nfrom prompt_controls.provider import Reply\nfrom research_planner.fixtures import SAMPLES\nfrom web_search_tool.search import search\n\nfrom .graph import BranchInput\n\n\nCASES = (\"partial\", \"all-success\", \"retry\", \"exhausted\", \"insufficient\", \"forged\", \"timeout\")\nTRAFFIC = [\n    (\"Pricing example assumes fewer trips at congested times.\",\n     \"Pricing example assumes some drivers change their travel time.\"),\n    (\"Transit example considers more frequent service on busy routes.\",\n     \"Transit example considers shorter waiting times for riders.\"),\n    (\"Distribution example considers fees affecting low-income drivers.\",\n     \"Distribution example considers exemptions for households with limited options.\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Create one local provider per attempt",
      "path": "src/parallel_research/fixture.py",
      "blockId": "src/parallel_research/fixture.py#block3",
      "phase": "04 · Script local search and extraction",
      "snapshot": "import asyncio\nimport json\n\nfrom grounded_claims.extract import INSUFFICIENT, sentences\nfrom http_json_client.client import Attempt, ClientError\nfrom prompt_controls.provider import Reply\nfrom research_planner.fixtures import SAMPLES\nfrom web_search_tool.search import search\n\nfrom .graph import BranchInput\n\n\nCASES = (\"partial\", \"all-success\", \"retry\", \"exhausted\", \"insufficient\", \"forged\", \"timeout\")\nTRAFFIC = [\n    (\"Pricing example assumes fewer trips at congested times.\",\n     \"Pricing example assumes some drivers change their travel time.\"),\n    (\"Transit example considers more frequent service on busy routes.\",\n     \"Transit example considers shorter waiting times for riders.\"),\n    (\"Distribution example considers fees affecting low-income drivers.\",\n     \"Distribution example considers exemptions for households with limited options.\"),\n]\n\n\nclass FixtureProvider:\n    def __init__(self, index: int, case: str, attempt: int, question: str):\n        self.index, self.case, self.attempt = index, case, attempt\n        self.question = question\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Simulate permanent and rate-limit errors",
      "path": "src/parallel_research/fixture.py",
      "blockId": "src/parallel_research/fixture.py#block4",
      "phase": "04 · Script local search and extraction",
      "snapshot": "import asyncio\nimport json\n\nfrom grounded_claims.extract import INSUFFICIENT, sentences\nfrom http_json_client.client import Attempt, ClientError\nfrom prompt_controls.provider import Reply\nfrom research_planner.fixtures import SAMPLES\nfrom web_search_tool.search import search\n\nfrom .graph import BranchInput\n\n\nCASES = (\"partial\", \"all-success\", \"retry\", \"exhausted\", \"insufficient\", \"forged\", \"timeout\")\nTRAFFIC = [\n    (\"Pricing example assumes fewer trips at congested times.\",\n     \"Pricing example assumes some drivers change their travel time.\"),\n    (\"Transit example considers more frequent service on busy routes.\",\n     \"Transit example considers shorter waiting times for riders.\"),\n    (\"Distribution example considers fees affecting low-income drivers.\",\n     \"Distribution example considers exemptions for households with limited options.\"),\n]\n\n\nclass FixtureProvider:\n    def __init__(self, index: int, case: str, attempt: int, question: str):\n        self.index, self.case, self.attempt = index, case, attempt\n        self.question = question\n\n    def fetch(self, query: str, limit: int):\n        if query != self.question:\n            raise ValueError(\"unexpected_fixture_query\")\n        if self.index == 2 and self.case == \"partial\":\n            raise ClientError(\"client_http\", [Attempt(\"POST\", 400, 0.0, \"client_http\")])\n        if self.index == 2 and (self.case == \"exhausted\" or\n                                self.case == \"retry\" and self.attempt == 1):\n            raise ClientError(\"transient_http\", [Attempt(\"POST\", 429, 0.0, \"transient_http\")])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Return raw evidence for actual normalization",
      "path": "src/parallel_research/fixture.py",
      "blockId": "src/parallel_research/fixture.py#block5",
      "phase": "04 · Script local search and extraction",
      "snapshot": "import asyncio\nimport json\n\nfrom grounded_claims.extract import INSUFFICIENT, sentences\nfrom http_json_client.client import Attempt, ClientError\nfrom prompt_controls.provider import Reply\nfrom research_planner.fixtures import SAMPLES\nfrom web_search_tool.search import search\n\nfrom .graph import BranchInput\n\n\nCASES = (\"partial\", \"all-success\", \"retry\", \"exhausted\", \"insufficient\", \"forged\", \"timeout\")\nTRAFFIC = [\n    (\"Pricing example assumes fewer trips at congested times.\",\n     \"Pricing example assumes some drivers change their travel time.\"),\n    (\"Transit example considers more frequent service on busy routes.\",\n     \"Transit example considers shorter waiting times for riders.\"),\n    (\"Distribution example considers fees affecting low-income drivers.\",\n     \"Distribution example considers exemptions for households with limited options.\"),\n]\n\n\nclass FixtureProvider:\n    def __init__(self, index: int, case: str, attempt: int, question: str):\n        self.index, self.case, self.attempt = index, case, attempt\n        self.question = question\n\n    def fetch(self, query: str, limit: int):\n        if query != self.question:\n            raise ValueError(\"unexpected_fixture_query\")\n        if self.index == 2 and self.case == \"partial\":\n            raise ClientError(\"client_http\", [Attempt(\"POST\", 400, 0.0, \"client_http\")])\n        if self.index == 2 and (self.case == \"exhausted\" or\n                                self.case == \"retry\" and self.attempt == 1):\n            raise ClientError(\"transient_http\", [Attempt(\"POST\", 429, 0.0, \"transient_http\")])\n        snippets = TRAFFIC[self.index - 1] if self.question in [q for _, q in SAMPLES[\"traffic\"][1]] else (\n            f\"Fixture example A explores the issue: {query.rstrip('?')}.\",\n            f\"Fixture example B examines the issue: {query.rstrip('?')}.\")\n        hits = [{\"title\": f\"Local fixture {self.index}.{i}\", \"content\": snippet,\n                 \"url\": f\"https://branch-{self.index}.example/source-{i}\"}\n                for i, snippet in enumerate(snippets, 1)]\n        if self.index == 2 and self.case == \"insufficient\":\n            hits = hits[:1]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Expose the asynchronous local search adapter",
      "path": "src/parallel_research/fixture.py",
      "blockId": "src/parallel_research/fixture.py#block6",
      "phase": "04 · Script local search and extraction",
      "snapshot": "import asyncio\nimport json\n\nfrom grounded_claims.extract import INSUFFICIENT, sentences\nfrom http_json_client.client import Attempt, ClientError\nfrom prompt_controls.provider import Reply\nfrom research_planner.fixtures import SAMPLES\nfrom web_search_tool.search import search\n\nfrom .graph import BranchInput\n\n\nCASES = (\"partial\", \"all-success\", \"retry\", \"exhausted\", \"insufficient\", \"forged\", \"timeout\")\nTRAFFIC = [\n    (\"Pricing example assumes fewer trips at congested times.\",\n     \"Pricing example assumes some drivers change their travel time.\"),\n    (\"Transit example considers more frequent service on busy routes.\",\n     \"Transit example considers shorter waiting times for riders.\"),\n    (\"Distribution example considers fees affecting low-income drivers.\",\n     \"Distribution example considers exemptions for households with limited options.\"),\n]\n\n\nclass FixtureProvider:\n    def __init__(self, index: int, case: str, attempt: int, question: str):\n        self.index, self.case, self.attempt = index, case, attempt\n        self.question = question\n\n    def fetch(self, query: str, limit: int):\n        if query != self.question:\n            raise ValueError(\"unexpected_fixture_query\")\n        if self.index == 2 and self.case == \"partial\":\n            raise ClientError(\"client_http\", [Attempt(\"POST\", 400, 0.0, \"client_http\")])\n        if self.index == 2 and (self.case == \"exhausted\" or\n                                self.case == \"retry\" and self.attempt == 1):\n            raise ClientError(\"transient_http\", [Attempt(\"POST\", 429, 0.0, \"transient_http\")])\n        snippets = TRAFFIC[self.index - 1] if self.question in [q for _, q in SAMPLES[\"traffic\"][1]] else (\n            f\"Fixture example A explores the issue: {query.rstrip('?')}.\",\n            f\"Fixture example B examines the issue: {query.rstrip('?')}.\")\n        hits = [{\"title\": f\"Local fixture {self.index}.{i}\", \"content\": snippet,\n                 \"url\": f\"https://branch-{self.index}.example/source-{i}\"}\n                for i, snippet in enumerate(snippets, 1)]\n        if self.index == 2 and self.case == \"insufficient\":\n            hits = hits[:1]\n        return {\"results\": hits[:limit]}, (Attempt(\"POST\", 200, 0.0, \"success\"),)\n\n\ndef fixture_search(case: str):\n    async def lookup(job: BranchInput, attempt: int):\n        index = int(job[\"id\"].rsplit(\"q\", 1)[1])\n        await asyncio.sleep(1.0 if case == \"timeout\" and index == 2 else\n                            0.04 if index == 1 else 0.01)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Call the previous search cleaner",
      "path": "src/parallel_research/fixture.py",
      "blockId": "src/parallel_research/fixture.py#block7",
      "phase": "04 · Script local search and extraction",
      "snapshot": "import asyncio\nimport json\n\nfrom grounded_claims.extract import INSUFFICIENT, sentences\nfrom http_json_client.client import Attempt, ClientError\nfrom prompt_controls.provider import Reply\nfrom research_planner.fixtures import SAMPLES\nfrom web_search_tool.search import search\n\nfrom .graph import BranchInput\n\n\nCASES = (\"partial\", \"all-success\", \"retry\", \"exhausted\", \"insufficient\", \"forged\", \"timeout\")\nTRAFFIC = [\n    (\"Pricing example assumes fewer trips at congested times.\",\n     \"Pricing example assumes some drivers change their travel time.\"),\n    (\"Transit example considers more frequent service on busy routes.\",\n     \"Transit example considers shorter waiting times for riders.\"),\n    (\"Distribution example considers fees affecting low-income drivers.\",\n     \"Distribution example considers exemptions for households with limited options.\"),\n]\n\n\nclass FixtureProvider:\n    def __init__(self, index: int, case: str, attempt: int, question: str):\n        self.index, self.case, self.attempt = index, case, attempt\n        self.question = question\n\n    def fetch(self, query: str, limit: int):\n        if query != self.question:\n            raise ValueError(\"unexpected_fixture_query\")\n        if self.index == 2 and self.case == \"partial\":\n            raise ClientError(\"client_http\", [Attempt(\"POST\", 400, 0.0, \"client_http\")])\n        if self.index == 2 and (self.case == \"exhausted\" or\n                                self.case == \"retry\" and self.attempt == 1):\n            raise ClientError(\"transient_http\", [Attempt(\"POST\", 429, 0.0, \"transient_http\")])\n        snippets = TRAFFIC[self.index - 1] if self.question in [q for _, q in SAMPLES[\"traffic\"][1]] else (\n            f\"Fixture example A explores the issue: {query.rstrip('?')}.\",\n            f\"Fixture example B examines the issue: {query.rstrip('?')}.\")\n        hits = [{\"title\": f\"Local fixture {self.index}.{i}\", \"content\": snippet,\n                 \"url\": f\"https://branch-{self.index}.example/source-{i}\"}\n                for i, snippet in enumerate(snippets, 1)]\n        if self.index == 2 and self.case == \"insufficient\":\n            hits = hits[:1]\n        return {\"results\": hits[:limit]}, (Attempt(\"POST\", 200, 0.0, \"success\"),)\n\n\ndef fixture_search(case: str):\n    async def lookup(job: BranchInput, attempt: int):\n        index = int(job[\"id\"].rsplit(\"q\", 1)[1])\n        await asyncio.sleep(1.0 if case == \"timeout\" and index == 2 else\n                            0.04 if index == 1 else 0.01)\n        hits, _ = search(job[\"sub_question\"], FixtureProvider(\n            index, case, attempt, job[\"sub_question\"]), limit=5)\n        return hits\n\n    return lookup\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Create a local extraction client",
      "path": "src/parallel_research/fixture.py",
      "blockId": "src/parallel_research/fixture.py#block8",
      "phase": "04 · Script local search and extraction",
      "snapshot": "import asyncio\nimport json\n\nfrom grounded_claims.extract import INSUFFICIENT, sentences\nfrom http_json_client.client import Attempt, ClientError\nfrom prompt_controls.provider import Reply\nfrom research_planner.fixtures import SAMPLES\nfrom web_search_tool.search import search\n\nfrom .graph import BranchInput\n\n\nCASES = (\"partial\", \"all-success\", \"retry\", \"exhausted\", \"insufficient\", \"forged\", \"timeout\")\nTRAFFIC = [\n    (\"Pricing example assumes fewer trips at congested times.\",\n     \"Pricing example assumes some drivers change their travel time.\"),\n    (\"Transit example considers more frequent service on busy routes.\",\n     \"Transit example considers shorter waiting times for riders.\"),\n    (\"Distribution example considers fees affecting low-income drivers.\",\n     \"Distribution example considers exemptions for households with limited options.\"),\n]\n\n\nclass FixtureProvider:\n    def __init__(self, index: int, case: str, attempt: int, question: str):\n        self.index, self.case, self.attempt = index, case, attempt\n        self.question = question\n\n    def fetch(self, query: str, limit: int):\n        if query != self.question:\n            raise ValueError(\"unexpected_fixture_query\")\n        if self.index == 2 and self.case == \"partial\":\n            raise ClientError(\"client_http\", [Attempt(\"POST\", 400, 0.0, \"client_http\")])\n        if self.index == 2 and (self.case == \"exhausted\" or\n                                self.case == \"retry\" and self.attempt == 1):\n            raise ClientError(\"transient_http\", [Attempt(\"POST\", 429, 0.0, \"transient_http\")])\n        snippets = TRAFFIC[self.index - 1] if self.question in [q for _, q in SAMPLES[\"traffic\"][1]] else (\n            f\"Fixture example A explores the issue: {query.rstrip('?')}.\",\n            f\"Fixture example B examines the issue: {query.rstrip('?')}.\")\n        hits = [{\"title\": f\"Local fixture {self.index}.{i}\", \"content\": snippet,\n                 \"url\": f\"https://branch-{self.index}.example/source-{i}\"}\n                for i, snippet in enumerate(snippets, 1)]\n        if self.index == 2 and self.case == \"insufficient\":\n            hits = hits[:1]\n        return {\"results\": hits[:limit]}, (Attempt(\"POST\", 200, 0.0, \"success\"),)\n\n\ndef fixture_search(case: str):\n    async def lookup(job: BranchInput, attempt: int):\n        index = int(job[\"id\"].rsplit(\"q\", 1)[1])\n        await asyncio.sleep(1.0 if case == \"timeout\" and index == 2 else\n                            0.04 if index == 1 else 0.01)\n        hits, _ = search(job[\"sub_question\"], FixtureProvider(\n            index, case, attempt, job[\"sub_question\"]), limit=5)\n        return hits\n\n    return lookup\n\n\nclass FixtureExtractor:\n    def __init__(self, forge: bool):\n        self.forge = forge\n        self.responses = self\n\n    def create(self, **payload) -> Reply:\n        data = json.loads(payload[\"input\"][-1][\"content\"])\n        claims, seen = [], set()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Build candidate claims from exact supplied snippets",
      "path": "src/parallel_research/fixture.py",
      "blockId": "src/parallel_research/fixture.py#block9",
      "phase": "04 · Script local search and extraction",
      "snapshot": "import asyncio\nimport json\n\nfrom grounded_claims.extract import INSUFFICIENT, sentences\nfrom http_json_client.client import Attempt, ClientError\nfrom prompt_controls.provider import Reply\nfrom research_planner.fixtures import SAMPLES\nfrom web_search_tool.search import search\n\nfrom .graph import BranchInput\n\n\nCASES = (\"partial\", \"all-success\", \"retry\", \"exhausted\", \"insufficient\", \"forged\", \"timeout\")\nTRAFFIC = [\n    (\"Pricing example assumes fewer trips at congested times.\",\n     \"Pricing example assumes some drivers change their travel time.\"),\n    (\"Transit example considers more frequent service on busy routes.\",\n     \"Transit example considers shorter waiting times for riders.\"),\n    (\"Distribution example considers fees affecting low-income drivers.\",\n     \"Distribution example considers exemptions for households with limited options.\"),\n]\n\n\nclass FixtureProvider:\n    def __init__(self, index: int, case: str, attempt: int, question: str):\n        self.index, self.case, self.attempt = index, case, attempt\n        self.question = question\n\n    def fetch(self, query: str, limit: int):\n        if query != self.question:\n            raise ValueError(\"unexpected_fixture_query\")\n        if self.index == 2 and self.case == \"partial\":\n            raise ClientError(\"client_http\", [Attempt(\"POST\", 400, 0.0, \"client_http\")])\n        if self.index == 2 and (self.case == \"exhausted\" or\n                                self.case == \"retry\" and self.attempt == 1):\n            raise ClientError(\"transient_http\", [Attempt(\"POST\", 429, 0.0, \"transient_http\")])\n        snippets = TRAFFIC[self.index - 1] if self.question in [q for _, q in SAMPLES[\"traffic\"][1]] else (\n            f\"Fixture example A explores the issue: {query.rstrip('?')}.\",\n            f\"Fixture example B examines the issue: {query.rstrip('?')}.\")\n        hits = [{\"title\": f\"Local fixture {self.index}.{i}\", \"content\": snippet,\n                 \"url\": f\"https://branch-{self.index}.example/source-{i}\"}\n                for i, snippet in enumerate(snippets, 1)]\n        if self.index == 2 and self.case == \"insufficient\":\n            hits = hits[:1]\n        return {\"results\": hits[:limit]}, (Attempt(\"POST\", 200, 0.0, \"success\"),)\n\n\ndef fixture_search(case: str):\n    async def lookup(job: BranchInput, attempt: int):\n        index = int(job[\"id\"].rsplit(\"q\", 1)[1])\n        await asyncio.sleep(1.0 if case == \"timeout\" and index == 2 else\n                            0.04 if index == 1 else 0.01)\n        hits, _ = search(job[\"sub_question\"], FixtureProvider(\n            index, case, attempt, job[\"sub_question\"]), limit=5)\n        return hits\n\n    return lookup\n\n\nclass FixtureExtractor:\n    def __init__(self, forge: bool):\n        self.forge = forge\n        self.responses = self\n\n    def create(self, **payload) -> Reply:\n        data = json.loads(payload[\"input\"][-1][\"content\"])\n        claims, seen = [], set()\n        for item in data[\"evidence\"]:\n            for claim in sorted(sentences(item[\"snippet\"])):\n                if claim not in seen:\n                    seen.add(claim)\n                    claims.append({\"sub_question\": data[\"sub_question\"], \"claim\": claim,\n                                   \"url\": item[\"url\"], \"supporting_snippet\": item[\"snippet\"]})\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Script insufficiency and a forged-reference rejection",
      "path": "src/parallel_research/fixture.py",
      "blockId": "src/parallel_research/fixture.py#block10",
      "phase": "04 · Script local search and extraction",
      "snapshot": "import asyncio\nimport json\n\nfrom grounded_claims.extract import INSUFFICIENT, sentences\nfrom http_json_client.client import Attempt, ClientError\nfrom prompt_controls.provider import Reply\nfrom research_planner.fixtures import SAMPLES\nfrom web_search_tool.search import search\n\nfrom .graph import BranchInput\n\n\nCASES = (\"partial\", \"all-success\", \"retry\", \"exhausted\", \"insufficient\", \"forged\", \"timeout\")\nTRAFFIC = [\n    (\"Pricing example assumes fewer trips at congested times.\",\n     \"Pricing example assumes some drivers change their travel time.\"),\n    (\"Transit example considers more frequent service on busy routes.\",\n     \"Transit example considers shorter waiting times for riders.\"),\n    (\"Distribution example considers fees affecting low-income drivers.\",\n     \"Distribution example considers exemptions for households with limited options.\"),\n]\n\n\nclass FixtureProvider:\n    def __init__(self, index: int, case: str, attempt: int, question: str):\n        self.index, self.case, self.attempt = index, case, attempt\n        self.question = question\n\n    def fetch(self, query: str, limit: int):\n        if query != self.question:\n            raise ValueError(\"unexpected_fixture_query\")\n        if self.index == 2 and self.case == \"partial\":\n            raise ClientError(\"client_http\", [Attempt(\"POST\", 400, 0.0, \"client_http\")])\n        if self.index == 2 and (self.case == \"exhausted\" or\n                                self.case == \"retry\" and self.attempt == 1):\n            raise ClientError(\"transient_http\", [Attempt(\"POST\", 429, 0.0, \"transient_http\")])\n        snippets = TRAFFIC[self.index - 1] if self.question in [q for _, q in SAMPLES[\"traffic\"][1]] else (\n            f\"Fixture example A explores the issue: {query.rstrip('?')}.\",\n            f\"Fixture example B examines the issue: {query.rstrip('?')}.\")\n        hits = [{\"title\": f\"Local fixture {self.index}.{i}\", \"content\": snippet,\n                 \"url\": f\"https://branch-{self.index}.example/source-{i}\"}\n                for i, snippet in enumerate(snippets, 1)]\n        if self.index == 2 and self.case == \"insufficient\":\n            hits = hits[:1]\n        return {\"results\": hits[:limit]}, (Attempt(\"POST\", 200, 0.0, \"success\"),)\n\n\ndef fixture_search(case: str):\n    async def lookup(job: BranchInput, attempt: int):\n        index = int(job[\"id\"].rsplit(\"q\", 1)[1])\n        await asyncio.sleep(1.0 if case == \"timeout\" and index == 2 else\n                            0.04 if index == 1 else 0.01)\n        hits, _ = search(job[\"sub_question\"], FixtureProvider(\n            index, case, attempt, job[\"sub_question\"]), limit=5)\n        return hits\n\n    return lookup\n\n\nclass FixtureExtractor:\n    def __init__(self, forge: bool):\n        self.forge = forge\n        self.responses = self\n\n    def create(self, **payload) -> Reply:\n        data = json.loads(payload[\"input\"][-1][\"content\"])\n        claims, seen = [], set()\n        for item in data[\"evidence\"]:\n            for claim in sorted(sentences(item[\"snippet\"])):\n                if claim not in seen:\n                    seen.add(claim)\n                    claims.append({\"sub_question\": data[\"sub_question\"], \"claim\": claim,\n                                   \"url\": item[\"url\"], \"supporting_snippet\": item[\"snippet\"]})\n        if len(claims) < 2:\n            raw = {\"status\": \"insufficient\", \"reason\": INSUFFICIENT, \"findings\": []}\n        else:\n            raw = {\"status\": \"findings\", \"reason\": None, \"findings\": claims[:4]}\n            if self.forge:\n                raw[\"findings\"][0][\"url\"] = \"https://invented.example/never-fetched\"\n        return Reply(json.dumps(raw), None)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Create a new extractor for each branch",
      "path": "src/parallel_research/fixture.py",
      "blockId": "src/parallel_research/fixture.py#block11",
      "phase": "04 · Script local search and extraction",
      "snapshot": "import asyncio\nimport json\n\nfrom grounded_claims.extract import INSUFFICIENT, sentences\nfrom http_json_client.client import Attempt, ClientError\nfrom prompt_controls.provider import Reply\nfrom research_planner.fixtures import SAMPLES\nfrom web_search_tool.search import search\n\nfrom .graph import BranchInput\n\n\nCASES = (\"partial\", \"all-success\", \"retry\", \"exhausted\", \"insufficient\", \"forged\", \"timeout\")\nTRAFFIC = [\n    (\"Pricing example assumes fewer trips at congested times.\",\n     \"Pricing example assumes some drivers change their travel time.\"),\n    (\"Transit example considers more frequent service on busy routes.\",\n     \"Transit example considers shorter waiting times for riders.\"),\n    (\"Distribution example considers fees affecting low-income drivers.\",\n     \"Distribution example considers exemptions for households with limited options.\"),\n]\n\n\nclass FixtureProvider:\n    def __init__(self, index: int, case: str, attempt: int, question: str):\n        self.index, self.case, self.attempt = index, case, attempt\n        self.question = question\n\n    def fetch(self, query: str, limit: int):\n        if query != self.question:\n            raise ValueError(\"unexpected_fixture_query\")\n        if self.index == 2 and self.case == \"partial\":\n            raise ClientError(\"client_http\", [Attempt(\"POST\", 400, 0.0, \"client_http\")])\n        if self.index == 2 and (self.case == \"exhausted\" or\n                                self.case == \"retry\" and self.attempt == 1):\n            raise ClientError(\"transient_http\", [Attempt(\"POST\", 429, 0.0, \"transient_http\")])\n        snippets = TRAFFIC[self.index - 1] if self.question in [q for _, q in SAMPLES[\"traffic\"][1]] else (\n            f\"Fixture example A explores the issue: {query.rstrip('?')}.\",\n            f\"Fixture example B examines the issue: {query.rstrip('?')}.\")\n        hits = [{\"title\": f\"Local fixture {self.index}.{i}\", \"content\": snippet,\n                 \"url\": f\"https://branch-{self.index}.example/source-{i}\"}\n                for i, snippet in enumerate(snippets, 1)]\n        if self.index == 2 and self.case == \"insufficient\":\n            hits = hits[:1]\n        return {\"results\": hits[:limit]}, (Attempt(\"POST\", 200, 0.0, \"success\"),)\n\n\ndef fixture_search(case: str):\n    async def lookup(job: BranchInput, attempt: int):\n        index = int(job[\"id\"].rsplit(\"q\", 1)[1])\n        await asyncio.sleep(1.0 if case == \"timeout\" and index == 2 else\n                            0.04 if index == 1 else 0.01)\n        hits, _ = search(job[\"sub_question\"], FixtureProvider(\n            index, case, attempt, job[\"sub_question\"]), limit=5)\n        return hits\n\n    return lookup\n\n\nclass FixtureExtractor:\n    def __init__(self, forge: bool):\n        self.forge = forge\n        self.responses = self\n\n    def create(self, **payload) -> Reply:\n        data = json.loads(payload[\"input\"][-1][\"content\"])\n        claims, seen = [], set()\n        for item in data[\"evidence\"]:\n            for claim in sorted(sentences(item[\"snippet\"])):\n                if claim not in seen:\n                    seen.add(claim)\n                    claims.append({\"sub_question\": data[\"sub_question\"], \"claim\": claim,\n                                   \"url\": item[\"url\"], \"supporting_snippet\": item[\"snippet\"]})\n        if len(claims) < 2:\n            raw = {\"status\": \"insufficient\", \"reason\": INSUFFICIENT, \"findings\": []}\n        else:\n            raw = {\"status\": \"findings\", \"reason\": None, \"findings\": claims[:4]}\n            if self.forge:\n                raw[\"findings\"][0][\"url\"] = \"https://invented.example/never-fetched\"\n        return Reply(json.dumps(raw), None)\n\n\ndef fixture_extractor(case: str):\n    return lambda job: FixtureExtractor(case == \"forged\" and job[\"id\"].endswith(\"-q2\"))\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/parallel_research/cli.py",
      "kind": "file",
      "title": "Create src/parallel_research/cli.py",
      "path": "src/parallel_research/cli.py",
      "blockId": null,
      "phase": "05 · Build the CLI",
      "snapshot": "",
      "command": "touch src/parallel_research/cli.py",
      "output": "Expected: empty src/parallel_research/cli.py created."
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Connect the CLI to actual graph components",
      "path": "src/parallel_research/cli.py",
      "blockId": "src/parallel_research/cli.py#block1",
      "phase": "05 · Build the CLI",
      "snapshot": "import argparse\nimport asyncio\nimport json\n\nfrom research_graph.graph import json_ready\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\n\nfrom .fixture import CASES, fixture_extractor, fixture_search\nfrom .graph import run_parallel\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:54",
      "kind": "block",
      "title": "Parse fixture plan and concurrency options",
      "path": "src/parallel_research/cli.py",
      "blockId": "src/parallel_research/cli.py#block2",
      "phase": "05 · Build the CLI",
      "snapshot": "import argparse\nimport asyncio\nimport json\n\nfrom research_graph.graph import json_ready\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\n\nfrom .fixture import CASES, fixture_extractor, fixture_search\nfrom .graph import run_parallel\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run LangGraph Send with local fixture researchers.\")\n    parser.add_argument(\"--case\", choices=CASES, default=\"partial\")\n    parser.add_argument(\"--sample\", choices=tuple(SAMPLES), default=\"traffic\")\n    parser.add_argument(\"--limit\", type=int, default=2)\n    args = parser.parse_args()\n    state = initial_state(SAMPLES[args.sample][0])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Run the actual async graph and serialize state",
      "path": "src/parallel_research/cli.py",
      "blockId": "src/parallel_research/cli.py#block3",
      "phase": "05 · Build the CLI",
      "snapshot": "import argparse\nimport asyncio\nimport json\n\nfrom research_graph.graph import json_ready\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\n\nfrom .fixture import CASES, fixture_extractor, fixture_search\nfrom .graph import run_parallel\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run LangGraph Send with local fixture researchers.\")\n    parser.add_argument(\"--case\", choices=CASES, default=\"partial\")\n    parser.add_argument(\"--sample\", choices=tuple(SAMPLES), default=\"traffic\")\n    parser.add_argument(\"--limit\", type=int, default=2)\n    args = parser.parse_args()\n    state = initial_state(SAMPLES[args.sample][0])\n    try:\n        result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(args.case),\n                                          fixture_extractor(args.case), limit=args.limit))\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps({\"mode\": \"OFFLINE FIXTURE\", **json_ready(result)}))\n    return 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Expose a direct script entry point",
      "path": "src/parallel_research/cli.py",
      "blockId": "src/parallel_research/cli.py#block4",
      "phase": "05 · Build the CLI",
      "snapshot": "import argparse\nimport asyncio\nimport json\n\nfrom research_graph.graph import json_ready\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\n\nfrom .fixture import CASES, fixture_extractor, fixture_search\nfrom .graph import run_parallel\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run LangGraph Send with local fixture researchers.\")\n    parser.add_argument(\"--case\", choices=CASES, default=\"partial\")\n    parser.add_argument(\"--sample\", choices=tuple(SAMPLES), default=\"traffic\")\n    parser.add_argument(\"--limit\", type=int, default=2)\n    args = parser.parse_args()\n    state = initial_state(SAMPLES[args.sample][0])\n    try:\n        result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(args.case),\n                                          fixture_extractor(args.case), limit=args.limit))\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps({\"mode\": \"OFFLINE FIXTURE\", **json_ready(result)}))\n    return 0\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:tests/test_parallel.py",
      "kind": "file",
      "title": "Create tests/test_parallel.py",
      "path": "tests/test_parallel.py",
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": "",
      "command": "touch tests/test_parallel.py",
      "output": "Expected: empty tests/test_parallel.py created."
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Import runtime and assertion utilities",
      "path": "tests/test_parallel.py",
      "blockId": "tests/test_parallel.py#block1",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Import real graph and fixture functions",
      "path": "tests/test_parallel.py",
      "blockId": "tests/test_parallel.py#block2",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Create reusable test invocation helpers",
      "path": "tests/test_parallel.py",
      "blockId": "tests/test_parallel.py#block3",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Test actual Send packet identity and question mapping",
      "path": "tests/test_parallel.py",
      "blockId": "tests/test_parallel.py#block4",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Parameterize success and failure expectations",
      "path": "tests/test_parallel.py",
      "blockId": "tests/test_parallel.py#block5",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Check all branches and inherited findings survive",
      "path": "tests/test_parallel.py",
      "blockId": "tests/test_parallel.py#block6",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:64",
      "kind": "block",
      "title": "Check every claim retains scoped source evidence",
      "path": "tests/test_parallel.py",
      "blockId": "tests/test_parallel.py#block7",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Compare merged findings as a multiset",
      "path": "tests/test_parallel.py",
      "blockId": "tests/test_parallel.py#block8",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Measure actual parallelism with an independent counter",
      "path": "tests/test_parallel.py",
      "blockId": "tests/test_parallel.py#block9",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Verify five-way fan-out and independently measured peak",
      "path": "tests/test_parallel.py",
      "blockId": "tests/test_parallel.py#block10",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:68",
      "kind": "block",
      "title": "Check every five-way finding and source",
      "path": "tests/test_parallel.py",
      "blockId": "tests/test_parallel.py#block11",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Capture retry attempt times",
      "path": "tests/test_parallel.py",
      "blockId": "tests/test_parallel.py#block12",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n\n\ndef test_retry_backoff_is_measured_and_bounded():\n    async def demo():\n        calls = []\n        local = fixture_search(\"retry\")\n\n        async def observed(job, attempt):\n            if job[\"id\"] == \"r0-q2\":\n                calls.append((attempt, monotonic()))\n            return await local(job, attempt)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Assert exactly two attempts and actual backoff",
      "path": "tests/test_parallel.py",
      "blockId": "tests/test_parallel.py#block13",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n\n\ndef test_retry_backoff_is_measured_and_bounded():\n    async def demo():\n        calls = []\n        local = fixture_search(\"retry\")\n\n        async def observed(job, attempt):\n            if job[\"id\"] == \"r0-q2\":\n                calls.append((attempt, monotonic()))\n            return await local(job, attempt)\n\n        result = await run_parallel(seed(), FixtureModel(), observed,\n                                    fixture_extractor(\"retry\"), backoff=0.025)\n        assert [attempt for attempt, _ in calls] == [1, 2]\n        assert calls[1][1] - calls[0][1] >= 0.025\n        assert result[\"verdict\"] == \"complete\"\n\n    asyncio.run(demo())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "block",
      "title": "Preserve findings from an earlier round",
      "path": "tests/test_parallel.py",
      "blockId": "tests/test_parallel.py#block14",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n\n\ndef test_retry_backoff_is_measured_and_bounded():\n    async def demo():\n        calls = []\n        local = fixture_search(\"retry\")\n\n        async def observed(job, attempt):\n            if job[\"id\"] == \"r0-q2\":\n                calls.append((attempt, monotonic()))\n            return await local(job, attempt)\n\n        result = await run_parallel(seed(), FixtureModel(), observed,\n                                    fixture_extractor(\"retry\"), backoff=0.025)\n        assert [attempt for attempt, _ in calls] == [1, 2]\n        assert calls[1][1] - calls[0][1] >= 0.025\n        assert result[\"verdict\"] == \"complete\"\n\n    asyncio.run(demo())\n\n\ndef test_seeded_findings_sources_and_round_preserved():\n    state = seed()\n    old = Finding(sub_question=\"Earlier?\", claim=\"An earlier fixture sentence.\",\n                  url=\"https://prior.example/source\", supporting_snippet=\"An earlier fixture sentence.\")\n    state.update(findings=[old], sources={old.url: \"Earlier source\"}, round=2,\n                 report=\"Earlier report\")\n    result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(\"partial\"),\n                                      fixture_extractor(\"partial\")))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:72",
      "kind": "block",
      "title": "Assert old state and new branch identities coexist",
      "path": "tests/test_parallel.py",
      "blockId": "tests/test_parallel.py#block15",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n\n\ndef test_retry_backoff_is_measured_and_bounded():\n    async def demo():\n        calls = []\n        local = fixture_search(\"retry\")\n\n        async def observed(job, attempt):\n            if job[\"id\"] == \"r0-q2\":\n                calls.append((attempt, monotonic()))\n            return await local(job, attempt)\n\n        result = await run_parallel(seed(), FixtureModel(), observed,\n                                    fixture_extractor(\"retry\"), backoff=0.025)\n        assert [attempt for attempt, _ in calls] == [1, 2]\n        assert calls[1][1] - calls[0][1] >= 0.025\n        assert result[\"verdict\"] == \"complete\"\n\n    asyncio.run(demo())\n\n\ndef test_seeded_findings_sources_and_round_preserved():\n    state = seed()\n    old = Finding(sub_question=\"Earlier?\", claim=\"An earlier fixture sentence.\",\n                  url=\"https://prior.example/source\", supporting_snippet=\"An earlier fixture sentence.\")\n    state.update(findings=[old], sources={old.url: \"Earlier source\"}, round=2,\n                 report=\"Earlier report\")\n    result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(\"partial\"),\n                                      fixture_extractor(\"partial\")))\n    assert old in result[\"findings\"] and len(result[\"findings\"]) == 5\n    assert result[\"sources\"][old.url] == \"Earlier source\"\n    assert result[\"report\"] == \"Earlier report\" and result[\"round\"] == 2\n    assert {b[\"id\"] for b in result[\"branches\"]} == {\"r2-q1\", \"r2-q2\", \"r2-q3\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Test shared URLs with branch-local evidence",
      "path": "tests/test_parallel.py",
      "blockId": "tests/test_parallel.py#block16",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n\n\ndef test_retry_backoff_is_measured_and_bounded():\n    async def demo():\n        calls = []\n        local = fixture_search(\"retry\")\n\n        async def observed(job, attempt):\n            if job[\"id\"] == \"r0-q2\":\n                calls.append((attempt, monotonic()))\n            return await local(job, attempt)\n\n        result = await run_parallel(seed(), FixtureModel(), observed,\n                                    fixture_extractor(\"retry\"), backoff=0.025)\n        assert [attempt for attempt, _ in calls] == [1, 2]\n        assert calls[1][1] - calls[0][1] >= 0.025\n        assert result[\"verdict\"] == \"complete\"\n\n    asyncio.run(demo())\n\n\ndef test_seeded_findings_sources_and_round_preserved():\n    state = seed()\n    old = Finding(sub_question=\"Earlier?\", claim=\"An earlier fixture sentence.\",\n                  url=\"https://prior.example/source\", supporting_snippet=\"An earlier fixture sentence.\")\n    state.update(findings=[old], sources={old.url: \"Earlier source\"}, round=2,\n                 report=\"Earlier report\")\n    result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(\"partial\"),\n                                      fixture_extractor(\"partial\")))\n    assert old in result[\"findings\"] and len(result[\"findings\"]) == 5\n    assert result[\"sources\"][old.url] == \"Earlier source\"\n    assert result[\"report\"] == \"Earlier report\" and result[\"round\"] == 2\n    assert {b[\"id\"] for b in result[\"branches\"]} == {\"r2-q1\", \"r2-q2\", \"r2-q3\"}\n\n\ndef test_shared_url_keeps_distinct_branch_claims_and_local_ids():\n    async def lookup(job, attempt):\n        return [SearchHit(\"Shared URL\", \"https://shared.example/a\",\n                          f\"Local fixture sentence for {job['id']}.\"),\n                SearchHit(\"Other URL\", \"https://shared.example/b\",\n                          f\"Second fixture sentence for {job['id']}.\")]\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup,\n                                      fixture_extractor(\"all-success\")))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
      "kind": "block",
      "title": "Check scoped IDs and distinct claims",
      "path": "tests/test_parallel.py",
      "blockId": "tests/test_parallel.py#block17",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n\n\ndef test_retry_backoff_is_measured_and_bounded():\n    async def demo():\n        calls = []\n        local = fixture_search(\"retry\")\n\n        async def observed(job, attempt):\n            if job[\"id\"] == \"r0-q2\":\n                calls.append((attempt, monotonic()))\n            return await local(job, attempt)\n\n        result = await run_parallel(seed(), FixtureModel(), observed,\n                                    fixture_extractor(\"retry\"), backoff=0.025)\n        assert [attempt for attempt, _ in calls] == [1, 2]\n        assert calls[1][1] - calls[0][1] >= 0.025\n        assert result[\"verdict\"] == \"complete\"\n\n    asyncio.run(demo())\n\n\ndef test_seeded_findings_sources_and_round_preserved():\n    state = seed()\n    old = Finding(sub_question=\"Earlier?\", claim=\"An earlier fixture sentence.\",\n                  url=\"https://prior.example/source\", supporting_snippet=\"An earlier fixture sentence.\")\n    state.update(findings=[old], sources={old.url: \"Earlier source\"}, round=2,\n                 report=\"Earlier report\")\n    result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(\"partial\"),\n                                      fixture_extractor(\"partial\")))\n    assert old in result[\"findings\"] and len(result[\"findings\"]) == 5\n    assert result[\"sources\"][old.url] == \"Earlier source\"\n    assert result[\"report\"] == \"Earlier report\" and result[\"round\"] == 2\n    assert {b[\"id\"] for b in result[\"branches\"]} == {\"r2-q1\", \"r2-q2\", \"r2-q3\"}\n\n\ndef test_shared_url_keeps_distinct_branch_claims_and_local_ids():\n    async def lookup(job, attempt):\n        return [SearchHit(\"Shared URL\", \"https://shared.example/a\",\n                          f\"Local fixture sentence for {job['id']}.\"),\n                SearchHit(\"Other URL\", \"https://shared.example/b\",\n                          f\"Second fixture sentence for {job['id']}.\")]\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup,\n                                      fixture_extractor(\"all-success\")))\n    assert len(result[\"sources\"]) == 2 and len(result[\"findings\"]) == 6\n    assert len({c[\"claim_id\"] for b in result[\"branches\"] for c in b[\"claims\"]}) == 6\n    assert all(b[\"evidence\"][\"evidence\"][0][\"id\"] == \"E1\" for b in result[\"branches\"])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:75",
      "kind": "block",
      "title": "Verify all failed branches are accounted for",
      "path": "tests/test_parallel.py",
      "blockId": "tests/test_parallel.py#block18",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n\n\ndef test_retry_backoff_is_measured_and_bounded():\n    async def demo():\n        calls = []\n        local = fixture_search(\"retry\")\n\n        async def observed(job, attempt):\n            if job[\"id\"] == \"r0-q2\":\n                calls.append((attempt, monotonic()))\n            return await local(job, attempt)\n\n        result = await run_parallel(seed(), FixtureModel(), observed,\n                                    fixture_extractor(\"retry\"), backoff=0.025)\n        assert [attempt for attempt, _ in calls] == [1, 2]\n        assert calls[1][1] - calls[0][1] >= 0.025\n        assert result[\"verdict\"] == \"complete\"\n\n    asyncio.run(demo())\n\n\ndef test_seeded_findings_sources_and_round_preserved():\n    state = seed()\n    old = Finding(sub_question=\"Earlier?\", claim=\"An earlier fixture sentence.\",\n                  url=\"https://prior.example/source\", supporting_snippet=\"An earlier fixture sentence.\")\n    state.update(findings=[old], sources={old.url: \"Earlier source\"}, round=2,\n                 report=\"Earlier report\")\n    result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(\"partial\"),\n                                      fixture_extractor(\"partial\")))\n    assert old in result[\"findings\"] and len(result[\"findings\"]) == 5\n    assert result[\"sources\"][old.url] == \"Earlier source\"\n    assert result[\"report\"] == \"Earlier report\" and result[\"round\"] == 2\n    assert {b[\"id\"] for b in result[\"branches\"]} == {\"r2-q1\", \"r2-q2\", \"r2-q3\"}\n\n\ndef test_shared_url_keeps_distinct_branch_claims_and_local_ids():\n    async def lookup(job, attempt):\n        return [SearchHit(\"Shared URL\", \"https://shared.example/a\",\n                          f\"Local fixture sentence for {job['id']}.\"),\n                SearchHit(\"Other URL\", \"https://shared.example/b\",\n                          f\"Second fixture sentence for {job['id']}.\")]\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup,\n                                      fixture_extractor(\"all-success\")))\n    assert len(result[\"sources\"]) == 2 and len(result[\"findings\"]) == 6\n    assert len({c[\"claim_id\"] for b in result[\"branches\"] for c in b[\"claims\"]}) == 6\n    assert all(b[\"evidence\"][\"evidence\"][0][\"id\"] == \"E1\" for b in result[\"branches\"])\n\n\ndef test_all_failed_accounted_for():\n    async def fail(job, attempt):\n        raise ClientError(\"client_http\", [])\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), fail, fixture_extractor(\"partial\")))\n    assert result[\"verdict\"] == \"failed\" and result[\"findings\"] == []\n    assert len(result[\"branches\"]) == 3\n    assert all(b[\"attempts\"] == 1 and b[\"error\"] == \"client_http\" for b in result[\"branches\"])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "block",
      "title": "Prove fabricated references never become findings",
      "path": "tests/test_parallel.py",
      "blockId": "tests/test_parallel.py#block19",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n\n\ndef test_retry_backoff_is_measured_and_bounded():\n    async def demo():\n        calls = []\n        local = fixture_search(\"retry\")\n\n        async def observed(job, attempt):\n            if job[\"id\"] == \"r0-q2\":\n                calls.append((attempt, monotonic()))\n            return await local(job, attempt)\n\n        result = await run_parallel(seed(), FixtureModel(), observed,\n                                    fixture_extractor(\"retry\"), backoff=0.025)\n        assert [attempt for attempt, _ in calls] == [1, 2]\n        assert calls[1][1] - calls[0][1] >= 0.025\n        assert result[\"verdict\"] == \"complete\"\n\n    asyncio.run(demo())\n\n\ndef test_seeded_findings_sources_and_round_preserved():\n    state = seed()\n    old = Finding(sub_question=\"Earlier?\", claim=\"An earlier fixture sentence.\",\n                  url=\"https://prior.example/source\", supporting_snippet=\"An earlier fixture sentence.\")\n    state.update(findings=[old], sources={old.url: \"Earlier source\"}, round=2,\n                 report=\"Earlier report\")\n    result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(\"partial\"),\n                                      fixture_extractor(\"partial\")))\n    assert old in result[\"findings\"] and len(result[\"findings\"]) == 5\n    assert result[\"sources\"][old.url] == \"Earlier source\"\n    assert result[\"report\"] == \"Earlier report\" and result[\"round\"] == 2\n    assert {b[\"id\"] for b in result[\"branches\"]} == {\"r2-q1\", \"r2-q2\", \"r2-q3\"}\n\n\ndef test_shared_url_keeps_distinct_branch_claims_and_local_ids():\n    async def lookup(job, attempt):\n        return [SearchHit(\"Shared URL\", \"https://shared.example/a\",\n                          f\"Local fixture sentence for {job['id']}.\"),\n                SearchHit(\"Other URL\", \"https://shared.example/b\",\n                          f\"Second fixture sentence for {job['id']}.\")]\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup,\n                                      fixture_extractor(\"all-success\")))\n    assert len(result[\"sources\"]) == 2 and len(result[\"findings\"]) == 6\n    assert len({c[\"claim_id\"] for b in result[\"branches\"] for c in b[\"claims\"]}) == 6\n    assert all(b[\"evidence\"][\"evidence\"][0][\"id\"] == \"E1\" for b in result[\"branches\"])\n\n\ndef test_all_failed_accounted_for():\n    async def fail(job, attempt):\n        raise ClientError(\"client_http\", [])\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), fail, fixture_extractor(\"partial\")))\n    assert result[\"verdict\"] == \"failed\" and result[\"findings\"] == []\n    assert len(result[\"branches\"]) == 3\n    assert all(b[\"attempts\"] == 1 and b[\"error\"] == \"client_http\" for b in result[\"branches\"])\n\n\ndef test_forged_reference_rejected_with_evidence_retained():\n    result = execute(\"forged\")\n    branch = next(b for b in result[\"branches\"] if b[\"id\"] == \"r0-q2\")\n    assert branch[\"error\"] == \"extraction_rejected\" and branch[\"claims\"] == []\n    assert len(branch[\"evidence\"][\"evidence\"]) == 2\n    assert not any(\"invented.example\" in url for url in result[\"sources\"])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:77",
      "kind": "block",
      "title": "Verify duplicate and too-short evidence cleanup",
      "path": "tests/test_parallel.py",
      "blockId": "tests/test_parallel.py#block20",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n\n\ndef test_retry_backoff_is_measured_and_bounded():\n    async def demo():\n        calls = []\n        local = fixture_search(\"retry\")\n\n        async def observed(job, attempt):\n            if job[\"id\"] == \"r0-q2\":\n                calls.append((attempt, monotonic()))\n            return await local(job, attempt)\n\n        result = await run_parallel(seed(), FixtureModel(), observed,\n                                    fixture_extractor(\"retry\"), backoff=0.025)\n        assert [attempt for attempt, _ in calls] == [1, 2]\n        assert calls[1][1] - calls[0][1] >= 0.025\n        assert result[\"verdict\"] == \"complete\"\n\n    asyncio.run(demo())\n\n\ndef test_seeded_findings_sources_and_round_preserved():\n    state = seed()\n    old = Finding(sub_question=\"Earlier?\", claim=\"An earlier fixture sentence.\",\n                  url=\"https://prior.example/source\", supporting_snippet=\"An earlier fixture sentence.\")\n    state.update(findings=[old], sources={old.url: \"Earlier source\"}, round=2,\n                 report=\"Earlier report\")\n    result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(\"partial\"),\n                                      fixture_extractor(\"partial\")))\n    assert old in result[\"findings\"] and len(result[\"findings\"]) == 5\n    assert result[\"sources\"][old.url] == \"Earlier source\"\n    assert result[\"report\"] == \"Earlier report\" and result[\"round\"] == 2\n    assert {b[\"id\"] for b in result[\"branches\"]} == {\"r2-q1\", \"r2-q2\", \"r2-q3\"}\n\n\ndef test_shared_url_keeps_distinct_branch_claims_and_local_ids():\n    async def lookup(job, attempt):\n        return [SearchHit(\"Shared URL\", \"https://shared.example/a\",\n                          f\"Local fixture sentence for {job['id']}.\"),\n                SearchHit(\"Other URL\", \"https://shared.example/b\",\n                          f\"Second fixture sentence for {job['id']}.\")]\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup,\n                                      fixture_extractor(\"all-success\")))\n    assert len(result[\"sources\"]) == 2 and len(result[\"findings\"]) == 6\n    assert len({c[\"claim_id\"] for b in result[\"branches\"] for c in b[\"claims\"]}) == 6\n    assert all(b[\"evidence\"][\"evidence\"][0][\"id\"] == \"E1\" for b in result[\"branches\"])\n\n\ndef test_all_failed_accounted_for():\n    async def fail(job, attempt):\n        raise ClientError(\"client_http\", [])\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), fail, fixture_extractor(\"partial\")))\n    assert result[\"verdict\"] == \"failed\" and result[\"findings\"] == []\n    assert len(result[\"branches\"]) == 3\n    assert all(b[\"attempts\"] == 1 and b[\"error\"] == \"client_http\" for b in result[\"branches\"])\n\n\ndef test_forged_reference_rejected_with_evidence_retained():\n    result = execute(\"forged\")\n    branch = next(b for b in result[\"branches\"] if b[\"id\"] == \"r0-q2\")\n    assert branch[\"error\"] == \"extraction_rejected\" and branch[\"claims\"] == []\n    assert len(branch[\"evidence\"][\"evidence\"]) == 2\n    assert not any(\"invented.example\" in url for url in result[\"sources\"])\n\n\ndef test_cleanup_dedup_and_short_snippet_before_extraction():\n    async def lookup(job, attempt):\n        hits = await fixture_search(\"all-success\")(job, attempt)\n        return [*hits, hits[0], SearchHit(\"Too short\", \"https://short.example/a\", \"short\")]\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup, fixture_extractor(\"all-success\")))\n    assert len(result[\"sources\"]) == 6 and len(result[\"findings\"]) == 6\n    assert all(len(b[\"evidence\"][\"evidence\"]) == 2 for b in result[\"branches\"])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:78",
      "kind": "block",
      "title": "Reject invalid scheduling settings before I/O",
      "path": "tests/test_parallel.py",
      "blockId": "tests/test_parallel.py#block21",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n\n\ndef test_retry_backoff_is_measured_and_bounded():\n    async def demo():\n        calls = []\n        local = fixture_search(\"retry\")\n\n        async def observed(job, attempt):\n            if job[\"id\"] == \"r0-q2\":\n                calls.append((attempt, monotonic()))\n            return await local(job, attempt)\n\n        result = await run_parallel(seed(), FixtureModel(), observed,\n                                    fixture_extractor(\"retry\"), backoff=0.025)\n        assert [attempt for attempt, _ in calls] == [1, 2]\n        assert calls[1][1] - calls[0][1] >= 0.025\n        assert result[\"verdict\"] == \"complete\"\n\n    asyncio.run(demo())\n\n\ndef test_seeded_findings_sources_and_round_preserved():\n    state = seed()\n    old = Finding(sub_question=\"Earlier?\", claim=\"An earlier fixture sentence.\",\n                  url=\"https://prior.example/source\", supporting_snippet=\"An earlier fixture sentence.\")\n    state.update(findings=[old], sources={old.url: \"Earlier source\"}, round=2,\n                 report=\"Earlier report\")\n    result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(\"partial\"),\n                                      fixture_extractor(\"partial\")))\n    assert old in result[\"findings\"] and len(result[\"findings\"]) == 5\n    assert result[\"sources\"][old.url] == \"Earlier source\"\n    assert result[\"report\"] == \"Earlier report\" and result[\"round\"] == 2\n    assert {b[\"id\"] for b in result[\"branches\"]} == {\"r2-q1\", \"r2-q2\", \"r2-q3\"}\n\n\ndef test_shared_url_keeps_distinct_branch_claims_and_local_ids():\n    async def lookup(job, attempt):\n        return [SearchHit(\"Shared URL\", \"https://shared.example/a\",\n                          f\"Local fixture sentence for {job['id']}.\"),\n                SearchHit(\"Other URL\", \"https://shared.example/b\",\n                          f\"Second fixture sentence for {job['id']}.\")]\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup,\n                                      fixture_extractor(\"all-success\")))\n    assert len(result[\"sources\"]) == 2 and len(result[\"findings\"]) == 6\n    assert len({c[\"claim_id\"] for b in result[\"branches\"] for c in b[\"claims\"]}) == 6\n    assert all(b[\"evidence\"][\"evidence\"][0][\"id\"] == \"E1\" for b in result[\"branches\"])\n\n\ndef test_all_failed_accounted_for():\n    async def fail(job, attempt):\n        raise ClientError(\"client_http\", [])\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), fail, fixture_extractor(\"partial\")))\n    assert result[\"verdict\"] == \"failed\" and result[\"findings\"] == []\n    assert len(result[\"branches\"]) == 3\n    assert all(b[\"attempts\"] == 1 and b[\"error\"] == \"client_http\" for b in result[\"branches\"])\n\n\ndef test_forged_reference_rejected_with_evidence_retained():\n    result = execute(\"forged\")\n    branch = next(b for b in result[\"branches\"] if b[\"id\"] == \"r0-q2\")\n    assert branch[\"error\"] == \"extraction_rejected\" and branch[\"claims\"] == []\n    assert len(branch[\"evidence\"][\"evidence\"]) == 2\n    assert not any(\"invented.example\" in url for url in result[\"sources\"])\n\n\ndef test_cleanup_dedup_and_short_snippet_before_extraction():\n    async def lookup(job, attempt):\n        hits = await fixture_search(\"all-success\")(job, attempt)\n        return [*hits, hits[0], SearchHit(\"Too short\", \"https://short.example/a\", \"short\")]\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup, fixture_extractor(\"all-success\")))\n    assert len(result[\"sources\"]) == 6 and len(result[\"findings\"]) == 6\n    assert all(len(b[\"evidence\"][\"evidence\"]) == 2 for b in result[\"branches\"])\n\n\n@pytest.mark.parametrize(\"options\", [\n    {\"limit\": 0}, {\"limit\": True}, {\"limit\": 6},\n    {\"backoff\": -1}, {\"timeout\": 0}, {\"timeout\": float(\"inf\")},\n])\ndef test_invalid_bounds_never_search(options):\n    async def forbidden(job, attempt):\n        pytest.fail(\"invalid settings must not start search\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:79",
      "kind": "block",
      "title": "Prove invalid bounds and malformed plans never dispatch",
      "path": "tests/test_parallel.py",
      "blockId": "tests/test_parallel.py#block22",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\nfrom collections import Counter\nfrom time import monotonic\n\nimport pytest\nfrom grounded_claims.extract import Finding\nfrom http_json_client.client import ClientError\nfrom langgraph.types import Send\nfrom research_graph.state import initial_state\nfrom research_planner.fixtures import FixtureModel, SAMPLES\nfrom research_planner.planner import plan_node\nfrom web_search_tool.search import SearchHit\n\nfrom parallel_research.fixture import fixture_extractor, fixture_search\nfrom parallel_research.graph import run_parallel, send_researchers\n\n\ndef seed(sample=\"traffic\"):\n    return initial_state(SAMPLES[sample][0])\n\n\ndef execute(case=\"partial\", sample=\"traffic\", **options):\n    return asyncio.run(run_parallel(seed(sample), FixtureModel(), fixture_search(case),\n                                    fixture_extractor(case), **options))\n\n\ndef test_real_send_packets():\n    state = seed()\n    state.update(plan_node(state, model=FixtureModel()))\n    packets = send_researchers(state)\n    assert all(isinstance(packet, Send) and packet.node == \"researcher\" for packet in packets)\n    assert [p.arg[\"id\"] for p in packets] == [\"r0-q1\", \"r0-q2\", \"r0-q3\"]\n    assert [p.arg[\"sub_question\"] for p in packets] == state[\"sub_questions\"]\n\n\n@pytest.mark.parametrize(\"case,status,count,attempts\", [\n    (\"partial\", \"error\", 4, 1), (\"all-success\", \"findings\", 6, 1),\n    (\"retry\", \"findings\", 6, 2), (\"exhausted\", \"error\", 4, 2),\n    (\"insufficient\", \"insufficient\", 4, 1), (\"forged\", \"error\", 4, 1),\n    (\"timeout\", \"timeout\", 4, 1),\n])\ndef test_branch_status_and_merge(case, status, count, attempts):\n    result = execute(case, timeout=0.15)\n    by_id = {b[\"id\"]: b for b in result[\"branches\"]}\n    assert set(by_id) == {\"r0-q1\", \"r0-q2\", \"r0-q3\"}\n    assert by_id[\"r0-q2\"][\"status\"] == status\n    assert by_id[\"r0-q2\"][\"attempts\"] == attempts\n    assert len(result[\"findings\"]) == count\n    assert result[\"verdict\"] == (\"complete\" if count == 6 else \"partial\")\n    assert set(result[\"completion_order\"]) == set(by_id)\n    assert result[\"peak_active\"] == 2\n    for branch in by_id.values():\n        evidence = {(e[\"url\"], e[\"snippet\"]) for e in branch[\"evidence\"][\"evidence\"]}\n        for claim in branch[\"claims\"]:\n            assert (claim[\"url\"], claim[\"supporting_snippet\"]) in evidence\n            assert claim[\"sub_question\"] == branch[\"sub_question\"]\n            assert branch[\"evidence\"][\"claim_to_source\"][claim[\"claim_id\"]] == claim[\"source_id\"]\n    assert Counter(f.model_dump_json() for f in result[\"findings\"]) == Counter(\n        Finding.model_validate({k: c[k] for k in Finding.model_fields}).model_dump_json()\n        for b in by_id.values() for c in b[\"claims\"])\n    assert all(f.url in result[\"sources\"] for f in result[\"findings\"])\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_dynamic_five_way_send_and_independent_limit(limit):\n    async def demo():\n        active = peak = 0\n        local = fixture_search(\"all-success\")\n\n        async def observed(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                return await local(job, attempt)\n            finally:\n                active -= 1\n\n        result = await run_parallel(seed(\"cloud-backups\"), FixtureModel(), observed,\n                                    fixture_extractor(\"all-success\"), limit=limit)\n        assert active == 0 and peak == result[\"peak_active\"] == limit\n        assert len(result[\"branches\"]) == 5 and len(result[\"findings\"]) == 10\n        assert len(set(result[\"sources\"])) == 10\n\n    asyncio.run(demo())\n\n\ndef test_retry_backoff_is_measured_and_bounded():\n    async def demo():\n        calls = []\n        local = fixture_search(\"retry\")\n\n        async def observed(job, attempt):\n            if job[\"id\"] == \"r0-q2\":\n                calls.append((attempt, monotonic()))\n            return await local(job, attempt)\n\n        result = await run_parallel(seed(), FixtureModel(), observed,\n                                    fixture_extractor(\"retry\"), backoff=0.025)\n        assert [attempt for attempt, _ in calls] == [1, 2]\n        assert calls[1][1] - calls[0][1] >= 0.025\n        assert result[\"verdict\"] == \"complete\"\n\n    asyncio.run(demo())\n\n\ndef test_seeded_findings_sources_and_round_preserved():\n    state = seed()\n    old = Finding(sub_question=\"Earlier?\", claim=\"An earlier fixture sentence.\",\n                  url=\"https://prior.example/source\", supporting_snippet=\"An earlier fixture sentence.\")\n    state.update(findings=[old], sources={old.url: \"Earlier source\"}, round=2,\n                 report=\"Earlier report\")\n    result = asyncio.run(run_parallel(state, FixtureModel(), fixture_search(\"partial\"),\n                                      fixture_extractor(\"partial\")))\n    assert old in result[\"findings\"] and len(result[\"findings\"]) == 5\n    assert result[\"sources\"][old.url] == \"Earlier source\"\n    assert result[\"report\"] == \"Earlier report\" and result[\"round\"] == 2\n    assert {b[\"id\"] for b in result[\"branches\"]} == {\"r2-q1\", \"r2-q2\", \"r2-q3\"}\n\n\ndef test_shared_url_keeps_distinct_branch_claims_and_local_ids():\n    async def lookup(job, attempt):\n        return [SearchHit(\"Shared URL\", \"https://shared.example/a\",\n                          f\"Local fixture sentence for {job['id']}.\"),\n                SearchHit(\"Other URL\", \"https://shared.example/b\",\n                          f\"Second fixture sentence for {job['id']}.\")]\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup,\n                                      fixture_extractor(\"all-success\")))\n    assert len(result[\"sources\"]) == 2 and len(result[\"findings\"]) == 6\n    assert len({c[\"claim_id\"] for b in result[\"branches\"] for c in b[\"claims\"]}) == 6\n    assert all(b[\"evidence\"][\"evidence\"][0][\"id\"] == \"E1\" for b in result[\"branches\"])\n\n\ndef test_all_failed_accounted_for():\n    async def fail(job, attempt):\n        raise ClientError(\"client_http\", [])\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), fail, fixture_extractor(\"partial\")))\n    assert result[\"verdict\"] == \"failed\" and result[\"findings\"] == []\n    assert len(result[\"branches\"]) == 3\n    assert all(b[\"attempts\"] == 1 and b[\"error\"] == \"client_http\" for b in result[\"branches\"])\n\n\ndef test_forged_reference_rejected_with_evidence_retained():\n    result = execute(\"forged\")\n    branch = next(b for b in result[\"branches\"] if b[\"id\"] == \"r0-q2\")\n    assert branch[\"error\"] == \"extraction_rejected\" and branch[\"claims\"] == []\n    assert len(branch[\"evidence\"][\"evidence\"]) == 2\n    assert not any(\"invented.example\" in url for url in result[\"sources\"])\n\n\ndef test_cleanup_dedup_and_short_snippet_before_extraction():\n    async def lookup(job, attempt):\n        hits = await fixture_search(\"all-success\")(job, attempt)\n        return [*hits, hits[0], SearchHit(\"Too short\", \"https://short.example/a\", \"short\")]\n\n    result = asyncio.run(run_parallel(seed(), FixtureModel(), lookup, fixture_extractor(\"all-success\")))\n    assert len(result[\"sources\"]) == 6 and len(result[\"findings\"]) == 6\n    assert all(len(b[\"evidence\"][\"evidence\"]) == 2 for b in result[\"branches\"])\n\n\n@pytest.mark.parametrize(\"options\", [\n    {\"limit\": 0}, {\"limit\": True}, {\"limit\": 6},\n    {\"backoff\": -1}, {\"timeout\": 0}, {\"timeout\": float(\"inf\")},\n])\ndef test_invalid_bounds_never_search(options):\n    async def forbidden(job, attempt):\n        pytest.fail(\"invalid settings must not start search\")\n\n    with pytest.raises(ValueError):\n        asyncio.run(run_parallel(seed(), FixtureModel(), forbidden, fixture_extractor(\"partial\"), **options))\n\n\ndef test_invalid_plan_never_sends():\n    async def forbidden(job, attempt):\n        pytest.fail(\"invalid plan must not start search\")\n\n    with pytest.raises(ValueError, match=\"invalid_plan\"):\n        asyncio.run(run_parallel(seed(), FixtureModel(\"too-few\"), forbidden, fixture_extractor(\"partial\")))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:80",
      "kind": "setup",
      "title": "Install the locked project and prior packages",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: parallel-researchers 0.1.0; research-question-planner 0.1.0; LangGraph 1.0.5; Pydantic 2.12.5; pytest 8.3.5."
    },
    {
      "id": "step:81",
      "kind": "setup",
      "title": "Run three branches with one permanent failure",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked parallel-research --case partial --sample traffic --limit 2",
      "output": "{\"mode\":\"OFFLINE FIXTURE\",\"question\":\"How can cities reduce traffic congestion?\",\"sub_questions\":[\"How does congestion pricing affect traffic volumes in cities?\",\"How does expanding public transport in cities reduce traffic congestion?\",\"What negative effects can traffic restrictions have on low-income residents of cities?\"],\"sources\":{\"https://branch-1.example/source-1\":\"Local fixture 1.1\",\"https://branch-1.example/source-2\":\"Local fixture 1.2\",\"https://branch-3.example/source-1\":\"Local fixture 3.1\",\"https://branch-3.example/source-2\":\"Local fixture 3.2\"},\"round\":0,\"report\":\"\",\"verdict\":\"partial\",\"findings\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"branches\":[{\"id\":\"r0-q1\",\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\",\"snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\",\"snippet\":\"Pricing example assumes some drivers change their travel time.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\"},\"2\":{\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\"}},\"claim_to_source\":{\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\":1,\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\":2}},\"claims\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\",\"claim_id\":\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\",\"source_id\":1},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\",\"claim_id\":\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\",\"source_id\":2}]},{\"id\":\"r0-q2\",\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"status\":\"error\",\"attempts\":1,\"error\":\"client_http\",\"evidence\":{\"evidence\":[],\"sources\":{},\"claim_to_source\":{}},\"claims\":[]},{\"id\":\"r0-q3\",\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\",\"snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\",\"snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\"},\"2\":{\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\"}},\"claim_to_source\":{\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\":1,\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\":2}},\"claims\":[{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\",\"claim_id\":\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\",\"source_id\":1},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\",\"claim_id\":\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\",\"source_id\":2}]}],\"peak_active\":2,\"completion_order\":[\"r0-q2\",\"r0-q3\",\"r0-q1\"]}\nOne upstream LangGraph pending-deprecation warning."
    },
    {
      "id": "step:82",
      "kind": "setup",
      "title": "Recover from a scripted rate limit",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked parallel-research --case retry --sample traffic --limit 2",
      "output": "{\"mode\":\"OFFLINE FIXTURE\",\"question\":\"How can cities reduce traffic congestion?\",\"sub_questions\":[\"How does congestion pricing affect traffic volumes in cities?\",\"How does expanding public transport in cities reduce traffic congestion?\",\"What negative effects can traffic restrictions have on low-income residents of cities?\"],\"sources\":{\"https://branch-1.example/source-1\":\"Local fixture 1.1\",\"https://branch-1.example/source-2\":\"Local fixture 1.2\",\"https://branch-2.example/source-1\":\"Local fixture 2.1\",\"https://branch-2.example/source-2\":\"Local fixture 2.2\",\"https://branch-3.example/source-1\":\"Local fixture 3.1\",\"https://branch-3.example/source-2\":\"Local fixture 3.2\"},\"round\":0,\"report\":\"\",\"verdict\":\"complete\",\"findings\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\"},{\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"claim\":\"Transit example considers more frequent service on busy routes.\",\"url\":\"https://branch-2.example/source-1\",\"supporting_snippet\":\"Transit example considers more frequent service on busy routes.\"},{\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"claim\":\"Transit example considers shorter waiting times for riders.\",\"url\":\"https://branch-2.example/source-2\",\"supporting_snippet\":\"Transit example considers shorter waiting times for riders.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"branches\":[{\"id\":\"r0-q1\",\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\",\"snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\",\"snippet\":\"Pricing example assumes some drivers change their travel time.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\"},\"2\":{\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\"}},\"claim_to_source\":{\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\":1,\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\":2}},\"claims\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\",\"claim_id\":\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\",\"source_id\":1},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\",\"claim_id\":\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\",\"source_id\":2}]},{\"id\":\"r0-q2\",\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"status\":\"findings\",\"attempts\":2,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 2.1\",\"url\":\"https://branch-2.example/source-1\",\"snippet\":\"Transit example considers more frequent service on busy routes.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 2.2\",\"url\":\"https://branch-2.example/source-2\",\"snippet\":\"Transit example considers shorter waiting times for riders.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 2.1\",\"url\":\"https://branch-2.example/source-1\"},\"2\":{\"title\":\"Local fixture 2.2\",\"url\":\"https://branch-2.example/source-2\"}},\"claim_to_source\":{\"C-2af98695d6c645b1251b6db3554ccaa3b82e29b8fdb58256a5289a82cb59d069\":1,\"C-6bfb02116c74fd9e3311ce67454838038ec9ada56d9d9d68068325bd65967f3e\":2}},\"claims\":[{\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"claim\":\"Transit example considers more frequent service on busy routes.\",\"url\":\"https://branch-2.example/source-1\",\"supporting_snippet\":\"Transit example considers more frequent service on busy routes.\",\"claim_id\":\"C-2af98695d6c645b1251b6db3554ccaa3b82e29b8fdb58256a5289a82cb59d069\",\"source_id\":1},{\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"claim\":\"Transit example considers shorter waiting times for riders.\",\"url\":\"https://branch-2.example/source-2\",\"supporting_snippet\":\"Transit example considers shorter waiting times for riders.\",\"claim_id\":\"C-6bfb02116c74fd9e3311ce67454838038ec9ada56d9d9d68068325bd65967f3e\",\"source_id\":2}]},{\"id\":\"r0-q3\",\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\",\"snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\",\"snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\"},\"2\":{\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\"}},\"claim_to_source\":{\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\":1,\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\":2}},\"claims\":[{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\",\"claim_id\":\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\",\"source_id\":1},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\",\"claim_id\":\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\",\"source_id\":2}]}],\"peak_active\":2,\"completion_order\":[\"r0-q2\",\"r0-q1\",\"r0-q3\"]}\nOne upstream LangGraph pending-deprecation warning."
    },
    {
      "id": "step:83",
      "kind": "setup",
      "title": "Fan out a five-question plan",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked parallel-research --case all-success --sample cloud-backups --limit 2",
      "output": "{\"mode\":\"OFFLINE FIXTURE\",\"question\":\"What trade-offs arise when organizations use cloud backups?\",\"sub_questions\":[\"How do cloud backups affect recovery time after data loss?\",\"What costs do organizations incur from cloud backup storage and retrieval?\",\"How can organizations restrict unauthorized access to cloud backups?\",\"How do cloud backup retention policies support compliance requirements?\",\"What failures or limitations affect restoration from cloud backups?\"],\"sources\":{\"https://branch-1.example/source-1\":\"Local fixture 1.1\",\"https://branch-1.example/source-2\":\"Local fixture 1.2\",\"https://branch-2.example/source-1\":\"Local fixture 2.1\",\"https://branch-2.example/source-2\":\"Local fixture 2.2\",\"https://branch-3.example/source-1\":\"Local fixture 3.1\",\"https://branch-3.example/source-2\":\"Local fixture 3.2\",\"https://branch-4.example/source-1\":\"Local fixture 4.1\",\"https://branch-4.example/source-2\":\"Local fixture 4.2\",\"https://branch-5.example/source-1\":\"Local fixture 5.1\",\"https://branch-5.example/source-2\":\"Local fixture 5.2\"},\"round\":0,\"report\":\"\",\"verdict\":\"complete\",\"findings\":[{\"sub_question\":\"How do cloud backups affect recovery time after data loss?\",\"claim\":\"Fixture example A explores the issue: How do cloud backups affect recovery time after data loss.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: How do cloud backups affect recovery time after data loss.\"},{\"sub_question\":\"How do cloud backups affect recovery time after data loss?\",\"claim\":\"Fixture example B examines the issue: How do cloud backups affect recovery time after data loss.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: How do cloud backups affect recovery time after data loss.\"},{\"sub_question\":\"What costs do organizations incur from cloud backup storage and retrieval?\",\"claim\":\"Fixture example A explores the issue: What costs do organizations incur from cloud backup storage and retrieval.\",\"url\":\"https://branch-2.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: What costs do organizations incur from cloud backup storage and retrieval.\"},{\"sub_question\":\"What costs do organizations incur from cloud backup storage and retrieval?\",\"claim\":\"Fixture example B examines the issue: What costs do organizations incur from cloud backup storage and retrieval.\",\"url\":\"https://branch-2.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: What costs do organizations incur from cloud backup storage and retrieval.\"},{\"sub_question\":\"How can organizations restrict unauthorized access to cloud backups?\",\"claim\":\"Fixture example A explores the issue: How can organizations restrict unauthorized access to cloud backups.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: How can organizations restrict unauthorized access to cloud backups.\"},{\"sub_question\":\"How can organizations restrict unauthorized access to cloud backups?\",\"claim\":\"Fixture example B examines the issue: How can organizations restrict unauthorized access to cloud backups.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: How can organizations restrict unauthorized access to cloud backups.\"},{\"sub_question\":\"How do cloud backup retention policies support compliance requirements?\",\"claim\":\"Fixture example A explores the issue: How do cloud backup retention policies support compliance requirements.\",\"url\":\"https://branch-4.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: How do cloud backup retention policies support compliance requirements.\"},{\"sub_question\":\"How do cloud backup retention policies support compliance requirements?\",\"claim\":\"Fixture example B examines the issue: How do cloud backup retention policies support compliance requirements.\",\"url\":\"https://branch-4.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: How do cloud backup retention policies support compliance requirements.\"},{\"sub_question\":\"What failures or limitations affect restoration from cloud backups?\",\"claim\":\"Fixture example A explores the issue: What failures or limitations affect restoration from cloud backups.\",\"url\":\"https://branch-5.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: What failures or limitations affect restoration from cloud backups.\"},{\"sub_question\":\"What failures or limitations affect restoration from cloud backups?\",\"claim\":\"Fixture example B examines the issue: What failures or limitations affect restoration from cloud backups.\",\"url\":\"https://branch-5.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: What failures or limitations affect restoration from cloud backups.\"}],\"branches\":[{\"id\":\"r0-q1\",\"sub_question\":\"How do cloud backups affect recovery time after data loss?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\",\"snippet\":\"Fixture example A explores the issue: How do cloud backups affect recovery time after data loss.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\",\"snippet\":\"Fixture example B examines the issue: How do cloud backups affect recovery time after data loss.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\"},\"2\":{\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\"}},\"claim_to_source\":{\"C-7cd8f79c1d96a735ad21202703316f9368af0cf923896a9dcac01e47e9941059\":1,\"C-4fb3b49cce4f28c77fb02a55e01498e3d104ced5159e9c3c9f214a972c09cd1a\":2}},\"claims\":[{\"sub_question\":\"How do cloud backups affect recovery time after data loss?\",\"claim\":\"Fixture example A explores the issue: How do cloud backups affect recovery time after data loss.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: How do cloud backups affect recovery time after data loss.\",\"claim_id\":\"C-7cd8f79c1d96a735ad21202703316f9368af0cf923896a9dcac01e47e9941059\",\"source_id\":1},{\"sub_question\":\"How do cloud backups affect recovery time after data loss?\",\"claim\":\"Fixture example B examines the issue: How do cloud backups affect recovery time after data loss.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: How do cloud backups affect recovery time after data loss.\",\"claim_id\":\"C-4fb3b49cce4f28c77fb02a55e01498e3d104ced5159e9c3c9f214a972c09cd1a\",\"source_id\":2}]},{\"id\":\"r0-q2\",\"sub_question\":\"What costs do organizations incur from cloud backup storage and retrieval?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 2.1\",\"url\":\"https://branch-2.example/source-1\",\"snippet\":\"Fixture example A explores the issue: What costs do organizations incur from cloud backup storage and retrieval.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 2.2\",\"url\":\"https://branch-2.example/source-2\",\"snippet\":\"Fixture example B examines the issue: What costs do organizations incur from cloud backup storage and retrieval.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 2.1\",\"url\":\"https://branch-2.example/source-1\"},\"2\":{\"title\":\"Local fixture 2.2\",\"url\":\"https://branch-2.example/source-2\"}},\"claim_to_source\":{\"C-87ead789c0118ba4fecf492004932994668642d317219bed8a4204fce70d5e5a\":1,\"C-14e6f0648a52e81beb0452f2a3ea7f109618156dd9fa385784a1c234c1d27ddc\":2}},\"claims\":[{\"sub_question\":\"What costs do organizations incur from cloud backup storage and retrieval?\",\"claim\":\"Fixture example A explores the issue: What costs do organizations incur from cloud backup storage and retrieval.\",\"url\":\"https://branch-2.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: What costs do organizations incur from cloud backup storage and retrieval.\",\"claim_id\":\"C-87ead789c0118ba4fecf492004932994668642d317219bed8a4204fce70d5e5a\",\"source_id\":1},{\"sub_question\":\"What costs do organizations incur from cloud backup storage and retrieval?\",\"claim\":\"Fixture example B examines the issue: What costs do organizations incur from cloud backup storage and retrieval.\",\"url\":\"https://branch-2.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: What costs do organizations incur from cloud backup storage and retrieval.\",\"claim_id\":\"C-14e6f0648a52e81beb0452f2a3ea7f109618156dd9fa385784a1c234c1d27ddc\",\"source_id\":2}]},{\"id\":\"r0-q3\",\"sub_question\":\"How can organizations restrict unauthorized access to cloud backups?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\",\"snippet\":\"Fixture example A explores the issue: How can organizations restrict unauthorized access to cloud backups.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\",\"snippet\":\"Fixture example B examines the issue: How can organizations restrict unauthorized access to cloud backups.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\"},\"2\":{\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\"}},\"claim_to_source\":{\"C-e89810e3fb66aa24fac258ad738d3f1401944fb57c74a8c1f8a5b2dea22eb929\":1,\"C-6562f541e167f063bf508861c118113ef95c421ff5f1ef048b49038392ae734d\":2}},\"claims\":[{\"sub_question\":\"How can organizations restrict unauthorized access to cloud backups?\",\"claim\":\"Fixture example A explores the issue: How can organizations restrict unauthorized access to cloud backups.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: How can organizations restrict unauthorized access to cloud backups.\",\"claim_id\":\"C-e89810e3fb66aa24fac258ad738d3f1401944fb57c74a8c1f8a5b2dea22eb929\",\"source_id\":1},{\"sub_question\":\"How can organizations restrict unauthorized access to cloud backups?\",\"claim\":\"Fixture example B examines the issue: How can organizations restrict unauthorized access to cloud backups.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: How can organizations restrict unauthorized access to cloud backups.\",\"claim_id\":\"C-6562f541e167f063bf508861c118113ef95c421ff5f1ef048b49038392ae734d\",\"source_id\":2}]},{\"id\":\"r0-q4\",\"sub_question\":\"How do cloud backup retention policies support compliance requirements?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 4.1\",\"url\":\"https://branch-4.example/source-1\",\"snippet\":\"Fixture example A explores the issue: How do cloud backup retention policies support compliance requirements.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 4.2\",\"url\":\"https://branch-4.example/source-2\",\"snippet\":\"Fixture example B examines the issue: How do cloud backup retention policies support compliance requirements.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 4.1\",\"url\":\"https://branch-4.example/source-1\"},\"2\":{\"title\":\"Local fixture 4.2\",\"url\":\"https://branch-4.example/source-2\"}},\"claim_to_source\":{\"C-db8e5fef471f9c4e84f2915967dff740e1cd0a554a9d6d990a4e791740baca8b\":1,\"C-d2c6af46f65118eda7f9420fbfbe62787d32a5779b709de76315e5c0d378f1bf\":2}},\"claims\":[{\"sub_question\":\"How do cloud backup retention policies support compliance requirements?\",\"claim\":\"Fixture example A explores the issue: How do cloud backup retention policies support compliance requirements.\",\"url\":\"https://branch-4.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: How do cloud backup retention policies support compliance requirements.\",\"claim_id\":\"C-db8e5fef471f9c4e84f2915967dff740e1cd0a554a9d6d990a4e791740baca8b\",\"source_id\":1},{\"sub_question\":\"How do cloud backup retention policies support compliance requirements?\",\"claim\":\"Fixture example B examines the issue: How do cloud backup retention policies support compliance requirements.\",\"url\":\"https://branch-4.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: How do cloud backup retention policies support compliance requirements.\",\"claim_id\":\"C-d2c6af46f65118eda7f9420fbfbe62787d32a5779b709de76315e5c0d378f1bf\",\"source_id\":2}]},{\"id\":\"r0-q5\",\"sub_question\":\"What failures or limitations affect restoration from cloud backups?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 5.1\",\"url\":\"https://branch-5.example/source-1\",\"snippet\":\"Fixture example A explores the issue: What failures or limitations affect restoration from cloud backups.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 5.2\",\"url\":\"https://branch-5.example/source-2\",\"snippet\":\"Fixture example B examines the issue: What failures or limitations affect restoration from cloud backups.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 5.1\",\"url\":\"https://branch-5.example/source-1\"},\"2\":{\"title\":\"Local fixture 5.2\",\"url\":\"https://branch-5.example/source-2\"}},\"claim_to_source\":{\"C-cf659ce85ad27190829e64c1be18e718a0388e4cede82040730dd8743ae734d1\":1,\"C-3f51b15555c86056cf101197a13f5d24d5df64e27f4a06b2a4e847cc0726e1db\":2}},\"claims\":[{\"sub_question\":\"What failures or limitations affect restoration from cloud backups?\",\"claim\":\"Fixture example A explores the issue: What failures or limitations affect restoration from cloud backups.\",\"url\":\"https://branch-5.example/source-1\",\"supporting_snippet\":\"Fixture example A explores the issue: What failures or limitations affect restoration from cloud backups.\",\"claim_id\":\"C-cf659ce85ad27190829e64c1be18e718a0388e4cede82040730dd8743ae734d1\",\"source_id\":1},{\"sub_question\":\"What failures or limitations affect restoration from cloud backups?\",\"claim\":\"Fixture example B examines the issue: What failures or limitations affect restoration from cloud backups.\",\"url\":\"https://branch-5.example/source-2\",\"supporting_snippet\":\"Fixture example B examines the issue: What failures or limitations affect restoration from cloud backups.\",\"claim_id\":\"C-3f51b15555c86056cf101197a13f5d24d5df64e27f4a06b2a4e847cc0726e1db\",\"source_id\":2}]}],\"peak_active\":2,\"completion_order\":[\"r0-q2\",\"r0-q3\",\"r0-q4\",\"r0-q1\",\"r0-q5\"]}\nOne upstream LangGraph pending-deprecation warning."
    },
    {
      "id": "step:84",
      "kind": "setup",
      "title": "Reject a forged extraction URL",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked parallel-research --case forged --sample traffic --limit 2",
      "output": "{\"mode\":\"OFFLINE FIXTURE\",\"question\":\"How can cities reduce traffic congestion?\",\"sub_questions\":[\"How does congestion pricing affect traffic volumes in cities?\",\"How does expanding public transport in cities reduce traffic congestion?\",\"What negative effects can traffic restrictions have on low-income residents of cities?\"],\"sources\":{\"https://branch-1.example/source-1\":\"Local fixture 1.1\",\"https://branch-1.example/source-2\":\"Local fixture 1.2\",\"https://branch-2.example/source-1\":\"Local fixture 2.1\",\"https://branch-2.example/source-2\":\"Local fixture 2.2\",\"https://branch-3.example/source-1\":\"Local fixture 3.1\",\"https://branch-3.example/source-2\":\"Local fixture 3.2\"},\"round\":0,\"report\":\"\",\"verdict\":\"partial\",\"findings\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"branches\":[{\"id\":\"r0-q1\",\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\",\"snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\",\"snippet\":\"Pricing example assumes some drivers change their travel time.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\"},\"2\":{\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\"}},\"claim_to_source\":{\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\":1,\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\":2}},\"claims\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\",\"claim_id\":\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\",\"source_id\":1},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\",\"claim_id\":\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\",\"source_id\":2}]},{\"id\":\"r0-q2\",\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"status\":\"error\",\"attempts\":1,\"error\":\"extraction_rejected\",\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 2.1\",\"url\":\"https://branch-2.example/source-1\",\"snippet\":\"Transit example considers more frequent service on busy routes.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 2.2\",\"url\":\"https://branch-2.example/source-2\",\"snippet\":\"Transit example considers shorter waiting times for riders.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 2.1\",\"url\":\"https://branch-2.example/source-1\"},\"2\":{\"title\":\"Local fixture 2.2\",\"url\":\"https://branch-2.example/source-2\"}},\"claim_to_source\":{}},\"claims\":[]},{\"id\":\"r0-q3\",\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\",\"snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\",\"snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\"},\"2\":{\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\"}},\"claim_to_source\":{\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\":1,\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\":2}},\"claims\":[{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\",\"claim_id\":\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\",\"source_id\":1},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\",\"claim_id\":\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\",\"source_id\":2}]}],\"peak_active\":2,\"completion_order\":[\"r0-q2\",\"r0-q3\",\"r0-q1\"]}\nOne upstream LangGraph pending-deprecation warning."
    },
    {
      "id": "step:85",
      "kind": "setup",
      "title": "Isolate a slow researcher timeout",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked parallel-research --case timeout --sample traffic --limit 2",
      "output": "{\"mode\":\"OFFLINE FIXTURE\",\"question\":\"How can cities reduce traffic congestion?\",\"sub_questions\":[\"How does congestion pricing affect traffic volumes in cities?\",\"How does expanding public transport in cities reduce traffic congestion?\",\"What negative effects can traffic restrictions have on low-income residents of cities?\"],\"sources\":{\"https://branch-1.example/source-1\":\"Local fixture 1.1\",\"https://branch-1.example/source-2\":\"Local fixture 1.2\",\"https://branch-3.example/source-1\":\"Local fixture 3.1\",\"https://branch-3.example/source-2\":\"Local fixture 3.2\"},\"round\":0,\"report\":\"\",\"verdict\":\"partial\",\"findings\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"branches\":[{\"id\":\"r0-q1\",\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\",\"snippet\":\"Pricing example assumes fewer trips at congested times.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\",\"snippet\":\"Pricing example assumes some drivers change their travel time.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 1.1\",\"url\":\"https://branch-1.example/source-1\"},\"2\":{\"title\":\"Local fixture 1.2\",\"url\":\"https://branch-1.example/source-2\"}},\"claim_to_source\":{\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\":1,\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\":2}},\"claims\":[{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes fewer trips at congested times.\",\"url\":\"https://branch-1.example/source-1\",\"supporting_snippet\":\"Pricing example assumes fewer trips at congested times.\",\"claim_id\":\"C-96ec1cbb9ceb829efe366bb1ab6ed3c2fd65c8b35c6e90668564669f64216205\",\"source_id\":1},{\"sub_question\":\"How does congestion pricing affect traffic volumes in cities?\",\"claim\":\"Pricing example assumes some drivers change their travel time.\",\"url\":\"https://branch-1.example/source-2\",\"supporting_snippet\":\"Pricing example assumes some drivers change their travel time.\",\"claim_id\":\"C-e1e8b934b48db3b8cc1be563f9285f537d4ade48e3ddeeec6a4084dc20549f8b\",\"source_id\":2}]},{\"id\":\"r0-q2\",\"sub_question\":\"How does expanding public transport in cities reduce traffic congestion?\",\"status\":\"timeout\",\"attempts\":1,\"error\":\"timeout\",\"evidence\":{\"evidence\":[],\"sources\":{},\"claim_to_source\":{}},\"claims\":[]},{\"id\":\"r0-q3\",\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"status\":\"findings\",\"attempts\":1,\"error\":null,\"evidence\":{\"evidence\":[{\"id\":\"E1\",\"source_id\":1,\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\",\"snippet\":\"Distribution example considers fees affecting low-income drivers.\"},{\"id\":\"E2\",\"source_id\":2,\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\",\"snippet\":\"Distribution example considers exemptions for households with limited options.\"}],\"sources\":{\"1\":{\"title\":\"Local fixture 3.1\",\"url\":\"https://branch-3.example/source-1\"},\"2\":{\"title\":\"Local fixture 3.2\",\"url\":\"https://branch-3.example/source-2\"}},\"claim_to_source\":{\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\":1,\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\":2}},\"claims\":[{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers fees affecting low-income drivers.\",\"url\":\"https://branch-3.example/source-1\",\"supporting_snippet\":\"Distribution example considers fees affecting low-income drivers.\",\"claim_id\":\"C-a2cf25768a1c0e62df78c382d148ee69c0c55b99a55c6c174fe2e416e7e92c15\",\"source_id\":1},{\"sub_question\":\"What negative effects can traffic restrictions have on low-income residents of cities?\",\"claim\":\"Distribution example considers exemptions for households with limited options.\",\"url\":\"https://branch-3.example/source-2\",\"supporting_snippet\":\"Distribution example considers exemptions for households with limited options.\",\"claim_id\":\"C-d045fa5440c4c6bfb5b78af1749d00a8c481a1d93113f9d1aae9366581a916dd\",\"source_id\":2}]}],\"peak_active\":2,\"completion_order\":[\"r0-q1\",\"r0-q3\",\"r0-q2\"]}\nOne upstream LangGraph pending-deprecation warning."
    },
    {
      "id": "step:86",
      "kind": "setup",
      "title": "Run the actual graph integration suite",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "........................ [100%]\n24 passed, 1 warning (duration varies)\nLangChainPendingDeprecationWarning: upstream serializer allowed_objects default will change in a future version."
    },
    {
      "id": "step:87",
      "kind": "setup",
      "title": "Inspect completed researcher source",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "find src/parallel_research -maxdepth 1 -type f",
      "output": "Expected (order may vary):\nsrc/parallel_research/__init__.py\nsrc/parallel_research/graph.py\nsrc/parallel_research/fixture.py\nsrc/parallel_research/cli.py"
    },
    {
      "id": "step:88",
      "kind": "result",
      "title": "Your finished parallel research graph",
      "path": null,
      "blockId": null,
      "phase": "07 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:89",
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
      "to": "src/parallel_research/graph.py#block3",
      "evidence": "Send argument contains branch input fields.",
      "from": "src/parallel_research/graph.py#block7"
    },
    {
      "to": "src/parallel_research/graph.py#block7",
      "evidence": "finish uses send_researchers to compute expected IDs.",
      "from": "src/parallel_research/graph.py#block8"
    },
    {
      "to": "src/parallel_research/graph.py#block4",
      "evidence": "finish reads branch evidence snapshots and statuses.",
      "from": "src/parallel_research/graph.py#block9"
    },
    {
      "to": "src/parallel_research/graph.py#block6",
      "evidence": "Researcher increments meter active and peak.",
      "from": "src/parallel_research/graph.py#block11"
    },
    {
      "to": "src/parallel_research/graph.py#block5",
      "evidence": "Search callable accepts BranchInput and returns SearchHit list.",
      "from": "src/parallel_research/graph.py#block12"
    },
    {
      "to": "src/parallel_research/graph.py#block5",
      "evidence": "Researcher returns findings and branches consumed by additive reducers.",
      "from": "src/parallel_research/graph.py#block16"
    },
    {
      "to": "src/parallel_research/graph.py#block7",
      "evidence": "Conditional edges call send_researchers.",
      "from": "src/parallel_research/graph.py#block18"
    },
    {
      "to": "src/parallel_research/graph.py#block8",
      "evidence": "merge calls finish.",
      "from": "src/parallel_research/graph.py#block17"
    },
    {
      "to": "src/parallel_research/graph.py#block18",
      "evidence": "run_parallel builds and awaits the compiled graph.",
      "from": "src/parallel_research/graph.py#block20"
    },
    {
      "to": "src/parallel_research/fixture.py#block4",
      "evidence": "fixture_search constructs FixtureProvider and calls search.",
      "from": "src/parallel_research/fixture.py#block7"
    },
    {
      "to": "src/parallel_research/fixture.py#block8",
      "evidence": "Factory instantiates branch-specific FixtureExtractor.",
      "from": "src/parallel_research/fixture.py#block11"
    },
    {
      "to": "src/parallel_research/graph.py#block20",
      "evidence": "CLI calls run_parallel via asyncio.run.",
      "from": "src/parallel_research/cli.py#block3"
    },
    {
      "to": "src/parallel_research/graph.py#block7",
      "evidence": "Test verifies actual Send class and payload.",
      "from": "tests/test_parallel.py#block4"
    },
    {
      "to": "src/parallel_research/graph.py#block16",
      "evidence": "Test compares inherited merged findings to all independent claims.",
      "from": "tests/test_parallel.py#block8"
    },
    {
      "to": "src/parallel_research/graph.py#block20",
      "evidence": "Test independently observes the configured max_concurrency.",
      "from": "tests/test_parallel.py#block10"
    },
    {
      "to": "src/parallel_research/graph.py#block13",
      "evidence": "Test records actual attempt times.",
      "from": "tests/test_parallel.py#block13"
    },
    {
      "to": "src/parallel_research/graph.py#block14",
      "evidence": "Test checks failed validation and retained evidence.",
      "from": "tests/test_parallel.py#block19"
    },
    {
      "to": "src/parallel_research/graph.py#block9",
      "evidence": "Test verifies old source registry and state preserved.",
      "from": "tests/test_parallel.py#block15"
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
