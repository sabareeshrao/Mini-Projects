window.MINI_REPLAY_DATA = {
  "revision": "ai-d02-m01-document-corpus-1",
  "palette": {
    "Package foundations": "#65c9a8",
    "Freeze the document corpus": "#efb675",
    "Author reference questions": "#8aa9ef",
    "Validate corpus and evidence": "#d2a1e6",
    "Build the CLI and exercise the dataset": "#ffab86",
    "Automated benchmark tests": "#77c7b8",
    "Final output": "#ffab86",
    "Learning review": "#ffab86"
  },
  "descriptions": {
    "Package foundations": "Package foundations",
    "Freeze the document corpus": "Freeze the document corpus",
    "Author reference questions": "Author reference questions",
    "Validate corpus and evidence": "Validate corpus and evidence",
    "Build the CLI and exercise the dataset": "Build the CLI and exercise the dataset",
    "Automated benchmark tests": "Automated benchmark tests",
    "Final output": "Final output",
    "Learning review": "Learning review"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Corpus": "#83cbb3",
    "Dataset": "#8aa9ef",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Pinned package metadata",
    "Corpus": "Public PDF credits and identity",
    "Dataset": "Frozen reference records and synthetic fixtures",
    "Application": "Validation and command interface",
    "Testing": "Executable positive and negative checks"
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
          "name": "Declare the corpus validator runtime",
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
          "comment": "Declare the corpus validator runtime"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Configure the installed CLI and tests",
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
          "comment": "Configure the installed CLI and tests"
        }
      ]
    },
    "src/corpus_benchmark/__init__.py": {
      "primary": "Package foundations",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/corpus_benchmark/__init__.py#block1",
          "name": "Expose the benchmark package version",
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
          "comment": "Expose the benchmark package version"
        }
      ]
    },
    "data/SOURCES.md": {
      "primary": "Freeze the document corpus",
      "layer": "Corpus",
      "blocks": [
        {
          "id": "data/SOURCES.md#block1",
          "name": "Establish source and page conventions",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Freeze the document corpus",
          "kind": "config",
          "comment": "Establish source and page conventions"
        },
        {
          "id": "data/SOURCES.md#block2",
          "name": "Credit the first two source PDFs",
          "start": 4,
          "end": 7,
          "highlight": [
            [
              4,
              7
            ]
          ],
          "domain": "Freeze the document corpus",
          "kind": "config",
          "comment": "Credit the first two source PDFs"
        },
        {
          "id": "data/SOURCES.md#block3",
          "name": "Complete the public corpus selection",
          "start": 8,
          "end": 11,
          "highlight": [
            [
              8,
              11
            ]
          ],
          "domain": "Freeze the document corpus",
          "kind": "config",
          "comment": "Complete the public corpus selection"
        }
      ]
    },
    "data/download.sh": {
      "primary": "Freeze the document corpus",
      "layer": "Corpus",
      "blocks": [
        {
          "id": "data/download.sh#block1",
          "name": "Set up safe public PDF downloads",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Freeze the document corpus",
          "kind": "config",
          "comment": "Set up safe public PDF downloads"
        },
        {
          "id": "data/download.sh#block2",
          "name": "Download the three selected documents",
          "start": 4,
          "end": 6,
          "highlight": [
            [
              4,
              6
            ]
          ],
          "domain": "Freeze the document corpus",
          "kind": "config",
          "comment": "Download the three selected documents"
        }
      ]
    },
    "data/corpus.json": {
      "primary": "Freeze the document corpus",
      "layer": "Corpus",
      "blocks": [
        {
          "id": "data/corpus.json#block1",
          "name": "Pin the SP 800-30 manifest entry",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Freeze the document corpus",
          "kind": "config",
          "comment": "Pin the SP 800-30 manifest entry"
        },
        {
          "id": "data/corpus.json#block2",
          "name": "Pin the SP 800-37 manifest entry",
          "start": 8,
          "end": 13,
          "highlight": [
            [
              8,
              13
            ]
          ],
          "domain": "Freeze the document corpus",
          "kind": "config",
          "comment": "Pin the SP 800-37 manifest entry"
        },
        {
          "id": "data/corpus.json#block3",
          "name": "Pin the SP 800-39 manifest entry",
          "start": 14,
          "end": 20,
          "highlight": [
            [
              14,
              20
            ]
          ],
          "domain": "Freeze the document corpus",
          "kind": "config",
          "comment": "Pin the SP 800-39 manifest entry"
        }
      ]
    },
    "evals/qa.jsonl": {
      "primary": "Author reference questions",
      "layer": "Dataset",
      "blocks": [
        {
          "id": "evals/qa.jsonl#block1",
          "name": "Label the first single-page question",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Author reference questions",
          "kind": "config",
          "comment": "Label the first single-page question"
        },
        {
          "id": "evals/qa.jsonl#block2",
          "name": "Label preparation, factors and likelihood",
          "start": 2,
          "end": 4,
          "highlight": [
            [
              2,
              4
            ]
          ],
          "domain": "Author reference questions",
          "kind": "config",
          "comment": "Label preparation, factors and likelihood"
        },
        {
          "id": "evals/qa.jsonl#block3",
          "name": "Label assessment methods and decisions",
          "start": 5,
          "end": 8,
          "highlight": [
            [
              5,
              8
            ]
          ],
          "domain": "Author reference questions",
          "kind": "config",
          "comment": "Label assessment methods and decisions"
        },
        {
          "id": "evals/qa.jsonl#block4",
          "name": "Label privacy and audience questions",
          "start": 9,
          "end": 11,
          "highlight": [
            [
              9,
              11
            ]
          ],
          "domain": "Author reference questions",
          "kind": "config",
          "comment": "Label privacy and audience questions"
        },
        {
          "id": "evals/qa.jsonl#block5",
          "name": "Label RMF levels, controls and roles",
          "start": 12,
          "end": 14,
          "highlight": [
            [
              12,
              14
            ]
          ],
          "domain": "Author reference questions",
          "kind": "config",
          "comment": "Label RMF levels, controls and roles"
        },
        {
          "id": "evals/qa.jsonl#block6",
          "name": "Label organization-wide risk concepts",
          "start": 15,
          "end": 17,
          "highlight": [
            [
              15,
              17
            ]
          ],
          "domain": "Author reference questions",
          "kind": "config",
          "comment": "Label organization-wide risk concepts"
        },
        {
          "id": "evals/qa.jsonl#block7",
          "name": "Label tiers, processes and architecture",
          "start": 18,
          "end": 20,
          "highlight": [
            [
              18,
              20
            ]
          ],
          "domain": "Author reference questions",
          "kind": "config",
          "comment": "Label tiers, processes and architecture"
        },
        {
          "id": "evals/qa.jsonl#block8",
          "name": "Require two supporting pages",
          "start": 21,
          "end": 22,
          "highlight": [
            [
              21,
              22
            ]
          ],
          "domain": "Author reference questions",
          "kind": "config",
          "comment": "Require two supporting pages"
        },
        {
          "id": "evals/qa.jsonl#block9",
          "name": "Finish cross-document gold references",
          "start": 23,
          "end": 25,
          "highlight": [
            [
              23,
              25
            ]
          ],
          "domain": "Author reference questions",
          "kind": "config",
          "comment": "Finish cross-document gold references"
        },
        {
          "id": "evals/qa.jsonl#block10",
          "name": "Label absent organization-specific facts",
          "start": 26,
          "end": 28,
          "highlight": [
            [
              26,
              28
            ]
          ],
          "domain": "Author reference questions",
          "kind": "config",
          "comment": "Label absent organization-specific facts"
        },
        {
          "id": "evals/qa.jsonl#block11",
          "name": "Finish the unanswerable labels",
          "start": 29,
          "end": 30,
          "highlight": [
            [
              29,
              30
            ]
          ],
          "domain": "Author reference questions",
          "kind": "config",
          "comment": "Finish the unanswerable labels"
        }
      ]
    },
    "fixtures/corpus.json": {
      "primary": "Author reference questions",
      "layer": "Dataset",
      "blocks": [
        {
          "id": "fixtures/corpus.json#block1",
          "name": "Pin a tiny synthetic PDF fixture",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Author reference questions",
          "kind": "config",
          "comment": "Pin a tiny synthetic PDF fixture"
        }
      ]
    },
    "fixtures/qa.jsonl": {
      "primary": "Author reference questions",
      "layer": "Dataset",
      "blocks": [
        {
          "id": "fixtures/qa.jsonl#block1",
          "name": "Author all three fixture label types",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Author reference questions",
          "kind": "config",
          "comment": "Author all three fixture label types"
        }
      ]
    },
    "src/corpus_benchmark/validate.py": {
      "primary": "Validate corpus and evidence",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/corpus_benchmark/validate.py#block1",
          "name": "Import the local validation tools",
          "start": 1,
          "end": 6,
          "highlight": [
            [
              1,
              6
            ]
          ],
          "domain": "Validate corpus and evidence",
          "kind": "import",
          "comment": "Import the local validation tools"
        },
        {
          "id": "src/corpus_benchmark/validate.py#block2",
          "name": "Define expected counts and normalized text",
          "start": 8,
          "end": 13,
          "highlight": [
            [
              8,
              13
            ]
          ],
          "domain": "Validate corpus and evidence",
          "kind": "method",
          "comment": "Define expected counts and normalized text"
        },
        {
          "id": "src/corpus_benchmark/validate.py#block3",
          "name": "Load and bound document records",
          "start": 16,
          "end": 22,
          "highlight": [
            [
              16,
              22
            ]
          ],
          "domain": "Validate corpus and evidence",
          "kind": "method",
          "comment": "Load and bound document records"
        },
        {
          "id": "src/corpus_benchmark/validate.py#block4",
          "name": "Validate each document identity",
          "start": 23,
          "end": 28,
          "highlight": [
            [
              23,
              28
            ]
          ],
          "domain": "Validate corpus and evidence",
          "kind": "method",
          "comment": "Validate each document identity"
        },
        {
          "id": "src/corpus_benchmark/validate.py#block5",
          "name": "Check expected metadata and fingerprint",
          "start": 29,
          "end": 35,
          "highlight": [
            [
              29,
              35
            ]
          ],
          "domain": "Validate corpus and evidence",
          "kind": "method",
          "comment": "Check expected metadata and fingerprint"
        },
        {
          "id": "src/corpus_benchmark/validate.py#block6",
          "name": "Verify real PDF counts before accepting readers",
          "start": 36,
          "end": 43,
          "highlight": [
            [
              36,
              43
            ]
          ],
          "domain": "Validate corpus and evidence",
          "kind": "method",
          "comment": "Verify real PDF counts before accepting readers"
        },
        {
          "id": "src/corpus_benchmark/validate.py#block7",
          "name": "Require the correct evidence cardinality",
          "start": 46,
          "end": 52,
          "highlight": [
            [
              46,
              52
            ]
          ],
          "domain": "Validate corpus and evidence",
          "kind": "method",
          "comment": "Require the correct evidence cardinality"
        },
        {
          "id": "src/corpus_benchmark/validate.py#block8",
          "name": "Validate evidence file and page bounds",
          "start": 53,
          "end": 60,
          "highlight": [
            [
              53,
              60
            ]
          ],
          "domain": "Validate corpus and evidence",
          "kind": "method",
          "comment": "Validate evidence file and page bounds"
        },
        {
          "id": "src/corpus_benchmark/validate.py#block9",
          "name": "Check distinct pages and actual anchor text",
          "start": 61,
          "end": 68,
          "highlight": [
            [
              61,
              68
            ]
          ],
          "domain": "Validate corpus and evidence",
          "kind": "method",
          "comment": "Check distinct pages and actual anchor text"
        },
        {
          "id": "src/corpus_benchmark/validate.py#block10",
          "name": "Parse each JSON Lines question",
          "start": 71,
          "end": 78,
          "highlight": [
            [
              71,
              78
            ]
          ],
          "domain": "Validate corpus and evidence",
          "kind": "method",
          "comment": "Parse each JSON Lines question"
        },
        {
          "id": "src/corpus_benchmark/validate.py#block11",
          "name": "Enforce stable unique question identities",
          "start": 79,
          "end": 86,
          "highlight": [
            [
              79,
              86
            ]
          ],
          "domain": "Validate corpus and evidence",
          "kind": "method",
          "comment": "Enforce stable unique question identities"
        },
        {
          "id": "src/corpus_benchmark/validate.py#block12",
          "name": "Keep unanswerable evidence empty",
          "start": 87,
          "end": 90,
          "highlight": [
            [
              87,
              90
            ]
          ],
          "domain": "Validate corpus and evidence",
          "kind": "method",
          "comment": "Keep unanswerable evidence empty"
        },
        {
          "id": "src/corpus_benchmark/validate.py#block13",
          "name": "Validate answers and supporting pages",
          "start": 91,
          "end": 95,
          "highlight": [
            [
              91,
              95
            ]
          ],
          "domain": "Validate corpus and evidence",
          "kind": "method",
          "comment": "Validate answers and supporting pages"
        },
        {
          "id": "src/corpus_benchmark/validate.py#block14",
          "name": "Enforce the frozen label distribution",
          "start": 96,
          "end": 102,
          "highlight": [
            [
              96,
              102
            ]
          ],
          "domain": "Validate corpus and evidence",
          "kind": "method",
          "comment": "Enforce the frozen label distribution"
        }
      ]
    },
    "src/corpus_benchmark/cli.py": {
      "primary": "Build the CLI and exercise the dataset",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/corpus_benchmark/cli.py#block1",
          "name": "Import the CLI and benchmark contract",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Build the CLI and exercise the dataset",
          "kind": "import",
          "comment": "Import the CLI and benchmark contract"
        },
        {
          "id": "src/corpus_benchmark/cli.py#block2",
          "name": "Parse root and fixture options",
          "start": 10,
          "end": 15,
          "highlight": [
            [
              10,
              15
            ]
          ],
          "domain": "Build the CLI and exercise the dataset",
          "kind": "method",
          "comment": "Parse root and fixture options"
        },
        {
          "id": "src/corpus_benchmark/cli.py#block3",
          "name": "Choose fixture or full dataset paths",
          "start": 16,
          "end": 19,
          "highlight": [
            [
              16,
              19
            ]
          ],
          "domain": "Build the CLI and exercise the dataset",
          "kind": "method",
          "comment": "Choose fixture or full dataset paths"
        },
        {
          "id": "src/corpus_benchmark/cli.py#block4",
          "name": "Report controlled validation failures",
          "start": 20,
          "end": 25,
          "highlight": [
            [
              20,
              25
            ]
          ],
          "domain": "Build the CLI and exercise the dataset",
          "kind": "method",
          "comment": "Report controlled validation failures"
        },
        {
          "id": "src/corpus_benchmark/cli.py#block5",
          "name": "Report verified counts and success",
          "start": 26,
          "end": 34,
          "highlight": [
            [
              26,
              34
            ]
          ],
          "domain": "Build the CLI and exercise the dataset",
          "kind": "method",
          "comment": "Report verified counts and success"
        }
      ]
    },
    "tests/test_benchmark.py": {
      "primary": "Automated benchmark tests",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_benchmark.py#block1",
          "name": "Import pytest and locate fixture data",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Automated benchmark tests",
          "kind": "import",
          "comment": "Import pytest and locate fixture data"
        },
        {
          "id": "tests/test_benchmark.py#block2",
          "name": "Create isolated reader and row fixtures",
          "start": 11,
          "end": 18,
          "highlight": [
            [
              11,
              18
            ]
          ],
          "domain": "Automated benchmark tests",
          "kind": "method",
          "comment": "Create isolated reader and row fixtures"
        },
        {
          "id": "tests/test_benchmark.py#block3",
          "name": "Write mutated rows to temporary test files",
          "start": 21,
          "end": 24,
          "highlight": [
            [
              21,
              24
            ]
          ],
          "domain": "Automated benchmark tests",
          "kind": "method",
          "comment": "Write mutated rows to temporary test files"
        },
        {
          "id": "tests/test_benchmark.py#block4",
          "name": "Test valid fixture counts and PDF access",
          "start": 27,
          "end": 33,
          "highlight": [
            [
              27,
              33
            ]
          ],
          "domain": "Automated benchmark tests",
          "kind": "method",
          "comment": "Test valid fixture counts and PDF access"
        },
        {
          "id": "tests/test_benchmark.py#block5",
          "name": "Parameterize invalid evidence scenarios",
          "start": 36,
          "end": 42,
          "highlight": [
            [
              36,
              42
            ]
          ],
          "domain": "Automated benchmark tests",
          "kind": "method",
          "comment": "Parameterize invalid evidence scenarios"
        },
        {
          "id": "tests/test_benchmark.py#block6",
          "name": "Reject each invalid evidence case",
          "start": 43,
          "end": 46,
          "highlight": [
            [
              43,
              46
            ]
          ],
          "domain": "Automated benchmark tests",
          "kind": "method",
          "comment": "Reject each invalid evidence case"
        },
        {
          "id": "tests/test_benchmark.py#block7",
          "name": "Reject incomplete multi-page labels",
          "start": 49,
          "end": 52,
          "highlight": [
            [
              49,
              52
            ]
          ],
          "domain": "Automated benchmark tests",
          "kind": "method",
          "comment": "Reject incomplete multi-page labels"
        },
        {
          "id": "tests/test_benchmark.py#block8",
          "name": "Reject duplicate supporting pages",
          "start": 55,
          "end": 58,
          "highlight": [
            [
              55,
              58
            ]
          ],
          "domain": "Automated benchmark tests",
          "kind": "method",
          "comment": "Reject duplicate supporting pages"
        },
        {
          "id": "tests/test_benchmark.py#block9",
          "name": "Reject invented evidence for absent facts",
          "start": 61,
          "end": 64,
          "highlight": [
            [
              61,
              64
            ]
          ],
          "domain": "Automated benchmark tests",
          "kind": "method",
          "comment": "Reject invented evidence for absent facts"
        },
        {
          "id": "tests/test_benchmark.py#block10",
          "name": "Reject invented answers for absent facts",
          "start": 67,
          "end": 70,
          "highlight": [
            [
              67,
              70
            ]
          ],
          "domain": "Automated benchmark tests",
          "kind": "method",
          "comment": "Reject invented answers for absent facts"
        },
        {
          "id": "tests/test_benchmark.py#block11",
          "name": "Reject duplicate benchmark IDs",
          "start": 73,
          "end": 76,
          "highlight": [
            [
              73,
              76
            ]
          ],
          "domain": "Automated benchmark tests",
          "kind": "method",
          "comment": "Reject duplicate benchmark IDs"
        },
        {
          "id": "tests/test_benchmark.py#block12",
          "name": "Reject the wrong label distribution",
          "start": 79,
          "end": 82,
          "highlight": [
            [
              79,
              82
            ]
          ],
          "domain": "Automated benchmark tests",
          "kind": "method",
          "comment": "Reject the wrong label distribution"
        },
        {
          "id": "tests/test_benchmark.py#block13",
          "name": "Report malformed JSON with its row number",
          "start": 84,
          "end": 88,
          "highlight": [
            [
              84,
              88
            ]
          ],
          "domain": "Automated benchmark tests",
          "kind": "method",
          "comment": "Report malformed JSON with its row number"
        },
        {
          "id": "tests/test_benchmark.py#block14",
          "name": "Reject changed PDF bytes",
          "start": 91,
          "end": 97,
          "highlight": [
            [
              91,
              97
            ]
          ],
          "domain": "Automated benchmark tests",
          "kind": "method",
          "comment": "Reject changed PDF bytes"
        },
        {
          "id": "tests/test_benchmark.py#block15",
          "name": "Reject incorrect manifest page counts",
          "start": 100,
          "end": 106,
          "highlight": [
            [
              100,
              106
            ]
          ],
          "domain": "Automated benchmark tests",
          "kind": "method",
          "comment": "Reject incorrect manifest page counts"
        },
        {
          "id": "tests/test_benchmark.py#block16",
          "name": "Prevent fixture misuse as the full corpus",
          "start": 109,
          "end": 111,
          "highlight": [
            [
              109,
              111
            ]
          ],
          "domain": "Automated benchmark tests",
          "kind": "method",
          "comment": "Prevent fixture misuse as the full corpus"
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
        "src/corpus_benchmark/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Freeze the document corpus",
      "ids": [
        "data/SOURCES.md#block1",
        "data/SOURCES.md#block2",
        "data/SOURCES.md#block3",
        "data/download.sh#block1",
        "data/download.sh#block2",
        "data/corpus.json#block1",
        "data/corpus.json#block2",
        "data/corpus.json#block3"
      ]
    },
    {
      "name": "03 · Author reference questions",
      "ids": [
        "evals/qa.jsonl#block1",
        "evals/qa.jsonl#block2",
        "evals/qa.jsonl#block3",
        "evals/qa.jsonl#block4",
        "evals/qa.jsonl#block5",
        "evals/qa.jsonl#block6",
        "evals/qa.jsonl#block7",
        "evals/qa.jsonl#block8",
        "evals/qa.jsonl#block9",
        "evals/qa.jsonl#block10",
        "evals/qa.jsonl#block11",
        "fixtures/corpus.json#block1",
        "fixtures/qa.jsonl#block1"
      ]
    },
    {
      "name": "04 · Validate corpus and evidence",
      "ids": [
        "src/corpus_benchmark/validate.py#block1",
        "src/corpus_benchmark/validate.py#block2",
        "src/corpus_benchmark/validate.py#block3",
        "src/corpus_benchmark/validate.py#block4",
        "src/corpus_benchmark/validate.py#block5",
        "src/corpus_benchmark/validate.py#block6",
        "src/corpus_benchmark/validate.py#block7",
        "src/corpus_benchmark/validate.py#block8",
        "src/corpus_benchmark/validate.py#block9",
        "src/corpus_benchmark/validate.py#block10",
        "src/corpus_benchmark/validate.py#block11",
        "src/corpus_benchmark/validate.py#block12",
        "src/corpus_benchmark/validate.py#block13",
        "src/corpus_benchmark/validate.py#block14"
      ]
    },
    {
      "name": "05 · Build the CLI and exercise the dataset",
      "ids": [
        "src/corpus_benchmark/cli.py#block1",
        "src/corpus_benchmark/cli.py#block2",
        "src/corpus_benchmark/cli.py#block3",
        "src/corpus_benchmark/cli.py#block4",
        "src/corpus_benchmark/cli.py#block5"
      ]
    },
    {
      "name": "06 · Automated benchmark tests",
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
        "tests/test_benchmark.py#block16"
      ]
    },
    {
      "name": "07 · Final output",
      "ids": []
    },
    {
      "name": "08 · Learning review",
      "ids": []
    }
  ],
  "sections": [
    [
      "Build and run",
      [
        "Package foundations",
        "Freeze the document corpus",
        "Author reference questions",
        "Validate corpus and evidence",
        "Build the CLI and exercise the dataset"
      ]
    ],
    [
      "Verify",
      [
        "Automated benchmark tests"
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
      "title": "Create the benchmark directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p ai-d02-m01-document-corpus",
      "output": "Expected: directory created."
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the project directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "cd ai-d02-m01-document-corpus",
      "output": "Expected: now in the benchmark directory."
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
      "output": "Expected: Python 3.12.16 (or another 3.12 release)."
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
      "output": "Expected: uv 0.13.15."
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Create src/corpus_benchmark directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p src/corpus_benchmark",
      "output": "Expected: src/corpus_benchmark created."
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create data directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p data",
      "output": "Expected: data created."
    },
    {
      "id": "step:8",
      "kind": "setup",
      "title": "Create evals directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p evals",
      "output": "Expected: evals created."
    },
    {
      "id": "step:9",
      "kind": "setup",
      "title": "Create fixtures directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p fixtures",
      "output": "Expected: fixtures created."
    },
    {
      "id": "step:10",
      "kind": "setup",
      "title": "Create tests directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p tests",
      "output": "Expected: tests created."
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
      "id": "step:12",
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
      "id": "step:13",
      "kind": "block",
      "title": "Declare the corpus validator runtime",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"corpus-benchmark\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"pypdf==6.21.4\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:14",
      "kind": "block",
      "title": "Configure the installed CLI and tests",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"corpus-benchmark\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"pypdf==6.21.4\"]\n\n[project.scripts]\ncorpus-benchmark = \"corpus_benchmark.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/corpus_benchmark/__init__.py",
      "kind": "file",
      "title": "Create src/corpus_benchmark/__init__.py",
      "path": "src/corpus_benchmark/__init__.py",
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": "",
      "command": "touch src/corpus_benchmark/__init__.py",
      "output": "Expected: empty src/corpus_benchmark/__init__.py created."
    },
    {
      "id": "step:16",
      "kind": "block",
      "title": "Expose the benchmark package version",
      "path": "src/corpus_benchmark/__init__.py",
      "blockId": "src/corpus_benchmark/__init__.py#block1",
      "phase": "01 · Package foundations",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:data/SOURCES.md",
      "kind": "file",
      "title": "Create data/SOURCES.md",
      "path": "data/SOURCES.md",
      "blockId": null,
      "phase": "02 · Freeze the document corpus",
      "snapshot": "",
      "command": "touch data/SOURCES.md",
      "output": "Expected: empty data/SOURCES.md created."
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Establish source and page conventions",
      "path": "data/SOURCES.md",
      "blockId": "data/SOURCES.md#block1",
      "phase": "02 · Freeze the document corpus",
      "snapshot": "# Frozen corpus — NIST information-security risk management\nAll three PDFs are publicly available NIST publications.\nUse the exact editions below; the physical PDF page number is one-based.\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Credit the first two source PDFs",
      "path": "data/SOURCES.md",
      "blockId": "data/SOURCES.md#block2",
      "phase": "02 · Freeze the document corpus",
      "snapshot": "# Frozen corpus — NIST information-security risk management\nAll three PDFs are publicly available NIST publications.\nUse the exact editions below; the physical PDF page number is one-based.\n- nist-800-30r1.pdf — Guide for Conducting Risk Assessments (September 2012), 95 pages.\n  https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-30r1.pdf\n- nist-800-37r2.pdf — Risk Management Framework for Information Systems and Organizations (December 2018), 183 pages.\n  https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Complete the public corpus selection",
      "path": "data/SOURCES.md",
      "blockId": "data/SOURCES.md#block3",
      "phase": "02 · Freeze the document corpus",
      "snapshot": "# Frozen corpus — NIST information-security risk management\nAll three PDFs are publicly available NIST publications.\nUse the exact editions below; the physical PDF page number is one-based.\n- nist-800-30r1.pdf — Guide for Conducting Risk Assessments (September 2012), 95 pages.\n  https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-30r1.pdf\n- nist-800-37r2.pdf — Risk Management Framework for Information Systems and Organizations (December 2018), 183 pages.\n  https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf\n- nist-800-39.pdf — Managing Information Security Risk (March 2011), 88 pages.\n  https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-39.pdf\nTotal: 366 PDF pages. The manifest pins the downloaded PDF bytes with SHA-256.\nThe corpus is a historical benchmark, not advice on current compliance requirements.\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:data/download.sh",
      "kind": "file",
      "title": "Create data/download.sh",
      "path": "data/download.sh",
      "blockId": null,
      "phase": "02 · Freeze the document corpus",
      "snapshot": "",
      "command": "touch data/download.sh",
      "output": "Expected: empty data/download.sh created."
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Set up safe public PDF downloads",
      "path": "data/download.sh",
      "blockId": "data/download.sh#block1",
      "phase": "02 · Freeze the document corpus",
      "snapshot": "#!/usr/bin/env bash\nset -euo pipefail\nmkdir -p data/pdfs\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Download the three selected documents",
      "path": "data/download.sh",
      "blockId": "data/download.sh#block2",
      "phase": "02 · Freeze the document corpus",
      "snapshot": "#!/usr/bin/env bash\nset -euo pipefail\nmkdir -p data/pdfs\ncurl -fL 'https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-30r1.pdf' -o data/pdfs/nist-800-30r1.pdf\ncurl -fL 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf' -o data/pdfs/nist-800-37r2.pdf\ncurl -fL 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-39.pdf' -o data/pdfs/nist-800-39.pdf\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "setup",
      "title": "Fetch the frozen corpus",
      "path": null,
      "blockId": null,
      "phase": "02 · Freeze the document corpus",
      "snapshot": null,
      "command": "bash data/download.sh",
      "output": "Expected: three PDF downloads complete."
    },
    {
      "id": "step:25",
      "kind": "setup",
      "title": "Inspect the downloaded PDFs",
      "path": null,
      "blockId": null,
      "phase": "02 · Freeze the document corpus",
      "snapshot": null,
      "command": "ls -lh data/pdfs",
      "output": "Expected: nist-800-30r1.pdf, nist-800-37r2.pdf, nist-800-39.pdf."
    },
    {
      "id": "step:26",
      "kind": "setup",
      "title": "Fingerprint all three raw files",
      "path": null,
      "blockId": null,
      "phase": "02 · Freeze the document corpus",
      "snapshot": null,
      "command": "sha256sum data/pdfs/*.pdf",
      "output": "Expected: hashes match data/corpus.json (after the next edits)."
    },
    {
      "id": "file:data/corpus.json",
      "kind": "file",
      "title": "Create data/corpus.json",
      "path": "data/corpus.json",
      "blockId": null,
      "phase": "02 · Freeze the document corpus",
      "snapshot": "",
      "command": "touch data/corpus.json",
      "output": "Expected: empty data/corpus.json created."
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Pin the SP 800-30 manifest entry",
      "path": "data/corpus.json",
      "blockId": "data/corpus.json#block1",
      "phase": "02 · Freeze the document corpus",
      "snapshot": "[\n  {\n    \"file\": \"nist-800-30r1.pdf\",\n    \"pages\": 95,\n    \"sha256\": \"f214087f0bdb35932a28c16eb93932a33c67a6edfb5e6f1638866bd201c98e04\",\n    \"url\": \"https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-30r1.pdf\"\n  },\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Pin the SP 800-37 manifest entry",
      "path": "data/corpus.json",
      "blockId": "data/corpus.json#block2",
      "phase": "02 · Freeze the document corpus",
      "snapshot": "[\n  {\n    \"file\": \"nist-800-30r1.pdf\",\n    \"pages\": 95,\n    \"sha256\": \"f214087f0bdb35932a28c16eb93932a33c67a6edfb5e6f1638866bd201c98e04\",\n    \"url\": \"https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-30r1.pdf\"\n  },\n  {\n    \"file\": \"nist-800-37r2.pdf\",\n    \"pages\": 183,\n    \"sha256\": \"4f75e1136bb905a654f1bcd9eefefb4108f47597276ee5eec0688f6d96f6a01d\",\n    \"url\": \"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf\"\n  },\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Pin the SP 800-39 manifest entry",
      "path": "data/corpus.json",
      "blockId": "data/corpus.json#block3",
      "phase": "02 · Freeze the document corpus",
      "snapshot": "[\n  {\n    \"file\": \"nist-800-30r1.pdf\",\n    \"pages\": 95,\n    \"sha256\": \"f214087f0bdb35932a28c16eb93932a33c67a6edfb5e6f1638866bd201c98e04\",\n    \"url\": \"https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-30r1.pdf\"\n  },\n  {\n    \"file\": \"nist-800-37r2.pdf\",\n    \"pages\": 183,\n    \"sha256\": \"4f75e1136bb905a654f1bcd9eefefb4108f47597276ee5eec0688f6d96f6a01d\",\n    \"url\": \"https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf\"\n  },\n  {\n    \"file\": \"nist-800-39.pdf\",\n    \"pages\": 88,\n    \"sha256\": \"cf680760d171fc590396c1d98eef184af96efa971ef9880830cd2912ea1a54a8\",\n    \"url\": \"https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-39.pdf\"\n  }\n]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "setup",
      "title": "Inspect the source manifest",
      "path": null,
      "blockId": null,
      "phase": "02 · Freeze the document corpus",
      "snapshot": null,
      "command": "cat data/corpus.json",
      "output": "Expected: three source objects with file, pages, sha256 and url."
    },
    {
      "id": "file:evals/qa.jsonl",
      "kind": "file",
      "title": "Create evals/qa.jsonl",
      "path": "evals/qa.jsonl",
      "blockId": null,
      "phase": "03 · Author reference questions",
      "snapshot": "",
      "command": "touch evals/qa.jsonl",
      "output": "Expected: empty evals/qa.jsonl created."
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Label the first single-page question",
      "path": "evals/qa.jsonl",
      "blockId": "evals/qa.jsonl#block1",
      "phase": "03 · Author reference questions",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Label preparation, factors and likelihood",
      "path": "evals/qa.jsonl",
      "blockId": "evals/qa.jsonl#block2",
      "phase": "03 · Author reference questions",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"What is the goal of the preparation step in SP 800-30?\", \"reference_answer\": \"To establish the context in which the assessment will be performed.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What five common factors are inputs in the SP 800-30 risk model discussion?\", \"reference_answer\": \"Threat, vulnerability, impact, likelihood and predisposing condition.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 17, \"anchor\": \"Typical risk factors include threat\"}]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"How does SP 800-30 combine two likelihood judgments into overall likelihood?\", \"reference_answer\": \"Combine the chance that the event starts or occurs with the chance it causes adverse impact.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 20, \"anchor\": \"combination of likelihood of initiation/occurrence\"}]}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Label assessment methods and decisions",
      "path": "evals/qa.jsonl",
      "blockId": "evals/qa.jsonl#block3",
      "phase": "03 · Author reference questions",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"What is the goal of the preparation step in SP 800-30?\", \"reference_answer\": \"To establish the context in which the assessment will be performed.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What five common factors are inputs in the SP 800-30 risk model discussion?\", \"reference_answer\": \"Threat, vulnerability, impact, likelihood and predisposing condition.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 17, \"anchor\": \"Typical risk factors include threat\"}]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"How does SP 800-30 combine two likelihood judgments into overall likelihood?\", \"reference_answer\": \"Combine the chance that the event starts or occurs with the chance it causes adverse impact.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 20, \"anchor\": \"combination of likelihood of initiation/occurrence\"}]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"Why would an organization aggregate lower-level information security risks?\", \"reference_answer\": \"To combine individual risks into a higher-level view and manage assessment scope across dependent systems and processes.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"What three broad assessment scales does SP 800-30 distinguish?\", \"reference_answer\": \"Quantitative, qualitative, and semi-quantitative approaches.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"qualitatively, or semi-quantitatively\"}]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What is the starting point of an asset/impact-oriented assessment?\", \"reference_answer\": \"Impacts or consequences of concern and important assets.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"starts with the identification of impacts\"}]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What kind of activity does SP 800-30 say supplies executives with information for choosing responses?\", \"reference_answer\": \"Risk assessments conducted across the three organizational tiers.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 11, \"anchor\": \"providing senior leaders/executives\"}]}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Label privacy and audience questions",
      "path": "evals/qa.jsonl",
      "blockId": "evals/qa.jsonl#block4",
      "phase": "03 · Author reference questions",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"What is the goal of the preparation step in SP 800-30?\", \"reference_answer\": \"To establish the context in which the assessment will be performed.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What five common factors are inputs in the SP 800-30 risk model discussion?\", \"reference_answer\": \"Threat, vulnerability, impact, likelihood and predisposing condition.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 17, \"anchor\": \"Typical risk factors include threat\"}]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"How does SP 800-30 combine two likelihood judgments into overall likelihood?\", \"reference_answer\": \"Combine the chance that the event starts or occurs with the chance it causes adverse impact.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 20, \"anchor\": \"combination of likelihood of initiation/occurrence\"}]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"Why would an organization aggregate lower-level information security risks?\", \"reference_answer\": \"To combine individual risks into a higher-level view and manage assessment scope across dependent systems and processes.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"What three broad assessment scales does SP 800-30 distinguish?\", \"reference_answer\": \"Quantitative, qualitative, and semi-quantitative approaches.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"qualitatively, or semi-quantitatively\"}]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What is the starting point of an asset/impact-oriented assessment?\", \"reference_answer\": \"Impacts or consequences of concern and important assets.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"starts with the identification of impacts\"}]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What kind of activity does SP 800-30 say supplies executives with information for choosing responses?\", \"reference_answer\": \"Risk assessments conducted across the three organizational tiers.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 11, \"anchor\": \"providing senior leaders/executives\"}]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What kinds of collaboration does SP 800-37 recommend for security and privacy teams?\", \"reference_answer\": \"Coordinate plans, assessments, and plans of action and milestones to reduce duplicate work.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 17, \"anchor\": \"plans, assessments, and plans of action and milestones\"}]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"Which information properties and individual interest does the RMF introduction emphasize protecting?\", \"reference_answer\": \"Confidentiality, integrity and availability of information, plus individual privacy.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"Which nonfederal sectors are encouraged to use the SP 800-37 guidance where appropriate?\", \"reference_answer\": \"State, local, and tribal governments and private-sector organizations.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 23, \"anchor\": \"State, local, and tribal governments\"}]}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Label RMF levels, controls and roles",
      "path": "evals/qa.jsonl",
      "blockId": "evals/qa.jsonl#block5",
      "phase": "03 · Author reference questions",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"What is the goal of the preparation step in SP 800-30?\", \"reference_answer\": \"To establish the context in which the assessment will be performed.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What five common factors are inputs in the SP 800-30 risk model discussion?\", \"reference_answer\": \"Threat, vulnerability, impact, likelihood and predisposing condition.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 17, \"anchor\": \"Typical risk factors include threat\"}]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"How does SP 800-30 combine two likelihood judgments into overall likelihood?\", \"reference_answer\": \"Combine the chance that the event starts or occurs with the chance it causes adverse impact.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 20, \"anchor\": \"combination of likelihood of initiation/occurrence\"}]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"Why would an organization aggregate lower-level information security risks?\", \"reference_answer\": \"To combine individual risks into a higher-level view and manage assessment scope across dependent systems and processes.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"What three broad assessment scales does SP 800-30 distinguish?\", \"reference_answer\": \"Quantitative, qualitative, and semi-quantitative approaches.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"qualitatively, or semi-quantitatively\"}]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What is the starting point of an asset/impact-oriented assessment?\", \"reference_answer\": \"Impacts or consequences of concern and important assets.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"starts with the identification of impacts\"}]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What kind of activity does SP 800-30 say supplies executives with information for choosing responses?\", \"reference_answer\": \"Risk assessments conducted across the three organizational tiers.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 11, \"anchor\": \"providing senior leaders/executives\"}]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What kinds of collaboration does SP 800-37 recommend for security and privacy teams?\", \"reference_answer\": \"Coordinate plans, assessments, and plans of action and milestones to reduce duplicate work.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 17, \"anchor\": \"plans, assessments, and plans of action and milestones\"}]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"Which information properties and individual interest does the RMF introduction emphasize protecting?\", \"reference_answer\": \"Confidentiality, integrity and availability of information, plus individual privacy.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"Which nonfederal sectors are encouraged to use the SP 800-37 guidance where appropriate?\", \"reference_answer\": \"State, local, and tribal governments and private-sector organizations.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 23, \"anchor\": \"State, local, and tribal governments\"}]}\n{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"How does information flow across the three levels in SP 800-37's organization-wide approach?\", \"reference_answer\": \"Through reporting and communication in both directions.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 25, \"anchor\": \"bi-directional information flows\"}]}\n{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"Which three control designations does SP 800-37 identify?\", \"reference_answer\": \"System-specific, hybrid, and common (inherited).\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 27, \"anchor\": \"system-specific, hybrid, or common\"}]}\n{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What does task P-1 expect organizations to do?\", \"reference_answer\": \"Identify people and assign key roles for performing the RMF.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Label organization-wide risk concepts",
      "path": "evals/qa.jsonl",
      "blockId": "evals/qa.jsonl#block6",
      "phase": "03 · Author reference questions",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"What is the goal of the preparation step in SP 800-30?\", \"reference_answer\": \"To establish the context in which the assessment will be performed.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What five common factors are inputs in the SP 800-30 risk model discussion?\", \"reference_answer\": \"Threat, vulnerability, impact, likelihood and predisposing condition.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 17, \"anchor\": \"Typical risk factors include threat\"}]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"How does SP 800-30 combine two likelihood judgments into overall likelihood?\", \"reference_answer\": \"Combine the chance that the event starts or occurs with the chance it causes adverse impact.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 20, \"anchor\": \"combination of likelihood of initiation/occurrence\"}]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"Why would an organization aggregate lower-level information security risks?\", \"reference_answer\": \"To combine individual risks into a higher-level view and manage assessment scope across dependent systems and processes.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"What three broad assessment scales does SP 800-30 distinguish?\", \"reference_answer\": \"Quantitative, qualitative, and semi-quantitative approaches.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"qualitatively, or semi-quantitatively\"}]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What is the starting point of an asset/impact-oriented assessment?\", \"reference_answer\": \"Impacts or consequences of concern and important assets.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"starts with the identification of impacts\"}]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What kind of activity does SP 800-30 say supplies executives with information for choosing responses?\", \"reference_answer\": \"Risk assessments conducted across the three organizational tiers.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 11, \"anchor\": \"providing senior leaders/executives\"}]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What kinds of collaboration does SP 800-37 recommend for security and privacy teams?\", \"reference_answer\": \"Coordinate plans, assessments, and plans of action and milestones to reduce duplicate work.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 17, \"anchor\": \"plans, assessments, and plans of action and milestones\"}]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"Which information properties and individual interest does the RMF introduction emphasize protecting?\", \"reference_answer\": \"Confidentiality, integrity and availability of information, plus individual privacy.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"Which nonfederal sectors are encouraged to use the SP 800-37 guidance where appropriate?\", \"reference_answer\": \"State, local, and tribal governments and private-sector organizations.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 23, \"anchor\": \"State, local, and tribal governments\"}]}\n{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"How does information flow across the three levels in SP 800-37's organization-wide approach?\", \"reference_answer\": \"Through reporting and communication in both directions.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 25, \"anchor\": \"bi-directional information flows\"}]}\n{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"Which three control designations does SP 800-37 identify?\", \"reference_answer\": \"System-specific, hybrid, and common (inherited).\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 27, \"anchor\": \"system-specific, hybrid, or common\"}]}\n{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What does task P-1 expect organizations to do?\", \"reference_answer\": \"Identify people and assign key roles for performing the RMF.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}\n{\"id\": \"Q15\", \"kind\": \"single\", \"question\": \"What is SP 800-39's principal purpose?\", \"reference_answer\": \"Guide an integrated organization-wide program to manage information-security risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 12, \"anchor\": \"integrated, organization-wide program\"}]}\n{\"id\": \"Q16\", \"kind\": \"single\", \"question\": \"What four high-level risk management components are identified in SP 800-39?\", \"reference_answer\": \"Frame, assess, respond to, and monitor risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 15, \"anchor\": \"frame risk\"}]}\n{\"id\": \"Q17\", \"kind\": \"single\", \"question\": \"What two quantities describe the result of risk assessment in SP 800-39?\", \"reference_answer\": \"The magnitude of harm and likelihood that harm occurs.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 16, \"anchor\": \"degree of harm and likelihood of harm occurring\"}]}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Label tiers, processes and architecture",
      "path": "evals/qa.jsonl",
      "blockId": "evals/qa.jsonl#block7",
      "phase": "03 · Author reference questions",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"What is the goal of the preparation step in SP 800-30?\", \"reference_answer\": \"To establish the context in which the assessment will be performed.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What five common factors are inputs in the SP 800-30 risk model discussion?\", \"reference_answer\": \"Threat, vulnerability, impact, likelihood and predisposing condition.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 17, \"anchor\": \"Typical risk factors include threat\"}]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"How does SP 800-30 combine two likelihood judgments into overall likelihood?\", \"reference_answer\": \"Combine the chance that the event starts or occurs with the chance it causes adverse impact.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 20, \"anchor\": \"combination of likelihood of initiation/occurrence\"}]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"Why would an organization aggregate lower-level information security risks?\", \"reference_answer\": \"To combine individual risks into a higher-level view and manage assessment scope across dependent systems and processes.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"What three broad assessment scales does SP 800-30 distinguish?\", \"reference_answer\": \"Quantitative, qualitative, and semi-quantitative approaches.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"qualitatively, or semi-quantitatively\"}]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What is the starting point of an asset/impact-oriented assessment?\", \"reference_answer\": \"Impacts or consequences of concern and important assets.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"starts with the identification of impacts\"}]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What kind of activity does SP 800-30 say supplies executives with information for choosing responses?\", \"reference_answer\": \"Risk assessments conducted across the three organizational tiers.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 11, \"anchor\": \"providing senior leaders/executives\"}]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What kinds of collaboration does SP 800-37 recommend for security and privacy teams?\", \"reference_answer\": \"Coordinate plans, assessments, and plans of action and milestones to reduce duplicate work.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 17, \"anchor\": \"plans, assessments, and plans of action and milestones\"}]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"Which information properties and individual interest does the RMF introduction emphasize protecting?\", \"reference_answer\": \"Confidentiality, integrity and availability of information, plus individual privacy.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"Which nonfederal sectors are encouraged to use the SP 800-37 guidance where appropriate?\", \"reference_answer\": \"State, local, and tribal governments and private-sector organizations.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 23, \"anchor\": \"State, local, and tribal governments\"}]}\n{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"How does information flow across the three levels in SP 800-37's organization-wide approach?\", \"reference_answer\": \"Through reporting and communication in both directions.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 25, \"anchor\": \"bi-directional information flows\"}]}\n{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"Which three control designations does SP 800-37 identify?\", \"reference_answer\": \"System-specific, hybrid, and common (inherited).\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 27, \"anchor\": \"system-specific, hybrid, or common\"}]}\n{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What does task P-1 expect organizations to do?\", \"reference_answer\": \"Identify people and assign key roles for performing the RMF.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}\n{\"id\": \"Q15\", \"kind\": \"single\", \"question\": \"What is SP 800-39's principal purpose?\", \"reference_answer\": \"Guide an integrated organization-wide program to manage information-security risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 12, \"anchor\": \"integrated, organization-wide program\"}]}\n{\"id\": \"Q16\", \"kind\": \"single\", \"question\": \"What four high-level risk management components are identified in SP 800-39?\", \"reference_answer\": \"Frame, assess, respond to, and monitor risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 15, \"anchor\": \"frame risk\"}]}\n{\"id\": \"Q17\", \"kind\": \"single\", \"question\": \"What two quantities describe the result of risk assessment in SP 800-39?\", \"reference_answer\": \"The magnitude of harm and likelihood that harm occurs.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 16, \"anchor\": \"degree of harm and likelihood of harm occurring\"}]}\n{\"id\": \"Q18\", \"kind\": \"single\", \"question\": \"What organizational levels make up SP 800-39's three-tier approach?\", \"reference_answer\": \"Organization, mission/business process, and information system.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 18, \"anchor\": \"organization level; (ii) mission/business process level\"}]}\n{\"id\": \"Q19\", \"kind\": \"single\", \"question\": \"How does SP 800-39 describe a risk-aware mission/business process?\", \"reference_answer\": \"One that explicitly accounts for likely risks arising from its implementation.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 26, \"anchor\": \"explicitly takes into account the likely risk\"}]}\n{\"id\": \"Q20\", \"kind\": \"single\", \"question\": \"What architecture approach can help consolidate and standardize technology assets?\", \"reference_answer\": \"Enterprise architecture.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 30, \"anchor\": \"consolidation, standardization, and optimization\"}]}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Require two supporting pages",
      "path": "evals/qa.jsonl",
      "blockId": "evals/qa.jsonl#block8",
      "phase": "03 · Author reference questions",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"What is the goal of the preparation step in SP 800-30?\", \"reference_answer\": \"To establish the context in which the assessment will be performed.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What five common factors are inputs in the SP 800-30 risk model discussion?\", \"reference_answer\": \"Threat, vulnerability, impact, likelihood and predisposing condition.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 17, \"anchor\": \"Typical risk factors include threat\"}]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"How does SP 800-30 combine two likelihood judgments into overall likelihood?\", \"reference_answer\": \"Combine the chance that the event starts or occurs with the chance it causes adverse impact.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 20, \"anchor\": \"combination of likelihood of initiation/occurrence\"}]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"Why would an organization aggregate lower-level information security risks?\", \"reference_answer\": \"To combine individual risks into a higher-level view and manage assessment scope across dependent systems and processes.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"What three broad assessment scales does SP 800-30 distinguish?\", \"reference_answer\": \"Quantitative, qualitative, and semi-quantitative approaches.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"qualitatively, or semi-quantitatively\"}]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What is the starting point of an asset/impact-oriented assessment?\", \"reference_answer\": \"Impacts or consequences of concern and important assets.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"starts with the identification of impacts\"}]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What kind of activity does SP 800-30 say supplies executives with information for choosing responses?\", \"reference_answer\": \"Risk assessments conducted across the three organizational tiers.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 11, \"anchor\": \"providing senior leaders/executives\"}]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What kinds of collaboration does SP 800-37 recommend for security and privacy teams?\", \"reference_answer\": \"Coordinate plans, assessments, and plans of action and milestones to reduce duplicate work.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 17, \"anchor\": \"plans, assessments, and plans of action and milestones\"}]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"Which information properties and individual interest does the RMF introduction emphasize protecting?\", \"reference_answer\": \"Confidentiality, integrity and availability of information, plus individual privacy.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"Which nonfederal sectors are encouraged to use the SP 800-37 guidance where appropriate?\", \"reference_answer\": \"State, local, and tribal governments and private-sector organizations.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 23, \"anchor\": \"State, local, and tribal governments\"}]}\n{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"How does information flow across the three levels in SP 800-37's organization-wide approach?\", \"reference_answer\": \"Through reporting and communication in both directions.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 25, \"anchor\": \"bi-directional information flows\"}]}\n{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"Which three control designations does SP 800-37 identify?\", \"reference_answer\": \"System-specific, hybrid, and common (inherited).\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 27, \"anchor\": \"system-specific, hybrid, or common\"}]}\n{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What does task P-1 expect organizations to do?\", \"reference_answer\": \"Identify people and assign key roles for performing the RMF.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}\n{\"id\": \"Q15\", \"kind\": \"single\", \"question\": \"What is SP 800-39's principal purpose?\", \"reference_answer\": \"Guide an integrated organization-wide program to manage information-security risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 12, \"anchor\": \"integrated, organization-wide program\"}]}\n{\"id\": \"Q16\", \"kind\": \"single\", \"question\": \"What four high-level risk management components are identified in SP 800-39?\", \"reference_answer\": \"Frame, assess, respond to, and monitor risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 15, \"anchor\": \"frame risk\"}]}\n{\"id\": \"Q17\", \"kind\": \"single\", \"question\": \"What two quantities describe the result of risk assessment in SP 800-39?\", \"reference_answer\": \"The magnitude of harm and likelihood that harm occurs.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 16, \"anchor\": \"degree of harm and likelihood of harm occurring\"}]}\n{\"id\": \"Q18\", \"kind\": \"single\", \"question\": \"What organizational levels make up SP 800-39's three-tier approach?\", \"reference_answer\": \"Organization, mission/business process, and information system.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 18, \"anchor\": \"organization level; (ii) mission/business process level\"}]}\n{\"id\": \"Q19\", \"kind\": \"single\", \"question\": \"How does SP 800-39 describe a risk-aware mission/business process?\", \"reference_answer\": \"One that explicitly accounts for likely risks arising from its implementation.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 26, \"anchor\": \"explicitly takes into account the likely risk\"}]}\n{\"id\": \"Q20\", \"kind\": \"single\", \"question\": \"What architecture approach can help consolidate and standardize technology assets?\", \"reference_answer\": \"Enterprise architecture.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 30, \"anchor\": \"consolidation, standardization, and optimization\"}]}\n{\"id\": \"Q21\", \"kind\": \"multi\", \"question\": \"Which step sets the context for an assessment, and what organizational tier sits between the organization and information-system levels?\", \"reference_answer\": \"Preparation sets the context; the intermediate tier is mission/business process.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}, {\"file\": \"nist-800-39.pdf\", \"page\": 18, \"anchor\": \"mission/business process level\"}]}\n{\"id\": \"Q22\", \"kind\": \"multi\", \"question\": \"Which assessment approach uses numeric values, and what document task assigns the people who carry out the RMF?\", \"reference_answer\": \"The quantitative approach uses numbers; RMF Prepare task P-1 assigns key roles.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"based on the use of numbers\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Finish cross-document gold references",
      "path": "evals/qa.jsonl",
      "blockId": "evals/qa.jsonl#block9",
      "phase": "03 · Author reference questions",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"What is the goal of the preparation step in SP 800-30?\", \"reference_answer\": \"To establish the context in which the assessment will be performed.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What five common factors are inputs in the SP 800-30 risk model discussion?\", \"reference_answer\": \"Threat, vulnerability, impact, likelihood and predisposing condition.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 17, \"anchor\": \"Typical risk factors include threat\"}]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"How does SP 800-30 combine two likelihood judgments into overall likelihood?\", \"reference_answer\": \"Combine the chance that the event starts or occurs with the chance it causes adverse impact.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 20, \"anchor\": \"combination of likelihood of initiation/occurrence\"}]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"Why would an organization aggregate lower-level information security risks?\", \"reference_answer\": \"To combine individual risks into a higher-level view and manage assessment scope across dependent systems and processes.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"What three broad assessment scales does SP 800-30 distinguish?\", \"reference_answer\": \"Quantitative, qualitative, and semi-quantitative approaches.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"qualitatively, or semi-quantitatively\"}]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What is the starting point of an asset/impact-oriented assessment?\", \"reference_answer\": \"Impacts or consequences of concern and important assets.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"starts with the identification of impacts\"}]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What kind of activity does SP 800-30 say supplies executives with information for choosing responses?\", \"reference_answer\": \"Risk assessments conducted across the three organizational tiers.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 11, \"anchor\": \"providing senior leaders/executives\"}]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What kinds of collaboration does SP 800-37 recommend for security and privacy teams?\", \"reference_answer\": \"Coordinate plans, assessments, and plans of action and milestones to reduce duplicate work.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 17, \"anchor\": \"plans, assessments, and plans of action and milestones\"}]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"Which information properties and individual interest does the RMF introduction emphasize protecting?\", \"reference_answer\": \"Confidentiality, integrity and availability of information, plus individual privacy.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"Which nonfederal sectors are encouraged to use the SP 800-37 guidance where appropriate?\", \"reference_answer\": \"State, local, and tribal governments and private-sector organizations.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 23, \"anchor\": \"State, local, and tribal governments\"}]}\n{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"How does information flow across the three levels in SP 800-37's organization-wide approach?\", \"reference_answer\": \"Through reporting and communication in both directions.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 25, \"anchor\": \"bi-directional information flows\"}]}\n{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"Which three control designations does SP 800-37 identify?\", \"reference_answer\": \"System-specific, hybrid, and common (inherited).\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 27, \"anchor\": \"system-specific, hybrid, or common\"}]}\n{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What does task P-1 expect organizations to do?\", \"reference_answer\": \"Identify people and assign key roles for performing the RMF.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}\n{\"id\": \"Q15\", \"kind\": \"single\", \"question\": \"What is SP 800-39's principal purpose?\", \"reference_answer\": \"Guide an integrated organization-wide program to manage information-security risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 12, \"anchor\": \"integrated, organization-wide program\"}]}\n{\"id\": \"Q16\", \"kind\": \"single\", \"question\": \"What four high-level risk management components are identified in SP 800-39?\", \"reference_answer\": \"Frame, assess, respond to, and monitor risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 15, \"anchor\": \"frame risk\"}]}\n{\"id\": \"Q17\", \"kind\": \"single\", \"question\": \"What two quantities describe the result of risk assessment in SP 800-39?\", \"reference_answer\": \"The magnitude of harm and likelihood that harm occurs.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 16, \"anchor\": \"degree of harm and likelihood of harm occurring\"}]}\n{\"id\": \"Q18\", \"kind\": \"single\", \"question\": \"What organizational levels make up SP 800-39's three-tier approach?\", \"reference_answer\": \"Organization, mission/business process, and information system.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 18, \"anchor\": \"organization level; (ii) mission/business process level\"}]}\n{\"id\": \"Q19\", \"kind\": \"single\", \"question\": \"How does SP 800-39 describe a risk-aware mission/business process?\", \"reference_answer\": \"One that explicitly accounts for likely risks arising from its implementation.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 26, \"anchor\": \"explicitly takes into account the likely risk\"}]}\n{\"id\": \"Q20\", \"kind\": \"single\", \"question\": \"What architecture approach can help consolidate and standardize technology assets?\", \"reference_answer\": \"Enterprise architecture.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 30, \"anchor\": \"consolidation, standardization, and optimization\"}]}\n{\"id\": \"Q21\", \"kind\": \"multi\", \"question\": \"Which step sets the context for an assessment, and what organizational tier sits between the organization and information-system levels?\", \"reference_answer\": \"Preparation sets the context; the intermediate tier is mission/business process.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}, {\"file\": \"nist-800-39.pdf\", \"page\": 18, \"anchor\": \"mission/business process level\"}]}\n{\"id\": \"Q22\", \"kind\": \"multi\", \"question\": \"Which assessment approach uses numeric values, and what document task assigns the people who carry out the RMF?\", \"reference_answer\": \"The quantitative approach uses numbers; RMF Prepare task P-1 assigns key roles.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"based on the use of numbers\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}\n{\"id\": \"Q23\", \"kind\": \"multi\", \"question\": \"Which common organizational risk management approach connects lower-level risks into a broader view, and how does RMF reporting flow between levels?\", \"reference_answer\": \"Risk aggregation connects risks into a broader view; communication and reporting flow in both directions.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 25, \"anchor\": \"bi-directional information flows\"}]}\n{\"id\": \"Q24\", \"kind\": \"multi\", \"question\": \"In SP 800-39, what does a risk-aware mission process explicitly consider, and which control categories does SP 800-37 provide for systems?\", \"reference_answer\": \"It considers the likely risk of implementing the process; controls can be system-specific, hybrid, or common.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 26, \"anchor\": \"explicitly takes into account the likely risk\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 27, \"anchor\": \"system-specific, hybrid, or common\"}]}\n{\"id\": \"Q25\", \"kind\": \"multi\", \"question\": \"In SP 800-30, what are three analysis orientations, and what information properties does the RMF introduction protect?\", \"reference_answer\": \"Threat-oriented, asset/impact-oriented and vulnerability-oriented; confidentiality, integrity and availability of information, together with individual privacy.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"asset/impact-oriented\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Label absent organization-specific facts",
      "path": "evals/qa.jsonl",
      "blockId": "evals/qa.jsonl#block10",
      "phase": "03 · Author reference questions",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"What is the goal of the preparation step in SP 800-30?\", \"reference_answer\": \"To establish the context in which the assessment will be performed.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What five common factors are inputs in the SP 800-30 risk model discussion?\", \"reference_answer\": \"Threat, vulnerability, impact, likelihood and predisposing condition.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 17, \"anchor\": \"Typical risk factors include threat\"}]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"How does SP 800-30 combine two likelihood judgments into overall likelihood?\", \"reference_answer\": \"Combine the chance that the event starts or occurs with the chance it causes adverse impact.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 20, \"anchor\": \"combination of likelihood of initiation/occurrence\"}]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"Why would an organization aggregate lower-level information security risks?\", \"reference_answer\": \"To combine individual risks into a higher-level view and manage assessment scope across dependent systems and processes.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"What three broad assessment scales does SP 800-30 distinguish?\", \"reference_answer\": \"Quantitative, qualitative, and semi-quantitative approaches.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"qualitatively, or semi-quantitatively\"}]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What is the starting point of an asset/impact-oriented assessment?\", \"reference_answer\": \"Impacts or consequences of concern and important assets.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"starts with the identification of impacts\"}]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What kind of activity does SP 800-30 say supplies executives with information for choosing responses?\", \"reference_answer\": \"Risk assessments conducted across the three organizational tiers.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 11, \"anchor\": \"providing senior leaders/executives\"}]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What kinds of collaboration does SP 800-37 recommend for security and privacy teams?\", \"reference_answer\": \"Coordinate plans, assessments, and plans of action and milestones to reduce duplicate work.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 17, \"anchor\": \"plans, assessments, and plans of action and milestones\"}]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"Which information properties and individual interest does the RMF introduction emphasize protecting?\", \"reference_answer\": \"Confidentiality, integrity and availability of information, plus individual privacy.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"Which nonfederal sectors are encouraged to use the SP 800-37 guidance where appropriate?\", \"reference_answer\": \"State, local, and tribal governments and private-sector organizations.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 23, \"anchor\": \"State, local, and tribal governments\"}]}\n{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"How does information flow across the three levels in SP 800-37's organization-wide approach?\", \"reference_answer\": \"Through reporting and communication in both directions.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 25, \"anchor\": \"bi-directional information flows\"}]}\n{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"Which three control designations does SP 800-37 identify?\", \"reference_answer\": \"System-specific, hybrid, and common (inherited).\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 27, \"anchor\": \"system-specific, hybrid, or common\"}]}\n{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What does task P-1 expect organizations to do?\", \"reference_answer\": \"Identify people and assign key roles for performing the RMF.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}\n{\"id\": \"Q15\", \"kind\": \"single\", \"question\": \"What is SP 800-39's principal purpose?\", \"reference_answer\": \"Guide an integrated organization-wide program to manage information-security risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 12, \"anchor\": \"integrated, organization-wide program\"}]}\n{\"id\": \"Q16\", \"kind\": \"single\", \"question\": \"What four high-level risk management components are identified in SP 800-39?\", \"reference_answer\": \"Frame, assess, respond to, and monitor risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 15, \"anchor\": \"frame risk\"}]}\n{\"id\": \"Q17\", \"kind\": \"single\", \"question\": \"What two quantities describe the result of risk assessment in SP 800-39?\", \"reference_answer\": \"The magnitude of harm and likelihood that harm occurs.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 16, \"anchor\": \"degree of harm and likelihood of harm occurring\"}]}\n{\"id\": \"Q18\", \"kind\": \"single\", \"question\": \"What organizational levels make up SP 800-39's three-tier approach?\", \"reference_answer\": \"Organization, mission/business process, and information system.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 18, \"anchor\": \"organization level; (ii) mission/business process level\"}]}\n{\"id\": \"Q19\", \"kind\": \"single\", \"question\": \"How does SP 800-39 describe a risk-aware mission/business process?\", \"reference_answer\": \"One that explicitly accounts for likely risks arising from its implementation.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 26, \"anchor\": \"explicitly takes into account the likely risk\"}]}\n{\"id\": \"Q20\", \"kind\": \"single\", \"question\": \"What architecture approach can help consolidate and standardize technology assets?\", \"reference_answer\": \"Enterprise architecture.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 30, \"anchor\": \"consolidation, standardization, and optimization\"}]}\n{\"id\": \"Q21\", \"kind\": \"multi\", \"question\": \"Which step sets the context for an assessment, and what organizational tier sits between the organization and information-system levels?\", \"reference_answer\": \"Preparation sets the context; the intermediate tier is mission/business process.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}, {\"file\": \"nist-800-39.pdf\", \"page\": 18, \"anchor\": \"mission/business process level\"}]}\n{\"id\": \"Q22\", \"kind\": \"multi\", \"question\": \"Which assessment approach uses numeric values, and what document task assigns the people who carry out the RMF?\", \"reference_answer\": \"The quantitative approach uses numbers; RMF Prepare task P-1 assigns key roles.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"based on the use of numbers\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}\n{\"id\": \"Q23\", \"kind\": \"multi\", \"question\": \"Which common organizational risk management approach connects lower-level risks into a broader view, and how does RMF reporting flow between levels?\", \"reference_answer\": \"Risk aggregation connects risks into a broader view; communication and reporting flow in both directions.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 25, \"anchor\": \"bi-directional information flows\"}]}\n{\"id\": \"Q24\", \"kind\": \"multi\", \"question\": \"In SP 800-39, what does a risk-aware mission process explicitly consider, and which control categories does SP 800-37 provide for systems?\", \"reference_answer\": \"It considers the likely risk of implementing the process; controls can be system-specific, hybrid, or common.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 26, \"anchor\": \"explicitly takes into account the likely risk\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 27, \"anchor\": \"system-specific, hybrid, or common\"}]}\n{\"id\": \"Q25\", \"kind\": \"multi\", \"question\": \"In SP 800-30, what are three analysis orientations, and what information properties does the RMF introduction protect?\", \"reference_answer\": \"Threat-oriented, asset/impact-oriented and vulnerability-oriented; confidentiality, integrity and availability of information, together with individual privacy.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"asset/impact-oriented\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}\n{\"id\": \"Q26\", \"kind\": \"unanswerable\", \"question\": \"What dollar amount did the fictional Oak Valley Agency assign to its 2026 risk-management budget?\", \"reference_answer\": null, \"gold\": []}\n{\"id\": \"Q27\", \"kind\": \"unanswerable\", \"question\": \"Which employee signed the fictional North Maple Laboratory's latest system authorization decision?\", \"reference_answer\": null, \"gold\": []}\n{\"id\": \"Q28\", \"kind\": \"unanswerable\", \"question\": \"What is the measured probability of a service outage next month for the fictional Cedar Orbit application?\", \"reference_answer\": null, \"gold\": []}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Finish the unanswerable labels",
      "path": "evals/qa.jsonl",
      "blockId": "evals/qa.jsonl#block11",
      "phase": "03 · Author reference questions",
      "snapshot": "{\"id\": \"Q01\", \"kind\": \"single\", \"question\": \"What four steps does SP 800-30 specify for the risk assessment process?\", \"reference_answer\": \"Prepare, conduct, communicate results, and maintain the assessment.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 32, \"anchor\": \"communicate assessment results\"}]}\n{\"id\": \"Q02\", \"kind\": \"single\", \"question\": \"What is the goal of the preparation step in SP 800-30?\", \"reference_answer\": \"To establish the context in which the assessment will be performed.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}]}\n{\"id\": \"Q03\", \"kind\": \"single\", \"question\": \"What five common factors are inputs in the SP 800-30 risk model discussion?\", \"reference_answer\": \"Threat, vulnerability, impact, likelihood and predisposing condition.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 17, \"anchor\": \"Typical risk factors include threat\"}]}\n{\"id\": \"Q04\", \"kind\": \"single\", \"question\": \"How does SP 800-30 combine two likelihood judgments into overall likelihood?\", \"reference_answer\": \"Combine the chance that the event starts or occurs with the chance it causes adverse impact.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 20, \"anchor\": \"combination of likelihood of initiation/occurrence\"}]}\n{\"id\": \"Q05\", \"kind\": \"single\", \"question\": \"Why would an organization aggregate lower-level information security risks?\", \"reference_answer\": \"To combine individual risks into a higher-level view and manage assessment scope across dependent systems and processes.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}]}\n{\"id\": \"Q06\", \"kind\": \"single\", \"question\": \"What three broad assessment scales does SP 800-30 distinguish?\", \"reference_answer\": \"Quantitative, qualitative, and semi-quantitative approaches.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"qualitatively, or semi-quantitatively\"}]}\n{\"id\": \"Q07\", \"kind\": \"single\", \"question\": \"What is the starting point of an asset/impact-oriented assessment?\", \"reference_answer\": \"Impacts or consequences of concern and important assets.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"starts with the identification of impacts\"}]}\n{\"id\": \"Q08\", \"kind\": \"single\", \"question\": \"What kind of activity does SP 800-30 say supplies executives with information for choosing responses?\", \"reference_answer\": \"Risk assessments conducted across the three organizational tiers.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 11, \"anchor\": \"providing senior leaders/executives\"}]}\n{\"id\": \"Q09\", \"kind\": \"single\", \"question\": \"What kinds of collaboration does SP 800-37 recommend for security and privacy teams?\", \"reference_answer\": \"Coordinate plans, assessments, and plans of action and milestones to reduce duplicate work.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 17, \"anchor\": \"plans, assessments, and plans of action and milestones\"}]}\n{\"id\": \"Q10\", \"kind\": \"single\", \"question\": \"Which information properties and individual interest does the RMF introduction emphasize protecting?\", \"reference_answer\": \"Confidentiality, integrity and availability of information, plus individual privacy.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}\n{\"id\": \"Q11\", \"kind\": \"single\", \"question\": \"Which nonfederal sectors are encouraged to use the SP 800-37 guidance where appropriate?\", \"reference_answer\": \"State, local, and tribal governments and private-sector organizations.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 23, \"anchor\": \"State, local, and tribal governments\"}]}\n{\"id\": \"Q12\", \"kind\": \"single\", \"question\": \"How does information flow across the three levels in SP 800-37's organization-wide approach?\", \"reference_answer\": \"Through reporting and communication in both directions.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 25, \"anchor\": \"bi-directional information flows\"}]}\n{\"id\": \"Q13\", \"kind\": \"single\", \"question\": \"Which three control designations does SP 800-37 identify?\", \"reference_answer\": \"System-specific, hybrid, and common (inherited).\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 27, \"anchor\": \"system-specific, hybrid, or common\"}]}\n{\"id\": \"Q14\", \"kind\": \"single\", \"question\": \"What does task P-1 expect organizations to do?\", \"reference_answer\": \"Identify people and assign key roles for performing the RMF.\", \"gold\": [{\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}\n{\"id\": \"Q15\", \"kind\": \"single\", \"question\": \"What is SP 800-39's principal purpose?\", \"reference_answer\": \"Guide an integrated organization-wide program to manage information-security risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 12, \"anchor\": \"integrated, organization-wide program\"}]}\n{\"id\": \"Q16\", \"kind\": \"single\", \"question\": \"What four high-level risk management components are identified in SP 800-39?\", \"reference_answer\": \"Frame, assess, respond to, and monitor risk.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 15, \"anchor\": \"frame risk\"}]}\n{\"id\": \"Q17\", \"kind\": \"single\", \"question\": \"What two quantities describe the result of risk assessment in SP 800-39?\", \"reference_answer\": \"The magnitude of harm and likelihood that harm occurs.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 16, \"anchor\": \"degree of harm and likelihood of harm occurring\"}]}\n{\"id\": \"Q18\", \"kind\": \"single\", \"question\": \"What organizational levels make up SP 800-39's three-tier approach?\", \"reference_answer\": \"Organization, mission/business process, and information system.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 18, \"anchor\": \"organization level; (ii) mission/business process level\"}]}\n{\"id\": \"Q19\", \"kind\": \"single\", \"question\": \"How does SP 800-39 describe a risk-aware mission/business process?\", \"reference_answer\": \"One that explicitly accounts for likely risks arising from its implementation.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 26, \"anchor\": \"explicitly takes into account the likely risk\"}]}\n{\"id\": \"Q20\", \"kind\": \"single\", \"question\": \"What architecture approach can help consolidate and standardize technology assets?\", \"reference_answer\": \"Enterprise architecture.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 30, \"anchor\": \"consolidation, standardization, and optimization\"}]}\n{\"id\": \"Q21\", \"kind\": \"multi\", \"question\": \"Which step sets the context for an assessment, and what organizational tier sits between the organization and information-system levels?\", \"reference_answer\": \"Preparation sets the context; the intermediate tier is mission/business process.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 33, \"anchor\": \"establish a context for the risk assessment\"}, {\"file\": \"nist-800-39.pdf\", \"page\": 18, \"anchor\": \"mission/business process level\"}]}\n{\"id\": \"Q22\", \"kind\": \"multi\", \"question\": \"Which assessment approach uses numeric values, and what document task assigns the people who carry out the RMF?\", \"reference_answer\": \"The quantitative approach uses numbers; RMF Prepare task P-1 assigns key roles.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 23, \"anchor\": \"based on the use of numbers\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 30, \"anchor\": \"Individuals are identified and assigned key roles\"}]}\n{\"id\": \"Q23\", \"kind\": \"multi\", \"question\": \"Which common organizational risk management approach connects lower-level risks into a broader view, and how does RMF reporting flow between levels?\", \"reference_answer\": \"Risk aggregation connects risks into a broader view; communication and reporting flow in both directions.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 22, \"anchor\": \"risk aggregation to roll up\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 25, \"anchor\": \"bi-directional information flows\"}]}\n{\"id\": \"Q24\", \"kind\": \"multi\", \"question\": \"In SP 800-39, what does a risk-aware mission process explicitly consider, and which control categories does SP 800-37 provide for systems?\", \"reference_answer\": \"It considers the likely risk of implementing the process; controls can be system-specific, hybrid, or common.\", \"gold\": [{\"file\": \"nist-800-39.pdf\", \"page\": 26, \"anchor\": \"explicitly takes into account the likely risk\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 27, \"anchor\": \"system-specific, hybrid, or common\"}]}\n{\"id\": \"Q25\", \"kind\": \"multi\", \"question\": \"In SP 800-30, what are three analysis orientations, and what information properties does the RMF introduction protect?\", \"reference_answer\": \"Threat-oriented, asset/impact-oriented and vulnerability-oriented; confidentiality, integrity and availability of information, together with individual privacy.\", \"gold\": [{\"file\": \"nist-800-30r1.pdf\", \"page\": 24, \"anchor\": \"asset/impact-oriented\"}, {\"file\": \"nist-800-37r2.pdf\", \"page\": 20, \"anchor\": \"confidentiality, integrity, availability of information\"}]}\n{\"id\": \"Q26\", \"kind\": \"unanswerable\", \"question\": \"What dollar amount did the fictional Oak Valley Agency assign to its 2026 risk-management budget?\", \"reference_answer\": null, \"gold\": []}\n{\"id\": \"Q27\", \"kind\": \"unanswerable\", \"question\": \"Which employee signed the fictional North Maple Laboratory's latest system authorization decision?\", \"reference_answer\": null, \"gold\": []}\n{\"id\": \"Q28\", \"kind\": \"unanswerable\", \"question\": \"What is the measured probability of a service outage next month for the fictional Cedar Orbit application?\", \"reference_answer\": null, \"gold\": []}\n{\"id\": \"Q29\", \"kind\": \"unanswerable\", \"question\": \"How many privacy controls did the fictional Pine Harbor Office implement last quarter?\", \"reference_answer\": null, \"gold\": []}\n{\"id\": \"Q30\", \"kind\": \"unanswerable\", \"question\": \"What exact risk tolerance threshold did the fictional River Lantern organization approve yesterday?\", \"reference_answer\": null, \"gold\": []}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:44",
      "kind": "setup",
      "title": "Count the frozen reference records",
      "path": null,
      "blockId": null,
      "phase": "03 · Author reference questions",
      "snapshot": null,
      "command": "wc -l evals/qa.jsonl",
      "output": "30 evals/qa.jsonl"
    },
    {
      "id": "file:fixtures/corpus.json",
      "kind": "file",
      "title": "Create fixtures/corpus.json",
      "path": "fixtures/corpus.json",
      "blockId": null,
      "phase": "03 · Author reference questions",
      "snapshot": "",
      "command": "touch fixtures/corpus.json",
      "output": "Expected: empty fixtures/corpus.json created."
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Pin a tiny synthetic PDF fixture",
      "path": "fixtures/corpus.json",
      "blockId": "fixtures/corpus.json#block1",
      "phase": "03 · Author reference questions",
      "snapshot": "[\n  {\n    \"file\": \"tiny.pdf\",\n    \"pages\": 2,\n    \"sha256\": \"ab9f84dc962ffce48f4e1a25e30f2e5fddac1cd99aea7d2163673c7e108fb6a1\",\n    \"url\": null\n  }\n]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "setup",
      "title": "Obtain the supplied synthetic PDF",
      "path": null,
      "blockId": null,
      "phase": "03 · Author reference questions",
      "snapshot": null,
      "command": "curl -fL https://raw.githubusercontent.com/sabareeshrao/Mini-Projects/main/ai-d02-m01-document-corpus/project/fixtures/tiny.pdf -o fixtures/tiny.pdf",
      "output": "Expected: tiny.pdf saved in fixtures."
    },
    {
      "id": "file:fixtures/qa.jsonl",
      "kind": "file",
      "title": "Create fixtures/qa.jsonl",
      "path": "fixtures/qa.jsonl",
      "blockId": null,
      "phase": "03 · Author reference questions",
      "snapshot": "",
      "command": "touch fixtures/qa.jsonl",
      "output": "Expected: empty fixtures/qa.jsonl created."
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Author all three fixture label types",
      "path": "fixtures/qa.jsonl",
      "blockId": "fixtures/qa.jsonl#block1",
      "phase": "03 · Author reference questions",
      "snapshot": "{\"id\": \"F01\", \"kind\": \"single\", \"question\": \"How many pages does the blue notebook have?\", \"reference_answer\": \"12 pages.\", \"gold\": [{\"file\": \"tiny.pdf\", \"page\": 1, \"anchor\": \"has 12 pages\"}]}\n{\"id\": \"F02\", \"kind\": \"multi\", \"question\": \"How many pages does the blue notebook have, and what does the green notebook cost?\", \"reference_answer\": \"12 pages and five dollars.\", \"gold\": [{\"file\": \"tiny.pdf\", \"page\": 1, \"anchor\": \"has 12 pages\"}, {\"file\": \"tiny.pdf\", \"page\": 2, \"anchor\": \"costs five dollars\"}]}\n{\"id\": \"F03\", \"kind\": \"unanswerable\", \"question\": \"What is the red notebook made of?\", \"reference_answer\": null, \"gold\": []}\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/corpus_benchmark/validate.py",
      "kind": "file",
      "title": "Create src/corpus_benchmark/validate.py",
      "path": "src/corpus_benchmark/validate.py",
      "blockId": null,
      "phase": "04 · Validate corpus and evidence",
      "snapshot": "",
      "command": "touch src/corpus_benchmark/validate.py",
      "output": "Expected: empty src/corpus_benchmark/validate.py created."
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Import the local validation tools",
      "path": "src/corpus_benchmark/validate.py",
      "blockId": "src/corpus_benchmark/validate.py#block1",
      "phase": "04 · Validate corpus and evidence",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Define expected counts and normalized text",
      "path": "src/corpus_benchmark/validate.py",
      "blockId": "src/corpus_benchmark/validate.py#block2",
      "phase": "04 · Validate corpus and evidence",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Load and bound document records",
      "path": "src/corpus_benchmark/validate.py",
      "blockId": "src/corpus_benchmark/validate.py#block3",
      "phase": "04 · Validate corpus and evidence",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:54",
      "kind": "block",
      "title": "Validate each document identity",
      "path": "src/corpus_benchmark/validate.py",
      "blockId": "src/corpus_benchmark/validate.py#block4",
      "phase": "04 · Validate corpus and evidence",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n    for doc in docs:\n        if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:\n            raise ValueError(\"Invalid document manifest record.\")\n        name = doc[\"file\"]\n        if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:\n            raise ValueError(\"Invalid or duplicate PDF filename.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Check expected metadata and fingerprint",
      "path": "src/corpus_benchmark/validate.py",
      "blockId": "src/corpus_benchmark/validate.py#block5",
      "phase": "04 · Validate corpus and evidence",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n    for doc in docs:\n        if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:\n            raise ValueError(\"Invalid document manifest record.\")\n        name = doc[\"file\"]\n        if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:\n            raise ValueError(\"Invalid or duplicate PDF filename.\")\n        if type(doc[\"pages\"]) is not int or doc[\"pages\"] < 1:\n            raise ValueError(f\"Invalid expected page count: {name}\")\n        if not fixture and (not isinstance(doc[\"url\"], str) or not doc[\"url\"].startswith(\"https://\")):\n            raise ValueError(f\"Missing HTTPS source URL: {name}\")\n        path = folder / name\n        if hashlib.sha256(path.read_bytes()).hexdigest() != doc[\"sha256\"]:\n            raise ValueError(f\"PDF checksum mismatch: {name}\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Verify real PDF counts before accepting readers",
      "path": "src/corpus_benchmark/validate.py",
      "blockId": "src/corpus_benchmark/validate.py#block6",
      "phase": "04 · Validate corpus and evidence",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n    for doc in docs:\n        if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:\n            raise ValueError(\"Invalid document manifest record.\")\n        name = doc[\"file\"]\n        if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:\n            raise ValueError(\"Invalid or duplicate PDF filename.\")\n        if type(doc[\"pages\"]) is not int or doc[\"pages\"] < 1:\n            raise ValueError(f\"Invalid expected page count: {name}\")\n        if not fixture and (not isinstance(doc[\"url\"], str) or not doc[\"url\"].startswith(\"https://\")):\n            raise ValueError(f\"Missing HTTPS source URL: {name}\")\n        path = folder / name\n        if hashlib.sha256(path.read_bytes()).hexdigest() != doc[\"sha256\"]:\n            raise ValueError(f\"PDF checksum mismatch: {name}\")\n        reader = PdfReader(path)\n        if len(reader.pages) != doc[\"pages\"]:\n            raise ValueError(f\"PDF page count mismatch: {name}\")\n        readers[name] = reader\n        pages += len(reader.pages)\n    if not fixture and pages < 300:\n        raise ValueError(\"Full corpus must contain at least 300 PDF pages.\")\n    return readers\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:57",
      "kind": "block",
      "title": "Require the correct evidence cardinality",
      "path": "src/corpus_benchmark/validate.py",
      "blockId": "src/corpus_benchmark/validate.py#block7",
      "phase": "04 · Validate corpus and evidence",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n    for doc in docs:\n        if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:\n            raise ValueError(\"Invalid document manifest record.\")\n        name = doc[\"file\"]\n        if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:\n            raise ValueError(\"Invalid or duplicate PDF filename.\")\n        if type(doc[\"pages\"]) is not int or doc[\"pages\"] < 1:\n            raise ValueError(f\"Invalid expected page count: {name}\")\n        if not fixture and (not isinstance(doc[\"url\"], str) or not doc[\"url\"].startswith(\"https://\")):\n            raise ValueError(f\"Missing HTTPS source URL: {name}\")\n        path = folder / name\n        if hashlib.sha256(path.read_bytes()).hexdigest() != doc[\"sha256\"]:\n            raise ValueError(f\"PDF checksum mismatch: {name}\")\n        reader = PdfReader(path)\n        if len(reader.pages) != doc[\"pages\"]:\n            raise ValueError(f\"PDF page count mismatch: {name}\")\n        readers[name] = reader\n        pages += len(reader.pages)\n    if not fixture and pages < 300:\n        raise ValueError(\"Full corpus must contain at least 300 PDF pages.\")\n    return readers\n\n\ndef check_evidence(gold: list, readers: dict, kind: str) -> None:\n    if not isinstance(gold, list):\n        raise ValueError(\"Gold evidence must be a list.\")\n    minimum = 2 if kind == \"multi\" else 1\n    if (kind == \"single\" and len(gold) != 1) or len(gold) < minimum:\n        raise ValueError(\"Wrong number of supporting pages.\")\n    seen = set()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Validate evidence file and page bounds",
      "path": "src/corpus_benchmark/validate.py",
      "blockId": "src/corpus_benchmark/validate.py#block8",
      "phase": "04 · Validate corpus and evidence",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n    for doc in docs:\n        if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:\n            raise ValueError(\"Invalid document manifest record.\")\n        name = doc[\"file\"]\n        if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:\n            raise ValueError(\"Invalid or duplicate PDF filename.\")\n        if type(doc[\"pages\"]) is not int or doc[\"pages\"] < 1:\n            raise ValueError(f\"Invalid expected page count: {name}\")\n        if not fixture and (not isinstance(doc[\"url\"], str) or not doc[\"url\"].startswith(\"https://\")):\n            raise ValueError(f\"Missing HTTPS source URL: {name}\")\n        path = folder / name\n        if hashlib.sha256(path.read_bytes()).hexdigest() != doc[\"sha256\"]:\n            raise ValueError(f\"PDF checksum mismatch: {name}\")\n        reader = PdfReader(path)\n        if len(reader.pages) != doc[\"pages\"]:\n            raise ValueError(f\"PDF page count mismatch: {name}\")\n        readers[name] = reader\n        pages += len(reader.pages)\n    if not fixture and pages < 300:\n        raise ValueError(\"Full corpus must contain at least 300 PDF pages.\")\n    return readers\n\n\ndef check_evidence(gold: list, readers: dict, kind: str) -> None:\n    if not isinstance(gold, list):\n        raise ValueError(\"Gold evidence must be a list.\")\n    minimum = 2 if kind == \"multi\" else 1\n    if (kind == \"single\" and len(gold) != 1) or len(gold) < minimum:\n        raise ValueError(\"Wrong number of supporting pages.\")\n    seen = set()\n    for item in gold:\n        if not isinstance(item, dict) or set(item) != {\"file\", \"page\", \"anchor\"}:\n            raise ValueError(\"Invalid evidence record.\")\n        name, page, anchor = item[\"file\"], item[\"page\"], item[\"anchor\"]\n        if not isinstance(name, str) or name not in readers:\n            raise ValueError(\"Unknown evidence file.\")\n        if type(page) is not int or not 1 <= page <= len(readers[name].pages):\n            raise ValueError(\"Evidence page out of bounds.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Check distinct pages and actual anchor text",
      "path": "src/corpus_benchmark/validate.py",
      "blockId": "src/corpus_benchmark/validate.py#block9",
      "phase": "04 · Validate corpus and evidence",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n    for doc in docs:\n        if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:\n            raise ValueError(\"Invalid document manifest record.\")\n        name = doc[\"file\"]\n        if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:\n            raise ValueError(\"Invalid or duplicate PDF filename.\")\n        if type(doc[\"pages\"]) is not int or doc[\"pages\"] < 1:\n            raise ValueError(f\"Invalid expected page count: {name}\")\n        if not fixture and (not isinstance(doc[\"url\"], str) or not doc[\"url\"].startswith(\"https://\")):\n            raise ValueError(f\"Missing HTTPS source URL: {name}\")\n        path = folder / name\n        if hashlib.sha256(path.read_bytes()).hexdigest() != doc[\"sha256\"]:\n            raise ValueError(f\"PDF checksum mismatch: {name}\")\n        reader = PdfReader(path)\n        if len(reader.pages) != doc[\"pages\"]:\n            raise ValueError(f\"PDF page count mismatch: {name}\")\n        readers[name] = reader\n        pages += len(reader.pages)\n    if not fixture and pages < 300:\n        raise ValueError(\"Full corpus must contain at least 300 PDF pages.\")\n    return readers\n\n\ndef check_evidence(gold: list, readers: dict, kind: str) -> None:\n    if not isinstance(gold, list):\n        raise ValueError(\"Gold evidence must be a list.\")\n    minimum = 2 if kind == \"multi\" else 1\n    if (kind == \"single\" and len(gold) != 1) or len(gold) < minimum:\n        raise ValueError(\"Wrong number of supporting pages.\")\n    seen = set()\n    for item in gold:\n        if not isinstance(item, dict) or set(item) != {\"file\", \"page\", \"anchor\"}:\n            raise ValueError(\"Invalid evidence record.\")\n        name, page, anchor = item[\"file\"], item[\"page\"], item[\"anchor\"]\n        if not isinstance(name, str) or name not in readers:\n            raise ValueError(\"Unknown evidence file.\")\n        if type(page) is not int or not 1 <= page <= len(readers[name].pages):\n            raise ValueError(\"Evidence page out of bounds.\")\n        if (name, page) in seen:\n            raise ValueError(\"Duplicate evidence page.\")\n        seen.add((name, page))\n        if not isinstance(anchor, str) or not anchor.strip():\n            raise ValueError(\"Evidence anchor must be nonempty.\")\n        text = readers[name].pages[page - 1].extract_text() or \"\"\n        if normalize(anchor) not in normalize(text):\n            raise ValueError(f\"Anchor not found: {name} page {page}.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Parse each JSON Lines question",
      "path": "src/corpus_benchmark/validate.py",
      "blockId": "src/corpus_benchmark/validate.py#block10",
      "phase": "04 · Validate corpus and evidence",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n    for doc in docs:\n        if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:\n            raise ValueError(\"Invalid document manifest record.\")\n        name = doc[\"file\"]\n        if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:\n            raise ValueError(\"Invalid or duplicate PDF filename.\")\n        if type(doc[\"pages\"]) is not int or doc[\"pages\"] < 1:\n            raise ValueError(f\"Invalid expected page count: {name}\")\n        if not fixture and (not isinstance(doc[\"url\"], str) or not doc[\"url\"].startswith(\"https://\")):\n            raise ValueError(f\"Missing HTTPS source URL: {name}\")\n        path = folder / name\n        if hashlib.sha256(path.read_bytes()).hexdigest() != doc[\"sha256\"]:\n            raise ValueError(f\"PDF checksum mismatch: {name}\")\n        reader = PdfReader(path)\n        if len(reader.pages) != doc[\"pages\"]:\n            raise ValueError(f\"PDF page count mismatch: {name}\")\n        readers[name] = reader\n        pages += len(reader.pages)\n    if not fixture and pages < 300:\n        raise ValueError(\"Full corpus must contain at least 300 PDF pages.\")\n    return readers\n\n\ndef check_evidence(gold: list, readers: dict, kind: str) -> None:\n    if not isinstance(gold, list):\n        raise ValueError(\"Gold evidence must be a list.\")\n    minimum = 2 if kind == \"multi\" else 1\n    if (kind == \"single\" and len(gold) != 1) or len(gold) < minimum:\n        raise ValueError(\"Wrong number of supporting pages.\")\n    seen = set()\n    for item in gold:\n        if not isinstance(item, dict) or set(item) != {\"file\", \"page\", \"anchor\"}:\n            raise ValueError(\"Invalid evidence record.\")\n        name, page, anchor = item[\"file\"], item[\"page\"], item[\"anchor\"]\n        if not isinstance(name, str) or name not in readers:\n            raise ValueError(\"Unknown evidence file.\")\n        if type(page) is not int or not 1 <= page <= len(readers[name].pages):\n            raise ValueError(\"Evidence page out of bounds.\")\n        if (name, page) in seen:\n            raise ValueError(\"Duplicate evidence page.\")\n        seen.add((name, page))\n        if not isinstance(anchor, str) or not anchor.strip():\n            raise ValueError(\"Evidence anchor must be nonempty.\")\n        text = readers[name].pages[page - 1].extract_text() or \"\"\n        if normalize(anchor) not in normalize(text):\n            raise ValueError(f\"Anchor not found: {name} page {page}.\")\n\n\ndef validate_dataset(path: Path, readers: dict, fixture: bool) -> Counter:\n    counts = Counter()\n    ids, questions = set(), set()\n    for number, line in enumerate(path.read_text(encoding=\"utf-8\").splitlines(), 1):\n        try:\n            row = json.loads(line)\n            if not isinstance(row, dict) or set(row) != {\"id\", \"kind\", \"question\", \"reference_answer\", \"gold\"}:\n                raise ValueError(\"Invalid Q&A schema.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Enforce stable unique question identities",
      "path": "src/corpus_benchmark/validate.py",
      "blockId": "src/corpus_benchmark/validate.py#block11",
      "phase": "04 · Validate corpus and evidence",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n    for doc in docs:\n        if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:\n            raise ValueError(\"Invalid document manifest record.\")\n        name = doc[\"file\"]\n        if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:\n            raise ValueError(\"Invalid or duplicate PDF filename.\")\n        if type(doc[\"pages\"]) is not int or doc[\"pages\"] < 1:\n            raise ValueError(f\"Invalid expected page count: {name}\")\n        if not fixture and (not isinstance(doc[\"url\"], str) or not doc[\"url\"].startswith(\"https://\")):\n            raise ValueError(f\"Missing HTTPS source URL: {name}\")\n        path = folder / name\n        if hashlib.sha256(path.read_bytes()).hexdigest() != doc[\"sha256\"]:\n            raise ValueError(f\"PDF checksum mismatch: {name}\")\n        reader = PdfReader(path)\n        if len(reader.pages) != doc[\"pages\"]:\n            raise ValueError(f\"PDF page count mismatch: {name}\")\n        readers[name] = reader\n        pages += len(reader.pages)\n    if not fixture and pages < 300:\n        raise ValueError(\"Full corpus must contain at least 300 PDF pages.\")\n    return readers\n\n\ndef check_evidence(gold: list, readers: dict, kind: str) -> None:\n    if not isinstance(gold, list):\n        raise ValueError(\"Gold evidence must be a list.\")\n    minimum = 2 if kind == \"multi\" else 1\n    if (kind == \"single\" and len(gold) != 1) or len(gold) < minimum:\n        raise ValueError(\"Wrong number of supporting pages.\")\n    seen = set()\n    for item in gold:\n        if not isinstance(item, dict) or set(item) != {\"file\", \"page\", \"anchor\"}:\n            raise ValueError(\"Invalid evidence record.\")\n        name, page, anchor = item[\"file\"], item[\"page\"], item[\"anchor\"]\n        if not isinstance(name, str) or name not in readers:\n            raise ValueError(\"Unknown evidence file.\")\n        if type(page) is not int or not 1 <= page <= len(readers[name].pages):\n            raise ValueError(\"Evidence page out of bounds.\")\n        if (name, page) in seen:\n            raise ValueError(\"Duplicate evidence page.\")\n        seen.add((name, page))\n        if not isinstance(anchor, str) or not anchor.strip():\n            raise ValueError(\"Evidence anchor must be nonempty.\")\n        text = readers[name].pages[page - 1].extract_text() or \"\"\n        if normalize(anchor) not in normalize(text):\n            raise ValueError(f\"Anchor not found: {name} page {page}.\")\n\n\ndef validate_dataset(path: Path, readers: dict, fixture: bool) -> Counter:\n    counts = Counter()\n    ids, questions = set(), set()\n    for number, line in enumerate(path.read_text(encoding=\"utf-8\").splitlines(), 1):\n        try:\n            row = json.loads(line)\n            if not isinstance(row, dict) or set(row) != {\"id\", \"kind\", \"question\", \"reference_answer\", \"gold\"}:\n                raise ValueError(\"Invalid Q&A schema.\")\n            identity, kind, question = row[\"id\"], row[\"kind\"], row[\"question\"]\n            if not isinstance(identity, str) or not identity.strip() or identity in ids:\n                raise ValueError(\"Invalid or duplicate question ID.\")\n            if not isinstance(question, str) or not question.strip() or normalize(question) in questions:\n                raise ValueError(\"Invalid or duplicate question.\")\n            if not isinstance(kind, str) or kind not in FULL_COUNTS:\n                raise ValueError(\"Unknown question kind.\")\n            ids.add(identity)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Keep unanswerable evidence empty",
      "path": "src/corpus_benchmark/validate.py",
      "blockId": "src/corpus_benchmark/validate.py#block12",
      "phase": "04 · Validate corpus and evidence",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n    for doc in docs:\n        if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:\n            raise ValueError(\"Invalid document manifest record.\")\n        name = doc[\"file\"]\n        if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:\n            raise ValueError(\"Invalid or duplicate PDF filename.\")\n        if type(doc[\"pages\"]) is not int or doc[\"pages\"] < 1:\n            raise ValueError(f\"Invalid expected page count: {name}\")\n        if not fixture and (not isinstance(doc[\"url\"], str) or not doc[\"url\"].startswith(\"https://\")):\n            raise ValueError(f\"Missing HTTPS source URL: {name}\")\n        path = folder / name\n        if hashlib.sha256(path.read_bytes()).hexdigest() != doc[\"sha256\"]:\n            raise ValueError(f\"PDF checksum mismatch: {name}\")\n        reader = PdfReader(path)\n        if len(reader.pages) != doc[\"pages\"]:\n            raise ValueError(f\"PDF page count mismatch: {name}\")\n        readers[name] = reader\n        pages += len(reader.pages)\n    if not fixture and pages < 300:\n        raise ValueError(\"Full corpus must contain at least 300 PDF pages.\")\n    return readers\n\n\ndef check_evidence(gold: list, readers: dict, kind: str) -> None:\n    if not isinstance(gold, list):\n        raise ValueError(\"Gold evidence must be a list.\")\n    minimum = 2 if kind == \"multi\" else 1\n    if (kind == \"single\" and len(gold) != 1) or len(gold) < minimum:\n        raise ValueError(\"Wrong number of supporting pages.\")\n    seen = set()\n    for item in gold:\n        if not isinstance(item, dict) or set(item) != {\"file\", \"page\", \"anchor\"}:\n            raise ValueError(\"Invalid evidence record.\")\n        name, page, anchor = item[\"file\"], item[\"page\"], item[\"anchor\"]\n        if not isinstance(name, str) or name not in readers:\n            raise ValueError(\"Unknown evidence file.\")\n        if type(page) is not int or not 1 <= page <= len(readers[name].pages):\n            raise ValueError(\"Evidence page out of bounds.\")\n        if (name, page) in seen:\n            raise ValueError(\"Duplicate evidence page.\")\n        seen.add((name, page))\n        if not isinstance(anchor, str) or not anchor.strip():\n            raise ValueError(\"Evidence anchor must be nonempty.\")\n        text = readers[name].pages[page - 1].extract_text() or \"\"\n        if normalize(anchor) not in normalize(text):\n            raise ValueError(f\"Anchor not found: {name} page {page}.\")\n\n\ndef validate_dataset(path: Path, readers: dict, fixture: bool) -> Counter:\n    counts = Counter()\n    ids, questions = set(), set()\n    for number, line in enumerate(path.read_text(encoding=\"utf-8\").splitlines(), 1):\n        try:\n            row = json.loads(line)\n            if not isinstance(row, dict) or set(row) != {\"id\", \"kind\", \"question\", \"reference_answer\", \"gold\"}:\n                raise ValueError(\"Invalid Q&A schema.\")\n            identity, kind, question = row[\"id\"], row[\"kind\"], row[\"question\"]\n            if not isinstance(identity, str) or not identity.strip() or identity in ids:\n                raise ValueError(\"Invalid or duplicate question ID.\")\n            if not isinstance(question, str) or not question.strip() or normalize(question) in questions:\n                raise ValueError(\"Invalid or duplicate question.\")\n            if not isinstance(kind, str) or kind not in FULL_COUNTS:\n                raise ValueError(\"Unknown question kind.\")\n            ids.add(identity)\n            questions.add(normalize(question))\n            if kind == \"unanswerable\":\n                if row[\"reference_answer\"] is not None or row[\"gold\"] != []:\n                    raise ValueError(\"Unanswerable rows must have null answer and empty gold.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Validate answers and supporting pages",
      "path": "src/corpus_benchmark/validate.py",
      "blockId": "src/corpus_benchmark/validate.py#block13",
      "phase": "04 · Validate corpus and evidence",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n    for doc in docs:\n        if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:\n            raise ValueError(\"Invalid document manifest record.\")\n        name = doc[\"file\"]\n        if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:\n            raise ValueError(\"Invalid or duplicate PDF filename.\")\n        if type(doc[\"pages\"]) is not int or doc[\"pages\"] < 1:\n            raise ValueError(f\"Invalid expected page count: {name}\")\n        if not fixture and (not isinstance(doc[\"url\"], str) or not doc[\"url\"].startswith(\"https://\")):\n            raise ValueError(f\"Missing HTTPS source URL: {name}\")\n        path = folder / name\n        if hashlib.sha256(path.read_bytes()).hexdigest() != doc[\"sha256\"]:\n            raise ValueError(f\"PDF checksum mismatch: {name}\")\n        reader = PdfReader(path)\n        if len(reader.pages) != doc[\"pages\"]:\n            raise ValueError(f\"PDF page count mismatch: {name}\")\n        readers[name] = reader\n        pages += len(reader.pages)\n    if not fixture and pages < 300:\n        raise ValueError(\"Full corpus must contain at least 300 PDF pages.\")\n    return readers\n\n\ndef check_evidence(gold: list, readers: dict, kind: str) -> None:\n    if not isinstance(gold, list):\n        raise ValueError(\"Gold evidence must be a list.\")\n    minimum = 2 if kind == \"multi\" else 1\n    if (kind == \"single\" and len(gold) != 1) or len(gold) < minimum:\n        raise ValueError(\"Wrong number of supporting pages.\")\n    seen = set()\n    for item in gold:\n        if not isinstance(item, dict) or set(item) != {\"file\", \"page\", \"anchor\"}:\n            raise ValueError(\"Invalid evidence record.\")\n        name, page, anchor = item[\"file\"], item[\"page\"], item[\"anchor\"]\n        if not isinstance(name, str) or name not in readers:\n            raise ValueError(\"Unknown evidence file.\")\n        if type(page) is not int or not 1 <= page <= len(readers[name].pages):\n            raise ValueError(\"Evidence page out of bounds.\")\n        if (name, page) in seen:\n            raise ValueError(\"Duplicate evidence page.\")\n        seen.add((name, page))\n        if not isinstance(anchor, str) or not anchor.strip():\n            raise ValueError(\"Evidence anchor must be nonempty.\")\n        text = readers[name].pages[page - 1].extract_text() or \"\"\n        if normalize(anchor) not in normalize(text):\n            raise ValueError(f\"Anchor not found: {name} page {page}.\")\n\n\ndef validate_dataset(path: Path, readers: dict, fixture: bool) -> Counter:\n    counts = Counter()\n    ids, questions = set(), set()\n    for number, line in enumerate(path.read_text(encoding=\"utf-8\").splitlines(), 1):\n        try:\n            row = json.loads(line)\n            if not isinstance(row, dict) or set(row) != {\"id\", \"kind\", \"question\", \"reference_answer\", \"gold\"}:\n                raise ValueError(\"Invalid Q&A schema.\")\n            identity, kind, question = row[\"id\"], row[\"kind\"], row[\"question\"]\n            if not isinstance(identity, str) or not identity.strip() or identity in ids:\n                raise ValueError(\"Invalid or duplicate question ID.\")\n            if not isinstance(question, str) or not question.strip() or normalize(question) in questions:\n                raise ValueError(\"Invalid or duplicate question.\")\n            if not isinstance(kind, str) or kind not in FULL_COUNTS:\n                raise ValueError(\"Unknown question kind.\")\n            ids.add(identity)\n            questions.add(normalize(question))\n            if kind == \"unanswerable\":\n                if row[\"reference_answer\"] is not None or row[\"gold\"] != []:\n                    raise ValueError(\"Unanswerable rows must have null answer and empty gold.\")\n            else:\n                answer = row[\"reference_answer\"]\n                if not isinstance(answer, str) or not answer.strip():\n                    raise ValueError(\"Answerable rows need a reference answer.\")\n                check_evidence(row[\"gold\"], readers, kind)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:64",
      "kind": "block",
      "title": "Enforce the frozen label distribution",
      "path": "src/corpus_benchmark/validate.py",
      "blockId": "src/corpus_benchmark/validate.py#block14",
      "phase": "04 · Validate corpus and evidence",
      "snapshot": "import hashlib\nimport json\nfrom collections import Counter\nfrom pathlib import Path\n\nfrom pypdf import PdfReader\n\nFULL_COUNTS = {\"single\": 20, \"multi\": 5, \"unanswerable\": 5}\nFIXTURE_COUNTS = {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef normalize(text: str) -> str:\n    return \" \".join(text.casefold().split())\n\n\ndef load_corpus(manifest: Path, folder: Path, fixture: bool) -> dict:\n    docs = json.loads(manifest.read_text(encoding=\"utf-8\"))\n    minimum = 1 if fixture else 3\n    if not isinstance(docs, list) or not minimum <= len(docs) <= 5:\n        raise ValueError(\"Unexpected number of PDF documents.\")\n    readers = {}\n    pages = 0\n    for doc in docs:\n        if not isinstance(doc, dict) or set(doc) != {\"file\", \"pages\", \"sha256\", \"url\"}:\n            raise ValueError(\"Invalid document manifest record.\")\n        name = doc[\"file\"]\n        if not isinstance(name, str) or Path(name).name != name or not name.endswith(\".pdf\") or name in readers:\n            raise ValueError(\"Invalid or duplicate PDF filename.\")\n        if type(doc[\"pages\"]) is not int or doc[\"pages\"] < 1:\n            raise ValueError(f\"Invalid expected page count: {name}\")\n        if not fixture and (not isinstance(doc[\"url\"], str) or not doc[\"url\"].startswith(\"https://\")):\n            raise ValueError(f\"Missing HTTPS source URL: {name}\")\n        path = folder / name\n        if hashlib.sha256(path.read_bytes()).hexdigest() != doc[\"sha256\"]:\n            raise ValueError(f\"PDF checksum mismatch: {name}\")\n        reader = PdfReader(path)\n        if len(reader.pages) != doc[\"pages\"]:\n            raise ValueError(f\"PDF page count mismatch: {name}\")\n        readers[name] = reader\n        pages += len(reader.pages)\n    if not fixture and pages < 300:\n        raise ValueError(\"Full corpus must contain at least 300 PDF pages.\")\n    return readers\n\n\ndef check_evidence(gold: list, readers: dict, kind: str) -> None:\n    if not isinstance(gold, list):\n        raise ValueError(\"Gold evidence must be a list.\")\n    minimum = 2 if kind == \"multi\" else 1\n    if (kind == \"single\" and len(gold) != 1) or len(gold) < minimum:\n        raise ValueError(\"Wrong number of supporting pages.\")\n    seen = set()\n    for item in gold:\n        if not isinstance(item, dict) or set(item) != {\"file\", \"page\", \"anchor\"}:\n            raise ValueError(\"Invalid evidence record.\")\n        name, page, anchor = item[\"file\"], item[\"page\"], item[\"anchor\"]\n        if not isinstance(name, str) or name not in readers:\n            raise ValueError(\"Unknown evidence file.\")\n        if type(page) is not int or not 1 <= page <= len(readers[name].pages):\n            raise ValueError(\"Evidence page out of bounds.\")\n        if (name, page) in seen:\n            raise ValueError(\"Duplicate evidence page.\")\n        seen.add((name, page))\n        if not isinstance(anchor, str) or not anchor.strip():\n            raise ValueError(\"Evidence anchor must be nonempty.\")\n        text = readers[name].pages[page - 1].extract_text() or \"\"\n        if normalize(anchor) not in normalize(text):\n            raise ValueError(f\"Anchor not found: {name} page {page}.\")\n\n\ndef validate_dataset(path: Path, readers: dict, fixture: bool) -> Counter:\n    counts = Counter()\n    ids, questions = set(), set()\n    for number, line in enumerate(path.read_text(encoding=\"utf-8\").splitlines(), 1):\n        try:\n            row = json.loads(line)\n            if not isinstance(row, dict) or set(row) != {\"id\", \"kind\", \"question\", \"reference_answer\", \"gold\"}:\n                raise ValueError(\"Invalid Q&A schema.\")\n            identity, kind, question = row[\"id\"], row[\"kind\"], row[\"question\"]\n            if not isinstance(identity, str) or not identity.strip() or identity in ids:\n                raise ValueError(\"Invalid or duplicate question ID.\")\n            if not isinstance(question, str) or not question.strip() or normalize(question) in questions:\n                raise ValueError(\"Invalid or duplicate question.\")\n            if not isinstance(kind, str) or kind not in FULL_COUNTS:\n                raise ValueError(\"Unknown question kind.\")\n            ids.add(identity)\n            questions.add(normalize(question))\n            if kind == \"unanswerable\":\n                if row[\"reference_answer\"] is not None or row[\"gold\"] != []:\n                    raise ValueError(\"Unanswerable rows must have null answer and empty gold.\")\n            else:\n                answer = row[\"reference_answer\"]\n                if not isinstance(answer, str) or not answer.strip():\n                    raise ValueError(\"Answerable rows need a reference answer.\")\n                check_evidence(row[\"gold\"], readers, kind)\n            counts[kind] += 1\n        except (ValueError, TypeError, KeyError) as exc:\n            raise ValueError(f\"Row {number}: {exc}\") from exc\n    expected = FIXTURE_COUNTS if fixture else FULL_COUNTS\n    if counts != Counter(expected):\n        raise ValueError(f\"Expected question counts {expected}; got {dict(counts)}.\")\n    return counts\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/corpus_benchmark/cli.py",
      "kind": "file",
      "title": "Create src/corpus_benchmark/cli.py",
      "path": "src/corpus_benchmark/cli.py",
      "blockId": null,
      "phase": "05 · Build the CLI and exercise the dataset",
      "snapshot": "",
      "command": "touch src/corpus_benchmark/cli.py",
      "output": "Expected: empty src/corpus_benchmark/cli.py created."
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Import the CLI and benchmark contract",
      "path": "src/corpus_benchmark/cli.py",
      "blockId": "src/corpus_benchmark/cli.py#block1",
      "phase": "05 · Build the CLI and exercise the dataset",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom pypdf.errors import PdfReadError\n\nfrom .validate import load_corpus, validate_dataset\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Parse root and fixture options",
      "path": "src/corpus_benchmark/cli.py",
      "blockId": "src/corpus_benchmark/cli.py#block2",
      "phase": "05 · Build the CLI and exercise the dataset",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom pypdf.errors import PdfReadError\n\nfrom .validate import load_corpus, validate_dataset\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate a frozen document benchmark.\")\n    parser.add_argument(\"--root\", type=Path, default=Path(\".\"))\n    parser.add_argument(\"--fixture\", action=\"store_true\")\n    args = parser.parse_args()\n    root = args.root\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:68",
      "kind": "block",
      "title": "Choose fixture or full dataset paths",
      "path": "src/corpus_benchmark/cli.py",
      "blockId": "src/corpus_benchmark/cli.py#block3",
      "phase": "05 · Build the CLI and exercise the dataset",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom pypdf.errors import PdfReadError\n\nfrom .validate import load_corpus, validate_dataset\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate a frozen document benchmark.\")\n    parser.add_argument(\"--root\", type=Path, default=Path(\".\"))\n    parser.add_argument(\"--fixture\", action=\"store_true\")\n    args = parser.parse_args()\n    root = args.root\n    if args.fixture:\n        manifest, folder, dataset = root / \"fixtures/corpus.json\", root / \"fixtures\", root / \"fixtures/qa.jsonl\"\n    else:\n        manifest, folder, dataset = root / \"data/corpus.json\", root / \"data/pdfs\", root / \"evals/qa.jsonl\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Report controlled validation failures",
      "path": "src/corpus_benchmark/cli.py",
      "blockId": "src/corpus_benchmark/cli.py#block4",
      "phase": "05 · Build the CLI and exercise the dataset",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom pypdf.errors import PdfReadError\n\nfrom .validate import load_corpus, validate_dataset\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate a frozen document benchmark.\")\n    parser.add_argument(\"--root\", type=Path, default=Path(\".\"))\n    parser.add_argument(\"--fixture\", action=\"store_true\")\n    args = parser.parse_args()\n    root = args.root\n    if args.fixture:\n        manifest, folder, dataset = root / \"fixtures/corpus.json\", root / \"fixtures\", root / \"fixtures/qa.jsonl\"\n    else:\n        manifest, folder, dataset = root / \"data/corpus.json\", root / \"data/pdfs\", root / \"evals/qa.jsonl\"\n    try:\n        readers = load_corpus(manifest, folder, args.fixture)\n        counts = validate_dataset(dataset, readers, args.fixture)\n    except (OSError, ValueError, PdfReadError) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Report verified counts and success",
      "path": "src/corpus_benchmark/cli.py",
      "blockId": "src/corpus_benchmark/cli.py#block5",
      "phase": "05 · Build the CLI and exercise the dataset",
      "snapshot": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom pypdf.errors import PdfReadError\n\nfrom .validate import load_corpus, validate_dataset\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate a frozen document benchmark.\")\n    parser.add_argument(\"--root\", type=Path, default=Path(\".\"))\n    parser.add_argument(\"--fixture\", action=\"store_true\")\n    args = parser.parse_args()\n    root = args.root\n    if args.fixture:\n        manifest, folder, dataset = root / \"fixtures/corpus.json\", root / \"fixtures\", root / \"fixtures/qa.jsonl\"\n    else:\n        manifest, folder, dataset = root / \"data/corpus.json\", root / \"data/pdfs\", root / \"evals/qa.jsonl\"\n    try:\n        readers = load_corpus(manifest, folder, args.fixture)\n        counts = validate_dataset(dataset, readers, args.fixture)\n    except (OSError, ValueError, PdfReadError) as exc:\n        print(f\"Error: {exc}\", file=sys.stderr)\n        return 1\n    mode = \"FIXTURE\" if args.fixture else \"FULL CORPUS\"\n    print(f\"{mode}: {len(readers)} PDFs, {sum(len(r.pages) for r in readers.values())} pages\")\n    print(f\"Questions: {counts.total()} (single={counts['single']}, multi={counts['multi']}, unanswerable={counts['unanswerable']})\")\n    print(\"PASS: schema, counts, PDF checksums, page bounds and anchors\")\n    return 0\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "setup",
      "title": "Inspect the project source tree",
      "path": null,
      "blockId": null,
      "phase": "05 · Build the CLI and exercise the dataset",
      "snapshot": null,
      "command": "find src -type f",
      "output": "Expected: src/corpus_benchmark/__init__.py, validate.py, cli.py."
    },
    {
      "id": "step:72",
      "kind": "setup",
      "title": "Generate the dependency lock",
      "path": null,
      "blockId": null,
      "phase": "05 · Build the CLI and exercise the dataset",
      "snapshot": null,
      "command": "uv lock --python 3.12",
      "output": "Expected: resolved package versions; uv.lock generated."
    },
    {
      "id": "step:73",
      "kind": "setup",
      "title": "Install the locked project",
      "path": null,
      "blockId": null,
      "phase": "05 · Build the CLI and exercise the dataset",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Expected: corpus-benchmark, pypdf and pytest installed."
    },
    {
      "id": "step:74",
      "kind": "setup",
      "title": "Validate the synthetic two-page fixture",
      "path": null,
      "blockId": null,
      "phase": "05 · Build the CLI and exercise the dataset",
      "snapshot": null,
      "command": "uv run --locked corpus-benchmark --fixture",
      "output": "FIXTURE: 1 PDFs, 2 pages\nQuestions: 3 (single=1, multi=1, unanswerable=1)\nPASS: schema, counts, PDF checksums, page bounds and anchors"
    },
    {
      "id": "step:75",
      "kind": "setup",
      "title": "Validate the full 366-page document corpus",
      "path": null,
      "blockId": null,
      "phase": "05 · Build the CLI and exercise the dataset",
      "snapshot": null,
      "command": "uv run --locked corpus-benchmark",
      "output": "FULL CORPUS: 3 PDFs, 366 pages\nQuestions: 30 (single=20, multi=5, unanswerable=5)\nPASS: schema, counts, PDF checksums, page bounds and anchors"
    },
    {
      "id": "file:tests/test_benchmark.py",
      "kind": "file",
      "title": "Create tests/test_benchmark.py",
      "path": "tests/test_benchmark.py",
      "blockId": null,
      "phase": "06 · Automated benchmark tests",
      "snapshot": "",
      "command": "touch tests/test_benchmark.py",
      "output": "Expected: empty tests/test_benchmark.py created."
    },
    {
      "id": "step:77",
      "kind": "block",
      "title": "Import pytest and locate fixture data",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block1",
      "phase": "06 · Automated benchmark tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:78",
      "kind": "block",
      "title": "Create isolated reader and row fixtures",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block2",
      "phase": "06 · Automated benchmark tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:79",
      "kind": "block",
      "title": "Write mutated rows to temporary test files",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block3",
      "phase": "06 · Automated benchmark tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:80",
      "kind": "block",
      "title": "Test valid fixture counts and PDF access",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block4",
      "phase": "06 · Automated benchmark tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:81",
      "kind": "block",
      "title": "Parameterize invalid evidence scenarios",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block5",
      "phase": "06 · Automated benchmark tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:82",
      "kind": "block",
      "title": "Reject each invalid evidence case",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block6",
      "phase": "06 · Automated benchmark tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\ndef test_bad_evidence(tmp_path, readers, rows, field, value, error):\n    rows[0][\"gold\"][0][field] = value\n    with pytest.raises(ValueError, match=error):\n        check_rows(tmp_path, rows, readers)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:83",
      "kind": "block",
      "title": "Reject incomplete multi-page labels",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block7",
      "phase": "06 · Automated benchmark tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\ndef test_bad_evidence(tmp_path, readers, rows, field, value, error):\n    rows[0][\"gold\"][0][field] = value\n    with pytest.raises(ValueError, match=error):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_multi_requires_two_pages(tmp_path, readers, rows):\n    rows[1][\"gold\"].pop()\n    with pytest.raises(ValueError, match=\"supporting pages\"):\n        check_rows(tmp_path, rows, readers)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:84",
      "kind": "block",
      "title": "Reject duplicate supporting pages",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block8",
      "phase": "06 · Automated benchmark tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\ndef test_bad_evidence(tmp_path, readers, rows, field, value, error):\n    rows[0][\"gold\"][0][field] = value\n    with pytest.raises(ValueError, match=error):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_multi_requires_two_pages(tmp_path, readers, rows):\n    rows[1][\"gold\"].pop()\n    with pytest.raises(ValueError, match=\"supporting pages\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_page(tmp_path, readers, rows):\n    rows[1][\"gold\"][1] = rows[1][\"gold\"][0]\n    with pytest.raises(ValueError, match=\"Duplicate evidence page\"):\n        check_rows(tmp_path, rows, readers)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:85",
      "kind": "block",
      "title": "Reject invented evidence for absent facts",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block9",
      "phase": "06 · Automated benchmark tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\ndef test_bad_evidence(tmp_path, readers, rows, field, value, error):\n    rows[0][\"gold\"][0][field] = value\n    with pytest.raises(ValueError, match=error):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_multi_requires_two_pages(tmp_path, readers, rows):\n    rows[1][\"gold\"].pop()\n    with pytest.raises(ValueError, match=\"supporting pages\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_page(tmp_path, readers, rows):\n    rows[1][\"gold\"][1] = rows[1][\"gold\"][0]\n    with pytest.raises(ValueError, match=\"Duplicate evidence page\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_no_evidence(tmp_path, readers, rows):\n    rows[2][\"gold\"] = rows[0][\"gold\"]\n    with pytest.raises(ValueError, match=\"empty gold\"):\n        check_rows(tmp_path, rows, readers)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:86",
      "kind": "block",
      "title": "Reject invented answers for absent facts",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block10",
      "phase": "06 · Automated benchmark tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\ndef test_bad_evidence(tmp_path, readers, rows, field, value, error):\n    rows[0][\"gold\"][0][field] = value\n    with pytest.raises(ValueError, match=error):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_multi_requires_two_pages(tmp_path, readers, rows):\n    rows[1][\"gold\"].pop()\n    with pytest.raises(ValueError, match=\"supporting pages\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_page(tmp_path, readers, rows):\n    rows[1][\"gold\"][1] = rows[1][\"gold\"][0]\n    with pytest.raises(ValueError, match=\"Duplicate evidence page\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_no_evidence(tmp_path, readers, rows):\n    rows[2][\"gold\"] = rows[0][\"gold\"]\n    with pytest.raises(ValueError, match=\"empty gold\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_null_answer(tmp_path, readers, rows):\n    rows[2][\"reference_answer\"] = \"Invented\"\n    with pytest.raises(ValueError, match=\"null answer\"):\n        check_rows(tmp_path, rows, readers)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:87",
      "kind": "block",
      "title": "Reject duplicate benchmark IDs",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block11",
      "phase": "06 · Automated benchmark tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\ndef test_bad_evidence(tmp_path, readers, rows, field, value, error):\n    rows[0][\"gold\"][0][field] = value\n    with pytest.raises(ValueError, match=error):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_multi_requires_two_pages(tmp_path, readers, rows):\n    rows[1][\"gold\"].pop()\n    with pytest.raises(ValueError, match=\"supporting pages\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_page(tmp_path, readers, rows):\n    rows[1][\"gold\"][1] = rows[1][\"gold\"][0]\n    with pytest.raises(ValueError, match=\"Duplicate evidence page\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_no_evidence(tmp_path, readers, rows):\n    rows[2][\"gold\"] = rows[0][\"gold\"]\n    with pytest.raises(ValueError, match=\"empty gold\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_null_answer(tmp_path, readers, rows):\n    rows[2][\"reference_answer\"] = \"Invented\"\n    with pytest.raises(ValueError, match=\"null answer\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_id(tmp_path, readers, rows):\n    rows[1][\"id\"] = rows[0][\"id\"]\n    with pytest.raises(ValueError, match=\"duplicate question ID\"):\n        check_rows(tmp_path, rows, readers)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:88",
      "kind": "block",
      "title": "Reject the wrong label distribution",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block12",
      "phase": "06 · Automated benchmark tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\ndef test_bad_evidence(tmp_path, readers, rows, field, value, error):\n    rows[0][\"gold\"][0][field] = value\n    with pytest.raises(ValueError, match=error):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_multi_requires_two_pages(tmp_path, readers, rows):\n    rows[1][\"gold\"].pop()\n    with pytest.raises(ValueError, match=\"supporting pages\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_page(tmp_path, readers, rows):\n    rows[1][\"gold\"][1] = rows[1][\"gold\"][0]\n    with pytest.raises(ValueError, match=\"Duplicate evidence page\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_no_evidence(tmp_path, readers, rows):\n    rows[2][\"gold\"] = rows[0][\"gold\"]\n    with pytest.raises(ValueError, match=\"empty gold\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_null_answer(tmp_path, readers, rows):\n    rows[2][\"reference_answer\"] = \"Invented\"\n    with pytest.raises(ValueError, match=\"null answer\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_id(tmp_path, readers, rows):\n    rows[1][\"id\"] = rows[0][\"id\"]\n    with pytest.raises(ValueError, match=\"duplicate question ID\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_bad_distribution(tmp_path, readers, rows):\n    with pytest.raises(ValueError, match=\"Expected question counts\"):\n        check_rows(tmp_path, rows[:-1], readers)\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:89",
      "kind": "block",
      "title": "Report malformed JSON with its row number",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block13",
      "phase": "06 · Automated benchmark tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\ndef test_bad_evidence(tmp_path, readers, rows, field, value, error):\n    rows[0][\"gold\"][0][field] = value\n    with pytest.raises(ValueError, match=error):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_multi_requires_two_pages(tmp_path, readers, rows):\n    rows[1][\"gold\"].pop()\n    with pytest.raises(ValueError, match=\"supporting pages\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_page(tmp_path, readers, rows):\n    rows[1][\"gold\"][1] = rows[1][\"gold\"][0]\n    with pytest.raises(ValueError, match=\"Duplicate evidence page\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_no_evidence(tmp_path, readers, rows):\n    rows[2][\"gold\"] = rows[0][\"gold\"]\n    with pytest.raises(ValueError, match=\"empty gold\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_null_answer(tmp_path, readers, rows):\n    rows[2][\"reference_answer\"] = \"Invented\"\n    with pytest.raises(ValueError, match=\"null answer\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_id(tmp_path, readers, rows):\n    rows[1][\"id\"] = rows[0][\"id\"]\n    with pytest.raises(ValueError, match=\"duplicate question ID\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_bad_distribution(tmp_path, readers, rows):\n    with pytest.raises(ValueError, match=\"Expected question counts\"):\n        check_rows(tmp_path, rows[:-1], readers)\n\n\ndef test_bad_json(tmp_path, readers):\n    path = tmp_path / \"broken.jsonl\"\n    path.write_text(\"{\\n\")\n    with pytest.raises(ValueError, match=\"Row 1\"):\n        validate_dataset(path, readers, True)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:90",
      "kind": "block",
      "title": "Reject changed PDF bytes",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block14",
      "phase": "06 · Automated benchmark tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\ndef test_bad_evidence(tmp_path, readers, rows, field, value, error):\n    rows[0][\"gold\"][0][field] = value\n    with pytest.raises(ValueError, match=error):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_multi_requires_two_pages(tmp_path, readers, rows):\n    rows[1][\"gold\"].pop()\n    with pytest.raises(ValueError, match=\"supporting pages\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_page(tmp_path, readers, rows):\n    rows[1][\"gold\"][1] = rows[1][\"gold\"][0]\n    with pytest.raises(ValueError, match=\"Duplicate evidence page\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_no_evidence(tmp_path, readers, rows):\n    rows[2][\"gold\"] = rows[0][\"gold\"]\n    with pytest.raises(ValueError, match=\"empty gold\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_null_answer(tmp_path, readers, rows):\n    rows[2][\"reference_answer\"] = \"Invented\"\n    with pytest.raises(ValueError, match=\"null answer\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_id(tmp_path, readers, rows):\n    rows[1][\"id\"] = rows[0][\"id\"]\n    with pytest.raises(ValueError, match=\"duplicate question ID\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_bad_distribution(tmp_path, readers, rows):\n    with pytest.raises(ValueError, match=\"Expected question counts\"):\n        check_rows(tmp_path, rows[:-1], readers)\n\n\ndef test_bad_json(tmp_path, readers):\n    path = tmp_path / \"broken.jsonl\"\n    path.write_text(\"{\\n\")\n    with pytest.raises(ValueError, match=\"Row 1\"):\n        validate_dataset(path, readers, True)\n\n\ndef test_checksum_guard(tmp_path):\n    manifest = json.loads((FIXTURES / \"corpus.json\").read_text())\n    manifest[0][\"sha256\"] = \"0\" * 64\n    path = tmp_path / \"corpus.json\"\n    path.write_text(json.dumps(manifest))\n    with pytest.raises(ValueError, match=\"checksum mismatch\"):\n        load_corpus(path, FIXTURES, True)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:91",
      "kind": "block",
      "title": "Reject incorrect manifest page counts",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block15",
      "phase": "06 · Automated benchmark tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\ndef test_bad_evidence(tmp_path, readers, rows, field, value, error):\n    rows[0][\"gold\"][0][field] = value\n    with pytest.raises(ValueError, match=error):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_multi_requires_two_pages(tmp_path, readers, rows):\n    rows[1][\"gold\"].pop()\n    with pytest.raises(ValueError, match=\"supporting pages\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_page(tmp_path, readers, rows):\n    rows[1][\"gold\"][1] = rows[1][\"gold\"][0]\n    with pytest.raises(ValueError, match=\"Duplicate evidence page\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_no_evidence(tmp_path, readers, rows):\n    rows[2][\"gold\"] = rows[0][\"gold\"]\n    with pytest.raises(ValueError, match=\"empty gold\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_null_answer(tmp_path, readers, rows):\n    rows[2][\"reference_answer\"] = \"Invented\"\n    with pytest.raises(ValueError, match=\"null answer\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_id(tmp_path, readers, rows):\n    rows[1][\"id\"] = rows[0][\"id\"]\n    with pytest.raises(ValueError, match=\"duplicate question ID\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_bad_distribution(tmp_path, readers, rows):\n    with pytest.raises(ValueError, match=\"Expected question counts\"):\n        check_rows(tmp_path, rows[:-1], readers)\n\n\ndef test_bad_json(tmp_path, readers):\n    path = tmp_path / \"broken.jsonl\"\n    path.write_text(\"{\\n\")\n    with pytest.raises(ValueError, match=\"Row 1\"):\n        validate_dataset(path, readers, True)\n\n\ndef test_checksum_guard(tmp_path):\n    manifest = json.loads((FIXTURES / \"corpus.json\").read_text())\n    manifest[0][\"sha256\"] = \"0\" * 64\n    path = tmp_path / \"corpus.json\"\n    path.write_text(json.dumps(manifest))\n    with pytest.raises(ValueError, match=\"checksum mismatch\"):\n        load_corpus(path, FIXTURES, True)\n\n\ndef test_manifest_page_guard(tmp_path):\n    manifest = json.loads((FIXTURES / \"corpus.json\").read_text())\n    manifest[0][\"pages\"] = 3\n    path = tmp_path / \"corpus.json\"\n    path.write_text(json.dumps(manifest))\n    with pytest.raises(ValueError, match=\"page count mismatch\"):\n        load_corpus(path, FIXTURES, True)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:92",
      "kind": "block",
      "title": "Prevent fixture misuse as the full corpus",
      "path": "tests/test_benchmark.py",
      "blockId": "tests/test_benchmark.py#block16",
      "phase": "06 · Automated benchmark tests",
      "snapshot": "import json\nfrom pathlib import Path\n\nimport pytest\n\nfrom corpus_benchmark.validate import load_corpus, validate_dataset\n\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\n\n\n@pytest.fixture\ndef readers():\n    return load_corpus(FIXTURES / \"corpus.json\", FIXTURES, True)\n\n\n@pytest.fixture\ndef rows():\n    return [json.loads(line) for line in (FIXTURES / \"qa.jsonl\").read_text().splitlines()]\n\n\ndef check_rows(tmp_path, rows, readers):\n    dataset = tmp_path / \"qa.jsonl\"\n    dataset.write_text(\"\".join(json.dumps(row) + \"\\n\" for row in rows))\n    return validate_dataset(dataset, readers, True)\n\n\ndef test_fixture_success(readers):\n    counts = validate_dataset(FIXTURES / \"qa.jsonl\", readers, True)\n    assert counts == {\"single\": 1, \"multi\": 1, \"unanswerable\": 1}\n\n\ndef test_pdf_page_count(readers):\n    assert len(readers[\"tiny.pdf\"].pages) == 2\n\n\n@pytest.mark.parametrize(\"field,value,error\", [\n    (\"page\", 0, \"out of bounds\"),\n    (\"page\", 3, \"out of bounds\"),\n    (\"page\", True, \"out of bounds\"),\n    (\"file\", \"unknown.pdf\", \"Unknown evidence file\"),\n    (\"anchor\", \"nonexistent text\", \"Anchor not found\"),\n])\ndef test_bad_evidence(tmp_path, readers, rows, field, value, error):\n    rows[0][\"gold\"][0][field] = value\n    with pytest.raises(ValueError, match=error):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_multi_requires_two_pages(tmp_path, readers, rows):\n    rows[1][\"gold\"].pop()\n    with pytest.raises(ValueError, match=\"supporting pages\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_page(tmp_path, readers, rows):\n    rows[1][\"gold\"][1] = rows[1][\"gold\"][0]\n    with pytest.raises(ValueError, match=\"Duplicate evidence page\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_no_evidence(tmp_path, readers, rows):\n    rows[2][\"gold\"] = rows[0][\"gold\"]\n    with pytest.raises(ValueError, match=\"empty gold\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_unanswerable_has_null_answer(tmp_path, readers, rows):\n    rows[2][\"reference_answer\"] = \"Invented\"\n    with pytest.raises(ValueError, match=\"null answer\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_duplicate_id(tmp_path, readers, rows):\n    rows[1][\"id\"] = rows[0][\"id\"]\n    with pytest.raises(ValueError, match=\"duplicate question ID\"):\n        check_rows(tmp_path, rows, readers)\n\n\ndef test_bad_distribution(tmp_path, readers, rows):\n    with pytest.raises(ValueError, match=\"Expected question counts\"):\n        check_rows(tmp_path, rows[:-1], readers)\n\n\ndef test_bad_json(tmp_path, readers):\n    path = tmp_path / \"broken.jsonl\"\n    path.write_text(\"{\\n\")\n    with pytest.raises(ValueError, match=\"Row 1\"):\n        validate_dataset(path, readers, True)\n\n\ndef test_checksum_guard(tmp_path):\n    manifest = json.loads((FIXTURES / \"corpus.json\").read_text())\n    manifest[0][\"sha256\"] = \"0\" * 64\n    path = tmp_path / \"corpus.json\"\n    path.write_text(json.dumps(manifest))\n    with pytest.raises(ValueError, match=\"checksum mismatch\"):\n        load_corpus(path, FIXTURES, True)\n\n\ndef test_manifest_page_guard(tmp_path):\n    manifest = json.loads((FIXTURES / \"corpus.json\").read_text())\n    manifest[0][\"pages\"] = 3\n    path = tmp_path / \"corpus.json\"\n    path.write_text(json.dumps(manifest))\n    with pytest.raises(ValueError, match=\"page count mismatch\"):\n        load_corpus(path, FIXTURES, True)\n\n\ndef test_full_mode_rejects_fixture():\n    with pytest.raises(ValueError, match=\"number of PDF\"):\n        load_corpus(FIXTURES / \"corpus.json\", FIXTURES, False)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:93",
      "kind": "setup",
      "title": "Run the automated validation tests",
      "path": null,
      "blockId": null,
      "phase": "06 · Automated benchmark tests",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "Expected: 17 passed."
    },
    {
      "id": "step:94",
      "kind": "setup",
      "title": "Inspect the final source and dataset paths",
      "path": null,
      "blockId": null,
      "phase": "06 · Automated benchmark tests",
      "snapshot": null,
      "command": "find data evals fixtures src tests -maxdepth 2 -type f",
      "output": "Expected: manifest, credits, PDF files, labels, synthetic fixture, Python modules and tests (order may vary)."
    },
    {
      "id": "step:95",
      "kind": "result",
      "title": "Your finished document benchmark",
      "path": null,
      "blockId": null,
      "phase": "07 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:96",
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
      "from": "src/corpus_benchmark/cli.py#block4",
      "to": "src/corpus_benchmark/validate.py#block3",
      "evidence": "CLI calls load_corpus."
    },
    {
      "from": "src/corpus_benchmark/cli.py#block4",
      "to": "src/corpus_benchmark/validate.py#block10",
      "evidence": "CLI calls validate_dataset."
    },
    {
      "from": "src/corpus_benchmark/validate.py#block13",
      "to": "src/corpus_benchmark/validate.py#block7",
      "evidence": "validate_dataset calls check_evidence."
    },
    {
      "from": "src/corpus_benchmark/validate.py#block9",
      "to": "src/corpus_benchmark/validate.py#block2",
      "evidence": "check_evidence uses normalize to compare text."
    },
    {
      "from": "src/corpus_benchmark/validate.py#block11",
      "to": "src/corpus_benchmark/validate.py#block2",
      "evidence": "validate_dataset uses normalize and FULL_COUNTS."
    },
    {
      "from": "src/corpus_benchmark/validate.py#block14",
      "to": "src/corpus_benchmark/validate.py#block2",
      "evidence": "validate_dataset selects FIXTURE_COUNTS or FULL_COUNTS."
    },
    {
      "from": "tests/test_benchmark.py#block2",
      "to": "src/corpus_benchmark/validate.py#block3",
      "evidence": "The readers fixture calls load_corpus."
    },
    {
      "from": "tests/test_benchmark.py#block4",
      "to": "src/corpus_benchmark/validate.py#block10",
      "evidence": "The positive case calls validate_dataset."
    },
    {
      "from": "tests/test_benchmark.py#block3",
      "to": "src/corpus_benchmark/validate.py#block10",
      "evidence": "The check_rows helper calls validate_dataset."
    },
    {
      "from": "pyproject.toml#block3",
      "to": "src/corpus_benchmark/cli.py#block2",
      "evidence": "The console entry point resolves corpus_benchmark.cli:main."
    },
    {
      "from": "src/corpus_benchmark/cli.py#block3",
      "to": "data/corpus.json#block1",
      "evidence": "Full mode reads this manifest path."
    },
    {
      "from": "src/corpus_benchmark/cli.py#block3",
      "to": "fixtures/corpus.json#block1",
      "evidence": "Fixture mode reads fixtures/corpus.json."
    },
    {
      "from": "src/corpus_benchmark/cli.py#block3",
      "to": "evals/qa.jsonl#block1",
      "evidence": "Full mode reads evals/qa.jsonl."
    },
    {
      "from": "src/corpus_benchmark/cli.py#block3",
      "to": "fixtures/qa.jsonl#block1",
      "evidence": "Fixture mode reads fixtures/qa.jsonl."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
