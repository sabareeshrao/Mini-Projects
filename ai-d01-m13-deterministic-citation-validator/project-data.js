window.MINI_REPLAY_DATA={
  "revision": "ai-d01-m13-deterministic-citation-validator-1",
  "palette": {
    "Connect prior packages": "#65c9a8",
    "Parse citation markers": "#e6bd72",
    "Validate citations": "#efb675",
    "Integrate real reports": "#8aa9ef",
    "Test and verify": "#8fc5d4"
  },
  "descriptions": {
    "Connect prior packages": "Connect prior packages",
    "Parse citation markers": "Parse citation markers",
    "Validate citations": "Validate citations",
    "Integrate real reports": "Integrate real reports",
    "Test and verify": "Test and verify"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Locked previous dependencies",
    "Application": "Marker parsing and structural validation",
    "Testing": "Actual automated checks"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Connect prior packages",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Select the pinned build backend",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Connect prior packages",
          "kind": "config",
          "comment": "Select the pinned build backend"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Require the actual sibling interfaces",
          "start": 5,
          "end": 10,
          "highlight": [
            [
              5,
              10
            ]
          ],
          "domain": "Connect prior packages",
          "kind": "config",
          "comment": "Require the actual sibling interfaces"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Register the validator command",
          "start": 12,
          "end": 16,
          "highlight": [
            [
              12,
              16
            ]
          ],
          "domain": "Connect prior packages",
          "kind": "config",
          "comment": "Register the validator command"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Resolve earlier research packages",
          "start": 18,
          "end": 25,
          "highlight": [
            [
              18,
              25
            ]
          ],
          "domain": "Connect prior packages",
          "kind": "config",
          "comment": "Resolve earlier research packages"
        },
        {
          "id": "pyproject.toml#block5",
          "name": "Connect the registry writer and metrics",
          "start": 26,
          "end": 31,
          "highlight": [
            [
              26,
              31
            ]
          ],
          "domain": "Connect prior packages",
          "kind": "config",
          "comment": "Connect the registry writer and metrics"
        },
        {
          "id": "pyproject.toml#block6",
          "name": "Pin pytest for this project",
          "start": 33,
          "end": 34,
          "highlight": [
            [
              33,
              34
            ]
          ],
          "domain": "Connect prior packages",
          "kind": "config",
          "comment": "Pin pytest for this project"
        }
      ]
    },
    "src/citation_validator/__init__.py": {
      "primary": "Connect prior packages",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/citation_validator/__init__.py#block1",
          "name": "Expose the validator package version",
          "start": 1,
          "end": 2,
          "highlight": [
            [
              1,
              2
            ]
          ],
          "domain": "Connect prior packages",
          "kind": "logic",
          "comment": "Expose the validator package version"
        }
      ]
    },
    "src/citation_validator/parsing.py": {
      "primary": "Parse citation markers",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/citation_validator/parsing.py#block1",
          "name": "Import regular expression tools",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Parse citation markers",
          "kind": "logic",
          "comment": "Import regular expression tools"
        },
        {
          "id": "src/citation_validator/parsing.py#block2",
          "name": "Define the marker and sentence grammar",
          "start": 5,
          "end": 9,
          "highlight": [
            [
              5,
              9
            ]
          ],
          "domain": "Parse citation markers",
          "kind": "logic",
          "comment": "Define the marker and sentence grammar"
        },
        {
          "id": "src/citation_validator/parsing.py#block3",
          "name": "Create a typed marker record",
          "start": 12,
          "end": 17,
          "highlight": [
            [
              12,
              17
            ]
          ],
          "domain": "Parse citation markers",
          "kind": "logic",
          "comment": "Create a typed marker record"
        },
        {
          "id": "src/citation_validator/parsing.py#block4",
          "name": "Find candidates while honoring escapes",
          "start": 20,
          "end": 25,
          "highlight": [
            [
              20,
              25
            ]
          ],
          "domain": "Parse citation markers",
          "kind": "logic",
          "comment": "Find candidates while honoring escapes"
        },
        {
          "id": "src/citation_validator/parsing.py#block5",
          "name": "Accept only canonical numeric markers",
          "start": 26,
          "end": 29,
          "highlight": [
            [
              26,
              29
            ]
          ],
          "domain": "Parse citation markers",
          "kind": "logic",
          "comment": "Accept only canonical numeric markers"
        },
        {
          "id": "src/citation_validator/parsing.py#block6",
          "name": "Prepare sentence splitting",
          "start": 32,
          "end": 37,
          "highlight": [
            [
              32,
              37
            ]
          ],
          "domain": "Parse citation markers",
          "kind": "logic",
          "comment": "Prepare sentence splitting"
        },
        {
          "id": "src/citation_validator/parsing.py#block7",
          "name": "Mask tokens and scan boundaries",
          "start": 38,
          "end": 45,
          "highlight": [
            [
              38,
              45
            ]
          ],
          "domain": "Parse citation markers",
          "kind": "logic",
          "comment": "Mask tokens and scan boundaries"
        },
        {
          "id": "src/citation_validator/parsing.py#block8",
          "name": "Attach trailing citations to the prior sentence",
          "start": 46,
          "end": 53,
          "highlight": [
            [
              46,
              53
            ]
          ],
          "domain": "Parse citation markers",
          "kind": "logic",
          "comment": "Attach trailing citations to the prior sentence"
        },
        {
          "id": "src/citation_validator/parsing.py#block9",
          "name": "Preserve each original sentence unit",
          "start": 54,
          "end": 58,
          "highlight": [
            [
              54,
              58
            ]
          ],
          "domain": "Parse citation markers",
          "kind": "logic",
          "comment": "Preserve each original sentence unit"
        },
        {
          "id": "src/citation_validator/parsing.py#block10",
          "name": "Remove references from claim text",
          "start": 61,
          "end": 68,
          "highlight": [
            [
              61,
              68
            ]
          ],
          "domain": "Parse citation markers",
          "kind": "logic",
          "comment": "Remove references from claim text"
        },
        {
          "id": "src/citation_validator/parsing.py#block11",
          "name": "Normalize whitespace and punctuation",
          "start": 69,
          "end": 70,
          "highlight": [
            [
              69,
              70
            ]
          ],
          "domain": "Parse citation markers",
          "kind": "logic",
          "comment": "Normalize whitespace and punctuation"
        }
      ]
    },
    "src/citation_validator/validator.py": {
      "primary": "Validate citations",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/citation_validator/validator.py#block1",
          "name": "Import the actual prior interfaces",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Import the actual prior interfaces"
        },
        {
          "id": "src/citation_validator/validator.py#block2",
          "name": "Recognize canonical writer sections",
          "start": 10,
          "end": 12,
          "highlight": [
            [
              10,
              12
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Recognize canonical writer sections"
        },
        {
          "id": "src/citation_validator/validator.py#block3",
          "name": "Model a validation issue",
          "start": 15,
          "end": 20,
          "highlight": [
            [
              15,
              20
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Model a validation issue"
        },
        {
          "id": "src/citation_validator/validator.py#block4",
          "name": "Model a factual candidate",
          "start": 23,
          "end": 28,
          "highlight": [
            [
              23,
              28
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Model a factual candidate"
        },
        {
          "id": "src/citation_validator/validator.py#block5",
          "name": "Expose report counts",
          "start": 31,
          "end": 38,
          "highlight": [
            [
              31,
              38
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Expose report counts"
        },
        {
          "id": "src/citation_validator/validator.py#block6",
          "name": "Expose rates and pass status",
          "start": 39,
          "end": 47,
          "highlight": [
            [
              39,
              47
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Expose rates and pass status"
        },
        {
          "id": "src/citation_validator/validator.py#block7",
          "name": "Adapt the actual search registry",
          "start": 50,
          "end": 53,
          "highlight": [
            [
              50,
              53
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Adapt the actual search registry"
        },
        {
          "id": "src/citation_validator/validator.py#block8",
          "name": "Locate unique expected headings",
          "start": 56,
          "end": 62,
          "highlight": [
            [
              56,
              62
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Locate unique expected headings"
        },
        {
          "id": "src/citation_validator/validator.py#block9",
          "name": "Require the expected section order",
          "start": 63,
          "end": 65,
          "highlight": [
            [
              63,
              65
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Require the expected section order"
        },
        {
          "id": "src/citation_validator/validator.py#block10",
          "name": "Validate the input and registry",
          "start": 68,
          "end": 75,
          "highlight": [
            [
              68,
              75
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Validate the input and registry"
        },
        {
          "id": "src/citation_validator/validator.py#block11",
          "name": "Prepare auditable result counters",
          "start": 76,
          "end": 83,
          "highlight": [
            [
              76,
              83
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Prepare auditable result counters"
        },
        {
          "id": "src/citation_validator/validator.py#block12",
          "name": "Preserve explicit insufficiency",
          "start": 84,
          "end": 91,
          "highlight": [
            [
              84,
              91
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Preserve explicit insufficiency"
        },
        {
          "id": "src/citation_validator/validator.py#block13",
          "name": "Walk each physical report line",
          "start": 93,
          "end": 98,
          "highlight": [
            [
              93,
              98
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Walk each physical report line"
        },
        {
          "id": "src/citation_validator/validator.py#block14",
          "name": "Parse source entries separately",
          "start": 99,
          "end": 105,
          "highlight": [
            [
              99,
              105
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Parse source entries separately"
        },
        {
          "id": "src/citation_validator/validator.py#block15",
          "name": "Detect duplicate source entries",
          "start": 106,
          "end": 110,
          "highlight": [
            [
              106,
              110
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Detect duplicate source entries"
        },
        {
          "id": "src/citation_validator/validator.py#block16",
          "name": "Compare the source metadata",
          "start": 111,
          "end": 115,
          "highlight": [
            [
              111,
              115
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Compare the source metadata"
        },
        {
          "id": "src/citation_validator/validator.py#block17",
          "name": "Select factual candidates and citation tokens",
          "start": 117,
          "end": 123,
          "highlight": [
            [
              117,
              123
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Select factual candidates and citation tokens"
        },
        {
          "id": "src/citation_validator/validator.py#block18",
          "name": "Count malformed and valid numeric markers",
          "start": 124,
          "end": 131,
          "highlight": [
            [
              124,
              131
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Count malformed and valid numeric markers"
        },
        {
          "id": "src/citation_validator/validator.py#block19",
          "name": "Check each guessed ID against the registry",
          "start": 132,
          "end": 137,
          "highlight": [
            [
              132,
              137
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Check each guessed ID against the registry"
        },
        {
          "id": "src/citation_validator/validator.py#block20",
          "name": "Extract claim and reject orphan markers",
          "start": 138,
          "end": 143,
          "highlight": [
            [
              138,
              143
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Extract claim and reject orphan markers"
        },
        {
          "id": "src/citation_validator/validator.py#block21",
          "name": "Measure both forms of coverage",
          "start": 144,
          "end": 147,
          "highlight": [
            [
              144,
              147
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Measure both forms of coverage"
        },
        {
          "id": "src/citation_validator/validator.py#block22",
          "name": "Check the complete source list",
          "start": 149,
          "end": 154,
          "highlight": [
            [
              149,
              154
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Check the complete source list"
        },
        {
          "id": "src/citation_validator/validator.py#block23",
          "name": "Return metrics with real denominators",
          "start": 155,
          "end": 157,
          "highlight": [
            [
              155,
              157
            ]
          ],
          "domain": "Validate citations",
          "kind": "logic",
          "comment": "Return metrics with real denominators"
        }
      ]
    },
    "src/citation_validator/cli.py": {
      "primary": "Integrate real reports",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/citation_validator/cli.py#block1",
          "name": "Import the actual offline writer",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Integrate real reports",
          "kind": "logic",
          "comment": "Import the actual offline writer"
        },
        {
          "id": "src/citation_validator/cli.py#block2",
          "name": "Connect the real registry and validator",
          "start": 9,
          "end": 11,
          "highlight": [
            [
              9,
              11
            ]
          ],
          "domain": "Integrate real reports",
          "kind": "logic",
          "comment": "Connect the real registry and validator"
        },
        {
          "id": "src/citation_validator/cli.py#block3",
          "name": "Create the requested broken draft",
          "start": 14,
          "end": 18,
          "highlight": [
            [
              14,
              18
            ]
          ],
          "domain": "Integrate real reports",
          "kind": "logic",
          "comment": "Create the requested broken draft"
        },
        {
          "id": "src/citation_validator/cli.py#block4",
          "name": "Run the real writer and inject a failure",
          "start": 21,
          "end": 27,
          "highlight": [
            [
              21,
              27
            ]
          ],
          "domain": "Integrate real reports",
          "kind": "logic",
          "comment": "Run the real writer and inject a failure"
        },
        {
          "id": "src/citation_validator/cli.py#block5",
          "name": "Expose explicit CLI scenarios",
          "start": 30,
          "end": 34,
          "highlight": [
            [
              30,
              34
            ]
          ],
          "domain": "Integrate real reports",
          "kind": "logic",
          "comment": "Expose explicit CLI scenarios"
        },
        {
          "id": "src/citation_validator/cli.py#block6",
          "name": "Select plain or canonical writer mode",
          "start": 35,
          "end": 40,
          "highlight": [
            [
              35,
              40
            ]
          ],
          "domain": "Integrate real reports",
          "kind": "logic",
          "comment": "Select plain or canonical writer mode"
        },
        {
          "id": "src/citation_validator/cli.py#block7",
          "name": "Print the structured report and exit status",
          "start": 41,
          "end": 47,
          "highlight": [
            [
              41,
              47
            ]
          ],
          "domain": "Integrate real reports",
          "kind": "logic",
          "comment": "Print the structured report and exit status"
        }
      ]
    },
    "tests/test_validator.py": {
      "primary": "Test and verify",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_validator.py#block1",
          "name": "Set up parser and actual integration tests",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Set up parser and actual integration tests"
        },
        {
          "id": "tests/test_validator.py#block2",
          "name": "Share a tiny registry and issue helper",
          "start": 10,
          "end": 14,
          "highlight": [
            [
              10,
              14
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Share a tiny registry and issue helper"
        },
        {
          "id": "tests/test_validator.py#block3",
          "name": "Verify the requested three-sentence example",
          "start": 17,
          "end": 24,
          "highlight": [
            [
              17,
              24
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Verify the requested three-sentence example"
        },
        {
          "id": "tests/test_validator.py#block4",
          "name": "Verify reference attachment before or after punctuation",
          "start": 27,
          "end": 34,
          "highlight": [
            [
              27,
              34
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Verify reference attachment before or after punctuation"
        },
        {
          "id": "tests/test_validator.py#block5",
          "name": "Reject malformed bracket formats",
          "start": 37,
          "end": 42,
          "highlight": [
            [
              37,
              42
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Reject malformed bracket formats"
        },
        {
          "id": "tests/test_validator.py#block6",
          "name": "Count repeated and unknown references correctly",
          "start": 45,
          "end": 50,
          "highlight": [
            [
              45,
              50
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Count repeated and unknown references correctly"
        },
        {
          "id": "tests/test_validator.py#block7",
          "name": "Honor escaped literal brackets",
          "start": 53,
          "end": 56,
          "highlight": [
            [
              53,
              56
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Honor escaped literal brackets"
        },
        {
          "id": "tests/test_validator.py#block8",
          "name": "Test undefined coverage denominators",
          "start": 59,
          "end": 64,
          "highlight": [
            [
              59,
              64
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Test undefined coverage denominators"
        },
        {
          "id": "tests/test_validator.py#block9",
          "name": "Reject unsupported orphan references",
          "start": 67,
          "end": 70,
          "highlight": [
            [
              67,
              70
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Reject unsupported orphan references"
        },
        {
          "id": "tests/test_validator.py#block10",
          "name": "Exercise actual ID remapping",
          "start": 73,
          "end": 80,
          "highlight": [
            [
              73,
              80
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Exercise actual ID remapping"
        },
        {
          "id": "tests/test_validator.py#block11",
          "name": "Check strict registry source contracts",
          "start": 81,
          "end": 83,
          "highlight": [
            [
              81,
              83
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Check strict registry source contracts"
        },
        {
          "id": "tests/test_validator.py#block12",
          "name": "Run the actual writer fixture scenarios",
          "start": 86,
          "end": 91,
          "highlight": [
            [
              86,
              91
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Run the actual writer fixture scenarios"
        },
        {
          "id": "tests/test_validator.py#block13",
          "name": "Assert real writer validation results",
          "start": 92,
          "end": 98,
          "highlight": [
            [
              92,
              98
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Assert real writer validation results"
        },
        {
          "id": "tests/test_validator.py#block14",
          "name": "Exclude source metadata from coverage",
          "start": 101,
          "end": 106,
          "highlight": [
            [
              101,
              106
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Exclude source metadata from coverage"
        },
        {
          "id": "tests/test_validator.py#block15",
          "name": "Detect duplicate and mismatched source metadata",
          "start": 109,
          "end": 115,
          "highlight": [
            [
              109,
              115
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Detect duplicate and mismatched source metadata"
        },
        {
          "id": "tests/test_validator.py#block16",
          "name": "Refuse an empty or structurally malformed writer draft",
          "start": 118,
          "end": 124,
          "highlight": [
            [
              118,
              124
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Refuse an empty or structurally malformed writer draft"
        },
        {
          "id": "tests/test_validator.py#block17",
          "name": "Test parsing boundaries directly",
          "start": 127,
          "end": 132,
          "highlight": [
            [
              127,
              132
            ]
          ],
          "domain": "Test and verify",
          "kind": "test",
          "comment": "Test parsing boundaries directly"
        }
      ]
    }
  },
  "phases": [
    {
      "name": "01 · Connect prior packages",
      "ids": [
        "pyproject.toml#block1",
        "pyproject.toml#block2",
        "pyproject.toml#block3",
        "pyproject.toml#block4",
        "pyproject.toml#block5",
        "pyproject.toml#block6",
        "src/citation_validator/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Parse citation markers",
      "ids": [
        "src/citation_validator/parsing.py#block1",
        "src/citation_validator/parsing.py#block2",
        "src/citation_validator/parsing.py#block3",
        "src/citation_validator/parsing.py#block4",
        "src/citation_validator/parsing.py#block5",
        "src/citation_validator/parsing.py#block6",
        "src/citation_validator/parsing.py#block7",
        "src/citation_validator/parsing.py#block8",
        "src/citation_validator/parsing.py#block9",
        "src/citation_validator/parsing.py#block10",
        "src/citation_validator/parsing.py#block11"
      ]
    },
    {
      "name": "03 · Validate citations",
      "ids": [
        "src/citation_validator/validator.py#block1",
        "src/citation_validator/validator.py#block2",
        "src/citation_validator/validator.py#block3",
        "src/citation_validator/validator.py#block4",
        "src/citation_validator/validator.py#block5",
        "src/citation_validator/validator.py#block6",
        "src/citation_validator/validator.py#block7",
        "src/citation_validator/validator.py#block8",
        "src/citation_validator/validator.py#block9",
        "src/citation_validator/validator.py#block10",
        "src/citation_validator/validator.py#block11",
        "src/citation_validator/validator.py#block12",
        "src/citation_validator/validator.py#block13",
        "src/citation_validator/validator.py#block14",
        "src/citation_validator/validator.py#block15",
        "src/citation_validator/validator.py#block16",
        "src/citation_validator/validator.py#block17",
        "src/citation_validator/validator.py#block18",
        "src/citation_validator/validator.py#block19",
        "src/citation_validator/validator.py#block20",
        "src/citation_validator/validator.py#block21",
        "src/citation_validator/validator.py#block22",
        "src/citation_validator/validator.py#block23"
      ]
    },
    {
      "name": "04 · Integrate real reports",
      "ids": [
        "src/citation_validator/cli.py#block1",
        "src/citation_validator/cli.py#block2",
        "src/citation_validator/cli.py#block3",
        "src/citation_validator/cli.py#block4",
        "src/citation_validator/cli.py#block5",
        "src/citation_validator/cli.py#block6",
        "src/citation_validator/cli.py#block7"
      ]
    },
    {
      "name": "05 · Test and verify",
      "ids": [
        "tests/test_validator.py#block1",
        "tests/test_validator.py#block2",
        "tests/test_validator.py#block3",
        "tests/test_validator.py#block4",
        "tests/test_validator.py#block5",
        "tests/test_validator.py#block6",
        "tests/test_validator.py#block7",
        "tests/test_validator.py#block8",
        "tests/test_validator.py#block9",
        "tests/test_validator.py#block10",
        "tests/test_validator.py#block11",
        "tests/test_validator.py#block12",
        "tests/test_validator.py#block13",
        "tests/test_validator.py#block14",
        "tests/test_validator.py#block15",
        "tests/test_validator.py#block16",
        "tests/test_validator.py#block17"
      ]
    }
  ],
  "sections": [
    [
      "Build and run",
      [
        "Connect prior packages",
        "Parse citation markers",
        "Validate citations",
        "Integrate real reports"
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
      "title": "Find the cloned repository",
      "path": null,
      "blockId": null,
      "phase": "01 · Connect prior packages",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: path to the Mini-Projects repository."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Make the validator directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Connect prior packages",
      "snapshot": null,
      "command": "mkdir -p ai-d01-m13-deterministic-citation-validator/project",
      "output": "Expected: directory created; no output."
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the new directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Connect prior packages",
      "snapshot": null,
      "command": "cd ai-d01-m13-deterministic-citation-validator/project",
      "output": "Expected: current directory is ai-d01-m13-deterministic-citation-validator/project."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Verify Python",
      "path": null,
      "blockId": null,
      "phase": "01 · Connect prior packages",
      "snapshot": null,
      "command": "python --version",
      "output": "Verified: Python 3.12.16"
    },
    {
      "id": "step:5",
      "kind": "setup",
      "title": "Verify uv",
      "path": null,
      "blockId": null,
      "phase": "01 · Connect prior packages",
      "snapshot": null,
      "command": "uv --version",
      "output": "Verified: uv 0.13.15"
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Create the package folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Connect prior packages",
      "snapshot": null,
      "command": "mkdir -p src/citation_validator",
      "output": "Expected: directory created."
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create a separate test folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Connect prior packages",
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
      "phase": "01 · Connect prior packages",
      "snapshot": "",
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created."
    },
    {
      "id": "step:9",
      "kind": "block",
      "title": "Select the pinned build backend",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block1",
      "phase": "01 · Connect prior packages",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:10",
      "kind": "block",
      "title": "Require the actual sibling interfaces",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Connect prior packages",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"deterministic-citation-validator\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"citation-aware-report-writer==0.1.0\",\n                \"search-evidence-store==0.1.0\", \"evaluation-metrics==0.1.0\"]\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:11",
      "kind": "block",
      "title": "Register the validator command",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Connect prior packages",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"deterministic-citation-validator\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"citation-aware-report-writer==0.1.0\",\n                \"search-evidence-store==0.1.0\", \"evaluation-metrics==0.1.0\"]\n\n[project.scripts]\nvalidate-citations = \"citation_validator.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Resolve earlier research packages",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Connect prior packages",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"deterministic-citation-validator\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"citation-aware-report-writer==0.1.0\",\n                \"search-evidence-store==0.1.0\", \"evaluation-metrics==0.1.0\"]\n\n[project.scripts]\nvalidate-citations = \"citation_validator.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nbounded-research-loop = { path = \"../../ai-d01-m11-bounded-research-loop/project\" }\nparallel-researchers = { path = \"../../ai-d01-m10-parallel-researchers/project\" }\nresearch-question-planner = { path = \"../../ai-d01-m09-research-question-planner/project\" }\nlanggraph-state-reducers = { path = \"../../ai-d01-m08-langgraph-state-reducers/project\" }\ngrounded-claim-extraction = { path = \"../../ai-d01-m07-grounded-claim-extraction/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nsearch-evidence-store = { path = \"../../ai-d01-m06-search-evidence-store/project\" }\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Connect the registry writer and metrics",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block5",
      "phase": "01 · Connect prior packages",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"deterministic-citation-validator\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"citation-aware-report-writer==0.1.0\",\n                \"search-evidence-store==0.1.0\", \"evaluation-metrics==0.1.0\"]\n\n[project.scripts]\nvalidate-citations = \"citation_validator.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nbounded-research-loop = { path = \"../../ai-d01-m11-bounded-research-loop/project\" }\nparallel-researchers = { path = \"../../ai-d01-m10-parallel-researchers/project\" }\nresearch-question-planner = { path = \"../../ai-d01-m09-research-question-planner/project\" }\nlanggraph-state-reducers = { path = \"../../ai-d01-m08-langgraph-state-reducers/project\" }\ngrounded-claim-extraction = { path = \"../../ai-d01-m07-grounded-claim-extraction/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nsearch-evidence-store = { path = \"../../ai-d01-m06-search-evidence-store/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\nweb-search-tool = { path = \"../../ai-d01-m03-web-search-tool/project\" }\nhttp-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\ncitation-aware-report-writer = { path = \"../../ai-d01-m12-citation-aware-report-writer/project\" }\nevaluation-metrics = { path = \"../../ai-d01-m25-evaluation-metrics/project\" }\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:14",
      "kind": "block",
      "title": "Pin pytest for this project",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block6",
      "phase": "01 · Connect prior packages",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"deterministic-citation-validator\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"citation-aware-report-writer==0.1.0\",\n                \"search-evidence-store==0.1.0\", \"evaluation-metrics==0.1.0\"]\n\n[project.scripts]\nvalidate-citations = \"citation_validator.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nbounded-research-loop = { path = \"../../ai-d01-m11-bounded-research-loop/project\" }\nparallel-researchers = { path = \"../../ai-d01-m10-parallel-researchers/project\" }\nresearch-question-planner = { path = \"../../ai-d01-m09-research-question-planner/project\" }\nlanggraph-state-reducers = { path = \"../../ai-d01-m08-langgraph-state-reducers/project\" }\ngrounded-claim-extraction = { path = \"../../ai-d01-m07-grounded-claim-extraction/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nsearch-evidence-store = { path = \"../../ai-d01-m06-search-evidence-store/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\nweb-search-tool = { path = \"../../ai-d01-m03-web-search-tool/project\" }\nhttp-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\ncitation-aware-report-writer = { path = \"../../ai-d01-m12-citation-aware-report-writer/project\" }\nevaluation-metrics = { path = \"../../ai-d01-m25-evaluation-metrics/project\" }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/citation_validator/__init__.py",
      "kind": "file",
      "title": "Create src/citation_validator/__init__.py",
      "path": "src/citation_validator/__init__.py",
      "blockId": null,
      "phase": "01 · Connect prior packages",
      "snapshot": "",
      "command": "touch src/citation_validator/__init__.py",
      "output": "Expected: empty src/citation_validator/__init__.py created."
    },
    {
      "id": "step:16",
      "kind": "block",
      "title": "Expose the validator package version",
      "path": "src/citation_validator/__init__.py",
      "blockId": "src/citation_validator/__init__.py#block1",
      "phase": "01 · Connect prior packages",
      "snapshot": "\"\"\"Deterministic, versioned citation validation.\"\"\"\n__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:17",
      "kind": "setup",
      "title": "Read the pinned configuration",
      "path": null,
      "blockId": null,
      "phase": "01 · Connect prior packages",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"deterministic-citation-validator\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"citation-aware-report-writer==0.1.0\",\n                \"search-evidence-store==0.1.0\", \"evaluation-metrics==0.1.0\"]\n\n[project.scripts]\nvalidate-citations = \"citation_validator.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.uv.sources]\nbounded-research-loop = { path = \"../../ai-d01-m11-bounded-research-loop/project\" }\nparallel-researchers = { path = \"../../ai-d01-m10-parallel-researchers/project\" }\nresearch-question-planner = { path = \"../../ai-d01-m09-research-question-planner/project\" }\nlanggraph-state-reducers = { path = \"../../ai-d01-m08-langgraph-state-reducers/project\" }\ngrounded-claim-extraction = { path = \"../../ai-d01-m07-grounded-claim-extraction/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nsearch-evidence-store = { path = \"../../ai-d01-m06-search-evidence-store/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\nweb-search-tool = { path = \"../../ai-d01-m03-web-search-tool/project\" }\nhttp-json-client = { path = \"../../ai-d01-m23-http-json-api-client/project\" }\nsource-catalog = { path = \"../../ai-d01-m22-python-typed-records/project\" }\ncitation-aware-report-writer = { path = \"../../ai-d01-m12-citation-aware-report-writer/project\" }\nevaluation-metrics = { path = \"../../ai-d01-m25-evaluation-metrics/project\" }\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]"
    },
    {
      "id": "file:src/citation_validator/parsing.py",
      "kind": "file",
      "title": "Create src/citation_validator/parsing.py",
      "path": "src/citation_validator/parsing.py",
      "blockId": null,
      "phase": "02 · Parse citation markers",
      "snapshot": "",
      "command": "touch src/citation_validator/parsing.py",
      "output": "Expected: empty src/citation_validator/parsing.py created."
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Import regular expression tools",
      "path": "src/citation_validator/parsing.py",
      "blockId": "src/citation_validator/parsing.py#block1",
      "phase": "02 · Parse citation markers",
      "snapshot": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"\nimport re\nfrom dataclasses import dataclass\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Define the marker and sentence grammar",
      "path": "src/citation_validator/parsing.py",
      "blockId": "src/citation_validator/parsing.py#block2",
      "phase": "02 · Parse citation markers",
      "snapshot": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"\nimport re\nfrom dataclasses import dataclass\n\n# A backslash escapes its next character; other unescaped brackets are reserved.\nTOKEN = re.compile(r\"\\\\.|\\[[^\\[\\]\\n]*(?:\\]|(?=\\[|$))|\\]\")\nNUMBER = re.compile(r\"\\[([1-9][0-9]{0,8})\\]\")\nEND = re.compile(r\"[.!?](?=\\s|$)\")\nBULLET = re.compile(r\"^\\s*(?:[-*+]\\s+|[0-9]+\\.\\s+)\")\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Create a typed marker record",
      "path": "src/citation_validator/parsing.py",
      "blockId": "src/citation_validator/parsing.py#block3",
      "phase": "02 · Parse citation markers",
      "snapshot": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"\nimport re\nfrom dataclasses import dataclass\n\n# A backslash escapes its next character; other unescaped brackets are reserved.\nTOKEN = re.compile(r\"\\\\.|\\[[^\\[\\]\\n]*(?:\\]|(?=\\[|$))|\\]\")\nNUMBER = re.compile(r\"\\[([1-9][0-9]{0,8})\\]\")\nEND = re.compile(r\"[.!?](?=\\s|$)\")\nBULLET = re.compile(r\"^\\s*(?:[-*+]\\s+|[0-9]+\\.\\s+)\")\n\n\n@dataclass(frozen=True)\nclass Marker:\n    start: int\n    end: int\n    raw: str\n    source_id: int | None\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Find candidates while honoring escapes",
      "path": "src/citation_validator/parsing.py",
      "blockId": "src/citation_validator/parsing.py#block4",
      "phase": "02 · Parse citation markers",
      "snapshot": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"\nimport re\nfrom dataclasses import dataclass\n\n# A backslash escapes its next character; other unescaped brackets are reserved.\nTOKEN = re.compile(r\"\\\\.|\\[[^\\[\\]\\n]*(?:\\]|(?=\\[|$))|\\]\")\nNUMBER = re.compile(r\"\\[([1-9][0-9]{0,8})\\]\")\nEND = re.compile(r\"[.!?](?=\\s|$)\")\nBULLET = re.compile(r\"^\\s*(?:[-*+]\\s+|[0-9]+\\.\\s+)\")\n\n\n@dataclass(frozen=True)\nclass Marker:\n    start: int\n    end: int\n    raw: str\n    source_id: int | None\n\n\ndef markers(text: str) -> list[Marker]:\n    result = []\n    for token in TOKEN.finditer(text):\n        raw = token.group()\n        if raw.startswith(\"\\\\\"):\n            continue\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Accept only canonical numeric markers",
      "path": "src/citation_validator/parsing.py",
      "blockId": "src/citation_validator/parsing.py#block5",
      "phase": "02 · Parse citation markers",
      "snapshot": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"\nimport re\nfrom dataclasses import dataclass\n\n# A backslash escapes its next character; other unescaped brackets are reserved.\nTOKEN = re.compile(r\"\\\\.|\\[[^\\[\\]\\n]*(?:\\]|(?=\\[|$))|\\]\")\nNUMBER = re.compile(r\"\\[([1-9][0-9]{0,8})\\]\")\nEND = re.compile(r\"[.!?](?=\\s|$)\")\nBULLET = re.compile(r\"^\\s*(?:[-*+]\\s+|[0-9]+\\.\\s+)\")\n\n\n@dataclass(frozen=True)\nclass Marker:\n    start: int\n    end: int\n    raw: str\n    source_id: int | None\n\n\ndef markers(text: str) -> list[Marker]:\n    result = []\n    for token in TOKEN.finditer(text):\n        raw = token.group()\n        if raw.startswith(\"\\\\\"):\n            continue\n        match = NUMBER.fullmatch(raw)\n        number = int(match.group(1)) if match else None\n        result.append(Marker(token.start(), token.end(), raw, number))\n    return result\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Prepare sentence splitting",
      "path": "src/citation_validator/parsing.py",
      "blockId": "src/citation_validator/parsing.py#block6",
      "phase": "02 · Parse citation markers",
      "snapshot": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"\nimport re\nfrom dataclasses import dataclass\n\n# A backslash escapes its next character; other unescaped brackets are reserved.\nTOKEN = re.compile(r\"\\\\.|\\[[^\\[\\]\\n]*(?:\\]|(?=\\[|$))|\\]\")\nNUMBER = re.compile(r\"\\[([1-9][0-9]{0,8})\\]\")\nEND = re.compile(r\"[.!?](?=\\s|$)\")\nBULLET = re.compile(r\"^\\s*(?:[-*+]\\s+|[0-9]+\\.\\s+)\")\n\n\n@dataclass(frozen=True)\nclass Marker:\n    start: int\n    end: int\n    raw: str\n    source_id: int | None\n\n\ndef markers(text: str) -> list[Marker]:\n    result = []\n    for token in TOKEN.finditer(text):\n        raw = token.group()\n        if raw.startswith(\"\\\\\"):\n            continue\n        match = NUMBER.fullmatch(raw)\n        number = int(match.group(1)) if match else None\n        result.append(Marker(token.start(), token.end(), raw, number))\n    return result\n\n\ndef sentence_units(line: str) -> list[str]:\n    \"\"\"Split at punctuation outside markers; attach trailing citations left.\"\"\"\n    text = BULLET.sub(\"\", line).strip()\n    found = markers(text)\n    masked = list(text)\n    starts = {}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Mask tokens and scan boundaries",
      "path": "src/citation_validator/parsing.py",
      "blockId": "src/citation_validator/parsing.py#block7",
      "phase": "02 · Parse citation markers",
      "snapshot": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"\nimport re\nfrom dataclasses import dataclass\n\n# A backslash escapes its next character; other unescaped brackets are reserved.\nTOKEN = re.compile(r\"\\\\.|\\[[^\\[\\]\\n]*(?:\\]|(?=\\[|$))|\\]\")\nNUMBER = re.compile(r\"\\[([1-9][0-9]{0,8})\\]\")\nEND = re.compile(r\"[.!?](?=\\s|$)\")\nBULLET = re.compile(r\"^\\s*(?:[-*+]\\s+|[0-9]+\\.\\s+)\")\n\n\n@dataclass(frozen=True)\nclass Marker:\n    start: int\n    end: int\n    raw: str\n    source_id: int | None\n\n\ndef markers(text: str) -> list[Marker]:\n    result = []\n    for token in TOKEN.finditer(text):\n        raw = token.group()\n        if raw.startswith(\"\\\\\"):\n            continue\n        match = NUMBER.fullmatch(raw)\n        number = int(match.group(1)) if match else None\n        result.append(Marker(token.start(), token.end(), raw, number))\n    return result\n\n\ndef sentence_units(line: str) -> list[str]:\n    \"\"\"Split at punctuation outside markers; attach trailing citations left.\"\"\"\n    text = BULLET.sub(\"\", line).strip()\n    found = markers(text)\n    masked = list(text)\n    starts = {}\n    for marker in found:\n        masked[marker.start:marker.end] = \" \" * (marker.end - marker.start)\n        starts[marker.start] = marker.end\n    result = []\n    start = 0\n    for boundary in END.finditer(\"\".join(masked)):\n        if boundary.end() <= start:\n            continue\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Attach trailing citations to the prior sentence",
      "path": "src/citation_validator/parsing.py",
      "blockId": "src/citation_validator/parsing.py#block8",
      "phase": "02 · Parse citation markers",
      "snapshot": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"\nimport re\nfrom dataclasses import dataclass\n\n# A backslash escapes its next character; other unescaped brackets are reserved.\nTOKEN = re.compile(r\"\\\\.|\\[[^\\[\\]\\n]*(?:\\]|(?=\\[|$))|\\]\")\nNUMBER = re.compile(r\"\\[([1-9][0-9]{0,8})\\]\")\nEND = re.compile(r\"[.!?](?=\\s|$)\")\nBULLET = re.compile(r\"^\\s*(?:[-*+]\\s+|[0-9]+\\.\\s+)\")\n\n\n@dataclass(frozen=True)\nclass Marker:\n    start: int\n    end: int\n    raw: str\n    source_id: int | None\n\n\ndef markers(text: str) -> list[Marker]:\n    result = []\n    for token in TOKEN.finditer(text):\n        raw = token.group()\n        if raw.startswith(\"\\\\\"):\n            continue\n        match = NUMBER.fullmatch(raw)\n        number = int(match.group(1)) if match else None\n        result.append(Marker(token.start(), token.end(), raw, number))\n    return result\n\n\ndef sentence_units(line: str) -> list[str]:\n    \"\"\"Split at punctuation outside markers; attach trailing citations left.\"\"\"\n    text = BULLET.sub(\"\", line).strip()\n    found = markers(text)\n    masked = list(text)\n    starts = {}\n    for marker in found:\n        masked[marker.start:marker.end] = \" \" * (marker.end - marker.start)\n        starts[marker.start] = marker.end\n    result = []\n    start = 0\n    for boundary in END.finditer(\"\".join(masked)):\n        if boundary.end() <= start:\n            continue\n        stop = boundary.end()\n        while stop < len(text):\n            if text[stop].isspace():\n                stop += 1\n            elif stop in starts:\n                stop = starts[stop]\n            else:\n                break\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Preserve each original sentence unit",
      "path": "src/citation_validator/parsing.py",
      "blockId": "src/citation_validator/parsing.py#block9",
      "phase": "02 · Parse citation markers",
      "snapshot": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"\nimport re\nfrom dataclasses import dataclass\n\n# A backslash escapes its next character; other unescaped brackets are reserved.\nTOKEN = re.compile(r\"\\\\.|\\[[^\\[\\]\\n]*(?:\\]|(?=\\[|$))|\\]\")\nNUMBER = re.compile(r\"\\[([1-9][0-9]{0,8})\\]\")\nEND = re.compile(r\"[.!?](?=\\s|$)\")\nBULLET = re.compile(r\"^\\s*(?:[-*+]\\s+|[0-9]+\\.\\s+)\")\n\n\n@dataclass(frozen=True)\nclass Marker:\n    start: int\n    end: int\n    raw: str\n    source_id: int | None\n\n\ndef markers(text: str) -> list[Marker]:\n    result = []\n    for token in TOKEN.finditer(text):\n        raw = token.group()\n        if raw.startswith(\"\\\\\"):\n            continue\n        match = NUMBER.fullmatch(raw)\n        number = int(match.group(1)) if match else None\n        result.append(Marker(token.start(), token.end(), raw, number))\n    return result\n\n\ndef sentence_units(line: str) -> list[str]:\n    \"\"\"Split at punctuation outside markers; attach trailing citations left.\"\"\"\n    text = BULLET.sub(\"\", line).strip()\n    found = markers(text)\n    masked = list(text)\n    starts = {}\n    for marker in found:\n        masked[marker.start:marker.end] = \" \" * (marker.end - marker.start)\n        starts[marker.start] = marker.end\n    result = []\n    start = 0\n    for boundary in END.finditer(\"\".join(masked)):\n        if boundary.end() <= start:\n            continue\n        stop = boundary.end()\n        while stop < len(text):\n            if text[stop].isspace():\n                stop += 1\n            elif stop in starts:\n                stop = starts[stop]\n            else:\n                break\n        result.append(text[start:stop].strip())\n        start = stop\n    if text[start:].strip():\n        result.append(text[start:].strip())\n    return result\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Remove references from claim text",
      "path": "src/citation_validator/parsing.py",
      "blockId": "src/citation_validator/parsing.py#block10",
      "phase": "02 · Parse citation markers",
      "snapshot": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"\nimport re\nfrom dataclasses import dataclass\n\n# A backslash escapes its next character; other unescaped brackets are reserved.\nTOKEN = re.compile(r\"\\\\.|\\[[^\\[\\]\\n]*(?:\\]|(?=\\[|$))|\\]\")\nNUMBER = re.compile(r\"\\[([1-9][0-9]{0,8})\\]\")\nEND = re.compile(r\"[.!?](?=\\s|$)\")\nBULLET = re.compile(r\"^\\s*(?:[-*+]\\s+|[0-9]+\\.\\s+)\")\n\n\n@dataclass(frozen=True)\nclass Marker:\n    start: int\n    end: int\n    raw: str\n    source_id: int | None\n\n\ndef markers(text: str) -> list[Marker]:\n    result = []\n    for token in TOKEN.finditer(text):\n        raw = token.group()\n        if raw.startswith(\"\\\\\"):\n            continue\n        match = NUMBER.fullmatch(raw)\n        number = int(match.group(1)) if match else None\n        result.append(Marker(token.start(), token.end(), raw, number))\n    return result\n\n\ndef sentence_units(line: str) -> list[str]:\n    \"\"\"Split at punctuation outside markers; attach trailing citations left.\"\"\"\n    text = BULLET.sub(\"\", line).strip()\n    found = markers(text)\n    masked = list(text)\n    starts = {}\n    for marker in found:\n        masked[marker.start:marker.end] = \" \" * (marker.end - marker.start)\n        starts[marker.start] = marker.end\n    result = []\n    start = 0\n    for boundary in END.finditer(\"\".join(masked)):\n        if boundary.end() <= start:\n            continue\n        stop = boundary.end()\n        while stop < len(text):\n            if text[stop].isspace():\n                stop += 1\n            elif stop in starts:\n                stop = starts[stop]\n            else:\n                break\n        result.append(text[start:stop].strip())\n        start = stop\n    if text[start:].strip():\n        result.append(text[start:].strip())\n    return result\n\n\ndef claim_text(unit: str, references: list[Marker]) -> str:\n    \"\"\"Remove markers, not punctuation or escaped brackets.\"\"\"\n    parts = []\n    start = 0\n    for marker in references:\n        parts.append(unit[start:marker.start])\n        start = marker.end\n    parts.append(unit[start:])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Normalize whitespace and punctuation",
      "path": "src/citation_validator/parsing.py",
      "blockId": "src/citation_validator/parsing.py#block11",
      "phase": "02 · Parse citation markers",
      "snapshot": "\"\"\"Parse a deliberately small citation-markdown grammar.\"\"\"\nimport re\nfrom dataclasses import dataclass\n\n# A backslash escapes its next character; other unescaped brackets are reserved.\nTOKEN = re.compile(r\"\\\\.|\\[[^\\[\\]\\n]*(?:\\]|(?=\\[|$))|\\]\")\nNUMBER = re.compile(r\"\\[([1-9][0-9]{0,8})\\]\")\nEND = re.compile(r\"[.!?](?=\\s|$)\")\nBULLET = re.compile(r\"^\\s*(?:[-*+]\\s+|[0-9]+\\.\\s+)\")\n\n\n@dataclass(frozen=True)\nclass Marker:\n    start: int\n    end: int\n    raw: str\n    source_id: int | None\n\n\ndef markers(text: str) -> list[Marker]:\n    result = []\n    for token in TOKEN.finditer(text):\n        raw = token.group()\n        if raw.startswith(\"\\\\\"):\n            continue\n        match = NUMBER.fullmatch(raw)\n        number = int(match.group(1)) if match else None\n        result.append(Marker(token.start(), token.end(), raw, number))\n    return result\n\n\ndef sentence_units(line: str) -> list[str]:\n    \"\"\"Split at punctuation outside markers; attach trailing citations left.\"\"\"\n    text = BULLET.sub(\"\", line).strip()\n    found = markers(text)\n    masked = list(text)\n    starts = {}\n    for marker in found:\n        masked[marker.start:marker.end] = \" \" * (marker.end - marker.start)\n        starts[marker.start] = marker.end\n    result = []\n    start = 0\n    for boundary in END.finditer(\"\".join(masked)):\n        if boundary.end() <= start:\n            continue\n        stop = boundary.end()\n        while stop < len(text):\n            if text[stop].isspace():\n                stop += 1\n            elif stop in starts:\n                stop = starts[stop]\n            else:\n                break\n        result.append(text[start:stop].strip())\n        start = stop\n    if text[start:].strip():\n        result.append(text[start:].strip())\n    return result\n\n\ndef claim_text(unit: str, references: list[Marker]) -> str:\n    \"\"\"Remove markers, not punctuation or escaped brackets.\"\"\"\n    parts = []\n    start = 0\n    for marker in references:\n        parts.append(unit[start:marker.start])\n        start = marker.end\n    parts.append(unit[start:])\n    clean = \" \".join(\"\".join(parts).split())\n    return re.sub(r\"\\s+([.!?,;:])\", r\"\\1\", clean)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/citation_validator/validator.py",
      "kind": "file",
      "title": "Create src/citation_validator/validator.py",
      "path": "src/citation_validator/validator.py",
      "blockId": null,
      "phase": "03 · Validate citations",
      "snapshot": "",
      "command": "touch src/citation_validator/validator.py",
      "output": "Expected: empty src/citation_validator/validator.py created."
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Import the actual prior interfaces",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block1",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Recognize canonical writer sections",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block2",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Model a validation issue",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block3",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Model a factual candidate",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block4",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Expose report counts",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block5",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Expose rates and pass status",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block6",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Adapt the actual search registry",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block7",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Locate unique expected headings",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block8",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Require the expected section order",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block9",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Validate the input and registry",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block10",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Prepare auditable result counters",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block11",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Preserve explicit insufficiency",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block12",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Walk each physical report line",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block13",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n\n    for index, original in enumerate(lines):\n        line = original.strip()\n        number = index + 1\n        if not line:\n            continue\n        if mode == \"writer\" and index > sources:\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Parse source entries separately",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block14",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n\n    for index, original in enumerate(lines):\n        line = original.strip()\n        number = index + 1\n        if not line:\n            continue\n        if mode == \"writer\" and index > sources:\n            if line == \"No sources cited.\":\n                empty_source_lines += 1\n                continue\n            match = SOURCE_LINE.fullmatch(line)\n            if not match:\n                issues.append(Issue(\"malformed_source_entry\", number, 0, line))\n                continue\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Detect duplicate source entries",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block15",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n\n    for index, original in enumerate(lines):\n        line = original.strip()\n        number = index + 1\n        if not line:\n            continue\n        if mode == \"writer\" and index > sources:\n            if line == \"No sources cited.\":\n                empty_source_lines += 1\n                continue\n            match = SOURCE_LINE.fullmatch(line)\n            if not match:\n                issues.append(Issue(\"malformed_source_entry\", number, 0, line))\n                continue\n            source_id = int(NUMBER.fullmatch(match.group(1)).group(1))\n            source = registry.get(source_id)\n            if source_id in listed:\n                issues.append(Issue(\"duplicate_source_entry\", number, 0, match.group(1)))\n            listed.add(source_id)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Compare the source metadata",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block16",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n\n    for index, original in enumerate(lines):\n        line = original.strip()\n        number = index + 1\n        if not line:\n            continue\n        if mode == \"writer\" and index > sources:\n            if line == \"No sources cited.\":\n                empty_source_lines += 1\n                continue\n            match = SOURCE_LINE.fullmatch(line)\n            if not match:\n                issues.append(Issue(\"malformed_source_entry\", number, 0, line))\n                continue\n            source_id = int(NUMBER.fullmatch(match.group(1)).group(1))\n            source = registry.get(source_id)\n            if source_id in listed:\n                issues.append(Issue(\"duplicate_source_entry\", number, 0, match.group(1)))\n            listed.add(source_id)\n            if source is None:\n                issues.append(Issue(\"unknown_source_entry\", number, 0, match.group(1)))\n            elif (escape(source.title), source.url) != match.group(2, 3):\n                issues.append(Issue(\"source_metadata_mismatch\", number, 0, match.group(1)))\n            continue\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Select factual candidates and citation tokens",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block17",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n\n    for index, original in enumerate(lines):\n        line = original.strip()\n        number = index + 1\n        if not line:\n            continue\n        if mode == \"writer\" and index > sources:\n            if line == \"No sources cited.\":\n                empty_source_lines += 1\n                continue\n            match = SOURCE_LINE.fullmatch(line)\n            if not match:\n                issues.append(Issue(\"malformed_source_entry\", number, 0, line))\n                continue\n            source_id = int(NUMBER.fullmatch(match.group(1)).group(1))\n            source = registry.get(source_id)\n            if source_id in listed:\n                issues.append(Issue(\"duplicate_source_entry\", number, 0, match.group(1)))\n            listed.add(source_id)\n            if source is None:\n                issues.append(Issue(\"unknown_source_entry\", number, 0, match.group(1)))\n            elif (escape(source.title), source.url) != match.group(2, 3):\n                issues.append(Issue(\"source_metadata_mismatch\", number, 0, match.group(1)))\n            continue\n\n        factual_scope = findings < index < unknowns and not line.startswith(\"#\")\n        if mode == \"writer\" and insufficient and line == EMPTY_FINDINGS:\n            factual_scope = False\n        for sentence, unit in enumerate(sentence_units(line), 1):\n            found = markers(unit)\n            guesses = []\n            valid_ids = []\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Count malformed and valid numeric markers",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block18",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n\n    for index, original in enumerate(lines):\n        line = original.strip()\n        number = index + 1\n        if not line:\n            continue\n        if mode == \"writer\" and index > sources:\n            if line == \"No sources cited.\":\n                empty_source_lines += 1\n                continue\n            match = SOURCE_LINE.fullmatch(line)\n            if not match:\n                issues.append(Issue(\"malformed_source_entry\", number, 0, line))\n                continue\n            source_id = int(NUMBER.fullmatch(match.group(1)).group(1))\n            source = registry.get(source_id)\n            if source_id in listed:\n                issues.append(Issue(\"duplicate_source_entry\", number, 0, match.group(1)))\n            listed.add(source_id)\n            if source is None:\n                issues.append(Issue(\"unknown_source_entry\", number, 0, match.group(1)))\n            elif (escape(source.title), source.url) != match.group(2, 3):\n                issues.append(Issue(\"source_metadata_mismatch\", number, 0, match.group(1)))\n            continue\n\n        factual_scope = findings < index < unknowns and not line.startswith(\"#\")\n        if mode == \"writer\" and insufficient and line == EMPTY_FINDINGS:\n            factual_scope = False\n        for sentence, unit in enumerate(sentence_units(line), 1):\n            found = markers(unit)\n            guesses = []\n            valid_ids = []\n            for marker in found:\n                refs += 1\n                source_id = marker.source_id\n                if source_id is None:\n                    malformed += 1\n                    issues.append(Issue(\"malformed_marker\", number, sentence, marker.raw))\n                else:\n                    guesses.append(source_id)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Check each guessed ID against the registry",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block19",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n\n    for index, original in enumerate(lines):\n        line = original.strip()\n        number = index + 1\n        if not line:\n            continue\n        if mode == \"writer\" and index > sources:\n            if line == \"No sources cited.\":\n                empty_source_lines += 1\n                continue\n            match = SOURCE_LINE.fullmatch(line)\n            if not match:\n                issues.append(Issue(\"malformed_source_entry\", number, 0, line))\n                continue\n            source_id = int(NUMBER.fullmatch(match.group(1)).group(1))\n            source = registry.get(source_id)\n            if source_id in listed:\n                issues.append(Issue(\"duplicate_source_entry\", number, 0, match.group(1)))\n            listed.add(source_id)\n            if source is None:\n                issues.append(Issue(\"unknown_source_entry\", number, 0, match.group(1)))\n            elif (escape(source.title), source.url) != match.group(2, 3):\n                issues.append(Issue(\"source_metadata_mismatch\", number, 0, match.group(1)))\n            continue\n\n        factual_scope = findings < index < unknowns and not line.startswith(\"#\")\n        if mode == \"writer\" and insufficient and line == EMPTY_FINDINGS:\n            factual_scope = False\n        for sentence, unit in enumerate(sentence_units(line), 1):\n            found = markers(unit)\n            guesses = []\n            valid_ids = []\n            for marker in found:\n                refs += 1\n                source_id = marker.source_id\n                if source_id is None:\n                    malformed += 1\n                    issues.append(Issue(\"malformed_marker\", number, sentence, marker.raw))\n                else:\n                    guesses.append(source_id)\n                    if source_id not in registry:\n                        unknown += 1\n                        issues.append(Issue(\"unknown_id\", number, sentence, marker.raw))\n                    else:\n                        valid_ids.append(source_id)\n                        used.add(source_id)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Extract claim and reject orphan markers",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block20",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n\n    for index, original in enumerate(lines):\n        line = original.strip()\n        number = index + 1\n        if not line:\n            continue\n        if mode == \"writer\" and index > sources:\n            if line == \"No sources cited.\":\n                empty_source_lines += 1\n                continue\n            match = SOURCE_LINE.fullmatch(line)\n            if not match:\n                issues.append(Issue(\"malformed_source_entry\", number, 0, line))\n                continue\n            source_id = int(NUMBER.fullmatch(match.group(1)).group(1))\n            source = registry.get(source_id)\n            if source_id in listed:\n                issues.append(Issue(\"duplicate_source_entry\", number, 0, match.group(1)))\n            listed.add(source_id)\n            if source is None:\n                issues.append(Issue(\"unknown_source_entry\", number, 0, match.group(1)))\n            elif (escape(source.title), source.url) != match.group(2, 3):\n                issues.append(Issue(\"source_metadata_mismatch\", number, 0, match.group(1)))\n            continue\n\n        factual_scope = findings < index < unknowns and not line.startswith(\"#\")\n        if mode == \"writer\" and insufficient and line == EMPTY_FINDINGS:\n            factual_scope = False\n        for sentence, unit in enumerate(sentence_units(line), 1):\n            found = markers(unit)\n            guesses = []\n            valid_ids = []\n            for marker in found:\n                refs += 1\n                source_id = marker.source_id\n                if source_id is None:\n                    malformed += 1\n                    issues.append(Issue(\"malformed_marker\", number, sentence, marker.raw))\n                else:\n                    guesses.append(source_id)\n                    if source_id not in registry:\n                        unknown += 1\n                        issues.append(Issue(\"unknown_id\", number, sentence, marker.raw))\n                    else:\n                        valid_ids.append(source_id)\n                        used.add(source_id)\n            text = claim_text(unit, found)\n            if found and not any(char.isalnum() for char in text):\n                issues.append(Issue(\"orphan_marker\", number, sentence, unit))\n            if not factual_scope or not any(char.isalnum() for char in text):\n                continue\n            claims.append(Claim(number, sentence, text, tuple(dict.fromkeys(valid_ids))))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Measure both forms of coverage",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block21",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n\n    for index, original in enumerate(lines):\n        line = original.strip()\n        number = index + 1\n        if not line:\n            continue\n        if mode == \"writer\" and index > sources:\n            if line == \"No sources cited.\":\n                empty_source_lines += 1\n                continue\n            match = SOURCE_LINE.fullmatch(line)\n            if not match:\n                issues.append(Issue(\"malformed_source_entry\", number, 0, line))\n                continue\n            source_id = int(NUMBER.fullmatch(match.group(1)).group(1))\n            source = registry.get(source_id)\n            if source_id in listed:\n                issues.append(Issue(\"duplicate_source_entry\", number, 0, match.group(1)))\n            listed.add(source_id)\n            if source is None:\n                issues.append(Issue(\"unknown_source_entry\", number, 0, match.group(1)))\n            elif (escape(source.title), source.url) != match.group(2, 3):\n                issues.append(Issue(\"source_metadata_mismatch\", number, 0, match.group(1)))\n            continue\n\n        factual_scope = findings < index < unknowns and not line.startswith(\"#\")\n        if mode == \"writer\" and insufficient and line == EMPTY_FINDINGS:\n            factual_scope = False\n        for sentence, unit in enumerate(sentence_units(line), 1):\n            found = markers(unit)\n            guesses = []\n            valid_ids = []\n            for marker in found:\n                refs += 1\n                source_id = marker.source_id\n                if source_id is None:\n                    malformed += 1\n                    issues.append(Issue(\"malformed_marker\", number, sentence, marker.raw))\n                else:\n                    guesses.append(source_id)\n                    if source_id not in registry:\n                        unknown += 1\n                        issues.append(Issue(\"unknown_id\", number, sentence, marker.raw))\n                    else:\n                        valid_ids.append(source_id)\n                        used.add(source_id)\n            text = claim_text(unit, found)\n            if found and not any(char.isalnum() for char in text):\n                issues.append(Issue(\"orphan_marker\", number, sentence, unit))\n            if not factual_scope or not any(char.isalnum() for char in text):\n                continue\n            claims.append(Claim(number, sentence, text, tuple(dict.fromkeys(valid_ids))))\n            cited += bool(guesses)\n            registered += bool(valid_ids)\n            if not guesses:\n                issues.append(Issue(\"uncited_assertion\", number, sentence))\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Check the complete source list",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block22",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n\n    for index, original in enumerate(lines):\n        line = original.strip()\n        number = index + 1\n        if not line:\n            continue\n        if mode == \"writer\" and index > sources:\n            if line == \"No sources cited.\":\n                empty_source_lines += 1\n                continue\n            match = SOURCE_LINE.fullmatch(line)\n            if not match:\n                issues.append(Issue(\"malformed_source_entry\", number, 0, line))\n                continue\n            source_id = int(NUMBER.fullmatch(match.group(1)).group(1))\n            source = registry.get(source_id)\n            if source_id in listed:\n                issues.append(Issue(\"duplicate_source_entry\", number, 0, match.group(1)))\n            listed.add(source_id)\n            if source is None:\n                issues.append(Issue(\"unknown_source_entry\", number, 0, match.group(1)))\n            elif (escape(source.title), source.url) != match.group(2, 3):\n                issues.append(Issue(\"source_metadata_mismatch\", number, 0, match.group(1)))\n            continue\n\n        factual_scope = findings < index < unknowns and not line.startswith(\"#\")\n        if mode == \"writer\" and insufficient and line == EMPTY_FINDINGS:\n            factual_scope = False\n        for sentence, unit in enumerate(sentence_units(line), 1):\n            found = markers(unit)\n            guesses = []\n            valid_ids = []\n            for marker in found:\n                refs += 1\n                source_id = marker.source_id\n                if source_id is None:\n                    malformed += 1\n                    issues.append(Issue(\"malformed_marker\", number, sentence, marker.raw))\n                else:\n                    guesses.append(source_id)\n                    if source_id not in registry:\n                        unknown += 1\n                        issues.append(Issue(\"unknown_id\", number, sentence, marker.raw))\n                    else:\n                        valid_ids.append(source_id)\n                        used.add(source_id)\n            text = claim_text(unit, found)\n            if found and not any(char.isalnum() for char in text):\n                issues.append(Issue(\"orphan_marker\", number, sentence, unit))\n            if not factual_scope or not any(char.isalnum() for char in text):\n                continue\n            claims.append(Claim(number, sentence, text, tuple(dict.fromkeys(valid_ids))))\n            cited += bool(guesses)\n            registered += bool(valid_ids)\n            if not guesses:\n                issues.append(Issue(\"uncited_assertion\", number, sentence))\n\n    if mode == \"writer\" and used != listed:\n        issues.append(Issue(\"source_list_mismatch\", sources + 1, 0))\n    if mode == \"writer\" and (empty_source_lines != int(not listed)):\n        issues.append(Issue(\"invalid_empty_source_list\", sources + 1, 0))\n    if not claims and not (mode == \"writer\" and insufficient):\n        issues.append(Issue(\"empty_claims\", 0, 0))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Return metrics with real denominators",
      "path": "src/citation_validator/validator.py",
      "blockId": "src/citation_validator/validator.py#block23",
      "phase": "03 · Validate citations",
      "snapshot": "\"\"\"Check mechanical reference integrity, not semantic support.\"\"\"\nimport re\nfrom dataclasses import dataclass\nfrom cited_report.contracts import Source, evidence_index, numbered_registry\nfrom cited_report.writer import escape\nfrom evidence_store.store import EvidenceStore\nfrom eval_metrics.metrics import ratio\nfrom .parsing import NUMBER, markers, sentence_units, claim_text\n\nSOURCE_LINE = re.compile(r\"^- (\\[[1-9][0-9]{0,8}\\]) (.+) — `([^`]+)`$\")\nSECTIONS = (\"## Findings\", \"## What we don't know\", \"## Sources\")\nEMPTY_FINDINGS = \"No verified findings were supplied; no factual report can be written.\"\n\n\n@dataclass(frozen=True)\nclass Issue:\n    code: str\n    line: int\n    sentence: int\n    marker: str = \"\"\n\n\n@dataclass(frozen=True)\nclass Claim:\n    line: int\n    sentence: int\n    text: str\n    source_ids: tuple[int, ...]\n\n\n@dataclass(frozen=True)\nclass Validation:\n    claims: tuple[Claim, ...]\n    issues: tuple[Issue, ...]\n    factual_sentences: int\n    cited_sentences: int\n    registered_cited_sentences: int\n    reference_count: int\n    unknown_count: int\n    malformed_count: int\n    citation_coverage: float | None\n    registered_coverage: float | None\n    broken_citation_rate: float | None\n\n    @property\n    def valid(self) -> bool:\n        return not self.issues\n\n\ndef registry_from_store(store: EvidenceStore) -> dict[int, Source]:\n    \"\"\"Convert M06's URL-bearing snapshot into M12's final numbering.\"\"\"\n    sources = store.snapshot()[\"sources\"]\n    return numbered_registry({item[\"url\"]: item[\"title\"] for item in sources.values()})\n\n\ndef writer_sections(lines: list[str]) -> tuple[int, int, int]:\n    positions = []\n    for heading in SECTIONS:\n        matches = [i for i, line in enumerate(lines) if line.strip() == heading]\n        if len(matches) != 1:\n            raise ValueError(\"writer_section_missing_or_repeated\")\n        positions.append(matches[0])\n    if positions != sorted(positions):\n        raise ValueError(\"writer_sections_out_of_order\")\n    return tuple(positions)\n\n\ndef validate(markdown: str, registry: dict[int, Source],\n             *, mode: str = \"plain\") -> Validation:\n    if not isinstance(markdown, str) or len(markdown) > 60000:\n        raise ValueError(\"invalid_report\")\n    if mode not in (\"plain\", \"writer\"):\n        raise ValueError(\"invalid_mode\")\n    evidence_index([], registry)  # Reuse M12's strict source contract.\n    lines = markdown.splitlines()\n    issues = []\n    claims = []\n    cited = registered = refs = unknown = malformed = 0\n    used = set()\n    listed = set()\n    empty_source_lines = 0\n    insufficient = False\n    if mode == \"writer\":\n        findings, unknowns, sources = writer_sections(lines)\n        insufficient = \"**Evidence status:** insufficient\" in lines[:findings]\n        finding_content = [line.strip() for line in lines[findings + 1:unknowns]\n                           if line.strip()]\n        if insufficient and finding_content != [EMPTY_FINDINGS]:\n            issues.append(Issue(\"invalid_insufficient_findings\", findings + 1, 0))\n    else:\n        findings, unknowns, sources = -1, len(lines), len(lines)\n\n    for index, original in enumerate(lines):\n        line = original.strip()\n        number = index + 1\n        if not line:\n            continue\n        if mode == \"writer\" and index > sources:\n            if line == \"No sources cited.\":\n                empty_source_lines += 1\n                continue\n            match = SOURCE_LINE.fullmatch(line)\n            if not match:\n                issues.append(Issue(\"malformed_source_entry\", number, 0, line))\n                continue\n            source_id = int(NUMBER.fullmatch(match.group(1)).group(1))\n            source = registry.get(source_id)\n            if source_id in listed:\n                issues.append(Issue(\"duplicate_source_entry\", number, 0, match.group(1)))\n            listed.add(source_id)\n            if source is None:\n                issues.append(Issue(\"unknown_source_entry\", number, 0, match.group(1)))\n            elif (escape(source.title), source.url) != match.group(2, 3):\n                issues.append(Issue(\"source_metadata_mismatch\", number, 0, match.group(1)))\n            continue\n\n        factual_scope = findings < index < unknowns and not line.startswith(\"#\")\n        if mode == \"writer\" and insufficient and line == EMPTY_FINDINGS:\n            factual_scope = False\n        for sentence, unit in enumerate(sentence_units(line), 1):\n            found = markers(unit)\n            guesses = []\n            valid_ids = []\n            for marker in found:\n                refs += 1\n                source_id = marker.source_id\n                if source_id is None:\n                    malformed += 1\n                    issues.append(Issue(\"malformed_marker\", number, sentence, marker.raw))\n                else:\n                    guesses.append(source_id)\n                    if source_id not in registry:\n                        unknown += 1\n                        issues.append(Issue(\"unknown_id\", number, sentence, marker.raw))\n                    else:\n                        valid_ids.append(source_id)\n                        used.add(source_id)\n            text = claim_text(unit, found)\n            if found and not any(char.isalnum() for char in text):\n                issues.append(Issue(\"orphan_marker\", number, sentence, unit))\n            if not factual_scope or not any(char.isalnum() for char in text):\n                continue\n            claims.append(Claim(number, sentence, text, tuple(dict.fromkeys(valid_ids))))\n            cited += bool(guesses)\n            registered += bool(valid_ids)\n            if not guesses:\n                issues.append(Issue(\"uncited_assertion\", number, sentence))\n\n    if mode == \"writer\" and used != listed:\n        issues.append(Issue(\"source_list_mismatch\", sources + 1, 0))\n    if mode == \"writer\" and (empty_source_lines != int(not listed)):\n        issues.append(Issue(\"invalid_empty_source_list\", sources + 1, 0))\n    if not claims and not (mode == \"writer\" and insufficient):\n        issues.append(Issue(\"empty_claims\", 0, 0))\n    return Validation(tuple(claims), tuple(issues), len(claims), cited, registered,\n                      refs, unknown, malformed, ratio(cited, len(claims)),\n                      ratio(registered, len(claims)), ratio(unknown + malformed, refs))\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/citation_validator/cli.py",
      "kind": "file",
      "title": "Create src/citation_validator/cli.py",
      "path": "src/citation_validator/cli.py",
      "blockId": null,
      "phase": "04 · Integrate real reports",
      "snapshot": "",
      "command": "touch src/citation_validator/cli.py",
      "output": "Expected: empty src/citation_validator/cli.py created."
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Import the actual offline writer",
      "path": "src/citation_validator/cli.py",
      "blockId": "src/citation_validator/cli.py#block1",
      "phase": "04 · Integrate real reports",
      "snapshot": "\"\"\"Demonstrate real upstream packages using offline fixtures.\"\"\"\nimport argparse\nimport asyncio\nimport json\nfrom dataclasses import asdict\nfrom cited_report.contracts import numbered_registry\nfrom cited_report.fixture import FixtureWriter, research_fixture\nfrom cited_report.writer import report_from_state\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Connect the real registry and validator",
      "path": "src/citation_validator/cli.py",
      "blockId": "src/citation_validator/cli.py#block2",
      "phase": "04 · Integrate real reports",
      "snapshot": "\"\"\"Demonstrate real upstream packages using offline fixtures.\"\"\"\nimport argparse\nimport asyncio\nimport json\nfrom dataclasses import asdict\nfrom cited_report.contracts import numbered_registry\nfrom cited_report.fixture import FixtureWriter, research_fixture\nfrom cited_report.writer import report_from_state\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom .validator import registry_from_store, validate\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:57",
      "kind": "block",
      "title": "Create the requested broken draft",
      "path": "src/citation_validator/cli.py",
      "blockId": "src/citation_validator/cli.py#block3",
      "phase": "04 · Integrate real reports",
      "snapshot": "\"\"\"Demonstrate real upstream packages using offline fixtures.\"\"\"\nimport argparse\nimport asyncio\nimport json\nfrom dataclasses import asdict\nfrom cited_report.contracts import numbered_registry\nfrom cited_report.fixture import FixtureWriter, research_fixture\nfrom cited_report.writer import report_from_state\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom .validator import registry_from_store, validate\n\n\ndef demo():\n    store = EvidenceStore()\n    store.ingest([SearchHit(\"Local fixture\", \"https://fixture.example/one\",\n                            \"This synthetic snippet contains one example claim.\")])\n    return \"Claim [1]. Unsupported sentence. Another [99].\", registry_from_store(store)\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Run the real writer and inject a failure",
      "path": "src/citation_validator/cli.py",
      "blockId": "src/citation_validator/cli.py#block4",
      "phase": "04 · Integrate real reports",
      "snapshot": "\"\"\"Demonstrate real upstream packages using offline fixtures.\"\"\"\nimport argparse\nimport asyncio\nimport json\nfrom dataclasses import asdict\nfrom cited_report.contracts import numbered_registry\nfrom cited_report.fixture import FixtureWriter, research_fixture\nfrom cited_report.writer import report_from_state\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom .validator import registry_from_store, validate\n\n\ndef demo():\n    store = EvidenceStore()\n    store.ingest([SearchHit(\"Local fixture\", \"https://fixture.example/one\",\n                            \"This synthetic snippet contains one example claim.\")])\n    return \"Claim [1]. Unsupported sentence. Another [99].\", registry_from_store(store)\n\n\nasync def upstream(case: str):\n    state = await research_fixture(\"empty\" if case == \"empty\" else \"early\")\n    result = report_from_state(FixtureWriter(), state)\n    markdown = result[\"markdown\"]\n    if case == \"tampered\":\n        markdown = markdown.replace(\"[1]\", \"[99]\", 1)\n    return markdown, numbered_registry(state[\"sources\"])\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Expose explicit CLI scenarios",
      "path": "src/citation_validator/cli.py",
      "blockId": "src/citation_validator/cli.py#block5",
      "phase": "04 · Integrate real reports",
      "snapshot": "\"\"\"Demonstrate real upstream packages using offline fixtures.\"\"\"\nimport argparse\nimport asyncio\nimport json\nfrom dataclasses import asdict\nfrom cited_report.contracts import numbered_registry\nfrom cited_report.fixture import FixtureWriter, research_fixture\nfrom cited_report.writer import report_from_state\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom .validator import registry_from_store, validate\n\n\ndef demo():\n    store = EvidenceStore()\n    store.ingest([SearchHit(\"Local fixture\", \"https://fixture.example/one\",\n                            \"This synthetic snippet contains one example claim.\")])\n    return \"Claim [1]. Unsupported sentence. Another [99].\", registry_from_store(store)\n\n\nasync def upstream(case: str):\n    state = await research_fixture(\"empty\" if case == \"empty\" else \"early\")\n    result = report_from_state(FixtureWriter(), state)\n    markdown = result[\"markdown\"]\n    if case == \"tampered\":\n        markdown = markdown.replace(\"[1]\", \"[99]\", 1)\n    return markdown, numbered_registry(state[\"sources\"])\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate citation mechanics\")\n    parser.add_argument(\"--case\", choices=(\"demo\", \"writer\", \"tampered\", \"empty\"),\n                        default=\"demo\")\n    args = parser.parse_args()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Select plain or canonical writer mode",
      "path": "src/citation_validator/cli.py",
      "blockId": "src/citation_validator/cli.py#block6",
      "phase": "04 · Integrate real reports",
      "snapshot": "\"\"\"Demonstrate real upstream packages using offline fixtures.\"\"\"\nimport argparse\nimport asyncio\nimport json\nfrom dataclasses import asdict\nfrom cited_report.contracts import numbered_registry\nfrom cited_report.fixture import FixtureWriter, research_fixture\nfrom cited_report.writer import report_from_state\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom .validator import registry_from_store, validate\n\n\ndef demo():\n    store = EvidenceStore()\n    store.ingest([SearchHit(\"Local fixture\", \"https://fixture.example/one\",\n                            \"This synthetic snippet contains one example claim.\")])\n    return \"Claim [1]. Unsupported sentence. Another [99].\", registry_from_store(store)\n\n\nasync def upstream(case: str):\n    state = await research_fixture(\"empty\" if case == \"empty\" else \"early\")\n    result = report_from_state(FixtureWriter(), state)\n    markdown = result[\"markdown\"]\n    if case == \"tampered\":\n        markdown = markdown.replace(\"[1]\", \"[99]\", 1)\n    return markdown, numbered_registry(state[\"sources\"])\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate citation mechanics\")\n    parser.add_argument(\"--case\", choices=(\"demo\", \"writer\", \"tampered\", \"empty\"),\n                        default=\"demo\")\n    args = parser.parse_args()\n    if args.case == \"demo\":\n        markdown, registry = demo()\n        mode = \"plain\"\n    else:\n        markdown, registry = asyncio.run(upstream(args.case))\n        mode = \"writer\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Print the structured report and exit status",
      "path": "src/citation_validator/cli.py",
      "blockId": "src/citation_validator/cli.py#block7",
      "phase": "04 · Integrate real reports",
      "snapshot": "\"\"\"Demonstrate real upstream packages using offline fixtures.\"\"\"\nimport argparse\nimport asyncio\nimport json\nfrom dataclasses import asdict\nfrom cited_report.contracts import numbered_registry\nfrom cited_report.fixture import FixtureWriter, research_fixture\nfrom cited_report.writer import report_from_state\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom .validator import registry_from_store, validate\n\n\ndef demo():\n    store = EvidenceStore()\n    store.ingest([SearchHit(\"Local fixture\", \"https://fixture.example/one\",\n                            \"This synthetic snippet contains one example claim.\")])\n    return \"Claim [1]. Unsupported sentence. Another [99].\", registry_from_store(store)\n\n\nasync def upstream(case: str):\n    state = await research_fixture(\"empty\" if case == \"empty\" else \"early\")\n    result = report_from_state(FixtureWriter(), state)\n    markdown = result[\"markdown\"]\n    if case == \"tampered\":\n        markdown = markdown.replace(\"[1]\", \"[99]\", 1)\n    return markdown, numbered_registry(state[\"sources\"])\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate citation mechanics\")\n    parser.add_argument(\"--case\", choices=(\"demo\", \"writer\", \"tampered\", \"empty\"),\n                        default=\"demo\")\n    args = parser.parse_args()\n    if args.case == \"demo\":\n        markdown, registry = demo()\n        mode = \"plain\"\n    else:\n        markdown, registry = asyncio.run(upstream(args.case))\n        mode = \"writer\"\n    result = validate(markdown, registry, mode=mode)\n    print(json.dumps({\"valid\": result.valid, **asdict(result)}, indent=2))\n    return 0 if result.valid else 1\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:tests/test_validator.py",
      "kind": "file",
      "title": "Create tests/test_validator.py",
      "path": "tests/test_validator.py",
      "blockId": null,
      "phase": "05 · Test and verify",
      "snapshot": "",
      "command": "touch tests/test_validator.py",
      "output": "Expected: empty tests/test_validator.py created."
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Set up parser and actual integration tests",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block1",
      "phase": "05 · Test and verify",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:64",
      "kind": "block",
      "title": "Share a tiny registry and issue helper",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block2",
      "phase": "05 · Test and verify",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Verify the requested three-sentence example",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block3",
      "phase": "05 · Test and verify",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Verify reference attachment before or after punctuation",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block4",
      "phase": "05 · Test and verify",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Reject malformed bracket formats",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block5",
      "phase": "05 · Test and verify",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:68",
      "kind": "block",
      "title": "Count repeated and unknown references correctly",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block6",
      "phase": "05 · Test and verify",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Honor escaped literal brackets",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block7",
      "phase": "05 · Test and verify",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n\ndef test_escaped_brackets():\n    r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)\n    assert r.valid and r.reference_count == 1\n    assert r.claims[0].text == r\"Array \\[99\\] is literal.\"\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Test undefined coverage denominators",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block8",
      "phase": "05 · Test and verify",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n\ndef test_escaped_brackets():\n    r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)\n    assert r.valid and r.reference_count == 1\n    assert r.claims[0].text == r\"Array \\[99\\] is literal.\"\n\n\ndef test_missing_and_empty_denominators():\n    r = validate(\"Uncited assertion.\", REGISTRY)\n    assert r.citation_coverage == 0 and r.broken_citation_rate is None\n    r = validate(\"\", REGISTRY)\n    assert codes(r) == [\"empty_claims\"]\n    assert r.citation_coverage is None and r.broken_citation_rate is None\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "block",
      "title": "Reject unsupported orphan references",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block9",
      "phase": "05 · Test and verify",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n\ndef test_escaped_brackets():\n    r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)\n    assert r.valid and r.reference_count == 1\n    assert r.claims[0].text == r\"Array \\[99\\] is literal.\"\n\n\ndef test_missing_and_empty_denominators():\n    r = validate(\"Uncited assertion.\", REGISTRY)\n    assert r.citation_coverage == 0 and r.broken_citation_rate is None\n    r = validate(\"\", REGISTRY)\n    assert codes(r) == [\"empty_claims\"]\n    assert r.citation_coverage is None and r.broken_citation_rate is None\n\n\ndef test_orphan_marker():\n    r = validate(\"[1]\", REGISTRY)\n    assert \"orphan_marker\" in codes(r)\n    assert r.factual_sentences == 0 and not r.valid\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:72",
      "kind": "block",
      "title": "Exercise actual ID remapping",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block10",
      "phase": "05 · Test and verify",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n\ndef test_escaped_brackets():\n    r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)\n    assert r.valid and r.reference_count == 1\n    assert r.claims[0].text == r\"Array \\[99\\] is literal.\"\n\n\ndef test_missing_and_empty_denominators():\n    r = validate(\"Uncited assertion.\", REGISTRY)\n    assert r.citation_coverage == 0 and r.broken_citation_rate is None\n    r = validate(\"\", REGISTRY)\n    assert codes(r) == [\"empty_claims\"]\n    assert r.citation_coverage is None and r.broken_citation_rate is None\n\n\ndef test_orphan_marker():\n    r = validate(\"[1]\", REGISTRY)\n    assert \"orphan_marker\" in codes(r)\n    assert r.factual_sentences == 0 and not r.valid\n\n\ndef test_source_registry_validation_and_remapping():\n    store = EvidenceStore()\n    hits = [SearchHit(\"Z\", \"https://fixture.example/z\", \"Z fixture evidence with adequate length.\"),\n            SearchHit(\"A\", \"https://fixture.example/a\", \"A fixture evidence with adequate length.\")]\n    assert store.ingest(hits)[\"accepted\"] == 2\n    assert store.snapshot()[\"sources\"][1][\"url\"].endswith(\"/z\")\n    mapped = registry_from_store(store)\n    assert mapped[1].url.endswith(\"/a\") and mapped[2].url.endswith(\"/z\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Check strict registry source contracts",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block11",
      "phase": "05 · Test and verify",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n\ndef test_escaped_brackets():\n    r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)\n    assert r.valid and r.reference_count == 1\n    assert r.claims[0].text == r\"Array \\[99\\] is literal.\"\n\n\ndef test_missing_and_empty_denominators():\n    r = validate(\"Uncited assertion.\", REGISTRY)\n    assert r.citation_coverage == 0 and r.broken_citation_rate is None\n    r = validate(\"\", REGISTRY)\n    assert codes(r) == [\"empty_claims\"]\n    assert r.citation_coverage is None and r.broken_citation_rate is None\n\n\ndef test_orphan_marker():\n    r = validate(\"[1]\", REGISTRY)\n    assert \"orphan_marker\" in codes(r)\n    assert r.factual_sentences == 0 and not r.valid\n\n\ndef test_source_registry_validation_and_remapping():\n    store = EvidenceStore()\n    hits = [SearchHit(\"Z\", \"https://fixture.example/z\", \"Z fixture evidence with adequate length.\"),\n            SearchHit(\"A\", \"https://fixture.example/a\", \"A fixture evidence with adequate length.\")]\n    assert store.ingest(hits)[\"accepted\"] == 2\n    assert store.snapshot()[\"sources\"][1][\"url\"].endswith(\"/z\")\n    mapped = registry_from_store(store)\n    assert mapped[1].url.endswith(\"/a\") and mapped[2].url.endswith(\"/z\")\n    assert validate(\"Claim [1].\", mapped).valid\n    with pytest.raises(ValueError, match=\"invalid_source_id\"):\n        validate(\"Claim [1].\", {True: REGISTRY[1]})\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
      "kind": "block",
      "title": "Run the actual writer fixture scenarios",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block12",
      "phase": "05 · Test and verify",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n\ndef test_escaped_brackets():\n    r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)\n    assert r.valid and r.reference_count == 1\n    assert r.claims[0].text == r\"Array \\[99\\] is literal.\"\n\n\ndef test_missing_and_empty_denominators():\n    r = validate(\"Uncited assertion.\", REGISTRY)\n    assert r.citation_coverage == 0 and r.broken_citation_rate is None\n    r = validate(\"\", REGISTRY)\n    assert codes(r) == [\"empty_claims\"]\n    assert r.citation_coverage is None and r.broken_citation_rate is None\n\n\ndef test_orphan_marker():\n    r = validate(\"[1]\", REGISTRY)\n    assert \"orphan_marker\" in codes(r)\n    assert r.factual_sentences == 0 and not r.valid\n\n\ndef test_source_registry_validation_and_remapping():\n    store = EvidenceStore()\n    hits = [SearchHit(\"Z\", \"https://fixture.example/z\", \"Z fixture evidence with adequate length.\"),\n            SearchHit(\"A\", \"https://fixture.example/a\", \"A fixture evidence with adequate length.\")]\n    assert store.ingest(hits)[\"accepted\"] == 2\n    assert store.snapshot()[\"sources\"][1][\"url\"].endswith(\"/z\")\n    mapped = registry_from_store(store)\n    assert mapped[1].url.endswith(\"/a\") and mapped[2].url.endswith(\"/z\")\n    assert validate(\"Claim [1].\", mapped).valid\n    with pytest.raises(ValueError, match=\"invalid_source_id\"):\n        validate(\"Claim [1].\", {True: REGISTRY[1]})\n\n\n@pytest.mark.parametrize(\"case,valid,count\", [\n    (\"writer\", True, 6), (\"tampered\", False, 6), (\"empty\", True, 0),\n])\ndef test_actual_upstream_writer(case, valid, count):\n    markdown, registry = asyncio.run(upstream(case))\n    r = validate(markdown, registry, mode=\"writer\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:75",
      "kind": "block",
      "title": "Assert real writer validation results",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block13",
      "phase": "05 · Test and verify",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n\ndef test_escaped_brackets():\n    r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)\n    assert r.valid and r.reference_count == 1\n    assert r.claims[0].text == r\"Array \\[99\\] is literal.\"\n\n\ndef test_missing_and_empty_denominators():\n    r = validate(\"Uncited assertion.\", REGISTRY)\n    assert r.citation_coverage == 0 and r.broken_citation_rate is None\n    r = validate(\"\", REGISTRY)\n    assert codes(r) == [\"empty_claims\"]\n    assert r.citation_coverage is None and r.broken_citation_rate is None\n\n\ndef test_orphan_marker():\n    r = validate(\"[1]\", REGISTRY)\n    assert \"orphan_marker\" in codes(r)\n    assert r.factual_sentences == 0 and not r.valid\n\n\ndef test_source_registry_validation_and_remapping():\n    store = EvidenceStore()\n    hits = [SearchHit(\"Z\", \"https://fixture.example/z\", \"Z fixture evidence with adequate length.\"),\n            SearchHit(\"A\", \"https://fixture.example/a\", \"A fixture evidence with adequate length.\")]\n    assert store.ingest(hits)[\"accepted\"] == 2\n    assert store.snapshot()[\"sources\"][1][\"url\"].endswith(\"/z\")\n    mapped = registry_from_store(store)\n    assert mapped[1].url.endswith(\"/a\") and mapped[2].url.endswith(\"/z\")\n    assert validate(\"Claim [1].\", mapped).valid\n    with pytest.raises(ValueError, match=\"invalid_source_id\"):\n        validate(\"Claim [1].\", {True: REGISTRY[1]})\n\n\n@pytest.mark.parametrize(\"case,valid,count\", [\n    (\"writer\", True, 6), (\"tampered\", False, 6), (\"empty\", True, 0),\n])\ndef test_actual_upstream_writer(case, valid, count):\n    markdown, registry = asyncio.run(upstream(case))\n    r = validate(markdown, registry, mode=\"writer\")\n    assert r.valid is valid and r.factual_sentences == count\n    if case == \"writer\":\n        assert r.registered_coverage == 1 and r.broken_citation_rate == 0\n    elif case == \"tampered\":\n        assert \"unknown_id\" in codes(r) and \"source_list_mismatch\" in codes(r)\n    else:\n        assert r.citation_coverage is None and r.reference_count == 0\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "block",
      "title": "Exclude source metadata from coverage",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block14",
      "phase": "05 · Test and verify",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n\ndef test_escaped_brackets():\n    r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)\n    assert r.valid and r.reference_count == 1\n    assert r.claims[0].text == r\"Array \\[99\\] is literal.\"\n\n\ndef test_missing_and_empty_denominators():\n    r = validate(\"Uncited assertion.\", REGISTRY)\n    assert r.citation_coverage == 0 and r.broken_citation_rate is None\n    r = validate(\"\", REGISTRY)\n    assert codes(r) == [\"empty_claims\"]\n    assert r.citation_coverage is None and r.broken_citation_rate is None\n\n\ndef test_orphan_marker():\n    r = validate(\"[1]\", REGISTRY)\n    assert \"orphan_marker\" in codes(r)\n    assert r.factual_sentences == 0 and not r.valid\n\n\ndef test_source_registry_validation_and_remapping():\n    store = EvidenceStore()\n    hits = [SearchHit(\"Z\", \"https://fixture.example/z\", \"Z fixture evidence with adequate length.\"),\n            SearchHit(\"A\", \"https://fixture.example/a\", \"A fixture evidence with adequate length.\")]\n    assert store.ingest(hits)[\"accepted\"] == 2\n    assert store.snapshot()[\"sources\"][1][\"url\"].endswith(\"/z\")\n    mapped = registry_from_store(store)\n    assert mapped[1].url.endswith(\"/a\") and mapped[2].url.endswith(\"/z\")\n    assert validate(\"Claim [1].\", mapped).valid\n    with pytest.raises(ValueError, match=\"invalid_source_id\"):\n        validate(\"Claim [1].\", {True: REGISTRY[1]})\n\n\n@pytest.mark.parametrize(\"case,valid,count\", [\n    (\"writer\", True, 6), (\"tampered\", False, 6), (\"empty\", True, 0),\n])\ndef test_actual_upstream_writer(case, valid, count):\n    markdown, registry = asyncio.run(upstream(case))\n    r = validate(markdown, registry, mode=\"writer\")\n    assert r.valid is valid and r.factual_sentences == count\n    if case == \"writer\":\n        assert r.registered_coverage == 1 and r.broken_citation_rate == 0\n    elif case == \"tampered\":\n        assert \"unknown_id\" in codes(r) and \"source_list_mismatch\" in codes(r)\n    else:\n        assert r.citation_coverage is None and r.reference_count == 0\n\n\ndef test_source_list_not_counted_as_evidence():\n    markdown = (\"# Research brief\\n## Findings\\nClaim.\\n## What we don't know\\n\"\n                \"Unverified information.\\n## Sources\\n- [1] Example — `https://fixture.example/one`\")\n    r = validate(markdown, REGISTRY, mode=\"writer\")\n    assert r.reference_count == 0 and r.registered_coverage == 0\n    assert codes(r) == [\"uncited_assertion\", \"source_list_mismatch\"]\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:77",
      "kind": "block",
      "title": "Detect duplicate and mismatched source metadata",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block15",
      "phase": "05 · Test and verify",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n\ndef test_escaped_brackets():\n    r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)\n    assert r.valid and r.reference_count == 1\n    assert r.claims[0].text == r\"Array \\[99\\] is literal.\"\n\n\ndef test_missing_and_empty_denominators():\n    r = validate(\"Uncited assertion.\", REGISTRY)\n    assert r.citation_coverage == 0 and r.broken_citation_rate is None\n    r = validate(\"\", REGISTRY)\n    assert codes(r) == [\"empty_claims\"]\n    assert r.citation_coverage is None and r.broken_citation_rate is None\n\n\ndef test_orphan_marker():\n    r = validate(\"[1]\", REGISTRY)\n    assert \"orphan_marker\" in codes(r)\n    assert r.factual_sentences == 0 and not r.valid\n\n\ndef test_source_registry_validation_and_remapping():\n    store = EvidenceStore()\n    hits = [SearchHit(\"Z\", \"https://fixture.example/z\", \"Z fixture evidence with adequate length.\"),\n            SearchHit(\"A\", \"https://fixture.example/a\", \"A fixture evidence with adequate length.\")]\n    assert store.ingest(hits)[\"accepted\"] == 2\n    assert store.snapshot()[\"sources\"][1][\"url\"].endswith(\"/z\")\n    mapped = registry_from_store(store)\n    assert mapped[1].url.endswith(\"/a\") and mapped[2].url.endswith(\"/z\")\n    assert validate(\"Claim [1].\", mapped).valid\n    with pytest.raises(ValueError, match=\"invalid_source_id\"):\n        validate(\"Claim [1].\", {True: REGISTRY[1]})\n\n\n@pytest.mark.parametrize(\"case,valid,count\", [\n    (\"writer\", True, 6), (\"tampered\", False, 6), (\"empty\", True, 0),\n])\ndef test_actual_upstream_writer(case, valid, count):\n    markdown, registry = asyncio.run(upstream(case))\n    r = validate(markdown, registry, mode=\"writer\")\n    assert r.valid is valid and r.factual_sentences == count\n    if case == \"writer\":\n        assert r.registered_coverage == 1 and r.broken_citation_rate == 0\n    elif case == \"tampered\":\n        assert \"unknown_id\" in codes(r) and \"source_list_mismatch\" in codes(r)\n    else:\n        assert r.citation_coverage is None and r.reference_count == 0\n\n\ndef test_source_list_not_counted_as_evidence():\n    markdown = (\"# Research brief\\n## Findings\\nClaim.\\n## What we don't know\\n\"\n                \"Unverified information.\\n## Sources\\n- [1] Example — `https://fixture.example/one`\")\n    r = validate(markdown, REGISTRY, mode=\"writer\")\n    assert r.reference_count == 0 and r.registered_coverage == 0\n    assert codes(r) == [\"uncited_assertion\", \"source_list_mismatch\"]\n\n\ndef test_source_metadata_and_duplicate():\n    markdown = (\"## Findings\\nClaim. [1]\\n## What we don't know\\n## Sources\\n\"\n                \"- [1] Wrong — `https://fixture.example/one`\\n\"\n                \"- [1] Example — `https://fixture.example/one`\")\n    r = validate(markdown, REGISTRY, mode=\"writer\")\n    assert codes(r) == [\"source_metadata_mismatch\", \"duplicate_source_entry\"]\n    assert not r.valid\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:78",
      "kind": "block",
      "title": "Refuse an empty or structurally malformed writer draft",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block16",
      "phase": "05 · Test and verify",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n\ndef test_escaped_brackets():\n    r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)\n    assert r.valid and r.reference_count == 1\n    assert r.claims[0].text == r\"Array \\[99\\] is literal.\"\n\n\ndef test_missing_and_empty_denominators():\n    r = validate(\"Uncited assertion.\", REGISTRY)\n    assert r.citation_coverage == 0 and r.broken_citation_rate is None\n    r = validate(\"\", REGISTRY)\n    assert codes(r) == [\"empty_claims\"]\n    assert r.citation_coverage is None and r.broken_citation_rate is None\n\n\ndef test_orphan_marker():\n    r = validate(\"[1]\", REGISTRY)\n    assert \"orphan_marker\" in codes(r)\n    assert r.factual_sentences == 0 and not r.valid\n\n\ndef test_source_registry_validation_and_remapping():\n    store = EvidenceStore()\n    hits = [SearchHit(\"Z\", \"https://fixture.example/z\", \"Z fixture evidence with adequate length.\"),\n            SearchHit(\"A\", \"https://fixture.example/a\", \"A fixture evidence with adequate length.\")]\n    assert store.ingest(hits)[\"accepted\"] == 2\n    assert store.snapshot()[\"sources\"][1][\"url\"].endswith(\"/z\")\n    mapped = registry_from_store(store)\n    assert mapped[1].url.endswith(\"/a\") and mapped[2].url.endswith(\"/z\")\n    assert validate(\"Claim [1].\", mapped).valid\n    with pytest.raises(ValueError, match=\"invalid_source_id\"):\n        validate(\"Claim [1].\", {True: REGISTRY[1]})\n\n\n@pytest.mark.parametrize(\"case,valid,count\", [\n    (\"writer\", True, 6), (\"tampered\", False, 6), (\"empty\", True, 0),\n])\ndef test_actual_upstream_writer(case, valid, count):\n    markdown, registry = asyncio.run(upstream(case))\n    r = validate(markdown, registry, mode=\"writer\")\n    assert r.valid is valid and r.factual_sentences == count\n    if case == \"writer\":\n        assert r.registered_coverage == 1 and r.broken_citation_rate == 0\n    elif case == \"tampered\":\n        assert \"unknown_id\" in codes(r) and \"source_list_mismatch\" in codes(r)\n    else:\n        assert r.citation_coverage is None and r.reference_count == 0\n\n\ndef test_source_list_not_counted_as_evidence():\n    markdown = (\"# Research brief\\n## Findings\\nClaim.\\n## What we don't know\\n\"\n                \"Unverified information.\\n## Sources\\n- [1] Example — `https://fixture.example/one`\")\n    r = validate(markdown, REGISTRY, mode=\"writer\")\n    assert r.reference_count == 0 and r.registered_coverage == 0\n    assert codes(r) == [\"uncited_assertion\", \"source_list_mismatch\"]\n\n\ndef test_source_metadata_and_duplicate():\n    markdown = (\"## Findings\\nClaim. [1]\\n## What we don't know\\n## Sources\\n\"\n                \"- [1] Wrong — `https://fixture.example/one`\\n\"\n                \"- [1] Example — `https://fixture.example/one`\")\n    r = validate(markdown, REGISTRY, mode=\"writer\")\n    assert codes(r) == [\"source_metadata_mismatch\", \"duplicate_source_entry\"]\n    assert not r.valid\n\n\ndef test_writer_empty_attempt_and_no_sources():\n    report = \"## Findings\\n## What we don't know\\n## Sources\\nNo sources cited.\"\n    assert codes(validate(report, {}, mode=\"writer\")) == [\"empty_claims\"]\n    bad = \"**Evidence status:** insufficient\\n\" + report\n    assert \"invalid_insufficient_findings\" in codes(validate(bad, {}, mode=\"writer\"))\n    with pytest.raises(ValueError, match=\"writer_section_missing_or_repeated\"):\n        validate(\"## Findings\\n## Findings\", {}, mode=\"writer\")\n\n\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:79",
      "kind": "block",
      "title": "Test parsing boundaries directly",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block17",
      "phase": "05 · Test and verify",
      "snapshot": "import asyncio\nimport pytest\nfrom cited_report.contracts import Source, numbered_registry\nfrom evidence_store.store import EvidenceStore\nfrom web_search_tool.search import SearchHit\nfrom citation_validator.cli import demo, upstream\nfrom citation_validator.parsing import markers, sentence_units, claim_text\nfrom citation_validator.validator import registry_from_store, validate\n\nREGISTRY = {1: Source(\"Example\", \"https://fixture.example/one\")}\n\n\ndef codes(report):\n    return [issue.code for issue in report.issues]\n\n\ndef test_requested_draft():\n    text, registry = demo()\n    r = validate(text, registry)\n    assert not r.valid and r.factual_sentences == 3\n    assert codes(r) == [\"uncited_assertion\", \"unknown_id\"]\n    assert r.citation_coverage == 2 / 3 and r.registered_coverage == 1 / 3\n    assert r.reference_count == 2 and r.broken_citation_rate == .5\n    assert r.claims[0].text == \"Claim.\" and r.claims[0].source_ids == (1,)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"Claim [1]. Second [1].\", \"Claim. [1] Second. [1]\",\n    \"Claim.[1] Second.[1]\", \"- Claim [1] [1].\",\n])\ndef test_valid_citation_positions(text):\n    r = validate(text, REGISTRY)\n    assert r.valid and r.citation_coverage == 1\n    assert r.broken_citation_rate == 0\n\n\n@pytest.mark.parametrize(\"token\", [\"[x]\", \"[0]\", \"[01]\", \"[1,2]\", \"[1\", \"]\", \"[]\"])\ndef test_malformed_markers(token):\n    r = validate(\"Claim \" + token, REGISTRY)\n    assert not r.valid and \"malformed_marker\" in codes(r)\n    assert r.malformed_count == 1 and r.broken_citation_rate == 1\n    assert r.citation_coverage == 0\n\n\ndef test_multiple_markers_and_unknown():\n    r = validate(\"Claim [1] [99] [1].\", REGISTRY)\n    assert not r.valid and r.reference_count == 3\n    assert r.broken_citation_rate == 1 / 3\n    assert r.claims[0].source_ids == (1,)\n    assert r.registered_coverage == 1\n\n\ndef test_escaped_brackets():\n    r = validate(r\"Array \\[99\\] is literal [1].\", REGISTRY)\n    assert r.valid and r.reference_count == 1\n    assert r.claims[0].text == r\"Array \\[99\\] is literal.\"\n\n\ndef test_missing_and_empty_denominators():\n    r = validate(\"Uncited assertion.\", REGISTRY)\n    assert r.citation_coverage == 0 and r.broken_citation_rate is None\n    r = validate(\"\", REGISTRY)\n    assert codes(r) == [\"empty_claims\"]\n    assert r.citation_coverage is None and r.broken_citation_rate is None\n\n\ndef test_orphan_marker():\n    r = validate(\"[1]\", REGISTRY)\n    assert \"orphan_marker\" in codes(r)\n    assert r.factual_sentences == 0 and not r.valid\n\n\ndef test_source_registry_validation_and_remapping():\n    store = EvidenceStore()\n    hits = [SearchHit(\"Z\", \"https://fixture.example/z\", \"Z fixture evidence with adequate length.\"),\n            SearchHit(\"A\", \"https://fixture.example/a\", \"A fixture evidence with adequate length.\")]\n    assert store.ingest(hits)[\"accepted\"] == 2\n    assert store.snapshot()[\"sources\"][1][\"url\"].endswith(\"/z\")\n    mapped = registry_from_store(store)\n    assert mapped[1].url.endswith(\"/a\") and mapped[2].url.endswith(\"/z\")\n    assert validate(\"Claim [1].\", mapped).valid\n    with pytest.raises(ValueError, match=\"invalid_source_id\"):\n        validate(\"Claim [1].\", {True: REGISTRY[1]})\n\n\n@pytest.mark.parametrize(\"case,valid,count\", [\n    (\"writer\", True, 6), (\"tampered\", False, 6), (\"empty\", True, 0),\n])\ndef test_actual_upstream_writer(case, valid, count):\n    markdown, registry = asyncio.run(upstream(case))\n    r = validate(markdown, registry, mode=\"writer\")\n    assert r.valid is valid and r.factual_sentences == count\n    if case == \"writer\":\n        assert r.registered_coverage == 1 and r.broken_citation_rate == 0\n    elif case == \"tampered\":\n        assert \"unknown_id\" in codes(r) and \"source_list_mismatch\" in codes(r)\n    else:\n        assert r.citation_coverage is None and r.reference_count == 0\n\n\ndef test_source_list_not_counted_as_evidence():\n    markdown = (\"# Research brief\\n## Findings\\nClaim.\\n## What we don't know\\n\"\n                \"Unverified information.\\n## Sources\\n- [1] Example — `https://fixture.example/one`\")\n    r = validate(markdown, REGISTRY, mode=\"writer\")\n    assert r.reference_count == 0 and r.registered_coverage == 0\n    assert codes(r) == [\"uncited_assertion\", \"source_list_mismatch\"]\n\n\ndef test_source_metadata_and_duplicate():\n    markdown = (\"## Findings\\nClaim. [1]\\n## What we don't know\\n## Sources\\n\"\n                \"- [1] Wrong — `https://fixture.example/one`\\n\"\n                \"- [1] Example — `https://fixture.example/one`\")\n    r = validate(markdown, REGISTRY, mode=\"writer\")\n    assert codes(r) == [\"source_metadata_mismatch\", \"duplicate_source_entry\"]\n    assert not r.valid\n\n\ndef test_writer_empty_attempt_and_no_sources():\n    report = \"## Findings\\n## What we don't know\\n## Sources\\nNo sources cited.\"\n    assert codes(validate(report, {}, mode=\"writer\")) == [\"empty_claims\"]\n    bad = \"**Evidence status:** insufficient\\n\" + report\n    assert \"invalid_insufficient_findings\" in codes(validate(bad, {}, mode=\"writer\"))\n    with pytest.raises(ValueError, match=\"writer_section_missing_or_repeated\"):\n        validate(\"## Findings\\n## Findings\", {}, mode=\"writer\")\n\n\ndef test_parse_boundaries():\n    assert sentence_units(\"Claim. [1] Next [2].\") == [\"Claim. [1]\", \"Next [2].\"]\n    assert sentence_units(\"Value 3.14 [1].\") == [\"Value 3.14 [1].\"]\n    tokens = markers(\"[1] [2]\")\n    assert [item.source_id for item in tokens] == [1, 2]\n    assert claim_text(\"Claim [1].\", markers(\"Claim [1].\")) == \"Claim.\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:80",
      "kind": "setup",
      "title": "Inspect the source tree",
      "path": null,
      "blockId": null,
      "phase": "05 · Test and verify",
      "snapshot": null,
      "command": "find src tests -type f",
      "output": "Expected paths (order may vary):\nsrc/citation_validator/__init__.py\nsrc/citation_validator/parsing.py\nsrc/citation_validator/validator.py\nsrc/citation_validator/cli.py\ntests/test_validator.py"
    },
    {
      "id": "step:81",
      "kind": "setup",
      "title": "Inspect the project root",
      "path": null,
      "blockId": null,
      "phase": "05 · Test and verify",
      "snapshot": null,
      "command": "ls",
      "output": "Expected: pyproject.toml  src  tests"
    },
    {
      "id": "step:82",
      "kind": "setup",
      "title": "Lock real sibling dependencies",
      "path": null,
      "blockId": null,
      "phase": "05 · Test and verify",
      "snapshot": null,
      "command": "uv lock --python 3.12",
      "output": "Verified: resolved 64 packages; generated uv.lock."
    },
    {
      "id": "step:83",
      "kind": "setup",
      "title": "Install the verified environment",
      "path": null,
      "blockId": null,
      "phase": "05 · Test and verify",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: 62 packages installed including the actual D01-M06, D01-M12, D01-M25 and pytest."
    },
    {
      "id": "step:84",
      "kind": "setup",
      "title": "Run the three-sentence broken draft",
      "path": null,
      "blockId": null,
      "phase": "05 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked validate-citations --case demo",
      "output": "{\n  \"valid\": false,\n  \"claims\": [\n    {\n      \"line\": 1,\n      \"sentence\": 1,\n      \"text\": \"Claim.\",\n      \"source_ids\": [\n        1\n      ]\n    },\n    {\n      \"line\": 1,\n      \"sentence\": 2,\n      \"text\": \"Unsupported sentence.\",\n      \"source_ids\": []\n    },\n    {\n      \"line\": 1,\n      \"sentence\": 3,\n      \"text\": \"Another.\",\n      \"source_ids\": []\n    }\n  ],\n  \"issues\": [\n    {\n      \"code\": \"uncited_assertion\",\n      \"line\": 1,\n      \"sentence\": 2,\n      \"marker\": \"\"\n    },\n    {\n      \"code\": \"unknown_id\",\n      \"line\": 1,\n      \"sentence\": 3,\n      \"marker\": \"[99]\"\n    }\n  ],\n  \"factual_sentences\": 3,\n  \"cited_sentences\": 2,\n  \"registered_cited_sentences\": 1,\n  \"reference_count\": 2,\n  \"unknown_count\": 1,\n  \"malformed_count\": 0,\n  \"citation_coverage\": 0.6666666666666666,\n  \"registered_coverage\": 0.3333333333333333,\n  \"broken_citation_rate\": 0.5\n}\nExit: 1"
    },
    {
      "id": "step:85",
      "kind": "setup",
      "title": "Validate an actual writer report",
      "path": null,
      "blockId": null,
      "phase": "05 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked validate-citations --case writer",
      "output": "{\n  \"valid\": true,\n  \"claims\": [\n    {\n      \"line\": 11,\n      \"sentence\": 1,\n      \"text\": \"Pricing example assumes fewer trips at congested times.\",\n      \"source_ids\": [\n        1\n      ]\n    },\n    {\n      \"line\": 12,\n      \"sentence\": 1,\n      \"text\": \"Pricing example assumes some drivers change their travel time.\",\n      \"source_ids\": [\n        2\n      ]\n    },\n    {\n      \"line\": 16,\n      \"sentence\": 1,\n      \"text\": \"Transit example considers more frequent service on busy routes.\",\n      \"source_ids\": [\n        3\n      ]\n    },\n    {\n      \"line\": 17,\n      \"sentence\": 1,\n      \"text\": \"Transit example considers shorter waiting times for riders.\",\n      \"source_ids\": [\n        4\n      ]\n    },\n    {\n      \"line\": 21,\n      \"sentence\": 1,\n      \"text\": \"Distribution example considers exemptions for households with limited options.\",\n      \"source_ids\": [\n        6\n      ]\n    },\n    {\n      \"line\": 22,\n      \"sentence\": 1,\n      \"text\": \"Distribution example considers fees affecting low-income drivers.\",\n      \"source_ids\": [\n        5\n      ]\n    }\n  ],\n  \"issues\": [],\n  \"factual_sentences\": 6,\n  \"cited_sentences\": 6,\n  \"registered_cited_sentences\": 6,\n  \"reference_count\": 6,\n  \"unknown_count\": 0,\n  \"malformed_count\": 0,\n  \"citation_coverage\": 1.0,\n  \"registered_coverage\": 1.0,\n  \"broken_citation_rate\": 0.0\n}\nExit: 0"
    },
    {
      "id": "step:86",
      "kind": "setup",
      "title": "Reject a deliberately altered report",
      "path": null,
      "blockId": null,
      "phase": "05 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked validate-citations --case tampered",
      "output": "{\n  \"valid\": false,\n  \"claims\": [\n    {\n      \"line\": 11,\n      \"sentence\": 1,\n      \"text\": \"Pricing example assumes fewer trips at congested times.\",\n      \"source_ids\": []\n    },\n    {\n      \"line\": 12,\n      \"sentence\": 1,\n      \"text\": \"Pricing example assumes some drivers change their travel time.\",\n      \"source_ids\": [\n        2\n      ]\n    },\n    {\n      \"line\": 16,\n      \"sentence\": 1,\n      \"text\": \"Transit example considers more frequent service on busy routes.\",\n      \"source_ids\": [\n        3\n      ]\n    },\n    {\n      \"line\": 17,\n      \"sentence\": 1,\n      \"text\": \"Transit example considers shorter waiting times for riders.\",\n      \"source_ids\": [\n        4\n      ]\n    },\n    {\n      \"line\": 21,\n      \"sentence\": 1,\n      \"text\": \"Distribution example considers exemptions for households with limited options.\",\n      \"source_ids\": [\n        6\n      ]\n    },\n    {\n      \"line\": 22,\n      \"sentence\": 1,\n      \"text\": \"Distribution example considers fees affecting low-income drivers.\",\n      \"source_ids\": [\n        5\n      ]\n    }\n  ],\n  \"issues\": [\n    {\n      \"code\": \"unknown_id\",\n      \"line\": 11,\n      \"sentence\": 1,\n      \"marker\": \"[99]\"\n    },\n    {\n      \"code\": \"source_list_mismatch\",\n      \"line\": 28,\n      \"sentence\": 0,\n      \"marker\": \"\"\n    }\n  ],\n  \"factual_sentences\": 6,\n  \"cited_sentences\": 6,\n  \"registered_cited_sentences\": 5,\n  \"reference_count\": 6,\n  \"unknown_count\": 1,\n  \"malformed_count\": 0,\n  \"citation_coverage\": 1.0,\n  \"registered_coverage\": 0.8333333333333334,\n  \"broken_citation_rate\": 0.16666666666666666\n}\nExit: 1"
    },
    {
      "id": "step:87",
      "kind": "setup",
      "title": "Preserve insufficient evidence",
      "path": null,
      "blockId": null,
      "phase": "05 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked validate-citations --case empty",
      "output": "{\n  \"valid\": true,\n  \"claims\": [],\n  \"issues\": [],\n  \"factual_sentences\": 0,\n  \"cited_sentences\": 0,\n  \"registered_cited_sentences\": 0,\n  \"reference_count\": 0,\n  \"unknown_count\": 0,\n  \"malformed_count\": 0,\n  \"citation_coverage\": null,\n  \"registered_coverage\": null,\n  \"broken_citation_rate\": null\n}\nExit: 0"
    },
    {
      "id": "step:88",
      "kind": "setup",
      "title": "Run the actual validation tests",
      "path": null,
      "blockId": null,
      "phase": "05 · Test and verify",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "........................ [100%]\n24 passed, 1 warning (duration varies)\nLangChainPendingDeprecationWarning: upstream serializer default will change."
    },
    {
      "id": "step:89",
      "kind": "result",
      "title": "Your finished citation validator",
      "path": null,
      "blockId": null,
      "phase": "06 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:90",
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
      "from": "src/citation_validator/parsing.py#block4",
      "to": "src/citation_validator/parsing.py#block2",
      "evidence": "Candidate scanning uses the token and numeric regex definitions."
    },
    {
      "from": "src/citation_validator/parsing.py#block6",
      "to": "src/citation_validator/parsing.py#block4",
      "evidence": "The splitter identifies candidate spans using markers."
    },
    {
      "from": "src/citation_validator/parsing.py#block10",
      "to": "src/citation_validator/parsing.py#block3",
      "evidence": "Claim extraction uses source spans from Marker records."
    },
    {
      "from": "src/citation_validator/validator.py#block17",
      "to": "src/citation_validator/parsing.py#block6",
      "evidence": "The validator splits each line into parsed sentence units."
    },
    {
      "from": "src/citation_validator/validator.py#block17",
      "to": "src/citation_validator/parsing.py#block4",
      "evidence": "Each sentence is scanned for reference markers."
    },
    {
      "from": "src/citation_validator/validator.py#block20",
      "to": "src/citation_validator/parsing.py#block10",
      "evidence": "Claim extraction removes parsed marker spans."
    },
    {
      "from": "src/citation_validator/validator.py#block23",
      "to": "src/citation_validator/validator.py#block5",
      "evidence": "The report construction returns the typed validation result."
    },
    {
      "from": "src/citation_validator/cli.py#block3",
      "to": "src/citation_validator/validator.py#block7",
      "evidence": "The direct demo converts the real M06 registry to M12 numbering."
    },
    {
      "from": "src/citation_validator/cli.py#block7",
      "to": "src/citation_validator/validator.py#block10",
      "evidence": "The CLI calls the public validation function."
    },
    {
      "from": "tests/test_validator.py#block3",
      "to": "src/citation_validator/cli.py#block3",
      "evidence": "The requested test uses the actual demo scenario."
    },
    {
      "from": "tests/test_validator.py#block12",
      "to": "src/citation_validator/cli.py#block4",
      "evidence": "Writer regression tests invoke the actual upstream helper."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
