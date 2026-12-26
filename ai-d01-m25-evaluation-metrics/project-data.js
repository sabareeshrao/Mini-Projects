window.MINI_REPLAY_DATA={
  "revision": "ai-d01-m25-evaluation-metrics-1",
  "palette": {
    "Package foundations": "#65c9a8",
    "Freeze the dataset": "#e6bd72",
    "Load and validate records": "#efb675",
    "Calculate metrics": "#8aa9ef",
    "Build the CLI": "#d2a1e6",
    "Test and verify": "#8fc5d4"
  },
  "descriptions": {
    "Package foundations": "Package foundations",
    "Freeze the dataset": "Freeze the dataset",
    "Load and validate records": "Load and validate records",
    "Calculate metrics": "Calculate metrics",
    "Build the CLI": "Build the CLI",
    "Test and verify": "Test and verify"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Application": "#a3d5ef",
    "Fixtures": "#83cbb3",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Locked package setup",
    "Application": "Typed loading and calculation",
    "Fixtures": "Independent labeled and predicted records",
    "Testing": "Actual automated checks"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Package foundations",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Pin the package builder",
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
          "comment": "Pin the package builder"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Describe the package",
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
          "comment": "Describe the package"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Expose the command",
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
          "comment": "Expose the command"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Pin the test runner",
          "start": 17,
          "end": 18,
          "highlight": [
            [
              17,
              18
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Pin the test runner"
        }
      ]
    },
    "src/eval_metrics/__init__.py": {
      "primary": "Package foundations",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/eval_metrics/__init__.py#block1",
          "name": "Publish the interface version",
          "start": 1,
          "end": 2,
          "highlight": [
            [
              1,
              2
            ]
          ],
          "domain": "Package foundations",
          "kind": "logic",
          "comment": "Publish the interface version"
        }
      ]
    },
    "fixtures/gold.jsonl": {
      "primary": "Freeze the dataset",
      "layer": "Fixtures",
      "blocks": [
        {
          "id": "fixtures/gold.jsonl#block1",
          "name": "Author four development labels",
          "start": 1,
          "end": 4,
          "highlight": [
            [
              1,
              4
            ]
          ],
          "domain": "Freeze the dataset",
          "kind": "logic",
          "comment": "Author four development labels"
        },
        {
          "id": "fixtures/gold.jsonl#block2",
          "name": "Reserve independent holdout IDs",
          "start": 5,
          "end": 6,
          "highlight": [
            [
              5,
              6
            ]
          ],
          "domain": "Freeze the dataset",
          "kind": "logic",
          "comment": "Reserve independent holdout IDs"
        }
      ]
    },
    "fixtures/manifest.json": {
      "primary": "Freeze the dataset",
      "layer": "Fixtures",
      "blocks": [
        {
          "id": "fixtures/manifest.json#block1",
          "name": "Freeze the gold dataset",
          "start": 1,
          "end": 4,
          "highlight": [
            [
              1,
              4
            ]
          ],
          "domain": "Freeze the dataset",
          "kind": "logic",
          "comment": "Freeze the gold dataset"
        }
      ]
    },
    "fixtures/dev-predictions.jsonl": {
      "primary": "Freeze the dataset",
      "layer": "Fixtures",
      "blocks": [
        {
          "id": "fixtures/dev-predictions.jsonl#block1",
          "name": "Record independent development predictions",
          "start": 1,
          "end": 4,
          "highlight": [
            [
              1,
              4
            ]
          ],
          "domain": "Freeze the dataset",
          "kind": "logic",
          "comment": "Record independent development predictions"
        }
      ]
    },
    "fixtures/holdout-predictions.jsonl": {
      "primary": "Freeze the dataset",
      "layer": "Fixtures",
      "blocks": [
        {
          "id": "fixtures/holdout-predictions.jsonl#block1",
          "name": "Represent an explicit abstention",
          "start": 1,
          "end": 2,
          "highlight": [
            [
              1,
              2
            ]
          ],
          "domain": "Freeze the dataset",
          "kind": "logic",
          "comment": "Represent an explicit abstention"
        }
      ]
    },
    "src/eval_metrics/dataset.py": {
      "primary": "Load and validate records",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/eval_metrics/dataset.py#block1",
          "name": "Import local record tools",
          "start": 1,
          "end": 6,
          "highlight": [
            [
              1,
              6
            ]
          ],
          "domain": "Load and validate records",
          "kind": "logic",
          "comment": "Import local record tools"
        },
        {
          "id": "src/eval_metrics/dataset.py#block2",
          "name": "Define the gold record",
          "start": 9,
          "end": 14,
          "highlight": [
            [
              9,
              14
            ]
          ],
          "domain": "Load and validate records",
          "kind": "logic",
          "comment": "Define the gold record"
        },
        {
          "id": "src/eval_metrics/dataset.py#block3",
          "name": "Define the prediction record",
          "start": 17,
          "end": 22,
          "highlight": [
            [
              17,
              22
            ]
          ],
          "domain": "Load and validate records",
          "kind": "logic",
          "comment": "Define the prediction record"
        },
        {
          "id": "src/eval_metrics/dataset.py#block4",
          "name": "Read JSONL objects",
          "start": 25,
          "end": 32,
          "highlight": [
            [
              25,
              32
            ]
          ],
          "domain": "Load and validate records",
          "kind": "logic",
          "comment": "Read JSONL objects"
        },
        {
          "id": "src/eval_metrics/dataset.py#block5",
          "name": "Require stable sample IDs",
          "start": 35,
          "end": 38,
          "highlight": [
            [
              35,
              38
            ]
          ],
          "domain": "Load and validate records",
          "kind": "logic",
          "comment": "Require stable sample IDs"
        },
        {
          "id": "src/eval_metrics/dataset.py#block6",
          "name": "Validate ranked and relevant IDs",
          "start": 41,
          "end": 47,
          "highlight": [
            [
              41,
              47
            ]
          ],
          "domain": "Load and validate records",
          "kind": "logic",
          "comment": "Validate ranked and relevant IDs"
        },
        {
          "id": "src/eval_metrics/dataset.py#block7",
          "name": "Require truly binary labels",
          "start": 50,
          "end": 53,
          "highlight": [
            [
              50,
              53
            ]
          ],
          "domain": "Load and validate records",
          "kind": "logic",
          "comment": "Require truly binary labels"
        },
        {
          "id": "src/eval_metrics/dataset.py#block8",
          "name": "Validate recorded latency",
          "start": 56,
          "end": 61,
          "highlight": [
            [
              56,
              61
            ]
          ],
          "domain": "Load and validate records",
          "kind": "logic",
          "comment": "Validate recorded latency"
        },
        {
          "id": "src/eval_metrics/dataset.py#block9",
          "name": "Index records by unique IDs",
          "start": 64,
          "end": 70,
          "highlight": [
            [
              64,
              70
            ]
          ],
          "domain": "Load and validate records",
          "kind": "logic",
          "comment": "Index records by unique IDs"
        },
        {
          "id": "src/eval_metrics/dataset.py#block10",
          "name": "Verify the frozen label fingerprint",
          "start": 73,
          "end": 80,
          "highlight": [
            [
              73,
              80
            ]
          ],
          "domain": "Load and validate records",
          "kind": "logic",
          "comment": "Verify the frozen label fingerprint"
        },
        {
          "id": "src/eval_metrics/dataset.py#block11",
          "name": "Validate each gold case",
          "start": 81,
          "end": 87,
          "highlight": [
            [
              81,
              87
            ]
          ],
          "domain": "Load and validate records",
          "kind": "logic",
          "comment": "Validate each gold case"
        },
        {
          "id": "src/eval_metrics/dataset.py#block12",
          "name": "Enforce nonoverlapping partitions",
          "start": 88,
          "end": 91,
          "highlight": [
            [
              88,
              91
            ]
          ],
          "domain": "Load and validate records",
          "kind": "logic",
          "comment": "Enforce nonoverlapping partitions"
        },
        {
          "id": "src/eval_metrics/dataset.py#block13",
          "name": "Check prediction dataset version",
          "start": 94,
          "end": 99,
          "highlight": [
            [
              94,
              99
            ]
          ],
          "domain": "Load and validate records",
          "kind": "logic",
          "comment": "Check prediction dataset version"
        },
        {
          "id": "src/eval_metrics/dataset.py#block14",
          "name": "Normalize predictions without changing meaning",
          "start": 100,
          "end": 103,
          "highlight": [
            [
              100,
              103
            ]
          ],
          "domain": "Load and validate records",
          "kind": "logic",
          "comment": "Normalize predictions without changing meaning"
        }
      ]
    },
    "src/eval_metrics/metrics.py": {
      "primary": "Calculate metrics",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/eval_metrics/metrics.py#block1",
          "name": "Import the metric contracts",
          "start": 1,
          "end": 4,
          "highlight": [
            [
              1,
              4
            ]
          ],
          "domain": "Calculate metrics",
          "kind": "logic",
          "comment": "Import the metric contracts"
        },
        {
          "id": "src/eval_metrics/metrics.py#block2",
          "name": "Handle undefined denominators",
          "start": 7,
          "end": 8,
          "highlight": [
            [
              7,
              8
            ]
          ],
          "domain": "Calculate metrics",
          "kind": "logic",
          "comment": "Handle undefined denominators"
        },
        {
          "id": "src/eval_metrics/metrics.py#block3",
          "name": "Validate percentile inputs",
          "start": 11,
          "end": 17,
          "highlight": [
            [
              11,
              17
            ]
          ],
          "domain": "Calculate metrics",
          "kind": "logic",
          "comment": "Validate percentile inputs"
        },
        {
          "id": "src/eval_metrics/metrics.py#block4",
          "name": "Calculate nearest-rank latency",
          "start": 18,
          "end": 21,
          "highlight": [
            [
              18,
              21
            ]
          ],
          "domain": "Calculate metrics",
          "kind": "logic",
          "comment": "Calculate nearest-rank latency"
        },
        {
          "id": "src/eval_metrics/metrics.py#block5",
          "name": "Validate the evaluation request",
          "start": 24,
          "end": 30,
          "highlight": [
            [
              24,
              30
            ]
          ],
          "domain": "Calculate metrics",
          "kind": "logic",
          "comment": "Validate the evaluation request"
        },
        {
          "id": "src/eval_metrics/metrics.py#block6",
          "name": "Match both sides by stable ID",
          "start": 31,
          "end": 36,
          "highlight": [
            [
              31,
              36
            ]
          ],
          "domain": "Calculate metrics",
          "kind": "logic",
          "comment": "Match both sides by stable ID"
        },
        {
          "id": "src/eval_metrics/metrics.py#block7",
          "name": "Initialize counters and coverage",
          "start": 38,
          "end": 43,
          "highlight": [
            [
              38,
              43
            ]
          ],
          "domain": "Calculate metrics",
          "kind": "logic",
          "comment": "Initialize counters and coverage"
        },
        {
          "id": "src/eval_metrics/metrics.py#block8",
          "name": "Count the four classification outcomes",
          "start": 44,
          "end": 51,
          "highlight": [
            [
              44,
              51
            ]
          ],
          "domain": "Calculate metrics",
          "kind": "logic",
          "comment": "Count the four classification outcomes"
        },
        {
          "id": "src/eval_metrics/metrics.py#block9",
          "name": "Count top-k hits and observed timings",
          "start": 52,
          "end": 56,
          "highlight": [
            [
              52,
              56
            ]
          ],
          "domain": "Calculate metrics",
          "kind": "logic",
          "comment": "Count top-k hits and observed timings"
        },
        {
          "id": "src/eval_metrics/metrics.py#block10",
          "name": "Report counts and accuracy",
          "start": 58,
          "end": 62,
          "highlight": [
            [
              58,
              62
            ]
          ],
          "domain": "Calculate metrics",
          "kind": "logic",
          "comment": "Report counts and accuracy"
        },
        {
          "id": "src/eval_metrics/metrics.py#block11",
          "name": "Calculate precision recall F1 and coverage",
          "start": 63,
          "end": 66,
          "highlight": [
            [
              63,
              66
            ]
          ],
          "domain": "Calculate metrics",
          "kind": "logic",
          "comment": "Calculate precision recall F1 and coverage"
        },
        {
          "id": "src/eval_metrics/metrics.py#block12",
          "name": "Calculate hit rate and latency percentiles",
          "start": 67,
          "end": 72,
          "highlight": [
            [
              67,
              72
            ]
          ],
          "domain": "Calculate metrics",
          "kind": "logic",
          "comment": "Calculate hit rate and latency percentiles"
        }
      ]
    },
    "src/eval_metrics/cli.py": {
      "primary": "Build the CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/eval_metrics/cli.py#block1",
          "name": "Import command-line dependencies",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Build the CLI",
          "kind": "logic",
          "comment": "Import command-line dependencies"
        },
        {
          "id": "src/eval_metrics/cli.py#block2",
          "name": "Declare input paths and evaluation controls",
          "start": 10,
          "end": 17,
          "highlight": [
            [
              10,
              17
            ]
          ],
          "domain": "Build the CLI",
          "kind": "logic",
          "comment": "Declare input paths and evaluation controls"
        },
        {
          "id": "src/eval_metrics/cli.py#block3",
          "name": "Load score and report controlled errors",
          "start": 18,
          "end": 24,
          "highlight": [
            [
              18,
              24
            ]
          ],
          "domain": "Build the CLI",
          "kind": "logic",
          "comment": "Load score and report controlled errors"
        },
        {
          "id": "src/eval_metrics/cli.py#block4",
          "name": "Emit the actual report as JSON",
          "start": 25,
          "end": 30,
          "highlight": [
            [
              25,
              30
            ]
          ],
          "domain": "Build the CLI",
          "kind": "logic",
          "comment": "Emit the actual report as JSON"
        }
      ]
    },
    "tests/test_metrics.py": {
      "primary": "Test and verify",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_metrics.py#block1",
          "name": "Prepare reusable test dependencies",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Prepare reusable test dependencies"
        },
        {
          "id": "tests/test_metrics.py#block2",
          "name": "Load frozen fixtures for tests",
          "start": 10,
          "end": 11,
          "highlight": [
            [
              10,
              11
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Load frozen fixtures for tests"
        },
        {
          "id": "tests/test_metrics.py#block3",
          "name": "Hand-check the confusion matrix",
          "start": 14,
          "end": 20,
          "highlight": [
            [
              14,
              20
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Hand-check the confusion matrix"
        },
        {
          "id": "tests/test_metrics.py#block4",
          "name": "Hand-check retrieval and latency",
          "start": 21,
          "end": 22,
          "highlight": [
            [
              21,
              22
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Hand-check retrieval and latency"
        },
        {
          "id": "tests/test_metrics.py#block5",
          "name": "Test abstention and undefined class rates",
          "start": 25,
          "end": 32,
          "highlight": [
            [
              25,
              32
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Test abstention and undefined class rates"
        },
        {
          "id": "tests/test_metrics.py#block6",
          "name": "Test empty denominators",
          "start": 35,
          "end": 39,
          "highlight": [
            [
              35,
              39
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Test empty denominators"
        },
        {
          "id": "tests/test_metrics.py#block7",
          "name": "Test the ranking cutoff",
          "start": 42,
          "end": 46,
          "highlight": [
            [
              42,
              46
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Test the ranking cutoff"
        },
        {
          "id": "tests/test_metrics.py#block8",
          "name": "Reject invalid top-k inputs",
          "start": 49,
          "end": 52,
          "highlight": [
            [
              49,
              52
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Reject invalid top-k inputs"
        },
        {
          "id": "tests/test_metrics.py#block9",
          "name": "Reject cross-split and missing cases",
          "start": 55,
          "end": 62,
          "highlight": [
            [
              55,
              62
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Reject cross-split and missing cases"
        },
        {
          "id": "tests/test_metrics.py#block10",
          "name": "Reject duplicate prediction IDs",
          "start": 65,
          "end": 70,
          "highlight": [
            [
              65,
              70
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Reject duplicate prediction IDs"
        },
        {
          "id": "tests/test_metrics.py#block11",
          "name": "Reject mismatched versions",
          "start": 73,
          "end": 75,
          "highlight": [
            [
              73,
              75
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Reject mismatched versions"
        },
        {
          "id": "tests/test_metrics.py#block12",
          "name": "Detect mutated gold bytes",
          "start": 78,
          "end": 82,
          "highlight": [
            [
              78,
              82
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Detect mutated gold bytes"
        },
        {
          "id": "tests/test_metrics.py#block13",
          "name": "Construct a duplicate gold fixture",
          "start": 85,
          "end": 92,
          "highlight": [
            [
              85,
              92
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Construct a duplicate gold fixture"
        },
        {
          "id": "tests/test_metrics.py#block14",
          "name": "Prove global gold ID uniqueness",
          "start": 93,
          "end": 94,
          "highlight": [
            [
              93,
              94
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Prove global gold ID uniqueness"
        },
        {
          "id": "tests/test_metrics.py#block15",
          "name": "List malformed prediction scenarios",
          "start": 97,
          "end": 100,
          "highlight": [
            [
              97,
              100
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "List malformed prediction scenarios"
        },
        {
          "id": "tests/test_metrics.py#block16",
          "name": "Check malformed input failures",
          "start": 101,
          "end": 107,
          "highlight": [
            [
              101,
              107
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Check malformed input failures"
        },
        {
          "id": "tests/test_metrics.py#block17",
          "name": "Check nearest-rank boundaries",
          "start": 110,
          "end": 115,
          "highlight": [
            [
              110,
              115
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Check nearest-rank boundaries"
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
        "src/eval_metrics/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Freeze the dataset",
      "ids": [
        "fixtures/gold.jsonl#block1",
        "fixtures/gold.jsonl#block2",
        "fixtures/manifest.json#block1",
        "fixtures/dev-predictions.jsonl#block1",
        "fixtures/holdout-predictions.jsonl#block1"
      ]
    },
    {
      "name": "03 · Load and validate records",
      "ids": [
        "src/eval_metrics/dataset.py#block1",
        "src/eval_metrics/dataset.py#block2",
        "src/eval_metrics/dataset.py#block3",
        "src/eval_metrics/dataset.py#block4",
        "src/eval_metrics/dataset.py#block5",
        "src/eval_metrics/dataset.py#block6",
        "src/eval_metrics/dataset.py#block7",
        "src/eval_metrics/dataset.py#block8",
        "src/eval_metrics/dataset.py#block9",
        "src/eval_metrics/dataset.py#block10",
        "src/eval_metrics/dataset.py#block11",
        "src/eval_metrics/dataset.py#block12",
        "src/eval_metrics/dataset.py#block13",
        "src/eval_metrics/dataset.py#block14"
      ]
    },
    {
      "name": "04 · Calculate metrics",
      "ids": [
        "src/eval_metrics/metrics.py#block1",
        "src/eval_metrics/metrics.py#block2",
        "src/eval_metrics/metrics.py#block3",
        "src/eval_metrics/metrics.py#block4",
        "src/eval_metrics/metrics.py#block5",
        "src/eval_metrics/metrics.py#block6",
        "src/eval_metrics/metrics.py#block7",
        "src/eval_metrics/metrics.py#block8",
        "src/eval_metrics/metrics.py#block9",
        "src/eval_metrics/metrics.py#block10",
        "src/eval_metrics/metrics.py#block11",
        "src/eval_metrics/metrics.py#block12"
      ]
    },
    {
      "name": "05 · Build the CLI",
      "ids": [
        "src/eval_metrics/cli.py#block1",
        "src/eval_metrics/cli.py#block2",
        "src/eval_metrics/cli.py#block3",
        "src/eval_metrics/cli.py#block4"
      ]
    },
    {
      "name": "06 · Test and verify",
      "ids": [
        "tests/test_metrics.py#block1",
        "tests/test_metrics.py#block2",
        "tests/test_metrics.py#block3",
        "tests/test_metrics.py#block4",
        "tests/test_metrics.py#block5",
        "tests/test_metrics.py#block6",
        "tests/test_metrics.py#block7",
        "tests/test_metrics.py#block8",
        "tests/test_metrics.py#block9",
        "tests/test_metrics.py#block10",
        "tests/test_metrics.py#block11",
        "tests/test_metrics.py#block12",
        "tests/test_metrics.py#block13",
        "tests/test_metrics.py#block14",
        "tests/test_metrics.py#block15",
        "tests/test_metrics.py#block16",
        "tests/test_metrics.py#block17"
      ]
    }
  ],
  "sections": [
    [
      "Build and run",
      [
        "Package foundations",
        "Freeze the dataset",
        "Load and validate records",
        "Calculate metrics",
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
      "output": "Expected: path to the Mini-Projects repository."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create the project directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p ai-d01-m25-evaluation-metrics/project",
      "output": "Expected: directory created; no output."
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the project",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "cd ai-d01-m25-evaluation-metrics/project",
      "output": "Expected: current directory is ai-d01-m25-evaluation-metrics/project."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Confirm Python",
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
      "title": "Confirm uv",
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
      "title": "Create the source package folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p src/eval_metrics",
      "output": "Expected: directory created."
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create the fixture folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p fixtures",
      "output": "Expected: directory created."
    },
    {
      "id": "step:8",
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
      "title": "Pin the package builder",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block1",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:11",
      "kind": "block",
      "title": "Describe the package",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"evaluation-metrics\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Expose the command",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"evaluation-metrics\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n[project.scripts]\neval-metrics = \"eval_metrics.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Pin the test runner",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"evaluation-metrics\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n[project.scripts]\neval-metrics = \"eval_metrics.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/eval_metrics/__init__.py",
      "kind": "file",
      "title": "Create src/eval_metrics/__init__.py",
      "path": "src/eval_metrics/__init__.py",
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": "",
      "command": "touch src/eval_metrics/__init__.py",
      "output": "Expected: empty src/eval_metrics/__init__.py created."
    },
    {
      "id": "step:15",
      "kind": "block",
      "title": "Publish the interface version",
      "path": "src/eval_metrics/__init__.py",
      "blockId": "src/eval_metrics/__init__.py#block1",
      "phase": "01 · Package foundations",
      "snapshot": "\"\"\"Versioned offline evaluation contracts.\"\"\"\n__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:16",
      "kind": "setup",
      "title": "Inspect the package configuration",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"evaluation-metrics\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n[project.scripts]\neval-metrics = \"eval_metrics.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]"
    },
    {
      "id": "file:fixtures/gold.jsonl",
      "kind": "file",
      "title": "Create fixtures/gold.jsonl",
      "path": "fixtures/gold.jsonl",
      "blockId": null,
      "phase": "02 · Freeze the dataset",
      "snapshot": "",
      "command": "touch fixtures/gold.jsonl",
      "output": "Expected: empty fixtures/gold.jsonl created."
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Author four development labels",
      "path": "fixtures/gold.jsonl",
      "blockId": "fixtures/gold.jsonl#block1",
      "phase": "02 · Freeze the dataset",
      "snapshot": "{\"sample_id\":\"d1\",\"split\":\"dev\",\"label\":1,\"relevant_ids\":[\"a\"]}\n{\"sample_id\":\"d2\",\"split\":\"dev\",\"label\":1,\"relevant_ids\":[\"b\"]}\n{\"sample_id\":\"d3\",\"split\":\"dev\",\"label\":0,\"relevant_ids\":[]}\n{\"sample_id\":\"d4\",\"split\":\"dev\",\"label\":0,\"relevant_ids\":[\"c\"]}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Reserve independent holdout IDs",
      "path": "fixtures/gold.jsonl",
      "blockId": "fixtures/gold.jsonl#block2",
      "phase": "02 · Freeze the dataset",
      "snapshot": "{\"sample_id\":\"d1\",\"split\":\"dev\",\"label\":1,\"relevant_ids\":[\"a\"]}\n{\"sample_id\":\"d2\",\"split\":\"dev\",\"label\":1,\"relevant_ids\":[\"b\"]}\n{\"sample_id\":\"d3\",\"split\":\"dev\",\"label\":0,\"relevant_ids\":[]}\n{\"sample_id\":\"d4\",\"split\":\"dev\",\"label\":0,\"relevant_ids\":[\"c\"]}\n{\"sample_id\":\"h1\",\"split\":\"holdout\",\"label\":1,\"relevant_ids\":[\"x\"]}\n{\"sample_id\":\"h2\",\"split\":\"holdout\",\"label\":0,\"relevant_ids\":[]}\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:fixtures/manifest.json",
      "kind": "file",
      "title": "Create fixtures/manifest.json",
      "path": "fixtures/manifest.json",
      "blockId": null,
      "phase": "02 · Freeze the dataset",
      "snapshot": "",
      "command": "touch fixtures/manifest.json",
      "output": "Expected: empty fixtures/manifest.json created."
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Freeze the gold dataset",
      "path": "fixtures/manifest.json",
      "blockId": "fixtures/manifest.json#block1",
      "phase": "02 · Freeze the dataset",
      "snapshot": "{\n  \"version\": \"fixture-v1\",\n  \"sha256\": \"ebf04ab64a33c18eddb34cd4c79cb0453d3dadea9b18847e6e7108535607c71b\"\n}\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:fixtures/dev-predictions.jsonl",
      "kind": "file",
      "title": "Create fixtures/dev-predictions.jsonl",
      "path": "fixtures/dev-predictions.jsonl",
      "blockId": null,
      "phase": "02 · Freeze the dataset",
      "snapshot": "",
      "command": "touch fixtures/dev-predictions.jsonl",
      "output": "Expected: empty fixtures/dev-predictions.jsonl created."
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Record independent development predictions",
      "path": "fixtures/dev-predictions.jsonl",
      "blockId": "fixtures/dev-predictions.jsonl#block1",
      "phase": "02 · Freeze the dataset",
      "snapshot": "{\"dataset_version\":\"fixture-v1\",\"sample_id\":\"d1\",\"label\":1,\"ranked_ids\":[\"a\"],\"latency_ms\":10}\n{\"dataset_version\":\"fixture-v1\",\"sample_id\":\"d2\",\"label\":0,\"ranked_ids\":[\"z\",\"y\",\"b\"],\"latency_ms\":20}\n{\"dataset_version\":\"fixture-v1\",\"sample_id\":\"d3\",\"label\":1,\"ranked_ids\":[],\"latency_ms\":30}\n{\"dataset_version\":\"fixture-v1\",\"sample_id\":\"d4\",\"label\":0,\"ranked_ids\":[\"z\",\"c\"],\"latency_ms\":40}\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:fixtures/holdout-predictions.jsonl",
      "kind": "file",
      "title": "Create fixtures/holdout-predictions.jsonl",
      "path": "fixtures/holdout-predictions.jsonl",
      "blockId": null,
      "phase": "02 · Freeze the dataset",
      "snapshot": "",
      "command": "touch fixtures/holdout-predictions.jsonl",
      "output": "Expected: empty fixtures/holdout-predictions.jsonl created."
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Represent an explicit abstention",
      "path": "fixtures/holdout-predictions.jsonl",
      "blockId": "fixtures/holdout-predictions.jsonl#block1",
      "phase": "02 · Freeze the dataset",
      "snapshot": "{\"dataset_version\":\"fixture-v1\",\"sample_id\":\"h1\",\"label\":null,\"ranked_ids\":[],\"latency_ms\":null}\n{\"dataset_version\":\"fixture-v1\",\"sample_id\":\"h2\",\"label\":0,\"ranked_ids\":[],\"latency_ms\":15}\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/eval_metrics/dataset.py",
      "kind": "file",
      "title": "Create src/eval_metrics/dataset.py",
      "path": "src/eval_metrics/dataset.py",
      "blockId": null,
      "phase": "03 · Load and validate records",
      "snapshot": "",
      "command": "touch src/eval_metrics/dataset.py",
      "output": "Expected: empty src/eval_metrics/dataset.py created."
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Import local record tools",
      "path": "src/eval_metrics/dataset.py",
      "blockId": "src/eval_metrics/dataset.py#block1",
      "phase": "03 · Load and validate records",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Define the gold record",
      "path": "src/eval_metrics/dataset.py",
      "blockId": "src/eval_metrics/dataset.py#block2",
      "phase": "03 · Load and validate records",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Define the prediction record",
      "path": "src/eval_metrics/dataset.py",
      "blockId": "src/eval_metrics/dataset.py#block3",
      "phase": "03 · Load and validate records",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Read JSONL objects",
      "path": "src/eval_metrics/dataset.py",
      "blockId": "src/eval_metrics/dataset.py#block4",
      "phase": "03 · Load and validate records",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\ndef read_jsonl(path: Path) -> list[dict]:\n    rows = []\n    for number, line in enumerate(path.read_text().splitlines(), 1):\n        row = json.loads(line)\n        if not isinstance(row, dict):\n            raise ValueError(f\"{path.name}:{number}: object required\")\n        rows.append(row)\n    return rows\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Require stable sample IDs",
      "path": "src/eval_metrics/dataset.py",
      "blockId": "src/eval_metrics/dataset.py#block5",
      "phase": "03 · Load and validate records",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\ndef read_jsonl(path: Path) -> list[dict]:\n    rows = []\n    for number, line in enumerate(path.read_text().splitlines(), 1):\n        row = json.loads(line)\n        if not isinstance(row, dict):\n            raise ValueError(f\"{path.name}:{number}: object required\")\n        rows.append(row)\n    return rows\n\n\ndef text_id(value: object) -> str:\n    if not isinstance(value, str) or not value.strip() or value != value.strip():\n        raise ValueError(\"nonblank, trimmed ID required\")\n    return value\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Validate ranked and relevant IDs",
      "path": "src/eval_metrics/dataset.py",
      "blockId": "src/eval_metrics/dataset.py#block6",
      "phase": "03 · Load and validate records",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\ndef read_jsonl(path: Path) -> list[dict]:\n    rows = []\n    for number, line in enumerate(path.read_text().splitlines(), 1):\n        row = json.loads(line)\n        if not isinstance(row, dict):\n            raise ValueError(f\"{path.name}:{number}: object required\")\n        rows.append(row)\n    return rows\n\n\ndef text_id(value: object) -> str:\n    if not isinstance(value, str) or not value.strip() or value != value.strip():\n        raise ValueError(\"nonblank, trimmed ID required\")\n    return value\n\n\ndef ids(value: object) -> tuple[str, ...]:\n    if not isinstance(value, list):\n        raise ValueError(\"ID list required\")\n    result = tuple(text_id(item) for item in value)\n    if len(set(result)) != len(result):\n        raise ValueError(\"duplicate ranked or relevant ID\")\n    return result\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Require truly binary labels",
      "path": "src/eval_metrics/dataset.py",
      "blockId": "src/eval_metrics/dataset.py#block7",
      "phase": "03 · Load and validate records",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\ndef read_jsonl(path: Path) -> list[dict]:\n    rows = []\n    for number, line in enumerate(path.read_text().splitlines(), 1):\n        row = json.loads(line)\n        if not isinstance(row, dict):\n            raise ValueError(f\"{path.name}:{number}: object required\")\n        rows.append(row)\n    return rows\n\n\ndef text_id(value: object) -> str:\n    if not isinstance(value, str) or not value.strip() or value != value.strip():\n        raise ValueError(\"nonblank, trimmed ID required\")\n    return value\n\n\ndef ids(value: object) -> tuple[str, ...]:\n    if not isinstance(value, list):\n        raise ValueError(\"ID list required\")\n    result = tuple(text_id(item) for item in value)\n    if len(set(result)) != len(result):\n        raise ValueError(\"duplicate ranked or relevant ID\")\n    return result\n\n\ndef binary(value: object) -> int:\n    if type(value) is not int or value not in (0, 1):\n        raise ValueError(\"label must be integer 0 or 1\")\n    return value\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Validate recorded latency",
      "path": "src/eval_metrics/dataset.py",
      "blockId": "src/eval_metrics/dataset.py#block8",
      "phase": "03 · Load and validate records",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\ndef read_jsonl(path: Path) -> list[dict]:\n    rows = []\n    for number, line in enumerate(path.read_text().splitlines(), 1):\n        row = json.loads(line)\n        if not isinstance(row, dict):\n            raise ValueError(f\"{path.name}:{number}: object required\")\n        rows.append(row)\n    return rows\n\n\ndef text_id(value: object) -> str:\n    if not isinstance(value, str) or not value.strip() or value != value.strip():\n        raise ValueError(\"nonblank, trimmed ID required\")\n    return value\n\n\ndef ids(value: object) -> tuple[str, ...]:\n    if not isinstance(value, list):\n        raise ValueError(\"ID list required\")\n    result = tuple(text_id(item) for item in value)\n    if len(set(result)) != len(result):\n        raise ValueError(\"duplicate ranked or relevant ID\")\n    return result\n\n\ndef binary(value: object) -> int:\n    if type(value) is not int or value not in (0, 1):\n        raise ValueError(\"label must be integer 0 or 1\")\n    return value\n\n\ndef latency(value: object) -> float | None:\n    if value is None:\n        return None\n    if type(value) not in (int, float) or not math.isfinite(value) or value < 0:\n        raise ValueError(\"latency must be finite nonnegative milliseconds\")\n    return float(value)\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Index records by unique IDs",
      "path": "src/eval_metrics/dataset.py",
      "blockId": "src/eval_metrics/dataset.py#block9",
      "phase": "03 · Load and validate records",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\ndef read_jsonl(path: Path) -> list[dict]:\n    rows = []\n    for number, line in enumerate(path.read_text().splitlines(), 1):\n        row = json.loads(line)\n        if not isinstance(row, dict):\n            raise ValueError(f\"{path.name}:{number}: object required\")\n        rows.append(row)\n    return rows\n\n\ndef text_id(value: object) -> str:\n    if not isinstance(value, str) or not value.strip() or value != value.strip():\n        raise ValueError(\"nonblank, trimmed ID required\")\n    return value\n\n\ndef ids(value: object) -> tuple[str, ...]:\n    if not isinstance(value, list):\n        raise ValueError(\"ID list required\")\n    result = tuple(text_id(item) for item in value)\n    if len(set(result)) != len(result):\n        raise ValueError(\"duplicate ranked or relevant ID\")\n    return result\n\n\ndef binary(value: object) -> int:\n    if type(value) is not int or value not in (0, 1):\n        raise ValueError(\"label must be integer 0 or 1\")\n    return value\n\n\ndef latency(value: object) -> float | None:\n    if value is None:\n        return None\n    if type(value) not in (int, float) or not math.isfinite(value) or value < 0:\n        raise ValueError(\"latency must be finite nonnegative milliseconds\")\n    return float(value)\n\n\ndef keyed(records):\n    result = {}\n    for record in records:\n        if record.sample_id in result:\n            raise ValueError(f\"duplicate sample ID: {record.sample_id}\")\n        result[record.sample_id] = record\n    return result\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Verify the frozen label fingerprint",
      "path": "src/eval_metrics/dataset.py",
      "blockId": "src/eval_metrics/dataset.py#block10",
      "phase": "03 · Load and validate records",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\ndef read_jsonl(path: Path) -> list[dict]:\n    rows = []\n    for number, line in enumerate(path.read_text().splitlines(), 1):\n        row = json.loads(line)\n        if not isinstance(row, dict):\n            raise ValueError(f\"{path.name}:{number}: object required\")\n        rows.append(row)\n    return rows\n\n\ndef text_id(value: object) -> str:\n    if not isinstance(value, str) or not value.strip() or value != value.strip():\n        raise ValueError(\"nonblank, trimmed ID required\")\n    return value\n\n\ndef ids(value: object) -> tuple[str, ...]:\n    if not isinstance(value, list):\n        raise ValueError(\"ID list required\")\n    result = tuple(text_id(item) for item in value)\n    if len(set(result)) != len(result):\n        raise ValueError(\"duplicate ranked or relevant ID\")\n    return result\n\n\ndef binary(value: object) -> int:\n    if type(value) is not int or value not in (0, 1):\n        raise ValueError(\"label must be integer 0 or 1\")\n    return value\n\n\ndef latency(value: object) -> float | None:\n    if value is None:\n        return None\n    if type(value) not in (int, float) or not math.isfinite(value) or value < 0:\n        raise ValueError(\"latency must be finite nonnegative milliseconds\")\n    return float(value)\n\n\ndef keyed(records):\n    result = {}\n    for record in records:\n        if record.sample_id in result:\n            raise ValueError(f\"duplicate sample ID: {record.sample_id}\")\n        result[record.sample_id] = record\n    return result\n\n\ndef frozen_gold(path: Path, manifest_path: Path) -> tuple[str, dict[str, Gold]]:\n    manifest = json.loads(manifest_path.read_text())\n    if not isinstance(manifest, dict):\n        raise ValueError(\"manifest must be an object\")\n    version = text_id(manifest[\"version\"])\n    digest = hashlib.sha256(path.read_bytes()).hexdigest()\n    if digest != manifest[\"sha256\"]:\n        raise ValueError(\"gold dataset hash mismatch\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Validate each gold case",
      "path": "src/eval_metrics/dataset.py",
      "blockId": "src/eval_metrics/dataset.py#block11",
      "phase": "03 · Load and validate records",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\ndef read_jsonl(path: Path) -> list[dict]:\n    rows = []\n    for number, line in enumerate(path.read_text().splitlines(), 1):\n        row = json.loads(line)\n        if not isinstance(row, dict):\n            raise ValueError(f\"{path.name}:{number}: object required\")\n        rows.append(row)\n    return rows\n\n\ndef text_id(value: object) -> str:\n    if not isinstance(value, str) or not value.strip() or value != value.strip():\n        raise ValueError(\"nonblank, trimmed ID required\")\n    return value\n\n\ndef ids(value: object) -> tuple[str, ...]:\n    if not isinstance(value, list):\n        raise ValueError(\"ID list required\")\n    result = tuple(text_id(item) for item in value)\n    if len(set(result)) != len(result):\n        raise ValueError(\"duplicate ranked or relevant ID\")\n    return result\n\n\ndef binary(value: object) -> int:\n    if type(value) is not int or value not in (0, 1):\n        raise ValueError(\"label must be integer 0 or 1\")\n    return value\n\n\ndef latency(value: object) -> float | None:\n    if value is None:\n        return None\n    if type(value) not in (int, float) or not math.isfinite(value) or value < 0:\n        raise ValueError(\"latency must be finite nonnegative milliseconds\")\n    return float(value)\n\n\ndef keyed(records):\n    result = {}\n    for record in records:\n        if record.sample_id in result:\n            raise ValueError(f\"duplicate sample ID: {record.sample_id}\")\n        result[record.sample_id] = record\n    return result\n\n\ndef frozen_gold(path: Path, manifest_path: Path) -> tuple[str, dict[str, Gold]]:\n    manifest = json.loads(manifest_path.read_text())\n    if not isinstance(manifest, dict):\n        raise ValueError(\"manifest must be an object\")\n    version = text_id(manifest[\"version\"])\n    digest = hashlib.sha256(path.read_bytes()).hexdigest()\n    if digest != manifest[\"sha256\"]:\n        raise ValueError(\"gold dataset hash mismatch\")\n    records = []\n    for row in read_jsonl(path):\n        split = row[\"split\"]\n        if split not in (\"dev\", \"holdout\"):\n            raise ValueError(\"split must be dev or holdout\")\n        records.append(Gold(text_id(row[\"sample_id\"]), split,\n                            binary(row[\"label\"]), ids(row[\"relevant_ids\"])))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Enforce nonoverlapping partitions",
      "path": "src/eval_metrics/dataset.py",
      "blockId": "src/eval_metrics/dataset.py#block12",
      "phase": "03 · Load and validate records",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\ndef read_jsonl(path: Path) -> list[dict]:\n    rows = []\n    for number, line in enumerate(path.read_text().splitlines(), 1):\n        row = json.loads(line)\n        if not isinstance(row, dict):\n            raise ValueError(f\"{path.name}:{number}: object required\")\n        rows.append(row)\n    return rows\n\n\ndef text_id(value: object) -> str:\n    if not isinstance(value, str) or not value.strip() or value != value.strip():\n        raise ValueError(\"nonblank, trimmed ID required\")\n    return value\n\n\ndef ids(value: object) -> tuple[str, ...]:\n    if not isinstance(value, list):\n        raise ValueError(\"ID list required\")\n    result = tuple(text_id(item) for item in value)\n    if len(set(result)) != len(result):\n        raise ValueError(\"duplicate ranked or relevant ID\")\n    return result\n\n\ndef binary(value: object) -> int:\n    if type(value) is not int or value not in (0, 1):\n        raise ValueError(\"label must be integer 0 or 1\")\n    return value\n\n\ndef latency(value: object) -> float | None:\n    if value is None:\n        return None\n    if type(value) not in (int, float) or not math.isfinite(value) or value < 0:\n        raise ValueError(\"latency must be finite nonnegative milliseconds\")\n    return float(value)\n\n\ndef keyed(records):\n    result = {}\n    for record in records:\n        if record.sample_id in result:\n            raise ValueError(f\"duplicate sample ID: {record.sample_id}\")\n        result[record.sample_id] = record\n    return result\n\n\ndef frozen_gold(path: Path, manifest_path: Path) -> tuple[str, dict[str, Gold]]:\n    manifest = json.loads(manifest_path.read_text())\n    if not isinstance(manifest, dict):\n        raise ValueError(\"manifest must be an object\")\n    version = text_id(manifest[\"version\"])\n    digest = hashlib.sha256(path.read_bytes()).hexdigest()\n    if digest != manifest[\"sha256\"]:\n        raise ValueError(\"gold dataset hash mismatch\")\n    records = []\n    for row in read_jsonl(path):\n        split = row[\"split\"]\n        if split not in (\"dev\", \"holdout\"):\n            raise ValueError(\"split must be dev or holdout\")\n        records.append(Gold(text_id(row[\"sample_id\"]), split,\n                            binary(row[\"label\"]), ids(row[\"relevant_ids\"])))\n    gold = keyed(records)\n    if {item.split for item in gold.values()} != {\"dev\", \"holdout\"}:\n        raise ValueError(\"both disjoint splits must be nonempty\")\n    return version, gold\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Check prediction dataset version",
      "path": "src/eval_metrics/dataset.py",
      "blockId": "src/eval_metrics/dataset.py#block13",
      "phase": "03 · Load and validate records",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\ndef read_jsonl(path: Path) -> list[dict]:\n    rows = []\n    for number, line in enumerate(path.read_text().splitlines(), 1):\n        row = json.loads(line)\n        if not isinstance(row, dict):\n            raise ValueError(f\"{path.name}:{number}: object required\")\n        rows.append(row)\n    return rows\n\n\ndef text_id(value: object) -> str:\n    if not isinstance(value, str) or not value.strip() or value != value.strip():\n        raise ValueError(\"nonblank, trimmed ID required\")\n    return value\n\n\ndef ids(value: object) -> tuple[str, ...]:\n    if not isinstance(value, list):\n        raise ValueError(\"ID list required\")\n    result = tuple(text_id(item) for item in value)\n    if len(set(result)) != len(result):\n        raise ValueError(\"duplicate ranked or relevant ID\")\n    return result\n\n\ndef binary(value: object) -> int:\n    if type(value) is not int or value not in (0, 1):\n        raise ValueError(\"label must be integer 0 or 1\")\n    return value\n\n\ndef latency(value: object) -> float | None:\n    if value is None:\n        return None\n    if type(value) not in (int, float) or not math.isfinite(value) or value < 0:\n        raise ValueError(\"latency must be finite nonnegative milliseconds\")\n    return float(value)\n\n\ndef keyed(records):\n    result = {}\n    for record in records:\n        if record.sample_id in result:\n            raise ValueError(f\"duplicate sample ID: {record.sample_id}\")\n        result[record.sample_id] = record\n    return result\n\n\ndef frozen_gold(path: Path, manifest_path: Path) -> tuple[str, dict[str, Gold]]:\n    manifest = json.loads(manifest_path.read_text())\n    if not isinstance(manifest, dict):\n        raise ValueError(\"manifest must be an object\")\n    version = text_id(manifest[\"version\"])\n    digest = hashlib.sha256(path.read_bytes()).hexdigest()\n    if digest != manifest[\"sha256\"]:\n        raise ValueError(\"gold dataset hash mismatch\")\n    records = []\n    for row in read_jsonl(path):\n        split = row[\"split\"]\n        if split not in (\"dev\", \"holdout\"):\n            raise ValueError(\"split must be dev or holdout\")\n        records.append(Gold(text_id(row[\"sample_id\"]), split,\n                            binary(row[\"label\"]), ids(row[\"relevant_ids\"])))\n    gold = keyed(records)\n    if {item.split for item in gold.values()} != {\"dev\", \"holdout\"}:\n        raise ValueError(\"both disjoint splits must be nonempty\")\n    return version, gold\n\n\ndef predictions(path: Path, version: str) -> dict[str, Prediction]:\n    records = []\n    for row in read_jsonl(path):\n        if row[\"dataset_version\"] != version:\n            raise ValueError(\"prediction dataset version mismatch\")\n        label = row[\"label\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Normalize predictions without changing meaning",
      "path": "src/eval_metrics/dataset.py",
      "blockId": "src/eval_metrics/dataset.py#block14",
      "phase": "03 · Load and validate records",
      "snapshot": "\"\"\"Load frozen labels separately from predictions.\"\"\"\nimport hashlib\nimport json\nimport math\nfrom dataclasses import dataclass\nfrom pathlib import Path\n\n\n@dataclass(frozen=True)\nclass Gold:\n    sample_id: str\n    split: str\n    label: int\n    relevant_ids: tuple[str, ...]\n\n\n@dataclass(frozen=True)\nclass Prediction:\n    sample_id: str\n    label: int | None\n    ranked_ids: tuple[str, ...]\n    latency_ms: float | None\n\n\ndef read_jsonl(path: Path) -> list[dict]:\n    rows = []\n    for number, line in enumerate(path.read_text().splitlines(), 1):\n        row = json.loads(line)\n        if not isinstance(row, dict):\n            raise ValueError(f\"{path.name}:{number}: object required\")\n        rows.append(row)\n    return rows\n\n\ndef text_id(value: object) -> str:\n    if not isinstance(value, str) or not value.strip() or value != value.strip():\n        raise ValueError(\"nonblank, trimmed ID required\")\n    return value\n\n\ndef ids(value: object) -> tuple[str, ...]:\n    if not isinstance(value, list):\n        raise ValueError(\"ID list required\")\n    result = tuple(text_id(item) for item in value)\n    if len(set(result)) != len(result):\n        raise ValueError(\"duplicate ranked or relevant ID\")\n    return result\n\n\ndef binary(value: object) -> int:\n    if type(value) is not int or value not in (0, 1):\n        raise ValueError(\"label must be integer 0 or 1\")\n    return value\n\n\ndef latency(value: object) -> float | None:\n    if value is None:\n        return None\n    if type(value) not in (int, float) or not math.isfinite(value) or value < 0:\n        raise ValueError(\"latency must be finite nonnegative milliseconds\")\n    return float(value)\n\n\ndef keyed(records):\n    result = {}\n    for record in records:\n        if record.sample_id in result:\n            raise ValueError(f\"duplicate sample ID: {record.sample_id}\")\n        result[record.sample_id] = record\n    return result\n\n\ndef frozen_gold(path: Path, manifest_path: Path) -> tuple[str, dict[str, Gold]]:\n    manifest = json.loads(manifest_path.read_text())\n    if not isinstance(manifest, dict):\n        raise ValueError(\"manifest must be an object\")\n    version = text_id(manifest[\"version\"])\n    digest = hashlib.sha256(path.read_bytes()).hexdigest()\n    if digest != manifest[\"sha256\"]:\n        raise ValueError(\"gold dataset hash mismatch\")\n    records = []\n    for row in read_jsonl(path):\n        split = row[\"split\"]\n        if split not in (\"dev\", \"holdout\"):\n            raise ValueError(\"split must be dev or holdout\")\n        records.append(Gold(text_id(row[\"sample_id\"]), split,\n                            binary(row[\"label\"]), ids(row[\"relevant_ids\"])))\n    gold = keyed(records)\n    if {item.split for item in gold.values()} != {\"dev\", \"holdout\"}:\n        raise ValueError(\"both disjoint splits must be nonempty\")\n    return version, gold\n\n\ndef predictions(path: Path, version: str) -> dict[str, Prediction]:\n    records = []\n    for row in read_jsonl(path):\n        if row[\"dataset_version\"] != version:\n            raise ValueError(\"prediction dataset version mismatch\")\n        label = row[\"label\"]\n        records.append(Prediction(text_id(row[\"sample_id\"]),\n                                  None if label is None else binary(label),\n                                  ids(row[\"ranked_ids\"]), latency(row[\"latency_ms\"])))\n    return keyed(records)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/eval_metrics/metrics.py",
      "kind": "file",
      "title": "Create src/eval_metrics/metrics.py",
      "path": "src/eval_metrics/metrics.py",
      "blockId": null,
      "phase": "04 · Calculate metrics",
      "snapshot": "",
      "command": "touch src/eval_metrics/metrics.py",
      "output": "Expected: empty src/eval_metrics/metrics.py created."
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Import the metric contracts",
      "path": "src/eval_metrics/metrics.py",
      "blockId": "src/eval_metrics/metrics.py#block1",
      "phase": "04 · Calculate metrics",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Handle undefined denominators",
      "path": "src/eval_metrics/metrics.py",
      "blockId": "src/eval_metrics/metrics.py#block2",
      "phase": "04 · Calculate metrics",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Validate percentile inputs",
      "path": "src/eval_metrics/metrics.py",
      "blockId": "src/eval_metrics/metrics.py#block3",
      "phase": "04 · Calculate metrics",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\n\ndef nearest_rank(values: Sequence[float], percentile: int) -> float | None:\n    \"\"\"Nearest-rank percentile, without interpolation.\"\"\"\n    if type(percentile) is not int or not 1 <= percentile <= 100:\n        raise ValueError(\"percentile must be integer 1..100\")\n    if any(type(value) not in (int, float) or not math.isfinite(value)\n           or value < 0 for value in values):\n        raise ValueError(\"latencies must be finite nonnegative numbers\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Calculate nearest-rank latency",
      "path": "src/eval_metrics/metrics.py",
      "blockId": "src/eval_metrics/metrics.py#block4",
      "phase": "04 · Calculate metrics",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\n\ndef nearest_rank(values: Sequence[float], percentile: int) -> float | None:\n    \"\"\"Nearest-rank percentile, without interpolation.\"\"\"\n    if type(percentile) is not int or not 1 <= percentile <= 100:\n        raise ValueError(\"percentile must be integer 1..100\")\n    if any(type(value) not in (int, float) or not math.isfinite(value)\n           or value < 0 for value in values):\n        raise ValueError(\"latencies must be finite nonnegative numbers\")\n    if not values:\n        return None\n    ordered = sorted(values)\n    return ordered[math.ceil(percentile * len(ordered) / 100) - 1]\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Validate the evaluation request",
      "path": "src/eval_metrics/metrics.py",
      "blockId": "src/eval_metrics/metrics.py#block5",
      "phase": "04 · Calculate metrics",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\n\ndef nearest_rank(values: Sequence[float], percentile: int) -> float | None:\n    \"\"\"Nearest-rank percentile, without interpolation.\"\"\"\n    if type(percentile) is not int or not 1 <= percentile <= 100:\n        raise ValueError(\"percentile must be integer 1..100\")\n    if any(type(value) not in (int, float) or not math.isfinite(value)\n           or value < 0 for value in values):\n        raise ValueError(\"latencies must be finite nonnegative numbers\")\n    if not values:\n        return None\n    ordered = sorted(values)\n    return ordered[math.ceil(percentile * len(ordered) / 100) - 1]\n\n\ndef evaluate(gold: dict[str, Gold], predicted: dict[str, Prediction],\n             split: str, k: int) -> dict:\n    \"\"\"Score one fixed split; every selected sample needs one prediction.\"\"\"\n    if split not in (\"dev\", \"holdout\"):\n        raise ValueError(\"unknown split\")\n    if type(k) is not int or k < 1:\n        raise ValueError(\"k must be a positive integer\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Match both sides by stable ID",
      "path": "src/eval_metrics/metrics.py",
      "blockId": "src/eval_metrics/metrics.py#block6",
      "phase": "04 · Calculate metrics",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\n\ndef nearest_rank(values: Sequence[float], percentile: int) -> float | None:\n    \"\"\"Nearest-rank percentile, without interpolation.\"\"\"\n    if type(percentile) is not int or not 1 <= percentile <= 100:\n        raise ValueError(\"percentile must be integer 1..100\")\n    if any(type(value) not in (int, float) or not math.isfinite(value)\n           or value < 0 for value in values):\n        raise ValueError(\"latencies must be finite nonnegative numbers\")\n    if not values:\n        return None\n    ordered = sorted(values)\n    return ordered[math.ceil(percentile * len(ordered) / 100) - 1]\n\n\ndef evaluate(gold: dict[str, Gold], predicted: dict[str, Prediction],\n             split: str, k: int) -> dict:\n    \"\"\"Score one fixed split; every selected sample needs one prediction.\"\"\"\n    if split not in (\"dev\", \"holdout\"):\n        raise ValueError(\"unknown split\")\n    if type(k) is not int or k < 1:\n        raise ValueError(\"k must be a positive integer\")\n    selected = {key: item for key, item in gold.items() if item.split == split}\n    missing = selected.keys() - predicted.keys()\n    unexpected = predicted.keys() - selected.keys()\n    if missing or unexpected:\n        raise ValueError(f\"prediction ID mismatch: missing={sorted(missing)}, \"\n                         f\"unexpected={sorted(unexpected)}\")\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Initialize counters and coverage",
      "path": "src/eval_metrics/metrics.py",
      "blockId": "src/eval_metrics/metrics.py#block7",
      "phase": "04 · Calculate metrics",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\n\ndef nearest_rank(values: Sequence[float], percentile: int) -> float | None:\n    \"\"\"Nearest-rank percentile, without interpolation.\"\"\"\n    if type(percentile) is not int or not 1 <= percentile <= 100:\n        raise ValueError(\"percentile must be integer 1..100\")\n    if any(type(value) not in (int, float) or not math.isfinite(value)\n           or value < 0 for value in values):\n        raise ValueError(\"latencies must be finite nonnegative numbers\")\n    if not values:\n        return None\n    ordered = sorted(values)\n    return ordered[math.ceil(percentile * len(ordered) / 100) - 1]\n\n\ndef evaluate(gold: dict[str, Gold], predicted: dict[str, Prediction],\n             split: str, k: int) -> dict:\n    \"\"\"Score one fixed split; every selected sample needs one prediction.\"\"\"\n    if split not in (\"dev\", \"holdout\"):\n        raise ValueError(\"unknown split\")\n    if type(k) is not int or k < 1:\n        raise ValueError(\"k must be a positive integer\")\n    selected = {key: item for key, item in gold.items() if item.split == split}\n    missing = selected.keys() - predicted.keys()\n    unexpected = predicted.keys() - selected.keys()\n    if missing or unexpected:\n        raise ValueError(f\"prediction ID mismatch: missing={sorted(missing)}, \"\n                         f\"unexpected={sorted(unexpected)}\")\n\n    tp = fp = fn = tn = answered = hits = rank_cases = 0\n    durations = []\n    for key, item in selected.items():\n        guess = predicted[key]\n        if guess.label is not None:\n            answered += 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Count the four classification outcomes",
      "path": "src/eval_metrics/metrics.py",
      "blockId": "src/eval_metrics/metrics.py#block8",
      "phase": "04 · Calculate metrics",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\n\ndef nearest_rank(values: Sequence[float], percentile: int) -> float | None:\n    \"\"\"Nearest-rank percentile, without interpolation.\"\"\"\n    if type(percentile) is not int or not 1 <= percentile <= 100:\n        raise ValueError(\"percentile must be integer 1..100\")\n    if any(type(value) not in (int, float) or not math.isfinite(value)\n           or value < 0 for value in values):\n        raise ValueError(\"latencies must be finite nonnegative numbers\")\n    if not values:\n        return None\n    ordered = sorted(values)\n    return ordered[math.ceil(percentile * len(ordered) / 100) - 1]\n\n\ndef evaluate(gold: dict[str, Gold], predicted: dict[str, Prediction],\n             split: str, k: int) -> dict:\n    \"\"\"Score one fixed split; every selected sample needs one prediction.\"\"\"\n    if split not in (\"dev\", \"holdout\"):\n        raise ValueError(\"unknown split\")\n    if type(k) is not int or k < 1:\n        raise ValueError(\"k must be a positive integer\")\n    selected = {key: item for key, item in gold.items() if item.split == split}\n    missing = selected.keys() - predicted.keys()\n    unexpected = predicted.keys() - selected.keys()\n    if missing or unexpected:\n        raise ValueError(f\"prediction ID mismatch: missing={sorted(missing)}, \"\n                         f\"unexpected={sorted(unexpected)}\")\n\n    tp = fp = fn = tn = answered = hits = rank_cases = 0\n    durations = []\n    for key, item in selected.items():\n        guess = predicted[key]\n        if guess.label is not None:\n            answered += 1\n            if item.label == 1 and guess.label == 1:\n                tp += 1\n            elif item.label == 0 and guess.label == 1:\n                fp += 1\n            elif item.label == 1:\n                fn += 1\n            else:\n                tn += 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Count top-k hits and observed timings",
      "path": "src/eval_metrics/metrics.py",
      "blockId": "src/eval_metrics/metrics.py#block9",
      "phase": "04 · Calculate metrics",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\n\ndef nearest_rank(values: Sequence[float], percentile: int) -> float | None:\n    \"\"\"Nearest-rank percentile, without interpolation.\"\"\"\n    if type(percentile) is not int or not 1 <= percentile <= 100:\n        raise ValueError(\"percentile must be integer 1..100\")\n    if any(type(value) not in (int, float) or not math.isfinite(value)\n           or value < 0 for value in values):\n        raise ValueError(\"latencies must be finite nonnegative numbers\")\n    if not values:\n        return None\n    ordered = sorted(values)\n    return ordered[math.ceil(percentile * len(ordered) / 100) - 1]\n\n\ndef evaluate(gold: dict[str, Gold], predicted: dict[str, Prediction],\n             split: str, k: int) -> dict:\n    \"\"\"Score one fixed split; every selected sample needs one prediction.\"\"\"\n    if split not in (\"dev\", \"holdout\"):\n        raise ValueError(\"unknown split\")\n    if type(k) is not int or k < 1:\n        raise ValueError(\"k must be a positive integer\")\n    selected = {key: item for key, item in gold.items() if item.split == split}\n    missing = selected.keys() - predicted.keys()\n    unexpected = predicted.keys() - selected.keys()\n    if missing or unexpected:\n        raise ValueError(f\"prediction ID mismatch: missing={sorted(missing)}, \"\n                         f\"unexpected={sorted(unexpected)}\")\n\n    tp = fp = fn = tn = answered = hits = rank_cases = 0\n    durations = []\n    for key, item in selected.items():\n        guess = predicted[key]\n        if guess.label is not None:\n            answered += 1\n            if item.label == 1 and guess.label == 1:\n                tp += 1\n            elif item.label == 0 and guess.label == 1:\n                fp += 1\n            elif item.label == 1:\n                fn += 1\n            else:\n                tn += 1\n        if item.relevant_ids:\n            rank_cases += 1\n            hits += bool(set(item.relevant_ids) & set(guess.ranked_ids[:k]))\n        if guess.latency_ms is not None:\n            durations.append(guess.latency_ms)\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Report counts and accuracy",
      "path": "src/eval_metrics/metrics.py",
      "blockId": "src/eval_metrics/metrics.py#block10",
      "phase": "04 · Calculate metrics",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\n\ndef nearest_rank(values: Sequence[float], percentile: int) -> float | None:\n    \"\"\"Nearest-rank percentile, without interpolation.\"\"\"\n    if type(percentile) is not int or not 1 <= percentile <= 100:\n        raise ValueError(\"percentile must be integer 1..100\")\n    if any(type(value) not in (int, float) or not math.isfinite(value)\n           or value < 0 for value in values):\n        raise ValueError(\"latencies must be finite nonnegative numbers\")\n    if not values:\n        return None\n    ordered = sorted(values)\n    return ordered[math.ceil(percentile * len(ordered) / 100) - 1]\n\n\ndef evaluate(gold: dict[str, Gold], predicted: dict[str, Prediction],\n             split: str, k: int) -> dict:\n    \"\"\"Score one fixed split; every selected sample needs one prediction.\"\"\"\n    if split not in (\"dev\", \"holdout\"):\n        raise ValueError(\"unknown split\")\n    if type(k) is not int or k < 1:\n        raise ValueError(\"k must be a positive integer\")\n    selected = {key: item for key, item in gold.items() if item.split == split}\n    missing = selected.keys() - predicted.keys()\n    unexpected = predicted.keys() - selected.keys()\n    if missing or unexpected:\n        raise ValueError(f\"prediction ID mismatch: missing={sorted(missing)}, \"\n                         f\"unexpected={sorted(unexpected)}\")\n\n    tp = fp = fn = tn = answered = hits = rank_cases = 0\n    durations = []\n    for key, item in selected.items():\n        guess = predicted[key]\n        if guess.label is not None:\n            answered += 1\n            if item.label == 1 and guess.label == 1:\n                tp += 1\n            elif item.label == 0 and guess.label == 1:\n                fp += 1\n            elif item.label == 1:\n                fn += 1\n            else:\n                tn += 1\n        if item.relevant_ids:\n            rank_cases += 1\n            hits += bool(set(item.relevant_ids) & set(guess.ranked_ids[:k]))\n        if guess.latency_ms is not None:\n            durations.append(guess.latency_ms)\n\n    return {\n        \"split\": split, \"samples\": len(selected), \"answered\": answered,\n        \"abstained\": len(selected) - answered,\n        \"tp\": tp, \"fp\": fp, \"fn\": fn, \"tn\": tn,\n        \"accuracy\": ratio(tp + tn, answered),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Calculate precision recall F1 and coverage",
      "path": "src/eval_metrics/metrics.py",
      "blockId": "src/eval_metrics/metrics.py#block11",
      "phase": "04 · Calculate metrics",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\n\ndef nearest_rank(values: Sequence[float], percentile: int) -> float | None:\n    \"\"\"Nearest-rank percentile, without interpolation.\"\"\"\n    if type(percentile) is not int or not 1 <= percentile <= 100:\n        raise ValueError(\"percentile must be integer 1..100\")\n    if any(type(value) not in (int, float) or not math.isfinite(value)\n           or value < 0 for value in values):\n        raise ValueError(\"latencies must be finite nonnegative numbers\")\n    if not values:\n        return None\n    ordered = sorted(values)\n    return ordered[math.ceil(percentile * len(ordered) / 100) - 1]\n\n\ndef evaluate(gold: dict[str, Gold], predicted: dict[str, Prediction],\n             split: str, k: int) -> dict:\n    \"\"\"Score one fixed split; every selected sample needs one prediction.\"\"\"\n    if split not in (\"dev\", \"holdout\"):\n        raise ValueError(\"unknown split\")\n    if type(k) is not int or k < 1:\n        raise ValueError(\"k must be a positive integer\")\n    selected = {key: item for key, item in gold.items() if item.split == split}\n    missing = selected.keys() - predicted.keys()\n    unexpected = predicted.keys() - selected.keys()\n    if missing or unexpected:\n        raise ValueError(f\"prediction ID mismatch: missing={sorted(missing)}, \"\n                         f\"unexpected={sorted(unexpected)}\")\n\n    tp = fp = fn = tn = answered = hits = rank_cases = 0\n    durations = []\n    for key, item in selected.items():\n        guess = predicted[key]\n        if guess.label is not None:\n            answered += 1\n            if item.label == 1 and guess.label == 1:\n                tp += 1\n            elif item.label == 0 and guess.label == 1:\n                fp += 1\n            elif item.label == 1:\n                fn += 1\n            else:\n                tn += 1\n        if item.relevant_ids:\n            rank_cases += 1\n            hits += bool(set(item.relevant_ids) & set(guess.ranked_ids[:k]))\n        if guess.latency_ms is not None:\n            durations.append(guess.latency_ms)\n\n    return {\n        \"split\": split, \"samples\": len(selected), \"answered\": answered,\n        \"abstained\": len(selected) - answered,\n        \"tp\": tp, \"fp\": fp, \"fn\": fn, \"tn\": tn,\n        \"accuracy\": ratio(tp + tn, answered),\n        \"precision\": ratio(tp, tp + fp),\n        \"recall\": ratio(tp, tp + fn),\n        \"f1\": ratio(2 * tp, 2 * tp + fp + fn),\n        \"coverage\": ratio(answered, len(selected)),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Calculate hit rate and latency percentiles",
      "path": "src/eval_metrics/metrics.py",
      "blockId": "src/eval_metrics/metrics.py#block12",
      "phase": "04 · Calculate metrics",
      "snapshot": "\"\"\"Explicit, reusable metric formulas; undefined rates return None.\"\"\"\nimport math\nfrom collections.abc import Sequence\nfrom .dataset import Gold, Prediction\n\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\n\ndef nearest_rank(values: Sequence[float], percentile: int) -> float | None:\n    \"\"\"Nearest-rank percentile, without interpolation.\"\"\"\n    if type(percentile) is not int or not 1 <= percentile <= 100:\n        raise ValueError(\"percentile must be integer 1..100\")\n    if any(type(value) not in (int, float) or not math.isfinite(value)\n           or value < 0 for value in values):\n        raise ValueError(\"latencies must be finite nonnegative numbers\")\n    if not values:\n        return None\n    ordered = sorted(values)\n    return ordered[math.ceil(percentile * len(ordered) / 100) - 1]\n\n\ndef evaluate(gold: dict[str, Gold], predicted: dict[str, Prediction],\n             split: str, k: int) -> dict:\n    \"\"\"Score one fixed split; every selected sample needs one prediction.\"\"\"\n    if split not in (\"dev\", \"holdout\"):\n        raise ValueError(\"unknown split\")\n    if type(k) is not int or k < 1:\n        raise ValueError(\"k must be a positive integer\")\n    selected = {key: item for key, item in gold.items() if item.split == split}\n    missing = selected.keys() - predicted.keys()\n    unexpected = predicted.keys() - selected.keys()\n    if missing or unexpected:\n        raise ValueError(f\"prediction ID mismatch: missing={sorted(missing)}, \"\n                         f\"unexpected={sorted(unexpected)}\")\n\n    tp = fp = fn = tn = answered = hits = rank_cases = 0\n    durations = []\n    for key, item in selected.items():\n        guess = predicted[key]\n        if guess.label is not None:\n            answered += 1\n            if item.label == 1 and guess.label == 1:\n                tp += 1\n            elif item.label == 0 and guess.label == 1:\n                fp += 1\n            elif item.label == 1:\n                fn += 1\n            else:\n                tn += 1\n        if item.relevant_ids:\n            rank_cases += 1\n            hits += bool(set(item.relevant_ids) & set(guess.ranked_ids[:k]))\n        if guess.latency_ms is not None:\n            durations.append(guess.latency_ms)\n\n    return {\n        \"split\": split, \"samples\": len(selected), \"answered\": answered,\n        \"abstained\": len(selected) - answered,\n        \"tp\": tp, \"fp\": fp, \"fn\": fn, \"tn\": tn,\n        \"accuracy\": ratio(tp + tn, answered),\n        \"precision\": ratio(tp, tp + fp),\n        \"recall\": ratio(tp, tp + fn),\n        \"f1\": ratio(2 * tp, 2 * tp + fp + fn),\n        \"coverage\": ratio(answered, len(selected)),\n        \"k\": k, \"hits\": hits, \"ranking_samples\": rank_cases,\n        \"hit_rate_at_k\": ratio(hits, rank_cases),\n        \"latency_samples\": len(durations),\n        \"p50_ms\": nearest_rank(durations, 50),\n        \"p95_ms\": nearest_rank(durations, 95),\n    }\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/eval_metrics/cli.py",
      "kind": "file",
      "title": "Create src/eval_metrics/cli.py",
      "path": "src/eval_metrics/cli.py",
      "blockId": null,
      "phase": "05 · Build the CLI",
      "snapshot": "",
      "command": "touch src/eval_metrics/cli.py",
      "output": "Expected: empty src/eval_metrics/cli.py created."
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Import command-line dependencies",
      "path": "src/eval_metrics/cli.py",
      "blockId": "src/eval_metrics/cli.py#block1",
      "phase": "05 · Build the CLI",
      "snapshot": "\"\"\"CLI for versioned JSONL evaluation reports.\"\"\"\nimport argparse\nimport json\nimport sys\nfrom pathlib import Path\nfrom .dataset import frozen_gold, predictions\nfrom .metrics import evaluate\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Declare input paths and evaluation controls",
      "path": "src/eval_metrics/cli.py",
      "blockId": "src/eval_metrics/cli.py#block2",
      "phase": "05 · Build the CLI",
      "snapshot": "\"\"\"CLI for versioned JSONL evaluation reports.\"\"\"\nimport argparse\nimport json\nimport sys\nfrom pathlib import Path\nfrom .dataset import frozen_gold, predictions\nfrom .metrics import evaluate\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Evaluate one frozen labeled split\")\n    parser.add_argument(\"--gold\", type=Path, required=True)\n    parser.add_argument(\"--manifest\", type=Path, required=True)\n    parser.add_argument(\"--predictions\", type=Path, required=True)\n    parser.add_argument(\"--split\", choices=(\"dev\", \"holdout\"), required=True)\n    parser.add_argument(\"--k\", type=int, default=2)\n    args = parser.parse_args()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:57",
      "kind": "block",
      "title": "Load score and report controlled errors",
      "path": "src/eval_metrics/cli.py",
      "blockId": "src/eval_metrics/cli.py#block3",
      "phase": "05 · Build the CLI",
      "snapshot": "\"\"\"CLI for versioned JSONL evaluation reports.\"\"\"\nimport argparse\nimport json\nimport sys\nfrom pathlib import Path\nfrom .dataset import frozen_gold, predictions\nfrom .metrics import evaluate\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Evaluate one frozen labeled split\")\n    parser.add_argument(\"--gold\", type=Path, required=True)\n    parser.add_argument(\"--manifest\", type=Path, required=True)\n    parser.add_argument(\"--predictions\", type=Path, required=True)\n    parser.add_argument(\"--split\", choices=(\"dev\", \"holdout\"), required=True)\n    parser.add_argument(\"--k\", type=int, default=2)\n    args = parser.parse_args()\n    try:\n        version, gold = frozen_gold(args.gold, args.manifest)\n        predicted = predictions(args.predictions, version)\n        report = evaluate(gold, predicted, args.split, args.k)\n    except (ValueError, OSError, KeyError) as error:\n        print(f\"ERROR: {error}\", file=sys.stderr)\n        return 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Emit the actual report as JSON",
      "path": "src/eval_metrics/cli.py",
      "blockId": "src/eval_metrics/cli.py#block4",
      "phase": "05 · Build the CLI",
      "snapshot": "\"\"\"CLI for versioned JSONL evaluation reports.\"\"\"\nimport argparse\nimport json\nimport sys\nfrom pathlib import Path\nfrom .dataset import frozen_gold, predictions\nfrom .metrics import evaluate\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Evaluate one frozen labeled split\")\n    parser.add_argument(\"--gold\", type=Path, required=True)\n    parser.add_argument(\"--manifest\", type=Path, required=True)\n    parser.add_argument(\"--predictions\", type=Path, required=True)\n    parser.add_argument(\"--split\", choices=(\"dev\", \"holdout\"), required=True)\n    parser.add_argument(\"--k\", type=int, default=2)\n    args = parser.parse_args()\n    try:\n        version, gold = frozen_gold(args.gold, args.manifest)\n        predicted = predictions(args.predictions, version)\n        report = evaluate(gold, predicted, args.split, args.k)\n    except (ValueError, OSError, KeyError) as error:\n        print(f\"ERROR: {error}\", file=sys.stderr)\n        return 1\n    print(json.dumps({\"dataset_version\": version, **report}, indent=2))\n    return 0\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:tests/test_metrics.py",
      "kind": "file",
      "title": "Create tests/test_metrics.py",
      "path": "tests/test_metrics.py",
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": "",
      "command": "touch tests/test_metrics.py",
      "output": "Expected: empty tests/test_metrics.py created."
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Prepare reusable test dependencies",
      "path": "tests/test_metrics.py",
      "blockId": "tests/test_metrics.py#block1",
      "phase": "06 · Test and verify",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Load frozen fixtures for tests",
      "path": "tests/test_metrics.py",
      "blockId": "tests/test_metrics.py#block2",
      "phase": "06 · Test and verify",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Hand-check the confusion matrix",
      "path": "tests/test_metrics.py",
      "blockId": "tests/test_metrics.py#block3",
      "phase": "06 · Test and verify",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Hand-check retrieval and latency",
      "path": "tests/test_metrics.py",
      "blockId": "tests/test_metrics.py#block4",
      "phase": "06 · Test and verify",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:64",
      "kind": "block",
      "title": "Test abstention and undefined class rates",
      "path": "tests/test_metrics.py",
      "blockId": "tests/test_metrics.py#block5",
      "phase": "06 · Test and verify",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Test empty denominators",
      "path": "tests/test_metrics.py",
      "blockId": "tests/test_metrics.py#block6",
      "phase": "06 · Test and verify",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Test the ranking cutoff",
      "path": "tests/test_metrics.py",
      "blockId": "tests/test_metrics.py#block7",
      "phase": "06 · Test and verify",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\ndef test_misses_and_k():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1\n    assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Reject invalid top-k inputs",
      "path": "tests/test_metrics.py",
      "blockId": "tests/test_metrics.py#block8",
      "phase": "06 · Test and verify",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\ndef test_misses_and_k():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1\n    assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 2.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        evaluate({}, {}, \"dev\", k)\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:68",
      "kind": "block",
      "title": "Reject cross-split and missing cases",
      "path": "tests/test_metrics.py",
      "blockId": "tests/test_metrics.py#block9",
      "phase": "06 · Test and verify",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\ndef test_misses_and_k():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1\n    assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 2.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        evaluate({}, {}, \"dev\", k)\n\n\ndef test_split_and_missing_ids():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    with pytest.raises(ValueError, match=\"unexpected\"):\n        evaluate(g, p, \"holdout\", 1)\n    p.pop(\"d1\")\n    with pytest.raises(ValueError, match=\"missing=.*d1\"):\n        evaluate(g, p, \"dev\", 1)\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Reject duplicate prediction IDs",
      "path": "tests/test_metrics.py",
      "blockId": "tests/test_metrics.py#block10",
      "phase": "06 · Test and verify",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\ndef test_misses_and_k():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1\n    assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 2.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        evaluate({}, {}, \"dev\", k)\n\n\ndef test_split_and_missing_ids():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    with pytest.raises(ValueError, match=\"unexpected\"):\n        evaluate(g, p, \"holdout\", 1)\n    p.pop(\"d1\")\n    with pytest.raises(ValueError, match=\"missing=.*d1\"):\n        evaluate(g, p, \"dev\", 1)\n\n\ndef test_duplicate_prediction(tmp_path):\n    source = FIX / \"dev-predictions.jsonl\"\n    path = tmp_path / \"p.jsonl\"\n    path.write_text(source.read_text() + source.read_text())\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        predictions(path, \"fixture-v1\")\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Reject mismatched versions",
      "path": "tests/test_metrics.py",
      "blockId": "tests/test_metrics.py#block11",
      "phase": "06 · Test and verify",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\ndef test_misses_and_k():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1\n    assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 2.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        evaluate({}, {}, \"dev\", k)\n\n\ndef test_split_and_missing_ids():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    with pytest.raises(ValueError, match=\"unexpected\"):\n        evaluate(g, p, \"holdout\", 1)\n    p.pop(\"d1\")\n    with pytest.raises(ValueError, match=\"missing=.*d1\"):\n        evaluate(g, p, \"dev\", 1)\n\n\ndef test_duplicate_prediction(tmp_path):\n    source = FIX / \"dev-predictions.jsonl\"\n    path = tmp_path / \"p.jsonl\"\n    path.write_text(source.read_text() + source.read_text())\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        predictions(path, \"fixture-v1\")\n\n\ndef test_bad_version():\n    with pytest.raises(ValueError, match=\"version mismatch\"):\n        predictions(FIX / \"dev-predictions.jsonl\", \"wrong\")\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "block",
      "title": "Detect mutated gold bytes",
      "path": "tests/test_metrics.py",
      "blockId": "tests/test_metrics.py#block12",
      "phase": "06 · Test and verify",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\ndef test_misses_and_k():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1\n    assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 2.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        evaluate({}, {}, \"dev\", k)\n\n\ndef test_split_and_missing_ids():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    with pytest.raises(ValueError, match=\"unexpected\"):\n        evaluate(g, p, \"holdout\", 1)\n    p.pop(\"d1\")\n    with pytest.raises(ValueError, match=\"missing=.*d1\"):\n        evaluate(g, p, \"dev\", 1)\n\n\ndef test_duplicate_prediction(tmp_path):\n    source = FIX / \"dev-predictions.jsonl\"\n    path = tmp_path / \"p.jsonl\"\n    path.write_text(source.read_text() + source.read_text())\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        predictions(path, \"fixture-v1\")\n\n\ndef test_bad_version():\n    with pytest.raises(ValueError, match=\"version mismatch\"):\n        predictions(FIX / \"dev-predictions.jsonl\", \"wrong\")\n\n\ndef test_frozen_hash(tmp_path):\n    gold = tmp_path / \"gold.jsonl\"\n    gold.write_bytes((FIX / \"gold.jsonl\").read_bytes() + b\"\\n\")\n    with pytest.raises(ValueError, match=\"hash mismatch\"):\n        frozen_gold(gold, FIX / \"manifest.json\")\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:72",
      "kind": "block",
      "title": "Construct a duplicate gold fixture",
      "path": "tests/test_metrics.py",
      "blockId": "tests/test_metrics.py#block13",
      "phase": "06 · Test and verify",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\ndef test_misses_and_k():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1\n    assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 2.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        evaluate({}, {}, \"dev\", k)\n\n\ndef test_split_and_missing_ids():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    with pytest.raises(ValueError, match=\"unexpected\"):\n        evaluate(g, p, \"holdout\", 1)\n    p.pop(\"d1\")\n    with pytest.raises(ValueError, match=\"missing=.*d1\"):\n        evaluate(g, p, \"dev\", 1)\n\n\ndef test_duplicate_prediction(tmp_path):\n    source = FIX / \"dev-predictions.jsonl\"\n    path = tmp_path / \"p.jsonl\"\n    path.write_text(source.read_text() + source.read_text())\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        predictions(path, \"fixture-v1\")\n\n\ndef test_bad_version():\n    with pytest.raises(ValueError, match=\"version mismatch\"):\n        predictions(FIX / \"dev-predictions.jsonl\", \"wrong\")\n\n\ndef test_frozen_hash(tmp_path):\n    gold = tmp_path / \"gold.jsonl\"\n    gold.write_bytes((FIX / \"gold.jsonl\").read_bytes() + b\"\\n\")\n    with pytest.raises(ValueError, match=\"hash mismatch\"):\n        frozen_gold(gold, FIX / \"manifest.json\")\n\n\ndef test_duplicate_gold_across_splits(tmp_path):\n    import hashlib\n    gold = tmp_path / \"gold.jsonl\"\n    data = (FIX / \"gold.jsonl\").read_text().replace('\"h1\"', '\"d1\"')\n    gold.write_text(data)\n    manifest = tmp_path / \"manifest.json\"\n    manifest.write_text(json.dumps({\"version\": \"v2\", \"sha256\":\n                                    hashlib.sha256(gold.read_bytes()).hexdigest()}))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Prove global gold ID uniqueness",
      "path": "tests/test_metrics.py",
      "blockId": "tests/test_metrics.py#block14",
      "phase": "06 · Test and verify",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\ndef test_misses_and_k():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1\n    assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 2.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        evaluate({}, {}, \"dev\", k)\n\n\ndef test_split_and_missing_ids():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    with pytest.raises(ValueError, match=\"unexpected\"):\n        evaluate(g, p, \"holdout\", 1)\n    p.pop(\"d1\")\n    with pytest.raises(ValueError, match=\"missing=.*d1\"):\n        evaluate(g, p, \"dev\", 1)\n\n\ndef test_duplicate_prediction(tmp_path):\n    source = FIX / \"dev-predictions.jsonl\"\n    path = tmp_path / \"p.jsonl\"\n    path.write_text(source.read_text() + source.read_text())\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        predictions(path, \"fixture-v1\")\n\n\ndef test_bad_version():\n    with pytest.raises(ValueError, match=\"version mismatch\"):\n        predictions(FIX / \"dev-predictions.jsonl\", \"wrong\")\n\n\ndef test_frozen_hash(tmp_path):\n    gold = tmp_path / \"gold.jsonl\"\n    gold.write_bytes((FIX / \"gold.jsonl\").read_bytes() + b\"\\n\")\n    with pytest.raises(ValueError, match=\"hash mismatch\"):\n        frozen_gold(gold, FIX / \"manifest.json\")\n\n\ndef test_duplicate_gold_across_splits(tmp_path):\n    import hashlib\n    gold = tmp_path / \"gold.jsonl\"\n    data = (FIX / \"gold.jsonl\").read_text().replace('\"h1\"', '\"d1\"')\n    gold.write_text(data)\n    manifest = tmp_path / \"manifest.json\"\n    manifest.write_text(json.dumps({\"version\": \"v2\", \"sha256\":\n                                    hashlib.sha256(gold.read_bytes()).hexdigest()}))\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        frozen_gold(gold, manifest)\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
      "kind": "block",
      "title": "List malformed prediction scenarios",
      "path": "tests/test_metrics.py",
      "blockId": "tests/test_metrics.py#block15",
      "phase": "06 · Test and verify",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\ndef test_misses_and_k():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1\n    assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 2.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        evaluate({}, {}, \"dev\", k)\n\n\ndef test_split_and_missing_ids():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    with pytest.raises(ValueError, match=\"unexpected\"):\n        evaluate(g, p, \"holdout\", 1)\n    p.pop(\"d1\")\n    with pytest.raises(ValueError, match=\"missing=.*d1\"):\n        evaluate(g, p, \"dev\", 1)\n\n\ndef test_duplicate_prediction(tmp_path):\n    source = FIX / \"dev-predictions.jsonl\"\n    path = tmp_path / \"p.jsonl\"\n    path.write_text(source.read_text() + source.read_text())\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        predictions(path, \"fixture-v1\")\n\n\ndef test_bad_version():\n    with pytest.raises(ValueError, match=\"version mismatch\"):\n        predictions(FIX / \"dev-predictions.jsonl\", \"wrong\")\n\n\ndef test_frozen_hash(tmp_path):\n    gold = tmp_path / \"gold.jsonl\"\n    gold.write_bytes((FIX / \"gold.jsonl\").read_bytes() + b\"\\n\")\n    with pytest.raises(ValueError, match=\"hash mismatch\"):\n        frozen_gold(gold, FIX / \"manifest.json\")\n\n\ndef test_duplicate_gold_across_splits(tmp_path):\n    import hashlib\n    gold = tmp_path / \"gold.jsonl\"\n    data = (FIX / \"gold.jsonl\").read_text().replace('\"h1\"', '\"d1\"')\n    gold.write_text(data)\n    manifest = tmp_path / \"manifest.json\"\n    manifest.write_text(json.dumps({\"version\": \"v2\", \"sha256\":\n                                    hashlib.sha256(gold.read_bytes()).hexdigest()}))\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        frozen_gold(gold, manifest)\n\n\n@pytest.mark.parametrize(\"field,value\", [\n    (\"label\", True), (\"label\", 2), (\"ranked_ids\", [\"a\", \"a\"]),\n    (\"latency_ms\", -1), (\"latency_ms\", float(\"nan\")), (\"sample_id\", \"\"),\n])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:75",
      "kind": "block",
      "title": "Check malformed input failures",
      "path": "tests/test_metrics.py",
      "blockId": "tests/test_metrics.py#block16",
      "phase": "06 · Test and verify",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\ndef test_misses_and_k():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1\n    assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 2.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        evaluate({}, {}, \"dev\", k)\n\n\ndef test_split_and_missing_ids():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    with pytest.raises(ValueError, match=\"unexpected\"):\n        evaluate(g, p, \"holdout\", 1)\n    p.pop(\"d1\")\n    with pytest.raises(ValueError, match=\"missing=.*d1\"):\n        evaluate(g, p, \"dev\", 1)\n\n\ndef test_duplicate_prediction(tmp_path):\n    source = FIX / \"dev-predictions.jsonl\"\n    path = tmp_path / \"p.jsonl\"\n    path.write_text(source.read_text() + source.read_text())\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        predictions(path, \"fixture-v1\")\n\n\ndef test_bad_version():\n    with pytest.raises(ValueError, match=\"version mismatch\"):\n        predictions(FIX / \"dev-predictions.jsonl\", \"wrong\")\n\n\ndef test_frozen_hash(tmp_path):\n    gold = tmp_path / \"gold.jsonl\"\n    gold.write_bytes((FIX / \"gold.jsonl\").read_bytes() + b\"\\n\")\n    with pytest.raises(ValueError, match=\"hash mismatch\"):\n        frozen_gold(gold, FIX / \"manifest.json\")\n\n\ndef test_duplicate_gold_across_splits(tmp_path):\n    import hashlib\n    gold = tmp_path / \"gold.jsonl\"\n    data = (FIX / \"gold.jsonl\").read_text().replace('\"h1\"', '\"d1\"')\n    gold.write_text(data)\n    manifest = tmp_path / \"manifest.json\"\n    manifest.write_text(json.dumps({\"version\": \"v2\", \"sha256\":\n                                    hashlib.sha256(gold.read_bytes()).hexdigest()}))\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        frozen_gold(gold, manifest)\n\n\n@pytest.mark.parametrize(\"field,value\", [\n    (\"label\", True), (\"label\", 2), (\"ranked_ids\", [\"a\", \"a\"]),\n    (\"latency_ms\", -1), (\"latency_ms\", float(\"nan\")), (\"sample_id\", \"\"),\n])\ndef test_invalid_prediction_fields(tmp_path, field, value):\n    row = json.loads((FIX / \"dev-predictions.jsonl\").read_text().splitlines()[0])\n    row[field] = value\n    path = tmp_path / \"p.jsonl\"\n    path.write_text(json.dumps(row) + \"\\n\")\n    with pytest.raises(ValueError):\n        predictions(path, \"fixture-v1\")\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "block",
      "title": "Check nearest-rank boundaries",
      "path": "tests/test_metrics.py",
      "blockId": "tests/test_metrics.py#block17",
      "phase": "06 · Test and verify",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom eval_metrics.dataset import Gold, Prediction, frozen_gold, predictions\nfrom eval_metrics.metrics import evaluate, nearest_rank, ratio\n\nFIX = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\ndef load():\n    return frozen_gold(FIX / \"gold.jsonl\", FIX / \"manifest.json\")\n\n\ndef test_hand_calculated():\n    version, gold = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", version)\n    r = evaluate(gold, p, \"dev\", 2)\n    assert [r[key] for key in (\"tp\", \"fp\", \"fn\", \"tn\")] == [1, 1, 1, 1]\n    assert all(r[key] == .5 for key in (\"accuracy\", \"precision\", \"recall\", \"f1\"))\n    assert r[\"coverage\"] == 1\n    assert (r[\"hits\"], r[\"ranking_samples\"], r[\"hit_rate_at_k\"]) == (2, 3, 2/3)\n    assert (r[\"latency_samples\"], r[\"p50_ms\"], r[\"p95_ms\"]) == (4, 20, 40)\n\n\ndef test_holdout_abstention():\n    version, gold = load()\n    r = evaluate(gold, predictions(FIX / \"holdout-predictions.jsonl\", version),\n                 \"holdout\", 2)\n    assert r[\"samples\"] == 2 and r[\"answered\"] == 1\n    assert r[\"coverage\"] == .5 and r[\"accuracy\"] == 1\n    assert r[\"precision\"] is None and r[\"recall\"] is None and r[\"f1\"] is None\n    assert r[\"hit_rate_at_k\"] == 0 and r[\"latency_samples\"] == 1\n\n\ndef test_empty_metrics():\n    r = evaluate({}, {}, \"dev\", 1)\n    assert all(r[key] is None for key in (\"accuracy\", \"precision\", \"recall\", \"f1\",\n                                          \"coverage\", \"hit_rate_at_k\", \"p50_ms\", \"p95_ms\"))\n    assert ratio(0, 3) == 0 and ratio(0, 0) is None\n\n\ndef test_misses_and_k():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    assert evaluate(g, p, \"dev\", 1)[\"hits\"] == 1\n    assert evaluate(g, p, \"dev\", 3)[\"hits\"] == 3\n\n\n@pytest.mark.parametrize(\"k\", [0, -1, True, 2.5])\ndef test_invalid_k(k):\n    with pytest.raises(ValueError, match=\"positive integer\"):\n        evaluate({}, {}, \"dev\", k)\n\n\ndef test_split_and_missing_ids():\n    v, g = load()\n    p = predictions(FIX / \"dev-predictions.jsonl\", v)\n    with pytest.raises(ValueError, match=\"unexpected\"):\n        evaluate(g, p, \"holdout\", 1)\n    p.pop(\"d1\")\n    with pytest.raises(ValueError, match=\"missing=.*d1\"):\n        evaluate(g, p, \"dev\", 1)\n\n\ndef test_duplicate_prediction(tmp_path):\n    source = FIX / \"dev-predictions.jsonl\"\n    path = tmp_path / \"p.jsonl\"\n    path.write_text(source.read_text() + source.read_text())\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        predictions(path, \"fixture-v1\")\n\n\ndef test_bad_version():\n    with pytest.raises(ValueError, match=\"version mismatch\"):\n        predictions(FIX / \"dev-predictions.jsonl\", \"wrong\")\n\n\ndef test_frozen_hash(tmp_path):\n    gold = tmp_path / \"gold.jsonl\"\n    gold.write_bytes((FIX / \"gold.jsonl\").read_bytes() + b\"\\n\")\n    with pytest.raises(ValueError, match=\"hash mismatch\"):\n        frozen_gold(gold, FIX / \"manifest.json\")\n\n\ndef test_duplicate_gold_across_splits(tmp_path):\n    import hashlib\n    gold = tmp_path / \"gold.jsonl\"\n    data = (FIX / \"gold.jsonl\").read_text().replace('\"h1\"', '\"d1\"')\n    gold.write_text(data)\n    manifest = tmp_path / \"manifest.json\"\n    manifest.write_text(json.dumps({\"version\": \"v2\", \"sha256\":\n                                    hashlib.sha256(gold.read_bytes()).hexdigest()}))\n    with pytest.raises(ValueError, match=\"duplicate sample ID\"):\n        frozen_gold(gold, manifest)\n\n\n@pytest.mark.parametrize(\"field,value\", [\n    (\"label\", True), (\"label\", 2), (\"ranked_ids\", [\"a\", \"a\"]),\n    (\"latency_ms\", -1), (\"latency_ms\", float(\"nan\")), (\"sample_id\", \"\"),\n])\ndef test_invalid_prediction_fields(tmp_path, field, value):\n    row = json.loads((FIX / \"dev-predictions.jsonl\").read_text().splitlines()[0])\n    row[field] = value\n    path = tmp_path / \"p.jsonl\"\n    path.write_text(json.dumps(row) + \"\\n\")\n    with pytest.raises(ValueError):\n        predictions(path, \"fixture-v1\")\n\n\ndef test_nearest_rank():\n    assert nearest_rank([40, 20, 10, 30], 50) == 20\n    assert nearest_rank([40, 20, 10, 30], 95) == 40\n    assert nearest_rank([], 95) is None\n    with pytest.raises(ValueError):\n        nearest_rank([1], 0)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:77",
      "kind": "setup",
      "title": "Inspect the completed file list",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "find src fixtures tests -type f",
      "output": "Expected paths (order may vary):\nsrc/eval_metrics/__init__.py\nfixtures/gold.jsonl\nfixtures/manifest.json\nfixtures/dev-predictions.jsonl\nfixtures/holdout-predictions.jsonl\nsrc/eval_metrics/dataset.py\nsrc/eval_metrics/metrics.py\nsrc/eval_metrics/cli.py\ntests/test_metrics.py"
    },
    {
      "id": "step:78",
      "kind": "setup",
      "title": "List the project root",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "ls",
      "output": "Expected: fixtures  pyproject.toml  src  tests"
    },
    {
      "id": "step:79",
      "kind": "setup",
      "title": "Generate the dependency lock",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv lock --python 3.12",
      "output": "Verified: resolved 6 packages; generated uv.lock."
    },
    {
      "id": "step:80",
      "kind": "setup",
      "title": "Install the locked environment",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: evaluation-metrics 0.1.0 installed; pytest 8.3.5 installed."
    },
    {
      "id": "step:81",
      "kind": "setup",
      "title": "Run the four-case development calculator",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked eval-metrics --gold fixtures/gold.jsonl --manifest fixtures/manifest.json --predictions fixtures/dev-predictions.jsonl --split dev --k 2",
      "output": "{\n  \"dataset_version\": \"fixture-v1\",\n  \"split\": \"dev\",\n  \"samples\": 4,\n  \"answered\": 4,\n  \"abstained\": 0,\n  \"tp\": 1,\n  \"fp\": 1,\n  \"fn\": 1,\n  \"tn\": 1,\n  \"accuracy\": 0.5,\n  \"precision\": 0.5,\n  \"recall\": 0.5,\n  \"f1\": 0.5,\n  \"coverage\": 1.0,\n  \"k\": 2,\n  \"hits\": 2,\n  \"ranking_samples\": 3,\n  \"hit_rate_at_k\": 0.6666666666666666,\n  \"latency_samples\": 4,\n  \"p50_ms\": 20.0,\n  \"p95_ms\": 40.0\n}"
    },
    {
      "id": "step:82",
      "kind": "setup",
      "title": "Run the held-out abstention example",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked eval-metrics --gold fixtures/gold.jsonl --manifest fixtures/manifest.json --predictions fixtures/holdout-predictions.jsonl --split holdout --k 2",
      "output": "{\n  \"dataset_version\": \"fixture-v1\",\n  \"split\": \"holdout\",\n  \"samples\": 2,\n  \"answered\": 1,\n  \"abstained\": 1,\n  \"tp\": 0,\n  \"fp\": 0,\n  \"fn\": 0,\n  \"tn\": 1,\n  \"accuracy\": 1.0,\n  \"precision\": null,\n  \"recall\": null,\n  \"f1\": null,\n  \"coverage\": 0.5,\n  \"k\": 2,\n  \"hits\": 0,\n  \"ranking_samples\": 1,\n  \"hit_rate_at_k\": 0.0,\n  \"latency_samples\": 1,\n  \"p50_ms\": 15.0,\n  \"p95_ms\": 15.0\n}"
    },
    {
      "id": "step:83",
      "kind": "setup",
      "title": "Reject predictions for the wrong split",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked eval-metrics --gold fixtures/gold.jsonl --manifest fixtures/manifest.json --predictions fixtures/dev-predictions.jsonl --split holdout --k 2",
      "output": "ERROR: prediction ID mismatch: missing=['h1', 'h2'], unexpected=['d1', 'd2', 'd3', 'd4']"
    },
    {
      "id": "step:84",
      "kind": "setup",
      "title": "Run actual automated tests",
      "path": null,
      "blockId": null,
      "phase": "06 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": ".................... [100%]\n20 passed (duration varies)"
    },
    {
      "id": "step:85",
      "kind": "result",
      "title": "Your finished evaluation calculator",
      "path": null,
      "blockId": null,
      "phase": "07 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:86",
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
      "from": "src/eval_metrics/cli.py#block1",
      "to": "src/eval_metrics/dataset.py#block9",
      "evidence": "CLI imports the frozen gold loader."
    },
    {
      "from": "src/eval_metrics/cli.py#block1",
      "to": "src/eval_metrics/dataset.py#block11",
      "evidence": "CLI imports the prediction loader."
    },
    {
      "from": "src/eval_metrics/cli.py#block1",
      "to": "src/eval_metrics/metrics.py#block5",
      "evidence": "CLI imports the evaluator."
    },
    {
      "from": "src/eval_metrics/metrics.py#block1",
      "to": "src/eval_metrics/dataset.py#block2",
      "evidence": "Metric inputs are typed Gold records."
    },
    {
      "from": "src/eval_metrics/metrics.py#block1",
      "to": "src/eval_metrics/dataset.py#block3",
      "evidence": "Metric inputs are typed Prediction records."
    },
    {
      "from": "src/eval_metrics/metrics.py#block9",
      "to": "src/eval_metrics/metrics.py#block2",
      "evidence": "Accuracy uses the ratio helper."
    },
    {
      "from": "src/eval_metrics/metrics.py#block11",
      "to": "src/eval_metrics/metrics.py#block4",
      "evidence": "Latency results use nearest-rank calculation."
    },
    {
      "from": "tests/test_metrics.py#block1",
      "to": "src/eval_metrics/metrics.py#block5",
      "evidence": "Tests import and exercise the evaluator."
    },
    {
      "from": "tests/test_metrics.py#block1",
      "to": "src/eval_metrics/dataset.py#block9",
      "evidence": "Tests load and verify the frozen gold data."
    },
    {
      "from": "src/eval_metrics/dataset.py#block9",
      "to": "fixtures/manifest.json#block1",
      "evidence": "The gold loader checks the manifest version and digest."
    },
    {
      "from": "src/eval_metrics/dataset.py#block10",
      "to": "fixtures/gold.jsonl#block1",
      "evidence": "The gold loader parses committed labeled rows."
    },
    {
      "from": "src/eval_metrics/dataset.py#block12",
      "to": "fixtures/dev-predictions.jsonl#block1",
      "evidence": "Predictions are read from independently authored JSONL."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
