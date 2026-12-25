window.MINI_REPLAY_DATA = {
  "revision": "ai-d02-m07-chunk-size-benchmark-1",
  "palette": {
    "Set up the benchmark package": "#65c9a8",
    "Define frozen questions and hit rate": "#efb675",
    "Respect the encoder token limit": "#8aa9ef",
    "Build the controlled experiment": "#d2a1e6",
    "Expose the benchmark command": "#a3d5ef",
    "Verify metric and window behavior": "#fa8d7d",
    "Run the actual corpus benchmark": "#77c7b8",
    "Final output": "#ffab86",
    "Learning review": "#ffab86"
  },
  "descriptions": {
    "Set up the benchmark package": "Set up the benchmark package",
    "Define frozen questions and hit rate": "Define frozen questions and hit rate",
    "Respect the encoder token limit": "Respect the encoder token limit",
    "Build the controlled experiment": "Build the controlled experiment",
    "Expose the benchmark command": "Expose the benchmark command",
    "Verify metric and window behavior": "Verify metric and window behavior",
    "Run the actual corpus benchmark": "Run the actual corpus benchmark",
    "Final output": "Final output",
    "Learning review": "Learning review"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Metrics": "#efb675",
    "Encoding": "#8aa9ef",
    "Experiment": "#a3d5ef",
    "Application": "#83cbb3",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Pinned packages",
    "Metrics": "Gold question and Boolean hit-rate metric",
    "Encoding": "Model window policy",
    "Experiment": "Controlled actual corpus evaluation",
    "Application": "CLI and output report",
    "Testing": "Independent metric, window and fixture checks"
  },
  "manifest": {
    ".gitignore": {
      "primary": "Set up the benchmark package",
      "layer": "Configuration",
      "blocks": [
        {
          "id": ".gitignore#block1",
          "name": "Exclude unrelated generated files",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Set up the benchmark package",
          "kind": "method",
          "comment": "Exclude unrelated generated files"
        }
      ]
    },
    "pyproject.toml": {
      "primary": "Set up the benchmark package",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Describe the benchmark package and its direct dependency",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Set up the benchmark package",
          "kind": "configuration",
          "comment": "Describe the benchmark package and its direct dependency"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Register the benchmark command",
          "start": 11,
          "end": 15,
          "highlight": [
            [
              11,
              15
            ]
          ],
          "domain": "Set up the benchmark package",
          "kind": "configuration",
          "comment": "Register the benchmark command"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Map actual sibling package sources",
          "start": 17,
          "end": 23,
          "highlight": [
            [
              17,
              23
            ]
          ],
          "domain": "Set up the benchmark package",
          "kind": "configuration",
          "comment": "Map actual sibling package sources"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Pin the independent test runner",
          "start": 25,
          "end": 26,
          "highlight": [
            [
              25,
              26
            ]
          ],
          "domain": "Set up the benchmark package",
          "kind": "configuration",
          "comment": "Pin the independent test runner"
        }
      ]
    },
    "src/chunk_size_benchmark/__init__.py": {
      "primary": "Set up the benchmark package",
      "layer": "Experiment",
      "blocks": [
        {
          "id": "src/chunk_size_benchmark/__init__.py#block1",
          "name": "Declare the benchmark purpose",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Set up the benchmark package",
          "kind": "method",
          "comment": "Declare the benchmark purpose"
        }
      ]
    },
    "src/chunk_size_benchmark/metrics.py": {
      "primary": "Define frozen questions and hit rate",
      "layer": "Metrics",
      "blocks": [
        {
          "id": "src/chunk_size_benchmark/metrics.py#block1",
          "name": "Define the immutable gold question record",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Define frozen questions and hit rate",
          "kind": "type",
          "comment": "Define the immutable gold question record"
        },
        {
          "id": "src/chunk_size_benchmark/metrics.py#block2",
          "name": "Compute a Boolean page hit at k",
          "start": 12,
          "end": 15,
          "highlight": [
            [
              12,
              15
            ]
          ],
          "domain": "Define frozen questions and hit rate",
          "kind": "method",
          "comment": "Compute a Boolean page hit at k"
        },
        {
          "id": "src/chunk_size_benchmark/metrics.py#block3",
          "name": "Calculate Hit Rate with the frozen denominator",
          "start": 18,
          "end": 23,
          "highlight": [
            [
              18,
              23
            ]
          ],
          "domain": "Define frozen questions and hit rate",
          "kind": "method",
          "comment": "Calculate Hit Rate with the frozen denominator"
        },
        {
          "id": "src/chunk_size_benchmark/metrics.py#block4",
          "name": "Find all measured winning chunk sizes",
          "start": 26,
          "end": 30,
          "highlight": [
            [
              26,
              30
            ]
          ],
          "domain": "Define frozen questions and hit rate",
          "kind": "method",
          "comment": "Find all measured winning chunk sizes"
        }
      ]
    },
    "src/chunk_size_benchmark/window.py": {
      "primary": "Respect the encoder token limit",
      "layer": "Encoding",
      "blocks": [
        {
          "id": "src/chunk_size_benchmark/window.py#block1",
          "name": "Reuse the actual BGE model and name the window policy",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Respect the encoder token limit",
          "kind": "method",
          "comment": "Reuse the actual BGE model and name the window policy"
        },
        {
          "id": "src/chunk_size_benchmark/window.py#block2",
          "name": "Measure the actual model token length",
          "start": 12,
          "end": 18,
          "highlight": [
            [
              12,
              18
            ]
          ],
          "domain": "Respect the encoder token limit",
          "kind": "method",
          "comment": "Measure the actual model token length"
        },
        {
          "id": "src/chunk_size_benchmark/window.py#block3",
          "name": "Choose and verify a safe character boundary",
          "start": 19,
          "end": 25,
          "highlight": [
            [
              19,
              25
            ]
          ],
          "domain": "Respect the encoder token limit",
          "kind": "method",
          "comment": "Choose and verify a safe character boundary"
        },
        {
          "id": "src/chunk_size_benchmark/window.py#block4",
          "name": "Preserve every remaining character of the chunk",
          "start": 26,
          "end": 31,
          "highlight": [
            [
              26,
              31
            ]
          ],
          "domain": "Respect the encoder token limit",
          "kind": "method",
          "comment": "Preserve every remaining character of the chunk"
        },
        {
          "id": "src/chunk_size_benchmark/window.py#block5",
          "name": "Verify complete text coverage and model-safe lengths",
          "start": 32,
          "end": 36,
          "highlight": [
            [
              32,
              36
            ]
          ],
          "domain": "Respect the encoder token limit",
          "kind": "method",
          "comment": "Verify complete text coverage and model-safe lengths"
        },
        {
          "id": "src/chunk_size_benchmark/window.py#block6",
          "name": "Introduce a separate model identity for pooled chunks",
          "start": 39,
          "end": 43,
          "highlight": [
            [
              39,
              43
            ]
          ],
          "domain": "Respect the encoder token limit",
          "kind": "method",
          "comment": "Introduce a separate model identity for pooled chunks"
        },
        {
          "id": "src/chunk_size_benchmark/window.py#block7",
          "name": "Reuse one cached vector per unchanged question",
          "start": 45,
          "end": 49,
          "highlight": [
            [
              45,
              49
            ]
          ],
          "domain": "Respect the encoder token limit",
          "kind": "method",
          "comment": "Reuse one cached vector per unchanged question"
        },
        {
          "id": "src/chunk_size_benchmark/window.py#block8",
          "name": "Encode every model-safe window of a document chunk",
          "start": 50,
          "end": 54,
          "highlight": [
            [
              50,
              54
            ]
          ],
          "domain": "Respect the encoder token limit",
          "kind": "method",
          "comment": "Encode every model-safe window of a document chunk"
        },
        {
          "id": "src/chunk_size_benchmark/window.py#block9",
          "name": "Pool window embeddings into one normalized chunk vector",
          "start": 55,
          "end": 57,
          "highlight": [
            [
              55,
              57
            ]
          ],
          "domain": "Respect the encoder token limit",
          "kind": "method",
          "comment": "Pool window embeddings into one normalized chunk vector"
        }
      ]
    },
    "src/chunk_size_benchmark/benchmark.py": {
      "primary": "Build the controlled experiment",
      "layer": "Experiment",
      "blocks": [
        {
          "id": "src/chunk_size_benchmark/benchmark.py#block1",
          "name": "Import hash, JSON and temporary storage tools",
          "start": 1,
          "end": 4,
          "highlight": [
            [
              1,
              4
            ]
          ],
          "domain": "Build the controlled experiment",
          "kind": "method",
          "comment": "Import hash, JSON and temporary storage tools"
        },
        {
          "id": "src/chunk_size_benchmark/benchmark.py#block2",
          "name": "Import the real upstream corpus and retrieval APIs",
          "start": 6,
          "end": 12,
          "highlight": [
            [
              6,
              12
            ]
          ],
          "domain": "Build the controlled experiment",
          "kind": "method",
          "comment": "Import the real upstream corpus and retrieval APIs"
        },
        {
          "id": "src/chunk_size_benchmark/benchmark.py#block3",
          "name": "Set a single retrieval cutoff for every trial",
          "start": 14,
          "end": 16,
          "highlight": [
            [
              14,
              16
            ]
          ],
          "domain": "Build the controlled experiment",
          "kind": "method",
          "comment": "Set a single retrieval cutoff for every trial"
        },
        {
          "id": "src/chunk_size_benchmark/benchmark.py#block4",
          "name": "Validate and ingest the frozen corpus once",
          "start": 19,
          "end": 25,
          "highlight": [
            [
              19,
              25
            ]
          ],
          "domain": "Build the controlled experiment",
          "kind": "method",
          "comment": "Validate and ingest the frozen corpus once"
        },
        {
          "id": "src/chunk_size_benchmark/benchmark.py#block5",
          "name": "Freeze twenty single-page queries and input fingerprints",
          "start": 26,
          "end": 33,
          "highlight": [
            [
              26,
              33
            ]
          ],
          "domain": "Build the controlled experiment",
          "kind": "method",
          "comment": "Freeze twenty single-page queries and input fingerprints"
        },
        {
          "id": "src/chunk_size_benchmark/benchmark.py#block6",
          "name": "Search each trial using the identical query vectors",
          "start": 36,
          "end": 42,
          "highlight": [
            [
              36,
              42
            ]
          ],
          "domain": "Build the controlled experiment",
          "kind": "method",
          "comment": "Search each trial using the identical query vectors"
        },
        {
          "id": "src/chunk_size_benchmark/benchmark.py#block7",
          "name": "Record one hit and each returned evidence reference",
          "start": 43,
          "end": 47,
          "highlight": [
            [
              43,
              47
            ]
          ],
          "domain": "Build the controlled experiment",
          "kind": "method",
          "comment": "Record one hit and each returned evidence reference"
        },
        {
          "id": "src/chunk_size_benchmark/benchmark.py#block8",
          "name": "Precompute query embeddings and the common model contract",
          "start": 50,
          "end": 55,
          "highlight": [
            [
              50,
              55
            ]
          ],
          "domain": "Build the controlled experiment",
          "kind": "method",
          "comment": "Precompute query embeddings and the common model contract"
        },
        {
          "id": "src/chunk_size_benchmark/benchmark.py#block9",
          "name": "Create each chunk configuration with the same source pages",
          "start": 56,
          "end": 62,
          "highlight": [
            [
              56,
              62
            ]
          ],
          "domain": "Build the controlled experiment",
          "kind": "method",
          "comment": "Create each chunk configuration with the same source pages"
        },
        {
          "id": "src/chunk_size_benchmark/benchmark.py#block10",
          "name": "Store the trial in a fresh real Qdrant index",
          "start": 63,
          "end": 68,
          "highlight": [
            [
              63,
              68
            ]
          ],
          "domain": "Build the controlled experiment",
          "kind": "method",
          "comment": "Store the trial in a fresh real Qdrant index"
        },
        {
          "id": "src/chunk_size_benchmark/benchmark.py#block11",
          "name": "Validate the point count and run all frozen queries",
          "start": 69,
          "end": 73,
          "highlight": [
            [
              69,
              73
            ]
          ],
          "domain": "Build the controlled experiment",
          "kind": "method",
          "comment": "Validate the point count and run all frozen queries"
        },
        {
          "id": "src/chunk_size_benchmark/benchmark.py#block12",
          "name": "Aggregate the trial’s measured Hit Rate@5",
          "start": 74,
          "end": 80,
          "highlight": [
            [
              74,
              80
            ]
          ],
          "domain": "Build the controlled experiment",
          "kind": "method",
          "comment": "Aggregate the trial’s measured Hit Rate@5"
        },
        {
          "id": "src/chunk_size_benchmark/benchmark.py#block13",
          "name": "Choose the measured winner and save experiment identity",
          "start": 81,
          "end": 85,
          "highlight": [
            [
              81,
              85
            ]
          ],
          "domain": "Build the controlled experiment",
          "kind": "method",
          "comment": "Choose the measured winner and save experiment identity"
        }
      ]
    },
    "src/chunk_size_benchmark/cli.py": {
      "primary": "Expose the benchmark command",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/chunk_size_benchmark/cli.py#block1",
          "name": "Import CLI and actual benchmark functions",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Expose the benchmark command",
          "kind": "method",
          "comment": "Import CLI and actual benchmark functions"
        },
        {
          "id": "src/chunk_size_benchmark/cli.py#block2",
          "name": "Require explicit corpus, model and output locations",
          "start": 12,
          "end": 17,
          "highlight": [
            [
              12,
              17
            ]
          ],
          "domain": "Expose the benchmark command",
          "kind": "method",
          "comment": "Require explicit corpus, model and output locations"
        },
        {
          "id": "src/chunk_size_benchmark/cli.py#block3",
          "name": "Validate input paths and execute the full experiment",
          "start": 18,
          "end": 24,
          "highlight": [
            [
              18,
              24
            ]
          ],
          "domain": "Expose the benchmark command",
          "kind": "method",
          "comment": "Validate input paths and execute the full experiment"
        },
        {
          "id": "src/chunk_size_benchmark/cli.py#block4",
          "name": "Write every observation and print a compact summary",
          "start": 25,
          "end": 31,
          "highlight": [
            [
              25,
              31
            ]
          ],
          "domain": "Expose the benchmark command",
          "kind": "method",
          "comment": "Write every observation and print a compact summary"
        },
        {
          "id": "src/chunk_size_benchmark/cli.py#block5",
          "name": "Report failures and finish the console command",
          "start": 32,
          "end": 39,
          "highlight": [
            [
              32,
              39
            ]
          ],
          "domain": "Expose the benchmark command",
          "kind": "method",
          "comment": "Report failures and finish the console command"
        }
      ]
    },
    "tests/test_benchmark.py": {
      "primary": "Verify metric and window behavior",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_benchmark.py#block1",
          "name": "Import metric, window and real benchmark test interfaces",
          "start": 1,
          "end": 10,
          "highlight": [
            [
              1,
              10
            ]
          ],
          "domain": "Verify metric and window behavior",
          "kind": "method",
          "comment": "Import metric, window and real benchmark test interfaces"
        },
        {
          "id": "tests/test_benchmark.py#block2",
          "name": "Define a deterministic tokenizer for limit checks",
          "start": 13,
          "end": 16,
          "highlight": [
            [
              13,
              16
            ]
          ],
          "domain": "Verify metric and window behavior",
          "kind": "method",
          "comment": "Define a deterministic tokenizer for limit checks"
        },
        {
          "id": "tests/test_benchmark.py#block3",
          "name": "Define a predictable geometry encoder for the fixture",
          "start": 19,
          "end": 27,
          "highlight": [
            [
              19,
              27
            ]
          ],
          "domain": "Verify metric and window behavior",
          "kind": "method",
          "comment": "Define a predictable geometry encoder for the fixture"
        },
        {
          "id": "tests/test_benchmark.py#block4",
          "name": "Check an exact file-page match within the cutoff",
          "start": 30,
          "end": 34,
          "highlight": [
            [
              30,
              34
            ]
          ],
          "domain": "Verify metric and window behavior",
          "kind": "method",
          "comment": "Check an exact file-page match within the cutoff"
        },
        {
          "id": "tests/test_benchmark.py#block5",
          "name": "Prove the sixth-ranked gold page is a miss",
          "start": 37,
          "end": 40,
          "highlight": [
            [
              37,
              40
            ]
          ],
          "domain": "Verify metric and window behavior",
          "kind": "method",
          "comment": "Prove the sixth-ranked gold page is a miss"
        },
        {
          "id": "tests/test_benchmark.py#block6",
          "name": "Count duplicated gold chunks once per question",
          "start": 43,
          "end": 45,
          "highlight": [
            [
              43,
              45
            ]
          ],
          "domain": "Verify metric and window behavior",
          "kind": "method",
          "comment": "Count duplicated gold chunks once per question"
        },
        {
          "id": "tests/test_benchmark.py#block7",
          "name": "Reject invalid cutoff values",
          "start": 48,
          "end": 51,
          "highlight": [
            [
              48,
              51
            ]
          ],
          "domain": "Verify metric and window behavior",
          "kind": "method",
          "comment": "Reject invalid cutoff values"
        },
        {
          "id": "tests/test_benchmark.py#block8",
          "name": "Reject incomplete, extra and invalid outcome sets",
          "start": 54,
          "end": 60,
          "highlight": [
            [
              54,
              60
            ]
          ],
          "domain": "Verify metric and window behavior",
          "kind": "method",
          "comment": "Reject incomplete, extra and invalid outcome sets"
        },
        {
          "id": "tests/test_benchmark.py#block9",
          "name": "Verify unique winners, ties and empty retrieval misses",
          "start": 63,
          "end": 69,
          "highlight": [
            [
              63,
              69
            ]
          ],
          "domain": "Verify metric and window behavior",
          "kind": "method",
          "comment": "Verify unique winners, ties and empty retrieval misses"
        },
        {
          "id": "tests/test_benchmark.py#block10",
          "name": "Reassemble a long passage and check every model window",
          "start": 72,
          "end": 76,
          "highlight": [
            [
              72,
              76
            ]
          ],
          "domain": "Verify metric and window behavior",
          "kind": "method",
          "comment": "Reassemble a long passage and check every model window"
        },
        {
          "id": "tests/test_benchmark.py#block11",
          "name": "Check short single-window passages and reject blank input",
          "start": 79,
          "end": 82,
          "highlight": [
            [
              79,
              82
            ]
          ],
          "domain": "Verify metric and window behavior",
          "kind": "method",
          "comment": "Check short single-window passages and reject blank input"
        },
        {
          "id": "tests/test_benchmark.py#block12",
          "name": "Verify pooled and query vectors use the same policy identity",
          "start": 85,
          "end": 92,
          "highlight": [
            [
              85,
              92
            ]
          ],
          "domain": "Verify metric and window behavior",
          "kind": "method",
          "comment": "Verify pooled and query vectors use the same policy identity"
        },
        {
          "id": "tests/test_benchmark.py#block13",
          "name": "Run three real Qdrant fixture indexes with identical inputs",
          "start": 95,
          "end": 102,
          "highlight": [
            [
              95,
              102
            ]
          ],
          "domain": "Verify metric and window behavior",
          "kind": "method",
          "comment": "Run three real Qdrant fixture indexes with identical inputs"
        },
        {
          "id": "tests/test_benchmark.py#block14",
          "name": "Verify each fixture trial stored and retrieved the expected page",
          "start": 103,
          "end": 106,
          "highlight": [
            [
              103,
              106
            ]
          ],
          "domain": "Verify metric and window behavior",
          "kind": "method",
          "comment": "Verify each fixture trial stored and retrieved the expected page"
        }
      ]
    }
  },
  "phases": [
    {
      "name": "01 · Set up the benchmark package",
      "ids": [
        ".gitignore#block1",
        "pyproject.toml#block1",
        "pyproject.toml#block2",
        "pyproject.toml#block3",
        "pyproject.toml#block4",
        "src/chunk_size_benchmark/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Define frozen questions and hit rate",
      "ids": [
        "src/chunk_size_benchmark/metrics.py#block1",
        "src/chunk_size_benchmark/metrics.py#block2",
        "src/chunk_size_benchmark/metrics.py#block3",
        "src/chunk_size_benchmark/metrics.py#block4"
      ]
    },
    {
      "name": "03 · Respect the encoder token limit",
      "ids": [
        "src/chunk_size_benchmark/window.py#block1",
        "src/chunk_size_benchmark/window.py#block2",
        "src/chunk_size_benchmark/window.py#block3",
        "src/chunk_size_benchmark/window.py#block4",
        "src/chunk_size_benchmark/window.py#block5",
        "src/chunk_size_benchmark/window.py#block6",
        "src/chunk_size_benchmark/window.py#block7",
        "src/chunk_size_benchmark/window.py#block8",
        "src/chunk_size_benchmark/window.py#block9"
      ]
    },
    {
      "name": "04 · Build the controlled experiment",
      "ids": [
        "src/chunk_size_benchmark/benchmark.py#block1",
        "src/chunk_size_benchmark/benchmark.py#block2",
        "src/chunk_size_benchmark/benchmark.py#block3",
        "src/chunk_size_benchmark/benchmark.py#block4",
        "src/chunk_size_benchmark/benchmark.py#block5",
        "src/chunk_size_benchmark/benchmark.py#block6",
        "src/chunk_size_benchmark/benchmark.py#block7",
        "src/chunk_size_benchmark/benchmark.py#block8",
        "src/chunk_size_benchmark/benchmark.py#block9",
        "src/chunk_size_benchmark/benchmark.py#block10",
        "src/chunk_size_benchmark/benchmark.py#block11",
        "src/chunk_size_benchmark/benchmark.py#block12",
        "src/chunk_size_benchmark/benchmark.py#block13"
      ]
    },
    {
      "name": "05 · Expose the benchmark command",
      "ids": [
        "src/chunk_size_benchmark/cli.py#block1",
        "src/chunk_size_benchmark/cli.py#block2",
        "src/chunk_size_benchmark/cli.py#block3",
        "src/chunk_size_benchmark/cli.py#block4",
        "src/chunk_size_benchmark/cli.py#block5"
      ]
    },
    {
      "name": "06 · Verify metric and window behavior",
      "ids": [
        "tests/test_benchmark.py#block1",
        "tests/test_benchmark.py#block2",
        "tests/test_benchmark.py#block3",
        "tests/test_benchmark.py#block4",
        "tests/test_benchmark.py#block5",
        "tests/test_benchmark.py#block6",
        "tests/test_benchmark.py#block7",
        "tests/test_benchmark.py#block8",
        "tests/test_benchmark.py#block9",
        "tests/test_benchmark.py#block10",
        "tests/test_benchmark.py#block11",
        "tests/test_benchmark.py#block12",
        "tests/test_benchmark.py#block13",
        "tests/test_benchmark.py#block14"
      ]
    },
    {
      "name": "07 · Run the actual corpus benchmark",
      "ids": []
    },
    {
      "name": "08 · Final output",
      "ids": []
    },
    {
      "name": "09 · Learning review",
      "ids": []
    }
  ],
  "sections": [
    [
      "Build",
      [
        "Set up the benchmark package",
        "Define frozen questions and hit rate",
        "Respect the encoder token limit",
        "Build the controlled experiment",
        "Expose the benchmark command"
      ]
    ],
    [
      "Verify and measure",
      [
        "Verify metric and window behavior",
        "Run the actual corpus benchmark"
      ]
    ]
  ],
  "events": [
    {
      "id": "step:1",
      "kind": "setup",
      "title": "Locate the Mini-Projects checkout",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the benchmark package",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: Mini-Projects checkout."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create the benchmark project",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the benchmark package",
      "snapshot": null,
      "command": "mkdir -p ai-d02-m07-chunk-size-benchmark/project",
      "output": "Expected: directory created."
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the benchmark project",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the benchmark package",
      "snapshot": null,
      "command": "cd ai-d02-m07-chunk-size-benchmark/project",
      "output": "Expected: in the project directory."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Confirm Python",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the benchmark package",
      "snapshot": null,
      "command": "python --version",
      "output": "Observed: Python 3.12.16."
    },
    {
      "id": "step:5",
      "kind": "setup",
      "title": "Confirm uv",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the benchmark package",
      "snapshot": null,
      "command": "uv --version",
      "output": "Observed: uv 0.13.15."
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Create src/chunk_size_benchmark",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the benchmark package",
      "snapshot": null,
      "command": "mkdir -p src/chunk_size_benchmark",
      "output": "Expected: directory created."
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create tests",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the benchmark package",
      "snapshot": null,
      "command": "mkdir -p tests",
      "output": "Expected: directory created."
    },
    {
      "id": "step:8",
      "kind": "setup",
      "title": "Create results",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the benchmark package",
      "snapshot": null,
      "command": "mkdir -p results",
      "output": "Expected: directory created."
    },
    {
      "id": "file:.gitignore",
      "kind": "file",
      "title": "Create .gitignore",
      "path": ".gitignore",
      "blockId": null,
      "phase": "01 · Set up the benchmark package",
      "snapshot": "",
      "command": "touch .gitignore",
      "output": "Expected: empty .gitignore created."
    },
    {
      "id": "step:10",
      "kind": "block",
      "title": "Exclude unrelated generated files",
      "path": ".gitignore",
      "blockId": ".gitignore#block1",
      "phase": "01 · Set up the benchmark package",
      "snapshot": "__pycache__/\n.venv/\n.pytest_cache/\n*.egg-info/\nbenchmark.json\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:pyproject.toml",
      "kind": "file",
      "title": "Create pyproject.toml",
      "path": "pyproject.toml",
      "blockId": null,
      "phase": "01 · Set up the benchmark package",
      "snapshot": "",
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created."
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Describe the benchmark package and its direct dependency",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block1",
      "phase": "01 · Set up the benchmark package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"chunk-size-benchmark\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"dense-vector-retriever==0.1.0\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Register the benchmark command",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Set up the benchmark package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"chunk-size-benchmark\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"dense-vector-retriever==0.1.0\"]\n\n[project.scripts]\nchunk-benchmark = \"chunk_size_benchmark.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:14",
      "kind": "block",
      "title": "Map actual sibling package sources",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Set up the benchmark package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"chunk-size-benchmark\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"dense-vector-retriever==0.1.0\"]\n\n[project.scripts]\nchunk-benchmark = \"chunk_size_benchmark.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\ndense-vector-retriever = { path = \"../../ai-d02-m06-dense-vector-retriever/project\", editable = true }\nqdrant-document-index = { path = \"../../ai-d02-m05-persistent-qdrant-index/project\", editable = true }\nlocal-text-embedding = { path = \"../../ai-d02-m04-local-text-embedding/project\", editable = true }\ndocument-chunker = { path = \"../../ai-d02-m03-token-based-document-chunker/project\", editable = true }\npage-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:15",
      "kind": "block",
      "title": "Pin the independent test runner",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Set up the benchmark package",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"chunk-size-benchmark\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"dense-vector-retriever==0.1.0\"]\n\n[project.scripts]\nchunk-benchmark = \"chunk_size_benchmark.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\ndense-vector-retriever = { path = \"../../ai-d02-m06-dense-vector-retriever/project\", editable = true }\nqdrant-document-index = { path = \"../../ai-d02-m05-persistent-qdrant-index/project\", editable = true }\nlocal-text-embedding = { path = \"../../ai-d02-m04-local-text-embedding/project\", editable = true }\ndocument-chunker = { path = \"../../ai-d02-m03-token-based-document-chunker/project\", editable = true }\npage-aware-ingestion = { path = \"../../ai-d02-m02-page-aware-pdf-ingestion/project\", editable = true }\ncorpus-benchmark = { path = \"../../ai-d02-m01-document-corpus/project\", editable = true }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:16",
      "kind": "setup",
      "title": "Inspect the saved package configuration",
      "path": null,
      "blockId": null,
      "phase": "01 · Set up the benchmark package",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "Expected: distribution, entry point, six package mappings and pytest."
    },
    {
      "id": "file:src/chunk_size_benchmark/__init__.py",
      "kind": "file",
      "title": "Create src/chunk_size_benchmark/__init__.py",
      "path": "src/chunk_size_benchmark/__init__.py",
      "blockId": null,
      "phase": "01 · Set up the benchmark package",
      "snapshot": "",
      "command": "touch src/chunk_size_benchmark/__init__.py",
      "output": "Expected: empty src/chunk_size_benchmark/__init__.py created."
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Declare the benchmark purpose",
      "path": "src/chunk_size_benchmark/__init__.py",
      "blockId": "src/chunk_size_benchmark/__init__.py#block1",
      "phase": "01 · Set up the benchmark package",
      "snapshot": "\"\"\"Controlled retrieval experiment over frozen document questions.\"\"\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/chunk_size_benchmark/metrics.py",
      "kind": "file",
      "title": "Create src/chunk_size_benchmark/metrics.py",
      "path": "src/chunk_size_benchmark/metrics.py",
      "blockId": null,
      "phase": "02 · Define frozen questions and hit rate",
      "snapshot": "",
      "command": "touch src/chunk_size_benchmark/metrics.py",
      "output": "Expected: empty src/chunk_size_benchmark/metrics.py created."
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Define the immutable gold question record",
      "path": "src/chunk_size_benchmark/metrics.py",
      "blockId": "src/chunk_size_benchmark/metrics.py#block1",
      "phase": "02 · Define frozen questions and hit rate",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass GoldQuestion:\n    id: str\n    question: str\n    file: str\n    page: int\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Compute a Boolean page hit at k",
      "path": "src/chunk_size_benchmark/metrics.py",
      "blockId": "src/chunk_size_benchmark/metrics.py#block2",
      "phase": "02 · Define frozen questions and hit rate",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass GoldQuestion:\n    id: str\n    question: str\n    file: str\n    page: int\n\n\ndef hit_at_k(gold: tuple[str, int], ranked: list[tuple[str, int]], k: int) -> bool:\n    if type(k) is not int or k < 1:\n        raise ValueError(\"k must be a positive integer.\")\n    return gold in ranked[:k]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Calculate Hit Rate with the frozen denominator",
      "path": "src/chunk_size_benchmark/metrics.py",
      "blockId": "src/chunk_size_benchmark/metrics.py#block3",
      "phase": "02 · Define frozen questions and hit rate",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass GoldQuestion:\n    id: str\n    question: str\n    file: str\n    page: int\n\n\ndef hit_at_k(gold: tuple[str, int], ranked: list[tuple[str, int]], k: int) -> bool:\n    if type(k) is not int or k < 1:\n        raise ValueError(\"k must be a positive integer.\")\n    return gold in ranked[:k]\n\n\ndef hit_rate(expected: set[str], outcomes: dict[str, bool]) -> float:\n    if not expected or set(outcomes) != expected:\n        raise ValueError(\"Outcomes must match the nonempty frozen ID set.\")\n    if any(type(value) is not bool for value in outcomes.values()):\n        raise ValueError(\"Outcomes must be Boolean page hits.\")\n    return sum(outcomes.values()) / len(expected)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Find all measured winning chunk sizes",
      "path": "src/chunk_size_benchmark/metrics.py",
      "blockId": "src/chunk_size_benchmark/metrics.py#block4",
      "phase": "02 · Define frozen questions and hit rate",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass GoldQuestion:\n    id: str\n    question: str\n    file: str\n    page: int\n\n\ndef hit_at_k(gold: tuple[str, int], ranked: list[tuple[str, int]], k: int) -> bool:\n    if type(k) is not int or k < 1:\n        raise ValueError(\"k must be a positive integer.\")\n    return gold in ranked[:k]\n\n\ndef hit_rate(expected: set[str], outcomes: dict[str, bool]) -> float:\n    if not expected or set(outcomes) != expected:\n        raise ValueError(\"Outcomes must match the nonempty frozen ID set.\")\n    if any(type(value) is not bool for value in outcomes.values()):\n        raise ValueError(\"Outcomes must be Boolean page hits.\")\n    return sum(outcomes.values()) / len(expected)\n\n\ndef winners(hit_counts: dict[int, int]) -> list[int]:\n    if not hit_counts or any(type(n) is not int or n < 0 for n in hit_counts.values()):\n        raise ValueError(\"Expected nonnegative integer hit counts.\")\n    best = max(hit_counts.values())\n    return sorted(size for size, count in hit_counts.items() if count == best)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/chunk_size_benchmark/window.py",
      "kind": "file",
      "title": "Create src/chunk_size_benchmark/window.py",
      "path": "src/chunk_size_benchmark/window.py",
      "blockId": null,
      "phase": "03 · Respect the encoder token limit",
      "snapshot": "",
      "command": "touch src/chunk_size_benchmark/window.py",
      "output": "Expected: empty src/chunk_size_benchmark/window.py created."
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Reuse the actual BGE model and name the window policy",
      "path": "src/chunk_size_benchmark/window.py",
      "blockId": "src/chunk_size_benchmark/window.py#block1",
      "phase": "03 · Respect the encoder token limit",
      "snapshot": "import math\nfrom functools import lru_cache\n\nfrom local_text_embedding.bge import BgeEncoder, MAX_TOKENS\nfrom local_text_embedding.records import Embedding\nfrom local_text_embedding.similarity import unit\n\nWINDOW_CONTENT = 480\nPOLICY = \"nonoverlap-window480-unit-mean-v1\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Measure the actual model token length",
      "path": "src/chunk_size_benchmark/window.py",
      "blockId": "src/chunk_size_benchmark/window.py#block2",
      "phase": "03 · Respect the encoder token limit",
      "snapshot": "import math\nfrom functools import lru_cache\n\nfrom local_text_embedding.bge import BgeEncoder, MAX_TOKENS\nfrom local_text_embedding.records import Embedding\nfrom local_text_embedding.similarity import unit\n\nWINDOW_CONTENT = 480\nPOLICY = \"nonoverlap-window480-unit-mean-v1\"\n\n\ndef windows(text: str, tokenizer) -> list[str]:\n    if not text.strip():\n        raise ValueError(\"Passage must not be empty.\")\n    parts = []\n    remaining = text\n    while len(tokenizer.encode(remaining).ids) > MAX_TOKENS:\n        content = tokenizer.encode(remaining, add_special_tokens=False)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Choose and verify a safe character boundary",
      "path": "src/chunk_size_benchmark/window.py",
      "blockId": "src/chunk_size_benchmark/window.py#block3",
      "phase": "03 · Respect the encoder token limit",
      "snapshot": "import math\nfrom functools import lru_cache\n\nfrom local_text_embedding.bge import BgeEncoder, MAX_TOKENS\nfrom local_text_embedding.records import Embedding\nfrom local_text_embedding.similarity import unit\n\nWINDOW_CONTENT = 480\nPOLICY = \"nonoverlap-window480-unit-mean-v1\"\n\n\ndef windows(text: str, tokenizer) -> list[str]:\n    if not text.strip():\n        raise ValueError(\"Passage must not be empty.\")\n    parts = []\n    remaining = text\n    while len(tokenizer.encode(remaining).ids) > MAX_TOKENS:\n        content = tokenizer.encode(remaining, add_special_tokens=False)\n        cut = content.offsets[WINDOW_CONTENT][0] if len(content.ids) > WINDOW_CONTENT else len(remaining) // 2\n        if not 0 < cut < len(remaining):\n            cut = len(remaining) // 2\n        while cut > 0 and len(tokenizer.encode(remaining[:cut]).ids) > MAX_TOKENS:\n            cut //= 2\n        if cut <= 0 or not remaining[:cut].strip():\n            raise ValueError(\"Cannot split a passage into safe model windows.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Preserve every remaining character of the chunk",
      "path": "src/chunk_size_benchmark/window.py",
      "blockId": "src/chunk_size_benchmark/window.py#block4",
      "phase": "03 · Respect the encoder token limit",
      "snapshot": "import math\nfrom functools import lru_cache\n\nfrom local_text_embedding.bge import BgeEncoder, MAX_TOKENS\nfrom local_text_embedding.records import Embedding\nfrom local_text_embedding.similarity import unit\n\nWINDOW_CONTENT = 480\nPOLICY = \"nonoverlap-window480-unit-mean-v1\"\n\n\ndef windows(text: str, tokenizer) -> list[str]:\n    if not text.strip():\n        raise ValueError(\"Passage must not be empty.\")\n    parts = []\n    remaining = text\n    while len(tokenizer.encode(remaining).ids) > MAX_TOKENS:\n        content = tokenizer.encode(remaining, add_special_tokens=False)\n        cut = content.offsets[WINDOW_CONTENT][0] if len(content.ids) > WINDOW_CONTENT else len(remaining) // 2\n        if not 0 < cut < len(remaining):\n            cut = len(remaining) // 2\n        while cut > 0 and len(tokenizer.encode(remaining[:cut]).ids) > MAX_TOKENS:\n            cut //= 2\n        if cut <= 0 or not remaining[:cut].strip():\n            raise ValueError(\"Cannot split a passage into safe model windows.\")\n        parts.append(remaining[:cut])\n        remaining = remaining[cut:]\n    if remaining.strip():\n        parts.append(remaining)\n    elif remaining and parts:\n        parts[-1] += remaining\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Verify complete text coverage and model-safe lengths",
      "path": "src/chunk_size_benchmark/window.py",
      "blockId": "src/chunk_size_benchmark/window.py#block5",
      "phase": "03 · Respect the encoder token limit",
      "snapshot": "import math\nfrom functools import lru_cache\n\nfrom local_text_embedding.bge import BgeEncoder, MAX_TOKENS\nfrom local_text_embedding.records import Embedding\nfrom local_text_embedding.similarity import unit\n\nWINDOW_CONTENT = 480\nPOLICY = \"nonoverlap-window480-unit-mean-v1\"\n\n\ndef windows(text: str, tokenizer) -> list[str]:\n    if not text.strip():\n        raise ValueError(\"Passage must not be empty.\")\n    parts = []\n    remaining = text\n    while len(tokenizer.encode(remaining).ids) > MAX_TOKENS:\n        content = tokenizer.encode(remaining, add_special_tokens=False)\n        cut = content.offsets[WINDOW_CONTENT][0] if len(content.ids) > WINDOW_CONTENT else len(remaining) // 2\n        if not 0 < cut < len(remaining):\n            cut = len(remaining) // 2\n        while cut > 0 and len(tokenizer.encode(remaining[:cut]).ids) > MAX_TOKENS:\n            cut //= 2\n        if cut <= 0 or not remaining[:cut].strip():\n            raise ValueError(\"Cannot split a passage into safe model windows.\")\n        parts.append(remaining[:cut])\n        remaining = remaining[cut:]\n    if remaining.strip():\n        parts.append(remaining)\n    elif remaining and parts:\n        parts[-1] += remaining\n    if \"\".join(parts) != text:\n        raise ValueError(\"Model windows lost original passage characters.\")\n    if any(len(tokenizer.encode(part).ids) > MAX_TOKENS for part in parts):\n        raise ValueError(\"Model window exceeds the token limit.\")\n    return parts\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Introduce a separate model identity for pooled chunks",
      "path": "src/chunk_size_benchmark/window.py",
      "blockId": "src/chunk_size_benchmark/window.py#block6",
      "phase": "03 · Respect the encoder token limit",
      "snapshot": "import math\nfrom functools import lru_cache\n\nfrom local_text_embedding.bge import BgeEncoder, MAX_TOKENS\nfrom local_text_embedding.records import Embedding\nfrom local_text_embedding.similarity import unit\n\nWINDOW_CONTENT = 480\nPOLICY = \"nonoverlap-window480-unit-mean-v1\"\n\n\ndef windows(text: str, tokenizer) -> list[str]:\n    if not text.strip():\n        raise ValueError(\"Passage must not be empty.\")\n    parts = []\n    remaining = text\n    while len(tokenizer.encode(remaining).ids) > MAX_TOKENS:\n        content = tokenizer.encode(remaining, add_special_tokens=False)\n        cut = content.offsets[WINDOW_CONTENT][0] if len(content.ids) > WINDOW_CONTENT else len(remaining) // 2\n        if not 0 < cut < len(remaining):\n            cut = len(remaining) // 2\n        while cut > 0 and len(tokenizer.encode(remaining[:cut]).ids) > MAX_TOKENS:\n            cut //= 2\n        if cut <= 0 or not remaining[:cut].strip():\n            raise ValueError(\"Cannot split a passage into safe model windows.\")\n        parts.append(remaining[:cut])\n        remaining = remaining[cut:]\n    if remaining.strip():\n        parts.append(remaining)\n    elif remaining and parts:\n        parts[-1] += remaining\n    if \"\".join(parts) != text:\n        raise ValueError(\"Model windows lost original passage characters.\")\n    if any(len(tokenizer.encode(part).ids) > MAX_TOKENS for part in parts):\n        raise ValueError(\"Model window exceeds the token limit.\")\n    return parts\n\n\nclass WindowEncoder:\n    def __init__(self, base: BgeEncoder):\n        self.base = base\n        self.model_id = base.model_id + \":\" + POLICY\n        self.window_counts = {}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Reuse one cached vector per unchanged question",
      "path": "src/chunk_size_benchmark/window.py",
      "blockId": "src/chunk_size_benchmark/window.py#block7",
      "phase": "03 · Respect the encoder token limit",
      "snapshot": "import math\nfrom functools import lru_cache\n\nfrom local_text_embedding.bge import BgeEncoder, MAX_TOKENS\nfrom local_text_embedding.records import Embedding\nfrom local_text_embedding.similarity import unit\n\nWINDOW_CONTENT = 480\nPOLICY = \"nonoverlap-window480-unit-mean-v1\"\n\n\ndef windows(text: str, tokenizer) -> list[str]:\n    if not text.strip():\n        raise ValueError(\"Passage must not be empty.\")\n    parts = []\n    remaining = text\n    while len(tokenizer.encode(remaining).ids) > MAX_TOKENS:\n        content = tokenizer.encode(remaining, add_special_tokens=False)\n        cut = content.offsets[WINDOW_CONTENT][0] if len(content.ids) > WINDOW_CONTENT else len(remaining) // 2\n        if not 0 < cut < len(remaining):\n            cut = len(remaining) // 2\n        while cut > 0 and len(tokenizer.encode(remaining[:cut]).ids) > MAX_TOKENS:\n            cut //= 2\n        if cut <= 0 or not remaining[:cut].strip():\n            raise ValueError(\"Cannot split a passage into safe model windows.\")\n        parts.append(remaining[:cut])\n        remaining = remaining[cut:]\n    if remaining.strip():\n        parts.append(remaining)\n    elif remaining and parts:\n        parts[-1] += remaining\n    if \"\".join(parts) != text:\n        raise ValueError(\"Model windows lost original passage characters.\")\n    if any(len(tokenizer.encode(part).ids) > MAX_TOKENS for part in parts):\n        raise ValueError(\"Model window exceeds the token limit.\")\n    return parts\n\n\nclass WindowEncoder:\n    def __init__(self, base: BgeEncoder):\n        self.base = base\n        self.model_id = base.model_id + \":\" + POLICY\n        self.window_counts = {}\n\n    @lru_cache(maxsize=4096)\n    def encode(self, text: str, *, query: bool = False) -> Embedding:\n        if query:\n            vector = self.base.encode(text, query=True)\n            return Embedding(self.model_id, vector.values)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Encode every model-safe window of a document chunk",
      "path": "src/chunk_size_benchmark/window.py",
      "blockId": "src/chunk_size_benchmark/window.py#block8",
      "phase": "03 · Respect the encoder token limit",
      "snapshot": "import math\nfrom functools import lru_cache\n\nfrom local_text_embedding.bge import BgeEncoder, MAX_TOKENS\nfrom local_text_embedding.records import Embedding\nfrom local_text_embedding.similarity import unit\n\nWINDOW_CONTENT = 480\nPOLICY = \"nonoverlap-window480-unit-mean-v1\"\n\n\ndef windows(text: str, tokenizer) -> list[str]:\n    if not text.strip():\n        raise ValueError(\"Passage must not be empty.\")\n    parts = []\n    remaining = text\n    while len(tokenizer.encode(remaining).ids) > MAX_TOKENS:\n        content = tokenizer.encode(remaining, add_special_tokens=False)\n        cut = content.offsets[WINDOW_CONTENT][0] if len(content.ids) > WINDOW_CONTENT else len(remaining) // 2\n        if not 0 < cut < len(remaining):\n            cut = len(remaining) // 2\n        while cut > 0 and len(tokenizer.encode(remaining[:cut]).ids) > MAX_TOKENS:\n            cut //= 2\n        if cut <= 0 or not remaining[:cut].strip():\n            raise ValueError(\"Cannot split a passage into safe model windows.\")\n        parts.append(remaining[:cut])\n        remaining = remaining[cut:]\n    if remaining.strip():\n        parts.append(remaining)\n    elif remaining and parts:\n        parts[-1] += remaining\n    if \"\".join(parts) != text:\n        raise ValueError(\"Model windows lost original passage characters.\")\n    if any(len(tokenizer.encode(part).ids) > MAX_TOKENS for part in parts):\n        raise ValueError(\"Model window exceeds the token limit.\")\n    return parts\n\n\nclass WindowEncoder:\n    def __init__(self, base: BgeEncoder):\n        self.base = base\n        self.model_id = base.model_id + \":\" + POLICY\n        self.window_counts = {}\n\n    @lru_cache(maxsize=4096)\n    def encode(self, text: str, *, query: bool = False) -> Embedding:\n        if query:\n            vector = self.base.encode(text, query=True)\n            return Embedding(self.model_id, vector.values)\n        parts = windows(text, self.base.tokenizer)\n        vectors = [self.base.encode(part) for part in parts]\n        self.window_counts[text] = len(vectors)\n        if any(v.model_id != self.base.model_id for v in vectors):\n            raise ValueError(\"Window encoder model identity mismatch.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Pool window embeddings into one normalized chunk vector",
      "path": "src/chunk_size_benchmark/window.py",
      "blockId": "src/chunk_size_benchmark/window.py#block9",
      "phase": "03 · Respect the encoder token limit",
      "snapshot": "import math\nfrom functools import lru_cache\n\nfrom local_text_embedding.bge import BgeEncoder, MAX_TOKENS\nfrom local_text_embedding.records import Embedding\nfrom local_text_embedding.similarity import unit\n\nWINDOW_CONTENT = 480\nPOLICY = \"nonoverlap-window480-unit-mean-v1\"\n\n\ndef windows(text: str, tokenizer) -> list[str]:\n    if not text.strip():\n        raise ValueError(\"Passage must not be empty.\")\n    parts = []\n    remaining = text\n    while len(tokenizer.encode(remaining).ids) > MAX_TOKENS:\n        content = tokenizer.encode(remaining, add_special_tokens=False)\n        cut = content.offsets[WINDOW_CONTENT][0] if len(content.ids) > WINDOW_CONTENT else len(remaining) // 2\n        if not 0 < cut < len(remaining):\n            cut = len(remaining) // 2\n        while cut > 0 and len(tokenizer.encode(remaining[:cut]).ids) > MAX_TOKENS:\n            cut //= 2\n        if cut <= 0 or not remaining[:cut].strip():\n            raise ValueError(\"Cannot split a passage into safe model windows.\")\n        parts.append(remaining[:cut])\n        remaining = remaining[cut:]\n    if remaining.strip():\n        parts.append(remaining)\n    elif remaining and parts:\n        parts[-1] += remaining\n    if \"\".join(parts) != text:\n        raise ValueError(\"Model windows lost original passage characters.\")\n    if any(len(tokenizer.encode(part).ids) > MAX_TOKENS for part in parts):\n        raise ValueError(\"Model window exceeds the token limit.\")\n    return parts\n\n\nclass WindowEncoder:\n    def __init__(self, base: BgeEncoder):\n        self.base = base\n        self.model_id = base.model_id + \":\" + POLICY\n        self.window_counts = {}\n\n    @lru_cache(maxsize=4096)\n    def encode(self, text: str, *, query: bool = False) -> Embedding:\n        if query:\n            vector = self.base.encode(text, query=True)\n            return Embedding(self.model_id, vector.values)\n        parts = windows(text, self.base.tokenizer)\n        vectors = [self.base.encode(part) for part in parts]\n        self.window_counts[text] = len(vectors)\n        if any(v.model_id != self.base.model_id for v in vectors):\n            raise ValueError(\"Window encoder model identity mismatch.\")\n        merged = tuple(math.fsum(column) / len(vectors)\n                       for column in zip(*(v.values for v in vectors), strict=True))\n        return Embedding(self.model_id, unit(merged))\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/chunk_size_benchmark/benchmark.py",
      "kind": "file",
      "title": "Create src/chunk_size_benchmark/benchmark.py",
      "path": "src/chunk_size_benchmark/benchmark.py",
      "blockId": null,
      "phase": "04 · Build the controlled experiment",
      "snapshot": "",
      "command": "touch src/chunk_size_benchmark/benchmark.py",
      "output": "Expected: empty src/chunk_size_benchmark/benchmark.py created."
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Import hash, JSON and temporary storage tools",
      "path": "src/chunk_size_benchmark/benchmark.py",
      "blockId": "src/chunk_size_benchmark/benchmark.py#block1",
      "phase": "04 · Build the controlled experiment",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Import the real upstream corpus and retrieval APIs",
      "path": "src/chunk_size_benchmark/benchmark.py",
      "blockId": "src/chunk_size_benchmark/benchmark.py#block2",
      "phase": "04 · Build the controlled experiment",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom document_chunker.chunk import ChunkConfig, SIZES, chunk_pages\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom dense_vector_retriever.retriever import DenseRetriever\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Set a single retrieval cutoff for every trial",
      "path": "src/chunk_size_benchmark/benchmark.py",
      "blockId": "src/chunk_size_benchmark/benchmark.py#block3",
      "phase": "04 · Build the controlled experiment",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom document_chunker.chunk import ChunkConfig, SIZES, chunk_pages\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom dense_vector_retriever.retriever import DenseRetriever\n\nfrom .metrics import GoldQuestion, hit_at_k, hit_rate, winners\n\nK = 5\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Validate and ingest the frozen corpus once",
      "path": "src/chunk_size_benchmark/benchmark.py",
      "blockId": "src/chunk_size_benchmark/benchmark.py#block4",
      "phase": "04 · Build the controlled experiment",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom document_chunker.chunk import ChunkConfig, SIZES, chunk_pages\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom dense_vector_retriever.retriever import DenseRetriever\n\nfrom .metrics import GoldQuestion, hit_at_k, hit_rate, winners\n\nK = 5\n\n\ndef freeze_corpus(root: Path):\n    manifest = root / \"data/corpus.json\"\n    labels = root / \"evals/qa.jsonl\"\n    readers = load_corpus(manifest, root / \"data/pdfs\", False)\n    validate_dataset(labels, readers, False)\n    pages = ingest_corpus(readers)\n    verify_gold_preserved(pages, labels)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Freeze twenty single-page queries and input fingerprints",
      "path": "src/chunk_size_benchmark/benchmark.py",
      "blockId": "src/chunk_size_benchmark/benchmark.py#block5",
      "phase": "04 · Build the controlled experiment",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom document_chunker.chunk import ChunkConfig, SIZES, chunk_pages\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom dense_vector_retriever.retriever import DenseRetriever\n\nfrom .metrics import GoldQuestion, hit_at_k, hit_rate, winners\n\nK = 5\n\n\ndef freeze_corpus(root: Path):\n    manifest = root / \"data/corpus.json\"\n    labels = root / \"evals/qa.jsonl\"\n    readers = load_corpus(manifest, root / \"data/pdfs\", False)\n    validate_dataset(labels, readers, False)\n    pages = ingest_corpus(readers)\n    verify_gold_preserved(pages, labels)\n    rows = [json.loads(line) for line in labels.read_text(encoding=\"utf-8\").splitlines()]\n    questions = tuple(GoldQuestion(r[\"id\"], r[\"question\"], r[\"gold\"][0][\"file\"],\n                                   r[\"gold\"][0][\"page\"]) for r in rows if r[\"kind\"] == \"single\")\n    fingerprint = {name: hashlib.sha256(path.read_bytes()).hexdigest()\n                   for name, path in [(\"manifest_sha256\", manifest), (\"labels_sha256\", labels)]}\n    if len(questions) != 20 or len({q.id for q in questions}) != 20:\n        raise ValueError(\"Expected the twenty frozen single-page questions.\")\n    return pages, questions, fingerprint\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Search each trial using the identical query vectors",
      "path": "src/chunk_size_benchmark/benchmark.py",
      "blockId": "src/chunk_size_benchmark/benchmark.py#block6",
      "phase": "04 · Build the controlled experiment",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom document_chunker.chunk import ChunkConfig, SIZES, chunk_pages\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom dense_vector_retriever.retriever import DenseRetriever\n\nfrom .metrics import GoldQuestion, hit_at_k, hit_rate, winners\n\nK = 5\n\n\ndef freeze_corpus(root: Path):\n    manifest = root / \"data/corpus.json\"\n    labels = root / \"evals/qa.jsonl\"\n    readers = load_corpus(manifest, root / \"data/pdfs\", False)\n    validate_dataset(labels, readers, False)\n    pages = ingest_corpus(readers)\n    verify_gold_preserved(pages, labels)\n    rows = [json.loads(line) for line in labels.read_text(encoding=\"utf-8\").splitlines()]\n    questions = tuple(GoldQuestion(r[\"id\"], r[\"question\"], r[\"gold\"][0][\"file\"],\n                                   r[\"gold\"][0][\"page\"]) for r in rows if r[\"kind\"] == \"single\")\n    fingerprint = {name: hashlib.sha256(path.read_bytes()).hexdigest()\n                   for name, path in [(\"manifest_sha256\", manifest), (\"labels_sha256\", labels)]}\n    if len(questions) != 20 or len({q.id for q in questions}) != 20:\n        raise ValueError(\"Expected the twenty frozen single-page questions.\")\n    return pages, questions, fingerprint\n\n\ndef evaluate(index: DocumentIndex, encoder, questions, vectors) -> list[dict]:\n    retriever = DenseRetriever(index, encoder)\n    rows = []\n    for question, vector in zip(questions, vectors, strict=True):\n        hits = retriever.search_vector(vector, K)\n        ranked = [(hit.file, hit.page) for hit in hits]\n        gold = (question.file, question.page)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Record one hit and each returned evidence reference",
      "path": "src/chunk_size_benchmark/benchmark.py",
      "blockId": "src/chunk_size_benchmark/benchmark.py#block7",
      "phase": "04 · Build the controlled experiment",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom document_chunker.chunk import ChunkConfig, SIZES, chunk_pages\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom dense_vector_retriever.retriever import DenseRetriever\n\nfrom .metrics import GoldQuestion, hit_at_k, hit_rate, winners\n\nK = 5\n\n\ndef freeze_corpus(root: Path):\n    manifest = root / \"data/corpus.json\"\n    labels = root / \"evals/qa.jsonl\"\n    readers = load_corpus(manifest, root / \"data/pdfs\", False)\n    validate_dataset(labels, readers, False)\n    pages = ingest_corpus(readers)\n    verify_gold_preserved(pages, labels)\n    rows = [json.loads(line) for line in labels.read_text(encoding=\"utf-8\").splitlines()]\n    questions = tuple(GoldQuestion(r[\"id\"], r[\"question\"], r[\"gold\"][0][\"file\"],\n                                   r[\"gold\"][0][\"page\"]) for r in rows if r[\"kind\"] == \"single\")\n    fingerprint = {name: hashlib.sha256(path.read_bytes()).hexdigest()\n                   for name, path in [(\"manifest_sha256\", manifest), (\"labels_sha256\", labels)]}\n    if len(questions) != 20 or len({q.id for q in questions}) != 20:\n        raise ValueError(\"Expected the twenty frozen single-page questions.\")\n    return pages, questions, fingerprint\n\n\ndef evaluate(index: DocumentIndex, encoder, questions, vectors) -> list[dict]:\n    retriever = DenseRetriever(index, encoder)\n    rows = []\n    for question, vector in zip(questions, vectors, strict=True):\n        hits = retriever.search_vector(vector, K)\n        ranked = [(hit.file, hit.page) for hit in hits]\n        gold = (question.file, question.page)\n        rows.append({\"id\": question.id, \"gold\": {\"file\": question.file, \"page\": question.page},\n                     \"hit\": hit_at_k(gold, ranked, K),\n                     \"retrieved\": [{\"rank\": h.rank, \"file\": h.file, \"page\": h.page,\n                                    \"node_id\": h.node_id, \"score\": h.score} for h in hits]})\n    return rows\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Precompute query embeddings and the common model contract",
      "path": "src/chunk_size_benchmark/benchmark.py",
      "blockId": "src/chunk_size_benchmark/benchmark.py#block8",
      "phase": "04 · Build the controlled experiment",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom document_chunker.chunk import ChunkConfig, SIZES, chunk_pages\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom dense_vector_retriever.retriever import DenseRetriever\n\nfrom .metrics import GoldQuestion, hit_at_k, hit_rate, winners\n\nK = 5\n\n\ndef freeze_corpus(root: Path):\n    manifest = root / \"data/corpus.json\"\n    labels = root / \"evals/qa.jsonl\"\n    readers = load_corpus(manifest, root / \"data/pdfs\", False)\n    validate_dataset(labels, readers, False)\n    pages = ingest_corpus(readers)\n    verify_gold_preserved(pages, labels)\n    rows = [json.loads(line) for line in labels.read_text(encoding=\"utf-8\").splitlines()]\n    questions = tuple(GoldQuestion(r[\"id\"], r[\"question\"], r[\"gold\"][0][\"file\"],\n                                   r[\"gold\"][0][\"page\"]) for r in rows if r[\"kind\"] == \"single\")\n    fingerprint = {name: hashlib.sha256(path.read_bytes()).hexdigest()\n                   for name, path in [(\"manifest_sha256\", manifest), (\"labels_sha256\", labels)]}\n    if len(questions) != 20 or len({q.id for q in questions}) != 20:\n        raise ValueError(\"Expected the twenty frozen single-page questions.\")\n    return pages, questions, fingerprint\n\n\ndef evaluate(index: DocumentIndex, encoder, questions, vectors) -> list[dict]:\n    retriever = DenseRetriever(index, encoder)\n    rows = []\n    for question, vector in zip(questions, vectors, strict=True):\n        hits = retriever.search_vector(vector, K)\n        ranked = [(hit.file, hit.page) for hit in hits]\n        gold = (question.file, question.page)\n        rows.append({\"id\": question.id, \"gold\": {\"file\": question.file, \"page\": question.page},\n                     \"hit\": hit_at_k(gold, ranked, K),\n                     \"retrieved\": [{\"rank\": h.rank, \"file\": h.file, \"page\": h.page,\n                                    \"node_id\": h.node_id, \"score\": h.score} for h in hits]})\n    return rows\n\n\ndef run_benchmark(pages, questions, fingerprint, encoder, progress=lambda _: None) -> dict:\n    expected = {q.id for q in questions}\n    if not expected or len(expected) != len(questions):\n        raise ValueError(\"Question IDs must be nonempty and unique.\")\n    vectors = [encoder.encode(q.question, query=True) for q in questions]\n    contract = Contract(encoder.model_id, vectors[0].dimensions)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Create each chunk configuration with the same source pages",
      "path": "src/chunk_size_benchmark/benchmark.py",
      "blockId": "src/chunk_size_benchmark/benchmark.py#block9",
      "phase": "04 · Build the controlled experiment",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom document_chunker.chunk import ChunkConfig, SIZES, chunk_pages\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom dense_vector_retriever.retriever import DenseRetriever\n\nfrom .metrics import GoldQuestion, hit_at_k, hit_rate, winners\n\nK = 5\n\n\ndef freeze_corpus(root: Path):\n    manifest = root / \"data/corpus.json\"\n    labels = root / \"evals/qa.jsonl\"\n    readers = load_corpus(manifest, root / \"data/pdfs\", False)\n    validate_dataset(labels, readers, False)\n    pages = ingest_corpus(readers)\n    verify_gold_preserved(pages, labels)\n    rows = [json.loads(line) for line in labels.read_text(encoding=\"utf-8\").splitlines()]\n    questions = tuple(GoldQuestion(r[\"id\"], r[\"question\"], r[\"gold\"][0][\"file\"],\n                                   r[\"gold\"][0][\"page\"]) for r in rows if r[\"kind\"] == \"single\")\n    fingerprint = {name: hashlib.sha256(path.read_bytes()).hexdigest()\n                   for name, path in [(\"manifest_sha256\", manifest), (\"labels_sha256\", labels)]}\n    if len(questions) != 20 or len({q.id for q in questions}) != 20:\n        raise ValueError(\"Expected the twenty frozen single-page questions.\")\n    return pages, questions, fingerprint\n\n\ndef evaluate(index: DocumentIndex, encoder, questions, vectors) -> list[dict]:\n    retriever = DenseRetriever(index, encoder)\n    rows = []\n    for question, vector in zip(questions, vectors, strict=True):\n        hits = retriever.search_vector(vector, K)\n        ranked = [(hit.file, hit.page) for hit in hits]\n        gold = (question.file, question.page)\n        rows.append({\"id\": question.id, \"gold\": {\"file\": question.file, \"page\": question.page},\n                     \"hit\": hit_at_k(gold, ranked, K),\n                     \"retrieved\": [{\"rank\": h.rank, \"file\": h.file, \"page\": h.page,\n                                    \"node_id\": h.node_id, \"score\": h.score} for h in hits]})\n    return rows\n\n\ndef run_benchmark(pages, questions, fingerprint, encoder, progress=lambda _: None) -> dict:\n    expected = {q.id for q in questions}\n    if not expected or len(expected) != len(questions):\n        raise ValueError(\"Question IDs must be nonempty and unique.\")\n    vectors = [encoder.encode(q.question, query=True) for q in questions]\n    contract = Contract(encoder.model_id, vectors[0].dimensions)\n    configs = []\n    for size in SIZES:\n        config = ChunkConfig(size)\n        chunks = chunk_pages(pages, config)\n        progress(f\"Size {size}: embedding {len(chunks)} chunks\")\n        embedded = embed_chunks(chunks, encoder)\n        long_count = sum(encoder.window_counts[c.text] > 1 for c in chunks)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Store the trial in a fresh real Qdrant index",
      "path": "src/chunk_size_benchmark/benchmark.py",
      "blockId": "src/chunk_size_benchmark/benchmark.py#block10",
      "phase": "04 · Build the controlled experiment",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom document_chunker.chunk import ChunkConfig, SIZES, chunk_pages\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom dense_vector_retriever.retriever import DenseRetriever\n\nfrom .metrics import GoldQuestion, hit_at_k, hit_rate, winners\n\nK = 5\n\n\ndef freeze_corpus(root: Path):\n    manifest = root / \"data/corpus.json\"\n    labels = root / \"evals/qa.jsonl\"\n    readers = load_corpus(manifest, root / \"data/pdfs\", False)\n    validate_dataset(labels, readers, False)\n    pages = ingest_corpus(readers)\n    verify_gold_preserved(pages, labels)\n    rows = [json.loads(line) for line in labels.read_text(encoding=\"utf-8\").splitlines()]\n    questions = tuple(GoldQuestion(r[\"id\"], r[\"question\"], r[\"gold\"][0][\"file\"],\n                                   r[\"gold\"][0][\"page\"]) for r in rows if r[\"kind\"] == \"single\")\n    fingerprint = {name: hashlib.sha256(path.read_bytes()).hexdigest()\n                   for name, path in [(\"manifest_sha256\", manifest), (\"labels_sha256\", labels)]}\n    if len(questions) != 20 or len({q.id for q in questions}) != 20:\n        raise ValueError(\"Expected the twenty frozen single-page questions.\")\n    return pages, questions, fingerprint\n\n\ndef evaluate(index: DocumentIndex, encoder, questions, vectors) -> list[dict]:\n    retriever = DenseRetriever(index, encoder)\n    rows = []\n    for question, vector in zip(questions, vectors, strict=True):\n        hits = retriever.search_vector(vector, K)\n        ranked = [(hit.file, hit.page) for hit in hits]\n        gold = (question.file, question.page)\n        rows.append({\"id\": question.id, \"gold\": {\"file\": question.file, \"page\": question.page},\n                     \"hit\": hit_at_k(gold, ranked, K),\n                     \"retrieved\": [{\"rank\": h.rank, \"file\": h.file, \"page\": h.page,\n                                    \"node_id\": h.node_id, \"score\": h.score} for h in hits]})\n    return rows\n\n\ndef run_benchmark(pages, questions, fingerprint, encoder, progress=lambda _: None) -> dict:\n    expected = {q.id for q in questions}\n    if not expected or len(expected) != len(questions):\n        raise ValueError(\"Question IDs must be nonempty and unique.\")\n    vectors = [encoder.encode(q.question, query=True) for q in questions]\n    contract = Contract(encoder.model_id, vectors[0].dimensions)\n    configs = []\n    for size in SIZES:\n        config = ChunkConfig(size)\n        chunks = chunk_pages(pages, config)\n        progress(f\"Size {size}: embedding {len(chunks)} chunks\")\n        embedded = embed_chunks(chunks, encoder)\n        long_count = sum(encoder.window_counts[c.text] > 1 for c in chunks)\n        with TemporaryDirectory(prefix=f\"chunk-{size}-\") as folder:\n            client = QdrantClient(path=folder)\n            try:\n                index = DocumentIndex(client, f\"chunks_{size}\", contract, create=True)\n                index.add(embedded)\n                count = index.count()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Validate the point count and run all frozen queries",
      "path": "src/chunk_size_benchmark/benchmark.py",
      "blockId": "src/chunk_size_benchmark/benchmark.py#block11",
      "phase": "04 · Build the controlled experiment",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom document_chunker.chunk import ChunkConfig, SIZES, chunk_pages\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom dense_vector_retriever.retriever import DenseRetriever\n\nfrom .metrics import GoldQuestion, hit_at_k, hit_rate, winners\n\nK = 5\n\n\ndef freeze_corpus(root: Path):\n    manifest = root / \"data/corpus.json\"\n    labels = root / \"evals/qa.jsonl\"\n    readers = load_corpus(manifest, root / \"data/pdfs\", False)\n    validate_dataset(labels, readers, False)\n    pages = ingest_corpus(readers)\n    verify_gold_preserved(pages, labels)\n    rows = [json.loads(line) for line in labels.read_text(encoding=\"utf-8\").splitlines()]\n    questions = tuple(GoldQuestion(r[\"id\"], r[\"question\"], r[\"gold\"][0][\"file\"],\n                                   r[\"gold\"][0][\"page\"]) for r in rows if r[\"kind\"] == \"single\")\n    fingerprint = {name: hashlib.sha256(path.read_bytes()).hexdigest()\n                   for name, path in [(\"manifest_sha256\", manifest), (\"labels_sha256\", labels)]}\n    if len(questions) != 20 or len({q.id for q in questions}) != 20:\n        raise ValueError(\"Expected the twenty frozen single-page questions.\")\n    return pages, questions, fingerprint\n\n\ndef evaluate(index: DocumentIndex, encoder, questions, vectors) -> list[dict]:\n    retriever = DenseRetriever(index, encoder)\n    rows = []\n    for question, vector in zip(questions, vectors, strict=True):\n        hits = retriever.search_vector(vector, K)\n        ranked = [(hit.file, hit.page) for hit in hits]\n        gold = (question.file, question.page)\n        rows.append({\"id\": question.id, \"gold\": {\"file\": question.file, \"page\": question.page},\n                     \"hit\": hit_at_k(gold, ranked, K),\n                     \"retrieved\": [{\"rank\": h.rank, \"file\": h.file, \"page\": h.page,\n                                    \"node_id\": h.node_id, \"score\": h.score} for h in hits]})\n    return rows\n\n\ndef run_benchmark(pages, questions, fingerprint, encoder, progress=lambda _: None) -> dict:\n    expected = {q.id for q in questions}\n    if not expected or len(expected) != len(questions):\n        raise ValueError(\"Question IDs must be nonempty and unique.\")\n    vectors = [encoder.encode(q.question, query=True) for q in questions]\n    contract = Contract(encoder.model_id, vectors[0].dimensions)\n    configs = []\n    for size in SIZES:\n        config = ChunkConfig(size)\n        chunks = chunk_pages(pages, config)\n        progress(f\"Size {size}: embedding {len(chunks)} chunks\")\n        embedded = embed_chunks(chunks, encoder)\n        long_count = sum(encoder.window_counts[c.text] > 1 for c in chunks)\n        with TemporaryDirectory(prefix=f\"chunk-{size}-\") as folder:\n            client = QdrantClient(path=folder)\n            try:\n                index = DocumentIndex(client, f\"chunks_{size}\", contract, create=True)\n                index.add(embedded)\n                count = index.count()\n                if count != len(chunks):\n                    raise ValueError(\"Stored point count differs from input chunks.\")\n                rows = evaluate(index, encoder, questions, vectors)\n            finally:\n                client.close()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Aggregate the trial’s measured Hit Rate@5",
      "path": "src/chunk_size_benchmark/benchmark.py",
      "blockId": "src/chunk_size_benchmark/benchmark.py#block12",
      "phase": "04 · Build the controlled experiment",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom document_chunker.chunk import ChunkConfig, SIZES, chunk_pages\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom dense_vector_retriever.retriever import DenseRetriever\n\nfrom .metrics import GoldQuestion, hit_at_k, hit_rate, winners\n\nK = 5\n\n\ndef freeze_corpus(root: Path):\n    manifest = root / \"data/corpus.json\"\n    labels = root / \"evals/qa.jsonl\"\n    readers = load_corpus(manifest, root / \"data/pdfs\", False)\n    validate_dataset(labels, readers, False)\n    pages = ingest_corpus(readers)\n    verify_gold_preserved(pages, labels)\n    rows = [json.loads(line) for line in labels.read_text(encoding=\"utf-8\").splitlines()]\n    questions = tuple(GoldQuestion(r[\"id\"], r[\"question\"], r[\"gold\"][0][\"file\"],\n                                   r[\"gold\"][0][\"page\"]) for r in rows if r[\"kind\"] == \"single\")\n    fingerprint = {name: hashlib.sha256(path.read_bytes()).hexdigest()\n                   for name, path in [(\"manifest_sha256\", manifest), (\"labels_sha256\", labels)]}\n    if len(questions) != 20 or len({q.id for q in questions}) != 20:\n        raise ValueError(\"Expected the twenty frozen single-page questions.\")\n    return pages, questions, fingerprint\n\n\ndef evaluate(index: DocumentIndex, encoder, questions, vectors) -> list[dict]:\n    retriever = DenseRetriever(index, encoder)\n    rows = []\n    for question, vector in zip(questions, vectors, strict=True):\n        hits = retriever.search_vector(vector, K)\n        ranked = [(hit.file, hit.page) for hit in hits]\n        gold = (question.file, question.page)\n        rows.append({\"id\": question.id, \"gold\": {\"file\": question.file, \"page\": question.page},\n                     \"hit\": hit_at_k(gold, ranked, K),\n                     \"retrieved\": [{\"rank\": h.rank, \"file\": h.file, \"page\": h.page,\n                                    \"node_id\": h.node_id, \"score\": h.score} for h in hits]})\n    return rows\n\n\ndef run_benchmark(pages, questions, fingerprint, encoder, progress=lambda _: None) -> dict:\n    expected = {q.id for q in questions}\n    if not expected or len(expected) != len(questions):\n        raise ValueError(\"Question IDs must be nonempty and unique.\")\n    vectors = [encoder.encode(q.question, query=True) for q in questions]\n    contract = Contract(encoder.model_id, vectors[0].dimensions)\n    configs = []\n    for size in SIZES:\n        config = ChunkConfig(size)\n        chunks = chunk_pages(pages, config)\n        progress(f\"Size {size}: embedding {len(chunks)} chunks\")\n        embedded = embed_chunks(chunks, encoder)\n        long_count = sum(encoder.window_counts[c.text] > 1 for c in chunks)\n        with TemporaryDirectory(prefix=f\"chunk-{size}-\") as folder:\n            client = QdrantClient(path=folder)\n            try:\n                index = DocumentIndex(client, f\"chunks_{size}\", contract, create=True)\n                index.add(embedded)\n                count = index.count()\n                if count != len(chunks):\n                    raise ValueError(\"Stored point count differs from input chunks.\")\n                rows = evaluate(index, encoder, questions, vectors)\n            finally:\n                client.close()\n        outcomes = {row[\"id\"]: row[\"hit\"] for row in rows}\n        rate = hit_rate(expected, outcomes)\n        configs.append({\"chunk_size\": size, \"target_overlap\": config.overlap,\n                        \"point_count\": count, \"multi_window_chunks\": long_count,\n                        \"hit_count\": sum(outcomes.values()), \"question_count\": len(expected),\n                        \"hit_rate_at_5\": rate, \"questions\": rows})\n        progress(f\"Size {size}: {sum(outcomes.values())}/{len(expected)} gold page hits\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Choose the measured winner and save experiment identity",
      "path": "src/chunk_size_benchmark/benchmark.py",
      "blockId": "src/chunk_size_benchmark/benchmark.py#block13",
      "phase": "04 · Build the controlled experiment",
      "snapshot": "import hashlib\nimport json\nfrom pathlib import Path\nfrom tempfile import TemporaryDirectory\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\nfrom document_chunker.chunk import ChunkConfig, SIZES, chunk_pages\nfrom local_text_embedding.pipeline import embed_chunks\nfrom page_ingest.pipeline import ingest_corpus, verify_gold_preserved\nfrom qdrant_client import QdrantClient\nfrom qdrant_document_index.index import Contract, DocumentIndex\nfrom dense_vector_retriever.retriever import DenseRetriever\n\nfrom .metrics import GoldQuestion, hit_at_k, hit_rate, winners\n\nK = 5\n\n\ndef freeze_corpus(root: Path):\n    manifest = root / \"data/corpus.json\"\n    labels = root / \"evals/qa.jsonl\"\n    readers = load_corpus(manifest, root / \"data/pdfs\", False)\n    validate_dataset(labels, readers, False)\n    pages = ingest_corpus(readers)\n    verify_gold_preserved(pages, labels)\n    rows = [json.loads(line) for line in labels.read_text(encoding=\"utf-8\").splitlines()]\n    questions = tuple(GoldQuestion(r[\"id\"], r[\"question\"], r[\"gold\"][0][\"file\"],\n                                   r[\"gold\"][0][\"page\"]) for r in rows if r[\"kind\"] == \"single\")\n    fingerprint = {name: hashlib.sha256(path.read_bytes()).hexdigest()\n                   for name, path in [(\"manifest_sha256\", manifest), (\"labels_sha256\", labels)]}\n    if len(questions) != 20 or len({q.id for q in questions}) != 20:\n        raise ValueError(\"Expected the twenty frozen single-page questions.\")\n    return pages, questions, fingerprint\n\n\ndef evaluate(index: DocumentIndex, encoder, questions, vectors) -> list[dict]:\n    retriever = DenseRetriever(index, encoder)\n    rows = []\n    for question, vector in zip(questions, vectors, strict=True):\n        hits = retriever.search_vector(vector, K)\n        ranked = [(hit.file, hit.page) for hit in hits]\n        gold = (question.file, question.page)\n        rows.append({\"id\": question.id, \"gold\": {\"file\": question.file, \"page\": question.page},\n                     \"hit\": hit_at_k(gold, ranked, K),\n                     \"retrieved\": [{\"rank\": h.rank, \"file\": h.file, \"page\": h.page,\n                                    \"node_id\": h.node_id, \"score\": h.score} for h in hits]})\n    return rows\n\n\ndef run_benchmark(pages, questions, fingerprint, encoder, progress=lambda _: None) -> dict:\n    expected = {q.id for q in questions}\n    if not expected or len(expected) != len(questions):\n        raise ValueError(\"Question IDs must be nonempty and unique.\")\n    vectors = [encoder.encode(q.question, query=True) for q in questions]\n    contract = Contract(encoder.model_id, vectors[0].dimensions)\n    configs = []\n    for size in SIZES:\n        config = ChunkConfig(size)\n        chunks = chunk_pages(pages, config)\n        progress(f\"Size {size}: embedding {len(chunks)} chunks\")\n        embedded = embed_chunks(chunks, encoder)\n        long_count = sum(encoder.window_counts[c.text] > 1 for c in chunks)\n        with TemporaryDirectory(prefix=f\"chunk-{size}-\") as folder:\n            client = QdrantClient(path=folder)\n            try:\n                index = DocumentIndex(client, f\"chunks_{size}\", contract, create=True)\n                index.add(embedded)\n                count = index.count()\n                if count != len(chunks):\n                    raise ValueError(\"Stored point count differs from input chunks.\")\n                rows = evaluate(index, encoder, questions, vectors)\n            finally:\n                client.close()\n        outcomes = {row[\"id\"]: row[\"hit\"] for row in rows}\n        rate = hit_rate(expected, outcomes)\n        configs.append({\"chunk_size\": size, \"target_overlap\": config.overlap,\n                        \"point_count\": count, \"multi_window_chunks\": long_count,\n                        \"hit_count\": sum(outcomes.values()), \"question_count\": len(expected),\n                        \"hit_rate_at_5\": rate, \"questions\": rows})\n        progress(f\"Size {size}: {sum(outcomes.values())}/{len(expected)} gold page hits\")\n    best = winners({c[\"chunk_size\"]: c[\"hit_count\"] for c in configs})\n    return {\"schema\": \"d02-m07-v1\", \"fingerprint\": fingerprint,\n            \"page_count\": len(pages), \"query_ids\": [q.id for q in questions],\n            \"model_id\": encoder.model_id, \"dimensions\": contract.dimensions,\n            \"k\": K, \"configs\": configs, \"winning_sizes\": best}\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/chunk_size_benchmark/cli.py",
      "kind": "file",
      "title": "Create src/chunk_size_benchmark/cli.py",
      "path": "src/chunk_size_benchmark/cli.py",
      "blockId": null,
      "phase": "05 · Expose the benchmark command",
      "snapshot": "",
      "command": "touch src/chunk_size_benchmark/cli.py",
      "output": "Expected: empty src/chunk_size_benchmark/cli.py created."
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Import CLI and actual benchmark functions",
      "path": "src/chunk_size_benchmark/cli.py",
      "blockId": "src/chunk_size_benchmark/cli.py#block1",
      "phase": "05 · Expose the benchmark command",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom pathlib import Path\n\nfrom local_text_embedding.bge import BgeEncoder\n\nfrom .benchmark import freeze_corpus, run_benchmark\nfrom .window import WindowEncoder\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Require explicit corpus, model and output locations",
      "path": "src/chunk_size_benchmark/cli.py",
      "blockId": "src/chunk_size_benchmark/cli.py#block2",
      "phase": "05 · Expose the benchmark command",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom pathlib import Path\n\nfrom local_text_embedding.bge import BgeEncoder\n\nfrom .benchmark import freeze_corpus, run_benchmark\nfrom .window import WindowEncoder\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run the frozen three-size retrieval benchmark.\")\n    parser.add_argument(\"--corpus-project\", type=Path, required=True)\n    parser.add_argument(\"--model-dir\", type=Path, required=True)\n    parser.add_argument(\"--output\", type=Path, required=True)\n    args = parser.parse_args()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Validate input paths and execute the full experiment",
      "path": "src/chunk_size_benchmark/cli.py",
      "blockId": "src/chunk_size_benchmark/cli.py#block3",
      "phase": "05 · Expose the benchmark command",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom pathlib import Path\n\nfrom local_text_embedding.bge import BgeEncoder\n\nfrom .benchmark import freeze_corpus, run_benchmark\nfrom .window import WindowEncoder\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run the frozen three-size retrieval benchmark.\")\n    parser.add_argument(\"--corpus-project\", type=Path, required=True)\n    parser.add_argument(\"--model-dir\", type=Path, required=True)\n    parser.add_argument(\"--output\", type=Path, required=True)\n    args = parser.parse_args()\n    try:\n        if args.output.exists():\n            raise ValueError(\"Output already exists; choose a new report path.\")\n        pages, questions, fingerprint = freeze_corpus(args.corpus_project)\n        encoder = WindowEncoder(BgeEncoder(args.model_dir))\n        report = run_benchmark(pages, questions, fingerprint, encoder,\n                               progress=lambda message: print(message, file=sys.stderr, flush=True))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Write every observation and print a compact summary",
      "path": "src/chunk_size_benchmark/cli.py",
      "blockId": "src/chunk_size_benchmark/cli.py#block4",
      "phase": "05 · Expose the benchmark command",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom pathlib import Path\n\nfrom local_text_embedding.bge import BgeEncoder\n\nfrom .benchmark import freeze_corpus, run_benchmark\nfrom .window import WindowEncoder\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run the frozen three-size retrieval benchmark.\")\n    parser.add_argument(\"--corpus-project\", type=Path, required=True)\n    parser.add_argument(\"--model-dir\", type=Path, required=True)\n    parser.add_argument(\"--output\", type=Path, required=True)\n    args = parser.parse_args()\n    try:\n        if args.output.exists():\n            raise ValueError(\"Output already exists; choose a new report path.\")\n        pages, questions, fingerprint = freeze_corpus(args.corpus_project)\n        encoder = WindowEncoder(BgeEncoder(args.model_dir))\n        report = run_benchmark(pages, questions, fingerprint, encoder,\n                               progress=lambda message: print(message, file=sys.stderr, flush=True))\n        with args.output.open(\"x\", encoding=\"utf-8\") as handle:\n            json.dump(report, handle, indent=2, ensure_ascii=False)\n            handle.write(\"\\n\")\n        summary = [{key: c[key] for key in (\"chunk_size\", \"target_overlap\", \"point_count\",\n                    \"multi_window_chunks\", \"hit_count\", \"question_count\", \"hit_rate_at_5\")}\n                   for c in report[\"configs\"]]\n        print(json.dumps({\"configs\": summary, \"winning_sizes\": report[\"winning_sizes\"]}, indent=2))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Report failures and finish the console command",
      "path": "src/chunk_size_benchmark/cli.py",
      "blockId": "src/chunk_size_benchmark/cli.py#block5",
      "phase": "05 · Expose the benchmark command",
      "snapshot": "import argparse\nimport json\nimport sys\nfrom pathlib import Path\n\nfrom local_text_embedding.bge import BgeEncoder\n\nfrom .benchmark import freeze_corpus, run_benchmark\nfrom .window import WindowEncoder\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run the frozen three-size retrieval benchmark.\")\n    parser.add_argument(\"--corpus-project\", type=Path, required=True)\n    parser.add_argument(\"--model-dir\", type=Path, required=True)\n    parser.add_argument(\"--output\", type=Path, required=True)\n    args = parser.parse_args()\n    try:\n        if args.output.exists():\n            raise ValueError(\"Output already exists; choose a new report path.\")\n        pages, questions, fingerprint = freeze_corpus(args.corpus_project)\n        encoder = WindowEncoder(BgeEncoder(args.model_dir))\n        report = run_benchmark(pages, questions, fingerprint, encoder,\n                               progress=lambda message: print(message, file=sys.stderr, flush=True))\n        with args.output.open(\"x\", encoding=\"utf-8\") as handle:\n            json.dump(report, handle, indent=2, ensure_ascii=False)\n            handle.write(\"\\n\")\n        summary = [{key: c[key] for key in (\"chunk_size\", \"target_overlap\", \"point_count\",\n                    \"multi_window_chunks\", \"hit_count\", \"question_count\", \"hit_rate_at_5\")}\n                   for c in report[\"configs\"]]\n        print(json.dumps({\"configs\": summary, \"winning_sizes\": report[\"winning_sizes\"]}, indent=2))\n    except (OSError, ValueError, RuntimeError, KeyError, TypeError) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n    return 0\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:tests/test_benchmark.py",
      "kind": "file",
      "title": "Create tests/test_benchmark.py",
      "path": "tests/test_benchmark.py",
      "blockId": null,
      "phase": "06 · Verify metric and window behavior",
      "snapshot": "",
      "command": "touch tests/test_benchmark.py",
      "output": "Expected: empty tests/test_benchmark.py created."
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Import metric, window and real benchmark test interfaces",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block1",
      "phase": "06 · Verify metric and window behavior",
      "snapshot": "from types import SimpleNamespace\n\nimport pytest\n\nfrom local_text_embedding.records import Embedding\nfrom page_ingest.records import PageRecord\n\nfrom chunk_size_benchmark.benchmark import run_benchmark\nfrom chunk_size_benchmark.metrics import GoldQuestion, hit_at_k, hit_rate, winners\nfrom chunk_size_benchmark.window import MAX_TOKENS, POLICY, WindowEncoder, windows\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Define a deterministic tokenizer for limit checks",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block2",
      "phase": "06 · Verify metric and window behavior",
      "snapshot": "from types import SimpleNamespace\n\nimport pytest\n\nfrom local_text_embedding.records import Embedding\nfrom page_ingest.records import PageRecord\n\nfrom chunk_size_benchmark.benchmark import run_benchmark\nfrom chunk_size_benchmark.metrics import GoldQuestion, hit_at_k, hit_rate, winners\nfrom chunk_size_benchmark.window import MAX_TOKENS, POLICY, WindowEncoder, windows\n\n\nclass CharTokenizer:\n    def encode(self, text, add_special_tokens=True):\n        count = len(text) + (2 if add_special_tokens else 0)\n        return SimpleNamespace(ids=list(range(count)), offsets=[(i, i + 1) for i in range(len(text))])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:57",
      "kind": "block",
      "title": "Define a predictable geometry encoder for the fixture",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block3",
      "phase": "06 · Verify metric and window behavior",
      "snapshot": "from types import SimpleNamespace\n\nimport pytest\n\nfrom local_text_embedding.records import Embedding\nfrom page_ingest.records import PageRecord\n\nfrom chunk_size_benchmark.benchmark import run_benchmark\nfrom chunk_size_benchmark.metrics import GoldQuestion, hit_at_k, hit_rate, winners\nfrom chunk_size_benchmark.window import MAX_TOKENS, POLICY, WindowEncoder, windows\n\n\nclass CharTokenizer:\n    def encode(self, text, add_special_tokens=True):\n        count = len(text) + (2 if add_special_tokens else 0)\n        return SimpleNamespace(ids=list(range(count)), offsets=[(i, i + 1) for i in range(len(text))])\n\n\nclass ToyEncoder:\n    model_id = \"test:geometry-v1\"\n    tokenizer = CharTokenizer()\n\n    def encode(self, text, *, query=False):\n        if len(self.tokenizer.encode(text).ids) > MAX_TOKENS:\n            raise ValueError(\"Too many tokens.\")\n        vector = (1.0, 0.0) if \"database\" in text else (0.0, 1.0)\n        return Embedding(self.model_id, vector)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Check an exact file-page match within the cutoff",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block4",
      "phase": "06 · Verify metric and window behavior",
      "snapshot": "from types import SimpleNamespace\n\nimport pytest\n\nfrom local_text_embedding.records import Embedding\nfrom page_ingest.records import PageRecord\n\nfrom chunk_size_benchmark.benchmark import run_benchmark\nfrom chunk_size_benchmark.metrics import GoldQuestion, hit_at_k, hit_rate, winners\nfrom chunk_size_benchmark.window import MAX_TOKENS, POLICY, WindowEncoder, windows\n\n\nclass CharTokenizer:\n    def encode(self, text, add_special_tokens=True):\n        count = len(text) + (2 if add_special_tokens else 0)\n        return SimpleNamespace(ids=list(range(count)), offsets=[(i, i + 1) for i in range(len(text))])\n\n\nclass ToyEncoder:\n    model_id = \"test:geometry-v1\"\n    tokenizer = CharTokenizer()\n\n    def encode(self, text, *, query=False):\n        if len(self.tokenizer.encode(text).ids) > MAX_TOKENS:\n            raise ValueError(\"Too many tokens.\")\n        vector = (1.0, 0.0) if \"database\" in text else (0.0, 1.0)\n        return Embedding(self.model_id, vector)\n\n\ndef test_exact_page_hit_at_five():\n    gold = (\"a.pdf\", 2)\n    ranked = [(\"b.pdf\", 2), (\"a.pdf\", 1), (\"a.pdf\", 2)]\n    assert hit_at_k(gold, ranked, 5)\n    assert not hit_at_k(gold, ranked, 2)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Prove the sixth-ranked gold page is a miss",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block5",
      "phase": "06 · Verify metric and window behavior",
      "snapshot": "from types import SimpleNamespace\n\nimport pytest\n\nfrom local_text_embedding.records import Embedding\nfrom page_ingest.records import PageRecord\n\nfrom chunk_size_benchmark.benchmark import run_benchmark\nfrom chunk_size_benchmark.metrics import GoldQuestion, hit_at_k, hit_rate, winners\nfrom chunk_size_benchmark.window import MAX_TOKENS, POLICY, WindowEncoder, windows\n\n\nclass CharTokenizer:\n    def encode(self, text, add_special_tokens=True):\n        count = len(text) + (2 if add_special_tokens else 0)\n        return SimpleNamespace(ids=list(range(count)), offsets=[(i, i + 1) for i in range(len(text))])\n\n\nclass ToyEncoder:\n    model_id = \"test:geometry-v1\"\n    tokenizer = CharTokenizer()\n\n    def encode(self, text, *, query=False):\n        if len(self.tokenizer.encode(text).ids) > MAX_TOKENS:\n            raise ValueError(\"Too many tokens.\")\n        vector = (1.0, 0.0) if \"database\" in text else (0.0, 1.0)\n        return Embedding(self.model_id, vector)\n\n\ndef test_exact_page_hit_at_five():\n    gold = (\"a.pdf\", 2)\n    ranked = [(\"b.pdf\", 2), (\"a.pdf\", 1), (\"a.pdf\", 2)]\n    assert hit_at_k(gold, ranked, 5)\n    assert not hit_at_k(gold, ranked, 2)\n\n\ndef test_rank_six_is_not_a_hit():\n    gold = (\"a.pdf\", 2)\n    ranked = [(\"a.pdf\", 1)] * 5 + [gold]\n    assert not hit_at_k(gold, ranked, 5)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Count duplicated gold chunks once per question",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block6",
      "phase": "06 · Verify metric and window behavior",
      "snapshot": "from types import SimpleNamespace\n\nimport pytest\n\nfrom local_text_embedding.records import Embedding\nfrom page_ingest.records import PageRecord\n\nfrom chunk_size_benchmark.benchmark import run_benchmark\nfrom chunk_size_benchmark.metrics import GoldQuestion, hit_at_k, hit_rate, winners\nfrom chunk_size_benchmark.window import MAX_TOKENS, POLICY, WindowEncoder, windows\n\n\nclass CharTokenizer:\n    def encode(self, text, add_special_tokens=True):\n        count = len(text) + (2 if add_special_tokens else 0)\n        return SimpleNamespace(ids=list(range(count)), offsets=[(i, i + 1) for i in range(len(text))])\n\n\nclass ToyEncoder:\n    model_id = \"test:geometry-v1\"\n    tokenizer = CharTokenizer()\n\n    def encode(self, text, *, query=False):\n        if len(self.tokenizer.encode(text).ids) > MAX_TOKENS:\n            raise ValueError(\"Too many tokens.\")\n        vector = (1.0, 0.0) if \"database\" in text else (0.0, 1.0)\n        return Embedding(self.model_id, vector)\n\n\ndef test_exact_page_hit_at_five():\n    gold = (\"a.pdf\", 2)\n    ranked = [(\"b.pdf\", 2), (\"a.pdf\", 1), (\"a.pdf\", 2)]\n    assert hit_at_k(gold, ranked, 5)\n    assert not hit_at_k(gold, ranked, 2)\n\n\ndef test_rank_six_is_not_a_hit():\n    gold = (\"a.pdf\", 2)\n    ranked = [(\"a.pdf\", 1)] * 5 + [gold]\n    assert not hit_at_k(gold, ranked, 5)\n\n\ndef test_duplicate_chunks_count_once_per_question():\n    gold = (\"a.pdf\", 2)\n    assert hit_rate({\"Q1\", \"Q2\"}, {\"Q1\": hit_at_k(gold, [gold] * 5, 5), \"Q2\": False}) == 0.5\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Reject invalid cutoff values",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block7",
      "phase": "06 · Verify metric and window behavior",
      "snapshot": "from types import SimpleNamespace\n\nimport pytest\n\nfrom local_text_embedding.records import Embedding\nfrom page_ingest.records import PageRecord\n\nfrom chunk_size_benchmark.benchmark import run_benchmark\nfrom chunk_size_benchmark.metrics import GoldQuestion, hit_at_k, hit_rate, winners\nfrom chunk_size_benchmark.window import MAX_TOKENS, POLICY, WindowEncoder, windows\n\n\nclass CharTokenizer:\n    def encode(self, text, add_special_tokens=True):\n        count = len(text) + (2 if add_special_tokens else 0)\n        return SimpleNamespace(ids=list(range(count)), offsets=[(i, i + 1) for i in range(len(text))])\n\n\nclass ToyEncoder:\n    model_id = \"test:geometry-v1\"\n    tokenizer = CharTokenizer()\n\n    def encode(self, text, *, query=False):\n        if len(self.tokenizer.encode(text).ids) > MAX_TOKENS:\n            raise ValueError(\"Too many tokens.\")\n        vector = (1.0, 0.0) if \"database\" in text else (0.0, 1.0)\n        return Embedding(self.model_id, vector)\n\n\ndef test_exact_page_hit_at_five():\n    gold = (\"a.pdf\", 2)\n    ranked = [(\"b.pdf\", 2), (\"a.pdf\", 1), (\"a.pdf\", 2)]\n    assert hit_at_k(gold, ranked, 5)\n    assert not hit_at_k(gold, ranked, 2)\n\n\ndef test_rank_six_is_not_a_hit():\n    gold = (\"a.pdf\", 2)\n    ranked = [(\"a.pdf\", 1)] * 5 + [gold]\n    assert not hit_at_k(gold, ranked, 5)\n\n\ndef test_duplicate_chunks_count_once_per_question():\n    gold = (\"a.pdf\", 2)\n    assert hit_rate({\"Q1\", \"Q2\"}, {\"Q1\": hit_at_k(gold, [gold] * 5, 5), \"Q2\": False}) == 0.5\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 1.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        hit_at_k((\"a.pdf\", 1), [], k)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Reject incomplete, extra and invalid outcome sets",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block8",
      "phase": "06 · Verify metric and window behavior",
      "snapshot": "from types import SimpleNamespace\n\nimport pytest\n\nfrom local_text_embedding.records import Embedding\nfrom page_ingest.records import PageRecord\n\nfrom chunk_size_benchmark.benchmark import run_benchmark\nfrom chunk_size_benchmark.metrics import GoldQuestion, hit_at_k, hit_rate, winners\nfrom chunk_size_benchmark.window import MAX_TOKENS, POLICY, WindowEncoder, windows\n\n\nclass CharTokenizer:\n    def encode(self, text, add_special_tokens=True):\n        count = len(text) + (2 if add_special_tokens else 0)\n        return SimpleNamespace(ids=list(range(count)), offsets=[(i, i + 1) for i in range(len(text))])\n\n\nclass ToyEncoder:\n    model_id = \"test:geometry-v1\"\n    tokenizer = CharTokenizer()\n\n    def encode(self, text, *, query=False):\n        if len(self.tokenizer.encode(text).ids) > MAX_TOKENS:\n            raise ValueError(\"Too many tokens.\")\n        vector = (1.0, 0.0) if \"database\" in text else (0.0, 1.0)\n        return Embedding(self.model_id, vector)\n\n\ndef test_exact_page_hit_at_five():\n    gold = (\"a.pdf\", 2)\n    ranked = [(\"b.pdf\", 2), (\"a.pdf\", 1), (\"a.pdf\", 2)]\n    assert hit_at_k(gold, ranked, 5)\n    assert not hit_at_k(gold, ranked, 2)\n\n\ndef test_rank_six_is_not_a_hit():\n    gold = (\"a.pdf\", 2)\n    ranked = [(\"a.pdf\", 1)] * 5 + [gold]\n    assert not hit_at_k(gold, ranked, 5)\n\n\ndef test_duplicate_chunks_count_once_per_question():\n    gold = (\"a.pdf\", 2)\n    assert hit_rate({\"Q1\", \"Q2\"}, {\"Q1\": hit_at_k(gold, [gold] * 5, 5), \"Q2\": False}) == 0.5\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 1.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        hit_at_k((\"a.pdf\", 1), [], k)\n\n\n@pytest.mark.parametrize(\"ids,outcomes\", [\n    (set(), {}), ({\"Q1\"}, {}), ({\"Q1\"}, {\"Q1\": True, \"Q2\": False}),\n    ({\"Q1\"}, {\"Q1\": 1}),\n])\ndef test_invalid_outcome_denominator(ids, outcomes):\n    with pytest.raises(ValueError):\n        hit_rate(ids, outcomes)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Verify unique winners, ties and empty retrieval misses",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block9",
      "phase": "06 · Verify metric and window behavior",
      "snapshot": "from types import SimpleNamespace\n\nimport pytest\n\nfrom local_text_embedding.records import Embedding\nfrom page_ingest.records import PageRecord\n\nfrom chunk_size_benchmark.benchmark import run_benchmark\nfrom chunk_size_benchmark.metrics import GoldQuestion, hit_at_k, hit_rate, winners\nfrom chunk_size_benchmark.window import MAX_TOKENS, POLICY, WindowEncoder, windows\n\n\nclass CharTokenizer:\n    def encode(self, text, add_special_tokens=True):\n        count = len(text) + (2 if add_special_tokens else 0)\n        return SimpleNamespace(ids=list(range(count)), offsets=[(i, i + 1) for i in range(len(text))])\n\n\nclass ToyEncoder:\n    model_id = \"test:geometry-v1\"\n    tokenizer = CharTokenizer()\n\n    def encode(self, text, *, query=False):\n        if len(self.tokenizer.encode(text).ids) > MAX_TOKENS:\n            raise ValueError(\"Too many tokens.\")\n        vector = (1.0, 0.0) if \"database\" in text else (0.0, 1.0)\n        return Embedding(self.model_id, vector)\n\n\ndef test_exact_page_hit_at_five():\n    gold = (\"a.pdf\", 2)\n    ranked = [(\"b.pdf\", 2), (\"a.pdf\", 1), (\"a.pdf\", 2)]\n    assert hit_at_k(gold, ranked, 5)\n    assert not hit_at_k(gold, ranked, 2)\n\n\ndef test_rank_six_is_not_a_hit():\n    gold = (\"a.pdf\", 2)\n    ranked = [(\"a.pdf\", 1)] * 5 + [gold]\n    assert not hit_at_k(gold, ranked, 5)\n\n\ndef test_duplicate_chunks_count_once_per_question():\n    gold = (\"a.pdf\", 2)\n    assert hit_rate({\"Q1\", \"Q2\"}, {\"Q1\": hit_at_k(gold, [gold] * 5, 5), \"Q2\": False}) == 0.5\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 1.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        hit_at_k((\"a.pdf\", 1), [], k)\n\n\n@pytest.mark.parametrize(\"ids,outcomes\", [\n    (set(), {}), ({\"Q1\"}, {}), ({\"Q1\"}, {\"Q1\": True, \"Q2\": False}),\n    ({\"Q1\"}, {\"Q1\": 1}),\n])\ndef test_invalid_outcome_denominator(ids, outcomes):\n    with pytest.raises(ValueError):\n        hit_rate(ids, outcomes)\n\n\ndef test_winner_and_tie_are_measured():\n    assert winners({256: 12, 512: 14, 1024: 13}) == [512]\n    assert winners({256: 14, 512: 10, 1024: 14}) == [256, 1024]\n\n\ndef test_empty_results_are_miss():\n    assert not hit_at_k((\"a.pdf\", 1), [], 5)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:64",
      "kind": "block",
      "title": "Reassemble a long passage and check every model window",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block10",
      "phase": "06 · Verify metric and window behavior",
      "snapshot": "from types import SimpleNamespace\n\nimport pytest\n\nfrom local_text_embedding.records import Embedding\nfrom page_ingest.records import PageRecord\n\nfrom chunk_size_benchmark.benchmark import run_benchmark\nfrom chunk_size_benchmark.metrics import GoldQuestion, hit_at_k, hit_rate, winners\nfrom chunk_size_benchmark.window import MAX_TOKENS, POLICY, WindowEncoder, windows\n\n\nclass CharTokenizer:\n    def encode(self, text, add_special_tokens=True):\n        count = len(text) + (2 if add_special_tokens else 0)\n        return SimpleNamespace(ids=list(range(count)), offsets=[(i, i + 1) for i in range(len(text))])\n\n\nclass ToyEncoder:\n    model_id = \"test:geometry-v1\"\n    tokenizer = CharTokenizer()\n\n    def encode(self, text, *, query=False):\n        if len(self.tokenizer.encode(text).ids) > MAX_TOKENS:\n            raise ValueError(\"Too many tokens.\")\n        vector = (1.0, 0.0) if \"database\" in text else (0.0, 1.0)\n        return Embedding(self.model_id, vector)\n\n\ndef test_exact_page_hit_at_five():\n    gold = (\"a.pdf\", 2)\n    ranked = [(\"b.pdf\", 2), (\"a.pdf\", 1), (\"a.pdf\", 2)]\n    assert hit_at_k(gold, ranked, 5)\n    assert not hit_at_k(gold, ranked, 2)\n\n\ndef test_rank_six_is_not_a_hit():\n    gold = (\"a.pdf\", 2)\n    ranked = [(\"a.pdf\", 1)] * 5 + [gold]\n    assert not hit_at_k(gold, ranked, 5)\n\n\ndef test_duplicate_chunks_count_once_per_question():\n    gold = (\"a.pdf\", 2)\n    assert hit_rate({\"Q1\", \"Q2\"}, {\"Q1\": hit_at_k(gold, [gold] * 5, 5), \"Q2\": False}) == 0.5\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 1.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        hit_at_k((\"a.pdf\", 1), [], k)\n\n\n@pytest.mark.parametrize(\"ids,outcomes\", [\n    (set(), {}), ({\"Q1\"}, {}), ({\"Q1\"}, {\"Q1\": True, \"Q2\": False}),\n    ({\"Q1\"}, {\"Q1\": 1}),\n])\ndef test_invalid_outcome_denominator(ids, outcomes):\n    with pytest.raises(ValueError):\n        hit_rate(ids, outcomes)\n\n\ndef test_winner_and_tie_are_measured():\n    assert winners({256: 12, 512: 14, 1024: 13}) == [512]\n    assert winners({256: 14, 512: 10, 1024: 14}) == [256, 1024]\n\n\ndef test_empty_results_are_miss():\n    assert not hit_at_k((\"a.pdf\", 1), [], 5)\n\n\ndef test_window_no_character_loss_and_limit():\n    text = \"database \" * 180 + \"end\"\n    parts = windows(text, CharTokenizer())\n    assert len(parts) > 1 and \"\".join(parts) == text\n    assert all(len(CharTokenizer().encode(p).ids) <= MAX_TOKENS for p in parts)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Check short single-window passages and reject blank input",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block11",
      "phase": "06 · Verify metric and window behavior",
      "snapshot": "from types import SimpleNamespace\n\nimport pytest\n\nfrom local_text_embedding.records import Embedding\nfrom page_ingest.records import PageRecord\n\nfrom chunk_size_benchmark.benchmark import run_benchmark\nfrom chunk_size_benchmark.metrics import GoldQuestion, hit_at_k, hit_rate, winners\nfrom chunk_size_benchmark.window import MAX_TOKENS, POLICY, WindowEncoder, windows\n\n\nclass CharTokenizer:\n    def encode(self, text, add_special_tokens=True):\n        count = len(text) + (2 if add_special_tokens else 0)\n        return SimpleNamespace(ids=list(range(count)), offsets=[(i, i + 1) for i in range(len(text))])\n\n\nclass ToyEncoder:\n    model_id = \"test:geometry-v1\"\n    tokenizer = CharTokenizer()\n\n    def encode(self, text, *, query=False):\n        if len(self.tokenizer.encode(text).ids) > MAX_TOKENS:\n            raise ValueError(\"Too many tokens.\")\n        vector = (1.0, 0.0) if \"database\" in text else (0.0, 1.0)\n        return Embedding(self.model_id, vector)\n\n\ndef test_exact_page_hit_at_five():\n    gold = (\"a.pdf\", 2)\n    ranked = [(\"b.pdf\", 2), (\"a.pdf\", 1), (\"a.pdf\", 2)]\n    assert hit_at_k(gold, ranked, 5)\n    assert not hit_at_k(gold, ranked, 2)\n\n\ndef test_rank_six_is_not_a_hit():\n    gold = (\"a.pdf\", 2)\n    ranked = [(\"a.pdf\", 1)] * 5 + [gold]\n    assert not hit_at_k(gold, ranked, 5)\n\n\ndef test_duplicate_chunks_count_once_per_question():\n    gold = (\"a.pdf\", 2)\n    assert hit_rate({\"Q1\", \"Q2\"}, {\"Q1\": hit_at_k(gold, [gold] * 5, 5), \"Q2\": False}) == 0.5\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 1.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        hit_at_k((\"a.pdf\", 1), [], k)\n\n\n@pytest.mark.parametrize(\"ids,outcomes\", [\n    (set(), {}), ({\"Q1\"}, {}), ({\"Q1\"}, {\"Q1\": True, \"Q2\": False}),\n    ({\"Q1\"}, {\"Q1\": 1}),\n])\ndef test_invalid_outcome_denominator(ids, outcomes):\n    with pytest.raises(ValueError):\n        hit_rate(ids, outcomes)\n\n\ndef test_winner_and_tie_are_measured():\n    assert winners({256: 12, 512: 14, 1024: 13}) == [512]\n    assert winners({256: 14, 512: 10, 1024: 14}) == [256, 1024]\n\n\ndef test_empty_results_are_miss():\n    assert not hit_at_k((\"a.pdf\", 1), [], 5)\n\n\ndef test_window_no_character_loss_and_limit():\n    text = \"database \" * 180 + \"end\"\n    parts = windows(text, CharTokenizer())\n    assert len(parts) > 1 and \"\".join(parts) == text\n    assert all(len(CharTokenizer().encode(p).ids) <= MAX_TOKENS for p in parts)\n\n\ndef test_window_single_pass_and_empty_guard():\n    assert windows(\"database\", CharTokenizer()) == [\"database\"]\n    with pytest.raises(ValueError, match=\"empty\"):\n        windows(\"   \", CharTokenizer())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Verify pooled and query vectors use the same policy identity",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block12",
      "phase": "06 · Verify metric and window behavior",
      "snapshot": "from types import SimpleNamespace\n\nimport pytest\n\nfrom local_text_embedding.records import Embedding\nfrom page_ingest.records import PageRecord\n\nfrom chunk_size_benchmark.benchmark import run_benchmark\nfrom chunk_size_benchmark.metrics import GoldQuestion, hit_at_k, hit_rate, winners\nfrom chunk_size_benchmark.window import MAX_TOKENS, POLICY, WindowEncoder, windows\n\n\nclass CharTokenizer:\n    def encode(self, text, add_special_tokens=True):\n        count = len(text) + (2 if add_special_tokens else 0)\n        return SimpleNamespace(ids=list(range(count)), offsets=[(i, i + 1) for i in range(len(text))])\n\n\nclass ToyEncoder:\n    model_id = \"test:geometry-v1\"\n    tokenizer = CharTokenizer()\n\n    def encode(self, text, *, query=False):\n        if len(self.tokenizer.encode(text).ids) > MAX_TOKENS:\n            raise ValueError(\"Too many tokens.\")\n        vector = (1.0, 0.0) if \"database\" in text else (0.0, 1.0)\n        return Embedding(self.model_id, vector)\n\n\ndef test_exact_page_hit_at_five():\n    gold = (\"a.pdf\", 2)\n    ranked = [(\"b.pdf\", 2), (\"a.pdf\", 1), (\"a.pdf\", 2)]\n    assert hit_at_k(gold, ranked, 5)\n    assert not hit_at_k(gold, ranked, 2)\n\n\ndef test_rank_six_is_not_a_hit():\n    gold = (\"a.pdf\", 2)\n    ranked = [(\"a.pdf\", 1)] * 5 + [gold]\n    assert not hit_at_k(gold, ranked, 5)\n\n\ndef test_duplicate_chunks_count_once_per_question():\n    gold = (\"a.pdf\", 2)\n    assert hit_rate({\"Q1\", \"Q2\"}, {\"Q1\": hit_at_k(gold, [gold] * 5, 5), \"Q2\": False}) == 0.5\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 1.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        hit_at_k((\"a.pdf\", 1), [], k)\n\n\n@pytest.mark.parametrize(\"ids,outcomes\", [\n    (set(), {}), ({\"Q1\"}, {}), ({\"Q1\"}, {\"Q1\": True, \"Q2\": False}),\n    ({\"Q1\"}, {\"Q1\": 1}),\n])\ndef test_invalid_outcome_denominator(ids, outcomes):\n    with pytest.raises(ValueError):\n        hit_rate(ids, outcomes)\n\n\ndef test_winner_and_tie_are_measured():\n    assert winners({256: 12, 512: 14, 1024: 13}) == [512]\n    assert winners({256: 14, 512: 10, 1024: 14}) == [256, 1024]\n\n\ndef test_empty_results_are_miss():\n    assert not hit_at_k((\"a.pdf\", 1), [], 5)\n\n\ndef test_window_no_character_loss_and_limit():\n    text = \"database \" * 180 + \"end\"\n    parts = windows(text, CharTokenizer())\n    assert len(parts) > 1 and \"\".join(parts) == text\n    assert all(len(CharTokenizer().encode(p).ids) <= MAX_TOKENS for p in parts)\n\n\ndef test_window_single_pass_and_empty_guard():\n    assert windows(\"database\", CharTokenizer()) == [\"database\"]\n    with pytest.raises(ValueError, match=\"empty\"):\n        windows(\"   \", CharTokenizer())\n\n\ndef test_pooled_chunks_and_query_share_policy_identity():\n    encoder = WindowEncoder(ToyEncoder())\n    text = \"database \" * 180 + \"end\"\n    doc = encoder.encode(text)\n    query = encoder.encode(\"database\", query=True)\n    assert encoder.window_counts[text] > 1\n    assert doc.model_id == query.model_id == ToyEncoder.model_id + \":\" + POLICY\n    assert doc.values[0] ** 2 + doc.values[1] ** 2 == pytest.approx(1)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Run three real Qdrant fixture indexes with identical inputs",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block13",
      "phase": "06 · Verify metric and window behavior",
      "snapshot": "from types import SimpleNamespace\n\nimport pytest\n\nfrom local_text_embedding.records import Embedding\nfrom page_ingest.records import PageRecord\n\nfrom chunk_size_benchmark.benchmark import run_benchmark\nfrom chunk_size_benchmark.metrics import GoldQuestion, hit_at_k, hit_rate, winners\nfrom chunk_size_benchmark.window import MAX_TOKENS, POLICY, WindowEncoder, windows\n\n\nclass CharTokenizer:\n    def encode(self, text, add_special_tokens=True):\n        count = len(text) + (2 if add_special_tokens else 0)\n        return SimpleNamespace(ids=list(range(count)), offsets=[(i, i + 1) for i in range(len(text))])\n\n\nclass ToyEncoder:\n    model_id = \"test:geometry-v1\"\n    tokenizer = CharTokenizer()\n\n    def encode(self, text, *, query=False):\n        if len(self.tokenizer.encode(text).ids) > MAX_TOKENS:\n            raise ValueError(\"Too many tokens.\")\n        vector = (1.0, 0.0) if \"database\" in text else (0.0, 1.0)\n        return Embedding(self.model_id, vector)\n\n\ndef test_exact_page_hit_at_five():\n    gold = (\"a.pdf\", 2)\n    ranked = [(\"b.pdf\", 2), (\"a.pdf\", 1), (\"a.pdf\", 2)]\n    assert hit_at_k(gold, ranked, 5)\n    assert not hit_at_k(gold, ranked, 2)\n\n\ndef test_rank_six_is_not_a_hit():\n    gold = (\"a.pdf\", 2)\n    ranked = [(\"a.pdf\", 1)] * 5 + [gold]\n    assert not hit_at_k(gold, ranked, 5)\n\n\ndef test_duplicate_chunks_count_once_per_question():\n    gold = (\"a.pdf\", 2)\n    assert hit_rate({\"Q1\", \"Q2\"}, {\"Q1\": hit_at_k(gold, [gold] * 5, 5), \"Q2\": False}) == 0.5\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 1.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        hit_at_k((\"a.pdf\", 1), [], k)\n\n\n@pytest.mark.parametrize(\"ids,outcomes\", [\n    (set(), {}), ({\"Q1\"}, {}), ({\"Q1\"}, {\"Q1\": True, \"Q2\": False}),\n    ({\"Q1\"}, {\"Q1\": 1}),\n])\ndef test_invalid_outcome_denominator(ids, outcomes):\n    with pytest.raises(ValueError):\n        hit_rate(ids, outcomes)\n\n\ndef test_winner_and_tie_are_measured():\n    assert winners({256: 12, 512: 14, 1024: 13}) == [512]\n    assert winners({256: 14, 512: 10, 1024: 14}) == [256, 1024]\n\n\ndef test_empty_results_are_miss():\n    assert not hit_at_k((\"a.pdf\", 1), [], 5)\n\n\ndef test_window_no_character_loss_and_limit():\n    text = \"database \" * 180 + \"end\"\n    parts = windows(text, CharTokenizer())\n    assert len(parts) > 1 and \"\".join(parts) == text\n    assert all(len(CharTokenizer().encode(p).ids) <= MAX_TOKENS for p in parts)\n\n\ndef test_window_single_pass_and_empty_guard():\n    assert windows(\"database\", CharTokenizer()) == [\"database\"]\n    with pytest.raises(ValueError, match=\"empty\"):\n        windows(\"   \", CharTokenizer())\n\n\ndef test_pooled_chunks_and_query_share_policy_identity():\n    encoder = WindowEncoder(ToyEncoder())\n    text = \"database \" * 180 + \"end\"\n    doc = encoder.encode(text)\n    query = encoder.encode(\"database\", query=True)\n    assert encoder.window_counts[text] > 1\n    assert doc.model_id == query.model_id == ToyEncoder.model_id + \":\" + POLICY\n    assert doc.values[0] ** 2 + doc.values[1] ** 2 == pytest.approx(1)\n\n\ndef test_controlled_three_index_fixture():\n    pages = [PageRecord(\"a.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in [(1, \"database index enables fast search.\"), (2, \"A tropical bird eats fruit.\")]]\n    questions = (GoldQuestion(\"Q1\", \"database\", \"a.pdf\", 1),)\n    result = run_benchmark(pages, questions, {\"fixture\": \"yes\"}, WindowEncoder(ToyEncoder()))\n    assert result[\"query_ids\"] == [\"Q1\"] and result[\"k\"] == 5\n    assert result[\"winning_sizes\"] == [256, 512, 1024]\n    assert [c[\"target_overlap\"] for c in result[\"configs\"]] == [32, 64, 128]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:68",
      "kind": "block",
      "title": "Verify each fixture trial stored and retrieved the expected page",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block14",
      "phase": "06 · Verify metric and window behavior",
      "snapshot": "from types import SimpleNamespace\n\nimport pytest\n\nfrom local_text_embedding.records import Embedding\nfrom page_ingest.records import PageRecord\n\nfrom chunk_size_benchmark.benchmark import run_benchmark\nfrom chunk_size_benchmark.metrics import GoldQuestion, hit_at_k, hit_rate, winners\nfrom chunk_size_benchmark.window import MAX_TOKENS, POLICY, WindowEncoder, windows\n\n\nclass CharTokenizer:\n    def encode(self, text, add_special_tokens=True):\n        count = len(text) + (2 if add_special_tokens else 0)\n        return SimpleNamespace(ids=list(range(count)), offsets=[(i, i + 1) for i in range(len(text))])\n\n\nclass ToyEncoder:\n    model_id = \"test:geometry-v1\"\n    tokenizer = CharTokenizer()\n\n    def encode(self, text, *, query=False):\n        if len(self.tokenizer.encode(text).ids) > MAX_TOKENS:\n            raise ValueError(\"Too many tokens.\")\n        vector = (1.0, 0.0) if \"database\" in text else (0.0, 1.0)\n        return Embedding(self.model_id, vector)\n\n\ndef test_exact_page_hit_at_five():\n    gold = (\"a.pdf\", 2)\n    ranked = [(\"b.pdf\", 2), (\"a.pdf\", 1), (\"a.pdf\", 2)]\n    assert hit_at_k(gold, ranked, 5)\n    assert not hit_at_k(gold, ranked, 2)\n\n\ndef test_rank_six_is_not_a_hit():\n    gold = (\"a.pdf\", 2)\n    ranked = [(\"a.pdf\", 1)] * 5 + [gold]\n    assert not hit_at_k(gold, ranked, 5)\n\n\ndef test_duplicate_chunks_count_once_per_question():\n    gold = (\"a.pdf\", 2)\n    assert hit_rate({\"Q1\", \"Q2\"}, {\"Q1\": hit_at_k(gold, [gold] * 5, 5), \"Q2\": False}) == 0.5\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 1.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        hit_at_k((\"a.pdf\", 1), [], k)\n\n\n@pytest.mark.parametrize(\"ids,outcomes\", [\n    (set(), {}), ({\"Q1\"}, {}), ({\"Q1\"}, {\"Q1\": True, \"Q2\": False}),\n    ({\"Q1\"}, {\"Q1\": 1}),\n])\ndef test_invalid_outcome_denominator(ids, outcomes):\n    with pytest.raises(ValueError):\n        hit_rate(ids, outcomes)\n\n\ndef test_winner_and_tie_are_measured():\n    assert winners({256: 12, 512: 14, 1024: 13}) == [512]\n    assert winners({256: 14, 512: 10, 1024: 14}) == [256, 1024]\n\n\ndef test_empty_results_are_miss():\n    assert not hit_at_k((\"a.pdf\", 1), [], 5)\n\n\ndef test_window_no_character_loss_and_limit():\n    text = \"database \" * 180 + \"end\"\n    parts = windows(text, CharTokenizer())\n    assert len(parts) > 1 and \"\".join(parts) == text\n    assert all(len(CharTokenizer().encode(p).ids) <= MAX_TOKENS for p in parts)\n\n\ndef test_window_single_pass_and_empty_guard():\n    assert windows(\"database\", CharTokenizer()) == [\"database\"]\n    with pytest.raises(ValueError, match=\"empty\"):\n        windows(\"   \", CharTokenizer())\n\n\ndef test_pooled_chunks_and_query_share_policy_identity():\n    encoder = WindowEncoder(ToyEncoder())\n    text = \"database \" * 180 + \"end\"\n    doc = encoder.encode(text)\n    query = encoder.encode(\"database\", query=True)\n    assert encoder.window_counts[text] > 1\n    assert doc.model_id == query.model_id == ToyEncoder.model_id + \":\" + POLICY\n    assert doc.values[0] ** 2 + doc.values[1] ** 2 == pytest.approx(1)\n\n\ndef test_controlled_three_index_fixture():\n    pages = [PageRecord(\"a.pdf\", i, str(i), \"physical_index\", \"text\", text, text)\n             for i, text in [(1, \"database index enables fast search.\"), (2, \"A tropical bird eats fruit.\")]]\n    questions = (GoldQuestion(\"Q1\", \"database\", \"a.pdf\", 1),)\n    result = run_benchmark(pages, questions, {\"fixture\": \"yes\"}, WindowEncoder(ToyEncoder()))\n    assert result[\"query_ids\"] == [\"Q1\"] and result[\"k\"] == 5\n    assert result[\"winning_sizes\"] == [256, 512, 1024]\n    assert [c[\"target_overlap\"] for c in result[\"configs\"]] == [32, 64, 128]\n    for config in result[\"configs\"]:\n        assert config[\"point_count\"] == 2 and config[\"hit_count\"] == 1\n        assert config[\"questions\"][0][\"retrieved\"][0][\"page\"] == 1\n        assert config[\"hit_rate_at_5\"] == 1.0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:69",
      "kind": "setup",
      "title": "Install the exact locked environment",
      "path": null,
      "blockId": null,
      "phase": "07 · Run the actual corpus benchmark",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12 --link-mode copy",
      "output": "Observed: 93 packages resolved; 91 installed in the new environment."
    },
    {
      "id": "step:70",
      "kind": "setup",
      "title": "List the project directory",
      "path": null,
      "blockId": null,
      "phase": "07 · Run the actual corpus benchmark",
      "snapshot": null,
      "command": "ls -a",
      "output": "Expected: .gitignore, .venv, pyproject.toml, results, src, tests, uv.lock and README.md."
    },
    {
      "id": "step:71",
      "kind": "setup",
      "title": "Find the new Python source modules",
      "path": null,
      "blockId": null,
      "phase": "07 · Run the actual corpus benchmark",
      "snapshot": null,
      "command": "find src -name \"*.py\"",
      "output": "Expected: __init__.py, metrics.py, window.py, benchmark.py, cli.py under src/chunk_size_benchmark."
    },
    {
      "id": "step:72",
      "kind": "setup",
      "title": "Run all seventeen independent regression tests",
      "path": null,
      "blockId": null,
      "phase": "07 · Run the actual corpus benchmark",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "Observed: 17 passed."
    },
    {
      "id": "step:73",
      "kind": "setup",
      "title": "Locate the existing frozen dataset",
      "path": null,
      "blockId": null,
      "phase": "07 · Run the actual corpus benchmark",
      "snapshot": null,
      "command": "corpus_dir=../../ai-d02-m01-document-corpus/project",
      "output": "Expected: corpus_dir points to the existing M01 corpus project."
    },
    {
      "id": "step:74",
      "kind": "setup",
      "title": "Locate the verified BGE model artifacts",
      "path": null,
      "blockId": null,
      "phase": "07 · Run the actual corpus benchmark",
      "snapshot": null,
      "command": "model_dir=../../ai-d02-m04-local-text-embedding/project/model",
      "output": "Expected: model_dir points to pinned tokenizer.json and model.onnx."
    },
    {
      "id": "step:75",
      "kind": "setup",
      "title": "Run the full three-size corpus benchmark",
      "path": null,
      "blockId": null,
      "phase": "07 · Run the actual corpus benchmark",
      "snapshot": null,
      "command": "uv run --locked chunk-benchmark --corpus-project \"$corpus_dir\" --model-dir \"$model_dir\" --output benchmark.json",
      "output": "Observed actual full-corpus BGE and Qdrant run:\nSize 256: embedding 1146 chunks\nSize 256: 8/20 gold page hits\nSize 512: embedding 611 chunks\nSize 512: 6/20 gold page hits\nSize 1024: embedding 373 chunks\nSize 1024: 6/20 gold page hits\n{\n  \"configs\": [\n    {\n      \"chunk_size\": 256,\n      \"target_overlap\": 32,\n      \"point_count\": 1146,\n      \"multi_window_chunks\": 0,\n      \"hit_count\": 8,\n      \"question_count\": 20,\n      \"hit_rate_at_5\": 0.4\n    },\n    {\n      \"chunk_size\": 512,\n      \"target_overlap\": 64,\n      \"point_count\": 611,\n      \"multi_window_chunks\": 220,\n      \"hit_count\": 6,\n      \"question_count\": 20,\n      \"hit_rate_at_5\": 0.3\n    },\n    {\n      \"chunk_size\": 1024,\n      \"target_overlap\": 128,\n      \"point_count\": 373,\n      \"multi_window_chunks\": 284,\n      \"hit_count\": 6,\n      \"question_count\": 20,\n      \"hit_rate_at_5\": 0.3\n    }\n  ],\n  \"winning_sizes\": [\n    256\n  ]\n}"
    },
    {
      "id": "step:76",
      "kind": "setup",
      "title": "Inspect one frozen question across every size",
      "path": null,
      "blockId": null,
      "phase": "07 · Run the actual corpus benchmark",
      "snapshot": null,
      "command": "uv run --locked python -c 'import json; r=json.load(open(\"benchmark.json\")); print(json.dumps({str(c[\"chunk_size\"]):next(q for q in c[\"questions\"] if q[\"id\"]==\"Q03\") for c in r[\"configs\"]},indent=2))'",
      "output": "{\n  \"256\": {\n    \"id\": \"Q03\",\n    \"gold\": {\n      \"file\": \"nist-800-30r1.pdf\",\n      \"page\": 17\n    },\n    \"hit\": true,\n    \"retrieved\": [\n      {\n        \"rank\": 1,\n        \"file\": \"nist-800-30r1.pdf\",\n        \"page\": 25,\n        \"node_id\": \"8f8ddad65a0dd077dcdeb9939871f239bccb2a472ecfc20bf0b7df90ba4a6cc2\",\n        \"score\": 0.7487938108848369\n      },\n      {\n        \"rank\": 2,\n        \"file\": \"nist-800-37r2.pdf\",\n        \"page\": 91,\n        \"node_id\": \"cdd2220454f054c7321d234151f497ee28c2fa64bb911b7834a9776ef101dd50\",\n        \"score\": 0.735060158553496\n      },\n      {\n        \"rank\": 3,\n        \"file\": \"nist-800-30r1.pdf\",\n        \"page\": 11,\n        \"node_id\": \"e5952895364e4ce5cce1f9d26c2848f033f288a2ea4ff4ee8d0711be28d15ad3\",\n        \"score\": 0.7108380196756948\n      },\n      {\n        \"rank\": 4,\n        \"file\": \"nist-800-30r1.pdf\",\n        \"page\": 17,\n        \"node_id\": \"3329f34eeb8c4c84793bccc12abcefe5d2d6fe7f7acd2b028e2b238656b0c3d7\",\n        \"score\": 0.7097997496177766\n      },\n      {\n        \"rank\": 5,\n        \"file\": \"nist-800-37r2.pdf\",\n        \"page\": 62,\n        \"node_id\": \"99aaa54711310f5bd48f00514c42437cb4c6cf5ad82c3a7de786c3ed8aac3e13\",\n        \"score\": 0.7022562190000083\n      }\n    ]\n  },\n  \"512\": {\n    \"id\": \"Q03\",\n    \"gold\": {\n      \"file\": \"nist-800-30r1.pdf\",\n      \"page\": 17\n    },\n    \"hit\": false,\n    \"retrieved\": [\n      {\n        \"rank\": 1,\n        \"file\": \"nist-800-30r1.pdf\",\n        \"page\": 25,\n        \"node_id\": \"c73c44d70f34da503ee81c5fb885703fe41a8cadf8a16a5c60c22c3e880faef5\",\n        \"score\": 0.7161791200240764\n      },\n      {\n        \"rank\": 2,\n        \"file\": \"nist-800-30r1.pdf\",\n        \"page\": 93,\n        \"node_id\": \"04dfbc99f6d0dacc70d1b02e9f7a32ecdbdbf6553aab37b4ed372bb1ee5eb485\",\n        \"score\": 0.7069938820092888\n      },\n      {\n        \"rank\": 3,\n        \"file\": \"nist-800-30r1.pdf\",\n        \"page\": 37,\n        \"node_id\": \"cf67e2efb3987195ea864a869f5fbed4989fb1bdf65c9bcba1d477f9920d3617\",\n        \"score\": 0.705510968391732\n      },\n      {\n        \"rank\": 4,\n        \"file\": \"nist-800-39.pdf\",\n        \"page\": 43,\n        \"node_id\": \"45d847a205ee858f9306003fbf1c4b8729047c98ddd565bea22ccde1723319a0\",\n        \"score\": 0.6981897259424572\n      },\n      {\n        \"rank\": 5,\n        \"file\": \"nist-800-30r1.pdf\",\n        \"page\": 25,\n        \"node_id\": \"00e4196bdb40c80d468f319744cebc89d447714f709f86b0ec27e5c2a0c6a2e1\",\n        \"score\": 0.6942125237321571\n      }\n    ]\n  },\n  \"1024\": {\n    \"id\": \"Q03\",\n    \"gold\": {\n      \"file\": \"nist-800-30r1.pdf\",\n      \"page\": 17\n    },\n    \"hit\": false,\n    \"retrieved\": [\n      {\n        \"rank\": 1,\n        \"file\": \"nist-800-30r1.pdf\",\n        \"page\": 25,\n        \"node_id\": \"c700a6d7f526cafdd64434987f426ed9537daf387f1de6ac9f69757de2e514de\",\n        \"score\": 0.7226770043418344\n      },\n      {\n        \"rank\": 2,\n        \"file\": \"nist-800-30r1.pdf\",\n        \"page\": 37,\n        \"node_id\": \"61879cc9d2af21f30c0b499019735f16e12ba66b6f8ddeae3dbceda7413d148b\",\n        \"score\": 0.7122683199594293\n      },\n      {\n        \"rank\": 3,\n        \"file\": \"nist-800-39.pdf\",\n        \"page\": 13,\n        \"node_id\": \"037a1c91b35283f157d0f0dae803e83c573ee59b772e362696eba653fffd1717\",\n        \"score\": 0.7089765486934335\n      },\n      {\n        \"rank\": 4,\n        \"file\": \"nist-800-39.pdf\",\n        \"page\": 49,\n        \"node_id\": \"12acfbea2225b56b6b27ee09378dcbe9347f462260c76b2ed58f7bccac3cb6df\",\n        \"score\": 0.7084186863939229\n      },\n      {\n        \"rank\": 5,\n        \"file\": \"nist-800-30r1.pdf\",\n        \"page\": 43,\n        \"node_id\": \"e727dee4b561f2d8a142896aa7e31f5e78ee955b20f89e37b7b7570837049c08\",\n        \"score\": 0.7063263531618922\n      }\n    ]\n  }\n}"
    },
    {
      "id": "step:77",
      "kind": "setup",
      "title": "Protect an existing measured report from overwrite",
      "path": null,
      "blockId": null,
      "phase": "07 · Run the actual corpus benchmark",
      "snapshot": null,
      "command": "uv run --locked chunk-benchmark --corpus-project \"$corpus_dir\" --model-dir \"$model_dir\" --output benchmark.json",
      "output": "Observed: Error: Output already exists; choose a new report path."
    },
    {
      "id": "step:78",
      "kind": "result",
      "title": "Compare the actual benchmark results",
      "path": null,
      "blockId": null,
      "phase": "08 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:79",
      "kind": "review",
      "title": "Review your retrieval benchmark skills",
      "path": null,
      "blockId": null,
      "phase": "09 · Learning review",
      "snapshot": null,
      "command": null,
      "output": null
    }
  ],
  "edges": [
    {
      "from": "src/chunk_size_benchmark/benchmark.py#block5",
      "to": "src/chunk_size_benchmark/metrics.py#block1",
      "evidence": "freeze_corpus constructs GoldQuestion for each single-page row."
    },
    {
      "from": "src/chunk_size_benchmark/benchmark.py#block7",
      "to": "src/chunk_size_benchmark/metrics.py#block2",
      "evidence": "evaluate calls hit_at_k on the ranked page pairs."
    },
    {
      "from": "src/chunk_size_benchmark/benchmark.py#block12",
      "to": "src/chunk_size_benchmark/metrics.py#block3",
      "evidence": "run_benchmark calls hit_rate on expected IDs and Boolean outcomes."
    },
    {
      "from": "src/chunk_size_benchmark/benchmark.py#block13",
      "to": "src/chunk_size_benchmark/metrics.py#block4",
      "evidence": "run_benchmark passes per-size hit counts to winners."
    },
    {
      "from": "src/chunk_size_benchmark/window.py#block8",
      "to": "src/chunk_size_benchmark/window.py#block5",
      "evidence": "WindowEncoder.encode uses windows() before encoding."
    },
    {
      "from": "src/chunk_size_benchmark/window.py#block9",
      "to": "src/chunk_size_benchmark/window.py#block8",
      "evidence": "The merge uses the actual vectors from each window."
    },
    {
      "from": "src/chunk_size_benchmark/cli.py#block3",
      "to": "src/chunk_size_benchmark/benchmark.py#block4",
      "evidence": "CLI calls freeze_corpus."
    },
    {
      "from": "src/chunk_size_benchmark/cli.py#block3",
      "to": "src/chunk_size_benchmark/window.py#block6",
      "evidence": "CLI creates WindowEncoder with the pinned BGE encoder."
    },
    {
      "from": "src/chunk_size_benchmark/cli.py#block3",
      "to": "src/chunk_size_benchmark/benchmark.py#block8",
      "evidence": "CLI invokes run_benchmark with frozen inputs."
    },
    {
      "from": "src/chunk_size_benchmark/benchmark.py#block11",
      "to": "src/chunk_size_benchmark/benchmark.py#block6",
      "evidence": "Per-trial index is passed to evaluate."
    },
    {
      "from": "pyproject.toml#block2",
      "to": "src/chunk_size_benchmark/cli.py#block2",
      "evidence": "Console script maps to cli.main."
    },
    {
      "from": "tests/test_benchmark.py#block5",
      "to": "src/chunk_size_benchmark/metrics.py#block2",
      "evidence": "Test uses actual hit_at_k."
    },
    {
      "from": "tests/test_benchmark.py#block8",
      "to": "src/chunk_size_benchmark/metrics.py#block3",
      "evidence": "Test exercises hit_rate input validation."
    },
    {
      "from": "tests/test_benchmark.py#block10",
      "to": "src/chunk_size_benchmark/window.py#block5",
      "evidence": "Test asserts exact reconstruction."
    },
    {
      "from": "tests/test_benchmark.py#block13",
      "to": "src/chunk_size_benchmark/benchmark.py#block8",
      "evidence": "Integration test calls production run_benchmark."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
