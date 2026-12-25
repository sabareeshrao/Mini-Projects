window.MINI_REPLAY_DATA = {
  "revision": "ai-d01-m24-bounded-async-concurrency-1",
  "palette": {
    "Package foundations": "#65c9a8",
    "Typed lookups and bounds": "#efb675",
    "Bound asynchronous workers": "#8aa9ef",
    "Create simulated I/O": "#d2a1e6",
    "Build the CLI": "#ffab86",
    "Test and verify": "#8fc5d4"
  },
  "descriptions": {
    "Package foundations": "Locked previous packages",
    "Typed lookups and bounds": "Typed records and input bounds",
    "Bound asynchronous workers": "Semaphore, retries, gather and cancellation",
    "Create simulated I/O": "Five local asynchronous scenarios",
    "Build the CLI": "Actual event loop command",
    "Test and verify": "Runtime verification"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Application": "#a3d5ef",
    "Fixtures": "#83cbb3",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Pinned package metadata",
    "Application": "Reusable bounded runner and CLI",
    "Fixtures": "Local simulated I/O",
    "Testing": "Real asynchronous execution checks"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Package foundations",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Pin the package build backend",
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
          "comment": "Pin the package build backend"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Declare the package and prior contracts",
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
          "comment": "Declare the package and prior contracts"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Register the command and source layout",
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
          "comment": "Register the command and source layout"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Resolve local packages and pin pytest",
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
          "comment": "Resolve local packages and pin pytest"
        }
      ]
    },
    "src/async_lookup/__init__.py": {
      "primary": "Package foundations",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/async_lookup/__init__.py#block1",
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
    "src/async_lookup/batch.py": {
      "primary": "Typed lookups and bounds",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/async_lookup/batch.py#block1",
          "name": "Import concurrency and previous typed contracts",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Typed lookups and bounds",
          "kind": "import",
          "comment": "Import concurrency and previous typed contracts"
        },
        {
          "id": "src/async_lookup/batch.py#block2",
          "name": "Define one typed lookup request",
          "start": 11,
          "end": 16,
          "highlight": [
            [
              11,
              16
            ]
          ],
          "domain": "Typed lookups and bounds",
          "kind": "type",
          "comment": "Define one typed lookup request"
        },
        {
          "id": "src/async_lookup/batch.py#block3",
          "name": "Define one typed outcome",
          "start": 19,
          "end": 25,
          "highlight": [
            [
              19,
              25
            ]
          ],
          "domain": "Typed lookups and bounds",
          "kind": "type",
          "comment": "Define one typed outcome"
        },
        {
          "id": "src/async_lookup/batch.py#block4",
          "name": "Define the batch report and injected operation",
          "start": 28,
          "end": 35,
          "highlight": [
            [
              28,
              35
            ]
          ],
          "domain": "Typed lookups and bounds",
          "kind": "type",
          "comment": "Define the batch report and injected operation"
        },
        {
          "id": "src/async_lookup/batch.py#block5",
          "name": "Validate concurrency and retry bounds",
          "start": 38,
          "end": 45,
          "highlight": [
            [
              38,
              45
            ]
          ],
          "domain": "Typed lookups and bounds",
          "kind": "method",
          "comment": "Validate concurrency and retry bounds"
        },
        {
          "id": "src/async_lookup/batch.py#block6",
          "name": "Reject ambiguous and duplicate identities",
          "start": 46,
          "end": 52,
          "highlight": [
            [
              46,
              52
            ]
          ],
          "domain": "Typed lookups and bounds",
          "kind": "method",
          "comment": "Reject ambiguous and duplicate identities"
        },
        {
          "id": "src/async_lookup/batch.py#block7",
          "name": "Require finite delay and positive timeout",
          "start": 53,
          "end": 56,
          "highlight": [
            [
              53,
              56
            ]
          ],
          "domain": "Typed lookups and bounds",
          "kind": "method",
          "comment": "Require finite delay and positive timeout"
        },
        {
          "id": "src/async_lookup/batch.py#block8",
          "name": "Start the asynchronous batch and semaphore",
          "start": 59,
          "end": 66,
          "highlight": [
            [
              59,
              66
            ]
          ],
          "domain": "Bound asynchronous workers",
          "kind": "method",
          "comment": "Start the asynchronous batch and semaphore"
        },
        {
          "id": "src/async_lookup/batch.py#block9",
          "name": "Admit a worker and start its deadline",
          "start": 68,
          "end": 75,
          "highlight": [
            [
              68,
              75
            ]
          ],
          "domain": "Bound asynchronous workers",
          "kind": "method",
          "comment": "Admit a worker and start its deadline"
        },
        {
          "id": "src/async_lookup/batch.py#block10",
          "name": "Await an attempt and preserve the correct identity",
          "start": 76,
          "end": 81,
          "highlight": [
            [
              76,
              81
            ]
          ],
          "domain": "Bound asynchronous workers",
          "kind": "method",
          "comment": "Await an attempt and preserve the correct identity"
        },
        {
          "id": "src/async_lookup/batch.py#block11",
          "name": "Retry only a transient error",
          "start": 82,
          "end": 85,
          "highlight": [
            [
              82,
              85
            ]
          ],
          "domain": "Bound asynchronous workers",
          "kind": "method",
          "comment": "Retry only a transient error"
        },
        {
          "id": "src/async_lookup/batch.py#block12",
          "name": "Isolate failure and release capacity",
          "start": 86,
          "end": 92,
          "highlight": [
            [
              86,
              92
            ]
          ],
          "domain": "Bound asynchronous workers",
          "kind": "method",
          "comment": "Isolate failure and release capacity"
        },
        {
          "id": "src/async_lookup/batch.py#block13",
          "name": "Record actual completion order",
          "start": 94,
          "end": 97,
          "highlight": [
            [
              94,
              97
            ]
          ],
          "domain": "Bound asynchronous workers",
          "kind": "method",
          "comment": "Record actual completion order"
        },
        {
          "id": "src/async_lookup/batch.py#block14",
          "name": "Schedule independent coroutines and gather outcomes",
          "start": 99,
          "end": 101,
          "highlight": [
            [
              99,
              101
            ]
          ],
          "domain": "Bound asynchronous workers",
          "kind": "method",
          "comment": "Schedule independent coroutines and gather outcomes"
        },
        {
          "id": "src/async_lookup/batch.py#block15",
          "name": "Cancel unfinished tasks and build the report",
          "start": 102,
          "end": 108,
          "highlight": [
            [
              102,
              108
            ]
          ],
          "domain": "Bound asynchronous workers",
          "kind": "method",
          "comment": "Cancel unfinished tasks and build the report"
        }
      ]
    },
    "src/async_lookup/fixture.py": {
      "primary": "Create simulated I/O",
      "layer": "Fixtures",
      "blocks": [
        {
          "id": "src/async_lookup/fixture.py#block1",
          "name": "Reuse the actual record and error types",
          "start": 1,
          "end": 6,
          "highlight": [
            [
              1,
              6
            ]
          ],
          "domain": "Create simulated I/O",
          "kind": "import",
          "comment": "Reuse the actual record and error types"
        },
        {
          "id": "src/async_lookup/fixture.py#block2",
          "name": "Simulate asynchronous lookups and errors",
          "start": 9,
          "end": 15,
          "highlight": [
            [
              9,
              15
            ]
          ],
          "domain": "Create simulated I/O",
          "kind": "method",
          "comment": "Simulate asynchronous lookups and errors"
        },
        {
          "id": "src/async_lookup/fixture.py#block3",
          "name": "Create five different fixture jobs",
          "start": 18,
          "end": 25,
          "highlight": [
            [
              18,
              25
            ]
          ],
          "domain": "Create simulated I/O",
          "kind": "method",
          "comment": "Create five different fixture jobs"
        }
      ]
    },
    "src/async_lookup/cli.py": {
      "primary": "Build the CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/async_lookup/cli.py#block1",
          "name": "Import command, event loop and serializer",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Build the CLI",
          "kind": "import",
          "comment": "Import command, event loop and serializer"
        },
        {
          "id": "src/async_lookup/cli.py#block2",
          "name": "Serialize each outcome by input ID",
          "start": 11,
          "end": 17,
          "highlight": [
            [
              11,
              17
            ]
          ],
          "domain": "Build the CLI",
          "kind": "method",
          "comment": "Serialize each outcome by input ID"
        },
        {
          "id": "src/async_lookup/cli.py#block3",
          "name": "Expose error, completion order and peak",
          "start": 18,
          "end": 23,
          "highlight": [
            [
              18,
              23
            ]
          ],
          "domain": "Build the CLI",
          "kind": "method",
          "comment": "Expose error, completion order and peak"
        },
        {
          "id": "src/async_lookup/cli.py#block4",
          "name": "Parse the concurrency setting",
          "start": 26,
          "end": 29,
          "highlight": [
            [
              26,
              29
            ]
          ],
          "domain": "Build the CLI",
          "kind": "method",
          "comment": "Parse the concurrency setting"
        },
        {
          "id": "src/async_lookup/cli.py#block5",
          "name": "Run the event loop and print the report",
          "start": 30,
          "end": 39,
          "highlight": [
            [
              30,
              39
            ]
          ],
          "domain": "Build the CLI",
          "kind": "method",
          "comment": "Run the event loop and print the report"
        }
      ]
    },
    "tests/test_batch.py": {
      "primary": "Test and verify",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_batch.py#block1",
          "name": "Import the runnable test dependencies",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Test and verify",
          "kind": "import",
          "comment": "Import the runnable test dependencies"
        },
        {
          "id": "tests/test_batch.py#block2",
          "name": "Check the five distinct outcomes",
          "start": 12,
          "end": 18,
          "highlight": [
            [
              12,
              18
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Check the five distinct outcomes"
        },
        {
          "id": "tests/test_batch.py#block3",
          "name": "Check peak, completion IDs and serialization",
          "start": 19,
          "end": 21,
          "highlight": [
            [
              19,
              21
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Check peak, completion IDs and serialization"
        },
        {
          "id": "tests/test_batch.py#block4",
          "name": "Prepare event-controlled ordering test",
          "start": 24,
          "end": 29,
          "highlight": [
            [
              24,
              29
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Prepare event-controlled ordering test"
        },
        {
          "id": "tests/test_batch.py#block5",
          "name": "Force the second job to finish first",
          "start": 30,
          "end": 36,
          "highlight": [
            [
              30,
              36
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Force the second job to finish first"
        },
        {
          "id": "tests/test_batch.py#block6",
          "name": "Prove gather order differs from completion order",
          "start": 38,
          "end": 43,
          "highlight": [
            [
              38,
              43
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Prove gather order differs from completion order"
        },
        {
          "id": "tests/test_batch.py#block7",
          "name": "Measure concurrency independently for three limits",
          "start": 46,
          "end": 54,
          "highlight": [
            [
              46,
              54
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Measure concurrency independently for three limits"
        },
        {
          "id": "tests/test_batch.py#block8",
          "name": "Inspect measured concurrency and all results",
          "start": 55,
          "end": 59,
          "highlight": [
            [
              55,
              59
            ]
          ],
          "domain": "Test and verify",
          "kind": "method",
          "comment": "Inspect measured concurrency and all results"
        },
        {
          "id": "tests/test_batch.py#block9",
          "name": "Compare independent peak against configured limits",
          "start": 61,
          "end": 66,
          "highlight": [
            [
              61,
              66
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Compare independent peak against configured limits"
        },
        {
          "id": "tests/test_batch.py#block10",
          "name": "Test exhausted retries",
          "start": 69,
          "end": 72,
          "highlight": [
            [
              69,
              72
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Test exhausted retries"
        },
        {
          "id": "tests/test_batch.py#block11",
          "name": "Test disabled retry",
          "start": 75,
          "end": 78,
          "highlight": [
            [
              75,
              78
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Test disabled retry"
        },
        {
          "id": "tests/test_batch.py#block12",
          "name": "Verify the deadline includes backoff",
          "start": 81,
          "end": 84,
          "highlight": [
            [
              81,
              84
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Verify the deadline includes backoff"
        },
        {
          "id": "tests/test_batch.py#block13",
          "name": "Verify queue time is excluded",
          "start": 87,
          "end": 90,
          "highlight": [
            [
              87,
              90
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Verify queue time is excluded"
        },
        {
          "id": "tests/test_batch.py#block14",
          "name": "Create a blocked lookup with cleanup",
          "start": 93,
          "end": 101,
          "highlight": [
            [
              93,
              101
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Create a blocked lookup with cleanup"
        },
        {
          "id": "tests/test_batch.py#block15",
          "name": "Assert timeouts leave no pending tasks",
          "start": 103,
          "end": 108,
          "highlight": [
            [
              103,
              108
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Assert timeouts leave no pending tasks"
        },
        {
          "id": "tests/test_batch.py#block16",
          "name": "Track cancellation of running workers",
          "start": 111,
          "end": 119,
          "highlight": [
            [
              111,
              119
            ]
          ],
          "domain": "Test and verify",
          "kind": "method",
          "comment": "Track cancellation of running workers"
        },
        {
          "id": "tests/test_batch.py#block17",
          "name": "Guarantee cancellation cleanup is observable",
          "start": 120,
          "end": 124,
          "highlight": [
            [
              120,
              124
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Guarantee cancellation cleanup is observable"
        },
        {
          "id": "tests/test_batch.py#block18",
          "name": "Cancel the parent with queued jobs",
          "start": 126,
          "end": 131,
          "highlight": [
            [
              126,
              131
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Cancel the parent with queued jobs"
        },
        {
          "id": "tests/test_batch.py#block19",
          "name": "Prove running and queued tasks are gone",
          "start": 132,
          "end": 135,
          "highlight": [
            [
              132,
              135
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Prove running and queued tasks are gone"
        },
        {
          "id": "tests/test_batch.py#block20",
          "name": "Verify an ordinary unexpected failure stays isolated",
          "start": 138,
          "end": 146,
          "highlight": [
            [
              138,
              146
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Verify an ordinary unexpected failure stays isolated"
        },
        {
          "id": "tests/test_batch.py#block21",
          "name": "Test rejection of a mismatched record ID",
          "start": 149,
          "end": 154,
          "highlight": [
            [
              149,
              154
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Test rejection of a mismatched record ID"
        },
        {
          "id": "tests/test_batch.py#block22",
          "name": "Test an empty batch",
          "start": 157,
          "end": 159,
          "highlight": [
            [
              157,
              159
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Test an empty batch"
        },
        {
          "id": "tests/test_batch.py#block23",
          "name": "Parameterize invalid IDs and timers",
          "start": 162,
          "end": 168,
          "highlight": [
            [
              162,
              168
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Parameterize invalid IDs and timers"
        },
        {
          "id": "tests/test_batch.py#block24",
          "name": "Parameterize invalid execution settings",
          "start": 169,
          "end": 174,
          "highlight": [
            [
              169,
              174
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Parameterize invalid execution settings"
        },
        {
          "id": "tests/test_batch.py#block25",
          "name": "Prove invalid inputs start no I/O",
          "start": 175,
          "end": 180,
          "highlight": [
            [
              175,
              180
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Prove invalid inputs start no I/O"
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
        "src/async_lookup/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Typed lookups and bounds",
      "ids": [
        "src/async_lookup/batch.py#block1",
        "src/async_lookup/batch.py#block2",
        "src/async_lookup/batch.py#block3",
        "src/async_lookup/batch.py#block4",
        "src/async_lookup/batch.py#block5",
        "src/async_lookup/batch.py#block6",
        "src/async_lookup/batch.py#block7"
      ]
    },
    {
      "name": "03 · Bound asynchronous workers",
      "ids": [
        "src/async_lookup/batch.py#block8",
        "src/async_lookup/batch.py#block9",
        "src/async_lookup/batch.py#block10",
        "src/async_lookup/batch.py#block11",
        "src/async_lookup/batch.py#block12",
        "src/async_lookup/batch.py#block13",
        "src/async_lookup/batch.py#block14",
        "src/async_lookup/batch.py#block15"
      ]
    },
    {
      "name": "04 · Create simulated I/O",
      "ids": [
        "src/async_lookup/fixture.py#block1",
        "src/async_lookup/fixture.py#block2",
        "src/async_lookup/fixture.py#block3"
      ]
    },
    {
      "name": "05 · Build the CLI",
      "ids": [
        "src/async_lookup/cli.py#block1",
        "src/async_lookup/cli.py#block2",
        "src/async_lookup/cli.py#block3",
        "src/async_lookup/cli.py#block4",
        "src/async_lookup/cli.py#block5"
      ]
    },
    {
      "name": "06 · Test and verify",
      "ids": [
        "tests/test_batch.py#block1",
        "tests/test_batch.py#block2",
        "tests/test_batch.py#block3",
        "tests/test_batch.py#block4",
        "tests/test_batch.py#block5",
        "tests/test_batch.py#block6",
        "tests/test_batch.py#block7",
        "tests/test_batch.py#block8",
        "tests/test_batch.py#block9",
        "tests/test_batch.py#block10",
        "tests/test_batch.py#block11",
        "tests/test_batch.py#block12",
        "tests/test_batch.py#block13",
        "tests/test_batch.py#block14",
        "tests/test_batch.py#block15",
        "tests/test_batch.py#block16",
        "tests/test_batch.py#block17",
        "tests/test_batch.py#block18",
        "tests/test_batch.py#block19",
        "tests/test_batch.py#block20",
        "tests/test_batch.py#block21",
        "tests/test_batch.py#block22",
        "tests/test_batch.py#block23",
        "tests/test_batch.py#block24",
        "tests/test_batch.py#block25"
      ]
    }
  ],
  "sections": [
    [
      "Build and run",
      [
        "Package foundations",
        "Typed lookups and bounds",
        "Bound asynchronous workers",
        "Create simulated I/O",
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
      "command": "mkdir -p ai-d01-m24-bounded-async-concurrency/project",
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
      "command": "cd ai-d01-m24-bounded-async-concurrency/project",
      "output": "Expected: current directory is ai-d01-m24-bounded-async-concurrency/project."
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
      "command": "mkdir -p src/async_lookup",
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
      "title": "Pin the package build backend",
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
      "title": "Declare the package and prior contracts",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"bounded-async-lookup\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"http-json-client==0.1.0\", \"source-catalog==0.1.0\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Register the command and source layout",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"bounded-async-lookup\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"http-json-client==0.1.0\", \"source-catalog==0.1.0\"]\n\n[project.scripts]\nasync-lookup = \"async_lookup.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Resolve local packages and pin pytest",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"bounded-async-lookup\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"http-json-client==0.1.0\", \"source-catalog==0.1.0\"]\n\n[project.scripts]\nasync-lookup = \"async_lookup.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nhttp-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:14",
      "kind": "setup",
      "title": "Inspect package metadata",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "Expected:\n[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"bounded-async-lookup\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"http-json-client==0.1.0\", \"source-catalog==0.1.0\"]\n\n[project.scripts]\nasync-lookup = \"async_lookup.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nhttp-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]"
    },
    {
      "id": "file:src/async_lookup/__init__.py",
      "kind": "file",
      "title": "Create src/async_lookup/__init__.py",
      "path": "src/async_lookup/__init__.py",
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": "",
      "command": "touch src/async_lookup/__init__.py",
      "output": "Expected: empty src/async_lookup/__init__.py created."
    },
    {
      "id": "step:16",
      "kind": "block",
      "title": "Expose the package version",
      "path": "src/async_lookup/__init__.py",
      "blockId": "src/async_lookup/__init__.py#block1",
      "phase": "01 · Package foundations",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/async_lookup/batch.py",
      "kind": "file",
      "title": "Create src/async_lookup/batch.py",
      "path": "src/async_lookup/batch.py",
      "blockId": null,
      "phase": "02 · Typed lookups and bounds",
      "snapshot": "",
      "command": "touch src/async_lookup/batch.py",
      "output": "Expected: empty src/async_lookup/batch.py created."
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Import concurrency and previous typed contracts",
      "path": "src/async_lookup/batch.py",
      "blockId": "src/async_lookup/batch.py#block1",
      "phase": "02 · Typed lookups and bounds",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Define one typed lookup request",
      "path": "src/async_lookup/batch.py",
      "blockId": "src/async_lookup/batch.py#block2",
      "phase": "02 · Typed lookups and bounds",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Define one typed outcome",
      "path": "src/async_lookup/batch.py",
      "blockId": "src/async_lookup/batch.py#block3",
      "phase": "02 · Typed lookups and bounds",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Define the batch report and injected operation",
      "path": "src/async_lookup/batch.py",
      "blockId": "src/async_lookup/batch.py#block4",
      "phase": "02 · Typed lookups and bounds",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Validate concurrency and retry bounds",
      "path": "src/async_lookup/batch.py",
      "blockId": "src/async_lookup/batch.py#block5",
      "phase": "02 · Typed lookups and bounds",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n\n\ndef validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,\n             backoff: float) -> None:\n    if type(limit) is not int or not 1 <= limit <= 32:\n        raise ValueError(\"limit must be an integer from 1 to 32\")\n    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:\n        raise ValueError(\"max_attempts must be 1 or 2\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"backoff must be between 0 and 1 seconds\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Reject ambiguous and duplicate identities",
      "path": "src/async_lookup/batch.py",
      "blockId": "src/async_lookup/batch.py#block6",
      "phase": "02 · Typed lookups and bounds",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n\n\ndef validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,\n             backoff: float) -> None:\n    if type(limit) is not int or not 1 <= limit <= 32:\n        raise ValueError(\"limit must be an integer from 1 to 32\")\n    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:\n        raise ValueError(\"max_attempts must be 1 or 2\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"backoff must be between 0 and 1 seconds\")\n    seen: set[str] = set()\n    for job in jobs:\n        if not isinstance(job.id, str) or not job.id.strip() or job.id != job.id.strip():\n            raise ValueError(\"IDs must be nonempty canonical strings\")\n        if job.id in seen:\n            raise ValueError(\"duplicate lookup ID\")\n        seen.add(job.id)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Require finite delay and positive timeout",
      "path": "src/async_lookup/batch.py",
      "blockId": "src/async_lookup/batch.py#block7",
      "phase": "02 · Typed lookups and bounds",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n\n\ndef validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,\n             backoff: float) -> None:\n    if type(limit) is not int or not 1 <= limit <= 32:\n        raise ValueError(\"limit must be an integer from 1 to 32\")\n    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:\n        raise ValueError(\"max_attempts must be 1 or 2\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"backoff must be between 0 and 1 seconds\")\n    seen: set[str] = set()\n    for job in jobs:\n        if not isinstance(job.id, str) or not job.id.strip() or job.id != job.id.strip():\n            raise ValueError(\"IDs must be nonempty canonical strings\")\n        if job.id in seen:\n            raise ValueError(\"duplicate lookup ID\")\n        seen.add(job.id)\n        if not isfinite(job.delay) or job.delay < 0:\n            raise ValueError(\"delay must be finite and nonnegative\")\n        if not isfinite(job.timeout) or job.timeout <= 0:\n            raise ValueError(\"timeout must be finite and positive\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Start the asynchronous batch and semaphore",
      "path": "src/async_lookup/batch.py",
      "blockId": "src/async_lookup/batch.py#block8",
      "phase": "03 · Bound asynchronous workers",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n\n\ndef validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,\n             backoff: float) -> None:\n    if type(limit) is not int or not 1 <= limit <= 32:\n        raise ValueError(\"limit must be an integer from 1 to 32\")\n    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:\n        raise ValueError(\"max_attempts must be 1 or 2\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"backoff must be between 0 and 1 seconds\")\n    seen: set[str] = set()\n    for job in jobs:\n        if not isinstance(job.id, str) or not job.id.strip() or job.id != job.id.strip():\n            raise ValueError(\"IDs must be nonempty canonical strings\")\n        if job.id in seen:\n            raise ValueError(\"duplicate lookup ID\")\n        seen.add(job.id)\n        if not isfinite(job.delay) or job.delay < 0:\n            raise ValueError(\"delay must be finite and nonnegative\")\n        if not isfinite(job.timeout) or job.timeout <= 0:\n            raise ValueError(\"timeout must be finite and positive\")\n\n\nasync def run_batch(jobs: Sequence[Lookup], lookup: LookupIO, *,\n                    limit: int = 2, max_attempts: int = 2,\n                    backoff: float = 0.01) -> BatchReport:\n    jobs = tuple(jobs)\n    validate(jobs, limit, max_attempts, backoff)\n    slots = asyncio.Semaphore(limit)\n    active = peak = 0\n    completed: list[str] = []\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Admit a worker and start its deadline",
      "path": "src/async_lookup/batch.py",
      "blockId": "src/async_lookup/batch.py#block9",
      "phase": "03 · Bound asynchronous workers",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n\n\ndef validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,\n             backoff: float) -> None:\n    if type(limit) is not int or not 1 <= limit <= 32:\n        raise ValueError(\"limit must be an integer from 1 to 32\")\n    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:\n        raise ValueError(\"max_attempts must be 1 or 2\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"backoff must be between 0 and 1 seconds\")\n    seen: set[str] = set()\n    for job in jobs:\n        if not isinstance(job.id, str) or not job.id.strip() or job.id != job.id.strip():\n            raise ValueError(\"IDs must be nonempty canonical strings\")\n        if job.id in seen:\n            raise ValueError(\"duplicate lookup ID\")\n        seen.add(job.id)\n        if not isfinite(job.delay) or job.delay < 0:\n            raise ValueError(\"delay must be finite and nonnegative\")\n        if not isfinite(job.timeout) or job.timeout <= 0:\n            raise ValueError(\"timeout must be finite and positive\")\n\n\nasync def run_batch(jobs: Sequence[Lookup], lookup: LookupIO, *,\n                    limit: int = 2, max_attempts: int = 2,\n                    backoff: float = 0.01) -> BatchReport:\n    jobs = tuple(jobs)\n    validate(jobs, limit, max_attempts, backoff)\n    slots = asyncio.Semaphore(limit)\n    active = peak = 0\n    completed: list[str] = []\n\n    async def worker(job: Lookup) -> Result:\n        nonlocal active, peak\n        async with slots:\n            active += 1\n            peak = max(peak, active)\n            attempts = 0\n            try:\n                async with asyncio.timeout(job.timeout):\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Await an attempt and preserve the correct identity",
      "path": "src/async_lookup/batch.py",
      "blockId": "src/async_lookup/batch.py#block10",
      "phase": "03 · Bound asynchronous workers",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n\n\ndef validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,\n             backoff: float) -> None:\n    if type(limit) is not int or not 1 <= limit <= 32:\n        raise ValueError(\"limit must be an integer from 1 to 32\")\n    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:\n        raise ValueError(\"max_attempts must be 1 or 2\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"backoff must be between 0 and 1 seconds\")\n    seen: set[str] = set()\n    for job in jobs:\n        if not isinstance(job.id, str) or not job.id.strip() or job.id != job.id.strip():\n            raise ValueError(\"IDs must be nonempty canonical strings\")\n        if job.id in seen:\n            raise ValueError(\"duplicate lookup ID\")\n        seen.add(job.id)\n        if not isfinite(job.delay) or job.delay < 0:\n            raise ValueError(\"delay must be finite and nonnegative\")\n        if not isfinite(job.timeout) or job.timeout <= 0:\n            raise ValueError(\"timeout must be finite and positive\")\n\n\nasync def run_batch(jobs: Sequence[Lookup], lookup: LookupIO, *,\n                    limit: int = 2, max_attempts: int = 2,\n                    backoff: float = 0.01) -> BatchReport:\n    jobs = tuple(jobs)\n    validate(jobs, limit, max_attempts, backoff)\n    slots = asyncio.Semaphore(limit)\n    active = peak = 0\n    completed: list[str] = []\n\n    async def worker(job: Lookup) -> Result:\n        nonlocal active, peak\n        async with slots:\n            active += 1\n            peak = max(peak, active)\n            attempts = 0\n            try:\n                async with asyncio.timeout(job.timeout):\n                    for attempts in range(1, max_attempts + 1):\n                        try:\n                            value = await lookup(job, attempts)\n                            if not isinstance(value, SourceRecord) or value.id != job.id:\n                                return Result(job.id, \"error\", attempts, error=\"invalid_record\")\n                            return Result(job.id, \"success\", attempts, value)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Retry only a transient error",
      "path": "src/async_lookup/batch.py",
      "blockId": "src/async_lookup/batch.py#block11",
      "phase": "03 · Bound asynchronous workers",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n\n\ndef validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,\n             backoff: float) -> None:\n    if type(limit) is not int or not 1 <= limit <= 32:\n        raise ValueError(\"limit must be an integer from 1 to 32\")\n    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:\n        raise ValueError(\"max_attempts must be 1 or 2\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"backoff must be between 0 and 1 seconds\")\n    seen: set[str] = set()\n    for job in jobs:\n        if not isinstance(job.id, str) or not job.id.strip() or job.id != job.id.strip():\n            raise ValueError(\"IDs must be nonempty canonical strings\")\n        if job.id in seen:\n            raise ValueError(\"duplicate lookup ID\")\n        seen.add(job.id)\n        if not isfinite(job.delay) or job.delay < 0:\n            raise ValueError(\"delay must be finite and nonnegative\")\n        if not isfinite(job.timeout) or job.timeout <= 0:\n            raise ValueError(\"timeout must be finite and positive\")\n\n\nasync def run_batch(jobs: Sequence[Lookup], lookup: LookupIO, *,\n                    limit: int = 2, max_attempts: int = 2,\n                    backoff: float = 0.01) -> BatchReport:\n    jobs = tuple(jobs)\n    validate(jobs, limit, max_attempts, backoff)\n    slots = asyncio.Semaphore(limit)\n    active = peak = 0\n    completed: list[str] = []\n\n    async def worker(job: Lookup) -> Result:\n        nonlocal active, peak\n        async with slots:\n            active += 1\n            peak = max(peak, active)\n            attempts = 0\n            try:\n                async with asyncio.timeout(job.timeout):\n                    for attempts in range(1, max_attempts + 1):\n                        try:\n                            value = await lookup(job, attempts)\n                            if not isinstance(value, SourceRecord) or value.id != job.id:\n                                return Result(job.id, \"error\", attempts, error=\"invalid_record\")\n                            return Result(job.id, \"success\", attempts, value)\n                        except ClientError as exc:\n                            if exc.category != \"transient_http\" or attempts == max_attempts:\n                                return Result(job.id, \"error\", attempts, error=exc.category)\n                            await asyncio.sleep(backoff)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Isolate failure and release capacity",
      "path": "src/async_lookup/batch.py",
      "blockId": "src/async_lookup/batch.py#block12",
      "phase": "03 · Bound asynchronous workers",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n\n\ndef validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,\n             backoff: float) -> None:\n    if type(limit) is not int or not 1 <= limit <= 32:\n        raise ValueError(\"limit must be an integer from 1 to 32\")\n    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:\n        raise ValueError(\"max_attempts must be 1 or 2\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"backoff must be between 0 and 1 seconds\")\n    seen: set[str] = set()\n    for job in jobs:\n        if not isinstance(job.id, str) or not job.id.strip() or job.id != job.id.strip():\n            raise ValueError(\"IDs must be nonempty canonical strings\")\n        if job.id in seen:\n            raise ValueError(\"duplicate lookup ID\")\n        seen.add(job.id)\n        if not isfinite(job.delay) or job.delay < 0:\n            raise ValueError(\"delay must be finite and nonnegative\")\n        if not isfinite(job.timeout) or job.timeout <= 0:\n            raise ValueError(\"timeout must be finite and positive\")\n\n\nasync def run_batch(jobs: Sequence[Lookup], lookup: LookupIO, *,\n                    limit: int = 2, max_attempts: int = 2,\n                    backoff: float = 0.01) -> BatchReport:\n    jobs = tuple(jobs)\n    validate(jobs, limit, max_attempts, backoff)\n    slots = asyncio.Semaphore(limit)\n    active = peak = 0\n    completed: list[str] = []\n\n    async def worker(job: Lookup) -> Result:\n        nonlocal active, peak\n        async with slots:\n            active += 1\n            peak = max(peak, active)\n            attempts = 0\n            try:\n                async with asyncio.timeout(job.timeout):\n                    for attempts in range(1, max_attempts + 1):\n                        try:\n                            value = await lookup(job, attempts)\n                            if not isinstance(value, SourceRecord) or value.id != job.id:\n                                return Result(job.id, \"error\", attempts, error=\"invalid_record\")\n                            return Result(job.id, \"success\", attempts, value)\n                        except ClientError as exc:\n                            if exc.category != \"transient_http\" or attempts == max_attempts:\n                                return Result(job.id, \"error\", attempts, error=exc.category)\n                            await asyncio.sleep(backoff)\n            except TimeoutError:\n                return Result(job.id, \"timeout\", attempts, error=\"timeout\")\n            except Exception:\n                return Result(job.id, \"error\", attempts, error=\"lookup_failed\")\n            finally:\n                active -= 1\n        raise AssertionError(\"bounded attempt loop unexpectedly ended\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Record actual completion order",
      "path": "src/async_lookup/batch.py",
      "blockId": "src/async_lookup/batch.py#block13",
      "phase": "03 · Bound asynchronous workers",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n\n\ndef validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,\n             backoff: float) -> None:\n    if type(limit) is not int or not 1 <= limit <= 32:\n        raise ValueError(\"limit must be an integer from 1 to 32\")\n    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:\n        raise ValueError(\"max_attempts must be 1 or 2\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"backoff must be between 0 and 1 seconds\")\n    seen: set[str] = set()\n    for job in jobs:\n        if not isinstance(job.id, str) or not job.id.strip() or job.id != job.id.strip():\n            raise ValueError(\"IDs must be nonempty canonical strings\")\n        if job.id in seen:\n            raise ValueError(\"duplicate lookup ID\")\n        seen.add(job.id)\n        if not isfinite(job.delay) or job.delay < 0:\n            raise ValueError(\"delay must be finite and nonnegative\")\n        if not isfinite(job.timeout) or job.timeout <= 0:\n            raise ValueError(\"timeout must be finite and positive\")\n\n\nasync def run_batch(jobs: Sequence[Lookup], lookup: LookupIO, *,\n                    limit: int = 2, max_attempts: int = 2,\n                    backoff: float = 0.01) -> BatchReport:\n    jobs = tuple(jobs)\n    validate(jobs, limit, max_attempts, backoff)\n    slots = asyncio.Semaphore(limit)\n    active = peak = 0\n    completed: list[str] = []\n\n    async def worker(job: Lookup) -> Result:\n        nonlocal active, peak\n        async with slots:\n            active += 1\n            peak = max(peak, active)\n            attempts = 0\n            try:\n                async with asyncio.timeout(job.timeout):\n                    for attempts in range(1, max_attempts + 1):\n                        try:\n                            value = await lookup(job, attempts)\n                            if not isinstance(value, SourceRecord) or value.id != job.id:\n                                return Result(job.id, \"error\", attempts, error=\"invalid_record\")\n                            return Result(job.id, \"success\", attempts, value)\n                        except ClientError as exc:\n                            if exc.category != \"transient_http\" or attempts == max_attempts:\n                                return Result(job.id, \"error\", attempts, error=exc.category)\n                            await asyncio.sleep(backoff)\n            except TimeoutError:\n                return Result(job.id, \"timeout\", attempts, error=\"timeout\")\n            except Exception:\n                return Result(job.id, \"error\", attempts, error=\"lookup_failed\")\n            finally:\n                active -= 1\n        raise AssertionError(\"bounded attempt loop unexpectedly ended\")\n\n    async def tracked(job: Lookup) -> Result:\n        result = await worker(job)\n        completed.append(job.id)\n        return result\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Schedule independent coroutines and gather outcomes",
      "path": "src/async_lookup/batch.py",
      "blockId": "src/async_lookup/batch.py#block14",
      "phase": "03 · Bound asynchronous workers",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n\n\ndef validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,\n             backoff: float) -> None:\n    if type(limit) is not int or not 1 <= limit <= 32:\n        raise ValueError(\"limit must be an integer from 1 to 32\")\n    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:\n        raise ValueError(\"max_attempts must be 1 or 2\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"backoff must be between 0 and 1 seconds\")\n    seen: set[str] = set()\n    for job in jobs:\n        if not isinstance(job.id, str) or not job.id.strip() or job.id != job.id.strip():\n            raise ValueError(\"IDs must be nonempty canonical strings\")\n        if job.id in seen:\n            raise ValueError(\"duplicate lookup ID\")\n        seen.add(job.id)\n        if not isfinite(job.delay) or job.delay < 0:\n            raise ValueError(\"delay must be finite and nonnegative\")\n        if not isfinite(job.timeout) or job.timeout <= 0:\n            raise ValueError(\"timeout must be finite and positive\")\n\n\nasync def run_batch(jobs: Sequence[Lookup], lookup: LookupIO, *,\n                    limit: int = 2, max_attempts: int = 2,\n                    backoff: float = 0.01) -> BatchReport:\n    jobs = tuple(jobs)\n    validate(jobs, limit, max_attempts, backoff)\n    slots = asyncio.Semaphore(limit)\n    active = peak = 0\n    completed: list[str] = []\n\n    async def worker(job: Lookup) -> Result:\n        nonlocal active, peak\n        async with slots:\n            active += 1\n            peak = max(peak, active)\n            attempts = 0\n            try:\n                async with asyncio.timeout(job.timeout):\n                    for attempts in range(1, max_attempts + 1):\n                        try:\n                            value = await lookup(job, attempts)\n                            if not isinstance(value, SourceRecord) or value.id != job.id:\n                                return Result(job.id, \"error\", attempts, error=\"invalid_record\")\n                            return Result(job.id, \"success\", attempts, value)\n                        except ClientError as exc:\n                            if exc.category != \"transient_http\" or attempts == max_attempts:\n                                return Result(job.id, \"error\", attempts, error=exc.category)\n                            await asyncio.sleep(backoff)\n            except TimeoutError:\n                return Result(job.id, \"timeout\", attempts, error=\"timeout\")\n            except Exception:\n                return Result(job.id, \"error\", attempts, error=\"lookup_failed\")\n            finally:\n                active -= 1\n        raise AssertionError(\"bounded attempt loop unexpectedly ended\")\n\n    async def tracked(job: Lookup) -> Result:\n        result = await worker(job)\n        completed.append(job.id)\n        return result\n\n    tasks = [asyncio.create_task(tracked(job)) for job in jobs]\n    try:\n        ordered = await asyncio.gather(*tasks)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Cancel unfinished tasks and build the report",
      "path": "src/async_lookup/batch.py",
      "blockId": "src/async_lookup/batch.py#block15",
      "phase": "03 · Bound asynchronous workers",
      "snapshot": "import asyncio\nfrom collections.abc import Awaitable, Callable, Sequence\nfrom dataclasses import dataclass\nfrom math import isfinite\nfrom typing import Literal\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\n\n@dataclass(frozen=True)\nclass Lookup:\n    id: str\n    delay: float\n    timeout: float\n    scenario: Literal[\"ok\", \"fail\", \"retry\", \"always_retry\"] = \"ok\"\n\n\n@dataclass(frozen=True)\nclass Result:\n    id: str\n    status: Literal[\"success\", \"error\", \"timeout\"]\n    attempts: int\n    value: SourceRecord | None = None\n    error: str | None = None\n\n\n@dataclass(frozen=True)\nclass BatchReport:\n    results: dict[str, Result]\n    completion_order: tuple[str, ...]\n    peak_active: int\n\n\nLookupIO = Callable[[Lookup, int], Awaitable[SourceRecord]]\n\n\ndef validate(jobs: Sequence[Lookup], limit: int, max_attempts: int,\n             backoff: float) -> None:\n    if type(limit) is not int or not 1 <= limit <= 32:\n        raise ValueError(\"limit must be an integer from 1 to 32\")\n    if type(max_attempts) is not int or not 1 <= max_attempts <= 2:\n        raise ValueError(\"max_attempts must be 1 or 2\")\n    if not isfinite(backoff) or not 0 <= backoff <= 1:\n        raise ValueError(\"backoff must be between 0 and 1 seconds\")\n    seen: set[str] = set()\n    for job in jobs:\n        if not isinstance(job.id, str) or not job.id.strip() or job.id != job.id.strip():\n            raise ValueError(\"IDs must be nonempty canonical strings\")\n        if job.id in seen:\n            raise ValueError(\"duplicate lookup ID\")\n        seen.add(job.id)\n        if not isfinite(job.delay) or job.delay < 0:\n            raise ValueError(\"delay must be finite and nonnegative\")\n        if not isfinite(job.timeout) or job.timeout <= 0:\n            raise ValueError(\"timeout must be finite and positive\")\n\n\nasync def run_batch(jobs: Sequence[Lookup], lookup: LookupIO, *,\n                    limit: int = 2, max_attempts: int = 2,\n                    backoff: float = 0.01) -> BatchReport:\n    jobs = tuple(jobs)\n    validate(jobs, limit, max_attempts, backoff)\n    slots = asyncio.Semaphore(limit)\n    active = peak = 0\n    completed: list[str] = []\n\n    async def worker(job: Lookup) -> Result:\n        nonlocal active, peak\n        async with slots:\n            active += 1\n            peak = max(peak, active)\n            attempts = 0\n            try:\n                async with asyncio.timeout(job.timeout):\n                    for attempts in range(1, max_attempts + 1):\n                        try:\n                            value = await lookup(job, attempts)\n                            if not isinstance(value, SourceRecord) or value.id != job.id:\n                                return Result(job.id, \"error\", attempts, error=\"invalid_record\")\n                            return Result(job.id, \"success\", attempts, value)\n                        except ClientError as exc:\n                            if exc.category != \"transient_http\" or attempts == max_attempts:\n                                return Result(job.id, \"error\", attempts, error=exc.category)\n                            await asyncio.sleep(backoff)\n            except TimeoutError:\n                return Result(job.id, \"timeout\", attempts, error=\"timeout\")\n            except Exception:\n                return Result(job.id, \"error\", attempts, error=\"lookup_failed\")\n            finally:\n                active -= 1\n        raise AssertionError(\"bounded attempt loop unexpectedly ended\")\n\n    async def tracked(job: Lookup) -> Result:\n        result = await worker(job)\n        completed.append(job.id)\n        return result\n\n    tasks = [asyncio.create_task(tracked(job)) for job in jobs]\n    try:\n        ordered = await asyncio.gather(*tasks)\n    finally:\n        for task in tasks:\n            if not task.done():\n                task.cancel()\n        await asyncio.gather(*tasks, return_exceptions=True)\n    return BatchReport({result.id: result for result in ordered},\n                       tuple(completed), peak)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/async_lookup/fixture.py",
      "kind": "file",
      "title": "Create src/async_lookup/fixture.py",
      "path": "src/async_lookup/fixture.py",
      "blockId": null,
      "phase": "04 · Create simulated I/O",
      "snapshot": "",
      "command": "touch src/async_lookup/fixture.py",
      "output": "Expected: empty src/async_lookup/fixture.py created."
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Reuse the actual record and error types",
      "path": "src/async_lookup/fixture.py",
      "blockId": "src/async_lookup/fixture.py#block1",
      "phase": "04 · Create simulated I/O",
      "snapshot": "import asyncio\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom .batch import Lookup\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Simulate asynchronous lookups and errors",
      "path": "src/async_lookup/fixture.py",
      "blockId": "src/async_lookup/fixture.py#block2",
      "phase": "04 · Create simulated I/O",
      "snapshot": "import asyncio\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom .batch import Lookup\n\n\nasync def fixture_lookup(job: Lookup, attempt: int) -> SourceRecord:\n    await asyncio.sleep(job.delay)\n    if job.scenario == \"fail\":\n        raise ClientError(\"client_http\", [])\n    if job.scenario == \"always_retry\" or (job.scenario == \"retry\" and attempt == 1):\n        raise ClientError(\"transient_http\", [])\n    return SourceRecord(job.id, f\"Local source {job.id}\", (\"fixture\",))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Create five different fixture jobs",
      "path": "src/async_lookup/fixture.py",
      "blockId": "src/async_lookup/fixture.py#block3",
      "phase": "04 · Create simulated I/O",
      "snapshot": "import asyncio\n\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom .batch import Lookup\n\n\nasync def fixture_lookup(job: Lookup, attempt: int) -> SourceRecord:\n    await asyncio.sleep(job.delay)\n    if job.scenario == \"fail\":\n        raise ClientError(\"client_http\", [])\n    if job.scenario == \"always_retry\" or (job.scenario == \"retry\" and attempt == 1):\n        raise ClientError(\"transient_http\", [])\n    return SourceRecord(job.id, f\"Local source {job.id}\", (\"fixture\",))\n\n\ndef example_jobs() -> list[Lookup]:\n    return [\n        Lookup(\"a\", 0.08, 0.5),\n        Lookup(\"b\", 0.01, 0.5),\n        Lookup(\"c\", 0.01, 0.5, \"fail\"),\n        Lookup(\"d\", 0.5, 0.04),\n        Lookup(\"e\", 0.01, 0.5, \"retry\"),\n    ]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/async_lookup/cli.py",
      "kind": "file",
      "title": "Create src/async_lookup/cli.py",
      "path": "src/async_lookup/cli.py",
      "blockId": null,
      "phase": "05 · Build the CLI",
      "snapshot": "",
      "command": "touch src/async_lookup/cli.py",
      "output": "Expected: empty src/async_lookup/cli.py created."
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Import command, event loop and serializer",
      "path": "src/async_lookup/cli.py",
      "blockId": "src/async_lookup/cli.py#block1",
      "phase": "05 · Build the CLI",
      "snapshot": "import argparse\nimport asyncio\nimport json\n\nfrom source_catalog.records import to_json\n\nfrom .batch import BatchReport, run_batch\nfrom .fixture import example_jobs, fixture_lookup\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Serialize each outcome by input ID",
      "path": "src/async_lookup/cli.py",
      "blockId": "src/async_lookup/cli.py#block2",
      "phase": "05 · Build the CLI",
      "snapshot": "import argparse\nimport asyncio\nimport json\n\nfrom source_catalog.records import to_json\n\nfrom .batch import BatchReport, run_batch\nfrom .fixture import example_jobs, fixture_lookup\n\n\ndef as_json(report: BatchReport) -> dict:\n    return {\n        \"mode\": \"LOCAL SIMULATED I/O\",\n        \"results\": {\n            key: {\"id\": result.id, \"status\": result.status,\n                  \"attempts\": result.attempts,\n                  \"value\": to_json(result.value) if result.value else None,\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Expose error, completion order and peak",
      "path": "src/async_lookup/cli.py",
      "blockId": "src/async_lookup/cli.py#block3",
      "phase": "05 · Build the CLI",
      "snapshot": "import argparse\nimport asyncio\nimport json\n\nfrom source_catalog.records import to_json\n\nfrom .batch import BatchReport, run_batch\nfrom .fixture import example_jobs, fixture_lookup\n\n\ndef as_json(report: BatchReport) -> dict:\n    return {\n        \"mode\": \"LOCAL SIMULATED I/O\",\n        \"results\": {\n            key: {\"id\": result.id, \"status\": result.status,\n                  \"attempts\": result.attempts,\n                  \"value\": to_json(result.value) if result.value else None,\n                  \"error\": result.error}\n            for key, result in report.results.items()\n        },\n        \"completion_order\": list(report.completion_order),\n        \"peak_active\": report.peak_active,\n    }\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Parse the concurrency setting",
      "path": "src/async_lookup/cli.py",
      "blockId": "src/async_lookup/cli.py#block4",
      "phase": "05 · Build the CLI",
      "snapshot": "import argparse\nimport asyncio\nimport json\n\nfrom source_catalog.records import to_json\n\nfrom .batch import BatchReport, run_batch\nfrom .fixture import example_jobs, fixture_lookup\n\n\ndef as_json(report: BatchReport) -> dict:\n    return {\n        \"mode\": \"LOCAL SIMULATED I/O\",\n        \"results\": {\n            key: {\"id\": result.id, \"status\": result.status,\n                  \"attempts\": result.attempts,\n                  \"value\": to_json(result.value) if result.value else None,\n                  \"error\": result.error}\n            for key, result in report.results.items()\n        },\n        \"completion_order\": list(report.completion_order),\n        \"peak_active\": report.peak_active,\n    }\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run five local asynchronous lookups.\")\n    parser.add_argument(\"--limit\", type=int, default=2)\n    args = parser.parse_args()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Run the event loop and print the report",
      "path": "src/async_lookup/cli.py",
      "blockId": "src/async_lookup/cli.py#block5",
      "phase": "05 · Build the CLI",
      "snapshot": "import argparse\nimport asyncio\nimport json\n\nfrom source_catalog.records import to_json\n\nfrom .batch import BatchReport, run_batch\nfrom .fixture import example_jobs, fixture_lookup\n\n\ndef as_json(report: BatchReport) -> dict:\n    return {\n        \"mode\": \"LOCAL SIMULATED I/O\",\n        \"results\": {\n            key: {\"id\": result.id, \"status\": result.status,\n                  \"attempts\": result.attempts,\n                  \"value\": to_json(result.value) if result.value else None,\n                  \"error\": result.error}\n            for key, result in report.results.items()\n        },\n        \"completion_order\": list(report.completion_order),\n        \"peak_active\": report.peak_active,\n    }\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run five local asynchronous lookups.\")\n    parser.add_argument(\"--limit\", type=int, default=2)\n    args = parser.parse_args()\n    try:\n        report = asyncio.run(run_batch(example_jobs(), fixture_lookup, limit=args.limit))\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps(as_json(report)))\n    return 0\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:tests/test_batch.py",
      "kind": "file",
      "title": "Create tests/test_batch.py",
      "path": "tests/test_batch.py",
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": "",
      "command": "touch tests/test_batch.py",
      "output": "Expected: empty tests/test_batch.py created."
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Import the runnable test dependencies",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block1",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Check the five distinct outcomes",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block2",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Check peak, completion IDs and serialization",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block3",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Prepare event-controlled ordering test",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block4",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Force the second job to finish first",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block5",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Prove gather order differs from completion order",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block6",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Measure concurrency independently for three limits",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block7",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Inspect measured concurrency and all results",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block8",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Compare independent peak against configured limits",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block9",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Test exhausted retries",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block10",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:54",
      "kind": "block",
      "title": "Test disabled retry",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block11",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Verify the deadline includes backoff",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block12",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Verify queue time is excluded",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block13",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:57",
      "kind": "block",
      "title": "Create a blocked lookup with cleanup",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block14",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Assert timeouts leave no pending tasks",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block15",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n\n        report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)\n        assert report.results[\"x\"].status == \"timeout\"\n        assert cleaned.is_set()\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Track cancellation of running workers",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block16",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n\n        report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)\n        assert report.results[\"x\"].status == \"timeout\"\n        assert cleaned.is_set()\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_parent_cancellation_cleans_running_and_queued():\n    async def demo():\n        started = set()\n        cleaned = set()\n        two_started = asyncio.Event()\n\n        async def blocked(job, attempt):\n            started.add(job.id)\n            if len(started) == 2:\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Guarantee cancellation cleanup is observable",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block17",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n\n        report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)\n        assert report.results[\"x\"].status == \"timeout\"\n        assert cleaned.is_set()\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_parent_cancellation_cleans_running_and_queued():\n    async def demo():\n        started = set()\n        cleaned = set()\n        two_started = asyncio.Event()\n\n        async def blocked(job, attempt):\n            started.add(job.id)\n            if len(started) == 2:\n                two_started.set()\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.add(job.id)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Cancel the parent with queued jobs",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block18",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n\n        report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)\n        assert report.results[\"x\"].status == \"timeout\"\n        assert cleaned.is_set()\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_parent_cancellation_cleans_running_and_queued():\n    async def demo():\n        started = set()\n        cleaned = set()\n        two_started = asyncio.Event()\n\n        async def blocked(job, attempt):\n            started.add(job.id)\n            if len(started) == 2:\n                two_started.set()\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.add(job.id)\n\n        jobs = [Lookup(str(i), 0, 10) for i in range(5)]\n        batch = asyncio.create_task(run_batch(jobs, blocked))\n        await asyncio.wait_for(two_started.wait(), 1)\n        batch.cancel()\n        with pytest.raises(asyncio.CancelledError):\n            await asyncio.wait_for(batch, 1)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Prove running and queued tasks are gone",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block19",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n\n        report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)\n        assert report.results[\"x\"].status == \"timeout\"\n        assert cleaned.is_set()\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_parent_cancellation_cleans_running_and_queued():\n    async def demo():\n        started = set()\n        cleaned = set()\n        two_started = asyncio.Event()\n\n        async def blocked(job, attempt):\n            started.add(job.id)\n            if len(started) == 2:\n                two_started.set()\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.add(job.id)\n\n        jobs = [Lookup(str(i), 0, 10) for i in range(5)]\n        batch = asyncio.create_task(run_batch(jobs, blocked))\n        await asyncio.wait_for(two_started.wait(), 1)\n        batch.cancel()\n        with pytest.raises(asyncio.CancelledError):\n            await asyncio.wait_for(batch, 1)\n        assert len(started) == 2 and cleaned == started\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Verify an ordinary unexpected failure stays isolated",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block20",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n\n        report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)\n        assert report.results[\"x\"].status == \"timeout\"\n        assert cleaned.is_set()\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_parent_cancellation_cleans_running_and_queued():\n    async def demo():\n        started = set()\n        cleaned = set()\n        two_started = asyncio.Event()\n\n        async def blocked(job, attempt):\n            started.add(job.id)\n            if len(started) == 2:\n                two_started.set()\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.add(job.id)\n\n        jobs = [Lookup(str(i), 0, 10) for i in range(5)]\n        batch = asyncio.create_task(run_batch(jobs, blocked))\n        await asyncio.wait_for(two_started.wait(), 1)\n        batch.cancel()\n        with pytest.raises(asyncio.CancelledError):\n            await asyncio.wait_for(batch, 1)\n        assert len(started) == 2 and cleaned == started\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_unexpected_failure_isolated():\n    async def lookup(job, attempt):\n        if job.id == \"bad\":\n            raise RuntimeError(\"private detail\")\n        return SourceRecord(job.id, job.id, ())\n\n    report = asyncio.run(run_batch([Lookup(\"bad\", 0, 1), Lookup(\"good\", 0, 1)], lookup))\n    assert report.results[\"bad\"].error == \"lookup_failed\"\n    assert report.results[\"good\"].status == \"success\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:64",
      "kind": "block",
      "title": "Test rejection of a mismatched record ID",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block21",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n\n        report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)\n        assert report.results[\"x\"].status == \"timeout\"\n        assert cleaned.is_set()\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_parent_cancellation_cleans_running_and_queued():\n    async def demo():\n        started = set()\n        cleaned = set()\n        two_started = asyncio.Event()\n\n        async def blocked(job, attempt):\n            started.add(job.id)\n            if len(started) == 2:\n                two_started.set()\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.add(job.id)\n\n        jobs = [Lookup(str(i), 0, 10) for i in range(5)]\n        batch = asyncio.create_task(run_batch(jobs, blocked))\n        await asyncio.wait_for(two_started.wait(), 1)\n        batch.cancel()\n        with pytest.raises(asyncio.CancelledError):\n            await asyncio.wait_for(batch, 1)\n        assert len(started) == 2 and cleaned == started\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_unexpected_failure_isolated():\n    async def lookup(job, attempt):\n        if job.id == \"bad\":\n            raise RuntimeError(\"private detail\")\n        return SourceRecord(job.id, job.id, ())\n\n    report = asyncio.run(run_batch([Lookup(\"bad\", 0, 1), Lookup(\"good\", 0, 1)], lookup))\n    assert report.results[\"bad\"].error == \"lookup_failed\"\n    assert report.results[\"good\"].status == \"success\"\n\n\ndef test_wrong_record_id_rejected():\n    async def wrong(job, attempt):\n        return SourceRecord(\"wrong\", \"Wrong\", ())\n\n    result = asyncio.run(run_batch([Lookup(\"x\", 0, 1)], wrong)).results[\"x\"]\n    assert result.error == \"invalid_record\" and result.value is None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Test an empty batch",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block22",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n\n        report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)\n        assert report.results[\"x\"].status == \"timeout\"\n        assert cleaned.is_set()\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_parent_cancellation_cleans_running_and_queued():\n    async def demo():\n        started = set()\n        cleaned = set()\n        two_started = asyncio.Event()\n\n        async def blocked(job, attempt):\n            started.add(job.id)\n            if len(started) == 2:\n                two_started.set()\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.add(job.id)\n\n        jobs = [Lookup(str(i), 0, 10) for i in range(5)]\n        batch = asyncio.create_task(run_batch(jobs, blocked))\n        await asyncio.wait_for(two_started.wait(), 1)\n        batch.cancel()\n        with pytest.raises(asyncio.CancelledError):\n            await asyncio.wait_for(batch, 1)\n        assert len(started) == 2 and cleaned == started\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_unexpected_failure_isolated():\n    async def lookup(job, attempt):\n        if job.id == \"bad\":\n            raise RuntimeError(\"private detail\")\n        return SourceRecord(job.id, job.id, ())\n\n    report = asyncio.run(run_batch([Lookup(\"bad\", 0, 1), Lookup(\"good\", 0, 1)], lookup))\n    assert report.results[\"bad\"].error == \"lookup_failed\"\n    assert report.results[\"good\"].status == \"success\"\n\n\ndef test_wrong_record_id_rejected():\n    async def wrong(job, attempt):\n        return SourceRecord(\"wrong\", \"Wrong\", ())\n\n    result = asyncio.run(run_batch([Lookup(\"x\", 0, 1)], wrong)).results[\"x\"]\n    assert result.error == \"invalid_record\" and result.value is None\n\n\ndef test_empty_batch():\n    report = asyncio.run(run_batch([], fixture_lookup))\n    assert report.results == {} and report.completion_order == () and report.peak_active == 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Parameterize invalid IDs and timers",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block23",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n\n        report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)\n        assert report.results[\"x\"].status == \"timeout\"\n        assert cleaned.is_set()\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_parent_cancellation_cleans_running_and_queued():\n    async def demo():\n        started = set()\n        cleaned = set()\n        two_started = asyncio.Event()\n\n        async def blocked(job, attempt):\n            started.add(job.id)\n            if len(started) == 2:\n                two_started.set()\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.add(job.id)\n\n        jobs = [Lookup(str(i), 0, 10) for i in range(5)]\n        batch = asyncio.create_task(run_batch(jobs, blocked))\n        await asyncio.wait_for(two_started.wait(), 1)\n        batch.cancel()\n        with pytest.raises(asyncio.CancelledError):\n            await asyncio.wait_for(batch, 1)\n        assert len(started) == 2 and cleaned == started\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_unexpected_failure_isolated():\n    async def lookup(job, attempt):\n        if job.id == \"bad\":\n            raise RuntimeError(\"private detail\")\n        return SourceRecord(job.id, job.id, ())\n\n    report = asyncio.run(run_batch([Lookup(\"bad\", 0, 1), Lookup(\"good\", 0, 1)], lookup))\n    assert report.results[\"bad\"].error == \"lookup_failed\"\n    assert report.results[\"good\"].status == \"success\"\n\n\ndef test_wrong_record_id_rejected():\n    async def wrong(job, attempt):\n        return SourceRecord(\"wrong\", \"Wrong\", ())\n\n    result = asyncio.run(run_batch([Lookup(\"x\", 0, 1)], wrong)).results[\"x\"]\n    assert result.error == \"invalid_record\" and result.value is None\n\n\ndef test_empty_batch():\n    report = asyncio.run(run_batch([], fixture_lookup))\n    assert report.results == {} and report.completion_order == () and report.peak_active == 0\n\n\n@pytest.mark.parametrize(\"jobs,options\", [\n    ([Lookup(\"x\", 0, 1), Lookup(\"x\", 0, 1)], {}),\n    ([Lookup(\"\", 0, 1)], {}),\n    ([Lookup(\" x\", 0, 1)], {}),\n    ([Lookup(\"x\", -1, 1)], {}),\n    ([Lookup(\"x\", 0, float(\"inf\"))], {}),\n    ([Lookup(\"x\", 0, 0)], {}),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Parameterize invalid execution settings",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block24",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n\n        report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)\n        assert report.results[\"x\"].status == \"timeout\"\n        assert cleaned.is_set()\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_parent_cancellation_cleans_running_and_queued():\n    async def demo():\n        started = set()\n        cleaned = set()\n        two_started = asyncio.Event()\n\n        async def blocked(job, attempt):\n            started.add(job.id)\n            if len(started) == 2:\n                two_started.set()\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.add(job.id)\n\n        jobs = [Lookup(str(i), 0, 10) for i in range(5)]\n        batch = asyncio.create_task(run_batch(jobs, blocked))\n        await asyncio.wait_for(two_started.wait(), 1)\n        batch.cancel()\n        with pytest.raises(asyncio.CancelledError):\n            await asyncio.wait_for(batch, 1)\n        assert len(started) == 2 and cleaned == started\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_unexpected_failure_isolated():\n    async def lookup(job, attempt):\n        if job.id == \"bad\":\n            raise RuntimeError(\"private detail\")\n        return SourceRecord(job.id, job.id, ())\n\n    report = asyncio.run(run_batch([Lookup(\"bad\", 0, 1), Lookup(\"good\", 0, 1)], lookup))\n    assert report.results[\"bad\"].error == \"lookup_failed\"\n    assert report.results[\"good\"].status == \"success\"\n\n\ndef test_wrong_record_id_rejected():\n    async def wrong(job, attempt):\n        return SourceRecord(\"wrong\", \"Wrong\", ())\n\n    result = asyncio.run(run_batch([Lookup(\"x\", 0, 1)], wrong)).results[\"x\"]\n    assert result.error == \"invalid_record\" and result.value is None\n\n\ndef test_empty_batch():\n    report = asyncio.run(run_batch([], fixture_lookup))\n    assert report.results == {} and report.completion_order == () and report.peak_active == 0\n\n\n@pytest.mark.parametrize(\"jobs,options\", [\n    ([Lookup(\"x\", 0, 1), Lookup(\"x\", 0, 1)], {}),\n    ([Lookup(\"\", 0, 1)], {}),\n    ([Lookup(\" x\", 0, 1)], {}),\n    ([Lookup(\"x\", -1, 1)], {}),\n    ([Lookup(\"x\", 0, float(\"inf\"))], {}),\n    ([Lookup(\"x\", 0, 0)], {}),\n    ([Lookup(\"x\", 0, 1)], {\"limit\": 0}),\n    ([Lookup(\"x\", 0, 1)], {\"limit\": True}),\n    ([Lookup(\"x\", 0, 1)], {\"limit\": 33}),\n    ([Lookup(\"x\", 0, 1)], {\"max_attempts\": 3}),\n    ([Lookup(\"x\", 0, 1)], {\"backoff\": -1}),\n])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:68",
      "kind": "block",
      "title": "Prove invalid inputs start no I/O",
      "path": "tests/test_batch.py",
      "blockId": "tests/test_batch.py#block25",
      "phase": "06 · Test and verify",
      "snapshot": "import asyncio\n\nimport pytest\nfrom http_json_client.client import ClientError\nfrom source_catalog.records import SourceRecord\n\nfrom async_lookup.batch import Lookup, run_batch\nfrom async_lookup.cli import as_json\nfrom async_lookup.fixture import example_jobs, fixture_lookup\n\n\ndef test_five_results():\n    report = asyncio.run(run_batch(example_jobs(), fixture_lookup))\n    assert list(report.results) == list(\"abcde\")\n    assert {k: v.status for k, v in report.results.items()} == {\n        \"a\": \"success\", \"b\": \"success\", \"c\": \"error\", \"d\": \"timeout\", \"e\": \"success\"}\n    assert report.results[\"e\"].attempts == 2\n    assert report.results[\"c\"].attempts == report.results[\"d\"].attempts == 1\n    assert report.peak_active == 2\n    assert set(report.completion_order) == set(\"abcde\")\n    assert as_json(report)[\"results\"][\"e\"][\"value\"][\"id\"] == \"e\"\n\n\ndef test_completion_order_is_not_input_order():\n    async def demo():\n        first_started = asyncio.Event()\n        release_first = asyncio.Event()\n\n        async def controlled(job, attempt):\n            if job.id == \"a\":\n                first_started.set()\n                await release_first.wait()\n            else:\n                await first_started.wait()\n                release_first.set()\n            return SourceRecord(job.id, job.id, ())\n\n        jobs = [Lookup(\"a\", 0, 1), Lookup(\"b\", 0, 1)]\n        return await run_batch(jobs, controlled)\n\n    report = asyncio.run(demo())\n    assert list(report.results) == [\"a\", \"b\"]\n    assert report.completion_order == (\"b\", \"a\")\n\n\n@pytest.mark.parametrize(\"limit\", [1, 2, 3])\ndef test_measured_limit(limit):\n    async def demo():\n        active = peak = 0\n\n        async def measured(job, attempt):\n            nonlocal active, peak\n            active += 1\n            peak = max(peak, active)\n            try:\n                await asyncio.sleep(0.01)\n                return SourceRecord(job.id, job.id, ())\n            finally:\n                active -= 1\n\n        jobs = [Lookup(str(i), 0, 1) for i in range(9)]\n        report = await run_batch(jobs, measured, limit=limit)\n        assert active == 0 and peak == report.peak_active == limit\n        assert len(report.results) == 9\n\n    asyncio.run(demo())\n\n\ndef test_exhausted_retry():\n    job = Lookup(\"x\", 0, 1, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup)).results[\"x\"]\n    assert (result.status, result.attempts, result.error) == (\"error\", 2, \"transient_http\")\n\n\ndef test_no_retry_policy():\n    job = Lookup(\"x\", 0, 1, \"retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, max_attempts=1)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"error\", 1)\n\n\ndef test_timeout_includes_backoff():\n    job = Lookup(\"x\", 0, 0.02, \"always_retry\")\n    result = asyncio.run(run_batch([job], fixture_lookup, backoff=0.2)).results[\"x\"]\n    assert (result.status, result.attempts) == (\"timeout\", 1)\n\n\ndef test_queue_wait_does_not_spend_budget():\n    jobs = [Lookup(\"a\", 0.05, 1), Lookup(\"b\", 0, 0.02)]\n    report = asyncio.run(run_batch(jobs, fixture_lookup, limit=1))\n    assert all(result.status == \"success\" for result in report.results.values())\n\n\ndef test_timeout_cleans_up_io():\n    async def demo():\n        cleaned = asyncio.Event()\n\n        async def blocked(job, attempt):\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.set()\n\n        report = await run_batch([Lookup(\"x\", 0, 0.02)], blocked)\n        assert report.results[\"x\"].status == \"timeout\"\n        assert cleaned.is_set()\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_parent_cancellation_cleans_running_and_queued():\n    async def demo():\n        started = set()\n        cleaned = set()\n        two_started = asyncio.Event()\n\n        async def blocked(job, attempt):\n            started.add(job.id)\n            if len(started) == 2:\n                two_started.set()\n            try:\n                await asyncio.Event().wait()\n            finally:\n                cleaned.add(job.id)\n\n        jobs = [Lookup(str(i), 0, 10) for i in range(5)]\n        batch = asyncio.create_task(run_batch(jobs, blocked))\n        await asyncio.wait_for(two_started.wait(), 1)\n        batch.cancel()\n        with pytest.raises(asyncio.CancelledError):\n            await asyncio.wait_for(batch, 1)\n        assert len(started) == 2 and cleaned == started\n        assert asyncio.all_tasks() == {asyncio.current_task()}\n\n    asyncio.run(demo())\n\n\ndef test_unexpected_failure_isolated():\n    async def lookup(job, attempt):\n        if job.id == \"bad\":\n            raise RuntimeError(\"private detail\")\n        return SourceRecord(job.id, job.id, ())\n\n    report = asyncio.run(run_batch([Lookup(\"bad\", 0, 1), Lookup(\"good\", 0, 1)], lookup))\n    assert report.results[\"bad\"].error == \"lookup_failed\"\n    assert report.results[\"good\"].status == \"success\"\n\n\ndef test_wrong_record_id_rejected():\n    async def wrong(job, attempt):\n        return SourceRecord(\"wrong\", \"Wrong\", ())\n\n    result = asyncio.run(run_batch([Lookup(\"x\", 0, 1)], wrong)).results[\"x\"]\n    assert result.error == \"invalid_record\" and result.value is None\n\n\ndef test_empty_batch():\n    report = asyncio.run(run_batch([], fixture_lookup))\n    assert report.results == {} and report.completion_order == () and report.peak_active == 0\n\n\n@pytest.mark.parametrize(\"jobs,options\", [\n    ([Lookup(\"x\", 0, 1), Lookup(\"x\", 0, 1)], {}),\n    ([Lookup(\"\", 0, 1)], {}),\n    ([Lookup(\" x\", 0, 1)], {}),\n    ([Lookup(\"x\", -1, 1)], {}),\n    ([Lookup(\"x\", 0, float(\"inf\"))], {}),\n    ([Lookup(\"x\", 0, 0)], {}),\n    ([Lookup(\"x\", 0, 1)], {\"limit\": 0}),\n    ([Lookup(\"x\", 0, 1)], {\"limit\": True}),\n    ([Lookup(\"x\", 0, 1)], {\"limit\": 33}),\n    ([Lookup(\"x\", 0, 1)], {\"max_attempts\": 3}),\n    ([Lookup(\"x\", 0, 1)], {\"backoff\": -1}),\n])\ndef test_invalid_configuration_starts_no_io(jobs, options):\n    async def forbidden(job, attempt):\n        pytest.fail(\"invalid input started I/O\")\n\n    with pytest.raises(ValueError):\n        asyncio.run(run_batch(jobs, forbidden, **options))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:69",
      "kind": "setup",
      "title": "Install the locked source and tests",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: bounded-async-lookup 0.1.0, http-json-client 0.1.0, source-catalog 0.1.0 and pytest 8.3.5 installed."
    },
    {
      "id": "step:70",
      "kind": "setup",
      "title": "Run two concurrent workers",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked async-lookup --limit 2",
      "output": "{\n  \"mode\": \"LOCAL SIMULATED I/O\",\n  \"results\": {\n    \"a\": {\n      \"id\": \"a\",\n      \"status\": \"success\",\n      \"attempts\": 1,\n      \"value\": {\n        \"id\": \"a\",\n        \"title\": \"Local source a\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    },\n    \"b\": {\n      \"id\": \"b\",\n      \"status\": \"success\",\n      \"attempts\": 1,\n      \"value\": {\n        \"id\": \"b\",\n        \"title\": \"Local source b\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    },\n    \"c\": {\n      \"id\": \"c\",\n      \"status\": \"error\",\n      \"attempts\": 1,\n      \"value\": null,\n      \"error\": \"client_http\"\n    },\n    \"d\": {\n      \"id\": \"d\",\n      \"status\": \"timeout\",\n      \"attempts\": 1,\n      \"value\": null,\n      \"error\": \"timeout\"\n    },\n    \"e\": {\n      \"id\": \"e\",\n      \"status\": \"success\",\n      \"attempts\": 2,\n      \"value\": {\n        \"id\": \"e\",\n        \"title\": \"Local source e\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    }\n  },\n  \"completion_order\": [\n    \"b\",\n    \"c\",\n    \"d\",\n    \"a\",\n    \"e\"\n  ],\n  \"peak_active\": 2\n}"
    },
    {
      "id": "step:71",
      "kind": "setup",
      "title": "Run with a single worker",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked async-lookup --limit 1",
      "output": "{\n  \"mode\": \"LOCAL SIMULATED I/O\",\n  \"results\": {\n    \"a\": {\n      \"id\": \"a\",\n      \"status\": \"success\",\n      \"attempts\": 1,\n      \"value\": {\n        \"id\": \"a\",\n        \"title\": \"Local source a\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    },\n    \"b\": {\n      \"id\": \"b\",\n      \"status\": \"success\",\n      \"attempts\": 1,\n      \"value\": {\n        \"id\": \"b\",\n        \"title\": \"Local source b\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    },\n    \"c\": {\n      \"id\": \"c\",\n      \"status\": \"error\",\n      \"attempts\": 1,\n      \"value\": null,\n      \"error\": \"client_http\"\n    },\n    \"d\": {\n      \"id\": \"d\",\n      \"status\": \"timeout\",\n      \"attempts\": 1,\n      \"value\": null,\n      \"error\": \"timeout\"\n    },\n    \"e\": {\n      \"id\": \"e\",\n      \"status\": \"success\",\n      \"attempts\": 2,\n      \"value\": {\n        \"id\": \"e\",\n        \"title\": \"Local source e\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    }\n  },\n  \"completion_order\": [\n    \"a\",\n    \"b\",\n    \"c\",\n    \"d\",\n    \"e\"\n  ],\n  \"peak_active\": 1\n}"
    },
    {
      "id": "step:72",
      "kind": "setup",
      "title": "Run with three concurrent workers",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked async-lookup --limit 3",
      "output": "{\n  \"mode\": \"LOCAL SIMULATED I/O\",\n  \"results\": {\n    \"a\": {\n      \"id\": \"a\",\n      \"status\": \"success\",\n      \"attempts\": 1,\n      \"value\": {\n        \"id\": \"a\",\n        \"title\": \"Local source a\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    },\n    \"b\": {\n      \"id\": \"b\",\n      \"status\": \"success\",\n      \"attempts\": 1,\n      \"value\": {\n        \"id\": \"b\",\n        \"title\": \"Local source b\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    },\n    \"c\": {\n      \"id\": \"c\",\n      \"status\": \"error\",\n      \"attempts\": 1,\n      \"value\": null,\n      \"error\": \"client_http\"\n    },\n    \"d\": {\n      \"id\": \"d\",\n      \"status\": \"timeout\",\n      \"attempts\": 1,\n      \"value\": null,\n      \"error\": \"timeout\"\n    },\n    \"e\": {\n      \"id\": \"e\",\n      \"status\": \"success\",\n      \"attempts\": 2,\n      \"value\": {\n        \"id\": \"e\",\n        \"title\": \"Local source e\",\n        \"tags\": [\n          \"fixture\"\n        ],\n        \"url\": null\n      },\n      \"error\": null\n    }\n  },\n  \"completion_order\": [\n    \"b\",\n    \"c\",\n    \"e\",\n    \"d\",\n    \"a\"\n  ],\n  \"peak_active\": 3\n}"
    },
    {
      "id": "step:73",
      "kind": "setup",
      "title": "Reject invalid capacity at the command line",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked async-lookup --limit 0",
      "output": "usage: async-lookup [-h] [--limit LIMIT]\nasync-lookup: error: limit must be an integer from 1 to 32\nExit 2"
    },
    {
      "id": "step:74",
      "kind": "setup",
      "title": "Run the complete asynchronous test suite",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "......................... [100%]\n25 passed (duration varies)"
    },
    {
      "id": "step:75",
      "kind": "setup",
      "title": "Inspect finished source files",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "find src/async_lookup -maxdepth 1 -type f",
      "output": "Expected (order may vary):\nsrc/async_lookup/__init__.py\nsrc/async_lookup/batch.py\nsrc/async_lookup/fixture.py\nsrc/async_lookup/cli.py"
    },
    {
      "id": "step:76",
      "kind": "result",
      "title": "Your finished asynchronous lookup batch",
      "path": null,
      "blockId": null,
      "phase": "07 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:77",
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
      "to": "src/async_lookup/batch.py#block3",
      "evidence": "BatchReport maps IDs to Result.",
      "from": "src/async_lookup/batch.py#block4"
    },
    {
      "to": "src/async_lookup/batch.py#block7",
      "evidence": "run_batch calls validate before constructing the semaphore.",
      "from": "src/async_lookup/batch.py#block8"
    },
    {
      "to": "src/async_lookup/batch.py#block8",
      "evidence": "Worker acquires the shared slots semaphore.",
      "from": "src/async_lookup/batch.py#block9"
    },
    {
      "to": "src/async_lookup/batch.py#block3",
      "evidence": "Successful and rejected records construct Result.",
      "from": "src/async_lookup/batch.py#block10"
    },
    {
      "to": "src/async_lookup/batch.py#block1",
      "evidence": "Worker catches the imported ClientError and checks category.",
      "from": "src/async_lookup/batch.py#block11"
    },
    {
      "to": "src/async_lookup/batch.py#block9",
      "evidence": "Worker finally decrements the active counter.",
      "from": "src/async_lookup/batch.py#block12"
    },
    {
      "to": "src/async_lookup/batch.py#block9",
      "evidence": "tracked awaits worker and records its ID.",
      "from": "src/async_lookup/batch.py#block13"
    },
    {
      "to": "src/async_lookup/batch.py#block13",
      "evidence": "create_task schedules tracked for every job.",
      "from": "src/async_lookup/batch.py#block14"
    },
    {
      "to": "src/async_lookup/batch.py#block14",
      "evidence": "finally cancels and gathers the scheduled tasks.",
      "from": "src/async_lookup/batch.py#block15"
    },
    {
      "to": "src/async_lookup/batch.py#block2",
      "evidence": "Fixture accepts Lookup and reads delay and scenario.",
      "from": "src/async_lookup/fixture.py#block2"
    },
    {
      "to": "src/async_lookup/batch.py#block2",
      "evidence": "example_jobs constructs five Lookup instances.",
      "from": "src/async_lookup/fixture.py#block3"
    },
    {
      "to": "src/async_lookup/batch.py#block8",
      "evidence": "CLI uses asyncio.run with run_batch.",
      "from": "src/async_lookup/cli.py#block5"
    },
    {
      "to": "src/async_lookup/fixture.py#block3",
      "evidence": "CLI calls example_jobs().",
      "from": "src/async_lookup/cli.py#block5"
    },
    {
      "to": "src/async_lookup/fixture.py#block2",
      "evidence": "CLI injects fixture_lookup.",
      "from": "src/async_lookup/cli.py#block5"
    },
    {
      "to": "src/async_lookup/batch.py#block15",
      "evidence": "Test cancels parent then asserts no child tasks remain.",
      "from": "tests/test_batch.py#block19"
    },
    {
      "to": "src/async_lookup/batch.py#block9",
      "evidence": "Test measures active lookup peak independently.",
      "from": "tests/test_batch.py#block9"
    },
    {
      "to": "src/async_lookup/batch.py#block12",
      "evidence": "Test observes cleanup after timeout.",
      "from": "tests/test_batch.py#block15"
    },
    {
      "to": "src/async_lookup/batch.py#block13",
      "evidence": "Controlled test checks recorded actual finish order.",
      "from": "tests/test_batch.py#block6"
    },
    {
      "to": "src/async_lookup/batch.py#block11",
      "evidence": "Test checks two attempted operations and retained transient error.",
      "from": "tests/test_batch.py#block10"
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
