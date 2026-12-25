window.MINI_REPLAY_DATA = {
  "revision": "ai-d03-m10-document-grader-precision-recall-benchmark-1",
  "palette": {
    "Package foundations": "#65c9a8",
    "Labeled evaluation data": "#efb675",
    "Metrics and benchmark": "#8aa9ef",
    "Model clients and CLI": "#d2a1e6",
    "Contract tests": "#94cbe9"
  },
  "descriptions": {
    "Package foundations": "Locked actual prior packages",
    "Labeled evaluation data": "Independent reference judgments and fixture predictions",
    "Metrics and benchmark": "Strict metrics and actual grader execution",
    "Model clients and CLI": "Fixture, lexical and optional live SDK",
    "Contract tests": "Metric, validity, privacy and wire checks"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Locked dependencies and independent labels",
    "Application": "Actual benchmark and model clients",
    "Testing": "Metric, validity and SDK contracts"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Package foundations",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Pin package build tools",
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
          "comment": "Pin package build tools"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Declare distribution and runtime",
          "start": 4,
          "end": 9,
          "highlight": [
            [
              5,
              9
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Declare distribution and runtime"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Resolve real sibling packages",
          "start": 10,
          "end": 13,
          "highlight": [
            [
              11,
              13
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Resolve real sibling packages"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Expose CLI and test dependency",
          "start": 14,
          "end": 20,
          "highlight": [
            [
              15,
              20
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Expose CLI and test dependency"
        }
      ]
    },
    "src/grader_benchmark/__init__.py": {
      "primary": "Package foundations",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/grader_benchmark/__init__.py#block1",
          "name": "Set the benchmark version",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Package foundations",
          "kind": "code",
          "comment": "Set the benchmark version"
        }
      ]
    },
    "fixtures/gold.jsonl": {
      "primary": "Labeled evaluation data",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "fixtures/gold.jsonl#block1",
          "name": "Label question 1: What does a cache store in memory",
          "start": 1,
          "end": 4,
          "highlight": [
            [
              1,
              4
            ]
          ],
          "domain": "Labeled evaluation data",
          "kind": "config",
          "comment": "Label question 1: What does a cache store in memory"
        },
        {
          "id": "fixtures/gold.jsonl#block2",
          "name": "Label question 2: How does an embedding represent text",
          "start": 5,
          "end": 8,
          "highlight": [
            [
              5,
              8
            ]
          ],
          "domain": "Labeled evaluation data",
          "kind": "config",
          "comment": "Label question 2: How does an embedding represent text"
        },
        {
          "id": "fixtures/gold.jsonl#block3",
          "name": "Label question 3: Why must the query embedding use the same model as the index",
          "start": 9,
          "end": 12,
          "highlight": [
            [
              9,
              12
            ]
          ],
          "domain": "Labeled evaluation data",
          "kind": "config",
          "comment": "Label question 3: Why must the query embedding use the same model as the index"
        },
        {
          "id": "fixtures/gold.jsonl#block4",
          "name": "Label question 4: How does a page reference identify the origin of a retrieved passage",
          "start": 13,
          "end": 16,
          "highlight": [
            [
              13,
              16
            ]
          ],
          "domain": "Labeled evaluation data",
          "kind": "config",
          "comment": "Label question 4: How does a page reference identify the origin of a retrieved passage"
        },
        {
          "id": "fixtures/gold.jsonl#block5",
          "name": "Label question 5: How does vector search choose similar documents",
          "start": 17,
          "end": 20,
          "highlight": [
            [
              17,
              20
            ]
          ],
          "domain": "Labeled evaluation data",
          "kind": "config",
          "comment": "Label question 5: How does vector search choose similar documents"
        },
        {
          "id": "fixtures/gold.jsonl#block6",
          "name": "Label question 6: How do backup copies help recover accidentally deleted data",
          "start": 21,
          "end": 24,
          "highlight": [
            [
              21,
              24
            ]
          ],
          "domain": "Labeled evaluation data",
          "kind": "config",
          "comment": "Label question 6: How do backup copies help recover accidentally deleted data"
        },
        {
          "id": "fixtures/gold.jsonl#block7",
          "name": "Label question 7: When should a factual RAG agent refuse to answer",
          "start": 25,
          "end": 28,
          "highlight": [
            [
              25,
              28
            ]
          ],
          "domain": "Labeled evaluation data",
          "kind": "config",
          "comment": "Label question 7: When should a factual RAG agent refuse to answer"
        },
        {
          "id": "fixtures/gold.jsonl#block8",
          "name": "Label question 8: When may an agent send a query to web search",
          "start": 29,
          "end": 32,
          "highlight": [
            [
              29,
              32
            ]
          ],
          "domain": "Labeled evaluation data",
          "kind": "config",
          "comment": "Label question 8: When may an agent send a query to web search"
        },
        {
          "id": "fixtures/gold.jsonl#block9",
          "name": "Label question 9: How does a relevance grader differ from grounding",
          "start": 33,
          "end": 36,
          "highlight": [
            [
              33,
              36
            ]
          ],
          "domain": "Labeled evaluation data",
          "kind": "config",
          "comment": "Label question 9: How does a relevance grader differ from grounding"
        },
        {
          "id": "fixtures/gold.jsonl#block10",
          "name": "Label question 10: What should a RAG usefulness judge evaluate",
          "start": 37,
          "end": 40,
          "highlight": [
            [
              37,
              40
            ]
          ],
          "domain": "Labeled evaluation data",
          "kind": "config",
          "comment": "Label question 10: What should a RAG usefulness judge evaluate"
        }
      ]
    },
    "fixtures/predictions.jsonl": {
      "primary": "Labeled evaluation data",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "fixtures/predictions.jsonl#block1",
          "name": "Write controlled predictions 01–08",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Labeled evaluation data",
          "kind": "config",
          "comment": "Write controlled predictions 01–08"
        },
        {
          "id": "fixtures/predictions.jsonl#block2",
          "name": "Write controlled predictions 09–16",
          "start": 9,
          "end": 16,
          "highlight": [
            [
              9,
              16
            ]
          ],
          "domain": "Labeled evaluation data",
          "kind": "config",
          "comment": "Write controlled predictions 09–16"
        },
        {
          "id": "fixtures/predictions.jsonl#block3",
          "name": "Write controlled predictions 17–24",
          "start": 17,
          "end": 24,
          "highlight": [
            [
              17,
              24
            ]
          ],
          "domain": "Labeled evaluation data",
          "kind": "config",
          "comment": "Write controlled predictions 17–24"
        },
        {
          "id": "fixtures/predictions.jsonl#block4",
          "name": "Write controlled predictions 25–32",
          "start": 25,
          "end": 32,
          "highlight": [
            [
              25,
              32
            ]
          ],
          "domain": "Labeled evaluation data",
          "kind": "config",
          "comment": "Write controlled predictions 25–32"
        },
        {
          "id": "fixtures/predictions.jsonl#block5",
          "name": "Write controlled predictions 33–40",
          "start": 33,
          "end": 40,
          "highlight": [
            [
              33,
              40
            ]
          ],
          "domain": "Labeled evaluation data",
          "kind": "config",
          "comment": "Write controlled predictions 33–40"
        }
      ]
    },
    "src/grader_benchmark/schema.py": {
      "primary": "Labeled evaluation data",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/grader_benchmark/schema.py#block1",
          "name": "Import typed validation and JSON parsing",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Labeled evaluation data",
          "kind": "import",
          "comment": "Import typed validation and JSON parsing"
        },
        {
          "id": "src/grader_benchmark/schema.py#block2",
          "name": "Define a strict labeled pair",
          "start": 6,
          "end": 13,
          "highlight": [
            [
              7,
              13
            ]
          ],
          "domain": "Labeled evaluation data",
          "kind": "type",
          "comment": "Define a strict labeled pair"
        },
        {
          "id": "src/grader_benchmark/schema.py#block3",
          "name": "Define a strict fixture decision",
          "start": 14,
          "end": 18,
          "highlight": [
            [
              15,
              18
            ]
          ],
          "domain": "Labeled evaluation data",
          "kind": "type",
          "comment": "Define a strict fixture decision"
        },
        {
          "id": "src/grader_benchmark/schema.py#block4",
          "name": "Parse every record and reject repeated identifiers",
          "start": 19,
          "end": 25,
          "highlight": [
            [
              20,
              25
            ]
          ],
          "domain": "Labeled evaluation data",
          "kind": "method",
          "comment": "Parse every record and reject repeated identifiers"
        },
        {
          "id": "src/grader_benchmark/schema.py#block5",
          "name": "Enforce the forty-pair evaluation contract",
          "start": 26,
          "end": 34,
          "highlight": [
            [
              27,
              34
            ]
          ],
          "domain": "Labeled evaluation data",
          "kind": "method",
          "comment": "Enforce the forty-pair evaluation contract"
        },
        {
          "id": "src/grader_benchmark/schema.py#block6",
          "name": "Require a perfectly aligned fixture prediction set",
          "start": 35,
          "end": 41,
          "highlight": [
            [
              36,
              41
            ]
          ],
          "domain": "Labeled evaluation data",
          "kind": "method",
          "comment": "Require a perfectly aligned fixture prediction set"
        }
      ]
    },
    "src/grader_benchmark/metrics.py": {
      "primary": "Metrics and benchmark",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/grader_benchmark/metrics.py#block1",
          "name": "Validate inputs and compute all four confusion cells",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              2,
              9
            ]
          ],
          "domain": "Metrics and benchmark",
          "kind": "method",
          "comment": "Validate inputs and compute all four confusion cells"
        },
        {
          "id": "src/grader_benchmark/metrics.py#block2",
          "name": "Compute precision recall and F1 with undefined ratios",
          "start": 10,
          "end": 18,
          "highlight": [
            [
              11,
              18
            ]
          ],
          "domain": "Metrics and benchmark",
          "kind": "method",
          "comment": "Compute precision recall and F1 with undefined ratios"
        }
      ]
    },
    "src/grader_benchmark/benchmark.py": {
      "primary": "Metrics and benchmark",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/grader_benchmark/benchmark.py#block1",
          "name": "Import the real grader and input contracts",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Metrics and benchmark",
          "kind": "import",
          "comment": "Import the real grader and input contracts"
        },
        {
          "id": "src/grader_benchmark/benchmark.py#block2",
          "name": "Create grouped passages without leaking labels",
          "start": 9,
          "end": 16,
          "highlight": [
            [
              10,
              16
            ]
          ],
          "domain": "Metrics and benchmark",
          "kind": "method",
          "comment": "Create grouped passages without leaking labels"
        },
        {
          "id": "src/grader_benchmark/benchmark.py#block3",
          "name": "Run the actual batch grader once per question",
          "start": 17,
          "end": 24,
          "highlight": [
            [
              18,
              24
            ]
          ],
          "domain": "Metrics and benchmark",
          "kind": "code",
          "comment": "Run the actual batch grader once per question"
        },
        {
          "id": "src/grader_benchmark/benchmark.py#block4",
          "name": "Collect per-pair decisions and operational failures",
          "start": 25,
          "end": 33,
          "highlight": [
            [
              26,
              33
            ]
          ],
          "domain": "Metrics and benchmark",
          "kind": "code",
          "comment": "Collect per-pair decisions and operational failures"
        },
        {
          "id": "src/grader_benchmark/benchmark.py#block5",
          "name": "Expose concrete error examples and validity coverage",
          "start": 34,
          "end": 41,
          "highlight": [
            [
              35,
              41
            ]
          ],
          "domain": "Metrics and benchmark",
          "kind": "code",
          "comment": "Expose concrete error examples and validity coverage"
        },
        {
          "id": "src/grader_benchmark/benchmark.py#block6",
          "name": "Report coverage and verify all decisions were accepted",
          "start": 42,
          "end": 45,
          "highlight": [
            [
              42,
              45
            ]
          ],
          "domain": "Metrics and benchmark",
          "kind": "code",
          "comment": "Report coverage and verify all decisions were accepted"
        }
      ]
    },
    "src/grader_benchmark/clients.py": {
      "primary": "Model clients and CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/grader_benchmark/clients.py#block1",
          "name": "Import actual SDK and tokenizer tools",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Model clients and CLI",
          "kind": "import",
          "comment": "Import actual SDK and tokenizer tools"
        },
        {
          "id": "src/grader_benchmark/clients.py#block2",
          "name": "Parse actual prior grader payloads safely",
          "start": 8,
          "end": 13,
          "highlight": [
            [
              9,
              13
            ]
          ],
          "domain": "Model clients and CLI",
          "kind": "method",
          "comment": "Parse actual prior grader payloads safely"
        },
        {
          "id": "src/grader_benchmark/clients.py#block3",
          "name": "Replay controlled predictions independently of gold",
          "start": 14,
          "end": 22,
          "highlight": [
            [
              15,
              22
            ]
          ],
          "domain": "Model clients and CLI",
          "kind": "type",
          "comment": "Replay controlled predictions independently of gold"
        },
        {
          "id": "src/grader_benchmark/clients.py#block4",
          "name": "Define a transparent lexical baseline",
          "start": 23,
          "end": 31,
          "highlight": [
            [
              24,
              31
            ]
          ],
          "domain": "Model clients and CLI",
          "kind": "method",
          "comment": "Define a transparent lexical baseline"
        },
        {
          "id": "src/grader_benchmark/clients.py#block5",
          "name": "Run the baseline on every actual passage",
          "start": 32,
          "end": 40,
          "highlight": [
            [
              33,
              40
            ]
          ],
          "domain": "Model clients and CLI",
          "kind": "type",
          "comment": "Run the baseline on every actual passage"
        },
        {
          "id": "src/grader_benchmark/clients.py#block6",
          "name": "Select an explicit live model and enforce the external gate",
          "start": 41,
          "end": 49,
          "highlight": [
            [
              42,
              49
            ]
          ],
          "domain": "Model clients and CLI",
          "kind": "method",
          "comment": "Select an explicit live model and enforce the external gate"
        },
        {
          "id": "src/grader_benchmark/clients.py#block7",
          "name": "Configure alternate local models on loopback only",
          "start": 50,
          "end": 55,
          "highlight": [
            [
              50,
              55
            ]
          ],
          "domain": "Model clients and CLI",
          "kind": "code",
          "comment": "Configure alternate local models on loopback only"
        }
      ]
    },
    "src/grader_benchmark/cli.py": {
      "primary": "Model clients and CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/grader_benchmark/cli.py#block1",
          "name": "Import argument parsing and real evaluator",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Model clients and CLI",
          "kind": "import",
          "comment": "Import argument parsing and real evaluator"
        },
        {
          "id": "src/grader_benchmark/cli.py#block2",
          "name": "Expose fixed data and mode options",
          "start": 9,
          "end": 17,
          "highlight": [
            [
              10,
              17
            ]
          ],
          "domain": "Model clients and CLI",
          "kind": "method",
          "comment": "Expose fixed data and mode options"
        },
        {
          "id": "src/grader_benchmark/cli.py#block3",
          "name": "Reject incompatible experiments before loading any model",
          "start": 18,
          "end": 24,
          "highlight": [
            [
              18,
              24
            ]
          ],
          "domain": "Model clients and CLI",
          "kind": "code",
          "comment": "Reject incompatible experiments before loading any model"
        },
        {
          "id": "src/grader_benchmark/cli.py#block4",
          "name": "Construct only the selected adapter",
          "start": 25,
          "end": 32,
          "highlight": [
            [
              25,
              32
            ]
          ],
          "domain": "Model clients and CLI",
          "kind": "code",
          "comment": "Construct only the selected adapter"
        },
        {
          "id": "src/grader_benchmark/cli.py#block5",
          "name": "Print complete actual output and fail incomplete runs",
          "start": 33,
          "end": 40,
          "highlight": [
            [
              33,
              40
            ]
          ],
          "domain": "Model clients and CLI",
          "kind": "code",
          "comment": "Print complete actual output and fail incomplete runs"
        }
      ]
    },
    "tests/test_benchmark.py": {
      "primary": "Contract tests",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_benchmark.py#block1",
          "name": "Import benchmark and actual SDK test interfaces",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Contract tests",
          "kind": "import",
          "comment": "Import benchmark and actual SDK test interfaces"
        },
        {
          "id": "tests/test_benchmark.py#block2",
          "name": "Load stable independent test data",
          "start": 9,
          "end": 16,
          "highlight": [
            [
              9,
              16
            ]
          ],
          "domain": "Contract tests",
          "kind": "import",
          "comment": "Load stable independent test data"
        },
        {
          "id": "tests/test_benchmark.py#block3",
          "name": "Assert the independently known confusion cells",
          "start": 17,
          "end": 25,
          "highlight": [
            [
              18,
              25
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Assert the independently known confusion cells"
        },
        {
          "id": "tests/test_benchmark.py#block4",
          "name": "Verify coverage error review and label isolation",
          "start": 26,
          "end": 32,
          "highlight": [
            [
              26,
              32
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Verify coverage error review and label isolation"
        },
        {
          "id": "tests/test_benchmark.py#block5",
          "name": "Exercise all undefined metric denominators",
          "start": 33,
          "end": 41,
          "highlight": [
            [
              34,
              41
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Exercise all undefined metric denominators"
        },
        {
          "id": "tests/test_benchmark.py#block6",
          "name": "Reject incoherent metric inputs and invalid datasets",
          "start": 42,
          "end": 50,
          "highlight": [
            [
              43,
              50
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Reject incoherent metric inputs and invalid datasets"
        },
        {
          "id": "tests/test_benchmark.py#block7",
          "name": "Apply four independent reference corruptions",
          "start": 51,
          "end": 58,
          "highlight": [
            [
              51,
              58
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Apply four independent reference corruptions"
        },
        {
          "id": "tests/test_benchmark.py#block8",
          "name": "Validate independent prediction identifier alignment",
          "start": 59,
          "end": 67,
          "highlight": [
            [
              60,
              67
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Validate independent prediction identifier alignment"
        },
        {
          "id": "tests/test_benchmark.py#block9",
          "name": "Verify the lexical score without using reference labels",
          "start": 68,
          "end": 76,
          "highlight": [
            [
              69,
              76
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Verify the lexical score without using reference labels"
        },
        {
          "id": "tests/test_benchmark.py#block10",
          "name": "Match actual decisions to independent token-set calculation",
          "start": 77,
          "end": 83,
          "highlight": [
            [
              77,
              83
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Match actual decisions to independent token-set calculation"
        },
        {
          "id": "tests/test_benchmark.py#block11",
          "name": "Exercise operational failure and partial decision coverage",
          "start": 84,
          "end": 92,
          "highlight": [
            [
              85,
              92
            ]
          ],
          "domain": "Contract tests",
          "kind": "type",
          "comment": "Exercise operational failure and partial decision coverage"
        },
        {
          "id": "tests/test_benchmark.py#block12",
          "name": "Prevent unauthorized API experiments",
          "start": 93,
          "end": 101,
          "highlight": [
            [
              94,
              101
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Prevent unauthorized API experiments"
        },
        {
          "id": "tests/test_benchmark.py#block13",
          "name": "Verify actual SDK loopback request serialization",
          "start": 102,
          "end": 110,
          "highlight": [
            [
              103,
              110
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Verify actual SDK loopback request serialization"
        },
        {
          "id": "tests/test_benchmark.py#block14",
          "name": "Inspect actual model and unlabeled wire payload",
          "start": 111,
          "end": 118,
          "highlight": [
            [
              111,
              118
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Inspect actual model and unlabeled wire payload"
        },
        {
          "id": "tests/test_benchmark.py#block15",
          "name": "Assert ten genuine SDK calls and report distinction",
          "start": 119,
          "end": 126,
          "highlight": [
            [
              119,
              126
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Assert ten genuine SDK calls and report distinction"
        },
        {
          "id": "tests/test_benchmark.py#block16",
          "name": "Verify runnable CLI report and explicit mode isolation",
          "start": 127,
          "end": 135,
          "highlight": [
            [
              128,
              135
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Verify runnable CLI report and explicit mode isolation"
        },
        {
          "id": "tests/test_benchmark.py#block17",
          "name": "Mark authorized API reports non-private",
          "start": 136,
          "end": 141,
          "highlight": [
            [
              137,
              141
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Mark authorized API reports non-private"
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
        "src/grader_benchmark/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Labeled evaluation data",
      "ids": [
        "fixtures/gold.jsonl#block1",
        "fixtures/gold.jsonl#block2",
        "fixtures/gold.jsonl#block3",
        "fixtures/gold.jsonl#block4",
        "fixtures/gold.jsonl#block5",
        "fixtures/gold.jsonl#block6",
        "fixtures/gold.jsonl#block7",
        "fixtures/gold.jsonl#block8",
        "fixtures/gold.jsonl#block9",
        "fixtures/gold.jsonl#block10",
        "fixtures/predictions.jsonl#block1",
        "fixtures/predictions.jsonl#block2",
        "fixtures/predictions.jsonl#block3",
        "fixtures/predictions.jsonl#block4",
        "fixtures/predictions.jsonl#block5",
        "src/grader_benchmark/schema.py#block1",
        "src/grader_benchmark/schema.py#block2",
        "src/grader_benchmark/schema.py#block3",
        "src/grader_benchmark/schema.py#block4",
        "src/grader_benchmark/schema.py#block5",
        "src/grader_benchmark/schema.py#block6"
      ]
    },
    {
      "name": "03 · Metrics and benchmark",
      "ids": [
        "src/grader_benchmark/metrics.py#block1",
        "src/grader_benchmark/metrics.py#block2",
        "src/grader_benchmark/benchmark.py#block1",
        "src/grader_benchmark/benchmark.py#block2",
        "src/grader_benchmark/benchmark.py#block3",
        "src/grader_benchmark/benchmark.py#block4",
        "src/grader_benchmark/benchmark.py#block5",
        "src/grader_benchmark/benchmark.py#block6"
      ]
    },
    {
      "name": "04 · Model clients and CLI",
      "ids": [
        "src/grader_benchmark/clients.py#block1",
        "src/grader_benchmark/clients.py#block2",
        "src/grader_benchmark/clients.py#block3",
        "src/grader_benchmark/clients.py#block4",
        "src/grader_benchmark/clients.py#block5",
        "src/grader_benchmark/clients.py#block6",
        "src/grader_benchmark/clients.py#block7",
        "src/grader_benchmark/cli.py#block1",
        "src/grader_benchmark/cli.py#block2",
        "src/grader_benchmark/cli.py#block3",
        "src/grader_benchmark/cli.py#block4",
        "src/grader_benchmark/cli.py#block5"
      ]
    },
    {
      "name": "05 · Contract tests",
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
        "tests/test_benchmark.py#block14",
        "tests/test_benchmark.py#block15",
        "tests/test_benchmark.py#block16",
        "tests/test_benchmark.py#block17"
      ]
    }
  ],
  "sections": [
    [
      "Build the document grader benchmark",
      [
        "Package foundations",
        "Labeled evaluation data",
        "Metrics and benchmark",
        "Model clients and CLI"
      ]
    ],
    [
      "Verify benchmark and model boundaries",
      [
        "Contract tests"
      ]
    ]
  ],
  "events": [
    {
      "id": "step:1",
      "kind": "setup",
      "title": "Locate the project repository",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: Mini-Projects repository."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create an independent benchmark project",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p ai-d03-m10-document-grader-precision-recall-benchmark/project",
      "output": "Expected: project directory.",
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
      "command": "cd ai-d03-m10-document-grader-precision-recall-benchmark/project",
      "output": "Expected: project working directory."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Check the Python runtime",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "python --version",
      "output": "Python 3.12.16 (verified)."
    },
    {
      "id": "step:5",
      "kind": "setup",
      "title": "Check the package manager",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "uv --version",
      "output": "uv 0.13.15 (verified)."
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Create the source package",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p src/grader_benchmark",
      "output": "Expected: src/grader_benchmark directory.",
      "folder": "src/grader_benchmark"
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create evaluation fixtures",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p fixtures",
      "output": "Expected: fixtures directory.",
      "folder": "fixtures"
    },
    {
      "id": "step:8",
      "kind": "setup",
      "title": "Create contract tests",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p tests",
      "output": "Expected: tests directory.",
      "folder": "tests"
    },
    {
      "id": "file:pyproject.toml",
      "kind": "file",
      "title": "Create package configuration",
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
      "title": "Pin package build tools",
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
      "title": "Declare distribution and runtime",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"document-grader-benchmark\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"document-grader==0.1.0\", \"switchable-llm==0.1.0\", \"httpx[socks]==0.28.1\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Resolve real sibling packages",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"document-grader-benchmark\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"document-grader==0.1.0\", \"switchable-llm==0.1.0\", \"httpx[socks]==0.28.1\"]\n\n[tool.uv.sources]\ndocument-grader = {path = \"../../ai-d03-m04-batch-document-relevance-grader/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Expose CLI and test dependency",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"document-grader-benchmark\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"document-grader==0.1.0\", \"switchable-llm==0.1.0\", \"httpx[socks]==0.28.1\"]\n\n[tool.uv.sources]\ndocument-grader = {path = \"../../ai-d03-m04-batch-document-relevance-grader/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\n\n[project.scripts]\nbenchmark-grader = \"grader_benchmark.cli:main\"\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/grader_benchmark/__init__.py",
      "kind": "file",
      "title": "Create the Python package",
      "path": "src/grader_benchmark/__init__.py",
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": "",
      "command": "touch src/grader_benchmark/__init__.py",
      "output": "Expected: empty src/grader_benchmark/__init__.py created."
    },
    {
      "id": "step:15",
      "kind": "block",
      "title": "Set the benchmark version",
      "path": "src/grader_benchmark/__init__.py",
      "blockId": "src/grader_benchmark/__init__.py#block1",
      "phase": "01 · Package foundations",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:fixtures/gold.jsonl",
      "kind": "file",
      "title": "Create independent reference judgments",
      "path": "fixtures/gold.jsonl",
      "blockId": null,
      "phase": "02 · Labeled evaluation data",
      "snapshot": "",
      "command": "touch fixtures/gold.jsonl",
      "output": "Expected: empty fixtures/gold.jsonl created."
    },
    {
      "id": "step:17",
      "kind": "block",
      "title": "Label question 1: What does a cache store in memory",
      "path": "fixtures/gold.jsonl",
      "blockId": "fixtures/gold.jsonl#block1",
      "phase": "02 · Labeled evaluation data",
      "snapshot": "{\"id\": \"P01\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache stores copies of frequently accessed data in fast memory.\", \"relevant\": true, \"reason\": \"Directly identifies the stored data.\"}\n{\"id\": \"P02\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache eviction policy decides which entry to remove when capacity is reached.\", \"relevant\": false, \"reason\": \"Describes eviction rather than what is stored.\"}\n{\"id\": \"P03\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\", \"relevant\": true, \"reason\": \"Paraphrases what is retained.\"}\n{\"id\": \"P04\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A database index maps lookup keys to record locations.\", \"relevant\": false, \"reason\": \"Describes a different structure.\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Label question 2: How does an embedding represent text",
      "path": "fixtures/gold.jsonl",
      "blockId": "fixtures/gold.jsonl#block2",
      "phase": "02 · Labeled evaluation data",
      "snapshot": "{\"id\": \"P01\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache stores copies of frequently accessed data in fast memory.\", \"relevant\": true, \"reason\": \"Directly identifies the stored data.\"}\n{\"id\": \"P02\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache eviction policy decides which entry to remove when capacity is reached.\", \"relevant\": false, \"reason\": \"Describes eviction rather than what is stored.\"}\n{\"id\": \"P03\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\", \"relevant\": true, \"reason\": \"Paraphrases what is retained.\"}\n{\"id\": \"P04\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A database index maps lookup keys to record locations.\", \"relevant\": false, \"reason\": \"Describes a different structure.\"}\n{\"id\": \"P05\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding model version should be recorded in the index metadata.\", \"relevant\": false, \"reason\": \"Version recording does not explain representation.\"}\n{\"id\": \"P06\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding encodes a sentence as a numerical vector.\", \"relevant\": true, \"reason\": \"Direct numerical representation.\"}\n{\"id\": \"P07\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\", \"relevant\": true, \"reason\": \"Equivalent semantic vector description.\"}\n{\"id\": \"P08\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding search service returns a list of document identifiers.\", \"relevant\": false, \"reason\": \"Search return values are not text representation.\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Label question 3: Why must the query embedding use the same model as the index",
      "path": "fixtures/gold.jsonl",
      "blockId": "fixtures/gold.jsonl#block3",
      "phase": "02 · Labeled evaluation data",
      "snapshot": "{\"id\": \"P01\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache stores copies of frequently accessed data in fast memory.\", \"relevant\": true, \"reason\": \"Directly identifies the stored data.\"}\n{\"id\": \"P02\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache eviction policy decides which entry to remove when capacity is reached.\", \"relevant\": false, \"reason\": \"Describes eviction rather than what is stored.\"}\n{\"id\": \"P03\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\", \"relevant\": true, \"reason\": \"Paraphrases what is retained.\"}\n{\"id\": \"P04\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A database index maps lookup keys to record locations.\", \"relevant\": false, \"reason\": \"Describes a different structure.\"}\n{\"id\": \"P05\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding model version should be recorded in the index metadata.\", \"relevant\": false, \"reason\": \"Version recording does not explain representation.\"}\n{\"id\": \"P06\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding encodes a sentence as a numerical vector.\", \"relevant\": true, \"reason\": \"Direct numerical representation.\"}\n{\"id\": \"P07\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\", \"relevant\": true, \"reason\": \"Equivalent semantic vector description.\"}\n{\"id\": \"P08\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding search service returns a list of document identifiers.\", \"relevant\": false, \"reason\": \"Search return values are not text representation.\"}\n{\"id\": \"P09\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\", \"relevant\": true, \"reason\": \"Explains the comparable geometry.\"}\n{\"id\": \"P10\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"The generation model writes the final answer after retrieval.\", \"relevant\": false, \"reason\": \"Generation model is unrelated to embedding compatibility.\"}\n{\"id\": \"P11\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\", \"relevant\": true, \"reason\": \"Explains prevention of incompatible vector comparisons.\"}\n{\"id\": \"P12\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"A query embedding is produced whenever a user submits text.\", \"relevant\": false, \"reason\": \"Does not explain model compatibility.\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Label question 4: How does a page reference identify the origin of a retrieved passage",
      "path": "fixtures/gold.jsonl",
      "blockId": "fixtures/gold.jsonl#block4",
      "phase": "02 · Labeled evaluation data",
      "snapshot": "{\"id\": \"P01\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache stores copies of frequently accessed data in fast memory.\", \"relevant\": true, \"reason\": \"Directly identifies the stored data.\"}\n{\"id\": \"P02\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache eviction policy decides which entry to remove when capacity is reached.\", \"relevant\": false, \"reason\": \"Describes eviction rather than what is stored.\"}\n{\"id\": \"P03\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\", \"relevant\": true, \"reason\": \"Paraphrases what is retained.\"}\n{\"id\": \"P04\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A database index maps lookup keys to record locations.\", \"relevant\": false, \"reason\": \"Describes a different structure.\"}\n{\"id\": \"P05\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding model version should be recorded in the index metadata.\", \"relevant\": false, \"reason\": \"Version recording does not explain representation.\"}\n{\"id\": \"P06\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding encodes a sentence as a numerical vector.\", \"relevant\": true, \"reason\": \"Direct numerical representation.\"}\n{\"id\": \"P07\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\", \"relevant\": true, \"reason\": \"Equivalent semantic vector description.\"}\n{\"id\": \"P08\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding search service returns a list of document identifiers.\", \"relevant\": false, \"reason\": \"Search return values are not text representation.\"}\n{\"id\": \"P09\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\", \"relevant\": true, \"reason\": \"Explains the comparable geometry.\"}\n{\"id\": \"P10\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"The generation model writes the final answer after retrieval.\", \"relevant\": false, \"reason\": \"Generation model is unrelated to embedding compatibility.\"}\n{\"id\": \"P11\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\", \"relevant\": true, \"reason\": \"Explains prevention of incompatible vector comparisons.\"}\n{\"id\": \"P12\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"A query embedding is produced whenever a user submits text.\", \"relevant\": false, \"reason\": \"Does not explain model compatibility.\"}\n{\"id\": \"P13\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page cache retains recently viewed website responses.\", \"relevant\": false, \"reason\": \"Unrelated use of page and cache.\"}\n{\"id\": \"P14\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"The citation records the source document filename and page number.\", \"relevant\": true, \"reason\": \"Identifies document and location.\"}\n{\"id\": \"P15\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\", \"relevant\": true, \"reason\": \"Explains provenance carried with the passage.\"}\n{\"id\": \"P16\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page reference can be displayed in a smaller font.\", \"relevant\": false, \"reason\": \"Formatting does not identify the source.\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Label question 5: How does vector search choose similar documents",
      "path": "fixtures/gold.jsonl",
      "blockId": "fixtures/gold.jsonl#block5",
      "phase": "02 · Labeled evaluation data",
      "snapshot": "{\"id\": \"P01\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache stores copies of frequently accessed data in fast memory.\", \"relevant\": true, \"reason\": \"Directly identifies the stored data.\"}\n{\"id\": \"P02\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache eviction policy decides which entry to remove when capacity is reached.\", \"relevant\": false, \"reason\": \"Describes eviction rather than what is stored.\"}\n{\"id\": \"P03\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\", \"relevant\": true, \"reason\": \"Paraphrases what is retained.\"}\n{\"id\": \"P04\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A database index maps lookup keys to record locations.\", \"relevant\": false, \"reason\": \"Describes a different structure.\"}\n{\"id\": \"P05\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding model version should be recorded in the index metadata.\", \"relevant\": false, \"reason\": \"Version recording does not explain representation.\"}\n{\"id\": \"P06\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding encodes a sentence as a numerical vector.\", \"relevant\": true, \"reason\": \"Direct numerical representation.\"}\n{\"id\": \"P07\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\", \"relevant\": true, \"reason\": \"Equivalent semantic vector description.\"}\n{\"id\": \"P08\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding search service returns a list of document identifiers.\", \"relevant\": false, \"reason\": \"Search return values are not text representation.\"}\n{\"id\": \"P09\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\", \"relevant\": true, \"reason\": \"Explains the comparable geometry.\"}\n{\"id\": \"P10\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"The generation model writes the final answer after retrieval.\", \"relevant\": false, \"reason\": \"Generation model is unrelated to embedding compatibility.\"}\n{\"id\": \"P11\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\", \"relevant\": true, \"reason\": \"Explains prevention of incompatible vector comparisons.\"}\n{\"id\": \"P12\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"A query embedding is produced whenever a user submits text.\", \"relevant\": false, \"reason\": \"Does not explain model compatibility.\"}\n{\"id\": \"P13\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page cache retains recently viewed website responses.\", \"relevant\": false, \"reason\": \"Unrelated use of page and cache.\"}\n{\"id\": \"P14\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"The citation records the source document filename and page number.\", \"relevant\": true, \"reason\": \"Identifies document and location.\"}\n{\"id\": \"P15\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\", \"relevant\": true, \"reason\": \"Explains provenance carried with the passage.\"}\n{\"id\": \"P16\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page reference can be displayed in a smaller font.\", \"relevant\": false, \"reason\": \"Formatting does not identify the source.\"}\n{\"id\": \"P17\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search ranks candidate documents by cosine similarity to the query vector.\", \"relevant\": true, \"reason\": \"Describes similarity ranking.\"}\n{\"id\": \"P18\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search can persist a collection on disk.\", \"relevant\": false, \"reason\": \"Storage is unrelated to ranking.\"}\n{\"id\": \"P19\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"A nearest-neighbor lookup selects passages close to the request representation.\", \"relevant\": true, \"reason\": \"Paraphrases nearest-neighbor selection.\"}\n{\"id\": \"P20\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Documents are assigned unique identifiers before ingestion.\", \"relevant\": false, \"reason\": \"Identifiers alone do not select similar documents.\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Label question 6: How do backup copies help recover accidentally deleted data",
      "path": "fixtures/gold.jsonl",
      "blockId": "fixtures/gold.jsonl#block6",
      "phase": "02 · Labeled evaluation data",
      "snapshot": "{\"id\": \"P01\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache stores copies of frequently accessed data in fast memory.\", \"relevant\": true, \"reason\": \"Directly identifies the stored data.\"}\n{\"id\": \"P02\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache eviction policy decides which entry to remove when capacity is reached.\", \"relevant\": false, \"reason\": \"Describes eviction rather than what is stored.\"}\n{\"id\": \"P03\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\", \"relevant\": true, \"reason\": \"Paraphrases what is retained.\"}\n{\"id\": \"P04\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A database index maps lookup keys to record locations.\", \"relevant\": false, \"reason\": \"Describes a different structure.\"}\n{\"id\": \"P05\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding model version should be recorded in the index metadata.\", \"relevant\": false, \"reason\": \"Version recording does not explain representation.\"}\n{\"id\": \"P06\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding encodes a sentence as a numerical vector.\", \"relevant\": true, \"reason\": \"Direct numerical representation.\"}\n{\"id\": \"P07\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\", \"relevant\": true, \"reason\": \"Equivalent semantic vector description.\"}\n{\"id\": \"P08\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding search service returns a list of document identifiers.\", \"relevant\": false, \"reason\": \"Search return values are not text representation.\"}\n{\"id\": \"P09\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\", \"relevant\": true, \"reason\": \"Explains the comparable geometry.\"}\n{\"id\": \"P10\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"The generation model writes the final answer after retrieval.\", \"relevant\": false, \"reason\": \"Generation model is unrelated to embedding compatibility.\"}\n{\"id\": \"P11\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\", \"relevant\": true, \"reason\": \"Explains prevention of incompatible vector comparisons.\"}\n{\"id\": \"P12\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"A query embedding is produced whenever a user submits text.\", \"relevant\": false, \"reason\": \"Does not explain model compatibility.\"}\n{\"id\": \"P13\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page cache retains recently viewed website responses.\", \"relevant\": false, \"reason\": \"Unrelated use of page and cache.\"}\n{\"id\": \"P14\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"The citation records the source document filename and page number.\", \"relevant\": true, \"reason\": \"Identifies document and location.\"}\n{\"id\": \"P15\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\", \"relevant\": true, \"reason\": \"Explains provenance carried with the passage.\"}\n{\"id\": \"P16\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page reference can be displayed in a smaller font.\", \"relevant\": false, \"reason\": \"Formatting does not identify the source.\"}\n{\"id\": \"P17\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search ranks candidate documents by cosine similarity to the query vector.\", \"relevant\": true, \"reason\": \"Describes similarity ranking.\"}\n{\"id\": \"P18\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search can persist a collection on disk.\", \"relevant\": false, \"reason\": \"Storage is unrelated to ranking.\"}\n{\"id\": \"P19\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"A nearest-neighbor lookup selects passages close to the request representation.\", \"relevant\": true, \"reason\": \"Paraphrases nearest-neighbor selection.\"}\n{\"id\": \"P20\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Documents are assigned unique identifiers before ingestion.\", \"relevant\": false, \"reason\": \"Identifiers alone do not select similar documents.\"}\n{\"id\": \"P21\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"A backup can be encrypted before it is uploaded to storage.\", \"relevant\": false, \"reason\": \"Encryption does not explain recovery.\"}\n{\"id\": \"P22\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"Restore the deleted file from a previously saved copy.\", \"relevant\": true, \"reason\": \"Direct recovery procedure.\"}\n{\"id\": \"P23\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"Surge protection helps equipment survive sudden voltage changes.\", \"relevant\": false, \"reason\": \"Unrelated recovery mechanism.\"}\n{\"id\": \"P24\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"A snapshot preserves an earlier version that can be reinstated after a loss.\", \"relevant\": true, \"reason\": \"Explains recovery using retained versions.\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Label question 7: When should a factual RAG agent refuse to answer",
      "path": "fixtures/gold.jsonl",
      "blockId": "fixtures/gold.jsonl#block7",
      "phase": "02 · Labeled evaluation data",
      "snapshot": "{\"id\": \"P01\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache stores copies of frequently accessed data in fast memory.\", \"relevant\": true, \"reason\": \"Directly identifies the stored data.\"}\n{\"id\": \"P02\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache eviction policy decides which entry to remove when capacity is reached.\", \"relevant\": false, \"reason\": \"Describes eviction rather than what is stored.\"}\n{\"id\": \"P03\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\", \"relevant\": true, \"reason\": \"Paraphrases what is retained.\"}\n{\"id\": \"P04\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A database index maps lookup keys to record locations.\", \"relevant\": false, \"reason\": \"Describes a different structure.\"}\n{\"id\": \"P05\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding model version should be recorded in the index metadata.\", \"relevant\": false, \"reason\": \"Version recording does not explain representation.\"}\n{\"id\": \"P06\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding encodes a sentence as a numerical vector.\", \"relevant\": true, \"reason\": \"Direct numerical representation.\"}\n{\"id\": \"P07\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\", \"relevant\": true, \"reason\": \"Equivalent semantic vector description.\"}\n{\"id\": \"P08\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding search service returns a list of document identifiers.\", \"relevant\": false, \"reason\": \"Search return values are not text representation.\"}\n{\"id\": \"P09\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\", \"relevant\": true, \"reason\": \"Explains the comparable geometry.\"}\n{\"id\": \"P10\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"The generation model writes the final answer after retrieval.\", \"relevant\": false, \"reason\": \"Generation model is unrelated to embedding compatibility.\"}\n{\"id\": \"P11\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\", \"relevant\": true, \"reason\": \"Explains prevention of incompatible vector comparisons.\"}\n{\"id\": \"P12\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"A query embedding is produced whenever a user submits text.\", \"relevant\": false, \"reason\": \"Does not explain model compatibility.\"}\n{\"id\": \"P13\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page cache retains recently viewed website responses.\", \"relevant\": false, \"reason\": \"Unrelated use of page and cache.\"}\n{\"id\": \"P14\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"The citation records the source document filename and page number.\", \"relevant\": true, \"reason\": \"Identifies document and location.\"}\n{\"id\": \"P15\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\", \"relevant\": true, \"reason\": \"Explains provenance carried with the passage.\"}\n{\"id\": \"P16\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page reference can be displayed in a smaller font.\", \"relevant\": false, \"reason\": \"Formatting does not identify the source.\"}\n{\"id\": \"P17\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search ranks candidate documents by cosine similarity to the query vector.\", \"relevant\": true, \"reason\": \"Describes similarity ranking.\"}\n{\"id\": \"P18\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search can persist a collection on disk.\", \"relevant\": false, \"reason\": \"Storage is unrelated to ranking.\"}\n{\"id\": \"P19\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"A nearest-neighbor lookup selects passages close to the request representation.\", \"relevant\": true, \"reason\": \"Paraphrases nearest-neighbor selection.\"}\n{\"id\": \"P20\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Documents are assigned unique identifiers before ingestion.\", \"relevant\": false, \"reason\": \"Identifiers alone do not select similar documents.\"}\n{\"id\": \"P21\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"A backup can be encrypted before it is uploaded to storage.\", \"relevant\": false, \"reason\": \"Encryption does not explain recovery.\"}\n{\"id\": \"P22\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"Restore the deleted file from a previously saved copy.\", \"relevant\": true, \"reason\": \"Direct recovery procedure.\"}\n{\"id\": \"P23\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"Surge protection helps equipment survive sudden voltage changes.\", \"relevant\": false, \"reason\": \"Unrelated recovery mechanism.\"}\n{\"id\": \"P24\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"A snapshot preserves an earlier version that can be reinstated after a loss.\", \"relevant\": true, \"reason\": \"Explains recovery using retained versions.\"}\n{\"id\": \"P25\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"Refuse when the retrieved passages do not contain sufficient evidence for the requested facts.\", \"relevant\": true, \"reason\": \"States the evidence condition.\"}\n{\"id\": \"P26\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"The factual RAG agent can run a route classifier before retrieving passages.\", \"relevant\": false, \"reason\": \"Routing alone does not define refusal.\"}\n{\"id\": \"P27\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"If the remaining sources cannot substantiate an answer, abstain rather than invent details.\", \"relevant\": true, \"reason\": \"Paraphrases evidence-based refusal.\"}\n{\"id\": \"P28\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"A RAG agent may explain how its index was built.\", \"relevant\": false, \"reason\": \"Describes possible subject matter, not refusal criteria.\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Label question 8: When may an agent send a query to web search",
      "path": "fixtures/gold.jsonl",
      "blockId": "fixtures/gold.jsonl#block8",
      "phase": "02 · Labeled evaluation data",
      "snapshot": "{\"id\": \"P01\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache stores copies of frequently accessed data in fast memory.\", \"relevant\": true, \"reason\": \"Directly identifies the stored data.\"}\n{\"id\": \"P02\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache eviction policy decides which entry to remove when capacity is reached.\", \"relevant\": false, \"reason\": \"Describes eviction rather than what is stored.\"}\n{\"id\": \"P03\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\", \"relevant\": true, \"reason\": \"Paraphrases what is retained.\"}\n{\"id\": \"P04\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A database index maps lookup keys to record locations.\", \"relevant\": false, \"reason\": \"Describes a different structure.\"}\n{\"id\": \"P05\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding model version should be recorded in the index metadata.\", \"relevant\": false, \"reason\": \"Version recording does not explain representation.\"}\n{\"id\": \"P06\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding encodes a sentence as a numerical vector.\", \"relevant\": true, \"reason\": \"Direct numerical representation.\"}\n{\"id\": \"P07\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\", \"relevant\": true, \"reason\": \"Equivalent semantic vector description.\"}\n{\"id\": \"P08\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding search service returns a list of document identifiers.\", \"relevant\": false, \"reason\": \"Search return values are not text representation.\"}\n{\"id\": \"P09\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\", \"relevant\": true, \"reason\": \"Explains the comparable geometry.\"}\n{\"id\": \"P10\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"The generation model writes the final answer after retrieval.\", \"relevant\": false, \"reason\": \"Generation model is unrelated to embedding compatibility.\"}\n{\"id\": \"P11\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\", \"relevant\": true, \"reason\": \"Explains prevention of incompatible vector comparisons.\"}\n{\"id\": \"P12\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"A query embedding is produced whenever a user submits text.\", \"relevant\": false, \"reason\": \"Does not explain model compatibility.\"}\n{\"id\": \"P13\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page cache retains recently viewed website responses.\", \"relevant\": false, \"reason\": \"Unrelated use of page and cache.\"}\n{\"id\": \"P14\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"The citation records the source document filename and page number.\", \"relevant\": true, \"reason\": \"Identifies document and location.\"}\n{\"id\": \"P15\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\", \"relevant\": true, \"reason\": \"Explains provenance carried with the passage.\"}\n{\"id\": \"P16\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page reference can be displayed in a smaller font.\", \"relevant\": false, \"reason\": \"Formatting does not identify the source.\"}\n{\"id\": \"P17\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search ranks candidate documents by cosine similarity to the query vector.\", \"relevant\": true, \"reason\": \"Describes similarity ranking.\"}\n{\"id\": \"P18\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search can persist a collection on disk.\", \"relevant\": false, \"reason\": \"Storage is unrelated to ranking.\"}\n{\"id\": \"P19\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"A nearest-neighbor lookup selects passages close to the request representation.\", \"relevant\": true, \"reason\": \"Paraphrases nearest-neighbor selection.\"}\n{\"id\": \"P20\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Documents are assigned unique identifiers before ingestion.\", \"relevant\": false, \"reason\": \"Identifiers alone do not select similar documents.\"}\n{\"id\": \"P21\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"A backup can be encrypted before it is uploaded to storage.\", \"relevant\": false, \"reason\": \"Encryption does not explain recovery.\"}\n{\"id\": \"P22\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"Restore the deleted file from a previously saved copy.\", \"relevant\": true, \"reason\": \"Direct recovery procedure.\"}\n{\"id\": \"P23\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"Surge protection helps equipment survive sudden voltage changes.\", \"relevant\": false, \"reason\": \"Unrelated recovery mechanism.\"}\n{\"id\": \"P24\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"A snapshot preserves an earlier version that can be reinstated after a loss.\", \"relevant\": true, \"reason\": \"Explains recovery using retained versions.\"}\n{\"id\": \"P25\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"Refuse when the retrieved passages do not contain sufficient evidence for the requested facts.\", \"relevant\": true, \"reason\": \"States the evidence condition.\"}\n{\"id\": \"P26\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"The factual RAG agent can run a route classifier before retrieving passages.\", \"relevant\": false, \"reason\": \"Routing alone does not define refusal.\"}\n{\"id\": \"P27\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"If the remaining sources cannot substantiate an answer, abstain rather than invent details.\", \"relevant\": true, \"reason\": \"Paraphrases evidence-based refusal.\"}\n{\"id\": \"P28\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"A RAG agent may explain how its index was built.\", \"relevant\": false, \"reason\": \"Describes possible subject matter, not refusal criteria.\"}\n{\"id\": \"P29\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"A web search recommendation is only a routing suggestion, not permission.\", \"relevant\": true, \"reason\": \"Clarifies the recommendation is insufficient.\"}\n{\"id\": \"P30\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"A web search result may contain a title and URL.\", \"relevant\": false, \"reason\": \"Describes response fields.\"}\n{\"id\": \"P31\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"A web request requires explicit authorization and a query that passes the privacy gate.\", \"relevant\": true, \"reason\": \"States authorization and sanitization conditions.\"}\n{\"id\": \"P32\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"The agent can always retrieve passages from its local index.\", \"relevant\": false, \"reason\": \"Local retrieval does not authorize web search.\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Label question 9: How does a relevance grader differ from grounding",
      "path": "fixtures/gold.jsonl",
      "blockId": "fixtures/gold.jsonl#block9",
      "phase": "02 · Labeled evaluation data",
      "snapshot": "{\"id\": \"P01\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache stores copies of frequently accessed data in fast memory.\", \"relevant\": true, \"reason\": \"Directly identifies the stored data.\"}\n{\"id\": \"P02\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache eviction policy decides which entry to remove when capacity is reached.\", \"relevant\": false, \"reason\": \"Describes eviction rather than what is stored.\"}\n{\"id\": \"P03\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\", \"relevant\": true, \"reason\": \"Paraphrases what is retained.\"}\n{\"id\": \"P04\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A database index maps lookup keys to record locations.\", \"relevant\": false, \"reason\": \"Describes a different structure.\"}\n{\"id\": \"P05\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding model version should be recorded in the index metadata.\", \"relevant\": false, \"reason\": \"Version recording does not explain representation.\"}\n{\"id\": \"P06\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding encodes a sentence as a numerical vector.\", \"relevant\": true, \"reason\": \"Direct numerical representation.\"}\n{\"id\": \"P07\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\", \"relevant\": true, \"reason\": \"Equivalent semantic vector description.\"}\n{\"id\": \"P08\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding search service returns a list of document identifiers.\", \"relevant\": false, \"reason\": \"Search return values are not text representation.\"}\n{\"id\": \"P09\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\", \"relevant\": true, \"reason\": \"Explains the comparable geometry.\"}\n{\"id\": \"P10\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"The generation model writes the final answer after retrieval.\", \"relevant\": false, \"reason\": \"Generation model is unrelated to embedding compatibility.\"}\n{\"id\": \"P11\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\", \"relevant\": true, \"reason\": \"Explains prevention of incompatible vector comparisons.\"}\n{\"id\": \"P12\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"A query embedding is produced whenever a user submits text.\", \"relevant\": false, \"reason\": \"Does not explain model compatibility.\"}\n{\"id\": \"P13\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page cache retains recently viewed website responses.\", \"relevant\": false, \"reason\": \"Unrelated use of page and cache.\"}\n{\"id\": \"P14\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"The citation records the source document filename and page number.\", \"relevant\": true, \"reason\": \"Identifies document and location.\"}\n{\"id\": \"P15\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\", \"relevant\": true, \"reason\": \"Explains provenance carried with the passage.\"}\n{\"id\": \"P16\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page reference can be displayed in a smaller font.\", \"relevant\": false, \"reason\": \"Formatting does not identify the source.\"}\n{\"id\": \"P17\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search ranks candidate documents by cosine similarity to the query vector.\", \"relevant\": true, \"reason\": \"Describes similarity ranking.\"}\n{\"id\": \"P18\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search can persist a collection on disk.\", \"relevant\": false, \"reason\": \"Storage is unrelated to ranking.\"}\n{\"id\": \"P19\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"A nearest-neighbor lookup selects passages close to the request representation.\", \"relevant\": true, \"reason\": \"Paraphrases nearest-neighbor selection.\"}\n{\"id\": \"P20\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Documents are assigned unique identifiers before ingestion.\", \"relevant\": false, \"reason\": \"Identifiers alone do not select similar documents.\"}\n{\"id\": \"P21\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"A backup can be encrypted before it is uploaded to storage.\", \"relevant\": false, \"reason\": \"Encryption does not explain recovery.\"}\n{\"id\": \"P22\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"Restore the deleted file from a previously saved copy.\", \"relevant\": true, \"reason\": \"Direct recovery procedure.\"}\n{\"id\": \"P23\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"Surge protection helps equipment survive sudden voltage changes.\", \"relevant\": false, \"reason\": \"Unrelated recovery mechanism.\"}\n{\"id\": \"P24\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"A snapshot preserves an earlier version that can be reinstated after a loss.\", \"relevant\": true, \"reason\": \"Explains recovery using retained versions.\"}\n{\"id\": \"P25\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"Refuse when the retrieved passages do not contain sufficient evidence for the requested facts.\", \"relevant\": true, \"reason\": \"States the evidence condition.\"}\n{\"id\": \"P26\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"The factual RAG agent can run a route classifier before retrieving passages.\", \"relevant\": false, \"reason\": \"Routing alone does not define refusal.\"}\n{\"id\": \"P27\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"If the remaining sources cannot substantiate an answer, abstain rather than invent details.\", \"relevant\": true, \"reason\": \"Paraphrases evidence-based refusal.\"}\n{\"id\": \"P28\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"A RAG agent may explain how its index was built.\", \"relevant\": false, \"reason\": \"Describes possible subject matter, not refusal criteria.\"}\n{\"id\": \"P29\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"A web search recommendation is only a routing suggestion, not permission.\", \"relevant\": true, \"reason\": \"Clarifies the recommendation is insufficient.\"}\n{\"id\": \"P30\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"A web search result may contain a title and URL.\", \"relevant\": false, \"reason\": \"Describes response fields.\"}\n{\"id\": \"P31\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"A web request requires explicit authorization and a query that passes the privacy gate.\", \"relevant\": true, \"reason\": \"States authorization and sanitization conditions.\"}\n{\"id\": \"P32\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"The agent can always retrieve passages from its local index.\", \"relevant\": false, \"reason\": \"Local retrieval does not authorize web search.\"}\n{\"id\": \"P33\", \"question\": \"How does a relevance grader differ from grounding?\", \"chunk\": \"A relevance grader judges whether a passage helps answer the question; grounding checks whether an answer's claims have evidence.\", \"relevant\": true, \"reason\": \"Direct comparison.\"}\n{\"id\": \"P34\", \"question\": \"How does a relevance grader differ from grounding?\", \"chunk\": \"A relevance grader may receive four passages in one request.\", \"relevant\": false, \"reason\": \"Batching does not distinguish the concepts.\"}\n{\"id\": \"P35\", \"question\": \"How does a relevance grader differ from grounding?\", \"chunk\": \"Grounding compares the proposed assertion to source facts, while relevance filters candidate evidence before drafting.\", \"relevant\": true, \"reason\": \"Explains different objects of judgment.\"}\n{\"id\": \"P36\", \"question\": \"How does a relevance grader differ from grounding?\", \"chunk\": \"An embedding vector is used for retrieval.\", \"relevant\": false, \"reason\": \"Does not compare relevance and grounding.\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Label question 10: What should a RAG usefulness judge evaluate",
      "path": "fixtures/gold.jsonl",
      "blockId": "fixtures/gold.jsonl#block10",
      "phase": "02 · Labeled evaluation data",
      "snapshot": "{\"id\": \"P01\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache stores copies of frequently accessed data in fast memory.\", \"relevant\": true, \"reason\": \"Directly identifies the stored data.\"}\n{\"id\": \"P02\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A cache eviction policy decides which entry to remove when capacity is reached.\", \"relevant\": false, \"reason\": \"Describes eviction rather than what is stored.\"}\n{\"id\": \"P03\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\", \"relevant\": true, \"reason\": \"Paraphrases what is retained.\"}\n{\"id\": \"P04\", \"question\": \"What does a cache store in memory?\", \"chunk\": \"A database index maps lookup keys to record locations.\", \"relevant\": false, \"reason\": \"Describes a different structure.\"}\n{\"id\": \"P05\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding model version should be recorded in the index metadata.\", \"relevant\": false, \"reason\": \"Version recording does not explain representation.\"}\n{\"id\": \"P06\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding encodes a sentence as a numerical vector.\", \"relevant\": true, \"reason\": \"Direct numerical representation.\"}\n{\"id\": \"P07\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\", \"relevant\": true, \"reason\": \"Equivalent semantic vector description.\"}\n{\"id\": \"P08\", \"question\": \"How does an embedding represent text?\", \"chunk\": \"An embedding search service returns a list of document identifiers.\", \"relevant\": false, \"reason\": \"Search return values are not text representation.\"}\n{\"id\": \"P09\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\", \"relevant\": true, \"reason\": \"Explains the comparable geometry.\"}\n{\"id\": \"P10\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"The generation model writes the final answer after retrieval.\", \"relevant\": false, \"reason\": \"Generation model is unrelated to embedding compatibility.\"}\n{\"id\": \"P11\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\", \"relevant\": true, \"reason\": \"Explains prevention of incompatible vector comparisons.\"}\n{\"id\": \"P12\", \"question\": \"Why must the query embedding use the same model as the index?\", \"chunk\": \"A query embedding is produced whenever a user submits text.\", \"relevant\": false, \"reason\": \"Does not explain model compatibility.\"}\n{\"id\": \"P13\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page cache retains recently viewed website responses.\", \"relevant\": false, \"reason\": \"Unrelated use of page and cache.\"}\n{\"id\": \"P14\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"The citation records the source document filename and page number.\", \"relevant\": true, \"reason\": \"Identifies document and location.\"}\n{\"id\": \"P15\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\", \"relevant\": true, \"reason\": \"Explains provenance carried with the passage.\"}\n{\"id\": \"P16\", \"question\": \"How does a page reference identify the origin of a retrieved passage?\", \"chunk\": \"A page reference can be displayed in a smaller font.\", \"relevant\": false, \"reason\": \"Formatting does not identify the source.\"}\n{\"id\": \"P17\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search ranks candidate documents by cosine similarity to the query vector.\", \"relevant\": true, \"reason\": \"Describes similarity ranking.\"}\n{\"id\": \"P18\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Vector search can persist a collection on disk.\", \"relevant\": false, \"reason\": \"Storage is unrelated to ranking.\"}\n{\"id\": \"P19\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"A nearest-neighbor lookup selects passages close to the request representation.\", \"relevant\": true, \"reason\": \"Paraphrases nearest-neighbor selection.\"}\n{\"id\": \"P20\", \"question\": \"How does vector search choose similar documents?\", \"chunk\": \"Documents are assigned unique identifiers before ingestion.\", \"relevant\": false, \"reason\": \"Identifiers alone do not select similar documents.\"}\n{\"id\": \"P21\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"A backup can be encrypted before it is uploaded to storage.\", \"relevant\": false, \"reason\": \"Encryption does not explain recovery.\"}\n{\"id\": \"P22\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"Restore the deleted file from a previously saved copy.\", \"relevant\": true, \"reason\": \"Direct recovery procedure.\"}\n{\"id\": \"P23\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"Surge protection helps equipment survive sudden voltage changes.\", \"relevant\": false, \"reason\": \"Unrelated recovery mechanism.\"}\n{\"id\": \"P24\", \"question\": \"How do backup copies help recover accidentally deleted data?\", \"chunk\": \"A snapshot preserves an earlier version that can be reinstated after a loss.\", \"relevant\": true, \"reason\": \"Explains recovery using retained versions.\"}\n{\"id\": \"P25\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"Refuse when the retrieved passages do not contain sufficient evidence for the requested facts.\", \"relevant\": true, \"reason\": \"States the evidence condition.\"}\n{\"id\": \"P26\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"The factual RAG agent can run a route classifier before retrieving passages.\", \"relevant\": false, \"reason\": \"Routing alone does not define refusal.\"}\n{\"id\": \"P27\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"If the remaining sources cannot substantiate an answer, abstain rather than invent details.\", \"relevant\": true, \"reason\": \"Paraphrases evidence-based refusal.\"}\n{\"id\": \"P28\", \"question\": \"When should a factual RAG agent refuse to answer?\", \"chunk\": \"A RAG agent may explain how its index was built.\", \"relevant\": false, \"reason\": \"Describes possible subject matter, not refusal criteria.\"}\n{\"id\": \"P29\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"A web search recommendation is only a routing suggestion, not permission.\", \"relevant\": true, \"reason\": \"Clarifies the recommendation is insufficient.\"}\n{\"id\": \"P30\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"A web search result may contain a title and URL.\", \"relevant\": false, \"reason\": \"Describes response fields.\"}\n{\"id\": \"P31\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"A web request requires explicit authorization and a query that passes the privacy gate.\", \"relevant\": true, \"reason\": \"States authorization and sanitization conditions.\"}\n{\"id\": \"P32\", \"question\": \"When may an agent send a query to web search?\", \"chunk\": \"The agent can always retrieve passages from its local index.\", \"relevant\": false, \"reason\": \"Local retrieval does not authorize web search.\"}\n{\"id\": \"P33\", \"question\": \"How does a relevance grader differ from grounding?\", \"chunk\": \"A relevance grader judges whether a passage helps answer the question; grounding checks whether an answer's claims have evidence.\", \"relevant\": true, \"reason\": \"Direct comparison.\"}\n{\"id\": \"P34\", \"question\": \"How does a relevance grader differ from grounding?\", \"chunk\": \"A relevance grader may receive four passages in one request.\", \"relevant\": false, \"reason\": \"Batching does not distinguish the concepts.\"}\n{\"id\": \"P35\", \"question\": \"How does a relevance grader differ from grounding?\", \"chunk\": \"Grounding compares the proposed assertion to source facts, while relevance filters candidate evidence before drafting.\", \"relevant\": true, \"reason\": \"Explains different objects of judgment.\"}\n{\"id\": \"P36\", \"question\": \"How does a relevance grader differ from grounding?\", \"chunk\": \"An embedding vector is used for retrieval.\", \"relevant\": false, \"reason\": \"Does not compare relevance and grounding.\"}\n{\"id\": \"P37\", \"question\": \"What should a RAG usefulness judge evaluate?\", \"chunk\": \"The judge can record elapsed milliseconds for an answer.\", \"relevant\": false, \"reason\": \"Latency does not measure task fulfillment.\"}\n{\"id\": \"P38\", \"question\": \"What should a RAG usefulness judge evaluate?\", \"chunk\": \"It should check whether the answer directly satisfies the original task and covers its important requirements.\", \"relevant\": true, \"reason\": \"Defines usefulness by task fulfillment.\"}\n{\"id\": \"P39\", \"question\": \"What should a RAG usefulness judge evaluate?\", \"chunk\": \"Grounding alone checks whether the facts are supported by the source.\", \"relevant\": false, \"reason\": \"Does not specify the usefulness criteria.\"}\n{\"id\": \"P40\", \"question\": \"What should a RAG usefulness judge evaluate?\", \"chunk\": \"An answer can be accurate but incomplete; usefulness requires answering what the person actually asked.\", \"relevant\": true, \"reason\": \"Explains completeness and original intent.\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:fixtures/predictions.jsonl",
      "kind": "file",
      "title": "Create separate controlled predictions",
      "path": "fixtures/predictions.jsonl",
      "blockId": null,
      "phase": "02 · Labeled evaluation data",
      "snapshot": "",
      "command": "touch fixtures/predictions.jsonl",
      "output": "Expected: empty fixtures/predictions.jsonl created."
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Write controlled predictions 01–08",
      "path": "fixtures/predictions.jsonl",
      "blockId": "fixtures/predictions.jsonl#block1",
      "phase": "02 · Labeled evaluation data",
      "snapshot": "{\"id\": \"P01\", \"predicted\": true}\n{\"id\": \"P02\", \"predicted\": false}\n{\"id\": \"P03\", \"predicted\": true}\n{\"id\": \"P04\", \"predicted\": true}\n{\"id\": \"P05\", \"predicted\": false}\n{\"id\": \"P06\", \"predicted\": true}\n{\"id\": \"P07\", \"predicted\": false}\n{\"id\": \"P08\", \"predicted\": false}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Write controlled predictions 09–16",
      "path": "fixtures/predictions.jsonl",
      "blockId": "fixtures/predictions.jsonl#block2",
      "phase": "02 · Labeled evaluation data",
      "snapshot": "{\"id\": \"P01\", \"predicted\": true}\n{\"id\": \"P02\", \"predicted\": false}\n{\"id\": \"P03\", \"predicted\": true}\n{\"id\": \"P04\", \"predicted\": true}\n{\"id\": \"P05\", \"predicted\": false}\n{\"id\": \"P06\", \"predicted\": true}\n{\"id\": \"P07\", \"predicted\": false}\n{\"id\": \"P08\", \"predicted\": false}\n{\"id\": \"P09\", \"predicted\": true}\n{\"id\": \"P10\", \"predicted\": false}\n{\"id\": \"P11\", \"predicted\": true}\n{\"id\": \"P12\", \"predicted\": false}\n{\"id\": \"P13\", \"predicted\": false}\n{\"id\": \"P14\", \"predicted\": true}\n{\"id\": \"P15\", \"predicted\": false}\n{\"id\": \"P16\", \"predicted\": true}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Write controlled predictions 17–24",
      "path": "fixtures/predictions.jsonl",
      "blockId": "fixtures/predictions.jsonl#block3",
      "phase": "02 · Labeled evaluation data",
      "snapshot": "{\"id\": \"P01\", \"predicted\": true}\n{\"id\": \"P02\", \"predicted\": false}\n{\"id\": \"P03\", \"predicted\": true}\n{\"id\": \"P04\", \"predicted\": true}\n{\"id\": \"P05\", \"predicted\": false}\n{\"id\": \"P06\", \"predicted\": true}\n{\"id\": \"P07\", \"predicted\": false}\n{\"id\": \"P08\", \"predicted\": false}\n{\"id\": \"P09\", \"predicted\": true}\n{\"id\": \"P10\", \"predicted\": false}\n{\"id\": \"P11\", \"predicted\": true}\n{\"id\": \"P12\", \"predicted\": false}\n{\"id\": \"P13\", \"predicted\": false}\n{\"id\": \"P14\", \"predicted\": true}\n{\"id\": \"P15\", \"predicted\": false}\n{\"id\": \"P16\", \"predicted\": true}\n{\"id\": \"P17\", \"predicted\": true}\n{\"id\": \"P18\", \"predicted\": false}\n{\"id\": \"P19\", \"predicted\": true}\n{\"id\": \"P20\", \"predicted\": false}\n{\"id\": \"P21\", \"predicted\": false}\n{\"id\": \"P22\", \"predicted\": true}\n{\"id\": \"P23\", \"predicted\": false}\n{\"id\": \"P24\", \"predicted\": false}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Write controlled predictions 25–32",
      "path": "fixtures/predictions.jsonl",
      "blockId": "fixtures/predictions.jsonl#block4",
      "phase": "02 · Labeled evaluation data",
      "snapshot": "{\"id\": \"P01\", \"predicted\": true}\n{\"id\": \"P02\", \"predicted\": false}\n{\"id\": \"P03\", \"predicted\": true}\n{\"id\": \"P04\", \"predicted\": true}\n{\"id\": \"P05\", \"predicted\": false}\n{\"id\": \"P06\", \"predicted\": true}\n{\"id\": \"P07\", \"predicted\": false}\n{\"id\": \"P08\", \"predicted\": false}\n{\"id\": \"P09\", \"predicted\": true}\n{\"id\": \"P10\", \"predicted\": false}\n{\"id\": \"P11\", \"predicted\": true}\n{\"id\": \"P12\", \"predicted\": false}\n{\"id\": \"P13\", \"predicted\": false}\n{\"id\": \"P14\", \"predicted\": true}\n{\"id\": \"P15\", \"predicted\": false}\n{\"id\": \"P16\", \"predicted\": true}\n{\"id\": \"P17\", \"predicted\": true}\n{\"id\": \"P18\", \"predicted\": false}\n{\"id\": \"P19\", \"predicted\": true}\n{\"id\": \"P20\", \"predicted\": false}\n{\"id\": \"P21\", \"predicted\": false}\n{\"id\": \"P22\", \"predicted\": true}\n{\"id\": \"P23\", \"predicted\": false}\n{\"id\": \"P24\", \"predicted\": false}\n{\"id\": \"P25\", \"predicted\": true}\n{\"id\": \"P26\", \"predicted\": false}\n{\"id\": \"P27\", \"predicted\": true}\n{\"id\": \"P28\", \"predicted\": false}\n{\"id\": \"P29\", \"predicted\": true}\n{\"id\": \"P30\", \"predicted\": false}\n{\"id\": \"P31\", \"predicted\": false}\n{\"id\": \"P32\", \"predicted\": false}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Write controlled predictions 33–40",
      "path": "fixtures/predictions.jsonl",
      "blockId": "fixtures/predictions.jsonl#block5",
      "phase": "02 · Labeled evaluation data",
      "snapshot": "{\"id\": \"P01\", \"predicted\": true}\n{\"id\": \"P02\", \"predicted\": false}\n{\"id\": \"P03\", \"predicted\": true}\n{\"id\": \"P04\", \"predicted\": true}\n{\"id\": \"P05\", \"predicted\": false}\n{\"id\": \"P06\", \"predicted\": true}\n{\"id\": \"P07\", \"predicted\": false}\n{\"id\": \"P08\", \"predicted\": false}\n{\"id\": \"P09\", \"predicted\": true}\n{\"id\": \"P10\", \"predicted\": false}\n{\"id\": \"P11\", \"predicted\": true}\n{\"id\": \"P12\", \"predicted\": false}\n{\"id\": \"P13\", \"predicted\": false}\n{\"id\": \"P14\", \"predicted\": true}\n{\"id\": \"P15\", \"predicted\": false}\n{\"id\": \"P16\", \"predicted\": true}\n{\"id\": \"P17\", \"predicted\": true}\n{\"id\": \"P18\", \"predicted\": false}\n{\"id\": \"P19\", \"predicted\": true}\n{\"id\": \"P20\", \"predicted\": false}\n{\"id\": \"P21\", \"predicted\": false}\n{\"id\": \"P22\", \"predicted\": true}\n{\"id\": \"P23\", \"predicted\": false}\n{\"id\": \"P24\", \"predicted\": false}\n{\"id\": \"P25\", \"predicted\": true}\n{\"id\": \"P26\", \"predicted\": false}\n{\"id\": \"P27\", \"predicted\": true}\n{\"id\": \"P28\", \"predicted\": false}\n{\"id\": \"P29\", \"predicted\": true}\n{\"id\": \"P30\", \"predicted\": false}\n{\"id\": \"P31\", \"predicted\": false}\n{\"id\": \"P32\", \"predicted\": false}\n{\"id\": \"P33\", \"predicted\": true}\n{\"id\": \"P34\", \"predicted\": false}\n{\"id\": \"P35\", \"predicted\": true}\n{\"id\": \"P36\", \"predicted\": false}\n{\"id\": \"P37\", \"predicted\": false}\n{\"id\": \"P38\", \"predicted\": true}\n{\"id\": \"P39\", \"predicted\": true}\n{\"id\": \"P40\", \"predicted\": false}\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/grader_benchmark/schema.py",
      "kind": "file",
      "title": "Create strict evaluation records",
      "path": "src/grader_benchmark/schema.py",
      "blockId": null,
      "phase": "02 · Labeled evaluation data",
      "snapshot": "",
      "command": "touch src/grader_benchmark/schema.py",
      "output": "Expected: empty src/grader_benchmark/schema.py created."
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Import typed validation and JSON parsing",
      "path": "src/grader_benchmark/schema.py",
      "blockId": "src/grader_benchmark/schema.py#block1",
      "phase": "02 · Labeled evaluation data",
      "snapshot": "import json\nfrom collections import Counter\nfrom pathlib import Path\nfrom pydantic import BaseModel, ConfigDict, Field\nfrom document_grader.validation import unique_keys\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Define a strict labeled pair",
      "path": "src/grader_benchmark/schema.py",
      "blockId": "src/grader_benchmark/schema.py#block2",
      "phase": "02 · Labeled evaluation data",
      "snapshot": "import json\nfrom collections import Counter\nfrom pathlib import Path\nfrom pydantic import BaseModel, ConfigDict, Field\nfrom document_grader.validation import unique_keys\n\nclass Pair(BaseModel):\n    model_config = ConfigDict(strict=True, extra=\"forbid\", frozen=True, str_strip_whitespace=True)\n    id: str = Field(pattern=r\"^P[0-9]{2}$\")\n    question: str = Field(min_length=1, max_length=4000)\n    chunk: str = Field(min_length=1, max_length=4000)\n    relevant: bool\n    reason: str = Field(min_length=1)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Define a strict fixture decision",
      "path": "src/grader_benchmark/schema.py",
      "blockId": "src/grader_benchmark/schema.py#block3",
      "phase": "02 · Labeled evaluation data",
      "snapshot": "import json\nfrom collections import Counter\nfrom pathlib import Path\nfrom pydantic import BaseModel, ConfigDict, Field\nfrom document_grader.validation import unique_keys\n\nclass Pair(BaseModel):\n    model_config = ConfigDict(strict=True, extra=\"forbid\", frozen=True, str_strip_whitespace=True)\n    id: str = Field(pattern=r\"^P[0-9]{2}$\")\n    question: str = Field(min_length=1, max_length=4000)\n    chunk: str = Field(min_length=1, max_length=4000)\n    relevant: bool\n    reason: str = Field(min_length=1)\n\nclass Prediction(BaseModel):\n    model_config = ConfigDict(strict=True, extra=\"forbid\", frozen=True)\n    id: str = Field(pattern=r\"^P[0-9]{2}$\")\n    predicted: bool\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Parse every record and reject repeated identifiers",
      "path": "src/grader_benchmark/schema.py",
      "blockId": "src/grader_benchmark/schema.py#block4",
      "phase": "02 · Labeled evaluation data",
      "snapshot": "import json\nfrom collections import Counter\nfrom pathlib import Path\nfrom pydantic import BaseModel, ConfigDict, Field\nfrom document_grader.validation import unique_keys\n\nclass Pair(BaseModel):\n    model_config = ConfigDict(strict=True, extra=\"forbid\", frozen=True, str_strip_whitespace=True)\n    id: str = Field(pattern=r\"^P[0-9]{2}$\")\n    question: str = Field(min_length=1, max_length=4000)\n    chunk: str = Field(min_length=1, max_length=4000)\n    relevant: bool\n    reason: str = Field(min_length=1)\n\nclass Prediction(BaseModel):\n    model_config = ConfigDict(strict=True, extra=\"forbid\", frozen=True)\n    id: str = Field(pattern=r\"^P[0-9]{2}$\")\n    predicted: bool\n\ndef read_rows(path: Path, schema):\n    rows = [schema.model_validate(json.loads(line, object_pairs_hook=unique_keys))\n            for line in path.read_text(encoding=\"utf-8\").splitlines() if line.strip()]\n    if len({row.id for row in rows}) != len(rows):\n        raise ValueError(\"Duplicate pair ID.\")\n    return rows\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Enforce the forty-pair evaluation contract",
      "path": "src/grader_benchmark/schema.py",
      "blockId": "src/grader_benchmark/schema.py#block5",
      "phase": "02 · Labeled evaluation data",
      "snapshot": "import json\nfrom collections import Counter\nfrom pathlib import Path\nfrom pydantic import BaseModel, ConfigDict, Field\nfrom document_grader.validation import unique_keys\n\nclass Pair(BaseModel):\n    model_config = ConfigDict(strict=True, extra=\"forbid\", frozen=True, str_strip_whitespace=True)\n    id: str = Field(pattern=r\"^P[0-9]{2}$\")\n    question: str = Field(min_length=1, max_length=4000)\n    chunk: str = Field(min_length=1, max_length=4000)\n    relevant: bool\n    reason: str = Field(min_length=1)\n\nclass Prediction(BaseModel):\n    model_config = ConfigDict(strict=True, extra=\"forbid\", frozen=True)\n    id: str = Field(pattern=r\"^P[0-9]{2}$\")\n    predicted: bool\n\ndef read_rows(path: Path, schema):\n    rows = [schema.model_validate(json.loads(line, object_pairs_hook=unique_keys))\n            for line in path.read_text(encoding=\"utf-8\").splitlines() if line.strip()]\n    if len({row.id for row in rows}) != len(rows):\n        raise ValueError(\"Duplicate pair ID.\")\n    return rows\n\ndef load_gold(path: Path) -> list[Pair]:\n    rows = read_rows(path, Pair)\n    groups = Counter(row.question for row in rows)\n    if {row.id for row in rows} != {f\"P{i:02d}\" for i in range(1, 41)} or sorted(groups.values()) != [4]*10:\n        raise ValueError(\"Expected forty unique pairs in ten four-passage questions.\")\n    if len({(r.question, r.chunk) for r in rows}) != 40 or sum(r.relevant for r in rows) != 20:\n        raise ValueError(\"Expected unique passages and twenty positive labels.\")\n    return rows\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Require a perfectly aligned fixture prediction set",
      "path": "src/grader_benchmark/schema.py",
      "blockId": "src/grader_benchmark/schema.py#block6",
      "phase": "02 · Labeled evaluation data",
      "snapshot": "import json\nfrom collections import Counter\nfrom pathlib import Path\nfrom pydantic import BaseModel, ConfigDict, Field\nfrom document_grader.validation import unique_keys\n\nclass Pair(BaseModel):\n    model_config = ConfigDict(strict=True, extra=\"forbid\", frozen=True, str_strip_whitespace=True)\n    id: str = Field(pattern=r\"^P[0-9]{2}$\")\n    question: str = Field(min_length=1, max_length=4000)\n    chunk: str = Field(min_length=1, max_length=4000)\n    relevant: bool\n    reason: str = Field(min_length=1)\n\nclass Prediction(BaseModel):\n    model_config = ConfigDict(strict=True, extra=\"forbid\", frozen=True)\n    id: str = Field(pattern=r\"^P[0-9]{2}$\")\n    predicted: bool\n\ndef read_rows(path: Path, schema):\n    rows = [schema.model_validate(json.loads(line, object_pairs_hook=unique_keys))\n            for line in path.read_text(encoding=\"utf-8\").splitlines() if line.strip()]\n    if len({row.id for row in rows}) != len(rows):\n        raise ValueError(\"Duplicate pair ID.\")\n    return rows\n\ndef load_gold(path: Path) -> list[Pair]:\n    rows = read_rows(path, Pair)\n    groups = Counter(row.question for row in rows)\n    if {row.id for row in rows} != {f\"P{i:02d}\" for i in range(1, 41)} or sorted(groups.values()) != [4]*10:\n        raise ValueError(\"Expected forty unique pairs in ten four-passage questions.\")\n    if len({(r.question, r.chunk) for r in rows}) != 40 or sum(r.relevant for r in rows) != 20:\n        raise ValueError(\"Expected unique passages and twenty positive labels.\")\n    return rows\n\ndef load_predictions(path: Path, ids: set[str]) -> dict[str, bool]:\n    rows = read_rows(path, Prediction)\n    result = {r.id: r.predicted for r in rows}\n    if result.keys() != ids:\n        raise ValueError(\"Prediction IDs must exactly match reference IDs.\")\n    return result\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/grader_benchmark/metrics.py",
      "kind": "file",
      "title": "Create independent binary metric calculations",
      "path": "src/grader_benchmark/metrics.py",
      "blockId": null,
      "phase": "03 · Metrics and benchmark",
      "snapshot": "",
      "command": "touch src/grader_benchmark/metrics.py",
      "output": "Expected: empty src/grader_benchmark/metrics.py created."
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Validate inputs and compute all four confusion cells",
      "path": "src/grader_benchmark/metrics.py",
      "blockId": "src/grader_benchmark/metrics.py#block1",
      "phase": "03 · Metrics and benchmark",
      "snapshot": "\ndef confusion(expected: dict[str, bool], predicted: dict[str, bool]) -> dict:\n    if expected.keys() != predicted.keys() or any(type(v) is not bool for v in [*expected.values(), *predicted.values()]):\n        raise ValueError(\"Expected matching IDs and strict booleans.\")\n    tp = sum(expected[k] and predicted[k] for k in expected)\n    fp = sum(not expected[k] and predicted[k] for k in expected)\n    fn = sum(expected[k] and not predicted[k] for k in expected)\n    tn = sum(not expected[k] and not predicted[k] for k in expected)\n    return dict(tp=tp, fp=fp, fn=fn, tn=tn)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Compute precision recall and F1 with undefined ratios",
      "path": "src/grader_benchmark/metrics.py",
      "blockId": "src/grader_benchmark/metrics.py#block2",
      "phase": "03 · Metrics and benchmark",
      "snapshot": "\ndef confusion(expected: dict[str, bool], predicted: dict[str, bool]) -> dict:\n    if expected.keys() != predicted.keys() or any(type(v) is not bool for v in [*expected.values(), *predicted.values()]):\n        raise ValueError(\"Expected matching IDs and strict booleans.\")\n    tp = sum(expected[k] and predicted[k] for k in expected)\n    fp = sum(not expected[k] and predicted[k] for k in expected)\n    fn = sum(expected[k] and not predicted[k] for k in expected)\n    tn = sum(not expected[k] and not predicted[k] for k in expected)\n    return dict(tp=tp, fp=fp, fn=fn, tn=tn)\n\ndef ratio(numerator: int, denominator: int) -> float | None:\n    return numerator / denominator if denominator else None\n\ndef metrics(expected: dict[str, bool], predicted: dict[str, bool]) -> dict:\n    counts = confusion(expected, predicted)\n    tp, fp, fn = (counts[k] for k in (\"tp\", \"fp\", \"fn\"))\n    return dict(**counts, precision=ratio(tp, tp+fp), recall=ratio(tp, tp+fn),\n                f1=ratio(2*tp, 2*tp+fp+fn), accuracy=ratio(tp+counts[\"tn\"], len(expected)))\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/grader_benchmark/benchmark.py",
      "kind": "file",
      "title": "Create the real grader evaluation runner",
      "path": "src/grader_benchmark/benchmark.py",
      "blockId": null,
      "phase": "03 · Metrics and benchmark",
      "snapshot": "",
      "command": "touch src/grader_benchmark/benchmark.py",
      "output": "Expected: empty src/grader_benchmark/benchmark.py created."
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Import the real grader and input contracts",
      "path": "src/grader_benchmark/benchmark.py",
      "blockId": "src/grader_benchmark/benchmark.py#block1",
      "phase": "03 · Metrics and benchmark",
      "snapshot": "from collections import defaultdict\nimport hashlib\nimport json\nfrom document_grader.grader import grade_documents\nfrom local_retrieval.retrieval import Hit, SearchReply\nfrom switchable_llm.adapter import Adapter\nfrom .schema import Pair\nfrom .metrics import metrics\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Create grouped passages without leaking labels",
      "path": "src/grader_benchmark/benchmark.py",
      "blockId": "src/grader_benchmark/benchmark.py#block2",
      "phase": "03 · Metrics and benchmark",
      "snapshot": "from collections import defaultdict\nimport hashlib\nimport json\nfrom document_grader.grader import grade_documents\nfrom local_retrieval.retrieval import Hit, SearchReply\nfrom switchable_llm.adapter import Adapter\nfrom .schema import Pair\nfrom .metrics import metrics\n\ndef evaluate(rows: list[Pair], adapter: Adapter) -> dict:\n    grouped = defaultdict(list)\n    payload = [(r.id, r.question, r.chunk) for r in rows]\n    fingerprint = hashlib.sha256(json.dumps(payload, ensure_ascii=False).encode()).hexdigest()\n    for row in rows:\n        grouped[row.question].append(row)\n    decisions, calls, issues = {}, 0, 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Run the actual batch grader once per question",
      "path": "src/grader_benchmark/benchmark.py",
      "blockId": "src/grader_benchmark/benchmark.py#block3",
      "phase": "03 · Metrics and benchmark",
      "snapshot": "from collections import defaultdict\nimport hashlib\nimport json\nfrom document_grader.grader import grade_documents\nfrom local_retrieval.retrieval import Hit, SearchReply\nfrom switchable_llm.adapter import Adapter\nfrom .schema import Pair\nfrom .metrics import metrics\n\ndef evaluate(rows: list[Pair], adapter: Adapter) -> dict:\n    grouped = defaultdict(list)\n    payload = [(r.id, r.question, r.chunk) for r in rows]\n    fingerprint = hashlib.sha256(json.dumps(payload, ensure_ascii=False).encode()).hexdigest()\n    for row in rows:\n        grouped[row.question].append(row)\n    decisions, calls, issues = {}, 0, 0\n\n    for question, batch in grouped.items():\n        hits = tuple(Hit(r.id, \"evaluation-fixtures\", 1, r.chunk, 0.0) for r in batch)\n        search = SearchReply(adapter.settings.backend, \"benchmark:fixed-chunks\", 1, fingerprint, hits)\n        result = grade_documents(adapter, question, search)\n        decisions.update({g.id: g for g in result.grades})\n        calls += result.model_calls\n        issues += len(result.issues)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Collect per-pair decisions and operational failures",
      "path": "src/grader_benchmark/benchmark.py",
      "blockId": "src/grader_benchmark/benchmark.py#block4",
      "phase": "03 · Metrics and benchmark",
      "snapshot": "from collections import defaultdict\nimport hashlib\nimport json\nfrom document_grader.grader import grade_documents\nfrom local_retrieval.retrieval import Hit, SearchReply\nfrom switchable_llm.adapter import Adapter\nfrom .schema import Pair\nfrom .metrics import metrics\n\ndef evaluate(rows: list[Pair], adapter: Adapter) -> dict:\n    grouped = defaultdict(list)\n    payload = [(r.id, r.question, r.chunk) for r in rows]\n    fingerprint = hashlib.sha256(json.dumps(payload, ensure_ascii=False).encode()).hexdigest()\n    for row in rows:\n        grouped[row.question].append(row)\n    decisions, calls, issues = {}, 0, 0\n\n    for question, batch in grouped.items():\n        hits = tuple(Hit(r.id, \"evaluation-fixtures\", 1, r.chunk, 0.0) for r in batch)\n        search = SearchReply(adapter.settings.backend, \"benchmark:fixed-chunks\", 1, fingerprint, hits)\n        result = grade_documents(adapter, question, search)\n        decisions.update({g.id: g for g in result.grades})\n        calls += result.model_calls\n        issues += len(result.issues)\n\n    expected = {r.id: r.relevant for r in rows}\n    predicted = {k: g.relevant for k, g in decisions.items()}\n    scores = metrics(expected, predicted)\n    details = []\n    for r in rows:\n        g = decisions[r.id]\n        outcome = (\"tp\" if g.relevant else \"fn\") if r.relevant else (\"fp\" if g.relevant else \"tn\")\n        details.append(dict(id=r.id, expected=r.relevant, predicted=g.relevant, status=g.status, outcome=outcome))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Expose concrete error examples and validity coverage",
      "path": "src/grader_benchmark/benchmark.py",
      "blockId": "src/grader_benchmark/benchmark.py#block5",
      "phase": "03 · Metrics and benchmark",
      "snapshot": "from collections import defaultdict\nimport hashlib\nimport json\nfrom document_grader.grader import grade_documents\nfrom local_retrieval.retrieval import Hit, SearchReply\nfrom switchable_llm.adapter import Adapter\nfrom .schema import Pair\nfrom .metrics import metrics\n\ndef evaluate(rows: list[Pair], adapter: Adapter) -> dict:\n    grouped = defaultdict(list)\n    payload = [(r.id, r.question, r.chunk) for r in rows]\n    fingerprint = hashlib.sha256(json.dumps(payload, ensure_ascii=False).encode()).hexdigest()\n    for row in rows:\n        grouped[row.question].append(row)\n    decisions, calls, issues = {}, 0, 0\n\n    for question, batch in grouped.items():\n        hits = tuple(Hit(r.id, \"evaluation-fixtures\", 1, r.chunk, 0.0) for r in batch)\n        search = SearchReply(adapter.settings.backend, \"benchmark:fixed-chunks\", 1, fingerprint, hits)\n        result = grade_documents(adapter, question, search)\n        decisions.update({g.id: g for g in result.grades})\n        calls += result.model_calls\n        issues += len(result.issues)\n\n    expected = {r.id: r.relevant for r in rows}\n    predicted = {k: g.relevant for k, g in decisions.items()}\n    scores = metrics(expected, predicted)\n    details = []\n    for r in rows:\n        g = decisions[r.id]\n        outcome = (\"tp\" if g.relevant else \"fn\") if r.relevant else (\"fp\" if g.relevant else \"tn\")\n        details.append(dict(id=r.id, expected=r.relevant, predicted=g.relevant, status=g.status, outcome=outcome))\n\n    errors = [dict(**d, question=r.question, chunk=r.chunk, reason=r.reason)\n              for r, d in zip(rows, details) if d[\"outcome\"] in (\"fp\", \"fn\")]\n    accepted = sum(d[\"status\"] == \"accepted\" for d in details)\n    privacy = \"non_private_api\" if adapter.settings.backend == \"api\" else \"local_only\"\n    return dict(mode=adapter.mode, backend=adapter.settings.backend, model=adapter.settings.model,\n                privacy=privacy, label_origin=\"assistant_authored_provisional_human_review_pending\",\n                pair_count=len(rows), batches=len(grouped), model_calls=calls, input_sha256=fingerprint,\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Report coverage and verify all decisions were accepted",
      "path": "src/grader_benchmark/benchmark.py",
      "blockId": "src/grader_benchmark/benchmark.py#block6",
      "phase": "03 · Metrics and benchmark",
      "snapshot": "from collections import defaultdict\nimport hashlib\nimport json\nfrom document_grader.grader import grade_documents\nfrom local_retrieval.retrieval import Hit, SearchReply\nfrom switchable_llm.adapter import Adapter\nfrom .schema import Pair\nfrom .metrics import metrics\n\ndef evaluate(rows: list[Pair], adapter: Adapter) -> dict:\n    grouped = defaultdict(list)\n    payload = [(r.id, r.question, r.chunk) for r in rows]\n    fingerprint = hashlib.sha256(json.dumps(payload, ensure_ascii=False).encode()).hexdigest()\n    for row in rows:\n        grouped[row.question].append(row)\n    decisions, calls, issues = {}, 0, 0\n\n    for question, batch in grouped.items():\n        hits = tuple(Hit(r.id, \"evaluation-fixtures\", 1, r.chunk, 0.0) for r in batch)\n        search = SearchReply(adapter.settings.backend, \"benchmark:fixed-chunks\", 1, fingerprint, hits)\n        result = grade_documents(adapter, question, search)\n        decisions.update({g.id: g for g in result.grades})\n        calls += result.model_calls\n        issues += len(result.issues)\n\n    expected = {r.id: r.relevant for r in rows}\n    predicted = {k: g.relevant for k, g in decisions.items()}\n    scores = metrics(expected, predicted)\n    details = []\n    for r in rows:\n        g = decisions[r.id]\n        outcome = (\"tp\" if g.relevant else \"fn\") if r.relevant else (\"fp\" if g.relevant else \"tn\")\n        details.append(dict(id=r.id, expected=r.relevant, predicted=g.relevant, status=g.status, outcome=outcome))\n\n    errors = [dict(**d, question=r.question, chunk=r.chunk, reason=r.reason)\n              for r, d in zip(rows, details) if d[\"outcome\"] in (\"fp\", \"fn\")]\n    accepted = sum(d[\"status\"] == \"accepted\" for d in details)\n    privacy = \"non_private_api\" if adapter.settings.backend == \"api\" else \"local_only\"\n    return dict(mode=adapter.mode, backend=adapter.settings.backend, model=adapter.settings.model,\n                privacy=privacy, label_origin=\"assistant_authored_provisional_human_review_pending\",\n                pair_count=len(rows), batches=len(grouped), model_calls=calls, input_sha256=fingerprint,\n                valid_predictions=accepted, invalid_predictions=len(rows)-accepted,\n                decision_coverage=accepted/len(rows) if rows else None,\n                validation_issues=issues, complete=accepted==len(rows), metrics=scores,\n                rows=details, errors=errors)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/grader_benchmark/clients.py",
      "kind": "file",
      "title": "Create independent benchmark model choices",
      "path": "src/grader_benchmark/clients.py",
      "blockId": null,
      "phase": "04 · Model clients and CLI",
      "snapshot": "",
      "command": "touch src/grader_benchmark/clients.py",
      "output": "Expected: empty src/grader_benchmark/clients.py created."
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Import actual SDK and tokenizer tools",
      "path": "src/grader_benchmark/clients.py",
      "blockId": "src/grader_benchmark/clients.py#block1",
      "phase": "04 · Model clients and CLI",
      "snapshot": "import json\nimport re\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, load_settings\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Parse actual prior grader payloads safely",
      "path": "src/grader_benchmark/clients.py",
      "blockId": "src/grader_benchmark/clients.py#block2",
      "phase": "04 · Model clients and CLI",
      "snapshot": "import json\nimport re\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, load_settings\n\ndef payload(messages):\n    return json.loads(messages[-1][1].split(\"\\nINPUT_JSON\\n\", 1)[1])\n\ndef response(grades):\n    return AIMessage(content=json.dumps(dict(grades=grades)))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Replay controlled predictions independently of gold",
      "path": "src/grader_benchmark/clients.py",
      "blockId": "src/grader_benchmark/clients.py#block3",
      "phase": "04 · Model clients and CLI",
      "snapshot": "import json\nimport re\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, load_settings\n\ndef payload(messages):\n    return json.loads(messages[-1][1].split(\"\\nINPUT_JSON\\n\", 1)[1])\n\ndef response(grades):\n    return AIMessage(content=json.dumps(dict(grades=grades)))\n\nclass FixtureClient:\n    def __init__(self, predictions):\n        self.predictions, self.requests = predictions, []\n\n    def invoke(self, messages):\n        p = payload(messages)\n        self.requests.append(p)\n        return response([dict(id=d[\"id\"], relevant=self.predictions[d[\"id\"]]) for d in p[\"documents\"]])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:54",
      "kind": "block",
      "title": "Define a transparent lexical baseline",
      "path": "src/grader_benchmark/clients.py",
      "blockId": "src/grader_benchmark/clients.py#block4",
      "phase": "04 · Model clients and CLI",
      "snapshot": "import json\nimport re\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, load_settings\n\ndef payload(messages):\n    return json.loads(messages[-1][1].split(\"\\nINPUT_JSON\\n\", 1)[1])\n\ndef response(grades):\n    return AIMessage(content=json.dumps(dict(grades=grades)))\n\nclass FixtureClient:\n    def __init__(self, predictions):\n        self.predictions, self.requests = predictions, []\n\n    def invoke(self, messages):\n        p = payload(messages)\n        self.requests.append(p)\n        return response([dict(id=d[\"id\"], relevant=self.predictions[d[\"id\"]]) for d in p[\"documents\"]])\n\nSTOP = set(\"a an the is are was were be been can may should must why how what when which where to of in on at for from as by and or it its that this does do with not\".split())\n\ndef tokens(text: str) -> set[str]:\n    return set(re.findall(r\"[a-z0-9]+\", text.lower())) - STOP\n\ndef lexical_score(question: str, chunk: str) -> float:\n    q = tokens(question)\n    return len(q & tokens(chunk))/len(q) if q else 0.0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Run the baseline on every actual passage",
      "path": "src/grader_benchmark/clients.py",
      "blockId": "src/grader_benchmark/clients.py#block5",
      "phase": "04 · Model clients and CLI",
      "snapshot": "import json\nimport re\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, load_settings\n\ndef payload(messages):\n    return json.loads(messages[-1][1].split(\"\\nINPUT_JSON\\n\", 1)[1])\n\ndef response(grades):\n    return AIMessage(content=json.dumps(dict(grades=grades)))\n\nclass FixtureClient:\n    def __init__(self, predictions):\n        self.predictions, self.requests = predictions, []\n\n    def invoke(self, messages):\n        p = payload(messages)\n        self.requests.append(p)\n        return response([dict(id=d[\"id\"], relevant=self.predictions[d[\"id\"]]) for d in p[\"documents\"]])\n\nSTOP = set(\"a an the is are was were be been can may should must why how what when which where to of in on at for from as by and or it its that this does do with not\".split())\n\ndef tokens(text: str) -> set[str]:\n    return set(re.findall(r\"[a-z0-9]+\", text.lower())) - STOP\n\ndef lexical_score(question: str, chunk: str) -> float:\n    q = tokens(question)\n    return len(q & tokens(chunk))/len(q) if q else 0.0\n\nclass LexicalClient:\n    def __init__(self, threshold: float):\n        self.threshold = threshold\n\n    def invoke(self, messages):\n        p = payload(messages)\n        return response([dict(id=d[\"id\"], relevant=lexical_score(p[\"question\"], d[\"text\"]) >= self.threshold)\n                         for d in p[\"documents\"]])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Select an explicit live model and enforce the external gate",
      "path": "src/grader_benchmark/clients.py",
      "blockId": "src/grader_benchmark/clients.py#block6",
      "phase": "04 · Model clients and CLI",
      "snapshot": "import json\nimport re\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, load_settings\n\ndef payload(messages):\n    return json.loads(messages[-1][1].split(\"\\nINPUT_JSON\\n\", 1)[1])\n\ndef response(grades):\n    return AIMessage(content=json.dumps(dict(grades=grades)))\n\nclass FixtureClient:\n    def __init__(self, predictions):\n        self.predictions, self.requests = predictions, []\n\n    def invoke(self, messages):\n        p = payload(messages)\n        self.requests.append(p)\n        return response([dict(id=d[\"id\"], relevant=self.predictions[d[\"id\"]]) for d in p[\"documents\"]])\n\nSTOP = set(\"a an the is are was were be been can may should must why how what when which where to of in on at for from as by and or it its that this does do with not\".split())\n\ndef tokens(text: str) -> set[str]:\n    return set(re.findall(r\"[a-z0-9]+\", text.lower())) - STOP\n\ndef lexical_score(question: str, chunk: str) -> float:\n    q = tokens(question)\n    return len(q & tokens(chunk))/len(q) if q else 0.0\n\nclass LexicalClient:\n    def __init__(self, threshold: float):\n        self.threshold = threshold\n\n    def invoke(self, messages):\n        p = payload(messages)\n        return response([dict(id=d[\"id\"], relevant=lexical_score(p[\"question\"], d[\"text\"]) >= self.threshold)\n                         for d in p[\"documents\"]])\n\ndef live_adapter(allow_api: bool, local_model: str | None) -> Adapter:\n    settings = load_settings()\n    if settings.backend == \"api\":\n        if not allow_api or local_model:\n            raise ValueError(\"API runs are non-private; require --allow-api and no --local-model.\")\n        client = ChatOpenAI(model=settings.model, api_key=settings.api_key,\n                            base_url=\"https://api.openai.com/v1\", temperature=0,\n                            max_tokens=600, max_retries=0, timeout=30)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:57",
      "kind": "block",
      "title": "Configure alternate local models on loopback only",
      "path": "src/grader_benchmark/clients.py",
      "blockId": "src/grader_benchmark/clients.py#block7",
      "phase": "04 · Model clients and CLI",
      "snapshot": "import json\nimport re\nfrom langchain_core.messages import AIMessage\nfrom langchain_ollama import ChatOllama\nfrom langchain_openai import ChatOpenAI\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, load_settings\n\ndef payload(messages):\n    return json.loads(messages[-1][1].split(\"\\nINPUT_JSON\\n\", 1)[1])\n\ndef response(grades):\n    return AIMessage(content=json.dumps(dict(grades=grades)))\n\nclass FixtureClient:\n    def __init__(self, predictions):\n        self.predictions, self.requests = predictions, []\n\n    def invoke(self, messages):\n        p = payload(messages)\n        self.requests.append(p)\n        return response([dict(id=d[\"id\"], relevant=self.predictions[d[\"id\"]]) for d in p[\"documents\"]])\n\nSTOP = set(\"a an the is are was were be been can may should must why how what when which where to of in on at for from as by and or it its that this does do with not\".split())\n\ndef tokens(text: str) -> set[str]:\n    return set(re.findall(r\"[a-z0-9]+\", text.lower())) - STOP\n\ndef lexical_score(question: str, chunk: str) -> float:\n    q = tokens(question)\n    return len(q & tokens(chunk))/len(q) if q else 0.0\n\nclass LexicalClient:\n    def __init__(self, threshold: float):\n        self.threshold = threshold\n\n    def invoke(self, messages):\n        p = payload(messages)\n        return response([dict(id=d[\"id\"], relevant=lexical_score(p[\"question\"], d[\"text\"]) >= self.threshold)\n                         for d in p[\"documents\"]])\n\ndef live_adapter(allow_api: bool, local_model: str | None) -> Adapter:\n    settings = load_settings()\n    if settings.backend == \"api\":\n        if not allow_api or local_model:\n            raise ValueError(\"API runs are non-private; require --allow-api and no --local-model.\")\n        client = ChatOpenAI(model=settings.model, api_key=settings.api_key,\n                            base_url=\"https://api.openai.com/v1\", temperature=0,\n                            max_tokens=600, max_retries=0, timeout=30)\n    else:\n        settings = Settings(\"local\", local_model or settings.model)\n        client = ChatOllama(model=settings.model, temperature=0, num_predict=600,\n                            base_url=\"http://127.0.0.1:11434\",\n                            client_kwargs={\"timeout\": 30, \"trust_env\": False})\n    return Adapter(settings, client, \"live\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/grader_benchmark/cli.py",
      "kind": "file",
      "title": "Create command line benchmark control",
      "path": "src/grader_benchmark/cli.py",
      "blockId": null,
      "phase": "04 · Model clients and CLI",
      "snapshot": "",
      "command": "touch src/grader_benchmark/cli.py",
      "output": "Expected: empty src/grader_benchmark/cli.py created."
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Import argument parsing and real evaluator",
      "path": "src/grader_benchmark/cli.py",
      "blockId": "src/grader_benchmark/cli.py#block1",
      "phase": "04 · Model clients and CLI",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, BackendError\nfrom .schema import load_gold, load_predictions\nfrom .clients import FixtureClient, LexicalClient, live_adapter\nfrom .benchmark import evaluate\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Expose fixed data and mode options",
      "path": "src/grader_benchmark/cli.py",
      "blockId": "src/grader_benchmark/cli.py#block2",
      "phase": "04 · Model clients and CLI",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, BackendError\nfrom .schema import load_gold, load_predictions\nfrom .clients import FixtureClient, LexicalClient, live_adapter\nfrom .benchmark import evaluate\n\ndef main(argv=None) -> int:\n    parser = argparse.ArgumentParser(description=\"Evaluate the actual batch relevance grader.\")\n    parser.add_argument(\"--gold\", type=Path, default=Path(\"fixtures/gold.jsonl\"))\n    parser.add_argument(\"--predictions\", type=Path, default=Path(\"fixtures/predictions.jsonl\"))\n    parser.add_argument(\"--mode\", choices=[\"fixture\", \"lexical\", \"live\"], default=\"fixture\")\n    parser.add_argument(\"--threshold\", type=float, default=0.4)\n    parser.add_argument(\"--local-model\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Reject incompatible experiments before loading any model",
      "path": "src/grader_benchmark/cli.py",
      "blockId": "src/grader_benchmark/cli.py#block3",
      "phase": "04 · Model clients and CLI",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, BackendError\nfrom .schema import load_gold, load_predictions\nfrom .clients import FixtureClient, LexicalClient, live_adapter\nfrom .benchmark import evaluate\n\ndef main(argv=None) -> int:\n    parser = argparse.ArgumentParser(description=\"Evaluate the actual batch relevance grader.\")\n    parser.add_argument(\"--gold\", type=Path, default=Path(\"fixtures/gold.jsonl\"))\n    parser.add_argument(\"--predictions\", type=Path, default=Path(\"fixtures/predictions.jsonl\"))\n    parser.add_argument(\"--mode\", choices=[\"fixture\", \"lexical\", \"live\"], default=\"fixture\")\n    parser.add_argument(\"--threshold\", type=float, default=0.4)\n    parser.add_argument(\"--local-model\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    args = parser.parse_args(argv)\n    if not 0 < args.threshold <= 1:\n        parser.error(\"Threshold must lie in (0, 1].\")\n    if args.mode != \"live\" and (args.allow_api or args.local_model):\n        parser.error(\"API permission and local model selection require live mode.\")\n    try:\n        rows = load_gold(args.gold)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Construct only the selected adapter",
      "path": "src/grader_benchmark/cli.py",
      "blockId": "src/grader_benchmark/cli.py#block4",
      "phase": "04 · Model clients and CLI",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, BackendError\nfrom .schema import load_gold, load_predictions\nfrom .clients import FixtureClient, LexicalClient, live_adapter\nfrom .benchmark import evaluate\n\ndef main(argv=None) -> int:\n    parser = argparse.ArgumentParser(description=\"Evaluate the actual batch relevance grader.\")\n    parser.add_argument(\"--gold\", type=Path, default=Path(\"fixtures/gold.jsonl\"))\n    parser.add_argument(\"--predictions\", type=Path, default=Path(\"fixtures/predictions.jsonl\"))\n    parser.add_argument(\"--mode\", choices=[\"fixture\", \"lexical\", \"live\"], default=\"fixture\")\n    parser.add_argument(\"--threshold\", type=float, default=0.4)\n    parser.add_argument(\"--local-model\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    args = parser.parse_args(argv)\n    if not 0 < args.threshold <= 1:\n        parser.error(\"Threshold must lie in (0, 1].\")\n    if args.mode != \"live\" and (args.allow_api or args.local_model):\n        parser.error(\"API permission and local model selection require live mode.\")\n    try:\n        rows = load_gold(args.gold)\n        if args.mode == \"fixture\":\n            client = FixtureClient(load_predictions(args.predictions, {r.id for r in rows}))\n            adapter = Adapter(Settings(\"local\", \"scripted-fixture\"), client, \"fixture\")\n        elif args.mode == \"lexical\":\n            client = LexicalClient(args.threshold)\n            adapter = Adapter(Settings(\"local\", f\"lexical-overlap:{args.threshold:g}\"), client, \"lexical\")\n        else:\n            adapter = live_adapter(args.allow_api, args.local_model)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Print complete actual output and fail incomplete runs",
      "path": "src/grader_benchmark/cli.py",
      "blockId": "src/grader_benchmark/cli.py#block5",
      "phase": "04 · Model clients and CLI",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings, BackendError\nfrom .schema import load_gold, load_predictions\nfrom .clients import FixtureClient, LexicalClient, live_adapter\nfrom .benchmark import evaluate\n\ndef main(argv=None) -> int:\n    parser = argparse.ArgumentParser(description=\"Evaluate the actual batch relevance grader.\")\n    parser.add_argument(\"--gold\", type=Path, default=Path(\"fixtures/gold.jsonl\"))\n    parser.add_argument(\"--predictions\", type=Path, default=Path(\"fixtures/predictions.jsonl\"))\n    parser.add_argument(\"--mode\", choices=[\"fixture\", \"lexical\", \"live\"], default=\"fixture\")\n    parser.add_argument(\"--threshold\", type=float, default=0.4)\n    parser.add_argument(\"--local-model\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    args = parser.parse_args(argv)\n    if not 0 < args.threshold <= 1:\n        parser.error(\"Threshold must lie in (0, 1].\")\n    if args.mode != \"live\" and (args.allow_api or args.local_model):\n        parser.error(\"API permission and local model selection require live mode.\")\n    try:\n        rows = load_gold(args.gold)\n        if args.mode == \"fixture\":\n            client = FixtureClient(load_predictions(args.predictions, {r.id for r in rows}))\n            adapter = Adapter(Settings(\"local\", \"scripted-fixture\"), client, \"fixture\")\n        elif args.mode == \"lexical\":\n            client = LexicalClient(args.threshold)\n            adapter = Adapter(Settings(\"local\", f\"lexical-overlap:{args.threshold:g}\"), client, \"lexical\")\n        else:\n            adapter = live_adapter(args.allow_api, args.local_model)\n        report = evaluate(rows, adapter)\n    except (ValueError, OSError, BackendError) as exc:\n        parser.error(str(exc))\n    print(json.dumps(report, indent=2, ensure_ascii=False))\n    return 0 if report[\"complete\"] and not report[\"validation_issues\"] else 2\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:tests/test_benchmark.py",
      "kind": "file",
      "title": "Create independent evaluation tests",
      "path": "tests/test_benchmark.py",
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": "",
      "command": "touch tests/test_benchmark.py",
      "output": "Expected: empty tests/test_benchmark.py created."
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Import benchmark and actual SDK test interfaces",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block1",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Load stable independent test data",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block2",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Assert the independently known confusion cells",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block3",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:68",
      "kind": "block",
      "title": "Verify coverage error review and label isolation",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block4",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Exercise all undefined metric denominators",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block5",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Reject incoherent metric inputs and invalid datasets",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block6",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "block",
      "title": "Apply four independent reference corruptions",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block7",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n    if kind==\"duplicate\": lines.append(lines[0])\n    if kind==\"missing\": lines.pop()\n    if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')\n    if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')\n    path = tmp_path/\"bad.jsonl\"\n    path.write_text(\"\\n\".join(lines))\n    with pytest.raises(ValueError):\n        load_gold(path)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:72",
      "kind": "block",
      "title": "Validate independent prediction identifier alignment",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block8",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n    if kind==\"duplicate\": lines.append(lines[0])\n    if kind==\"missing\": lines.pop()\n    if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')\n    if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')\n    path = tmp_path/\"bad.jsonl\"\n    path.write_text(\"\\n\".join(lines))\n    with pytest.raises(ValueError):\n        load_gold(path)\n\ndef test_prediction_alignment(tmp_path):\n    path = tmp_path/\"pred.jsonl\"\n    lines = PRED.read_text().splitlines()[::-1]\n    path.write_text(\"\\n\".join(lines))\n    assert load_predictions(path,set(DECISIONS)) == DECISIONS\n    path.write_text(\"\\n\".join(lines[:-1]))\n    with pytest.raises(ValueError):\n        load_predictions(path,set(DECISIONS))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Verify the lexical score without using reference labels",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block9",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n    if kind==\"duplicate\": lines.append(lines[0])\n    if kind==\"missing\": lines.pop()\n    if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')\n    if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')\n    path = tmp_path/\"bad.jsonl\"\n    path.write_text(\"\\n\".join(lines))\n    with pytest.raises(ValueError):\n        load_gold(path)\n\ndef test_prediction_alignment(tmp_path):\n    path = tmp_path/\"pred.jsonl\"\n    lines = PRED.read_text().splitlines()[::-1]\n    path.write_text(\"\\n\".join(lines))\n    assert load_predictions(path,set(DECISIONS)) == DECISIONS\n    path.write_text(\"\\n\".join(lines[:-1]))\n    with pytest.raises(ValueError):\n        load_predictions(path,set(DECISIONS))\n\ndef test_lexical_score():\n    assert lexical_score(\"What is a cache?\", \"A cache is fast.\") == 1\n    assert lexical_score(\"What is a cache?\", \"An index maps keys.\") == 0\n\n@pytest.mark.parametrize(\"threshold\",[0.4,0.65])\ndef test_lexical_reports(threshold):\n    report = evaluate(ROWS, Adapter(Settings(\"local\",\"lexical\"), LexicalClient(threshold),\"lexical\"))\n    assert report[\"complete\"] and report[\"valid_predictions\"] == 40\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
      "kind": "block",
      "title": "Match actual decisions to independent token-set calculation",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block10",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n    if kind==\"duplicate\": lines.append(lines[0])\n    if kind==\"missing\": lines.pop()\n    if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')\n    if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')\n    path = tmp_path/\"bad.jsonl\"\n    path.write_text(\"\\n\".join(lines))\n    with pytest.raises(ValueError):\n        load_gold(path)\n\ndef test_prediction_alignment(tmp_path):\n    path = tmp_path/\"pred.jsonl\"\n    lines = PRED.read_text().splitlines()[::-1]\n    path.write_text(\"\\n\".join(lines))\n    assert load_predictions(path,set(DECISIONS)) == DECISIONS\n    path.write_text(\"\\n\".join(lines[:-1]))\n    with pytest.raises(ValueError):\n        load_predictions(path,set(DECISIONS))\n\ndef test_lexical_score():\n    assert lexical_score(\"What is a cache?\", \"A cache is fast.\") == 1\n    assert lexical_score(\"What is a cache?\", \"An index maps keys.\") == 0\n\n@pytest.mark.parametrize(\"threshold\",[0.4,0.65])\ndef test_lexical_reports(threshold):\n    report = evaluate(ROWS, Adapter(Settings(\"local\",\"lexical\"), LexicalClient(threshold),\"lexical\"))\n    assert report[\"complete\"] and report[\"valid_predictions\"] == 40\n    import re\n    from grader_benchmark.clients import STOP\n    def terms(t): return set(re.findall(\"[a-z0-9]+\",t.lower()))-STOP\n    expected = {r.id: len(terms(r.question)&terms(r.chunk))/max(len(terms(r.question)),1)>=threshold for r in ROWS}\n    assert {r[\"id\"]:r[\"predicted\"] for r in report[\"rows\"]} == expected\n    assert sum(report[\"metrics\"][k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")) == 40\n    assert report[\"privacy\"]==\"local_only\" and report[\"mode\"]==\"lexical\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:75",
      "kind": "block",
      "title": "Exercise operational failure and partial decision coverage",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block11",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n    if kind==\"duplicate\": lines.append(lines[0])\n    if kind==\"missing\": lines.pop()\n    if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')\n    if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')\n    path = tmp_path/\"bad.jsonl\"\n    path.write_text(\"\\n\".join(lines))\n    with pytest.raises(ValueError):\n        load_gold(path)\n\ndef test_prediction_alignment(tmp_path):\n    path = tmp_path/\"pred.jsonl\"\n    lines = PRED.read_text().splitlines()[::-1]\n    path.write_text(\"\\n\".join(lines))\n    assert load_predictions(path,set(DECISIONS)) == DECISIONS\n    path.write_text(\"\\n\".join(lines[:-1]))\n    with pytest.raises(ValueError):\n        load_predictions(path,set(DECISIONS))\n\ndef test_lexical_score():\n    assert lexical_score(\"What is a cache?\", \"A cache is fast.\") == 1\n    assert lexical_score(\"What is a cache?\", \"An index maps keys.\") == 0\n\n@pytest.mark.parametrize(\"threshold\",[0.4,0.65])\ndef test_lexical_reports(threshold):\n    report = evaluate(ROWS, Adapter(Settings(\"local\",\"lexical\"), LexicalClient(threshold),\"lexical\"))\n    assert report[\"complete\"] and report[\"valid_predictions\"] == 40\n    import re\n    from grader_benchmark.clients import STOP\n    def terms(t): return set(re.findall(\"[a-z0-9]+\",t.lower()))-STOP\n    expected = {r.id: len(terms(r.question)&terms(r.chunk))/max(len(terms(r.question)),1)>=threshold for r in ROWS}\n    assert {r[\"id\"]:r[\"predicted\"] for r in report[\"rows\"]} == expected\n    assert sum(report[\"metrics\"][k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")) == 40\n    assert report[\"privacy\"]==\"local_only\" and report[\"mode\"]==\"lexical\"\n\n@pytest.mark.parametrize(\"reply\",[\"not-json\",'{\"grades\": []}'])\ndef test_invalid_decisions(reply):\n    class Broken:\n        def invoke(self,messages): return AIMessage(content=reply)\n    report = evaluate(ROWS,Adapter(Settings(\"local\",\"broken\"),Broken(),\"live\"))\n    assert report[\"invalid_predictions\"] == 40 and report[\"decision_coverage\"] == 0\n    assert not report[\"complete\"] and report[\"metrics\"][\"fn\"] == report[\"metrics\"][\"tn\"] == 20\n    assert report[\"validation_issues\"] > 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "block",
      "title": "Prevent unauthorized API experiments",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block12",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n    if kind==\"duplicate\": lines.append(lines[0])\n    if kind==\"missing\": lines.pop()\n    if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')\n    if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')\n    path = tmp_path/\"bad.jsonl\"\n    path.write_text(\"\\n\".join(lines))\n    with pytest.raises(ValueError):\n        load_gold(path)\n\ndef test_prediction_alignment(tmp_path):\n    path = tmp_path/\"pred.jsonl\"\n    lines = PRED.read_text().splitlines()[::-1]\n    path.write_text(\"\\n\".join(lines))\n    assert load_predictions(path,set(DECISIONS)) == DECISIONS\n    path.write_text(\"\\n\".join(lines[:-1]))\n    with pytest.raises(ValueError):\n        load_predictions(path,set(DECISIONS))\n\ndef test_lexical_score():\n    assert lexical_score(\"What is a cache?\", \"A cache is fast.\") == 1\n    assert lexical_score(\"What is a cache?\", \"An index maps keys.\") == 0\n\n@pytest.mark.parametrize(\"threshold\",[0.4,0.65])\ndef test_lexical_reports(threshold):\n    report = evaluate(ROWS, Adapter(Settings(\"local\",\"lexical\"), LexicalClient(threshold),\"lexical\"))\n    assert report[\"complete\"] and report[\"valid_predictions\"] == 40\n    import re\n    from grader_benchmark.clients import STOP\n    def terms(t): return set(re.findall(\"[a-z0-9]+\",t.lower()))-STOP\n    expected = {r.id: len(terms(r.question)&terms(r.chunk))/max(len(terms(r.question)),1)>=threshold for r in ROWS}\n    assert {r[\"id\"]:r[\"predicted\"] for r in report[\"rows\"]} == expected\n    assert sum(report[\"metrics\"][k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")) == 40\n    assert report[\"privacy\"]==\"local_only\" and report[\"mode\"]==\"lexical\"\n\n@pytest.mark.parametrize(\"reply\",[\"not-json\",'{\"grades\": []}'])\ndef test_invalid_decisions(reply):\n    class Broken:\n        def invoke(self,messages): return AIMessage(content=reply)\n    report = evaluate(ROWS,Adapter(Settings(\"local\",\"broken\"),Broken(),\"live\"))\n    assert report[\"invalid_predictions\"] == 40 and report[\"decision_coverage\"] == 0\n    assert not report[\"complete\"] and report[\"metrics\"][\"fn\"] == report[\"metrics\"][\"tn\"] == 20\n    assert report[\"validation_issues\"] > 0\n\ndef test_api_requires_consent(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"api\")\n    monkeypatch.setenv(\"API_MODEL\",\"test-only\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\",\"test-only\")\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(False,None)\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(True,\"alternative\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:77",
      "kind": "block",
      "title": "Verify actual SDK loopback request serialization",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block13",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n    if kind==\"duplicate\": lines.append(lines[0])\n    if kind==\"missing\": lines.pop()\n    if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')\n    if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')\n    path = tmp_path/\"bad.jsonl\"\n    path.write_text(\"\\n\".join(lines))\n    with pytest.raises(ValueError):\n        load_gold(path)\n\ndef test_prediction_alignment(tmp_path):\n    path = tmp_path/\"pred.jsonl\"\n    lines = PRED.read_text().splitlines()[::-1]\n    path.write_text(\"\\n\".join(lines))\n    assert load_predictions(path,set(DECISIONS)) == DECISIONS\n    path.write_text(\"\\n\".join(lines[:-1]))\n    with pytest.raises(ValueError):\n        load_predictions(path,set(DECISIONS))\n\ndef test_lexical_score():\n    assert lexical_score(\"What is a cache?\", \"A cache is fast.\") == 1\n    assert lexical_score(\"What is a cache?\", \"An index maps keys.\") == 0\n\n@pytest.mark.parametrize(\"threshold\",[0.4,0.65])\ndef test_lexical_reports(threshold):\n    report = evaluate(ROWS, Adapter(Settings(\"local\",\"lexical\"), LexicalClient(threshold),\"lexical\"))\n    assert report[\"complete\"] and report[\"valid_predictions\"] == 40\n    import re\n    from grader_benchmark.clients import STOP\n    def terms(t): return set(re.findall(\"[a-z0-9]+\",t.lower()))-STOP\n    expected = {r.id: len(terms(r.question)&terms(r.chunk))/max(len(terms(r.question)),1)>=threshold for r in ROWS}\n    assert {r[\"id\"]:r[\"predicted\"] for r in report[\"rows\"]} == expected\n    assert sum(report[\"metrics\"][k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")) == 40\n    assert report[\"privacy\"]==\"local_only\" and report[\"mode\"]==\"lexical\"\n\n@pytest.mark.parametrize(\"reply\",[\"not-json\",'{\"grades\": []}'])\ndef test_invalid_decisions(reply):\n    class Broken:\n        def invoke(self,messages): return AIMessage(content=reply)\n    report = evaluate(ROWS,Adapter(Settings(\"local\",\"broken\"),Broken(),\"live\"))\n    assert report[\"invalid_predictions\"] == 40 and report[\"decision_coverage\"] == 0\n    assert not report[\"complete\"] and report[\"metrics\"][\"fn\"] == report[\"metrics\"][\"tn\"] == 20\n    assert report[\"validation_issues\"] > 0\n\ndef test_api_requires_consent(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"api\")\n    monkeypatch.setenv(\"API_MODEL\",\"test-only\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\",\"test-only\")\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(False,None)\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(True,\"alternative\")\n\ndef test_live_sdk_wire(monkeypatch):\n    import httpx\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")\n    import grader_benchmark.clients as clients\n    original = clients.ChatOllama\n    calls = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:78",
      "kind": "block",
      "title": "Inspect actual model and unlabeled wire payload",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block14",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n    if kind==\"duplicate\": lines.append(lines[0])\n    if kind==\"missing\": lines.pop()\n    if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')\n    if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')\n    path = tmp_path/\"bad.jsonl\"\n    path.write_text(\"\\n\".join(lines))\n    with pytest.raises(ValueError):\n        load_gold(path)\n\ndef test_prediction_alignment(tmp_path):\n    path = tmp_path/\"pred.jsonl\"\n    lines = PRED.read_text().splitlines()[::-1]\n    path.write_text(\"\\n\".join(lines))\n    assert load_predictions(path,set(DECISIONS)) == DECISIONS\n    path.write_text(\"\\n\".join(lines[:-1]))\n    with pytest.raises(ValueError):\n        load_predictions(path,set(DECISIONS))\n\ndef test_lexical_score():\n    assert lexical_score(\"What is a cache?\", \"A cache is fast.\") == 1\n    assert lexical_score(\"What is a cache?\", \"An index maps keys.\") == 0\n\n@pytest.mark.parametrize(\"threshold\",[0.4,0.65])\ndef test_lexical_reports(threshold):\n    report = evaluate(ROWS, Adapter(Settings(\"local\",\"lexical\"), LexicalClient(threshold),\"lexical\"))\n    assert report[\"complete\"] and report[\"valid_predictions\"] == 40\n    import re\n    from grader_benchmark.clients import STOP\n    def terms(t): return set(re.findall(\"[a-z0-9]+\",t.lower()))-STOP\n    expected = {r.id: len(terms(r.question)&terms(r.chunk))/max(len(terms(r.question)),1)>=threshold for r in ROWS}\n    assert {r[\"id\"]:r[\"predicted\"] for r in report[\"rows\"]} == expected\n    assert sum(report[\"metrics\"][k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")) == 40\n    assert report[\"privacy\"]==\"local_only\" and report[\"mode\"]==\"lexical\"\n\n@pytest.mark.parametrize(\"reply\",[\"not-json\",'{\"grades\": []}'])\ndef test_invalid_decisions(reply):\n    class Broken:\n        def invoke(self,messages): return AIMessage(content=reply)\n    report = evaluate(ROWS,Adapter(Settings(\"local\",\"broken\"),Broken(),\"live\"))\n    assert report[\"invalid_predictions\"] == 40 and report[\"decision_coverage\"] == 0\n    assert not report[\"complete\"] and report[\"metrics\"][\"fn\"] == report[\"metrics\"][\"tn\"] == 20\n    assert report[\"validation_issues\"] > 0\n\ndef test_api_requires_consent(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"api\")\n    monkeypatch.setenv(\"API_MODEL\",\"test-only\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\",\"test-only\")\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(False,None)\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(True,\"alternative\")\n\ndef test_live_sdk_wire(monkeypatch):\n    import httpx\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")\n    import grader_benchmark.clients as clients\n    original = clients.ChatOllama\n    calls = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        body = json.loads(request.content)\n        assert body[\"model\"]==\"alternate-test-model\"\n        p = json.loads(body[\"messages\"][-1][\"content\"].split(\"\\nINPUT_JSON\\n\",1)[1])\n        assert all(set(d)=={\"id\",\"text\"} for d in p[\"documents\"])\n        calls.append(p)\n        grades = [dict(id=d[\"id\"],relevant=DECISIONS[d[\"id\"]]) for d in p[\"documents\"]]\n        return httpx.Response(200,json={\"model\":body[\"model\"],\"message\":{\"role\":\"assistant\",\n            \"content\":json.dumps({\"grades\":grades})},\"done\":True})\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:79",
      "kind": "block",
      "title": "Assert ten genuine SDK calls and report distinction",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block15",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n    if kind==\"duplicate\": lines.append(lines[0])\n    if kind==\"missing\": lines.pop()\n    if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')\n    if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')\n    path = tmp_path/\"bad.jsonl\"\n    path.write_text(\"\\n\".join(lines))\n    with pytest.raises(ValueError):\n        load_gold(path)\n\ndef test_prediction_alignment(tmp_path):\n    path = tmp_path/\"pred.jsonl\"\n    lines = PRED.read_text().splitlines()[::-1]\n    path.write_text(\"\\n\".join(lines))\n    assert load_predictions(path,set(DECISIONS)) == DECISIONS\n    path.write_text(\"\\n\".join(lines[:-1]))\n    with pytest.raises(ValueError):\n        load_predictions(path,set(DECISIONS))\n\ndef test_lexical_score():\n    assert lexical_score(\"What is a cache?\", \"A cache is fast.\") == 1\n    assert lexical_score(\"What is a cache?\", \"An index maps keys.\") == 0\n\n@pytest.mark.parametrize(\"threshold\",[0.4,0.65])\ndef test_lexical_reports(threshold):\n    report = evaluate(ROWS, Adapter(Settings(\"local\",\"lexical\"), LexicalClient(threshold),\"lexical\"))\n    assert report[\"complete\"] and report[\"valid_predictions\"] == 40\n    import re\n    from grader_benchmark.clients import STOP\n    def terms(t): return set(re.findall(\"[a-z0-9]+\",t.lower()))-STOP\n    expected = {r.id: len(terms(r.question)&terms(r.chunk))/max(len(terms(r.question)),1)>=threshold for r in ROWS}\n    assert {r[\"id\"]:r[\"predicted\"] for r in report[\"rows\"]} == expected\n    assert sum(report[\"metrics\"][k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")) == 40\n    assert report[\"privacy\"]==\"local_only\" and report[\"mode\"]==\"lexical\"\n\n@pytest.mark.parametrize(\"reply\",[\"not-json\",'{\"grades\": []}'])\ndef test_invalid_decisions(reply):\n    class Broken:\n        def invoke(self,messages): return AIMessage(content=reply)\n    report = evaluate(ROWS,Adapter(Settings(\"local\",\"broken\"),Broken(),\"live\"))\n    assert report[\"invalid_predictions\"] == 40 and report[\"decision_coverage\"] == 0\n    assert not report[\"complete\"] and report[\"metrics\"][\"fn\"] == report[\"metrics\"][\"tn\"] == 20\n    assert report[\"validation_issues\"] > 0\n\ndef test_api_requires_consent(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"api\")\n    monkeypatch.setenv(\"API_MODEL\",\"test-only\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\",\"test-only\")\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(False,None)\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(True,\"alternative\")\n\ndef test_live_sdk_wire(monkeypatch):\n    import httpx\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")\n    import grader_benchmark.clients as clients\n    original = clients.ChatOllama\n    calls = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        body = json.loads(request.content)\n        assert body[\"model\"]==\"alternate-test-model\"\n        p = json.loads(body[\"messages\"][-1][\"content\"].split(\"\\nINPUT_JSON\\n\",1)[1])\n        assert all(set(d)=={\"id\",\"text\"} for d in p[\"documents\"])\n        calls.append(p)\n        grades = [dict(id=d[\"id\"],relevant=DECISIONS[d[\"id\"]]) for d in p[\"documents\"]]\n        return httpx.Response(200,json={\"model\":body[\"model\"],\"message\":{\"role\":\"assistant\",\n            \"content\":json.dumps({\"grades\":grades})},\"done\":True})\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(clients,\"ChatOllama\",factory)\n    report = evaluate(ROWS,live_adapter(False,\"alternate-test-model\"))\n    assert report[\"complete\"] and report[\"model_calls\"]==len(calls)==10\n    assert report[\"model\"]==\"alternate-test-model\" and report[\"privacy\"]==\"local_only\"\n    assert report[\"metrics\"][\"tp\"]==15\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:80",
      "kind": "block",
      "title": "Verify runnable CLI report and explicit mode isolation",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block16",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n    if kind==\"duplicate\": lines.append(lines[0])\n    if kind==\"missing\": lines.pop()\n    if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')\n    if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')\n    path = tmp_path/\"bad.jsonl\"\n    path.write_text(\"\\n\".join(lines))\n    with pytest.raises(ValueError):\n        load_gold(path)\n\ndef test_prediction_alignment(tmp_path):\n    path = tmp_path/\"pred.jsonl\"\n    lines = PRED.read_text().splitlines()[::-1]\n    path.write_text(\"\\n\".join(lines))\n    assert load_predictions(path,set(DECISIONS)) == DECISIONS\n    path.write_text(\"\\n\".join(lines[:-1]))\n    with pytest.raises(ValueError):\n        load_predictions(path,set(DECISIONS))\n\ndef test_lexical_score():\n    assert lexical_score(\"What is a cache?\", \"A cache is fast.\") == 1\n    assert lexical_score(\"What is a cache?\", \"An index maps keys.\") == 0\n\n@pytest.mark.parametrize(\"threshold\",[0.4,0.65])\ndef test_lexical_reports(threshold):\n    report = evaluate(ROWS, Adapter(Settings(\"local\",\"lexical\"), LexicalClient(threshold),\"lexical\"))\n    assert report[\"complete\"] and report[\"valid_predictions\"] == 40\n    import re\n    from grader_benchmark.clients import STOP\n    def terms(t): return set(re.findall(\"[a-z0-9]+\",t.lower()))-STOP\n    expected = {r.id: len(terms(r.question)&terms(r.chunk))/max(len(terms(r.question)),1)>=threshold for r in ROWS}\n    assert {r[\"id\"]:r[\"predicted\"] for r in report[\"rows\"]} == expected\n    assert sum(report[\"metrics\"][k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")) == 40\n    assert report[\"privacy\"]==\"local_only\" and report[\"mode\"]==\"lexical\"\n\n@pytest.mark.parametrize(\"reply\",[\"not-json\",'{\"grades\": []}'])\ndef test_invalid_decisions(reply):\n    class Broken:\n        def invoke(self,messages): return AIMessage(content=reply)\n    report = evaluate(ROWS,Adapter(Settings(\"local\",\"broken\"),Broken(),\"live\"))\n    assert report[\"invalid_predictions\"] == 40 and report[\"decision_coverage\"] == 0\n    assert not report[\"complete\"] and report[\"metrics\"][\"fn\"] == report[\"metrics\"][\"tn\"] == 20\n    assert report[\"validation_issues\"] > 0\n\ndef test_api_requires_consent(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"api\")\n    monkeypatch.setenv(\"API_MODEL\",\"test-only\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\",\"test-only\")\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(False,None)\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(True,\"alternative\")\n\ndef test_live_sdk_wire(monkeypatch):\n    import httpx\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")\n    import grader_benchmark.clients as clients\n    original = clients.ChatOllama\n    calls = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        body = json.loads(request.content)\n        assert body[\"model\"]==\"alternate-test-model\"\n        p = json.loads(body[\"messages\"][-1][\"content\"].split(\"\\nINPUT_JSON\\n\",1)[1])\n        assert all(set(d)=={\"id\",\"text\"} for d in p[\"documents\"])\n        calls.append(p)\n        grades = [dict(id=d[\"id\"],relevant=DECISIONS[d[\"id\"]]) for d in p[\"documents\"]]\n        return httpx.Response(200,json={\"model\":body[\"model\"],\"message\":{\"role\":\"assistant\",\n            \"content\":json.dumps({\"grades\":grades})},\"done\":True})\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(clients,\"ChatOllama\",factory)\n    report = evaluate(ROWS,live_adapter(False,\"alternate-test-model\"))\n    assert report[\"complete\"] and report[\"model_calls\"]==len(calls)==10\n    assert report[\"model\"]==\"alternate-test-model\" and report[\"privacy\"]==\"local_only\"\n    assert report[\"metrics\"][\"tp\"]==15\n\ndef test_cli_isolation(capsys,monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"api\")\n    assert main([])==0\n    report=json.loads(capsys.readouterr().out)\n    assert report[\"mode\"]==\"fixture\" and report[\"privacy\"]==\"local_only\"\n    with pytest.raises(SystemExit) as exc:\n        main([\"--allow-api\"])\n    assert exc.value.code==2\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:81",
      "kind": "block",
      "title": "Mark authorized API reports non-private",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block17",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport pytest\nfrom langchain_core.messages import AIMessage\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import Settings\nfrom grader_benchmark.schema import load_gold, load_predictions\nfrom grader_benchmark.metrics import metrics\nfrom grader_benchmark.benchmark import evaluate\nfrom grader_benchmark.clients import FixtureClient, LexicalClient, lexical_score, live_adapter\nfrom grader_benchmark.cli import main\n\nGOLD = Path(\"fixtures/gold.jsonl\")\nPRED = Path(\"fixtures/predictions.jsonl\")\nROWS = load_gold(GOLD)\nDECISIONS = load_predictions(PRED, {r.id for r in ROWS})\n\ndef test_fixture_matrix():\n    client = FixtureClient(DECISIONS)\n    result = evaluate(ROWS, Adapter(Settings(\"local\", \"fixture\"), client, \"fixture\"))\n    m = result[\"metrics\"]\n    assert {k:m[k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")} == dict(tp=15,fp=3,fn=5,tn=17)\n    assert m[\"precision\"] == pytest.approx(15/18)\n    assert m[\"recall\"] == pytest.approx(15/20)\n    assert m[\"f1\"] == pytest.approx(30/38)\n    assert result[\"model_calls\"] == len(client.requests) == 10\n    assert result[\"valid_predictions\"] == result[\"pair_count\"] == 40\n    assert result[\"complete\"] and len(result[\"errors\"]) == 8\n    assert {e[\"outcome\"] for e in result[\"errors\"]} == {\"fp\", \"fn\"}\n    for request in client.requests:\n        assert set(request) == {\"question\", \"documents\"} and len(request[\"documents\"]) == 4\n        assert all(set(d)=={\"id\",\"text\"} for d in request[\"documents\"])\n\n@pytest.mark.parametrize(\"expected,predicted,p,r,f\",[\n    ({\"x\":False},{\"x\":False},None,None,None),\n    ({\"x\":True},{\"x\":False},None,0,0),\n    ({\"x\":False},{\"x\":True},0,None,0),\n    ({\"x\":True},{\"x\":True},1,1,1)])\ndef test_metric_edges(expected,predicted,p,r,f):\n    result = metrics(expected,predicted)\n    assert (result[\"precision\"],result[\"recall\"],result[\"f1\"]) == (p,r,f)\n\n@pytest.mark.parametrize(\"expected,predicted\",[({\"a\":True},{\"b\":True}),({\"a\":True},{\"a\":\"false\"})])\ndef test_bad_metrics(expected,predicted):\n    with pytest.raises(ValueError):\n        metrics(expected,predicted)\n\n@pytest.mark.parametrize(\"kind\",[\"duplicate\",\"missing\",\"string_boolean\",\"duplicate_key\"])\ndef test_invalid_gold(tmp_path,kind):\n    lines = GOLD.read_text().splitlines()\n    if kind==\"duplicate\": lines.append(lines[0])\n    if kind==\"missing\": lines.pop()\n    if kind==\"string_boolean\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": \"true\"')\n    if kind==\"duplicate_key\": lines[0]=lines[0].replace('\"relevant\": true','\"relevant\": true, \"relevant\": false')\n    path = tmp_path/\"bad.jsonl\"\n    path.write_text(\"\\n\".join(lines))\n    with pytest.raises(ValueError):\n        load_gold(path)\n\ndef test_prediction_alignment(tmp_path):\n    path = tmp_path/\"pred.jsonl\"\n    lines = PRED.read_text().splitlines()[::-1]\n    path.write_text(\"\\n\".join(lines))\n    assert load_predictions(path,set(DECISIONS)) == DECISIONS\n    path.write_text(\"\\n\".join(lines[:-1]))\n    with pytest.raises(ValueError):\n        load_predictions(path,set(DECISIONS))\n\ndef test_lexical_score():\n    assert lexical_score(\"What is a cache?\", \"A cache is fast.\") == 1\n    assert lexical_score(\"What is a cache?\", \"An index maps keys.\") == 0\n\n@pytest.mark.parametrize(\"threshold\",[0.4,0.65])\ndef test_lexical_reports(threshold):\n    report = evaluate(ROWS, Adapter(Settings(\"local\",\"lexical\"), LexicalClient(threshold),\"lexical\"))\n    assert report[\"complete\"] and report[\"valid_predictions\"] == 40\n    import re\n    from grader_benchmark.clients import STOP\n    def terms(t): return set(re.findall(\"[a-z0-9]+\",t.lower()))-STOP\n    expected = {r.id: len(terms(r.question)&terms(r.chunk))/max(len(terms(r.question)),1)>=threshold for r in ROWS}\n    assert {r[\"id\"]:r[\"predicted\"] for r in report[\"rows\"]} == expected\n    assert sum(report[\"metrics\"][k] for k in (\"tp\",\"fp\",\"fn\",\"tn\")) == 40\n    assert report[\"privacy\"]==\"local_only\" and report[\"mode\"]==\"lexical\"\n\n@pytest.mark.parametrize(\"reply\",[\"not-json\",'{\"grades\": []}'])\ndef test_invalid_decisions(reply):\n    class Broken:\n        def invoke(self,messages): return AIMessage(content=reply)\n    report = evaluate(ROWS,Adapter(Settings(\"local\",\"broken\"),Broken(),\"live\"))\n    assert report[\"invalid_predictions\"] == 40 and report[\"decision_coverage\"] == 0\n    assert not report[\"complete\"] and report[\"metrics\"][\"fn\"] == report[\"metrics\"][\"tn\"] == 20\n    assert report[\"validation_issues\"] > 0\n\ndef test_api_requires_consent(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"api\")\n    monkeypatch.setenv(\"API_MODEL\",\"test-only\")\n    monkeypatch.setenv(\"OPENAI_API_KEY\",\"test-only\")\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(False,None)\n    with pytest.raises(ValueError,match=\"non-private\"):\n        live_adapter(True,\"alternative\")\n\ndef test_live_sdk_wire(monkeypatch):\n    import httpx\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")\n    import grader_benchmark.clients as clients\n    original = clients.ChatOllama\n    calls = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        body = json.loads(request.content)\n        assert body[\"model\"]==\"alternate-test-model\"\n        p = json.loads(body[\"messages\"][-1][\"content\"].split(\"\\nINPUT_JSON\\n\",1)[1])\n        assert all(set(d)=={\"id\",\"text\"} for d in p[\"documents\"])\n        calls.append(p)\n        grades = [dict(id=d[\"id\"],relevant=DECISIONS[d[\"id\"]]) for d in p[\"documents\"]]\n        return httpx.Response(200,json={\"model\":body[\"model\"],\"message\":{\"role\":\"assistant\",\n            \"content\":json.dumps({\"grades\":grades})},\"done\":True})\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(clients,\"ChatOllama\",factory)\n    report = evaluate(ROWS,live_adapter(False,\"alternate-test-model\"))\n    assert report[\"complete\"] and report[\"model_calls\"]==len(calls)==10\n    assert report[\"model\"]==\"alternate-test-model\" and report[\"privacy\"]==\"local_only\"\n    assert report[\"metrics\"][\"tp\"]==15\n\ndef test_cli_isolation(capsys,monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"api\")\n    assert main([])==0\n    report=json.loads(capsys.readouterr().out)\n    assert report[\"mode\"]==\"fixture\" and report[\"privacy\"]==\"local_only\"\n    with pytest.raises(SystemExit) as exc:\n        main([\"--allow-api\"])\n    assert exc.value.code==2\n\ndef test_api_privacy_marker():\n    client = FixtureClient(DECISIONS)\n    report = evaluate(ROWS,Adapter(Settings(\"api\",\"mock-hosted\"),client,\"fixture\"))\n    assert report[\"backend\"]==\"api\" and report[\"privacy\"]==\"non_private_api\"\n    assert report[\"mode\"]==\"fixture\" and report[\"model_calls\"]==10\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:82",
      "kind": "setup",
      "title": "Inspect actual authored files",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "find src tests fixtures -type f \\( -name \"*.py\" -o -name \"*.jsonl\" \\) | sort",
      "output": "fixtures/gold.jsonl\nfixtures/predictions.jsonl\nsrc/grader_benchmark/__init__.py\nsrc/grader_benchmark/benchmark.py\nsrc/grader_benchmark/cli.py\nsrc/grader_benchmark/clients.py\nsrc/grader_benchmark/metrics.py\nsrc/grader_benchmark/schema.py\ntests/test_benchmark.py"
    },
    {
      "id": "step:83",
      "kind": "setup",
      "title": "Inspect the package definition",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"document-grader-benchmark\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"document-grader==0.1.0\", \"switchable-llm==0.1.0\", \"httpx[socks]==0.28.1\"]\n\n[tool.uv.sources]\ndocument-grader = {path = \"../../ai-d03-m04-batch-document-relevance-grader/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\n\n[project.scripts]\nbenchmark-grader = \"grader_benchmark.cli:main\"\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]"
    },
    {
      "id": "step:84",
      "kind": "setup",
      "title": "Resolve dependencies",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "uv lock --python 3.12",
      "output": "Observed: 53 packages resolved; uv.lock created."
    },
    {
      "id": "step:85",
      "kind": "setup",
      "title": "Install the locked dependencies",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Observed: 51 packages installed."
    },
    {
      "id": "step:86",
      "kind": "setup",
      "title": "Run the independent known confusion matrix",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "uv run --locked benchmark-grader --mode fixture",
      "output": "{\n  \"mode\": \"fixture\",\n  \"backend\": \"local\",\n  \"model\": \"scripted-fixture\",\n  \"privacy\": \"local_only\",\n  \"label_origin\": \"assistant_authored_provisional_human_review_pending\",\n  \"pair_count\": 40,\n  \"batches\": 10,\n  \"model_calls\": 10,\n  \"input_sha256\": \"de227a19d09e459d8d6a128d0df781f1782441445d09acd1b51b1ff48b56613c\",\n  \"valid_predictions\": 40,\n  \"invalid_predictions\": 0,\n  \"decision_coverage\": 1.0,\n  \"validation_issues\": 0,\n  \"complete\": true,\n  \"metrics\": {\n    \"tp\": 15,\n    \"fp\": 3,\n    \"fn\": 5,\n    \"tn\": 17,\n    \"precision\": 0.8333333333333334,\n    \"recall\": 0.75,\n    \"f1\": 0.7894736842105263,\n    \"accuracy\": 0.8\n  },\n  \"rows\": [\n    {\n      \"id\": \"P01\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P02\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P03\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P04\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P05\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P06\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P07\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P08\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P09\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P10\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P11\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P12\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P13\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P14\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P15\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P16\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P17\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P18\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P19\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P20\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P21\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P22\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P23\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P24\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P25\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P26\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P27\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P28\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P29\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P30\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P31\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P32\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P33\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P34\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P35\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P36\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P37\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P38\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P39\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P40\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    }\n  ],\n  \"errors\": [\n    {\n      \"id\": \"P04\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"What does a cache store in memory?\",\n      \"chunk\": \"A database index maps lookup keys to record locations.\",\n      \"reason\": \"Describes a different structure.\"\n    },\n    {\n      \"id\": \"P07\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does an embedding represent text?\",\n      \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\",\n      \"reason\": \"Equivalent semantic vector description.\"\n    },\n    {\n      \"id\": \"P15\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does a page reference identify the origin of a retrieved passage?\",\n      \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\",\n      \"reason\": \"Explains provenance carried with the passage.\"\n    },\n    {\n      \"id\": \"P16\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"How does a page reference identify the origin of a retrieved passage?\",\n      \"chunk\": \"A page reference can be displayed in a smaller font.\",\n      \"reason\": \"Formatting does not identify the source.\"\n    },\n    {\n      \"id\": \"P24\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How do backup copies help recover accidentally deleted data?\",\n      \"chunk\": \"A snapshot preserves an earlier version that can be reinstated after a loss.\",\n      \"reason\": \"Explains recovery using retained versions.\"\n    },\n    {\n      \"id\": \"P31\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"When may an agent send a query to web search?\",\n      \"chunk\": \"A web request requires explicit authorization and a query that passes the privacy gate.\",\n      \"reason\": \"States authorization and sanitization conditions.\"\n    },\n    {\n      \"id\": \"P39\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"What should a RAG usefulness judge evaluate?\",\n      \"chunk\": \"Grounding alone checks whether the facts are supported by the source.\",\n      \"reason\": \"Does not specify the usefulness criteria.\"\n    },\n    {\n      \"id\": \"P40\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"What should a RAG usefulness judge evaluate?\",\n      \"chunk\": \"An answer can be accurate but incomplete; usefulness requires answering what the person actually asked.\",\n      \"reason\": \"Explains completeness and original intent.\"\n    }\n  ]\n}"
    },
    {
      "id": "step:87",
      "kind": "setup",
      "title": "Measure actual local lexical baseline at threshold 0.4",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "uv run --locked benchmark-grader --mode lexical --threshold 0.4",
      "output": "{\n  \"mode\": \"lexical\",\n  \"backend\": \"local\",\n  \"model\": \"lexical-overlap:0.4\",\n  \"privacy\": \"local_only\",\n  \"label_origin\": \"assistant_authored_provisional_human_review_pending\",\n  \"pair_count\": 40,\n  \"batches\": 10,\n  \"model_calls\": 10,\n  \"input_sha256\": \"de227a19d09e459d8d6a128d0df781f1782441445d09acd1b51b1ff48b56613c\",\n  \"valid_predictions\": 40,\n  \"invalid_predictions\": 0,\n  \"decision_coverage\": 1.0,\n  \"validation_issues\": 0,\n  \"complete\": true,\n  \"metrics\": {\n    \"tp\": 6,\n    \"fp\": 5,\n    \"fn\": 14,\n    \"tn\": 15,\n    \"precision\": 0.5454545454545454,\n    \"recall\": 0.3,\n    \"f1\": 0.3870967741935484,\n    \"accuracy\": 0.525\n  },\n  \"rows\": [\n    {\n      \"id\": \"P01\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P02\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P03\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P04\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P05\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P06\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P07\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P08\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P09\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P10\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P11\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P12\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P13\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P14\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P15\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P16\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P17\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P18\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P19\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P20\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P21\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P22\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P23\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P24\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P25\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P26\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P27\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P28\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P29\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P30\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P31\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P32\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P33\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P34\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\"\n    },\n    {\n      \"id\": \"P35\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P36\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P37\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P38\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P39\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P40\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    }\n  ],\n  \"errors\": [\n    {\n      \"id\": \"P03\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"What does a cache store in memory?\",\n      \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\",\n      \"reason\": \"Paraphrases what is retained.\"\n    },\n    {\n      \"id\": \"P06\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does an embedding represent text?\",\n      \"chunk\": \"An embedding encodes a sentence as a numerical vector.\",\n      \"reason\": \"Direct numerical representation.\"\n    },\n    {\n      \"id\": \"P07\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does an embedding represent text?\",\n      \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\",\n      \"reason\": \"Equivalent semantic vector description.\"\n    },\n    {\n      \"id\": \"P09\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"Why must the query embedding use the same model as the index?\",\n      \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\",\n      \"reason\": \"Explains the comparable geometry.\"\n    },\n    {\n      \"id\": \"P11\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"Why must the query embedding use the same model as the index?\",\n      \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\",\n      \"reason\": \"Explains prevention of incompatible vector comparisons.\"\n    },\n    {\n      \"id\": \"P14\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does a page reference identify the origin of a retrieved passage?\",\n      \"chunk\": \"The citation records the source document filename and page number.\",\n      \"reason\": \"Identifies document and location.\"\n    },\n    {\n      \"id\": \"P15\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does a page reference identify the origin of a retrieved passage?\",\n      \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\",\n      \"reason\": \"Explains provenance carried with the passage.\"\n    },\n    {\n      \"id\": \"P18\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"How does vector search choose similar documents?\",\n      \"chunk\": \"Vector search can persist a collection on disk.\",\n      \"reason\": \"Storage is unrelated to ranking.\"\n    },\n    {\n      \"id\": \"P19\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does vector search choose similar documents?\",\n      \"chunk\": \"A nearest-neighbor lookup selects passages close to the request representation.\",\n      \"reason\": \"Paraphrases nearest-neighbor selection.\"\n    },\n    {\n      \"id\": \"P22\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How do backup copies help recover accidentally deleted data?\",\n      \"chunk\": \"Restore the deleted file from a previously saved copy.\",\n      \"reason\": \"Direct recovery procedure.\"\n    },\n    {\n      \"id\": \"P24\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How do backup copies help recover accidentally deleted data?\",\n      \"chunk\": \"A snapshot preserves an earlier version that can be reinstated after a loss.\",\n      \"reason\": \"Explains recovery using retained versions.\"\n    },\n    {\n      \"id\": \"P25\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"When should a factual RAG agent refuse to answer?\",\n      \"chunk\": \"Refuse when the retrieved passages do not contain sufficient evidence for the requested facts.\",\n      \"reason\": \"States the evidence condition.\"\n    },\n    {\n      \"id\": \"P26\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"When should a factual RAG agent refuse to answer?\",\n      \"chunk\": \"The factual RAG agent can run a route classifier before retrieving passages.\",\n      \"reason\": \"Routing alone does not define refusal.\"\n    },\n    {\n      \"id\": \"P27\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"When should a factual RAG agent refuse to answer?\",\n      \"chunk\": \"If the remaining sources cannot substantiate an answer, abstain rather than invent details.\",\n      \"reason\": \"Paraphrases evidence-based refusal.\"\n    },\n    {\n      \"id\": \"P28\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"When should a factual RAG agent refuse to answer?\",\n      \"chunk\": \"A RAG agent may explain how its index was built.\",\n      \"reason\": \"Describes possible subject matter, not refusal criteria.\"\n    },\n    {\n      \"id\": \"P30\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"When may an agent send a query to web search?\",\n      \"chunk\": \"A web search result may contain a title and URL.\",\n      \"reason\": \"Describes response fields.\"\n    },\n    {\n      \"id\": \"P34\",\n      \"expected\": false,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"fp\",\n      \"question\": \"How does a relevance grader differ from grounding?\",\n      \"chunk\": \"A relevance grader may receive four passages in one request.\",\n      \"reason\": \"Batching does not distinguish the concepts.\"\n    },\n    {\n      \"id\": \"P38\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"What should a RAG usefulness judge evaluate?\",\n      \"chunk\": \"It should check whether the answer directly satisfies the original task and covers its important requirements.\",\n      \"reason\": \"Defines usefulness by task fulfillment.\"\n    },\n    {\n      \"id\": \"P40\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"What should a RAG usefulness judge evaluate?\",\n      \"chunk\": \"An answer can be accurate but incomplete; usefulness requires answering what the person actually asked.\",\n      \"reason\": \"Explains completeness and original intent.\"\n    }\n  ]\n}"
    },
    {
      "id": "step:88",
      "kind": "setup",
      "title": "Compare the stricter local threshold 0.65",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "uv run --locked benchmark-grader --mode lexical --threshold 0.65",
      "output": "{\n  \"mode\": \"lexical\",\n  \"backend\": \"local\",\n  \"model\": \"lexical-overlap:0.65\",\n  \"privacy\": \"local_only\",\n  \"label_origin\": \"assistant_authored_provisional_human_review_pending\",\n  \"pair_count\": 40,\n  \"batches\": 10,\n  \"model_calls\": 10,\n  \"input_sha256\": \"de227a19d09e459d8d6a128d0df781f1782441445d09acd1b51b1ff48b56613c\",\n  \"valid_predictions\": 40,\n  \"invalid_predictions\": 0,\n  \"decision_coverage\": 1.0,\n  \"validation_issues\": 0,\n  \"complete\": true,\n  \"metrics\": {\n    \"tp\": 2,\n    \"fp\": 0,\n    \"fn\": 18,\n    \"tn\": 20,\n    \"precision\": 1.0,\n    \"recall\": 0.1,\n    \"f1\": 0.18181818181818182,\n    \"accuracy\": 0.55\n  },\n  \"rows\": [\n    {\n      \"id\": \"P01\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P02\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P03\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P04\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P05\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P06\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P07\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P08\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P09\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P10\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P11\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P12\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P13\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P14\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P15\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P16\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P17\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P18\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P19\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P20\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P21\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P22\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P23\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P24\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P25\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P26\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P27\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P28\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P29\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P30\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P31\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P32\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P33\",\n      \"expected\": true,\n      \"predicted\": true,\n      \"status\": \"accepted\",\n      \"outcome\": \"tp\"\n    },\n    {\n      \"id\": \"P34\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P35\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P36\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P37\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P38\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    },\n    {\n      \"id\": \"P39\",\n      \"expected\": false,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"tn\"\n    },\n    {\n      \"id\": \"P40\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\"\n    }\n  ],\n  \"errors\": [\n    {\n      \"id\": \"P03\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"What does a cache store in memory?\",\n      \"chunk\": \"An in-memory buffer retains recently requested values for faster subsequent reads.\",\n      \"reason\": \"Paraphrases what is retained.\"\n    },\n    {\n      \"id\": \"P06\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does an embedding represent text?\",\n      \"chunk\": \"An embedding encodes a sentence as a numerical vector.\",\n      \"reason\": \"Direct numerical representation.\"\n    },\n    {\n      \"id\": \"P07\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does an embedding represent text?\",\n      \"chunk\": \"An embedding represents meaning as coordinates in a high-dimensional space.\",\n      \"reason\": \"Equivalent semantic vector description.\"\n    },\n    {\n      \"id\": \"P09\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"Why must the query embedding use the same model as the index?\",\n      \"chunk\": \"Query and document embeddings must share a vector space so their distances are meaningful.\",\n      \"reason\": \"Explains the comparable geometry.\"\n    },\n    {\n      \"id\": \"P11\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"Why must the query embedding use the same model as the index?\",\n      \"chunk\": \"Indexes can record the model identifier and refuse mismatched query encoders.\",\n      \"reason\": \"Explains prevention of incompatible vector comparisons.\"\n    },\n    {\n      \"id\": \"P14\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does a page reference identify the origin of a retrieved passage?\",\n      \"chunk\": \"The citation records the source document filename and page number.\",\n      \"reason\": \"Identifies document and location.\"\n    },\n    {\n      \"id\": \"P15\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does a page reference identify the origin of a retrieved passage?\",\n      \"chunk\": \"Text extraction can preserve each passage's original document and physical page.\",\n      \"reason\": \"Explains provenance carried with the passage.\"\n    },\n    {\n      \"id\": \"P17\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does vector search choose similar documents?\",\n      \"chunk\": \"Vector search ranks candidate documents by cosine similarity to the query vector.\",\n      \"reason\": \"Describes similarity ranking.\"\n    },\n    {\n      \"id\": \"P19\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does vector search choose similar documents?\",\n      \"chunk\": \"A nearest-neighbor lookup selects passages close to the request representation.\",\n      \"reason\": \"Paraphrases nearest-neighbor selection.\"\n    },\n    {\n      \"id\": \"P22\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How do backup copies help recover accidentally deleted data?\",\n      \"chunk\": \"Restore the deleted file from a previously saved copy.\",\n      \"reason\": \"Direct recovery procedure.\"\n    },\n    {\n      \"id\": \"P24\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How do backup copies help recover accidentally deleted data?\",\n      \"chunk\": \"A snapshot preserves an earlier version that can be reinstated after a loss.\",\n      \"reason\": \"Explains recovery using retained versions.\"\n    },\n    {\n      \"id\": \"P25\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"When should a factual RAG agent refuse to answer?\",\n      \"chunk\": \"Refuse when the retrieved passages do not contain sufficient evidence for the requested facts.\",\n      \"reason\": \"States the evidence condition.\"\n    },\n    {\n      \"id\": \"P27\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"When should a factual RAG agent refuse to answer?\",\n      \"chunk\": \"If the remaining sources cannot substantiate an answer, abstain rather than invent details.\",\n      \"reason\": \"Paraphrases evidence-based refusal.\"\n    },\n    {\n      \"id\": \"P29\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"When may an agent send a query to web search?\",\n      \"chunk\": \"A web search recommendation is only a routing suggestion, not permission.\",\n      \"reason\": \"Clarifies the recommendation is insufficient.\"\n    },\n    {\n      \"id\": \"P31\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"When may an agent send a query to web search?\",\n      \"chunk\": \"A web request requires explicit authorization and a query that passes the privacy gate.\",\n      \"reason\": \"States authorization and sanitization conditions.\"\n    },\n    {\n      \"id\": \"P35\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"How does a relevance grader differ from grounding?\",\n      \"chunk\": \"Grounding compares the proposed assertion to source facts, while relevance filters candidate evidence before drafting.\",\n      \"reason\": \"Explains different objects of judgment.\"\n    },\n    {\n      \"id\": \"P38\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"What should a RAG usefulness judge evaluate?\",\n      \"chunk\": \"It should check whether the answer directly satisfies the original task and covers its important requirements.\",\n      \"reason\": \"Defines usefulness by task fulfillment.\"\n    },\n    {\n      \"id\": \"P40\",\n      \"expected\": true,\n      \"predicted\": false,\n      \"status\": \"accepted\",\n      \"outcome\": \"fn\",\n      \"question\": \"What should a RAG usefulness judge evaluate?\",\n      \"chunk\": \"An answer can be accurate but incomplete; usefulness requires answering what the person actually asked.\",\n      \"reason\": \"Explains completeness and original intent.\"\n    }\n  ]\n}"
    },
    {
      "id": "step:89",
      "kind": "setup",
      "title": "Run independent benchmark contract checks",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "21 passed (actual verified result; timing varies)."
    },
    {
      "id": "step:90",
      "kind": "setup",
      "title": "Check whether actual local inference is available",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "curl --max-time 2 http://127.0.0.1:11434/api/tags",
      "output": "Observed: connection refused. Ollama not available here."
    },
    {
      "id": "step:91",
      "kind": "setup",
      "title": "Run the default installed local model when available",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "uv run --locked benchmark-grader --mode live --local-model llama3.1:8b",
      "output": "Expected: model-dependent actual report, not executed here."
    },
    {
      "id": "step:92",
      "kind": "setup",
      "title": "Compare an alternate installed local model",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "uv run --locked benchmark-grader --mode live --local-model qwen2.5:7b",
      "output": "Expected: model-dependent actual report, not executed here."
    },
    {
      "id": "step:93",
      "kind": "result",
      "title": "Your finished document grader benchmark",
      "path": null,
      "blockId": null,
      "phase": "06 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:94",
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
      "from": "src/grader_benchmark/schema.py#block5",
      "to": "src/grader_benchmark/schema.py#block4",
      "evidence": "Reference loader uses the shared typed row reader."
    },
    {
      "from": "src/grader_benchmark/schema.py#block6",
      "to": "src/grader_benchmark/schema.py#block4",
      "evidence": "Fixture loader uses the same strict reader."
    },
    {
      "from": "src/grader_benchmark/schema.py#block5",
      "to": "src/grader_benchmark/schema.py#block2",
      "evidence": "Reference loader validates Pair schema."
    },
    {
      "from": "src/grader_benchmark/metrics.py#block2",
      "to": "src/grader_benchmark/metrics.py#block1",
      "evidence": "Derived metrics use all four confusion cells."
    },
    {
      "from": "src/grader_benchmark/benchmark.py#block3",
      "to": "src/grader_benchmark/benchmark.py#block2",
      "evidence": "Actual grader receives fixed grouped question and passages."
    },
    {
      "from": "src/grader_benchmark/benchmark.py#block4",
      "to": "src/grader_benchmark/metrics.py#block2",
      "evidence": "Aligned operational decisions enter the metric function."
    },
    {
      "from": "src/grader_benchmark/benchmark.py#block5",
      "to": "src/grader_benchmark/benchmark.py#block4",
      "evidence": "Wrong pairs include recorded outcomes."
    },
    {
      "from": "src/grader_benchmark/benchmark.py#block6",
      "to": "src/grader_benchmark/benchmark.py#block5",
      "evidence": "Report includes accepted decision count and error review."
    },
    {
      "from": "src/grader_benchmark/clients.py#block5",
      "to": "src/grader_benchmark/clients.py#block4",
      "evidence": "Client computes the exact overlap score."
    },
    {
      "from": "src/grader_benchmark/cli.py#block5",
      "to": "src/grader_benchmark/benchmark.py#block6",
      "evidence": "CLI executes evaluator and checks completeness."
    },
    {
      "from": "tests/test_benchmark.py#block3",
      "to": "src/grader_benchmark/metrics.py#block1",
      "evidence": "Independent expected matrix verifies the calculated cells."
    },
    {
      "from": "tests/test_benchmark.py#block4",
      "to": "src/grader_benchmark/benchmark.py#block3",
      "evidence": "Recorded actual requests prove model inputs omit gold."
    },
    {
      "from": "tests/test_benchmark.py#block11",
      "to": "src/grader_benchmark/benchmark.py#block6",
      "evidence": "Malformed response test checks operational fallback coverage."
    },
    {
      "from": "tests/test_benchmark.py#block12",
      "to": "src/grader_benchmark/clients.py#block6",
      "evidence": "Gate test prevents unauthorized API construction."
    },
    {
      "from": "tests/test_benchmark.py#block13",
      "to": "src/grader_benchmark/clients.py#block7",
      "evidence": "Intercepted real SDK verifies the fixed loopback endpoint."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": [],
  "legacyIdMap": {}
};
