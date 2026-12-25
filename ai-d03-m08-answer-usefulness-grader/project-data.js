window.MINI_REPLAY_DATA = {
  "revision": "ai-d03-m08-answer-usefulness-grader-1",
  "palette": {
    "Package foundations": "#65c9a8",
    "Usefulness contract": "#efb675",
    "Independent grading and rewrite": "#8aa9ef",
    "Integrated runner and fixtures": "#d2a1e6",
    "Contract tests": "#94cbe9"
  },
  "descriptions": {
    "Package foundations": "Locked actual prerequisites",
    "Usefulness contract": "Strict usefulness and outcome types",
    "Independent grading and rewrite": "Separate grading and actual bounded rewrite",
    "Integrated runner and fixtures": "Integrated runner and independent labels",
    "Contract tests": "Actual integration, rejection and SDK wire tests"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Dependencies and independent model-response labels",
    "Application": "Usefulness decision and shared rewrite credit",
    "Testing": "Actual upstream pipeline and intercepted SDK"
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
          "name": "Name the new package",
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
          "comment": "Name the new package"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Install actual upstream packages",
          "start": 9,
          "end": 15,
          "highlight": [
            [
              9,
              15
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Install actual upstream packages"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Resolve earlier local distributions",
          "start": 16,
          "end": 24,
          "highlight": [
            [
              17,
              24
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Resolve earlier local distributions"
        },
        {
          "id": "pyproject.toml#block5",
          "name": "Register the command and test group",
          "start": 25,
          "end": 31,
          "highlight": [
            [
              26,
              31
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Register the command and test group"
        }
      ]
    },
    "src/answer_usefulness/__init__.py": {
      "primary": "Package foundations",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/answer_usefulness/__init__.py#block1",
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
          "kind": "code",
          "comment": "Expose the package version"
        }
      ]
    },
    "src/answer_usefulness/schema.py": {
      "primary": "Usefulness contract",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/answer_usefulness/schema.py#block1",
          "name": "Reuse the strict grounding schema base",
          "start": 1,
          "end": 4,
          "highlight": [
            [
              1,
              4
            ]
          ],
          "domain": "Usefulness contract",
          "kind": "import",
          "comment": "Reuse the strict grounding schema base"
        },
        {
          "id": "src/answer_usefulness/schema.py#block2",
          "name": "Define the separate model judgment",
          "start": 5,
          "end": 9,
          "highlight": [
            [
              7,
              9
            ]
          ],
          "domain": "Usefulness contract",
          "kind": "type",
          "comment": "Define the separate model judgment"
        },
        {
          "id": "src/answer_usefulness/schema.py#block3",
          "name": "Define the outcome and original request",
          "start": 10,
          "end": 18,
          "highlight": [
            [
              12,
              18
            ]
          ],
          "domain": "Usefulness contract",
          "kind": "type",
          "comment": "Define the outcome and original request"
        },
        {
          "id": "src/answer_usefulness/schema.py#block4",
          "name": "Record the judgment and bounded handoff",
          "start": 19,
          "end": 23,
          "highlight": [
            [
              19,
              23
            ]
          ],
          "domain": "Usefulness contract",
          "kind": "code",
          "comment": "Record the judgment and bounded handoff"
        }
      ]
    },
    "src/answer_usefulness/grader.py": {
      "primary": "Independent grading and rewrite",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/answer_usefulness/grader.py#block1",
          "name": "Import actual support and rewrite interfaces",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Independent grading and rewrite",
          "kind": "import",
          "comment": "Import actual support and rewrite interfaces"
        },
        {
          "id": "src/answer_usefulness/grader.py#block2",
          "name": "Import direct and retrieval contracts",
          "start": 8,
          "end": 11,
          "highlight": [
            [
              8,
              11
            ]
          ],
          "domain": "Independent grading and rewrite",
          "kind": "import",
          "comment": "Import direct and retrieval contracts"
        },
        {
          "id": "src/answer_usefulness/grader.py#block3",
          "name": "Create the usefulness prompt",
          "start": 12,
          "end": 20,
          "highlight": [
            [
              14,
              20
            ]
          ],
          "domain": "Independent grading and rewrite",
          "kind": "method",
          "comment": "Create the usefulness prompt"
        },
        {
          "id": "src/answer_usefulness/grader.py#block4",
          "name": "Serialize the original question and approved answer",
          "start": 21,
          "end": 24,
          "highlight": [
            [
              21,
              24
            ]
          ],
          "domain": "Independent grading and rewrite",
          "kind": "code",
          "comment": "Serialize the original question and approved answer"
        },
        {
          "id": "src/answer_usefulness/grader.py#block5",
          "name": "Validate the accepted answer before grading",
          "start": 25,
          "end": 31,
          "highlight": [
            [
              27,
              31
            ]
          ],
          "domain": "Independent grading and rewrite",
          "kind": "method",
          "comment": "Validate the accepted answer before grading"
        },
        {
          "id": "src/answer_usefulness/grader.py#block6",
          "name": "Require a consistent factual verdict",
          "start": 32,
          "end": 38,
          "highlight": [
            [
              32,
              38
            ]
          ],
          "domain": "Independent grading and rewrite",
          "kind": "code",
          "comment": "Require a consistent factual verdict"
        },
        {
          "id": "src/answer_usefulness/grader.py#block7",
          "name": "Check exact rendered citations",
          "start": 39,
          "end": 42,
          "highlight": [
            [
              39,
              42
            ]
          ],
          "domain": "Independent grading and rewrite",
          "kind": "code",
          "comment": "Check exact rendered citations"
        },
        {
          "id": "src/answer_usefulness/grader.py#block8",
          "name": "Keep direct validation separate",
          "start": 43,
          "end": 47,
          "highlight": [
            [
              43,
              47
            ]
          ],
          "domain": "Independent grading and rewrite",
          "kind": "code",
          "comment": "Keep direct validation separate"
        },
        {
          "id": "src/answer_usefulness/grader.py#block9",
          "name": "Adapt only actual local citation records",
          "start": 48,
          "end": 54,
          "highlight": [
            [
              50,
              54
            ]
          ],
          "domain": "Independent grading and rewrite",
          "kind": "method",
          "comment": "Adapt only actual local citation records"
        },
        {
          "id": "src/answer_usefulness/grader.py#block10",
          "name": "Require a trusted bounded credit and original question",
          "start": 55,
          "end": 61,
          "highlight": [
            [
              57,
              61
            ]
          ],
          "domain": "Independent grading and rewrite",
          "kind": "method",
          "comment": "Require a trusted bounded credit and original question"
        },
        {
          "id": "src/answer_usefulness/grader.py#block11",
          "name": "Skip ineligible upstream results",
          "start": 62,
          "end": 65,
          "highlight": [
            [
              62,
              65
            ]
          ],
          "domain": "Independent grading and rewrite",
          "kind": "code",
          "comment": "Skip ineligible upstream results"
        },
        {
          "id": "src/answer_usefulness/grader.py#block12",
          "name": "Invoke and validate the separate judge",
          "start": 66,
          "end": 70,
          "highlight": [
            [
              66,
              70
            ]
          ],
          "domain": "Independent grading and rewrite",
          "kind": "code",
          "comment": "Invoke and validate the separate judge"
        },
        {
          "id": "src/answer_usefulness/grader.py#block13",
          "name": "Accept only useful answers and handle direct failure",
          "start": 71,
          "end": 76,
          "highlight": [
            [
              71,
              76
            ]
          ],
          "domain": "Independent grading and rewrite",
          "kind": "code",
          "comment": "Accept only useful answers and handle direct failure"
        },
        {
          "id": "src/answer_usefulness/grader.py#block14",
          "name": "Route a negative factual judgment through actual rewriting",
          "start": 77,
          "end": 81,
          "highlight": [
            [
              77,
              81
            ]
          ],
          "domain": "Independent grading and rewrite",
          "kind": "code",
          "comment": "Route a negative factual judgment through actual rewriting"
        }
      ]
    },
    "src/answer_usefulness/runner.py": {
      "primary": "Integrated runner and fixtures",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/answer_usefulness/runner.py#block1",
          "name": "Import the real upstream orchestration functions",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "import",
          "comment": "Import the real upstream orchestration functions"
        },
        {
          "id": "src/answer_usefulness/runner.py#block2",
          "name": "Declare the runner interface",
          "start": 9,
          "end": 15,
          "highlight": [
            [
              9,
              15
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "method",
          "comment": "Declare the runner interface"
        },
        {
          "id": "src/answer_usefulness/runner.py#block3",
          "name": "Capture actual remaining correction budget",
          "start": 16,
          "end": 21,
          "highlight": [
            [
              16,
              21
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "method",
          "comment": "Capture actual remaining correction budget"
        },
        {
          "id": "src/answer_usefulness/runner.py#block4",
          "name": "Compose the stages without starting a retry loop",
          "start": 22,
          "end": 25,
          "highlight": [
            [
              22,
              25
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "code",
          "comment": "Compose the stages without starting a retry loop"
        }
      ]
    },
    "fixtures/routes.jsonl": {
      "primary": "Integrated runner and fixtures",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "fixtures/routes.jsonl#block1",
          "name": "Label factual, direct and web routing examples",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "config",
          "comment": "Label factual, direct and web routing examples"
        }
      ]
    },
    "fixtures/corrections.jsonl": {
      "primary": "Integrated runner and fixtures",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "fixtures/corrections.jsonl#block1",
          "name": "Label over-inclusive retrieval and exhausted credit",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "config",
          "comment": "Label over-inclusive retrieval and exhausted credit"
        }
      ]
    },
    "fixtures/cases.jsonl": {
      "primary": "Integrated runner and fixtures",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "fixtures/cases.jsonl#block1",
          "name": "Label useful, off-topic, malformed and unsupported cases",
          "start": 1,
          "end": 4,
          "highlight": [
            [
              1,
              4
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "config",
          "comment": "Label useful, off-topic, malformed and unsupported cases"
        },
        {
          "id": "fixtures/cases.jsonl#block2",
          "name": "Label exhausted credit and source-free tasks",
          "start": 5,
          "end": 8,
          "highlight": [
            [
              5,
              8
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "config",
          "comment": "Label exhausted credit and source-free tasks"
        },
        {
          "id": "fixtures/cases.jsonl#block3",
          "name": "Label rejected rewrite and allowed web examples",
          "start": 9,
          "end": 11,
          "highlight": [
            [
              9,
              11
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "config",
          "comment": "Label rejected rewrite and allowed web examples"
        }
      ]
    },
    "src/answer_usefulness/fixture.py": {
      "primary": "Integrated runner and fixtures",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/answer_usefulness/fixture.py#block1",
          "name": "Import fixture and actual adapter tools",
          "start": 1,
          "end": 6,
          "highlight": [
            [
              1,
              6
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "import",
          "comment": "Import fixture and actual adapter tools"
        },
        {
          "id": "src/answer_usefulness/fixture.py#block2",
          "name": "Validate each fixture row",
          "start": 7,
          "end": 14,
          "highlight": [
            [
              9,
              14
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "method",
          "comment": "Validate each fixture row"
        },
        {
          "id": "src/answer_usefulness/fixture.py#block3",
          "name": "Validate identity and return unique cases",
          "start": 15,
          "end": 22,
          "highlight": [
            [
              15,
              22
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "code",
          "comment": "Validate identity and return unique cases"
        },
        {
          "id": "src/answer_usefulness/fixture.py#block4",
          "name": "Parse and record the actual rewrite requests",
          "start": 23,
          "end": 32,
          "highlight": [
            [
              25,
              32
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "type",
          "comment": "Parse and record the actual rewrite requests"
        },
        {
          "id": "src/answer_usefulness/fixture.py#block5",
          "name": "Select independent responses for each stage",
          "start": 33,
          "end": 39,
          "highlight": [
            [
              33,
              39
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "code",
          "comment": "Select independent responses for each stage"
        },
        {
          "id": "src/answer_usefulness/fixture.py#block6",
          "name": "Wrap fixture client in the existing adapter",
          "start": 40,
          "end": 43,
          "highlight": [
            [
              42,
              43
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "method",
          "comment": "Wrap fixture client in the existing adapter"
        }
      ]
    },
    "src/answer_usefulness/cli.py": {
      "primary": "Integrated runner and fixtures",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/answer_usefulness/cli.py#block1",
          "name": "Import configuration and fixture adapters",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "import",
          "comment": "Import configuration and fixture adapters"
        },
        {
          "id": "src/answer_usefulness/cli.py#block2",
          "name": "Import prior local retrieval and provider interfaces",
          "start": 9,
          "end": 16,
          "highlight": [
            [
              9,
              16
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "import",
          "comment": "Import prior local retrieval and provider interfaces"
        },
        {
          "id": "src/answer_usefulness/cli.py#block3",
          "name": "Declare command input and mode",
          "start": 17,
          "end": 24,
          "highlight": [
            [
              17,
              24
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "method",
          "comment": "Declare command input and mode"
        },
        {
          "id": "src/answer_usefulness/cli.py#block4",
          "name": "Expose optional fixture and authorization flags",
          "start": 25,
          "end": 32,
          "highlight": [
            [
              25,
              32
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "code",
          "comment": "Expose optional fixture and authorization flags"
        },
        {
          "id": "src/answer_usefulness/cli.py#block5",
          "name": "Validate configuration and select actual adapters",
          "start": 33,
          "end": 40,
          "highlight": [
            [
              33,
              40
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "code",
          "comment": "Validate configuration and select actual adapters"
        },
        {
          "id": "src/answer_usefulness/cli.py#block6",
          "name": "Build real upstream retrieval lazily",
          "start": 41,
          "end": 48,
          "highlight": [
            [
              41,
              48
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "method",
          "comment": "Build real upstream retrieval lazily"
        },
        {
          "id": "src/answer_usefulness/cli.py#block7",
          "name": "Run the composed stages and return controlled errors",
          "start": 49,
          "end": 54,
          "highlight": [
            [
              49,
              54
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "code",
          "comment": "Run the composed stages and return controlled errors"
        },
        {
          "id": "src/answer_usefulness/cli.py#block8",
          "name": "Serialize final decision separately from upstream diagnostics",
          "start": 55,
          "end": 62,
          "highlight": [
            [
              55,
              62
            ]
          ],
          "domain": "Integrated runner and fixtures",
          "kind": "code",
          "comment": "Serialize final decision separately from upstream diagnostics"
        }
      ]
    },
    "tests/test_usefulness.py": {
      "primary": "Contract tests",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_usefulness.py#block1",
          "name": "Import integrated testing tools",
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
          "comment": "Import integrated testing tools"
        },
        {
          "id": "tests/test_usefulness.py#block2",
          "name": "Import actual engine and locate test fixtures",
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
          "comment": "Import actual engine and locate test fixtures"
        },
        {
          "id": "tests/test_usefulness.py#block3",
          "name": "Resolve paths and prepare a real local correction callback",
          "start": 17,
          "end": 24,
          "highlight": [
            [
              17,
              24
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Resolve paths and prepare a real local correction callback"
        },
        {
          "id": "tests/test_usefulness.py#block4",
          "name": "Execute all earlier stages through installed packages",
          "start": 25,
          "end": 31,
          "highlight": [
            [
              25,
              31
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Execute all earlier stages through installed packages"
        },
        {
          "id": "tests/test_usefulness.py#block5",
          "name": "Specify independent expected outcome matrix",
          "start": 32,
          "end": 40,
          "highlight": [
            [
              33,
              40
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Specify independent expected outcome matrix"
        },
        {
          "id": "tests/test_usefulness.py#block6",
          "name": "Assert outcome, request count and shared rewrite limit",
          "start": 41,
          "end": 48,
          "highlight": [
            [
              41,
              48
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Assert outcome, request count and shared rewrite limit"
        },
        {
          "id": "tests/test_usefulness.py#block7",
          "name": "Check final accepted answer and original question",
          "start": 49,
          "end": 53,
          "highlight": [
            [
              49,
              53
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Check final accepted answer and original question"
        },
        {
          "id": "tests/test_usefulness.py#block8",
          "name": "Prove support does not imply usefulness",
          "start": 54,
          "end": 61,
          "highlight": [
            [
              56,
              61
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Prove support does not imply usefulness"
        },
        {
          "id": "tests/test_usefulness.py#block9",
          "name": "Inspect exact usefulness and rewrite payloads",
          "start": 62,
          "end": 67,
          "highlight": [
            [
              62,
              67
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Inspect exact usefulness and rewrite payloads"
        },
        {
          "id": "tests/test_usefulness.py#block10",
          "name": "Reject malformed judgment variants",
          "start": 68,
          "end": 75,
          "highlight": [
            [
              69,
              75
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Reject malformed judgment variants"
        },
        {
          "id": "tests/test_usefulness.py#block11",
          "name": "Assert every malformed reply refuses without rewriting",
          "start": 76,
          "end": 78,
          "highlight": [
            [
              76,
              78
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Assert every malformed reply refuses without rewriting"
        },
        {
          "id": "tests/test_usefulness.py#block12",
          "name": "Verify invalid credit and inconsistent approved output",
          "start": 79,
          "end": 87,
          "highlight": [
            [
              81,
              87
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Verify invalid credit and inconsistent approved output"
        },
        {
          "id": "tests/test_usefulness.py#block13",
          "name": "Verify the ineligible result never reaches a model",
          "start": 88,
          "end": 93,
          "highlight": [
            [
              88,
              93
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Verify the ineligible result never reaches a model"
        },
        {
          "id": "tests/test_usefulness.py#block14",
          "name": "Intercept real SDK requests without inference",
          "start": 94,
          "end": 103,
          "highlight": [
            [
              96,
              103
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Intercept real SDK requests without inference"
        },
        {
          "id": "tests/test_usefulness.py#block15",
          "name": "Respond independently to each actual serialized operation",
          "start": 104,
          "end": 111,
          "highlight": [
            [
              104,
              111
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Respond independently to each actual serialized operation"
        },
        {
          "id": "tests/test_usefulness.py#block16",
          "name": "Exercise real model adapter and bounded handoff",
          "start": 112,
          "end": 119,
          "highlight": [
            [
              112,
              119
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Exercise real model adapter and bounded handoff"
        },
        {
          "id": "tests/test_usefulness.py#block17",
          "name": "Verify original question across the actual wire sequence",
          "start": 120,
          "end": 122,
          "highlight": [
            [
              120,
              122
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Verify original question across the actual wire sequence"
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
        "src/answer_usefulness/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Usefulness contract",
      "ids": [
        "src/answer_usefulness/schema.py#block1",
        "src/answer_usefulness/schema.py#block2",
        "src/answer_usefulness/schema.py#block3",
        "src/answer_usefulness/schema.py#block4"
      ]
    },
    {
      "name": "03 · Independent grading and rewrite",
      "ids": [
        "src/answer_usefulness/grader.py#block1",
        "src/answer_usefulness/grader.py#block2",
        "src/answer_usefulness/grader.py#block3",
        "src/answer_usefulness/grader.py#block4",
        "src/answer_usefulness/grader.py#block5",
        "src/answer_usefulness/grader.py#block6",
        "src/answer_usefulness/grader.py#block7",
        "src/answer_usefulness/grader.py#block8",
        "src/answer_usefulness/grader.py#block9",
        "src/answer_usefulness/grader.py#block10",
        "src/answer_usefulness/grader.py#block11",
        "src/answer_usefulness/grader.py#block12",
        "src/answer_usefulness/grader.py#block13",
        "src/answer_usefulness/grader.py#block14"
      ]
    },
    {
      "name": "04 · Integrated runner and fixtures",
      "ids": [
        "src/answer_usefulness/runner.py#block1",
        "src/answer_usefulness/runner.py#block2",
        "src/answer_usefulness/runner.py#block3",
        "src/answer_usefulness/runner.py#block4",
        "fixtures/routes.jsonl#block1",
        "fixtures/corrections.jsonl#block1",
        "fixtures/cases.jsonl#block1",
        "fixtures/cases.jsonl#block2",
        "fixtures/cases.jsonl#block3",
        "src/answer_usefulness/fixture.py#block1",
        "src/answer_usefulness/fixture.py#block2",
        "src/answer_usefulness/fixture.py#block3",
        "src/answer_usefulness/fixture.py#block4",
        "src/answer_usefulness/fixture.py#block5",
        "src/answer_usefulness/fixture.py#block6",
        "src/answer_usefulness/cli.py#block1",
        "src/answer_usefulness/cli.py#block2",
        "src/answer_usefulness/cli.py#block3",
        "src/answer_usefulness/cli.py#block4",
        "src/answer_usefulness/cli.py#block5",
        "src/answer_usefulness/cli.py#block6",
        "src/answer_usefulness/cli.py#block7",
        "src/answer_usefulness/cli.py#block8"
      ]
    },
    {
      "name": "05 · Contract tests",
      "ids": [
        "tests/test_usefulness.py#block1",
        "tests/test_usefulness.py#block2",
        "tests/test_usefulness.py#block3",
        "tests/test_usefulness.py#block4",
        "tests/test_usefulness.py#block5",
        "tests/test_usefulness.py#block6",
        "tests/test_usefulness.py#block7",
        "tests/test_usefulness.py#block8",
        "tests/test_usefulness.py#block9",
        "tests/test_usefulness.py#block10",
        "tests/test_usefulness.py#block11",
        "tests/test_usefulness.py#block12",
        "tests/test_usefulness.py#block13",
        "tests/test_usefulness.py#block14",
        "tests/test_usefulness.py#block15",
        "tests/test_usefulness.py#block16",
        "tests/test_usefulness.py#block17"
      ]
    }
  ],
  "sections": [
    [
      "Build the usefulness grader",
      [
        "Package foundations",
        "Usefulness contract",
        "Independent grading and rewrite",
        "Integrated runner and fixtures"
      ]
    ],
    [
      "Verify the usefulness grader",
      [
        "Contract tests"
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
      "output": "Expected: Mini-Projects repository directory."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create the independent usefulness project",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p ai-d03-m08-answer-usefulness-grader/project",
      "output": "Expected: new project directory.",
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
      "command": "cd ai-d03-m08-answer-usefulness-grader/project",
      "output": "Expected: project working directory."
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
      "output": "Python 3.12.16 (verified)."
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
      "output": "uv 0.13.15 (verified)."
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Create source package",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p src/answer_usefulness",
      "output": "Expected: source package directory.",
      "folder": "src/answer_usefulness"
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create label fixtures",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p fixtures",
      "output": "Expected: fixture directory.",
      "folder": "fixtures"
    },
    {
      "id": "step:8",
      "kind": "setup",
      "title": "Create automated tests",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p tests",
      "output": "Expected: test directory.",
      "folder": "tests"
    },
    {
      "id": "file:pyproject.toml",
      "kind": "file",
      "title": "Create package metadata",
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
      "title": "Name the new package",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"answer-usefulness\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Install actual upstream packages",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"answer-usefulness\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"grounded-draft==0.1.0\", \"corrective-retrieval==0.1.0\",\n    \"permission-gated-web-fallback==0.1.0\", \"adaptive-router==0.1.0\",\n    \"local-retrieval==0.1.0\", \"switchable-llm==0.1.0\",\n    \"document-grader==0.1.0\", \"pydantic==2.12.5\",\n    \"httpx[socks]==0.28.1\",\n]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Resolve earlier local distributions",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"answer-usefulness\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"grounded-draft==0.1.0\", \"corrective-retrieval==0.1.0\",\n    \"permission-gated-web-fallback==0.1.0\", \"adaptive-router==0.1.0\",\n    \"local-retrieval==0.1.0\", \"switchable-llm==0.1.0\",\n    \"document-grader==0.1.0\", \"pydantic==2.12.5\",\n    \"httpx[socks]==0.28.1\",\n]\n\n[tool.uv.sources]\ngrounded-draft = {path = \"../../ai-d03-m07-grounded-draft-hallucination-grader/project\"}\ncorrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}\npermission-gated-web-fallback = {path = \"../../ai-d03-m06-permission-gated-web-fallback/project\"}\nadaptive-router = {path = \"../../ai-d03-m03-adaptive-query-router/project\"}\nlocal-retrieval = {path = \"../../ai-d03-m02-local-embedding-retrieval/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\ndocument-grader = {path = \"../../ai-d03-m04-batch-document-relevance-grader/project\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:14",
      "kind": "block",
      "title": "Register the command and test group",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block5",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"answer-usefulness\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"grounded-draft==0.1.0\", \"corrective-retrieval==0.1.0\",\n    \"permission-gated-web-fallback==0.1.0\", \"adaptive-router==0.1.0\",\n    \"local-retrieval==0.1.0\", \"switchable-llm==0.1.0\",\n    \"document-grader==0.1.0\", \"pydantic==2.12.5\",\n    \"httpx[socks]==0.28.1\",\n]\n\n[tool.uv.sources]\ngrounded-draft = {path = \"../../ai-d03-m07-grounded-draft-hallucination-grader/project\"}\ncorrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}\npermission-gated-web-fallback = {path = \"../../ai-d03-m06-permission-gated-web-fallback/project\"}\nadaptive-router = {path = \"../../ai-d03-m03-adaptive-query-router/project\"}\nlocal-retrieval = {path = \"../../ai-d03-m02-local-embedding-retrieval/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\ndocument-grader = {path = \"../../ai-d03-m04-batch-document-relevance-grader/project\"}\n\n[project.scripts]\nanswer-usefulness = \"answer_usefulness.cli:main\"\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/answer_usefulness/__init__.py",
      "kind": "file",
      "title": "Create package initializer",
      "path": "src/answer_usefulness/__init__.py",
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": "",
      "command": "touch src/answer_usefulness/__init__.py",
      "output": "Expected: empty src/answer_usefulness/__init__.py created."
    },
    {
      "id": "step:16",
      "kind": "block",
      "title": "Expose the package version",
      "path": "src/answer_usefulness/__init__.py",
      "blockId": "src/answer_usefulness/__init__.py#block1",
      "phase": "01 · Package foundations",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/answer_usefulness/schema.py",
      "kind": "file",
      "title": "Create usefulness and outcome contracts",
      "path": "src/answer_usefulness/schema.py",
      "blockId": null,
      "phase": "02 · Usefulness contract",
      "snapshot": "",
      "command": "touch src/answer_usefulness/schema.py",
      "output": "Expected: empty src/answer_usefulness/schema.py created."
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Reuse the strict grounding schema base",
      "path": "src/answer_usefulness/schema.py",
      "blockId": "src/answer_usefulness/schema.py#block1",
      "phase": "02 · Usefulness contract",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Literal\nfrom pydantic import Field\nfrom grounded_draft.schema import Contract\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Define the separate model judgment",
      "path": "src/answer_usefulness/schema.py",
      "blockId": "src/answer_usefulness/schema.py#block2",
      "phase": "02 · Usefulness contract",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Literal\nfrom pydantic import Field\nfrom grounded_draft.schema import Contract\n\n\nclass UsefulnessVerdict(Contract):\n    useful: bool\n    reason: str = Field(min_length=1, max_length=300)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Define the outcome and original request",
      "path": "src/answer_usefulness/schema.py",
      "blockId": "src/answer_usefulness/schema.py#block3",
      "phase": "02 · Usefulness contract",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Literal\nfrom pydantic import Field\nfrom grounded_draft.schema import Contract\n\n\nclass UsefulnessVerdict(Contract):\n    useful: bool\n    reason: str = Field(min_length=1, max_length=300)\n\n\n@dataclass(frozen=True)\nclass UsefulnessResult:\n    question: str\n    upstream_status: str\n    status: Literal[\"useful\", \"rewrite_ready\", \"refused\"]\n    reason: str\n    answer: str | None = None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Record the judgment and bounded handoff",
      "path": "src/answer_usefulness/schema.py",
      "blockId": "src/answer_usefulness/schema.py#block4",
      "phase": "02 · Usefulness contract",
      "snapshot": "from dataclasses import dataclass\nfrom typing import Literal\nfrom pydantic import Field\nfrom grounded_draft.schema import Contract\n\n\nclass UsefulnessVerdict(Contract):\n    useful: bool\n    reason: str = Field(min_length=1, max_length=300)\n\n\n@dataclass(frozen=True)\nclass UsefulnessResult:\n    question: str\n    upstream_status: str\n    status: Literal[\"useful\", \"rewrite_ready\", \"refused\"]\n    reason: str\n    answer: str | None = None\n    verdict: UsefulnessVerdict | None = None\n    rewritten_query: str | None = None\n    usefulness_calls: int = 0\n    rewrite_attempts: int = 0\n    remaining_rewrite_credit: int = 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/answer_usefulness/grader.py",
      "kind": "file",
      "title": "Create usefulness grading and rewrite logic",
      "path": "src/answer_usefulness/grader.py",
      "blockId": null,
      "phase": "03 · Independent grading and rewrite",
      "snapshot": "",
      "command": "touch src/answer_usefulness/grader.py",
      "output": "Expected: empty src/answer_usefulness/grader.py created."
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Import actual support and rewrite interfaces",
      "path": "src/answer_usefulness/grader.py",
      "blockId": "src/answer_usefulness/grader.py#block1",
      "phase": "03 · Independent grading and rewrite",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Import direct and retrieval contracts",
      "path": "src/answer_usefulness/grader.py",
      "blockId": "src/answer_usefulness/grader.py#block2",
      "phase": "03 · Independent grading and rewrite",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Create the usefulness prompt",
      "path": "src/answer_usefulness/grader.py",
      "blockId": "src/answer_usefulness/grader.py#block3",
      "phase": "03 · Independent grading and rewrite",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Serialize the original question and approved answer",
      "path": "src/answer_usefulness/grader.py",
      "blockId": "src/answer_usefulness/grader.py#block4",
      "phase": "03 · Independent grading and rewrite",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n    return prompt(\"usefulness\", instruction, UsefulnessVerdict, {\n        \"question\": result.question, \"answer\": result.answer,\n        \"upstream_status\": result.status,\n    })\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Validate the accepted answer before grading",
      "path": "src/answer_usefulness/grader.py",
      "blockId": "src/answer_usefulness/grader.py#block5",
      "phase": "03 · Independent grading and rewrite",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n    return prompt(\"usefulness\", instruction, UsefulnessVerdict, {\n        \"question\": result.question, \"answer\": result.answer,\n        \"upstream_status\": result.status,\n    })\n\n\ndef eligible(result: DraftResult) -> bool:\n    if not isinstance(result.answer, str) or not result.answer.strip() or len(result.answer) > 8000:\n        return False\n    if result.unsupported_texts:\n        return False\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Require a consistent factual verdict",
      "path": "src/answer_usefulness/grader.py",
      "blockId": "src/answer_usefulness/grader.py#block6",
      "phase": "03 · Independent grading and rewrite",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n    return prompt(\"usefulness\", instruction, UsefulnessVerdict, {\n        \"question\": result.question, \"answer\": result.answer,\n        \"upstream_status\": result.status,\n    })\n\n\ndef eligible(result: DraftResult) -> bool:\n    if not isinstance(result.answer, str) or not result.answer.strip() or len(result.answer) > 8000:\n        return False\n    if result.unsupported_texts:\n        return False\n    if result.status == \"grounded\":\n        if not isinstance(result.draft, GroundedDraft) or not result.draft.claims:\n            return False\n        if not isinstance(result.verdict, GroundingVerdict) or not result.verdict.grounded or result.verdict.unsupported_claims:\n            return False\n        if not result.citations or len({e.id for e in result.citations}) != len(result.citations):\n            return False\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Check exact rendered citations",
      "path": "src/answer_usefulness/grader.py",
      "blockId": "src/answer_usefulness/grader.py#block7",
      "phase": "03 · Independent grading and rewrite",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n    return prompt(\"usefulness\", instruction, UsefulnessVerdict, {\n        \"question\": result.question, \"answer\": result.answer,\n        \"upstream_status\": result.status,\n    })\n\n\ndef eligible(result: DraftResult) -> bool:\n    if not isinstance(result.answer, str) or not result.answer.strip() or len(result.answer) > 8000:\n        return False\n    if result.unsupported_texts:\n        return False\n    if result.status == \"grounded\":\n        if not isinstance(result.draft, GroundedDraft) or not result.draft.claims:\n            return False\n        if not isinstance(result.verdict, GroundingVerdict) or not result.verdict.grounded or result.verdict.unsupported_claims:\n            return False\n        if not result.citations or len({e.id for e in result.citations}) != len(result.citations):\n            return False\n        try:\n            return validate_citations(result.draft, result.citations) == result.citations and render(result.draft) == result.answer\n        except ValueError:\n            return False\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Keep direct validation separate",
      "path": "src/answer_usefulness/grader.py",
      "blockId": "src/answer_usefulness/grader.py#block8",
      "phase": "03 · Independent grading and rewrite",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n    return prompt(\"usefulness\", instruction, UsefulnessVerdict, {\n        \"question\": result.question, \"answer\": result.answer,\n        \"upstream_status\": result.status,\n    })\n\n\ndef eligible(result: DraftResult) -> bool:\n    if not isinstance(result.answer, str) or not result.answer.strip() or len(result.answer) > 8000:\n        return False\n    if result.unsupported_texts:\n        return False\n    if result.status == \"grounded\":\n        if not isinstance(result.draft, GroundedDraft) or not result.draft.claims:\n            return False\n        if not isinstance(result.verdict, GroundingVerdict) or not result.verdict.grounded or result.verdict.unsupported_claims:\n            return False\n        if not result.citations or len({e.id for e in result.citations}) != len(result.citations):\n            return False\n        try:\n            return validate_citations(result.draft, result.citations) == result.citations and render(result.draft) == result.answer\n        except ValueError:\n            return False\n    if result.status == \"direct_valid\":\n        return (isinstance(result.draft, DirectDraft) and result.draft.text == result.answer\n                and isinstance(result.verdict, DirectVerdict) and result.verdict.valid\n                and not result.verdict.introduced_claims and not result.citations)\n    return False\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Adapt only actual local citation records",
      "path": "src/answer_usefulness/grader.py",
      "blockId": "src/answer_usefulness/grader.py#block9",
      "phase": "03 · Independent grading and rewrite",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n    return prompt(\"usefulness\", instruction, UsefulnessVerdict, {\n        \"question\": result.question, \"answer\": result.answer,\n        \"upstream_status\": result.status,\n    })\n\n\ndef eligible(result: DraftResult) -> bool:\n    if not isinstance(result.answer, str) or not result.answer.strip() or len(result.answer) > 8000:\n        return False\n    if result.unsupported_texts:\n        return False\n    if result.status == \"grounded\":\n        if not isinstance(result.draft, GroundedDraft) or not result.draft.claims:\n            return False\n        if not isinstance(result.verdict, GroundingVerdict) or not result.verdict.grounded or result.verdict.unsupported_claims:\n            return False\n        if not result.citations or len({e.id for e in result.citations}) != len(result.citations):\n            return False\n        try:\n            return validate_citations(result.draft, result.citations) == result.citations and render(result.draft) == result.answer\n        except ValueError:\n            return False\n    if result.status == \"direct_valid\":\n        return (isinstance(result.draft, DirectDraft) and result.draft.text == result.answer\n                and isinstance(result.verdict, DirectVerdict) and result.verdict.valid\n                and not result.verdict.introduced_claims and not result.citations)\n    return False\n\n\ndef local_hints(result: DraftResult) -> tuple[Hit, ...]:\n    return tuple(Hit(e.id, e.file, e.page, e.text, e.score)\n                 for e in result.citations if e.source_type == \"local\"\n                 and type(e.page) is int and e.page > 0 and bool(e.file)\n                 and type(e.score) in {int, float} and isfinite(e.score))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Require a trusted bounded credit and original question",
      "path": "src/answer_usefulness/grader.py",
      "blockId": "src/answer_usefulness/grader.py#block10",
      "phase": "03 · Independent grading and rewrite",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n    return prompt(\"usefulness\", instruction, UsefulnessVerdict, {\n        \"question\": result.question, \"answer\": result.answer,\n        \"upstream_status\": result.status,\n    })\n\n\ndef eligible(result: DraftResult) -> bool:\n    if not isinstance(result.answer, str) or not result.answer.strip() or len(result.answer) > 8000:\n        return False\n    if result.unsupported_texts:\n        return False\n    if result.status == \"grounded\":\n        if not isinstance(result.draft, GroundedDraft) or not result.draft.claims:\n            return False\n        if not isinstance(result.verdict, GroundingVerdict) or not result.verdict.grounded or result.verdict.unsupported_claims:\n            return False\n        if not result.citations or len({e.id for e in result.citations}) != len(result.citations):\n            return False\n        try:\n            return validate_citations(result.draft, result.citations) == result.citations and render(result.draft) == result.answer\n        except ValueError:\n            return False\n    if result.status == \"direct_valid\":\n        return (isinstance(result.draft, DirectDraft) and result.draft.text == result.answer\n                and isinstance(result.verdict, DirectVerdict) and result.verdict.valid\n                and not result.verdict.introduced_claims and not result.citations)\n    return False\n\n\ndef local_hints(result: DraftResult) -> tuple[Hit, ...]:\n    return tuple(Hit(e.id, e.file, e.page, e.text, e.score)\n                 for e in result.citations if e.source_type == \"local\"\n                 and type(e.page) is int and e.page > 0 and bool(e.file)\n                 and type(e.score) in {int, float} and isfinite(e.score))\n\n\ndef grade_usefulness(adapter: Adapter, result: DraftResult, *, rewrite_credit: int) -> UsefulnessResult:\n    if type(rewrite_credit) is not int or rewrite_credit not in {0, 1}:\n        raise ValueError(\"invalid_rewrite_credit\")\n    if not isinstance(result.question, str) or not result.question.strip() or len(result.question) > 4000:\n        raise ValueError(\"invalid_question\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Skip ineligible upstream results",
      "path": "src/answer_usefulness/grader.py",
      "blockId": "src/answer_usefulness/grader.py#block11",
      "phase": "03 · Independent grading and rewrite",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n    return prompt(\"usefulness\", instruction, UsefulnessVerdict, {\n        \"question\": result.question, \"answer\": result.answer,\n        \"upstream_status\": result.status,\n    })\n\n\ndef eligible(result: DraftResult) -> bool:\n    if not isinstance(result.answer, str) or not result.answer.strip() or len(result.answer) > 8000:\n        return False\n    if result.unsupported_texts:\n        return False\n    if result.status == \"grounded\":\n        if not isinstance(result.draft, GroundedDraft) or not result.draft.claims:\n            return False\n        if not isinstance(result.verdict, GroundingVerdict) or not result.verdict.grounded or result.verdict.unsupported_claims:\n            return False\n        if not result.citations or len({e.id for e in result.citations}) != len(result.citations):\n            return False\n        try:\n            return validate_citations(result.draft, result.citations) == result.citations and render(result.draft) == result.answer\n        except ValueError:\n            return False\n    if result.status == \"direct_valid\":\n        return (isinstance(result.draft, DirectDraft) and result.draft.text == result.answer\n                and isinstance(result.verdict, DirectVerdict) and result.verdict.valid\n                and not result.verdict.introduced_claims and not result.citations)\n    return False\n\n\ndef local_hints(result: DraftResult) -> tuple[Hit, ...]:\n    return tuple(Hit(e.id, e.file, e.page, e.text, e.score)\n                 for e in result.citations if e.source_type == \"local\"\n                 and type(e.page) is int and e.page > 0 and bool(e.file)\n                 and type(e.score) in {int, float} and isfinite(e.score))\n\n\ndef grade_usefulness(adapter: Adapter, result: DraftResult, *, rewrite_credit: int) -> UsefulnessResult:\n    if type(rewrite_credit) is not int or rewrite_credit not in {0, 1}:\n        raise ValueError(\"invalid_rewrite_credit\")\n    if not isinstance(result.question, str) or not result.question.strip() or len(result.question) > 4000:\n        raise ValueError(\"invalid_question\")\n    state = UsefulnessResult(result.question, result.status, \"refused\", \"upstream_not_approved\",\n                             remaining_rewrite_credit=rewrite_credit)\n    if not eligible(result):\n        return state\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Invoke and validate the separate judge",
      "path": "src/answer_usefulness/grader.py",
      "blockId": "src/answer_usefulness/grader.py#block12",
      "phase": "03 · Independent grading and rewrite",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n    return prompt(\"usefulness\", instruction, UsefulnessVerdict, {\n        \"question\": result.question, \"answer\": result.answer,\n        \"upstream_status\": result.status,\n    })\n\n\ndef eligible(result: DraftResult) -> bool:\n    if not isinstance(result.answer, str) or not result.answer.strip() or len(result.answer) > 8000:\n        return False\n    if result.unsupported_texts:\n        return False\n    if result.status == \"grounded\":\n        if not isinstance(result.draft, GroundedDraft) or not result.draft.claims:\n            return False\n        if not isinstance(result.verdict, GroundingVerdict) or not result.verdict.grounded or result.verdict.unsupported_claims:\n            return False\n        if not result.citations or len({e.id for e in result.citations}) != len(result.citations):\n            return False\n        try:\n            return validate_citations(result.draft, result.citations) == result.citations and render(result.draft) == result.answer\n        except ValueError:\n            return False\n    if result.status == \"direct_valid\":\n        return (isinstance(result.draft, DirectDraft) and result.draft.text == result.answer\n                and isinstance(result.verdict, DirectVerdict) and result.verdict.valid\n                and not result.verdict.introduced_claims and not result.citations)\n    return False\n\n\ndef local_hints(result: DraftResult) -> tuple[Hit, ...]:\n    return tuple(Hit(e.id, e.file, e.page, e.text, e.score)\n                 for e in result.citations if e.source_type == \"local\"\n                 and type(e.page) is int and e.page > 0 and bool(e.file)\n                 and type(e.score) in {int, float} and isfinite(e.score))\n\n\ndef grade_usefulness(adapter: Adapter, result: DraftResult, *, rewrite_credit: int) -> UsefulnessResult:\n    if type(rewrite_credit) is not int or rewrite_credit not in {0, 1}:\n        raise ValueError(\"invalid_rewrite_credit\")\n    if not isinstance(result.question, str) or not result.question.strip() or len(result.question) > 4000:\n        raise ValueError(\"invalid_question\")\n    state = UsefulnessResult(result.question, result.status, \"refused\", \"upstream_not_approved\",\n                             remaining_rewrite_credit=rewrite_credit)\n    if not eligible(result):\n        return state\n    verdict = invoke(adapter, usefulness_prompt(result), UsefulnessVerdict)\n    state = replace(state, usefulness_calls=1, reason=\"invalid_usefulness_verdict\")\n    if not isinstance(verdict, UsefulnessVerdict) or not verdict.reason.strip():\n        return state\n    state = replace(state, verdict=verdict)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Accept only useful answers and handle direct failure",
      "path": "src/answer_usefulness/grader.py",
      "blockId": "src/answer_usefulness/grader.py#block13",
      "phase": "03 · Independent grading and rewrite",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n    return prompt(\"usefulness\", instruction, UsefulnessVerdict, {\n        \"question\": result.question, \"answer\": result.answer,\n        \"upstream_status\": result.status,\n    })\n\n\ndef eligible(result: DraftResult) -> bool:\n    if not isinstance(result.answer, str) or not result.answer.strip() or len(result.answer) > 8000:\n        return False\n    if result.unsupported_texts:\n        return False\n    if result.status == \"grounded\":\n        if not isinstance(result.draft, GroundedDraft) or not result.draft.claims:\n            return False\n        if not isinstance(result.verdict, GroundingVerdict) or not result.verdict.grounded or result.verdict.unsupported_claims:\n            return False\n        if not result.citations or len({e.id for e in result.citations}) != len(result.citations):\n            return False\n        try:\n            return validate_citations(result.draft, result.citations) == result.citations and render(result.draft) == result.answer\n        except ValueError:\n            return False\n    if result.status == \"direct_valid\":\n        return (isinstance(result.draft, DirectDraft) and result.draft.text == result.answer\n                and isinstance(result.verdict, DirectVerdict) and result.verdict.valid\n                and not result.verdict.introduced_claims and not result.citations)\n    return False\n\n\ndef local_hints(result: DraftResult) -> tuple[Hit, ...]:\n    return tuple(Hit(e.id, e.file, e.page, e.text, e.score)\n                 for e in result.citations if e.source_type == \"local\"\n                 and type(e.page) is int and e.page > 0 and bool(e.file)\n                 and type(e.score) in {int, float} and isfinite(e.score))\n\n\ndef grade_usefulness(adapter: Adapter, result: DraftResult, *, rewrite_credit: int) -> UsefulnessResult:\n    if type(rewrite_credit) is not int or rewrite_credit not in {0, 1}:\n        raise ValueError(\"invalid_rewrite_credit\")\n    if not isinstance(result.question, str) or not result.question.strip() or len(result.question) > 4000:\n        raise ValueError(\"invalid_question\")\n    state = UsefulnessResult(result.question, result.status, \"refused\", \"upstream_not_approved\",\n                             remaining_rewrite_credit=rewrite_credit)\n    if not eligible(result):\n        return state\n    verdict = invoke(adapter, usefulness_prompt(result), UsefulnessVerdict)\n    state = replace(state, usefulness_calls=1, reason=\"invalid_usefulness_verdict\")\n    if not isinstance(verdict, UsefulnessVerdict) or not verdict.reason.strip():\n        return state\n    state = replace(state, verdict=verdict)\n    if verdict.useful:\n        return replace(state, status=\"useful\", reason=\"useful_by_judge\", answer=result.answer)\n    if result.status == \"direct_valid\":\n        return replace(state, reason=\"direct_unhelpful\")\n    if not rewrite_credit:\n        return replace(state, reason=\"rewrite_credit_exhausted\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Route a negative factual judgment through actual rewriting",
      "path": "src/answer_usefulness/grader.py",
      "blockId": "src/answer_usefulness/grader.py#block14",
      "phase": "03 · Independent grading and rewrite",
      "snapshot": "from dataclasses import replace\nfrom math import isfinite\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom grounded_draft.evidence import render, validate_citations\nfrom grounded_draft.pipeline import invoke\nfrom grounded_draft.prompts import prompt\nfrom grounded_draft.schema import DraftResult, GroundedDraft, GroundingVerdict\nfrom grounded_draft.schema import DirectDraft, DirectVerdict\nfrom local_retrieval.retrieval import Hit\nfrom switchable_llm.adapter import Adapter\nfrom .schema import UsefulnessResult, UsefulnessVerdict\n\n\ndef usefulness_prompt(result: DraftResult) -> str:\n    instruction = (\n        \"Decide whether the accepted answer directly and adequately fulfills the original request. \"\n        \"Reject irrelevant, incomplete or evasive answers even if factual claims are supported. \"\n        \"For direct tasks check the requested transformation and task fulfillment. \"\n        \"Do not re-grade factual support. Give a short reason.\"\n    )\n    return prompt(\"usefulness\", instruction, UsefulnessVerdict, {\n        \"question\": result.question, \"answer\": result.answer,\n        \"upstream_status\": result.status,\n    })\n\n\ndef eligible(result: DraftResult) -> bool:\n    if not isinstance(result.answer, str) or not result.answer.strip() or len(result.answer) > 8000:\n        return False\n    if result.unsupported_texts:\n        return False\n    if result.status == \"grounded\":\n        if not isinstance(result.draft, GroundedDraft) or not result.draft.claims:\n            return False\n        if not isinstance(result.verdict, GroundingVerdict) or not result.verdict.grounded or result.verdict.unsupported_claims:\n            return False\n        if not result.citations or len({e.id for e in result.citations}) != len(result.citations):\n            return False\n        try:\n            return validate_citations(result.draft, result.citations) == result.citations and render(result.draft) == result.answer\n        except ValueError:\n            return False\n    if result.status == \"direct_valid\":\n        return (isinstance(result.draft, DirectDraft) and result.draft.text == result.answer\n                and isinstance(result.verdict, DirectVerdict) and result.verdict.valid\n                and not result.verdict.introduced_claims and not result.citations)\n    return False\n\n\ndef local_hints(result: DraftResult) -> tuple[Hit, ...]:\n    return tuple(Hit(e.id, e.file, e.page, e.text, e.score)\n                 for e in result.citations if e.source_type == \"local\"\n                 and type(e.page) is int and e.page > 0 and bool(e.file)\n                 and type(e.score) in {int, float} and isfinite(e.score))\n\n\ndef grade_usefulness(adapter: Adapter, result: DraftResult, *, rewrite_credit: int) -> UsefulnessResult:\n    if type(rewrite_credit) is not int or rewrite_credit not in {0, 1}:\n        raise ValueError(\"invalid_rewrite_credit\")\n    if not isinstance(result.question, str) or not result.question.strip() or len(result.question) > 4000:\n        raise ValueError(\"invalid_question\")\n    state = UsefulnessResult(result.question, result.status, \"refused\", \"upstream_not_approved\",\n                             remaining_rewrite_credit=rewrite_credit)\n    if not eligible(result):\n        return state\n    verdict = invoke(adapter, usefulness_prompt(result), UsefulnessVerdict)\n    state = replace(state, usefulness_calls=1, reason=\"invalid_usefulness_verdict\")\n    if not isinstance(verdict, UsefulnessVerdict) or not verdict.reason.strip():\n        return state\n    state = replace(state, verdict=verdict)\n    if verdict.useful:\n        return replace(state, status=\"useful\", reason=\"useful_by_judge\", answer=result.answer)\n    if result.status == \"direct_valid\":\n        return replace(state, reason=\"direct_unhelpful\")\n    if not rewrite_credit:\n        return replace(state, reason=\"rewrite_credit_exhausted\")\n    proposal = rewrite_once(adapter, result.question, local_hints(result))\n    state = replace(state, rewrite_attempts=1, remaining_rewrite_credit=0)\n    if proposal.query is None:\n        return replace(state, reason=\"rewrite_\" + proposal.status)\n    return replace(state, status=\"rewrite_ready\", reason=\"unhelpful_rewrite_ready\", rewritten_query=proposal.query)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/answer_usefulness/runner.py",
      "kind": "file",
      "title": "Create integrated pipeline runner",
      "path": "src/answer_usefulness/runner.py",
      "blockId": null,
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "",
      "command": "touch src/answer_usefulness/runner.py",
      "output": "Expected: empty src/answer_usefulness/runner.py created."
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Import the real upstream orchestration functions",
      "path": "src/answer_usefulness/runner.py",
      "blockId": "src/answer_usefulness/runner.py#block1",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "from collections.abc import Callable\nfrom corrective_retrieval.schema import CorrectionState\nfrom grounded_draft.pipeline import generate_and_grade\nfrom grounded_draft.schema import DraftResult\nfrom local_retrieval.records import Chunk\nfrom switchable_llm.adapter import Adapter\nfrom web_fallback.gate import ProviderFactory\nfrom web_fallback.pipeline import resolve_evidence\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Declare the runner interface",
      "path": "src/answer_usefulness/runner.py",
      "blockId": "src/answer_usefulness/runner.py#block2",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "from collections.abc import Callable\nfrom corrective_retrieval.schema import CorrectionState\nfrom grounded_draft.pipeline import generate_and_grade\nfrom grounded_draft.schema import DraftResult\nfrom local_retrieval.records import Chunk\nfrom switchable_llm.adapter import Adapter\nfrom web_fallback.gate import ProviderFactory\nfrom web_fallback.pipeline import resolve_evidence\nfrom .grader import grade_usefulness\nfrom .schema import UsefulnessResult\n\ndef run_pipeline(question: str, chunks: tuple[Chunk, ...], router: Adapter,\n                 judge: Adapter, correct: Callable[[str], CorrectionState],\n                 open_search: ProviderFactory, *, allow_web: bool = False\n                 ) -> tuple[DraftResult, UsefulnessResult, int]:\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Capture actual remaining correction budget",
      "path": "src/answer_usefulness/runner.py",
      "blockId": "src/answer_usefulness/runner.py#block3",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "from collections.abc import Callable\nfrom corrective_retrieval.schema import CorrectionState\nfrom grounded_draft.pipeline import generate_and_grade\nfrom grounded_draft.schema import DraftResult\nfrom local_retrieval.records import Chunk\nfrom switchable_llm.adapter import Adapter\nfrom web_fallback.gate import ProviderFactory\nfrom web_fallback.pipeline import resolve_evidence\nfrom .grader import grade_usefulness\nfrom .schema import UsefulnessResult\n\ndef run_pipeline(question: str, chunks: tuple[Chunk, ...], router: Adapter,\n                 judge: Adapter, correct: Callable[[str], CorrectionState],\n                 open_search: ProviderFactory, *, allow_web: bool = False\n                 ) -> tuple[DraftResult, UsefulnessResult, int]:\n    credit, previous_attempts = 1, 0\n    def capture(q):\n        nonlocal credit, previous_attempts\n        state = correct(q)\n        credit, previous_attempts = state.correction_credit, state.rewrite_attempts\n        return state\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Compose the stages without starting a retry loop",
      "path": "src/answer_usefulness/runner.py",
      "blockId": "src/answer_usefulness/runner.py#block4",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "from collections.abc import Callable\nfrom corrective_retrieval.schema import CorrectionState\nfrom grounded_draft.pipeline import generate_and_grade\nfrom grounded_draft.schema import DraftResult\nfrom local_retrieval.records import Chunk\nfrom switchable_llm.adapter import Adapter\nfrom web_fallback.gate import ProviderFactory\nfrom web_fallback.pipeline import resolve_evidence\nfrom .grader import grade_usefulness\nfrom .schema import UsefulnessResult\n\ndef run_pipeline(question: str, chunks: tuple[Chunk, ...], router: Adapter,\n                 judge: Adapter, correct: Callable[[str], CorrectionState],\n                 open_search: ProviderFactory, *, allow_web: bool = False\n                 ) -> tuple[DraftResult, UsefulnessResult, int]:\n    credit, previous_attempts = 1, 0\n    def capture(q):\n        nonlocal credit, previous_attempts\n        state = correct(q)\n        credit, previous_attempts = state.correction_credit, state.rewrite_attempts\n        return state\n    source = resolve_evidence(question, chunks, router, capture, open_search, allow_web=allow_web)\n    draft = generate_and_grade(judge, question, source)\n    decision = grade_usefulness(judge, draft, rewrite_credit=credit)\n    return draft, decision, previous_attempts\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:fixtures/routes.jsonl",
      "kind": "file",
      "title": "Create independent route labels",
      "path": "fixtures/routes.jsonl",
      "blockId": null,
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "",
      "command": "touch fixtures/routes.jsonl",
      "output": "Expected: empty fixtures/routes.jsonl created."
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Label factual, direct and web routing examples",
      "path": "fixtures/routes.jsonl",
      "blockId": "fixtures/routes.jsonl#block1",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "{\"id\": \"R1\", \"question\": \"How does an index map keys and narrow the query?\", \"datasource\": \"vectorstore\"}\n{\"id\": \"R2\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"datasource\": \"vectorstore\"}\n{\"id\": \"R3\", \"question\": \"Which backup protects data from power outages?\", \"datasource\": \"vectorstore\"}\n{\"id\": \"R4\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"datasource\": \"direct\"}\n{\"id\": \"R5\", \"question\": \"vector index\", \"datasource\": \"web\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:fixtures/corrections.jsonl",
      "kind": "file",
      "title": "Create independent relevance and correction labels",
      "path": "fixtures/corrections.jsonl",
      "blockId": null,
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "",
      "command": "touch fixtures/corrections.jsonl",
      "output": "Expected: empty fixtures/corrections.jsonl created."
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Label over-inclusive retrieval and exhausted credit",
      "path": "fixtures/corrections.jsonl",
      "blockId": "fixtures/corrections.jsonl#block1",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "{\"id\": \"C01\", \"question\": \"How does an index map keys and narrow the query?\", \"rewrite\": null, \"relevant_ids\": [\"E1\", \"E2\", \"E8\"]}\n{\"id\": \"C02\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"rewrite\": \"How does an index map keys and narrow the query?\", \"relevant_ids\": [\"E2\", \"E8\"]}\n{\"id\": \"C03\", \"question\": \"Which backup protects data from power outages?\", \"rewrite\": \"Which backup system protects against power outages?\", \"relevant_ids\": []}\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:fixtures/cases.jsonl",
      "kind": "file",
      "title": "Create independent model-response scenarios",
      "path": "fixtures/cases.jsonl",
      "blockId": null,
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "",
      "command": "touch fixtures/cases.jsonl",
      "output": "Expected: empty fixtures/cases.jsonl created."
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Label useful, off-topic, malformed and unsupported cases",
      "path": "fixtures/cases.jsonl",
      "blockId": "fixtures/cases.jsonl#block1",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "{\"id\": \"U01\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": true, \"reason\": \"Answers both requested parts.\"}, \"rewrite\": null}\n{\"id\": \"U02\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": false, \"reason\": \"Describes caching rather than the requested index lookup.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U03\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": \"false\", \"reason\": \"Off topic.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U04\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, \"verdict\": {\"grounded\": false, \"unsupported_claims\": [1]}, \"usefulness\": {\"useful\": true, \"reason\": \"Answers both requested parts.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Label exhausted credit and source-free tasks",
      "path": "fixtures/cases.jsonl",
      "blockId": "fixtures/cases.jsonl#block2",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "{\"id\": \"U01\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": true, \"reason\": \"Answers both requested parts.\"}, \"rewrite\": null}\n{\"id\": \"U02\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": false, \"reason\": \"Describes caching rather than the requested index lookup.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U03\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": \"false\", \"reason\": \"Off topic.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U04\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, \"verdict\": {\"grounded\": false, \"unsupported_claims\": [1]}, \"usefulness\": {\"useful\": true, \"reason\": \"Answers both requested parts.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U05\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"draft\": {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": false, \"reason\": \"Omits how lookup narrows the query.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U06\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"draft\": {\"text\": \"LOCAL RETRIEVAL\"}, \"verdict\": null, \"usefulness\": {\"useful\": true, \"reason\": \"Performs the requested uppercase transformation.\"}, \"rewrite\": null}\n{\"id\": \"U07\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"draft\": {\"text\": \"LOCAL RETRIEVAL\"}, \"verdict\": null, \"usefulness\": {\"useful\": false, \"reason\": \"Scripted negative direct judgment.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U08\", \"question\": \"Which backup protects data from power outages?\", \"draft\": null, \"verdict\": null, \"usefulness\": {\"useful\": true, \"reason\": \"Answers both requested parts.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Label rejected rewrite and allowed web examples",
      "path": "fixtures/cases.jsonl",
      "blockId": "fixtures/cases.jsonl#block3",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "{\"id\": \"U01\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": true, \"reason\": \"Answers both requested parts.\"}, \"rewrite\": null}\n{\"id\": \"U02\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": false, \"reason\": \"Describes caching rather than the requested index lookup.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U03\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": \"false\", \"reason\": \"Off topic.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U04\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, \"verdict\": {\"grounded\": false, \"unsupported_claims\": [1]}, \"usefulness\": {\"useful\": true, \"reason\": \"Answers both requested parts.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U05\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"draft\": {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": false, \"reason\": \"Omits how lookup narrows the query.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U06\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"draft\": {\"text\": \"LOCAL RETRIEVAL\"}, \"verdict\": null, \"usefulness\": {\"useful\": true, \"reason\": \"Performs the requested uppercase transformation.\"}, \"rewrite\": null}\n{\"id\": \"U07\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"draft\": {\"text\": \"LOCAL RETRIEVAL\"}, \"verdict\": null, \"usefulness\": {\"useful\": false, \"reason\": \"Scripted negative direct judgment.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U08\", \"question\": \"Which backup protects data from power outages?\", \"draft\": null, \"verdict\": null, \"usefulness\": {\"useful\": true, \"reason\": \"Answers both requested parts.\"}, \"rewrite\": {\"query\": \"index key mapping fast lookup narrow query relevant records\"}}\n{\"id\": \"U09\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": false, \"reason\": \"Describes caching rather than the requested index lookup.\"}, \"rewrite\": {\"query\": \"How does an index map keys and narrow the query?\"}}\n{\"id\": \"U10\", \"question\": \"How does an index map keys and narrow the query?\", \"draft\": {\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": false, \"reason\": \"Describes caching rather than the requested index lookup.\"}, \"rewrite\": \"not JSON\"}\n{\"id\": \"U11\", \"question\": \"vector index\", \"draft\": {\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}, \"verdict\": {\"grounded\": true, \"unsupported_claims\": []}, \"usefulness\": {\"useful\": true, \"reason\": \"Explains the vector index concept.\"}, \"rewrite\": null}\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/answer_usefulness/fixture.py",
      "kind": "file",
      "title": "Create a controlled adapter client",
      "path": "src/answer_usefulness/fixture.py",
      "blockId": null,
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "",
      "command": "touch src/answer_usefulness/fixture.py",
      "output": "Expected: empty src/answer_usefulness/fixture.py created."
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Import fixture and actual adapter tools",
      "path": "src/answer_usefulness/fixture.py",
      "blockId": "src/answer_usefulness/fixture.py#block1",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Validate each fixture row",
      "path": "src/answer_usefulness/fixture.py",
      "blockId": "src/answer_usefulness/fixture.py#block2",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n\n\ndef load_cases(path: Path) -> dict:\n    cases = {}\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line, object_pairs_hook=unique_keys)\n        if not isinstance(row, dict) or set(row) != {\"id\", \"question\", \"draft\", \"verdict\", \"usefulness\", \"rewrite\"}:\n            raise ValueError(\"invalid_fixture\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Validate identity and return unique cases",
      "path": "src/answer_usefulness/fixture.py",
      "blockId": "src/answer_usefulness/fixture.py#block3",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n\n\ndef load_cases(path: Path) -> dict:\n    cases = {}\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line, object_pairs_hook=unique_keys)\n        if not isinstance(row, dict) or set(row) != {\"id\", \"question\", \"draft\", \"verdict\", \"usefulness\", \"rewrite\"}:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"id\"], str) or not row[\"id\"].strip() or row[\"id\"] in cases:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"question\"], str) or not row[\"question\"].strip():\n            raise ValueError(\"invalid_fixture\")\n        cases[row[\"id\"]] = row\n    if not cases:\n        raise ValueError(\"invalid_fixture\")\n    return cases\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:54",
      "kind": "block",
      "title": "Parse and record the actual rewrite requests",
      "path": "src/answer_usefulness/fixture.py",
      "blockId": "src/answer_usefulness/fixture.py#block4",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n\n\ndef load_cases(path: Path) -> dict:\n    cases = {}\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line, object_pairs_hook=unique_keys)\n        if not isinstance(row, dict) or set(row) != {\"id\", \"question\", \"draft\", \"verdict\", \"usefulness\", \"rewrite\"}:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"id\"], str) or not row[\"id\"].strip() or row[\"id\"] in cases:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"question\"], str) or not row[\"question\"].strip():\n            raise ValueError(\"invalid_fixture\")\n        cases[row[\"id\"]] = row\n    if not cases:\n        raise ValueError(\"invalid_fixture\")\n    return cases\n\n\nclass FixtureClient:\n    def __init__(self, case: dict):\n        self.case, self.requests = case, []\n\n    def invoke(self, messages):\n        text = messages[-1][1]\n        if \"\\nREWRITE_JSON\\n\" in text:\n            data = {\"kind\": \"rewrite\", **json.loads(text.split(\"\\nREWRITE_JSON\\n\", 1)[1])}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Select independent responses for each stage",
      "path": "src/answer_usefulness/fixture.py",
      "blockId": "src/answer_usefulness/fixture.py#block5",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n\n\ndef load_cases(path: Path) -> dict:\n    cases = {}\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line, object_pairs_hook=unique_keys)\n        if not isinstance(row, dict) or set(row) != {\"id\", \"question\", \"draft\", \"verdict\", \"usefulness\", \"rewrite\"}:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"id\"], str) or not row[\"id\"].strip() or row[\"id\"] in cases:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"question\"], str) or not row[\"question\"].strip():\n            raise ValueError(\"invalid_fixture\")\n        cases[row[\"id\"]] = row\n    if not cases:\n        raise ValueError(\"invalid_fixture\")\n    return cases\n\n\nclass FixtureClient:\n    def __init__(self, case: dict):\n        self.case, self.requests = case, []\n\n    def invoke(self, messages):\n        text = messages[-1][1]\n        if \"\\nREWRITE_JSON\\n\" in text:\n            data = {\"kind\": \"rewrite\", **json.loads(text.split(\"\\nREWRITE_JSON\\n\", 1)[1])}\n        else:\n            data = json.loads(text.split(\"\\nTASK_JSON\\n\", 1)[1])\n        self.requests.append(data)\n        key = {\"draft\": \"draft\", \"grounding\": \"verdict\", \"direct\": \"draft\",\n               \"direct_judge\": \"verdict\", \"usefulness\": \"usefulness\", \"rewrite\": \"rewrite\"}[data[\"kind\"]]\n        response = self.case[key]\n        return AIMessage(content=response if isinstance(response, str) else json.dumps(response))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Wrap fixture client in the existing adapter",
      "path": "src/answer_usefulness/fixture.py",
      "blockId": "src/answer_usefulness/fixture.py#block6",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n\n\ndef load_cases(path: Path) -> dict:\n    cases = {}\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line, object_pairs_hook=unique_keys)\n        if not isinstance(row, dict) or set(row) != {\"id\", \"question\", \"draft\", \"verdict\", \"usefulness\", \"rewrite\"}:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"id\"], str) or not row[\"id\"].strip() or row[\"id\"] in cases:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"question\"], str) or not row[\"question\"].strip():\n            raise ValueError(\"invalid_fixture\")\n        cases[row[\"id\"]] = row\n    if not cases:\n        raise ValueError(\"invalid_fixture\")\n    return cases\n\n\nclass FixtureClient:\n    def __init__(self, case: dict):\n        self.case, self.requests = case, []\n\n    def invoke(self, messages):\n        text = messages[-1][1]\n        if \"\\nREWRITE_JSON\\n\" in text:\n            data = {\"kind\": \"rewrite\", **json.loads(text.split(\"\\nREWRITE_JSON\\n\", 1)[1])}\n        else:\n            data = json.loads(text.split(\"\\nTASK_JSON\\n\", 1)[1])\n        self.requests.append(data)\n        key = {\"draft\": \"draft\", \"grounding\": \"verdict\", \"direct\": \"draft\",\n               \"direct_judge\": \"verdict\", \"usefulness\": \"usefulness\", \"rewrite\": \"rewrite\"}[data[\"kind\"]]\n        response = self.case[key]\n        return AIMessage(content=response if isinstance(response, str) else json.dumps(response))\n\n\ndef fixture_adapter(case: dict) -> Adapter:\n    return Adapter(load_settings(), FixtureClient(case), \"fixture\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/answer_usefulness/cli.py",
      "kind": "file",
      "title": "Create the installed console interface",
      "path": "src/answer_usefulness/cli.py",
      "blockId": null,
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "",
      "command": "touch src/answer_usefulness/cli.py",
      "output": "Expected: empty src/answer_usefulness/cli.py created."
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Import configuration and fixture adapters",
      "path": "src/answer_usefulness/cli.py",
      "blockId": "src/answer_usefulness/cli.py#block1",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Import prior local retrieval and provider interfaces",
      "path": "src/answer_usefulness/cli.py",
      "blockId": "src/answer_usefulness/cli.py#block2",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Declare command input and mode",
      "path": "src/answer_usefulness/cli.py",
      "blockId": "src/answer_usefulness/cli.py#block3",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .runner import run_pipeline\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Answer usefulness grader\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Expose optional fixture and authorization flags",
      "path": "src/answer_usefulness/cli.py",
      "blockId": "src/answer_usefulness/cli.py#block4",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .runner import run_pipeline\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Answer usefulness grader\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--case\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--fixtures\", type=Path, default=Path(\"fixtures/cases.jsonl\"))\n    parser.add_argument(\"--route-labels\", type=Path, default=Path(\"fixtures/routes.jsonl\"))\n    parser.add_argument(\"--correction-cases\", type=Path, default=Path(\"fixtures/corrections.jsonl\"))\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Validate configuration and select actual adapters",
      "path": "src/answer_usefulness/cli.py",
      "blockId": "src/answer_usefulness/cli.py#block5",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .runner import run_pipeline\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Answer usefulness grader\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--case\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--fixtures\", type=Path, default=Path(\"fixtures/cases.jsonl\"))\n    parser.add_argument(\"--route-labels\", type=Path, default=Path(\"fixtures/routes.jsonl\"))\n    parser.add_argument(\"--correction-cases\", type=Path, default=Path(\"fixtures/corrections.jsonl\"))\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    args = parser.parse_args()\n    try:\n        allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))\n        settings = load_settings()\n        if args.live and settings.backend == \"api\" and not args.allow_api:\n            raise ValueError(\"external_chat_denied\")\n        scenario = None if args.live else load_cases(args.fixtures).get(args.case)\n        if not args.live and (scenario is None or scenario[\"question\"] != args.question):\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Build real upstream retrieval lazily",
      "path": "src/answer_usefulness/cli.py",
      "blockId": "src/answer_usefulness/cli.py#block6",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .runner import run_pipeline\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Answer usefulness grader\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--case\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--fixtures\", type=Path, default=Path(\"fixtures/cases.jsonl\"))\n    parser.add_argument(\"--route-labels\", type=Path, default=Path(\"fixtures/routes.jsonl\"))\n    parser.add_argument(\"--correction-cases\", type=Path, default=Path(\"fixtures/corrections.jsonl\"))\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    args = parser.parse_args()\n    try:\n        allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))\n        settings = load_settings()\n        if args.live and settings.backend == \"api\" and not args.allow_api:\n            raise ValueError(\"external_chat_denied\")\n        scenario = None if args.live else load_cases(args.fixtures).get(args.case)\n        if not args.live and (scenario is None or scenario[\"question\"] != args.question):\n            raise ValueError(\"invalid_case\")\n        chunks = load_chunks(args.corpus)\n        router = get_llm() if args.live else router_fixture(args.route_labels)\n        judge = router if args.live else fixture_adapter(scenario)\n        def correct(question):\n            embedder = get_embeddings(fixture=not args.live or args.fixture_embeddings)\n            index = build_index(chunks, embedder)\n            grader = router if args.live else correction_fixture(args.correction_cases)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:64",
      "kind": "block",
      "title": "Run the composed stages and return controlled errors",
      "path": "src/answer_usefulness/cli.py",
      "blockId": "src/answer_usefulness/cli.py#block7",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .runner import run_pipeline\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Answer usefulness grader\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--case\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--fixtures\", type=Path, default=Path(\"fixtures/cases.jsonl\"))\n    parser.add_argument(\"--route-labels\", type=Path, default=Path(\"fixtures/routes.jsonl\"))\n    parser.add_argument(\"--correction-cases\", type=Path, default=Path(\"fixtures/corrections.jsonl\"))\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    args = parser.parse_args()\n    try:\n        allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))\n        settings = load_settings()\n        if args.live and settings.backend == \"api\" and not args.allow_api:\n            raise ValueError(\"external_chat_denied\")\n        scenario = None if args.live else load_cases(args.fixtures).get(args.case)\n        if not args.live and (scenario is None or scenario[\"question\"] != args.question):\n            raise ValueError(\"invalid_case\")\n        chunks = load_chunks(args.corpus)\n        router = get_llm() if args.live else router_fixture(args.route_labels)\n        judge = router if args.live else fixture_adapter(scenario)\n        def correct(question):\n            embedder = get_embeddings(fixture=not args.live or args.fixture_embeddings)\n            index = build_index(chunks, embedder)\n            grader = router if args.live else correction_fixture(args.correction_cases)\n            return corrective_retrieve(grader, question, index, embedder)\n        draft, result, previous = run_pipeline(args.question, chunks, router, judge, correct,\n                                              lambda: open_provider(args.provider, \"ok\"), allow_web=allow_web)\n    except (ValueError, OSError, RetrievalError, BackendError):\n        print(\"Error: invalid input, fixture or configuration.\", file=sys.stderr)\n        return 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Serialize final decision separately from upstream diagnostics",
      "path": "src/answer_usefulness/cli.py",
      "blockId": "src/answer_usefulness/cli.py#block8",
      "phase": "04 · Integrated runner and fixtures",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom dataclasses import asdict\nfrom pathlib import Path\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .runner import run_pipeline\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Answer usefulness grader\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--case\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--fixtures\", type=Path, default=Path(\"fixtures/cases.jsonl\"))\n    parser.add_argument(\"--route-labels\", type=Path, default=Path(\"fixtures/routes.jsonl\"))\n    parser.add_argument(\"--correction-cases\", type=Path, default=Path(\"fixtures/corrections.jsonl\"))\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\", \"tavily\"), default=\"fake\")\n    args = parser.parse_args()\n    try:\n        allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))\n        settings = load_settings()\n        if args.live and settings.backend == \"api\" and not args.allow_api:\n            raise ValueError(\"external_chat_denied\")\n        scenario = None if args.live else load_cases(args.fixtures).get(args.case)\n        if not args.live and (scenario is None or scenario[\"question\"] != args.question):\n            raise ValueError(\"invalid_case\")\n        chunks = load_chunks(args.corpus)\n        router = get_llm() if args.live else router_fixture(args.route_labels)\n        judge = router if args.live else fixture_adapter(scenario)\n        def correct(question):\n            embedder = get_embeddings(fixture=not args.live or args.fixture_embeddings)\n            index = build_index(chunks, embedder)\n            grader = router if args.live else correction_fixture(args.correction_cases)\n            return corrective_retrieve(grader, question, index, embedder)\n        draft, result, previous = run_pipeline(args.question, chunks, router, judge, correct,\n                                              lambda: open_provider(args.provider, \"ok\"), allow_web=allow_web)\n    except (ValueError, OSError, RetrievalError, BackendError):\n        print(\"Error: invalid input, fixture or configuration.\", file=sys.stderr)\n        return 1\n    payload = asdict(result)\n    payload[\"verdict\"] = result.verdict.model_dump() if result.verdict is not None else None\n    payload[\"upstream_candidate\"] = draft.answer\n    payload[\"upstream_supported\"] = draft.status == \"grounded\"\n    payload[\"upstream_model_calls\"] = draft.model_calls\n    payload[\"previous_rewrite_attempts\"] = previous\n    print(json.dumps(payload, ensure_ascii=False, indent=2))\n    return 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:tests/test_usefulness.py",
      "kind": "file",
      "title": "Create independent integration tests",
      "path": "tests/test_usefulness.py",
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": "",
      "command": "touch tests/test_usefulness.py",
      "output": "Expected: empty tests/test_usefulness.py created."
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Import integrated testing tools",
      "path": "tests/test_usefulness.py",
      "blockId": "tests/test_usefulness.py#block1",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:68",
      "kind": "block",
      "title": "Import actual engine and locate test fixtures",
      "path": "tests/test_usefulness.py",
      "blockId": "tests/test_usefulness.py#block2",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Resolve paths and prepare a real local correction callback",
      "path": "tests/test_usefulness.py",
      "blockId": "tests/test_usefulness.py#block3",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Execute all earlier stages through installed packages",
      "path": "tests/test_usefulness.py",
      "blockId": "tests/test_usefulness.py#block4",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "block",
      "title": "Specify independent expected outcome matrix",
      "path": "tests/test_usefulness.py",
      "blockId": "tests/test_usefulness.py#block5",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:72",
      "kind": "block",
      "title": "Assert outcome, request count and shared rewrite limit",
      "path": "tests/test_usefulness.py",
      "blockId": "tests/test_usefulness.py#block6",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Check final accepted answer and original question",
      "path": "tests/test_usefulness.py",
      "blockId": "tests/test_usefulness.py#block7",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n    assert len(client.requests) == draft.model_calls + calls + rewrites\n    assert result.remaining_rewrite_credit == 1 - previous - rewrites\n    assert result.question == draft.question == CASES[id][\"question\"]\n    assert result.answer == (draft.answer if status == \"useful\" else None)\n    assert bool(result.rewritten_query) == (status == \"rewrite_ready\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
      "kind": "block",
      "title": "Prove support does not imply usefulness",
      "path": "tests/test_usefulness.py",
      "blockId": "tests/test_usefulness.py#block8",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n    assert len(client.requests) == draft.model_calls + calls + rewrites\n    assert result.remaining_rewrite_credit == 1 - previous - rewrites\n    assert result.question == draft.question == CASES[id][\"question\"]\n    assert result.answer == (draft.answer if status == \"useful\" else None)\n    assert bool(result.rewritten_query) == (status == \"rewrite_ready\")\n\n\ndef test_grounded_but_unhelpful():\n    draft, result, previous, client = run_case(\"U02\")\n    assert draft.verdict.grounded is True and draft.citations[0].id == \"E1\"\n    assert draft.draft.claims[0].text == draft.citations[0].text\n    assert result.verdict.useful is False and result.answer is None\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:75",
      "kind": "block",
      "title": "Inspect exact usefulness and rewrite payloads",
      "path": "tests/test_usefulness.py",
      "blockId": "tests/test_usefulness.py#block9",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n    assert len(client.requests) == draft.model_calls + calls + rewrites\n    assert result.remaining_rewrite_credit == 1 - previous - rewrites\n    assert result.question == draft.question == CASES[id][\"question\"]\n    assert result.answer == (draft.answer if status == \"useful\" else None)\n    assert bool(result.rewritten_query) == (status == \"rewrite_ready\")\n\n\ndef test_grounded_but_unhelpful():\n    draft, result, previous, client = run_case(\"U02\")\n    assert draft.verdict.grounded is True and draft.citations[0].id == \"E1\"\n    assert draft.draft.claims[0].text == draft.citations[0].text\n    assert result.verdict.useful is False and result.answer is None\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n    judge, rewrite = client.requests[-2:]\n    assert judge == {\"kind\":\"usefulness\",\"question\":draft.question,\"answer\":draft.answer,\"upstream_status\":\"grounded\"}\n    assert rewrite[\"original_question\"] == draft.question\n    assert rewrite[\"previous_relevant\"] == [{\"id\":\"E1\",\"text\":draft.citations[0].text}]\n    assert result.rewritten_query == CASES[\"U02\"][\"rewrite\"][\"query\"]\n    assert previous == 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "block",
      "title": "Reject malformed judgment variants",
      "path": "tests/test_usefulness.py",
      "blockId": "tests/test_usefulness.py#block10",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n    assert len(client.requests) == draft.model_calls + calls + rewrites\n    assert result.remaining_rewrite_credit == 1 - previous - rewrites\n    assert result.question == draft.question == CASES[id][\"question\"]\n    assert result.answer == (draft.answer if status == \"useful\" else None)\n    assert bool(result.rewritten_query) == (status == \"rewrite_ready\")\n\n\ndef test_grounded_but_unhelpful():\n    draft, result, previous, client = run_case(\"U02\")\n    assert draft.verdict.grounded is True and draft.citations[0].id == \"E1\"\n    assert draft.draft.claims[0].text == draft.citations[0].text\n    assert result.verdict.useful is False and result.answer is None\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n    judge, rewrite = client.requests[-2:]\n    assert judge == {\"kind\":\"usefulness\",\"question\":draft.question,\"answer\":draft.answer,\"upstream_status\":\"grounded\"}\n    assert rewrite[\"original_question\"] == draft.question\n    assert rewrite[\"previous_relevant\"] == [{\"id\":\"E1\",\"text\":draft.citations[0].text}]\n    assert result.rewritten_query == CASES[\"U02\"][\"rewrite\"][\"query\"]\n    assert previous == 0\n\n@pytest.mark.parametrize(\"bad\", [\n    \"not JSON\", {\"useful\":\"true\",\"reason\":\"yes\"}, {\"useful\":1,\"reason\":\"yes\"},\n    {\"useful\":True,\"reason\":\" \"}, {\"useful\":True}, {\"useful\":True,\"reason\":\"yes\",\"extra\":0},\n    '{\"useful\":true,\"useful\":false,\"reason\":\"conflict\"}', {\"useful\":True,\"reason\":\"x\"*301}])\ndef test_malformed(bad):\n    row = {**CASES[\"U01\"], \"usefulness\": bad}\n    _, result, _, client = run_case(\"U01\", case=row)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:77",
      "kind": "block",
      "title": "Assert every malformed reply refuses without rewriting",
      "path": "tests/test_usefulness.py",
      "blockId": "tests/test_usefulness.py#block11",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n    assert len(client.requests) == draft.model_calls + calls + rewrites\n    assert result.remaining_rewrite_credit == 1 - previous - rewrites\n    assert result.question == draft.question == CASES[id][\"question\"]\n    assert result.answer == (draft.answer if status == \"useful\" else None)\n    assert bool(result.rewritten_query) == (status == \"rewrite_ready\")\n\n\ndef test_grounded_but_unhelpful():\n    draft, result, previous, client = run_case(\"U02\")\n    assert draft.verdict.grounded is True and draft.citations[0].id == \"E1\"\n    assert draft.draft.claims[0].text == draft.citations[0].text\n    assert result.verdict.useful is False and result.answer is None\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n    judge, rewrite = client.requests[-2:]\n    assert judge == {\"kind\":\"usefulness\",\"question\":draft.question,\"answer\":draft.answer,\"upstream_status\":\"grounded\"}\n    assert rewrite[\"original_question\"] == draft.question\n    assert rewrite[\"previous_relevant\"] == [{\"id\":\"E1\",\"text\":draft.citations[0].text}]\n    assert result.rewritten_query == CASES[\"U02\"][\"rewrite\"][\"query\"]\n    assert previous == 0\n\n@pytest.mark.parametrize(\"bad\", [\n    \"not JSON\", {\"useful\":\"true\",\"reason\":\"yes\"}, {\"useful\":1,\"reason\":\"yes\"},\n    {\"useful\":True,\"reason\":\" \"}, {\"useful\":True}, {\"useful\":True,\"reason\":\"yes\",\"extra\":0},\n    '{\"useful\":true,\"useful\":false,\"reason\":\"conflict\"}', {\"useful\":True,\"reason\":\"x\"*301}])\ndef test_malformed(bad):\n    row = {**CASES[\"U01\"], \"usefulness\": bad}\n    _, result, _, client = run_case(\"U01\", case=row)\n    assert (result.status,result.reason,result.answer) == (\"refused\",\"invalid_usefulness_verdict\",None)\n    assert result.verdict is None and result.rewrite_attempts == 0\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:78",
      "kind": "block",
      "title": "Verify invalid credit and inconsistent approved output",
      "path": "tests/test_usefulness.py",
      "blockId": "tests/test_usefulness.py#block12",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n    assert len(client.requests) == draft.model_calls + calls + rewrites\n    assert result.remaining_rewrite_credit == 1 - previous - rewrites\n    assert result.question == draft.question == CASES[id][\"question\"]\n    assert result.answer == (draft.answer if status == \"useful\" else None)\n    assert bool(result.rewritten_query) == (status == \"rewrite_ready\")\n\n\ndef test_grounded_but_unhelpful():\n    draft, result, previous, client = run_case(\"U02\")\n    assert draft.verdict.grounded is True and draft.citations[0].id == \"E1\"\n    assert draft.draft.claims[0].text == draft.citations[0].text\n    assert result.verdict.useful is False and result.answer is None\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n    judge, rewrite = client.requests[-2:]\n    assert judge == {\"kind\":\"usefulness\",\"question\":draft.question,\"answer\":draft.answer,\"upstream_status\":\"grounded\"}\n    assert rewrite[\"original_question\"] == draft.question\n    assert rewrite[\"previous_relevant\"] == [{\"id\":\"E1\",\"text\":draft.citations[0].text}]\n    assert result.rewritten_query == CASES[\"U02\"][\"rewrite\"][\"query\"]\n    assert previous == 0\n\n@pytest.mark.parametrize(\"bad\", [\n    \"not JSON\", {\"useful\":\"true\",\"reason\":\"yes\"}, {\"useful\":1,\"reason\":\"yes\"},\n    {\"useful\":True,\"reason\":\" \"}, {\"useful\":True}, {\"useful\":True,\"reason\":\"yes\",\"extra\":0},\n    '{\"useful\":true,\"useful\":false,\"reason\":\"conflict\"}', {\"useful\":True,\"reason\":\"x\"*301}])\ndef test_malformed(bad):\n    row = {**CASES[\"U01\"], \"usefulness\": bad}\n    _, result, _, client = run_case(\"U01\", case=row)\n    assert (result.status,result.reason,result.answer) == (\"refused\",\"invalid_usefulness_verdict\",None)\n    assert result.verdict is None and result.rewrite_attempts == 0\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\"]\n\n\ndef test_invalid_credit_and_tampering():\n    draft, _, _, _ = run_case(\"U01\")\n    adapter = fixture_adapter(CASES[\"U01\"])\n    for credit in (True, -1, 2, \"1\"):\n        with pytest.raises(ValueError, match=\"invalid_rewrite_credit\"):\n            grade_usefulness(adapter, draft, rewrite_credit=credit)\n    bad = replace(draft, answer=\"unvalidated text\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:79",
      "kind": "block",
      "title": "Verify the ineligible result never reaches a model",
      "path": "tests/test_usefulness.py",
      "blockId": "tests/test_usefulness.py#block13",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n    assert len(client.requests) == draft.model_calls + calls + rewrites\n    assert result.remaining_rewrite_credit == 1 - previous - rewrites\n    assert result.question == draft.question == CASES[id][\"question\"]\n    assert result.answer == (draft.answer if status == \"useful\" else None)\n    assert bool(result.rewritten_query) == (status == \"rewrite_ready\")\n\n\ndef test_grounded_but_unhelpful():\n    draft, result, previous, client = run_case(\"U02\")\n    assert draft.verdict.grounded is True and draft.citations[0].id == \"E1\"\n    assert draft.draft.claims[0].text == draft.citations[0].text\n    assert result.verdict.useful is False and result.answer is None\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n    judge, rewrite = client.requests[-2:]\n    assert judge == {\"kind\":\"usefulness\",\"question\":draft.question,\"answer\":draft.answer,\"upstream_status\":\"grounded\"}\n    assert rewrite[\"original_question\"] == draft.question\n    assert rewrite[\"previous_relevant\"] == [{\"id\":\"E1\",\"text\":draft.citations[0].text}]\n    assert result.rewritten_query == CASES[\"U02\"][\"rewrite\"][\"query\"]\n    assert previous == 0\n\n@pytest.mark.parametrize(\"bad\", [\n    \"not JSON\", {\"useful\":\"true\",\"reason\":\"yes\"}, {\"useful\":1,\"reason\":\"yes\"},\n    {\"useful\":True,\"reason\":\" \"}, {\"useful\":True}, {\"useful\":True,\"reason\":\"yes\",\"extra\":0},\n    '{\"useful\":true,\"useful\":false,\"reason\":\"conflict\"}', {\"useful\":True,\"reason\":\"x\"*301}])\ndef test_malformed(bad):\n    row = {**CASES[\"U01\"], \"usefulness\": bad}\n    _, result, _, client = run_case(\"U01\", case=row)\n    assert (result.status,result.reason,result.answer) == (\"refused\",\"invalid_usefulness_verdict\",None)\n    assert result.verdict is None and result.rewrite_attempts == 0\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\"]\n\n\ndef test_invalid_credit_and_tampering():\n    draft, _, _, _ = run_case(\"U01\")\n    adapter = fixture_adapter(CASES[\"U01\"])\n    for credit in (True, -1, 2, \"1\"):\n        with pytest.raises(ValueError, match=\"invalid_rewrite_credit\"):\n            grade_usefulness(adapter, draft, rewrite_credit=credit)\n    bad = replace(draft, answer=\"unvalidated text\")\n    result = grade_usefulness(adapter, bad, rewrite_credit=1)\n    assert result.reason == \"upstream_not_approved\" and result.answer is None\n    assert not adapter.client.requests\n    draft, result, _, client = run_case(\"U11\", allow_web=False)\n    assert draft.status == \"insufficient_evidence\" and result.usefulness_calls == 0\n    assert not client.requests\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:80",
      "kind": "block",
      "title": "Intercept real SDK requests without inference",
      "path": "tests/test_usefulness.py",
      "blockId": "tests/test_usefulness.py#block14",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n    assert len(client.requests) == draft.model_calls + calls + rewrites\n    assert result.remaining_rewrite_credit == 1 - previous - rewrites\n    assert result.question == draft.question == CASES[id][\"question\"]\n    assert result.answer == (draft.answer if status == \"useful\" else None)\n    assert bool(result.rewritten_query) == (status == \"rewrite_ready\")\n\n\ndef test_grounded_but_unhelpful():\n    draft, result, previous, client = run_case(\"U02\")\n    assert draft.verdict.grounded is True and draft.citations[0].id == \"E1\"\n    assert draft.draft.claims[0].text == draft.citations[0].text\n    assert result.verdict.useful is False and result.answer is None\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n    judge, rewrite = client.requests[-2:]\n    assert judge == {\"kind\":\"usefulness\",\"question\":draft.question,\"answer\":draft.answer,\"upstream_status\":\"grounded\"}\n    assert rewrite[\"original_question\"] == draft.question\n    assert rewrite[\"previous_relevant\"] == [{\"id\":\"E1\",\"text\":draft.citations[0].text}]\n    assert result.rewritten_query == CASES[\"U02\"][\"rewrite\"][\"query\"]\n    assert previous == 0\n\n@pytest.mark.parametrize(\"bad\", [\n    \"not JSON\", {\"useful\":\"true\",\"reason\":\"yes\"}, {\"useful\":1,\"reason\":\"yes\"},\n    {\"useful\":True,\"reason\":\" \"}, {\"useful\":True}, {\"useful\":True,\"reason\":\"yes\",\"extra\":0},\n    '{\"useful\":true,\"useful\":false,\"reason\":\"conflict\"}', {\"useful\":True,\"reason\":\"x\"*301}])\ndef test_malformed(bad):\n    row = {**CASES[\"U01\"], \"usefulness\": bad}\n    _, result, _, client = run_case(\"U01\", case=row)\n    assert (result.status,result.reason,result.answer) == (\"refused\",\"invalid_usefulness_verdict\",None)\n    assert result.verdict is None and result.rewrite_attempts == 0\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\"]\n\n\ndef test_invalid_credit_and_tampering():\n    draft, _, _, _ = run_case(\"U01\")\n    adapter = fixture_adapter(CASES[\"U01\"])\n    for credit in (True, -1, 2, \"1\"):\n        with pytest.raises(ValueError, match=\"invalid_rewrite_credit\"):\n            grade_usefulness(adapter, draft, rewrite_credit=credit)\n    bad = replace(draft, answer=\"unvalidated text\")\n    result = grade_usefulness(adapter, bad, rewrite_credit=1)\n    assert result.reason == \"upstream_not_approved\" and result.answer is None\n    assert not adapter.client.requests\n    draft, result, _, client = run_case(\"U11\", allow_web=False)\n    assert draft.status == \"insufficient_evidence\" and result.usefulness_calls == 0\n    assert not client.requests\n\n\ndef test_actual_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    original = upstream.ChatOllama\n    requests = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        data = json.loads(request.content)\n        assert data[\"model\"] == \"llama3.1:8b\" and data[\"options\"][\"temperature\"] == 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:81",
      "kind": "block",
      "title": "Respond independently to each actual serialized operation",
      "path": "tests/test_usefulness.py",
      "blockId": "tests/test_usefulness.py#block15",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n    assert len(client.requests) == draft.model_calls + calls + rewrites\n    assert result.remaining_rewrite_credit == 1 - previous - rewrites\n    assert result.question == draft.question == CASES[id][\"question\"]\n    assert result.answer == (draft.answer if status == \"useful\" else None)\n    assert bool(result.rewritten_query) == (status == \"rewrite_ready\")\n\n\ndef test_grounded_but_unhelpful():\n    draft, result, previous, client = run_case(\"U02\")\n    assert draft.verdict.grounded is True and draft.citations[0].id == \"E1\"\n    assert draft.draft.claims[0].text == draft.citations[0].text\n    assert result.verdict.useful is False and result.answer is None\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n    judge, rewrite = client.requests[-2:]\n    assert judge == {\"kind\":\"usefulness\",\"question\":draft.question,\"answer\":draft.answer,\"upstream_status\":\"grounded\"}\n    assert rewrite[\"original_question\"] == draft.question\n    assert rewrite[\"previous_relevant\"] == [{\"id\":\"E1\",\"text\":draft.citations[0].text}]\n    assert result.rewritten_query == CASES[\"U02\"][\"rewrite\"][\"query\"]\n    assert previous == 0\n\n@pytest.mark.parametrize(\"bad\", [\n    \"not JSON\", {\"useful\":\"true\",\"reason\":\"yes\"}, {\"useful\":1,\"reason\":\"yes\"},\n    {\"useful\":True,\"reason\":\" \"}, {\"useful\":True}, {\"useful\":True,\"reason\":\"yes\",\"extra\":0},\n    '{\"useful\":true,\"useful\":false,\"reason\":\"conflict\"}', {\"useful\":True,\"reason\":\"x\"*301}])\ndef test_malformed(bad):\n    row = {**CASES[\"U01\"], \"usefulness\": bad}\n    _, result, _, client = run_case(\"U01\", case=row)\n    assert (result.status,result.reason,result.answer) == (\"refused\",\"invalid_usefulness_verdict\",None)\n    assert result.verdict is None and result.rewrite_attempts == 0\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\"]\n\n\ndef test_invalid_credit_and_tampering():\n    draft, _, _, _ = run_case(\"U01\")\n    adapter = fixture_adapter(CASES[\"U01\"])\n    for credit in (True, -1, 2, \"1\"):\n        with pytest.raises(ValueError, match=\"invalid_rewrite_credit\"):\n            grade_usefulness(adapter, draft, rewrite_credit=credit)\n    bad = replace(draft, answer=\"unvalidated text\")\n    result = grade_usefulness(adapter, bad, rewrite_credit=1)\n    assert result.reason == \"upstream_not_approved\" and result.answer is None\n    assert not adapter.client.requests\n    draft, result, _, client = run_case(\"U11\", allow_web=False)\n    assert draft.status == \"insufficient_evidence\" and result.usefulness_calls == 0\n    assert not client.requests\n\n\ndef test_actual_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    original = upstream.ChatOllama\n    requests = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        data = json.loads(request.content)\n        assert data[\"model\"] == \"llama3.1:8b\" and data[\"options\"][\"temperature\"] == 0\n        text = data[\"messages\"][-1][\"content\"]\n        if \"\\nREWRITE_JSON\\n\" in text:\n            payload = {\"kind\":\"rewrite\", **json.loads(text.split(\"\\nREWRITE_JSON\\n\",1)[1])}\n        else:\n            payload = json.loads(text.split(\"\\nTASK_JSON\\n\",1)[1])\n        requests.append(payload)\n        key = {\"draft\":\"draft\",\"grounding\":\"verdict\",\"usefulness\":\"usefulness\",\"rewrite\":\"rewrite\"}[payload[\"kind\"]]\n        reply = json.dumps(CASES[\"U02\"][key])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:82",
      "kind": "block",
      "title": "Exercise real model adapter and bounded handoff",
      "path": "tests/test_usefulness.py",
      "blockId": "tests/test_usefulness.py#block16",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n    assert len(client.requests) == draft.model_calls + calls + rewrites\n    assert result.remaining_rewrite_credit == 1 - previous - rewrites\n    assert result.question == draft.question == CASES[id][\"question\"]\n    assert result.answer == (draft.answer if status == \"useful\" else None)\n    assert bool(result.rewritten_query) == (status == \"rewrite_ready\")\n\n\ndef test_grounded_but_unhelpful():\n    draft, result, previous, client = run_case(\"U02\")\n    assert draft.verdict.grounded is True and draft.citations[0].id == \"E1\"\n    assert draft.draft.claims[0].text == draft.citations[0].text\n    assert result.verdict.useful is False and result.answer is None\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n    judge, rewrite = client.requests[-2:]\n    assert judge == {\"kind\":\"usefulness\",\"question\":draft.question,\"answer\":draft.answer,\"upstream_status\":\"grounded\"}\n    assert rewrite[\"original_question\"] == draft.question\n    assert rewrite[\"previous_relevant\"] == [{\"id\":\"E1\",\"text\":draft.citations[0].text}]\n    assert result.rewritten_query == CASES[\"U02\"][\"rewrite\"][\"query\"]\n    assert previous == 0\n\n@pytest.mark.parametrize(\"bad\", [\n    \"not JSON\", {\"useful\":\"true\",\"reason\":\"yes\"}, {\"useful\":1,\"reason\":\"yes\"},\n    {\"useful\":True,\"reason\":\" \"}, {\"useful\":True}, {\"useful\":True,\"reason\":\"yes\",\"extra\":0},\n    '{\"useful\":true,\"useful\":false,\"reason\":\"conflict\"}', {\"useful\":True,\"reason\":\"x\"*301}])\ndef test_malformed(bad):\n    row = {**CASES[\"U01\"], \"usefulness\": bad}\n    _, result, _, client = run_case(\"U01\", case=row)\n    assert (result.status,result.reason,result.answer) == (\"refused\",\"invalid_usefulness_verdict\",None)\n    assert result.verdict is None and result.rewrite_attempts == 0\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\"]\n\n\ndef test_invalid_credit_and_tampering():\n    draft, _, _, _ = run_case(\"U01\")\n    adapter = fixture_adapter(CASES[\"U01\"])\n    for credit in (True, -1, 2, \"1\"):\n        with pytest.raises(ValueError, match=\"invalid_rewrite_credit\"):\n            grade_usefulness(adapter, draft, rewrite_credit=credit)\n    bad = replace(draft, answer=\"unvalidated text\")\n    result = grade_usefulness(adapter, bad, rewrite_credit=1)\n    assert result.reason == \"upstream_not_approved\" and result.answer is None\n    assert not adapter.client.requests\n    draft, result, _, client = run_case(\"U11\", allow_web=False)\n    assert draft.status == \"insufficient_evidence\" and result.usefulness_calls == 0\n    assert not client.requests\n\n\ndef test_actual_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    original = upstream.ChatOllama\n    requests = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        data = json.loads(request.content)\n        assert data[\"model\"] == \"llama3.1:8b\" and data[\"options\"][\"temperature\"] == 0\n        text = data[\"messages\"][-1][\"content\"]\n        if \"\\nREWRITE_JSON\\n\" in text:\n            payload = {\"kind\":\"rewrite\", **json.loads(text.split(\"\\nREWRITE_JSON\\n\",1)[1])}\n        else:\n            payload = json.loads(text.split(\"\\nTASK_JSON\\n\",1)[1])\n        requests.append(payload)\n        key = {\"draft\":\"draft\",\"grounding\":\"verdict\",\"usefulness\":\"usefulness\",\"rewrite\":\"rewrite\"}[payload[\"kind\"]]\n        reply = json.dumps(CASES[\"U02\"][key])\n        return httpx.Response(200, json={\"model\":\"llama3.1:8b\",\"message\":{\"role\":\"assistant\",\"content\":reply},\"done\":True})\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(upstream, \"ChatOllama\", factory)\n    draft, result, _, _ = run_case(\"U02\", adapter=upstream.get_llm())\n    assert result.status == \"rewrite_ready\" and result.answer is None\n    assert [p[\"kind\"] for p in requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:83",
      "kind": "block",
      "title": "Verify original question across the actual wire sequence",
      "path": "tests/test_usefulness.py",
      "blockId": "tests/test_usefulness.py#block17",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom dataclasses import replace\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom adaptive_router.fixture import fixture_adapter as router_fixture\nfrom corrective_retrieval.fixture import fixture_adapter as correction_fixture\nfrom corrective_retrieval.pipeline import corrective_retrieve\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom local_retrieval.retrieval import build_index\nfrom web_fallback.cli import open_provider\nfrom answer_usefulness.fixture import fixture_adapter, load_cases\nfrom answer_usefulness.grader import grade_usefulness\nfrom answer_usefulness.runner import run_pipeline\nROOT = Path(__file__).resolve().parents[3]\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\"\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nCASES = load_cases(FIXTURES / \"cases.jsonl\")\n\ndef run_case(id, *, case=None, allow_web=False, adapter=None):\n    row = CASES[id] if case is None else case\n    chunks = load_chunks(CORPUS)\n    judge = adapter if adapter is not None else fixture_adapter(row)\n    def correct(q):\n        embedder = get_embeddings(fixture=True)\n        return corrective_retrieve(correction_fixture(FIXTURES / \"corrections.jsonl\"), q, build_index(chunks, embedder), embedder)\n    draft, result, previous = run_pipeline(row[\"question\"], chunks, router_fixture(FIXTURES / \"routes.jsonl\"),\n                                          judge, correct, lambda: open_provider(\"fake\", \"ok\"), allow_web=allow_web)\n    return draft, result, previous, judge.client\n\n@pytest.mark.parametrize(\"id,upstream_status,status,reason,calls,rewrites,previous\", [\n    (\"U01\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U02\",\"grounded\",\"rewrite_ready\",\"unhelpful_rewrite_ready\",1,1,0),\n    (\"U03\",\"grounded\",\"refused\",\"invalid_usefulness_verdict\",1,0,0),\n    (\"U04\",\"invalid\",\"refused\",\"upstream_not_approved\",0,0,0),\n    (\"U05\",\"grounded\",\"refused\",\"rewrite_credit_exhausted\",1,0,1),\n    (\"U06\",\"direct_valid\",\"useful\",\"useful_by_judge\",1,0,0),\n    (\"U07\",\"direct_valid\",\"refused\",\"direct_unhelpful\",1,0,0),\n    (\"U08\",\"insufficient_evidence\",\"refused\",\"upstream_not_approved\",0,0,1),\n    (\"U09\",\"grounded\",\"refused\",\"rewrite_unchanged\",1,1,0),\n    (\"U10\",\"grounded\",\"refused\",\"rewrite_invalid_output\",1,1,0),\n    (\"U11\",\"grounded\",\"useful\",\"useful_by_judge\",1,0,0)])\ndef test_scenarios(id, upstream_status, status, reason, calls, rewrites, previous):\n    draft, result, earlier, client = run_case(id, allow_web=id == \"U11\")\n    assert (draft.status,result.status,result.reason) == (upstream_status,status,reason)\n    assert (result.usefulness_calls,result.rewrite_attempts,earlier) == (calls,rewrites,previous)\n    assert len(client.requests) == draft.model_calls + calls + rewrites\n    assert result.remaining_rewrite_credit == 1 - previous - rewrites\n    assert result.question == draft.question == CASES[id][\"question\"]\n    assert result.answer == (draft.answer if status == \"useful\" else None)\n    assert bool(result.rewritten_query) == (status == \"rewrite_ready\")\n\n\ndef test_grounded_but_unhelpful():\n    draft, result, previous, client = run_case(\"U02\")\n    assert draft.verdict.grounded is True and draft.citations[0].id == \"E1\"\n    assert draft.draft.claims[0].text == draft.citations[0].text\n    assert result.verdict.useful is False and result.answer is None\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n    judge, rewrite = client.requests[-2:]\n    assert judge == {\"kind\":\"usefulness\",\"question\":draft.question,\"answer\":draft.answer,\"upstream_status\":\"grounded\"}\n    assert rewrite[\"original_question\"] == draft.question\n    assert rewrite[\"previous_relevant\"] == [{\"id\":\"E1\",\"text\":draft.citations[0].text}]\n    assert result.rewritten_query == CASES[\"U02\"][\"rewrite\"][\"query\"]\n    assert previous == 0\n\n@pytest.mark.parametrize(\"bad\", [\n    \"not JSON\", {\"useful\":\"true\",\"reason\":\"yes\"}, {\"useful\":1,\"reason\":\"yes\"},\n    {\"useful\":True,\"reason\":\" \"}, {\"useful\":True}, {\"useful\":True,\"reason\":\"yes\",\"extra\":0},\n    '{\"useful\":true,\"useful\":false,\"reason\":\"conflict\"}', {\"useful\":True,\"reason\":\"x\"*301}])\ndef test_malformed(bad):\n    row = {**CASES[\"U01\"], \"usefulness\": bad}\n    _, result, _, client = run_case(\"U01\", case=row)\n    assert (result.status,result.reason,result.answer) == (\"refused\",\"invalid_usefulness_verdict\",None)\n    assert result.verdict is None and result.rewrite_attempts == 0\n    assert [p[\"kind\"] for p in client.requests] == [\"draft\",\"grounding\",\"usefulness\"]\n\n\ndef test_invalid_credit_and_tampering():\n    draft, _, _, _ = run_case(\"U01\")\n    adapter = fixture_adapter(CASES[\"U01\"])\n    for credit in (True, -1, 2, \"1\"):\n        with pytest.raises(ValueError, match=\"invalid_rewrite_credit\"):\n            grade_usefulness(adapter, draft, rewrite_credit=credit)\n    bad = replace(draft, answer=\"unvalidated text\")\n    result = grade_usefulness(adapter, bad, rewrite_credit=1)\n    assert result.reason == \"upstream_not_approved\" and result.answer is None\n    assert not adapter.client.requests\n    draft, result, _, client = run_case(\"U11\", allow_web=False)\n    assert draft.status == \"insufficient_evidence\" and result.usefulness_calls == 0\n    assert not client.requests\n\n\ndef test_actual_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\", \"local\")\n    original = upstream.ChatOllama\n    requests = []\n    def handler(request):\n        assert str(request.url) == \"http://127.0.0.1:11434/api/chat\"\n        data = json.loads(request.content)\n        assert data[\"model\"] == \"llama3.1:8b\" and data[\"options\"][\"temperature\"] == 0\n        text = data[\"messages\"][-1][\"content\"]\n        if \"\\nREWRITE_JSON\\n\" in text:\n            payload = {\"kind\":\"rewrite\", **json.loads(text.split(\"\\nREWRITE_JSON\\n\",1)[1])}\n        else:\n            payload = json.loads(text.split(\"\\nTASK_JSON\\n\",1)[1])\n        requests.append(payload)\n        key = {\"draft\":\"draft\",\"grounding\":\"verdict\",\"usefulness\":\"usefulness\",\"rewrite\":\"rewrite\"}[payload[\"kind\"]]\n        reply = json.dumps(CASES[\"U02\"][key])\n        return httpx.Response(200, json={\"model\":\"llama3.1:8b\",\"message\":{\"role\":\"assistant\",\"content\":reply},\"done\":True})\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"] = httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(upstream, \"ChatOllama\", factory)\n    draft, result, _, _ = run_case(\"U02\", adapter=upstream.get_llm())\n    assert result.status == \"rewrite_ready\" and result.answer is None\n    assert [p[\"kind\"] for p in requests] == [\"draft\",\"grounding\",\"usefulness\",\"rewrite\"]\n    assert all(p[\"question\"] == draft.question for p in requests[:-1])\n    assert requests[-1][\"original_question\"] == draft.question\n    assert result.rewritten_query == CASES[\"U02\"][\"rewrite\"][\"query\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:84",
      "kind": "setup",
      "title": "Inspect authored files",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "find src tests fixtures -type f \\( -name \"*.py\" -o -name \"*.jsonl\" \\) | sort",
      "output": "fixtures/cases.jsonl\nfixtures/corrections.jsonl\nfixtures/routes.jsonl\nsrc/answer_usefulness/__init__.py\nsrc/answer_usefulness/cli.py\nsrc/answer_usefulness/fixture.py\nsrc/answer_usefulness/grader.py\nsrc/answer_usefulness/runner.py\nsrc/answer_usefulness/schema.py\ntests/test_usefulness.py"
    },
    {
      "id": "step:85",
      "kind": "setup",
      "title": "Inspect the complete metadata",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"answer-usefulness\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"grounded-draft==0.1.0\", \"corrective-retrieval==0.1.0\",\n    \"permission-gated-web-fallback==0.1.0\", \"adaptive-router==0.1.0\",\n    \"local-retrieval==0.1.0\", \"switchable-llm==0.1.0\",\n    \"document-grader==0.1.0\", \"pydantic==2.12.5\",\n    \"httpx[socks]==0.28.1\",\n]\n\n[tool.uv.sources]\ngrounded-draft = {path = \"../../ai-d03-m07-grounded-draft-hallucination-grader/project\"}\ncorrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}\npermission-gated-web-fallback = {path = \"../../ai-d03-m06-permission-gated-web-fallback/project\"}\nadaptive-router = {path = \"../../ai-d03-m03-adaptive-query-router/project\"}\nlocal-retrieval = {path = \"../../ai-d03-m02-local-embedding-retrieval/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\ndocument-grader = {path = \"../../ai-d03-m04-batch-document-relevance-grader/project\"}\n\n[project.scripts]\nanswer-usefulness = \"answer_usefulness.cli:main\"\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]"
    },
    {
      "id": "step:86",
      "kind": "setup",
      "title": "Lock the dependency graph",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "uv lock --python 3.12",
      "output": "Observed: 60 packages resolved; uv.lock created."
    },
    {
      "id": "step:87",
      "kind": "setup",
      "title": "Install the locked environment",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Observed: locked environment installed."
    },
    {
      "id": "step:88",
      "kind": "setup",
      "title": "Inspect the installed project directory",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "ls -a",
      "output": "Expected includes .venv, fixtures, pyproject.toml, src, tests and uv.lock."
    },
    {
      "id": "step:89",
      "kind": "setup",
      "title": "Accept a genuinely useful grounded answer",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U01 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"question\": \"How does an index map keys and narrow the query?\",\n  \"upstream_status\": \"grounded\",\n  \"status\": \"useful\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\",\n  \"verdict\": {\n    \"useful\": true,\n    \"reason\": \"Answers both requested parts.\"\n  },\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 1,\n  \"upstream_candidate\": \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\",\n  \"upstream_supported\": true,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 0\n}"
    },
    {
      "id": "step:90",
      "kind": "setup",
      "title": "Route a supported but off-topic answer to rewriting",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U02 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"question\": \"How does an index map keys and narrow the query?\",\n  \"upstream_status\": \"grounded\",\n  \"status\": \"rewrite_ready\",\n  \"reason\": \"unhelpful_rewrite_ready\",\n  \"answer\": null,\n  \"verdict\": {\n    \"useful\": false,\n    \"reason\": \"Describes caching rather than the requested index lookup.\"\n  },\n  \"rewritten_query\": \"index key mapping fast lookup narrow query relevant records\",\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 1,\n  \"remaining_rewrite_credit\": 0,\n  \"upstream_candidate\": \"Cache stores repeated query results in memory. [E1]\",\n  \"upstream_supported\": true,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 0\n}"
    },
    {
      "id": "step:91",
      "kind": "setup",
      "title": "Reject an invalid usefulness Boolean",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U03 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"question\": \"How does an index map keys and narrow the query?\",\n  \"upstream_status\": \"grounded\",\n  \"status\": \"refused\",\n  \"reason\": \"invalid_usefulness_verdict\",\n  \"answer\": null,\n  \"verdict\": null,\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 1,\n  \"upstream_candidate\": \"Cache stores repeated query results in memory. [E1]\",\n  \"upstream_supported\": true,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 0\n}"
    },
    {
      "id": "step:92",
      "kind": "setup",
      "title": "Skip unsupported factual claims",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U04 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"question\": \"How does an index map keys and narrow the query?\",\n  \"upstream_status\": \"invalid\",\n  \"status\": \"refused\",\n  \"reason\": \"upstream_not_approved\",\n  \"answer\": null,\n  \"verdict\": null,\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 0,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 1,\n  \"upstream_candidate\": null,\n  \"upstream_supported\": false,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 0\n}"
    },
    {
      "id": "step:93",
      "kind": "setup",
      "title": "Refuse when earlier correction already used the rewrite credit",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U05 'How does the query lookup work, not the cache, vector, model or backup?'",
      "output": "{\n  \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\",\n  \"upstream_status\": \"grounded\",\n  \"status\": \"refused\",\n  \"reason\": \"rewrite_credit_exhausted\",\n  \"answer\": null,\n  \"verdict\": {\n    \"useful\": false,\n    \"reason\": \"Omits how lookup narrows the query.\"\n  },\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 0,\n  \"upstream_candidate\": \"Index maps keys to fast lookup. [E2]\",\n  \"upstream_supported\": true,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 1\n}"
    },
    {
      "id": "step:94",
      "kind": "setup",
      "title": "Accept an independently validated direct task",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U06 'Uppercase this text: \"local retrieval\"'",
      "output": "{\n  \"question\": \"Uppercase this text: \\\"local retrieval\\\"\",\n  \"upstream_status\": \"direct_valid\",\n  \"status\": \"useful\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"LOCAL RETRIEVAL\",\n  \"verdict\": {\n    \"useful\": true,\n    \"reason\": \"Performs the requested uppercase transformation.\"\n  },\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 1,\n  \"upstream_candidate\": \"LOCAL RETRIEVAL\",\n  \"upstream_supported\": false,\n  \"upstream_model_calls\": 1,\n  \"previous_rewrite_attempts\": 0\n}"
    },
    {
      "id": "step:95",
      "kind": "setup",
      "title": "Refuse a direct task on negative usefulness",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U07 'Uppercase this text: \"local retrieval\"'",
      "output": "{\n  \"question\": \"Uppercase this text: \\\"local retrieval\\\"\",\n  \"upstream_status\": \"direct_valid\",\n  \"status\": \"refused\",\n  \"reason\": \"direct_unhelpful\",\n  \"answer\": null,\n  \"verdict\": {\n    \"useful\": false,\n    \"reason\": \"Scripted negative direct judgment.\"\n  },\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 1,\n  \"upstream_candidate\": \"LOCAL RETRIEVAL\",\n  \"upstream_supported\": false,\n  \"upstream_model_calls\": 1,\n  \"previous_rewrite_attempts\": 0\n}"
    },
    {
      "id": "step:96",
      "kind": "setup",
      "title": "Skip insufficient evidence",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U08 'Which backup protects data from power outages?'",
      "output": "{\n  \"question\": \"Which backup protects data from power outages?\",\n  \"upstream_status\": \"insufficient_evidence\",\n  \"status\": \"refused\",\n  \"reason\": \"upstream_not_approved\",\n  \"answer\": null,\n  \"verdict\": null,\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 0,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 0,\n  \"upstream_candidate\": null,\n  \"upstream_supported\": false,\n  \"upstream_model_calls\": 0,\n  \"previous_rewrite_attempts\": 1\n}"
    },
    {
      "id": "step:97",
      "kind": "setup",
      "title": "Consume credit on an unchanged rewrite",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U09 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"question\": \"How does an index map keys and narrow the query?\",\n  \"upstream_status\": \"grounded\",\n  \"status\": \"refused\",\n  \"reason\": \"rewrite_unchanged\",\n  \"answer\": null,\n  \"verdict\": {\n    \"useful\": false,\n    \"reason\": \"Describes caching rather than the requested index lookup.\"\n  },\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 1,\n  \"remaining_rewrite_credit\": 0,\n  \"upstream_candidate\": \"Cache stores repeated query results in memory. [E1]\",\n  \"upstream_supported\": true,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 0\n}"
    },
    {
      "id": "step:98",
      "kind": "setup",
      "title": "Consume credit on malformed rewrite output",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U10 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"question\": \"How does an index map keys and narrow the query?\",\n  \"upstream_status\": \"grounded\",\n  \"status\": \"refused\",\n  \"reason\": \"rewrite_invalid_output\",\n  \"answer\": null,\n  \"verdict\": {\n    \"useful\": false,\n    \"reason\": \"Describes caching rather than the requested index lookup.\"\n  },\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 1,\n  \"remaining_rewrite_credit\": 0,\n  \"upstream_candidate\": \"Cache stores repeated query results in memory. [E1]\",\n  \"upstream_supported\": true,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 0\n}"
    },
    {
      "id": "step:99",
      "kind": "setup",
      "title": "Accept a useful permitted web answer",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked answer-usefulness --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --route-labels fixtures/routes.jsonl --correction-cases fixtures/corrections.jsonl --case U11 'vector index'",
      "output": "{\n  \"question\": \"vector index\",\n  \"upstream_status\": \"grounded\",\n  \"status\": \"useful\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"An index organizes vectors for similarity search. [W1]\",\n  \"verdict\": {\n    \"useful\": true,\n    \"reason\": \"Explains the vector index concept.\"\n  },\n  \"rewritten_query\": null,\n  \"usefulness_calls\": 1,\n  \"rewrite_attempts\": 0,\n  \"remaining_rewrite_credit\": 1,\n  \"upstream_candidate\": \"An index organizes vectors for similarity search. [W1]\",\n  \"upstream_supported\": true,\n  \"upstream_model_calls\": 2,\n  \"previous_rewrite_attempts\": 0\n}"
    },
    {
      "id": "step:100",
      "kind": "setup",
      "title": "Run the independent usefulness and rewrite contract tests",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "22 passed (actual verified result; timing varies)."
    },
    {
      "id": "step:101",
      "kind": "setup",
      "title": "Optional: run actual configured local inference",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "uv run --locked answer-usefulness --live --fixture-embeddings --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json 'How does an index map keys and narrow the query?'",
      "output": "Expected: actual model-dependent result or controlled refusal with configured Ollama. Not executed."
    },
    {
      "id": "step:102",
      "kind": "result",
      "title": "Your finished answer usefulness grader",
      "path": null,
      "blockId": null,
      "phase": "06 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:103",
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
      "from": "src/answer_usefulness/grader.py#block4",
      "to": "src/answer_usefulness/schema.py#block2",
      "evidence": "The actual serializer embeds the strict usefulness contract."
    },
    {
      "from": "src/answer_usefulness/grader.py#block12",
      "to": "src/answer_usefulness/grader.py#block4",
      "evidence": "Judge invokes the original-question prompt."
    },
    {
      "from": "src/answer_usefulness/grader.py#block12",
      "to": "src/answer_usefulness/schema.py#block2",
      "evidence": "Strict invocation parses the separate usefulness verdict."
    },
    {
      "from": "src/answer_usefulness/grader.py#block11",
      "to": "src/answer_usefulness/grader.py#block6",
      "evidence": "Eligibility requires a consistent prior factual outcome."
    },
    {
      "from": "src/answer_usefulness/grader.py#block11",
      "to": "src/answer_usefulness/grader.py#block8",
      "evidence": "Eligibility separately checks direct result consistency."
    },
    {
      "from": "src/answer_usefulness/grader.py#block6",
      "to": "src/answer_usefulness/grader.py#block7",
      "evidence": "Factual eligibility confirms exact rendered citations."
    },
    {
      "from": "src/answer_usefulness/grader.py#block13",
      "to": "src/answer_usefulness/schema.py#block4",
      "evidence": "Promotes unchanged answer or refuses."
    },
    {
      "from": "src/answer_usefulness/grader.py#block14",
      "to": "src/answer_usefulness/grader.py#block9",
      "evidence": "Actual rewriter consumes local citation hints."
    },
    {
      "from": "src/answer_usefulness/grader.py#block14",
      "to": "src/answer_usefulness/schema.py#block4",
      "evidence": "Records consumed credit and proposal."
    },
    {
      "from": "src/answer_usefulness/runner.py#block4",
      "to": "src/answer_usefulness/runner.py#block3",
      "evidence": "Actual resolver invokes wrapped correction callback."
    },
    {
      "from": "src/answer_usefulness/runner.py#block4",
      "to": "src/answer_usefulness/grader.py#block10",
      "evidence": "Grader receives the captured remaining credit."
    },
    {
      "from": "src/answer_usefulness/cli.py#block8",
      "to": "src/answer_usefulness/runner.py#block4",
      "evidence": "CLI runs actual composed workflow and serializes outcomes."
    },
    {
      "from": "tests/test_usefulness.py#block8",
      "to": "src/answer_usefulness/grader.py#block13",
      "evidence": "Tests true cache claim rejected independently."
    },
    {
      "from": "tests/test_usefulness.py#block9",
      "to": "src/answer_usefulness/grader.py#block4",
      "evidence": "Inspects original question and approved candidate."
    },
    {
      "from": "tests/test_usefulness.py#block11",
      "to": "src/answer_usefulness/grader.py#block12",
      "evidence": "Invalid judgment never rewrites."
    },
    {
      "from": "tests/test_usefulness.py#block13",
      "to": "src/answer_usefulness/grader.py#block11",
      "evidence": "Tampered or denied results cannot reach the judge."
    },
    {
      "from": "tests/test_usefulness.py#block16",
      "to": "src/answer_usefulness/grader.py#block14",
      "evidence": "Actual SDK mock-wire includes real rewrite serialization."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": [],
  "legacyIdMap": {}
};
