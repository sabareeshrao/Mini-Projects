window.MINI_REPLAY_DATA = {
  "revision": "ai-d04-m03-business-glossary-1",
  "palette": {
    "Package foundation": "#65c9a8",
    "Define the business glossary": "#efb675",
    "Load and validate definitions": "#8aa9ef",
    "Match question phrases": "#d2a1e6",
    "Expose the lookup CLI": "#76d7d7",
    "Verify the glossary": "#ef9a9a"
  },
  "descriptions": {
    "Package foundation": "Pinned package metadata and installed dependencies",
    "Define the business glossary": "Eleven canonical definitions and three ambiguity rules",
    "Load and validate definitions": "Typed records and actual schema validation",
    "Match question phrases": "Whole-phrase selection and structured context",
    "Expose the lookup CLI": "Installed JSON CLI",
    "Verify the glossary": "Real benchmark, schema, lookup and read-only tests"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Glossary": "#80bdf1",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Pinned packaging metadata",
    "Glossary": "Authoritative YAML business vocabulary",
    "Application": "Loading, matching and installed output",
    "Testing": "Independent real database checks"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Package foundation",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Declare the build backend",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Package foundation",
          "kind": "config",
          "comment": "Declare the build backend"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Name the glossary and pin runtime dependencies",
          "start": 5,
          "end": 9,
          "highlight": [
            [
              5,
              9
            ]
          ],
          "domain": "Package foundation",
          "kind": "config",
          "comment": "Name the glossary and pin runtime dependencies"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Resolve both actual earlier projects",
          "start": 11,
          "end": 13,
          "highlight": [
            [
              11,
              13
            ]
          ],
          "domain": "Package foundation",
          "kind": "config",
          "comment": "Resolve both actual earlier projects"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Expose the command and bundle the glossary",
          "start": 15,
          "end": 22,
          "highlight": [
            [
              15,
              22
            ]
          ],
          "domain": "Package foundation",
          "kind": "config",
          "comment": "Expose the command and bundle the glossary"
        },
        {
          "id": "pyproject.toml#block5",
          "name": "Pin the test framework",
          "start": 24,
          "end": 25,
          "highlight": [
            [
              24,
              25
            ]
          ],
          "domain": "Package foundation",
          "kind": "config",
          "comment": "Pin the test framework"
        }
      ]
    },
    "src/business_glossary/__init__.py": {
      "primary": "Package foundation",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/business_glossary/__init__.py#block1",
          "name": "Declare the package version",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Package foundation",
          "kind": "config",
          "comment": "Declare the package version"
        }
      ]
    },
    "src/business_glossary/glossary.yaml": {
      "primary": "Define the business glossary",
      "layer": "Glossary",
      "blocks": [
        {
          "id": "src/business_glossary/glossary.yaml#block1",
          "name": "Introduce YAML mappings and the definition list",
          "start": 1,
          "end": 2,
          "highlight": [
            [
              1,
              2
            ]
          ],
          "domain": "Define the business glossary",
          "kind": "config",
          "comment": "Introduce YAML mappings and the definition list"
        },
        {
          "id": "src/business_glossary/glossary.yaml#block2",
          "name": "Ground revenue in invoice line prices",
          "start": 3,
          "end": 9,
          "highlight": [
            [
              3,
              9
            ]
          ],
          "domain": "Define the business glossary",
          "kind": "config",
          "comment": "Ground revenue in invoice line prices"
        },
        {
          "id": "src/business_glossary/glossary.yaml#block3",
          "name": "Define the customer country dimension",
          "start": 10,
          "end": 16,
          "highlight": [
            [
              10,
              16
            ]
          ],
          "domain": "Define the business glossary",
          "kind": "config",
          "comment": "Define the customer country dimension"
        },
        {
          "id": "src/business_glossary/glossary.yaml#block4",
          "name": "Distinguish invoice billing country",
          "start": 17,
          "end": 23,
          "highlight": [
            [
              17,
              23
            ]
          ],
          "domain": "Define the business glossary",
          "kind": "config",
          "comment": "Distinguish invoice billing country"
        },
        {
          "id": "src/business_glossary/glossary.yaml#block5",
          "name": "Anchor active customers to real data",
          "start": 24,
          "end": 30,
          "highlight": [
            [
              24,
              30
            ]
          ],
          "domain": "Define the business glossary",
          "kind": "config",
          "comment": "Anchor active customers to real data"
        },
        {
          "id": "src/business_glossary/glossary.yaml#block6",
          "name": "Count invoices without multiplying joined rows",
          "start": 31,
          "end": 37,
          "highlight": [
            [
              31,
              37
            ]
          ],
          "domain": "Define the business glossary",
          "kind": "config",
          "comment": "Count invoices without multiplying joined rows"
        },
        {
          "id": "src/business_glossary/glossary.yaml#block7",
          "name": "Distinguish purchasing customers from all customers",
          "start": 38,
          "end": 44,
          "highlight": [
            [
              38,
              44
            ]
          ],
          "domain": "Define the business glossary",
          "kind": "config",
          "comment": "Distinguish purchasing customers from all customers"
        },
        {
          "id": "src/business_glossary/glossary.yaml#block8",
          "name": "Define registered customer count",
          "start": 45,
          "end": 51,
          "highlight": [
            [
              45,
              51
            ]
          ],
          "domain": "Define the business glossary",
          "kind": "config",
          "comment": "Define registered customer count"
        },
        {
          "id": "src/business_glossary/glossary.yaml#block9",
          "name": "Measure units sold instead of revenue",
          "start": 52,
          "end": 58,
          "highlight": [
            [
              52,
              58
            ]
          ],
          "domain": "Define the business glossary",
          "kind": "config",
          "comment": "Measure units sold instead of revenue"
        },
        {
          "id": "src/business_glossary/glossary.yaml#block10",
          "name": "Count the available catalog tracks",
          "start": 59,
          "end": 65,
          "highlight": [
            [
              59,
              65
            ]
          ],
          "domain": "Define the business glossary",
          "kind": "config",
          "comment": "Count the available catalog tracks"
        },
        {
          "id": "src/business_glossary/glossary.yaml#block11",
          "name": "Define average order value consistently",
          "start": 66,
          "end": 72,
          "highlight": [
            [
              66,
              72
            ]
          ],
          "domain": "Define the business glossary",
          "kind": "config",
          "comment": "Define average order value consistently"
        },
        {
          "id": "src/business_glossary/glossary.yaml#block12",
          "name": "Record genre as a grouping dimension",
          "start": 73,
          "end": 79,
          "highlight": [
            [
              73,
              79
            ]
          ],
          "domain": "Define the business glossary",
          "kind": "config",
          "comment": "Record genre as a grouping dimension"
        },
        {
          "id": "src/business_glossary/glossary.yaml#block13",
          "name": "Start an explicit ambiguity dictionary",
          "start": 81,
          "end": 81,
          "highlight": [
            [
              81,
              81
            ]
          ],
          "domain": "Define the business glossary",
          "kind": "config",
          "comment": "Start an explicit ambiguity dictionary"
        },
        {
          "id": "src/business_glossary/glossary.yaml#block14",
          "name": "Clarify the meaning of sales",
          "start": 82,
          "end": 85,
          "highlight": [
            [
              82,
              85
            ]
          ],
          "domain": "Define the business glossary",
          "kind": "config",
          "comment": "Clarify the meaning of sales"
        },
        {
          "id": "src/business_glossary/glossary.yaml#block15",
          "name": "Clarify an unspecified customer count",
          "start": 86,
          "end": 89,
          "highlight": [
            [
              86,
              89
            ]
          ],
          "domain": "Define the business glossary",
          "kind": "config",
          "comment": "Clarify an unspecified customer count"
        },
        {
          "id": "src/business_glossary/glossary.yaml#block16",
          "name": "Clarify customer rankings",
          "start": 90,
          "end": 93,
          "highlight": [
            [
              90,
              93
            ]
          ],
          "domain": "Define the business glossary",
          "kind": "config",
          "comment": "Clarify customer rankings"
        }
      ]
    },
    "src/business_glossary/catalog.py": {
      "primary": "Load and validate definitions",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/business_glossary/catalog.py#block1",
          "name": "Import resource, parsing and schema helpers",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Load and validate definitions",
          "kind": "import",
          "comment": "Import resource, parsing and schema helpers"
        },
        {
          "id": "src/business_glossary/catalog.py#block2",
          "name": "Define an immutable business record",
          "start": 10,
          "end": 17,
          "highlight": [
            [
              10,
              17
            ]
          ],
          "domain": "Load and validate definitions",
          "kind": "class",
          "comment": "Define an immutable business record"
        },
        {
          "id": "src/business_glossary/catalog.py#block3",
          "name": "Keep the temporal rule in each record",
          "start": 18,
          "end": 18,
          "highlight": [
            [
              18,
              18
            ]
          ],
          "domain": "Load and validate definitions",
          "kind": "method",
          "comment": "Keep the temporal rule in each record"
        },
        {
          "id": "src/business_glossary/catalog.py#block4",
          "name": "Define explicit clarification records",
          "start": 21,
          "end": 26,
          "highlight": [
            [
              21,
              26
            ]
          ],
          "domain": "Load and validate definitions",
          "kind": "class",
          "comment": "Define explicit clarification records"
        },
        {
          "id": "src/business_glossary/catalog.py#block5",
          "name": "Group definitions into one versioned catalog",
          "start": 29,
          "end": 33,
          "highlight": [
            [
              29,
              33
            ]
          ],
          "domain": "Load and validate definitions",
          "kind": "class",
          "comment": "Group definitions into one versioned catalog"
        },
        {
          "id": "src/business_glossary/catalog.py#block6",
          "name": "Normalize English text into whole word tokens",
          "start": 36,
          "end": 37,
          "highlight": [
            [
              36,
              37
            ]
          ],
          "domain": "Load and validate definitions",
          "kind": "method",
          "comment": "Normalize English text into whole word tokens"
        },
        {
          "id": "src/business_glossary/catalog.py#block7",
          "name": "Validate mapping shape before reading fields",
          "start": 40,
          "end": 43,
          "highlight": [
            [
              40,
              43
            ]
          ],
          "domain": "Load and validate definitions",
          "kind": "method",
          "comment": "Validate mapping shape before reading fields"
        },
        {
          "id": "src/business_glossary/catalog.py#block8",
          "name": "Reject empty or mistyped text fields",
          "start": 46,
          "end": 49,
          "highlight": [
            [
              46,
              49
            ]
          ],
          "domain": "Load and validate definitions",
          "kind": "method",
          "comment": "Reject empty or mistyped text fields"
        },
        {
          "id": "src/business_glossary/catalog.py#block9",
          "name": "Require nonempty lists of text",
          "start": 52,
          "end": 55,
          "highlight": [
            [
              52,
              55
            ]
          ],
          "domain": "Load and validate definitions",
          "kind": "method",
          "comment": "Require nonempty lists of text"
        },
        {
          "id": "src/business_glossary/catalog.py#block10",
          "name": "Begin parsing a single glossary definition",
          "start": 58,
          "end": 64,
          "highlight": [
            [
              58,
              64
            ]
          ],
          "domain": "Load and validate definitions",
          "kind": "method",
          "comment": "Begin parsing a single glossary definition"
        },
        {
          "id": "src/business_glossary/catalog.py#block11",
          "name": "Validate qualified schema column names",
          "start": 65,
          "end": 68,
          "highlight": [
            [
              65,
              68
            ]
          ],
          "domain": "Load and validate definitions",
          "kind": "method",
          "comment": "Validate qualified schema column names"
        },
        {
          "id": "src/business_glossary/catalog.py#block12",
          "name": "Construct the validated business definition",
          "start": 69,
          "end": 71,
          "highlight": [
            [
              69,
              71
            ]
          ],
          "domain": "Load and validate definitions",
          "kind": "method",
          "comment": "Construct the validated business definition"
        },
        {
          "id": "src/business_glossary/catalog.py#block13",
          "name": "Parse an explicit ambiguity record",
          "start": 74,
          "end": 80,
          "highlight": [
            [
              74,
              80
            ]
          ],
          "domain": "Load and validate definitions",
          "kind": "method",
          "comment": "Parse an explicit ambiguity record"
        },
        {
          "id": "src/business_glossary/catalog.py#block14",
          "name": "Reject duplicate IDs and missing metric options",
          "start": 83,
          "end": 90,
          "highlight": [
            [
              83,
              90
            ]
          ],
          "domain": "Load and validate definitions",
          "kind": "method",
          "comment": "Reject duplicate IDs and missing metric options"
        },
        {
          "id": "src/business_glossary/catalog.py#block15",
          "name": "Reject conflicting normalized phrases",
          "start": 91,
          "end": 97,
          "highlight": [
            [
              91,
              97
            ]
          ],
          "domain": "Load and validate definitions",
          "kind": "method",
          "comment": "Reject conflicting normalized phrases"
        },
        {
          "id": "src/business_glossary/catalog.py#block16",
          "name": "Load YAML safely and check the schema version",
          "start": 100,
          "end": 104,
          "highlight": [
            [
              100,
              104
            ]
          ],
          "domain": "Load and validate definitions",
          "kind": "method",
          "comment": "Load YAML safely and check the schema version"
        },
        {
          "id": "src/business_glossary/catalog.py#block17",
          "name": "Build and validate the catalog",
          "start": 105,
          "end": 112,
          "highlight": [
            [
              105,
              112
            ]
          ],
          "domain": "Load and validate definitions",
          "kind": "method",
          "comment": "Build and validate the catalog"
        },
        {
          "id": "src/business_glossary/catalog.py#block18",
          "name": "Read the installed authoritative glossary",
          "start": 115,
          "end": 117,
          "highlight": [
            [
              115,
              117
            ]
          ],
          "domain": "Load and validate definitions",
          "kind": "method",
          "comment": "Read the installed authoritative glossary"
        },
        {
          "id": "src/business_glossary/catalog.py#block19",
          "name": "Inspect real Chinook column metadata",
          "start": 120,
          "end": 124,
          "highlight": [
            [
              120,
              124
            ]
          ],
          "domain": "Load and validate definitions",
          "kind": "method",
          "comment": "Inspect real Chinook column metadata"
        },
        {
          "id": "src/business_glossary/catalog.py#block20",
          "name": "Fail explicitly if a declared dependency is absent",
          "start": 125,
          "end": 128,
          "highlight": [
            [
              125,
              128
            ]
          ],
          "domain": "Load and validate definitions",
          "kind": "method",
          "comment": "Fail explicitly if a declared dependency is absent"
        }
      ]
    },
    "src/business_glossary/lookup.py": {
      "primary": "Match question phrases",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/business_glossary/lookup.py#block1",
          "name": "Import typed definitions and reused date access",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Match question phrases",
          "kind": "import",
          "comment": "Import typed definitions and reused date access"
        },
        {
          "id": "src/business_glossary/lookup.py#block2",
          "name": "Build a deterministic whole phrase index",
          "start": 10,
          "end": 13,
          "highlight": [
            [
              10,
              13
            ]
          ],
          "domain": "Match question phrases",
          "kind": "method",
          "comment": "Build a deterministic whole phrase index"
        },
        {
          "id": "src/business_glossary/lookup.py#block3",
          "name": "Scan the normalized question from left to right",
          "start": 16,
          "end": 21,
          "highlight": [
            [
              16,
              21
            ]
          ],
          "domain": "Match question phrases",
          "kind": "method",
          "comment": "Scan the normalized question from left to right"
        },
        {
          "id": "src/business_glossary/lookup.py#block4",
          "name": "Prefer the longest recognized phrase at each position",
          "start": 22,
          "end": 29,
          "highlight": [
            [
              22,
              29
            ]
          ],
          "domain": "Match question phrases",
          "kind": "method",
          "comment": "Prefer the longest recognized phrase at each position"
        },
        {
          "id": "src/business_glossary/lookup.py#block5",
          "name": "Advance past matched phrases or unmatched words",
          "start": 30,
          "end": 33,
          "highlight": [
            [
              30,
              33
            ]
          ],
          "domain": "Match question phrases",
          "kind": "method",
          "comment": "Advance past matched phrases or unmatched words"
        },
        {
          "id": "src/business_glossary/lookup.py#block6",
          "name": "Separate business definitions from ambiguity matches",
          "start": 36,
          "end": 41,
          "highlight": [
            [
              36,
              41
            ]
          ],
          "domain": "Match question phrases",
          "kind": "method",
          "comment": "Separate business definitions from ambiguity matches"
        },
        {
          "id": "src/business_glossary/lookup.py#block7",
          "name": "Choose a matched, clarify or unknown status",
          "start": 42,
          "end": 49,
          "highlight": [
            [
              42,
              49
            ]
          ],
          "domain": "Match question phrases",
          "kind": "method",
          "comment": "Choose a matched, clarify or unknown status"
        },
        {
          "id": "src/business_glossary/lookup.py#block8",
          "name": "Return the recognized context without executing its formulas",
          "start": 50,
          "end": 54,
          "highlight": [
            [
              50,
              54
            ]
          ],
          "domain": "Match question phrases",
          "kind": "method",
          "comment": "Return the recognized context without executing its formulas"
        },
        {
          "id": "src/business_glossary/lookup.py#block9",
          "name": "Attach the actual Chinook database date",
          "start": 57,
          "end": 62,
          "highlight": [
            [
              57,
              62
            ]
          ],
          "domain": "Match question phrases",
          "kind": "method",
          "comment": "Attach the actual Chinook database date"
        }
      ]
    },
    "src/business_glossary/cli.py": {
      "primary": "Expose the lookup CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/business_glossary/cli.py#block1",
          "name": "Import command-line and JSON utilities",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Expose the lookup CLI",
          "kind": "import",
          "comment": "Import command-line and JSON utilities"
        },
        {
          "id": "src/business_glossary/cli.py#block2",
          "name": "Accept a database path and business question",
          "start": 11,
          "end": 15,
          "highlight": [
            [
              11,
              15
            ]
          ],
          "domain": "Expose the lookup CLI",
          "kind": "method",
          "comment": "Accept a database path and business question"
        },
        {
          "id": "src/business_glossary/cli.py#block3",
          "name": "Output structured context or a controlled error",
          "start": 16,
          "end": 22,
          "highlight": [
            [
              16,
              22
            ]
          ],
          "domain": "Expose the lookup CLI",
          "kind": "method",
          "comment": "Output structured context or a controlled error"
        }
      ]
    },
    "tests/test_glossary.py": {
      "primary": "Verify the glossary",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_glossary.py#block1",
          "name": "Import real database and gold benchmark interfaces",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Verify the glossary",
          "kind": "import",
          "comment": "Import real database and gold benchmark interfaces"
        },
        {
          "id": "tests/test_glossary.py#block2",
          "name": "Import the glossary interfaces under test",
          "start": 9,
          "end": 10,
          "highlight": [
            [
              9,
              10
            ]
          ],
          "domain": "Verify the glossary",
          "kind": "method",
          "comment": "Import the glossary interfaces under test"
        },
        {
          "id": "tests/test_glossary.py#block3",
          "name": "Initialize the actual official sample database once",
          "start": 13,
          "end": 17,
          "highlight": [
            [
              13,
              17
            ]
          ],
          "domain": "Verify the glossary",
          "kind": "method",
          "comment": "Initialize the actual official sample database once"
        },
        {
          "id": "tests/test_glossary.py#block4",
          "name": "Check the complete glossary and live schema",
          "start": 20,
          "end": 25,
          "highlight": [
            [
              20,
              25
            ]
          ],
          "domain": "Verify the glossary",
          "kind": "method",
          "comment": "Check the complete glossary and live schema"
        },
        {
          "id": "tests/test_glossary.py#block5",
          "name": "Confirm the expected revenue and country context",
          "start": 28,
          "end": 35,
          "highlight": [
            [
              28,
              35
            ]
          ],
          "domain": "Verify the glossary",
          "kind": "method",
          "comment": "Confirm the expected revenue and country context"
        },
        {
          "id": "tests/test_glossary.py#block6",
          "name": "Test overlapping phrases, capitalization and duplicates",
          "start": 38,
          "end": 41,
          "highlight": [
            [
              38,
              41
            ]
          ],
          "domain": "Verify the glossary",
          "kind": "method",
          "comment": "Test overlapping phrases, capitalization and duplicates"
        },
        {
          "id": "tests/test_glossary.py#block7",
          "name": "Verify unknown and partial-context requests",
          "start": 44,
          "end": 50,
          "highlight": [
            [
              44,
              50
            ]
          ],
          "domain": "Verify the glossary",
          "kind": "method",
          "comment": "Verify unknown and partial-context requests"
        },
        {
          "id": "tests/test_glossary.py#block8",
          "name": "Verify explicit clarification across ambiguous questions",
          "start": 53,
          "end": 60,
          "highlight": [
            [
              53,
              60
            ]
          ],
          "domain": "Verify the glossary",
          "kind": "method",
          "comment": "Verify explicit clarification across ambiguous questions"
        },
        {
          "id": "tests/test_glossary.py#block9",
          "name": "Verify the canonical active customer context and time window",
          "start": 63,
          "end": 70,
          "highlight": [
            [
              63,
              70
            ]
          ],
          "domain": "Verify the glossary",
          "kind": "method",
          "comment": "Verify the canonical active customer context and time window"
        },
        {
          "id": "tests/test_glossary.py#block10",
          "name": "Execute trusted definitions in tests against gold reference rows",
          "start": 73,
          "end": 80,
          "highlight": [
            [
              73,
              80
            ]
          ],
          "domain": "Verify the glossary",
          "kind": "method",
          "comment": "Execute trusted definitions in tests against gold reference rows"
        },
        {
          "id": "tests/test_glossary.py#block11",
          "name": "Compare the active-customer formula and predicate with gold",
          "start": 83,
          "end": 89,
          "highlight": [
            [
              83,
              89
            ]
          ],
          "domain": "Verify the glossary",
          "kind": "method",
          "comment": "Compare the active-customer formula and predicate with gold"
        },
        {
          "id": "tests/test_glossary.py#block12",
          "name": "Reject duplicate normalized aliases across definitions",
          "start": 92,
          "end": 97,
          "highlight": [
            [
              92,
              97
            ]
          ],
          "domain": "Verify the glossary",
          "kind": "method",
          "comment": "Reject duplicate normalized aliases across definitions"
        },
        {
          "id": "tests/test_glossary.py#block13",
          "name": "Reject unresolved references in clarification options",
          "start": 100,
          "end": 105,
          "highlight": [
            [
              100,
              105
            ]
          ],
          "domain": "Verify the glossary",
          "kind": "method",
          "comment": "Reject unresolved references in clarification options"
        },
        {
          "id": "tests/test_glossary.py#block14",
          "name": "Reject an invented schema dependency",
          "start": 108,
          "end": 113,
          "highlight": [
            [
              108,
              113
            ]
          ],
          "domain": "Verify the glossary",
          "kind": "method",
          "comment": "Reject an invented schema dependency"
        },
        {
          "id": "tests/test_glossary.py#block15",
          "name": "Verify malformed version and top-level fields",
          "start": 116,
          "end": 120,
          "highlight": [
            [
              116,
              120
            ]
          ],
          "domain": "Verify the glossary",
          "kind": "method",
          "comment": "Verify malformed version and top-level fields"
        },
        {
          "id": "tests/test_glossary.py#block16",
          "name": "Prove the latest date is derived, not hardcoded",
          "start": 123,
          "end": 129,
          "highlight": [
            [
              123,
              129
            ]
          ],
          "domain": "Verify the glossary",
          "kind": "method",
          "comment": "Prove the latest date is derived, not hardcoded"
        },
        {
          "id": "tests/test_glossary.py#block17",
          "name": "Check that lookup itself leaves the database untouched",
          "start": 132,
          "end": 138,
          "highlight": [
            [
              132,
              138
            ]
          ],
          "domain": "Verify the glossary",
          "kind": "method",
          "comment": "Check that lookup itself leaves the database untouched"
        },
        {
          "id": "tests/test_glossary.py#block18",
          "name": "Reject a missing database without creating one",
          "start": 141,
          "end": 145,
          "highlight": [
            [
              141,
              145
            ]
          ],
          "domain": "Verify the glossary",
          "kind": "method",
          "comment": "Reject a missing database without creating one"
        },
        {
          "id": "tests/test_glossary.py#block19",
          "name": "Reject empty questions before matching",
          "start": 148,
          "end": 150,
          "highlight": [
            [
              148,
              150
            ]
          ],
          "domain": "Verify the glossary",
          "kind": "method",
          "comment": "Reject empty questions before matching"
        }
      ]
    }
  },
  "phases": [
    {
      "name": "01 · Package foundation",
      "ids": [
        "pyproject.toml#block1",
        "pyproject.toml#block2",
        "pyproject.toml#block3",
        "pyproject.toml#block4",
        "pyproject.toml#block5",
        "src/business_glossary/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Define the business glossary",
      "ids": [
        "src/business_glossary/glossary.yaml#block1",
        "src/business_glossary/glossary.yaml#block2",
        "src/business_glossary/glossary.yaml#block3",
        "src/business_glossary/glossary.yaml#block4",
        "src/business_glossary/glossary.yaml#block5",
        "src/business_glossary/glossary.yaml#block6",
        "src/business_glossary/glossary.yaml#block7",
        "src/business_glossary/glossary.yaml#block8",
        "src/business_glossary/glossary.yaml#block9",
        "src/business_glossary/glossary.yaml#block10",
        "src/business_glossary/glossary.yaml#block11",
        "src/business_glossary/glossary.yaml#block12",
        "src/business_glossary/glossary.yaml#block13",
        "src/business_glossary/glossary.yaml#block14",
        "src/business_glossary/glossary.yaml#block15",
        "src/business_glossary/glossary.yaml#block16"
      ]
    },
    {
      "name": "03 · Load and validate definitions",
      "ids": [
        "src/business_glossary/catalog.py#block1",
        "src/business_glossary/catalog.py#block2",
        "src/business_glossary/catalog.py#block3",
        "src/business_glossary/catalog.py#block4",
        "src/business_glossary/catalog.py#block5",
        "src/business_glossary/catalog.py#block6",
        "src/business_glossary/catalog.py#block7",
        "src/business_glossary/catalog.py#block8",
        "src/business_glossary/catalog.py#block9",
        "src/business_glossary/catalog.py#block10",
        "src/business_glossary/catalog.py#block11",
        "src/business_glossary/catalog.py#block12",
        "src/business_glossary/catalog.py#block13",
        "src/business_glossary/catalog.py#block14",
        "src/business_glossary/catalog.py#block15",
        "src/business_glossary/catalog.py#block16",
        "src/business_glossary/catalog.py#block17",
        "src/business_glossary/catalog.py#block18",
        "src/business_glossary/catalog.py#block19",
        "src/business_glossary/catalog.py#block20"
      ]
    },
    {
      "name": "04 · Match question phrases",
      "ids": [
        "src/business_glossary/lookup.py#block1",
        "src/business_glossary/lookup.py#block2",
        "src/business_glossary/lookup.py#block3",
        "src/business_glossary/lookup.py#block4",
        "src/business_glossary/lookup.py#block5",
        "src/business_glossary/lookup.py#block6",
        "src/business_glossary/lookup.py#block7",
        "src/business_glossary/lookup.py#block8",
        "src/business_glossary/lookup.py#block9"
      ]
    },
    {
      "name": "05 · Expose the lookup CLI",
      "ids": [
        "src/business_glossary/cli.py#block1",
        "src/business_glossary/cli.py#block2",
        "src/business_glossary/cli.py#block3"
      ]
    },
    {
      "name": "06 · Verify the glossary",
      "ids": [
        "tests/test_glossary.py#block1",
        "tests/test_glossary.py#block2",
        "tests/test_glossary.py#block3",
        "tests/test_glossary.py#block4",
        "tests/test_glossary.py#block5",
        "tests/test_glossary.py#block6",
        "tests/test_glossary.py#block7",
        "tests/test_glossary.py#block8",
        "tests/test_glossary.py#block9",
        "tests/test_glossary.py#block10",
        "tests/test_glossary.py#block11",
        "tests/test_glossary.py#block12",
        "tests/test_glossary.py#block13",
        "tests/test_glossary.py#block14",
        "tests/test_glossary.py#block15",
        "tests/test_glossary.py#block16",
        "tests/test_glossary.py#block17",
        "tests/test_glossary.py#block18",
        "tests/test_glossary.py#block19"
      ]
    }
  ],
  "sections": [
    [
      "Build",
      [
        "Package foundation",
        "Define the business glossary"
      ]
    ],
    [
      "Lookup",
      [
        "Load and validate definitions",
        "Match question phrases",
        "Expose the lookup CLI"
      ]
    ],
    [
      "Verify",
      [
        "Verify the glossary"
      ]
    ]
  ],
  "events": [
    {
      "id": "step:1",
      "kind": "setup",
      "title": "Locate the repository workspace",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: Mini-Projects repository root."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create the independent application directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": null,
      "command": "mkdir -p ai-d04-m03-business-glossary/project",
      "output": "Expected: project directory created.",
      "root": true
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the glossary application",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": null,
      "command": "cd ai-d04-m03-business-glossary/project",
      "output": "Expected: inside the glossary application directory."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Confirm Python",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": null,
      "command": "python --version",
      "output": "Expected: Python 3.12.x"
    },
    {
      "id": "step:5",
      "kind": "setup",
      "title": "Confirm uv",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": null,
      "command": "uv --version",
      "output": "Expected: uv 0.13.15"
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Create the package directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": null,
      "command": "mkdir -p src/business_glossary",
      "output": "Expected: src/business_glossary created.",
      "folder": "src/business_glossary"
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create the test directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": null,
      "command": "mkdir -p tests",
      "output": "Expected: tests created.",
      "folder": "tests"
    },
    {
      "id": "file:pyproject.toml",
      "kind": "file",
      "title": "Create package configuration",
      "path": "pyproject.toml",
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": "",
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created."
    },
    {
      "id": "step:9",
      "kind": "block",
      "title": "Declare the build backend",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block1",
      "phase": "01 · Package foundation",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:10",
      "kind": "block",
      "title": "Name the glossary and pin runtime dependencies",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Package foundation",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"business-glossary\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"chinook-gold==0.1.0\", \"store-sql==0.1.0\", \"PyYAML==6.0.2\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:11",
      "kind": "block",
      "title": "Resolve both actual earlier projects",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Package foundation",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"business-glossary\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"chinook-gold==0.1.0\", \"store-sql==0.1.0\", \"PyYAML==6.0.2\"]\n\n[tool.uv.sources]\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Expose the command and bundle the glossary",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Package foundation",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"business-glossary\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"chinook-gold==0.1.0\", \"store-sql==0.1.0\", \"PyYAML==6.0.2\"]\n\n[tool.uv.sources]\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\n\n[project.scripts]\nmetric-lookup = \"business_glossary.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.setuptools.package-data]\nbusiness_glossary = [\"glossary.yaml\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Pin the test framework",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block5",
      "phase": "01 · Package foundation",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"business-glossary\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"chinook-gold==0.1.0\", \"store-sql==0.1.0\", \"PyYAML==6.0.2\"]\n\n[tool.uv.sources]\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\n\n[project.scripts]\nmetric-lookup = \"business_glossary.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.setuptools.package-data]\nbusiness_glossary = [\"glossary.yaml\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/business_glossary/__init__.py",
      "kind": "file",
      "title": "Create the package initializer",
      "path": "src/business_glossary/__init__.py",
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": "",
      "command": "touch src/business_glossary/__init__.py",
      "output": "Expected: empty src/business_glossary/__init__.py created."
    },
    {
      "id": "step:15",
      "kind": "block",
      "title": "Declare the package version",
      "path": "src/business_glossary/__init__.py",
      "blockId": "src/business_glossary/__init__.py#block1",
      "phase": "01 · Package foundation",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/business_glossary/glossary.yaml",
      "kind": "file",
      "title": "Create the business definition resource",
      "path": "src/business_glossary/glossary.yaml",
      "blockId": null,
      "phase": "02 · Define the business glossary",
      "snapshot": "",
      "command": "touch src/business_glossary/glossary.yaml",
      "output": "Expected: empty src/business_glossary/glossary.yaml created."
    },
    {
      "id": "step:17",
      "kind": "block",
      "title": "Introduce YAML mappings and the definition list",
      "path": "src/business_glossary/glossary.yaml",
      "blockId": "src/business_glossary/glossary.yaml#block1",
      "phase": "02 · Define the business glossary",
      "snapshot": "schema_version: 1\ndefinitions:\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Ground revenue in invoice line prices",
      "path": "src/business_glossary/glossary.yaml",
      "blockId": "src/business_glossary/glossary.yaml#block2",
      "phase": "02 · Define the business glossary",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Define the customer country dimension",
      "path": "src/business_glossary/glossary.yaml",
      "blockId": "src/business_glossary/glossary.yaml#block3",
      "phase": "02 · Define the business glossary",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Distinguish invoice billing country",
      "path": "src/business_glossary/glossary.yaml",
      "blockId": "src/business_glossary/glossary.yaml#block4",
      "phase": "02 · Define the business glossary",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Anchor active customers to real data",
      "path": "src/business_glossary/glossary.yaml",
      "blockId": "src/business_glossary/glossary.yaml#block5",
      "phase": "02 · Define the business glossary",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Count invoices without multiplying joined rows",
      "path": "src/business_glossary/glossary.yaml",
      "blockId": "src/business_glossary/glossary.yaml#block6",
      "phase": "02 · Define the business glossary",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n  - id: invoice_count\n    kind: metric\n    aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]\n    description: \"Number of distinct invoices; invoices represent orders in this fixture.\"\n    formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"\n    dependencies: [\"Invoice.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Distinguish purchasing customers from all customers",
      "path": "src/business_glossary/glossary.yaml",
      "blockId": "src/business_glossary/glossary.yaml#block7",
      "phase": "02 · Define the business glossary",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n  - id: invoice_count\n    kind: metric\n    aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]\n    description: \"Number of distinct invoices; invoices represent orders in this fixture.\"\n    formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"\n    dependencies: [\"Invoice.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: purchasing_customers\n    kind: metric\n    aliases: [\"purchasing customers\", \"unique purchasing customers\", \"distinct purchasing customers\"]\n    description: \"Distinct customers who have at least one invoice in the selected period.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Define registered customer count",
      "path": "src/business_glossary/glossary.yaml",
      "blockId": "src/business_glossary/glossary.yaml#block8",
      "phase": "02 · Define the business glossary",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n  - id: invoice_count\n    kind: metric\n    aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]\n    description: \"Number of distinct invoices; invoices represent orders in this fixture.\"\n    formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"\n    dependencies: [\"Invoice.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: purchasing_customers\n    kind: metric\n    aliases: [\"purchasing customers\", \"unique purchasing customers\", \"distinct purchasing customers\"]\n    description: \"Distinct customers who have at least one invoice in the selected period.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: registered_customers\n    kind: metric\n    aliases: [\"registered customers\", \"customer count\", \"total customers\"]\n    description: \"Number of distinct customer records in the catalog.\"\n    formula: \"COUNT(DISTINCT Customer.CustomerId)\"\n    dependencies: [\"Customer.CustomerId\"]\n    date_rule: \"Current customer register; no registration date is available.\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Measure units sold instead of revenue",
      "path": "src/business_glossary/glossary.yaml",
      "blockId": "src/business_glossary/glossary.yaml#block9",
      "phase": "02 · Define the business glossary",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n  - id: invoice_count\n    kind: metric\n    aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]\n    description: \"Number of distinct invoices; invoices represent orders in this fixture.\"\n    formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"\n    dependencies: [\"Invoice.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: purchasing_customers\n    kind: metric\n    aliases: [\"purchasing customers\", \"unique purchasing customers\", \"distinct purchasing customers\"]\n    description: \"Distinct customers who have at least one invoice in the selected period.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: registered_customers\n    kind: metric\n    aliases: [\"registered customers\", \"customer count\", \"total customers\"]\n    description: \"Number of distinct customer records in the catalog.\"\n    formula: \"COUNT(DISTINCT Customer.CustomerId)\"\n    dependencies: [\"Customer.CustomerId\"]\n    date_rule: \"Current customer register; no registration date is available.\"\n  - id: tracks_sold\n    kind: metric\n    aliases: [\"tracks sold\", \"units sold\", \"quantity sold\"]\n    description: \"Total track units purchased on invoice lines.\"\n    formula: \"SUM(InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Count the available catalog tracks",
      "path": "src/business_glossary/glossary.yaml",
      "blockId": "src/business_glossary/glossary.yaml#block10",
      "phase": "02 · Define the business glossary",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n  - id: invoice_count\n    kind: metric\n    aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]\n    description: \"Number of distinct invoices; invoices represent orders in this fixture.\"\n    formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"\n    dependencies: [\"Invoice.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: purchasing_customers\n    kind: metric\n    aliases: [\"purchasing customers\", \"unique purchasing customers\", \"distinct purchasing customers\"]\n    description: \"Distinct customers who have at least one invoice in the selected period.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: registered_customers\n    kind: metric\n    aliases: [\"registered customers\", \"customer count\", \"total customers\"]\n    description: \"Number of distinct customer records in the catalog.\"\n    formula: \"COUNT(DISTINCT Customer.CustomerId)\"\n    dependencies: [\"Customer.CustomerId\"]\n    date_rule: \"Current customer register; no registration date is available.\"\n  - id: tracks_sold\n    kind: metric\n    aliases: [\"tracks sold\", \"units sold\", \"quantity sold\"]\n    description: \"Total track units purchased on invoice lines.\"\n    formula: \"SUM(InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: catalog_tracks\n    kind: metric\n    aliases: [\"catalog tracks\", \"catalogue tracks\", \"track count\", \"tracks\"]\n    description: \"Number of distinct tracks in the catalog, including unsold tracks.\"\n    formula: \"COUNT(DISTINCT Track.TrackId)\"\n    dependencies: [\"Track.TrackId\"]\n    date_rule: \"Current track catalog; not limited by invoice dates.\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Define average order value consistently",
      "path": "src/business_glossary/glossary.yaml",
      "blockId": "src/business_glossary/glossary.yaml#block11",
      "phase": "02 · Define the business glossary",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n  - id: invoice_count\n    kind: metric\n    aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]\n    description: \"Number of distinct invoices; invoices represent orders in this fixture.\"\n    formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"\n    dependencies: [\"Invoice.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: purchasing_customers\n    kind: metric\n    aliases: [\"purchasing customers\", \"unique purchasing customers\", \"distinct purchasing customers\"]\n    description: \"Distinct customers who have at least one invoice in the selected period.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: registered_customers\n    kind: metric\n    aliases: [\"registered customers\", \"customer count\", \"total customers\"]\n    description: \"Number of distinct customer records in the catalog.\"\n    formula: \"COUNT(DISTINCT Customer.CustomerId)\"\n    dependencies: [\"Customer.CustomerId\"]\n    date_rule: \"Current customer register; no registration date is available.\"\n  - id: tracks_sold\n    kind: metric\n    aliases: [\"tracks sold\", \"units sold\", \"quantity sold\"]\n    description: \"Total track units purchased on invoice lines.\"\n    formula: \"SUM(InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: catalog_tracks\n    kind: metric\n    aliases: [\"catalog tracks\", \"catalogue tracks\", \"track count\", \"tracks\"]\n    description: \"Number of distinct tracks in the catalog, including unsold tracks.\"\n    formula: \"COUNT(DISTINCT Track.TrackId)\"\n    dependencies: [\"Track.TrackId\"]\n    date_rule: \"Current track catalog; not limited by invoice dates.\"\n  - id: average_order_value\n    kind: metric\n    aliases: [\"average order value\", \"aov\", \"average invoice value\"]\n    description: \"Mean line revenue cents per distinct invoice; may be fractional cents.\"\n    formula: \"1.0 * SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity) / NULLIF(COUNT(DISTINCT InvoiceLine.InvoiceId), 0)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Record genre as a grouping dimension",
      "path": "src/business_glossary/glossary.yaml",
      "blockId": "src/business_glossary/glossary.yaml#block12",
      "phase": "02 · Define the business glossary",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n  - id: invoice_count\n    kind: metric\n    aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]\n    description: \"Number of distinct invoices; invoices represent orders in this fixture.\"\n    formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"\n    dependencies: [\"Invoice.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: purchasing_customers\n    kind: metric\n    aliases: [\"purchasing customers\", \"unique purchasing customers\", \"distinct purchasing customers\"]\n    description: \"Distinct customers who have at least one invoice in the selected period.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: registered_customers\n    kind: metric\n    aliases: [\"registered customers\", \"customer count\", \"total customers\"]\n    description: \"Number of distinct customer records in the catalog.\"\n    formula: \"COUNT(DISTINCT Customer.CustomerId)\"\n    dependencies: [\"Customer.CustomerId\"]\n    date_rule: \"Current customer register; no registration date is available.\"\n  - id: tracks_sold\n    kind: metric\n    aliases: [\"tracks sold\", \"units sold\", \"quantity sold\"]\n    description: \"Total track units purchased on invoice lines.\"\n    formula: \"SUM(InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: catalog_tracks\n    kind: metric\n    aliases: [\"catalog tracks\", \"catalogue tracks\", \"track count\", \"tracks\"]\n    description: \"Number of distinct tracks in the catalog, including unsold tracks.\"\n    formula: \"COUNT(DISTINCT Track.TrackId)\"\n    dependencies: [\"Track.TrackId\"]\n    date_rule: \"Current track catalog; not limited by invoice dates.\"\n  - id: average_order_value\n    kind: metric\n    aliases: [\"average order value\", \"aov\", \"average invoice value\"]\n    description: \"Mean line revenue cents per distinct invoice; may be fractional cents.\"\n    formula: \"1.0 * SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity) / NULLIF(COUNT(DISTINCT InvoiceLine.InvoiceId), 0)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: genre\n    kind: dimension\n    aliases: [\"genre\", \"genres\", \"music genre\"]\n    description: \"Genre name assigned to a track; join invoice lines through Track.\"\n    formula: \"Genre.Name\"\n    dependencies: [\"Genre.Name\", \"Genre.GenreId\", \"Track.GenreId\", \"Track.TrackId\", \"InvoiceLine.TrackId\"]\n    date_rule: \"Use the genre assigned in the current catalog.\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Start an explicit ambiguity dictionary",
      "path": "src/business_glossary/glossary.yaml",
      "blockId": "src/business_glossary/glossary.yaml#block13",
      "phase": "02 · Define the business glossary",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n  - id: invoice_count\n    kind: metric\n    aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]\n    description: \"Number of distinct invoices; invoices represent orders in this fixture.\"\n    formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"\n    dependencies: [\"Invoice.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: purchasing_customers\n    kind: metric\n    aliases: [\"purchasing customers\", \"unique purchasing customers\", \"distinct purchasing customers\"]\n    description: \"Distinct customers who have at least one invoice in the selected period.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: registered_customers\n    kind: metric\n    aliases: [\"registered customers\", \"customer count\", \"total customers\"]\n    description: \"Number of distinct customer records in the catalog.\"\n    formula: \"COUNT(DISTINCT Customer.CustomerId)\"\n    dependencies: [\"Customer.CustomerId\"]\n    date_rule: \"Current customer register; no registration date is available.\"\n  - id: tracks_sold\n    kind: metric\n    aliases: [\"tracks sold\", \"units sold\", \"quantity sold\"]\n    description: \"Total track units purchased on invoice lines.\"\n    formula: \"SUM(InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: catalog_tracks\n    kind: metric\n    aliases: [\"catalog tracks\", \"catalogue tracks\", \"track count\", \"tracks\"]\n    description: \"Number of distinct tracks in the catalog, including unsold tracks.\"\n    formula: \"COUNT(DISTINCT Track.TrackId)\"\n    dependencies: [\"Track.TrackId\"]\n    date_rule: \"Current track catalog; not limited by invoice dates.\"\n  - id: average_order_value\n    kind: metric\n    aliases: [\"average order value\", \"aov\", \"average invoice value\"]\n    description: \"Mean line revenue cents per distinct invoice; may be fractional cents.\"\n    formula: \"1.0 * SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity) / NULLIF(COUNT(DISTINCT InvoiceLine.InvoiceId), 0)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: genre\n    kind: dimension\n    aliases: [\"genre\", \"genres\", \"music genre\"]\n    description: \"Genre name assigned to a track; join invoice lines through Track.\"\n    formula: \"Genre.Name\"\n    dependencies: [\"Genre.Name\", \"Genre.GenreId\", \"Track.GenreId\", \"Track.TrackId\", \"InvoiceLine.TrackId\"]\n    date_rule: \"Use the genre assigned in the current catalog.\"\n\nambiguities:\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Clarify the meaning of sales",
      "path": "src/business_glossary/glossary.yaml",
      "blockId": "src/business_glossary/glossary.yaml#block14",
      "phase": "02 · Define the business glossary",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n  - id: invoice_count\n    kind: metric\n    aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]\n    description: \"Number of distinct invoices; invoices represent orders in this fixture.\"\n    formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"\n    dependencies: [\"Invoice.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: purchasing_customers\n    kind: metric\n    aliases: [\"purchasing customers\", \"unique purchasing customers\", \"distinct purchasing customers\"]\n    description: \"Distinct customers who have at least one invoice in the selected period.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: registered_customers\n    kind: metric\n    aliases: [\"registered customers\", \"customer count\", \"total customers\"]\n    description: \"Number of distinct customer records in the catalog.\"\n    formula: \"COUNT(DISTINCT Customer.CustomerId)\"\n    dependencies: [\"Customer.CustomerId\"]\n    date_rule: \"Current customer register; no registration date is available.\"\n  - id: tracks_sold\n    kind: metric\n    aliases: [\"tracks sold\", \"units sold\", \"quantity sold\"]\n    description: \"Total track units purchased on invoice lines.\"\n    formula: \"SUM(InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: catalog_tracks\n    kind: metric\n    aliases: [\"catalog tracks\", \"catalogue tracks\", \"track count\", \"tracks\"]\n    description: \"Number of distinct tracks in the catalog, including unsold tracks.\"\n    formula: \"COUNT(DISTINCT Track.TrackId)\"\n    dependencies: [\"Track.TrackId\"]\n    date_rule: \"Current track catalog; not limited by invoice dates.\"\n  - id: average_order_value\n    kind: metric\n    aliases: [\"average order value\", \"aov\", \"average invoice value\"]\n    description: \"Mean line revenue cents per distinct invoice; may be fractional cents.\"\n    formula: \"1.0 * SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity) / NULLIF(COUNT(DISTINCT InvoiceLine.InvoiceId), 0)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: genre\n    kind: dimension\n    aliases: [\"genre\", \"genres\", \"music genre\"]\n    description: \"Genre name assigned to a track; join invoice lines through Track.\"\n    formula: \"Genre.Name\"\n    dependencies: [\"Genre.Name\", \"Genre.GenreId\", \"Track.GenreId\", \"Track.TrackId\", \"InvoiceLine.TrackId\"]\n    date_rule: \"Use the genre assigned in the current catalog.\"\n\nambiguities:\n  - id: sales\n    aliases: [\"sales\", \"total sales\"]\n    options: [\"revenue\", \"tracks_sold\", \"invoice_count\"]\n    question: \"Do you mean line revenue, units sold, or number of invoices?\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Clarify an unspecified customer count",
      "path": "src/business_glossary/glossary.yaml",
      "blockId": "src/business_glossary/glossary.yaml#block15",
      "phase": "02 · Define the business glossary",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n  - id: invoice_count\n    kind: metric\n    aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]\n    description: \"Number of distinct invoices; invoices represent orders in this fixture.\"\n    formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"\n    dependencies: [\"Invoice.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: purchasing_customers\n    kind: metric\n    aliases: [\"purchasing customers\", \"unique purchasing customers\", \"distinct purchasing customers\"]\n    description: \"Distinct customers who have at least one invoice in the selected period.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: registered_customers\n    kind: metric\n    aliases: [\"registered customers\", \"customer count\", \"total customers\"]\n    description: \"Number of distinct customer records in the catalog.\"\n    formula: \"COUNT(DISTINCT Customer.CustomerId)\"\n    dependencies: [\"Customer.CustomerId\"]\n    date_rule: \"Current customer register; no registration date is available.\"\n  - id: tracks_sold\n    kind: metric\n    aliases: [\"tracks sold\", \"units sold\", \"quantity sold\"]\n    description: \"Total track units purchased on invoice lines.\"\n    formula: \"SUM(InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: catalog_tracks\n    kind: metric\n    aliases: [\"catalog tracks\", \"catalogue tracks\", \"track count\", \"tracks\"]\n    description: \"Number of distinct tracks in the catalog, including unsold tracks.\"\n    formula: \"COUNT(DISTINCT Track.TrackId)\"\n    dependencies: [\"Track.TrackId\"]\n    date_rule: \"Current track catalog; not limited by invoice dates.\"\n  - id: average_order_value\n    kind: metric\n    aliases: [\"average order value\", \"aov\", \"average invoice value\"]\n    description: \"Mean line revenue cents per distinct invoice; may be fractional cents.\"\n    formula: \"1.0 * SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity) / NULLIF(COUNT(DISTINCT InvoiceLine.InvoiceId), 0)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: genre\n    kind: dimension\n    aliases: [\"genre\", \"genres\", \"music genre\"]\n    description: \"Genre name assigned to a track; join invoice lines through Track.\"\n    formula: \"Genre.Name\"\n    dependencies: [\"Genre.Name\", \"Genre.GenreId\", \"Track.GenreId\", \"Track.TrackId\", \"InvoiceLine.TrackId\"]\n    date_rule: \"Use the genre assigned in the current catalog.\"\n\nambiguities:\n  - id: sales\n    aliases: [\"sales\", \"total sales\"]\n    options: [\"revenue\", \"tracks_sold\", \"invoice_count\"]\n    question: \"Do you mean line revenue, units sold, or number of invoices?\"\n  - id: customers\n    aliases: [\"customers\", \"number of customers\"]\n    options: [\"registered_customers\", \"purchasing_customers\", \"active_customers\"]\n    question: \"Do you mean registered, purchasing, or active customers?\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Clarify customer rankings",
      "path": "src/business_glossary/glossary.yaml",
      "blockId": "src/business_glossary/glossary.yaml#block16",
      "phase": "02 · Define the business glossary",
      "snapshot": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: customer_country\n    kind: dimension\n    aliases: [\"country\", \"customer country\", \"customer countries\"]\n    description: \"Customer's registered country; not the invoice billing address.\"\n    formula: \"Customer.Country\"\n    dependencies: [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"]\n    date_rule: \"Use the stored customer country; no date filter by itself.\"\n  - id: billing_country\n    kind: dimension\n    aliases: [\"billing country\", \"billing countries\"]\n    description: \"Country on the invoice billing address, distinct from registered customer country.\"\n    formula: \"Invoice.BillingCountry\"\n    dependencies: [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"]\n    date_rule: \"Use billing country recorded on the invoice.\"\n  - id: active_customers\n    kind: metric\n    aliases: [\"active customers\", \"active customer count\"]\n    description: \"Distinct customers with an invoice in the trailing 12 dataset months.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"]\n    date_rule: \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n  - id: invoice_count\n    kind: metric\n    aliases: [\"invoice count\", \"invoices\", \"order count\", \"orders\"]\n    description: \"Number of distinct invoices; invoices represent orders in this fixture.\"\n    formula: \"COUNT(DISTINCT Invoice.InvoiceId)\"\n    dependencies: [\"Invoice.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: purchasing_customers\n    kind: metric\n    aliases: [\"purchasing customers\", \"unique purchasing customers\", \"distinct purchasing customers\"]\n    description: \"Distinct customers who have at least one invoice in the selected period.\"\n    formula: \"COUNT(DISTINCT Invoice.CustomerId)\"\n    dependencies: [\"Invoice.CustomerId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: registered_customers\n    kind: metric\n    aliases: [\"registered customers\", \"customer count\", \"total customers\"]\n    description: \"Number of distinct customer records in the catalog.\"\n    formula: \"COUNT(DISTINCT Customer.CustomerId)\"\n    dependencies: [\"Customer.CustomerId\"]\n    date_rule: \"Current customer register; no registration date is available.\"\n  - id: tracks_sold\n    kind: metric\n    aliases: [\"tracks sold\", \"units sold\", \"quantity sold\"]\n    description: \"Total track units purchased on invoice lines.\"\n    formula: \"SUM(InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: catalog_tracks\n    kind: metric\n    aliases: [\"catalog tracks\", \"catalogue tracks\", \"track count\", \"tracks\"]\n    description: \"Number of distinct tracks in the catalog, including unsold tracks.\"\n    formula: \"COUNT(DISTINCT Track.TrackId)\"\n    dependencies: [\"Track.TrackId\"]\n    date_rule: \"Current track catalog; not limited by invoice dates.\"\n  - id: average_order_value\n    kind: metric\n    aliases: [\"average order value\", \"aov\", \"average invoice value\"]\n    description: \"Mean line revenue cents per distinct invoice; may be fractional cents.\"\n    formula: \"1.0 * SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity) / NULLIF(COUNT(DISTINCT InvoiceLine.InvoiceId), 0)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\"\n  - id: genre\n    kind: dimension\n    aliases: [\"genre\", \"genres\", \"music genre\"]\n    description: \"Genre name assigned to a track; join invoice lines through Track.\"\n    formula: \"Genre.Name\"\n    dependencies: [\"Genre.Name\", \"Genre.GenreId\", \"Track.GenreId\", \"Track.TrackId\", \"InvoiceLine.TrackId\"]\n    date_rule: \"Use the genre assigned in the current catalog.\"\n\nambiguities:\n  - id: sales\n    aliases: [\"sales\", \"total sales\"]\n    options: [\"revenue\", \"tracks_sold\", \"invoice_count\"]\n    question: \"Do you mean line revenue, units sold, or number of invoices?\"\n  - id: customers\n    aliases: [\"customers\", \"number of customers\"]\n    options: [\"registered_customers\", \"purchasing_customers\", \"active_customers\"]\n    question: \"Do you mean registered, purchasing, or active customers?\"\n  - id: best_customers\n    aliases: [\"best customers\", \"top customers\"]\n    options: [\"revenue\", \"invoice_count\"]\n    question: \"Do you mean customers ranked by line revenue or invoice count?\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/business_glossary/catalog.py",
      "kind": "file",
      "title": "Create the typed glossary loader",
      "path": "src/business_glossary/catalog.py",
      "blockId": null,
      "phase": "03 · Load and validate definitions",
      "snapshot": "",
      "command": "touch src/business_glossary/catalog.py",
      "output": "Expected: empty src/business_glossary/catalog.py created."
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Import resource, parsing and schema helpers",
      "path": "src/business_glossary/catalog.py",
      "blockId": "src/business_glossary/catalog.py#block1",
      "phase": "03 · Load and validate definitions",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Define an immutable business record",
      "path": "src/business_glossary/catalog.py",
      "blockId": "src/business_glossary/catalog.py#block2",
      "phase": "03 · Load and validate definitions",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Keep the temporal rule in each record",
      "path": "src/business_glossary/catalog.py",
      "blockId": "src/business_glossary/catalog.py#block3",
      "phase": "03 · Load and validate definitions",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Define explicit clarification records",
      "path": "src/business_glossary/catalog.py",
      "blockId": "src/business_glossary/catalog.py#block4",
      "phase": "03 · Load and validate definitions",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Group definitions into one versioned catalog",
      "path": "src/business_glossary/catalog.py",
      "blockId": "src/business_glossary/catalog.py#block5",
      "phase": "03 · Load and validate definitions",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Normalize English text into whole word tokens",
      "path": "src/business_glossary/catalog.py",
      "blockId": "src/business_glossary/catalog.py#block6",
      "phase": "03 · Load and validate definitions",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Validate mapping shape before reading fields",
      "path": "src/business_glossary/catalog.py",
      "blockId": "src/business_glossary/catalog.py#block7",
      "phase": "03 · Load and validate definitions",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Reject empty or mistyped text fields",
      "path": "src/business_glossary/catalog.py",
      "blockId": "src/business_glossary/catalog.py#block8",
      "phase": "03 · Load and validate definitions",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Require nonempty lists of text",
      "path": "src/business_glossary/catalog.py",
      "blockId": "src/business_glossary/catalog.py#block9",
      "phase": "03 · Load and validate definitions",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Begin parsing a single glossary definition",
      "path": "src/business_glossary/catalog.py",
      "blockId": "src/business_glossary/catalog.py#block10",
      "phase": "03 · Load and validate definitions",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n\n\ndef read_definition(raw) -> Definition:\n    item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",\n                               \"formula\", \"dependencies\", \"date_rule\"})\n    name = require_text(item[\"id\"])\n    kind = require_text(item[\"kind\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:\n        raise ValueError(\"Invalid definition ID or kind.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Validate qualified schema column names",
      "path": "src/business_glossary/catalog.py",
      "blockId": "src/business_glossary/catalog.py#block11",
      "phase": "03 · Load and validate definitions",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n\n\ndef read_definition(raw) -> Definition:\n    item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",\n                               \"formula\", \"dependencies\", \"date_rule\"})\n    name = require_text(item[\"id\"])\n    kind = require_text(item[\"kind\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:\n        raise ValueError(\"Invalid definition ID or kind.\")\n    dependencies = require_strings(item[\"dependencies\"])\n    if any(not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\\.[A-Za-z_][A-Za-z0-9_]*\", d)\n           for d in dependencies):\n        raise ValueError(\"Dependencies must be Table.Column names.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Construct the validated business definition",
      "path": "src/business_glossary/catalog.py",
      "blockId": "src/business_glossary/catalog.py#block12",
      "phase": "03 · Load and validate definitions",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n\n\ndef read_definition(raw) -> Definition:\n    item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",\n                               \"formula\", \"dependencies\", \"date_rule\"})\n    name = require_text(item[\"id\"])\n    kind = require_text(item[\"kind\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:\n        raise ValueError(\"Invalid definition ID or kind.\")\n    dependencies = require_strings(item[\"dependencies\"])\n    if any(not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\\.[A-Za-z_][A-Za-z0-9_]*\", d)\n           for d in dependencies):\n        raise ValueError(\"Dependencies must be Table.Column names.\")\n    return Definition(name, kind, require_strings(item[\"aliases\"]),\n                      require_text(item[\"description\"]), require_text(item[\"formula\"]),\n                      dependencies, require_text(item[\"date_rule\"]))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Parse an explicit ambiguity record",
      "path": "src/business_glossary/catalog.py",
      "blockId": "src/business_glossary/catalog.py#block13",
      "phase": "03 · Load and validate definitions",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n\n\ndef read_definition(raw) -> Definition:\n    item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",\n                               \"formula\", \"dependencies\", \"date_rule\"})\n    name = require_text(item[\"id\"])\n    kind = require_text(item[\"kind\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:\n        raise ValueError(\"Invalid definition ID or kind.\")\n    dependencies = require_strings(item[\"dependencies\"])\n    if any(not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\\.[A-Za-z_][A-Za-z0-9_]*\", d)\n           for d in dependencies):\n        raise ValueError(\"Dependencies must be Table.Column names.\")\n    return Definition(name, kind, require_strings(item[\"aliases\"]),\n                      require_text(item[\"description\"]), require_text(item[\"formula\"]),\n                      dependencies, require_text(item[\"date_rule\"]))\n\n\ndef read_ambiguity(raw) -> Ambiguity:\n    item = require_fields(raw, {\"id\", \"aliases\", \"options\", \"question\"})\n    name = require_text(item[\"id\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name):\n        raise ValueError(\"Invalid ambiguity ID.\")\n    return Ambiguity(name, require_strings(item[\"aliases\"]),\n                     require_strings(item[\"options\"]), require_text(item[\"question\"]))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Reject duplicate IDs and missing metric options",
      "path": "src/business_glossary/catalog.py",
      "blockId": "src/business_glossary/catalog.py#block14",
      "phase": "03 · Load and validate definitions",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n\n\ndef read_definition(raw) -> Definition:\n    item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",\n                               \"formula\", \"dependencies\", \"date_rule\"})\n    name = require_text(item[\"id\"])\n    kind = require_text(item[\"kind\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:\n        raise ValueError(\"Invalid definition ID or kind.\")\n    dependencies = require_strings(item[\"dependencies\"])\n    if any(not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\\.[A-Za-z_][A-Za-z0-9_]*\", d)\n           for d in dependencies):\n        raise ValueError(\"Dependencies must be Table.Column names.\")\n    return Definition(name, kind, require_strings(item[\"aliases\"]),\n                      require_text(item[\"description\"]), require_text(item[\"formula\"]),\n                      dependencies, require_text(item[\"date_rule\"]))\n\n\ndef read_ambiguity(raw) -> Ambiguity:\n    item = require_fields(raw, {\"id\", \"aliases\", \"options\", \"question\"})\n    name = require_text(item[\"id\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name):\n        raise ValueError(\"Invalid ambiguity ID.\")\n    return Ambiguity(name, require_strings(item[\"aliases\"]),\n                     require_strings(item[\"options\"]), require_text(item[\"question\"]))\n\n\ndef validate_catalog(catalog: Catalog) -> None:\n    entries = (*catalog.definitions, *catalog.ambiguities)\n    if len({entry.id for entry in entries}) != len(entries):\n        raise ValueError(\"Duplicate glossary ID.\")\n    metrics = {item.id for item in catalog.definitions if item.kind == \"metric\"}\n    for ambiguity in catalog.ambiguities:\n        if len(set(ambiguity.options)) < 2 or not set(ambiguity.options) <= metrics:\n            raise ValueError(\"Invalid ambiguity options.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Reject conflicting normalized phrases",
      "path": "src/business_glossary/catalog.py",
      "blockId": "src/business_glossary/catalog.py#block15",
      "phase": "03 · Load and validate definitions",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n\n\ndef read_definition(raw) -> Definition:\n    item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",\n                               \"formula\", \"dependencies\", \"date_rule\"})\n    name = require_text(item[\"id\"])\n    kind = require_text(item[\"kind\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:\n        raise ValueError(\"Invalid definition ID or kind.\")\n    dependencies = require_strings(item[\"dependencies\"])\n    if any(not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\\.[A-Za-z_][A-Za-z0-9_]*\", d)\n           for d in dependencies):\n        raise ValueError(\"Dependencies must be Table.Column names.\")\n    return Definition(name, kind, require_strings(item[\"aliases\"]),\n                      require_text(item[\"description\"]), require_text(item[\"formula\"]),\n                      dependencies, require_text(item[\"date_rule\"]))\n\n\ndef read_ambiguity(raw) -> Ambiguity:\n    item = require_fields(raw, {\"id\", \"aliases\", \"options\", \"question\"})\n    name = require_text(item[\"id\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name):\n        raise ValueError(\"Invalid ambiguity ID.\")\n    return Ambiguity(name, require_strings(item[\"aliases\"]),\n                     require_strings(item[\"options\"]), require_text(item[\"question\"]))\n\n\ndef validate_catalog(catalog: Catalog) -> None:\n    entries = (*catalog.definitions, *catalog.ambiguities)\n    if len({entry.id for entry in entries}) != len(entries):\n        raise ValueError(\"Duplicate glossary ID.\")\n    metrics = {item.id for item in catalog.definitions if item.kind == \"metric\"}\n    for ambiguity in catalog.ambiguities:\n        if len(set(ambiguity.options)) < 2 or not set(ambiguity.options) <= metrics:\n            raise ValueError(\"Invalid ambiguity options.\")\n    seen = set()\n    for entry in entries:\n        for alias in entry.aliases:\n            phrase = tokens(alias)\n            if not phrase or phrase in seen:\n                raise ValueError(\"Empty or duplicate normalized alias.\")\n            seen.add(phrase)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Load YAML safely and check the schema version",
      "path": "src/business_glossary/catalog.py",
      "blockId": "src/business_glossary/catalog.py#block16",
      "phase": "03 · Load and validate definitions",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n\n\ndef read_definition(raw) -> Definition:\n    item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",\n                               \"formula\", \"dependencies\", \"date_rule\"})\n    name = require_text(item[\"id\"])\n    kind = require_text(item[\"kind\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:\n        raise ValueError(\"Invalid definition ID or kind.\")\n    dependencies = require_strings(item[\"dependencies\"])\n    if any(not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\\.[A-Za-z_][A-Za-z0-9_]*\", d)\n           for d in dependencies):\n        raise ValueError(\"Dependencies must be Table.Column names.\")\n    return Definition(name, kind, require_strings(item[\"aliases\"]),\n                      require_text(item[\"description\"]), require_text(item[\"formula\"]),\n                      dependencies, require_text(item[\"date_rule\"]))\n\n\ndef read_ambiguity(raw) -> Ambiguity:\n    item = require_fields(raw, {\"id\", \"aliases\", \"options\", \"question\"})\n    name = require_text(item[\"id\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name):\n        raise ValueError(\"Invalid ambiguity ID.\")\n    return Ambiguity(name, require_strings(item[\"aliases\"]),\n                     require_strings(item[\"options\"]), require_text(item[\"question\"]))\n\n\ndef validate_catalog(catalog: Catalog) -> None:\n    entries = (*catalog.definitions, *catalog.ambiguities)\n    if len({entry.id for entry in entries}) != len(entries):\n        raise ValueError(\"Duplicate glossary ID.\")\n    metrics = {item.id for item in catalog.definitions if item.kind == \"metric\"}\n    for ambiguity in catalog.ambiguities:\n        if len(set(ambiguity.options)) < 2 or not set(ambiguity.options) <= metrics:\n            raise ValueError(\"Invalid ambiguity options.\")\n    seen = set()\n    for entry in entries:\n        for alias in entry.aliases:\n            phrase = tokens(alias)\n            if not phrase or phrase in seen:\n                raise ValueError(\"Empty or duplicate normalized alias.\")\n            seen.add(phrase)\n\n\ndef parse_catalog(text: str) -> Catalog:\n    raw = require_fields(yaml.safe_load(text),\n                         {\"schema_version\", \"definitions\", \"ambiguities\"})\n    if type(raw[\"schema_version\"]) is not int or raw[\"schema_version\"] != 1:\n        raise ValueError(\"Unsupported glossary schema version.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Build and validate the catalog",
      "path": "src/business_glossary/catalog.py",
      "blockId": "src/business_glossary/catalog.py#block17",
      "phase": "03 · Load and validate definitions",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n\n\ndef read_definition(raw) -> Definition:\n    item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",\n                               \"formula\", \"dependencies\", \"date_rule\"})\n    name = require_text(item[\"id\"])\n    kind = require_text(item[\"kind\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:\n        raise ValueError(\"Invalid definition ID or kind.\")\n    dependencies = require_strings(item[\"dependencies\"])\n    if any(not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\\.[A-Za-z_][A-Za-z0-9_]*\", d)\n           for d in dependencies):\n        raise ValueError(\"Dependencies must be Table.Column names.\")\n    return Definition(name, kind, require_strings(item[\"aliases\"]),\n                      require_text(item[\"description\"]), require_text(item[\"formula\"]),\n                      dependencies, require_text(item[\"date_rule\"]))\n\n\ndef read_ambiguity(raw) -> Ambiguity:\n    item = require_fields(raw, {\"id\", \"aliases\", \"options\", \"question\"})\n    name = require_text(item[\"id\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name):\n        raise ValueError(\"Invalid ambiguity ID.\")\n    return Ambiguity(name, require_strings(item[\"aliases\"]),\n                     require_strings(item[\"options\"]), require_text(item[\"question\"]))\n\n\ndef validate_catalog(catalog: Catalog) -> None:\n    entries = (*catalog.definitions, *catalog.ambiguities)\n    if len({entry.id for entry in entries}) != len(entries):\n        raise ValueError(\"Duplicate glossary ID.\")\n    metrics = {item.id for item in catalog.definitions if item.kind == \"metric\"}\n    for ambiguity in catalog.ambiguities:\n        if len(set(ambiguity.options)) < 2 or not set(ambiguity.options) <= metrics:\n            raise ValueError(\"Invalid ambiguity options.\")\n    seen = set()\n    for entry in entries:\n        for alias in entry.aliases:\n            phrase = tokens(alias)\n            if not phrase or phrase in seen:\n                raise ValueError(\"Empty or duplicate normalized alias.\")\n            seen.add(phrase)\n\n\ndef parse_catalog(text: str) -> Catalog:\n    raw = require_fields(yaml.safe_load(text),\n                         {\"schema_version\", \"definitions\", \"ambiguities\"})\n    if type(raw[\"schema_version\"]) is not int or raw[\"schema_version\"] != 1:\n        raise ValueError(\"Unsupported glossary schema version.\")\n    if not isinstance(raw[\"definitions\"], list) or not raw[\"definitions\"]:\n        raise ValueError(\"Definitions must be a nonempty list.\")\n    if not isinstance(raw[\"ambiguities\"], list):\n        raise ValueError(\"Ambiguities must be a list.\")\n    catalog = Catalog(1, tuple(map(read_definition, raw[\"definitions\"])),\n                      tuple(map(read_ambiguity, raw[\"ambiguities\"])))\n    validate_catalog(catalog)\n    return catalog\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Read the installed authoritative glossary",
      "path": "src/business_glossary/catalog.py",
      "blockId": "src/business_glossary/catalog.py#block18",
      "phase": "03 · Load and validate definitions",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n\n\ndef read_definition(raw) -> Definition:\n    item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",\n                               \"formula\", \"dependencies\", \"date_rule\"})\n    name = require_text(item[\"id\"])\n    kind = require_text(item[\"kind\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:\n        raise ValueError(\"Invalid definition ID or kind.\")\n    dependencies = require_strings(item[\"dependencies\"])\n    if any(not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\\.[A-Za-z_][A-Za-z0-9_]*\", d)\n           for d in dependencies):\n        raise ValueError(\"Dependencies must be Table.Column names.\")\n    return Definition(name, kind, require_strings(item[\"aliases\"]),\n                      require_text(item[\"description\"]), require_text(item[\"formula\"]),\n                      dependencies, require_text(item[\"date_rule\"]))\n\n\ndef read_ambiguity(raw) -> Ambiguity:\n    item = require_fields(raw, {\"id\", \"aliases\", \"options\", \"question\"})\n    name = require_text(item[\"id\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name):\n        raise ValueError(\"Invalid ambiguity ID.\")\n    return Ambiguity(name, require_strings(item[\"aliases\"]),\n                     require_strings(item[\"options\"]), require_text(item[\"question\"]))\n\n\ndef validate_catalog(catalog: Catalog) -> None:\n    entries = (*catalog.definitions, *catalog.ambiguities)\n    if len({entry.id for entry in entries}) != len(entries):\n        raise ValueError(\"Duplicate glossary ID.\")\n    metrics = {item.id for item in catalog.definitions if item.kind == \"metric\"}\n    for ambiguity in catalog.ambiguities:\n        if len(set(ambiguity.options)) < 2 or not set(ambiguity.options) <= metrics:\n            raise ValueError(\"Invalid ambiguity options.\")\n    seen = set()\n    for entry in entries:\n        for alias in entry.aliases:\n            phrase = tokens(alias)\n            if not phrase or phrase in seen:\n                raise ValueError(\"Empty or duplicate normalized alias.\")\n            seen.add(phrase)\n\n\ndef parse_catalog(text: str) -> Catalog:\n    raw = require_fields(yaml.safe_load(text),\n                         {\"schema_version\", \"definitions\", \"ambiguities\"})\n    if type(raw[\"schema_version\"]) is not int or raw[\"schema_version\"] != 1:\n        raise ValueError(\"Unsupported glossary schema version.\")\n    if not isinstance(raw[\"definitions\"], list) or not raw[\"definitions\"]:\n        raise ValueError(\"Definitions must be a nonempty list.\")\n    if not isinstance(raw[\"ambiguities\"], list):\n        raise ValueError(\"Ambiguities must be a list.\")\n    catalog = Catalog(1, tuple(map(read_definition, raw[\"definitions\"])),\n                      tuple(map(read_ambiguity, raw[\"ambiguities\"])))\n    validate_catalog(catalog)\n    return catalog\n\n\ndef load_catalog() -> Catalog:\n    source = files(\"business_glossary\").joinpath(\"glossary.yaml\")\n    return parse_catalog(source.read_text(encoding=\"utf-8\"))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Inspect real Chinook column metadata",
      "path": "src/business_glossary/catalog.py",
      "blockId": "src/business_glossary/catalog.py#block19",
      "phase": "03 · Load and validate definitions",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n\n\ndef read_definition(raw) -> Definition:\n    item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",\n                               \"formula\", \"dependencies\", \"date_rule\"})\n    name = require_text(item[\"id\"])\n    kind = require_text(item[\"kind\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:\n        raise ValueError(\"Invalid definition ID or kind.\")\n    dependencies = require_strings(item[\"dependencies\"])\n    if any(not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\\.[A-Za-z_][A-Za-z0-9_]*\", d)\n           for d in dependencies):\n        raise ValueError(\"Dependencies must be Table.Column names.\")\n    return Definition(name, kind, require_strings(item[\"aliases\"]),\n                      require_text(item[\"description\"]), require_text(item[\"formula\"]),\n                      dependencies, require_text(item[\"date_rule\"]))\n\n\ndef read_ambiguity(raw) -> Ambiguity:\n    item = require_fields(raw, {\"id\", \"aliases\", \"options\", \"question\"})\n    name = require_text(item[\"id\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name):\n        raise ValueError(\"Invalid ambiguity ID.\")\n    return Ambiguity(name, require_strings(item[\"aliases\"]),\n                     require_strings(item[\"options\"]), require_text(item[\"question\"]))\n\n\ndef validate_catalog(catalog: Catalog) -> None:\n    entries = (*catalog.definitions, *catalog.ambiguities)\n    if len({entry.id for entry in entries}) != len(entries):\n        raise ValueError(\"Duplicate glossary ID.\")\n    metrics = {item.id for item in catalog.definitions if item.kind == \"metric\"}\n    for ambiguity in catalog.ambiguities:\n        if len(set(ambiguity.options)) < 2 or not set(ambiguity.options) <= metrics:\n            raise ValueError(\"Invalid ambiguity options.\")\n    seen = set()\n    for entry in entries:\n        for alias in entry.aliases:\n            phrase = tokens(alias)\n            if not phrase or phrase in seen:\n                raise ValueError(\"Empty or duplicate normalized alias.\")\n            seen.add(phrase)\n\n\ndef parse_catalog(text: str) -> Catalog:\n    raw = require_fields(yaml.safe_load(text),\n                         {\"schema_version\", \"definitions\", \"ambiguities\"})\n    if type(raw[\"schema_version\"]) is not int or raw[\"schema_version\"] != 1:\n        raise ValueError(\"Unsupported glossary schema version.\")\n    if not isinstance(raw[\"definitions\"], list) or not raw[\"definitions\"]:\n        raise ValueError(\"Definitions must be a nonempty list.\")\n    if not isinstance(raw[\"ambiguities\"], list):\n        raise ValueError(\"Ambiguities must be a list.\")\n    catalog = Catalog(1, tuple(map(read_definition, raw[\"definitions\"])),\n                      tuple(map(read_ambiguity, raw[\"ambiguities\"])))\n    validate_catalog(catalog)\n    return catalog\n\n\ndef load_catalog() -> Catalog:\n    source = files(\"business_glossary\").joinpath(\"glossary.yaml\")\n    return parse_catalog(source.read_text(encoding=\"utf-8\"))\n\n\ndef validate_schema(catalog: Catalog, db: Path) -> None:\n    known = set()\n    for table in list_tables(db):\n        for name, _type, _pk in describe_table(db, table).rows:\n            known.add(f\"{table}.{name}\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Fail explicitly if a declared dependency is absent",
      "path": "src/business_glossary/catalog.py",
      "blockId": "src/business_glossary/catalog.py#block20",
      "phase": "03 · Load and validate definitions",
      "snapshot": "import re\nfrom dataclasses import dataclass\nfrom importlib.resources import files\nfrom pathlib import Path\n\nimport yaml\nfrom chinook_gold.database import list_tables, describe_table\n\n\n@dataclass(frozen=True)\nclass Definition:\n    id: str\n    kind: str\n    aliases: tuple[str, ...]\n    description: str\n    formula: str\n    dependencies: tuple[str, ...]\n    date_rule: str\n\n\n@dataclass(frozen=True)\nclass Ambiguity:\n    id: str\n    aliases: tuple[str, ...]\n    options: tuple[str, ...]\n    question: str\n\n\n@dataclass(frozen=True)\nclass Catalog:\n    schema_version: int\n    definitions: tuple[Definition, ...]\n    ambiguities: tuple[Ambiguity, ...]\n\n\ndef tokens(text: str) -> tuple[str, ...]:\n    return tuple(re.findall(r\"[a-z0-9]+\", text.casefold()))\n\n\ndef require_fields(value, fields: set[str]) -> dict:\n    if not isinstance(value, dict) or set(value) != fields:\n        raise ValueError(\"Invalid glossary record fields.\")\n    return value\n\n\ndef require_text(value) -> str:\n    if not isinstance(value, str) or not value.strip():\n        raise ValueError(\"Glossary text must be nonempty.\")\n    return value.strip()\n\n\ndef require_strings(value) -> tuple[str, ...]:\n    if not isinstance(value, list) or not value:\n        raise ValueError(\"Glossary lists must be nonempty.\")\n    return tuple(require_text(item) for item in value)\n\n\ndef read_definition(raw) -> Definition:\n    item = require_fields(raw, {\"id\", \"kind\", \"aliases\", \"description\",\n                               \"formula\", \"dependencies\", \"date_rule\"})\n    name = require_text(item[\"id\"])\n    kind = require_text(item[\"kind\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name) or kind not in {\"metric\", \"dimension\"}:\n        raise ValueError(\"Invalid definition ID or kind.\")\n    dependencies = require_strings(item[\"dependencies\"])\n    if any(not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\\.[A-Za-z_][A-Za-z0-9_]*\", d)\n           for d in dependencies):\n        raise ValueError(\"Dependencies must be Table.Column names.\")\n    return Definition(name, kind, require_strings(item[\"aliases\"]),\n                      require_text(item[\"description\"]), require_text(item[\"formula\"]),\n                      dependencies, require_text(item[\"date_rule\"]))\n\n\ndef read_ambiguity(raw) -> Ambiguity:\n    item = require_fields(raw, {\"id\", \"aliases\", \"options\", \"question\"})\n    name = require_text(item[\"id\"])\n    if not re.fullmatch(r\"[a-z][a-z0-9_]*\", name):\n        raise ValueError(\"Invalid ambiguity ID.\")\n    return Ambiguity(name, require_strings(item[\"aliases\"]),\n                     require_strings(item[\"options\"]), require_text(item[\"question\"]))\n\n\ndef validate_catalog(catalog: Catalog) -> None:\n    entries = (*catalog.definitions, *catalog.ambiguities)\n    if len({entry.id for entry in entries}) != len(entries):\n        raise ValueError(\"Duplicate glossary ID.\")\n    metrics = {item.id for item in catalog.definitions if item.kind == \"metric\"}\n    for ambiguity in catalog.ambiguities:\n        if len(set(ambiguity.options)) < 2 or not set(ambiguity.options) <= metrics:\n            raise ValueError(\"Invalid ambiguity options.\")\n    seen = set()\n    for entry in entries:\n        for alias in entry.aliases:\n            phrase = tokens(alias)\n            if not phrase or phrase in seen:\n                raise ValueError(\"Empty or duplicate normalized alias.\")\n            seen.add(phrase)\n\n\ndef parse_catalog(text: str) -> Catalog:\n    raw = require_fields(yaml.safe_load(text),\n                         {\"schema_version\", \"definitions\", \"ambiguities\"})\n    if type(raw[\"schema_version\"]) is not int or raw[\"schema_version\"] != 1:\n        raise ValueError(\"Unsupported glossary schema version.\")\n    if not isinstance(raw[\"definitions\"], list) or not raw[\"definitions\"]:\n        raise ValueError(\"Definitions must be a nonempty list.\")\n    if not isinstance(raw[\"ambiguities\"], list):\n        raise ValueError(\"Ambiguities must be a list.\")\n    catalog = Catalog(1, tuple(map(read_definition, raw[\"definitions\"])),\n                      tuple(map(read_ambiguity, raw[\"ambiguities\"])))\n    validate_catalog(catalog)\n    return catalog\n\n\ndef load_catalog() -> Catalog:\n    source = files(\"business_glossary\").joinpath(\"glossary.yaml\")\n    return parse_catalog(source.read_text(encoding=\"utf-8\"))\n\n\ndef validate_schema(catalog: Catalog, db: Path) -> None:\n    known = set()\n    for table in list_tables(db):\n        for name, _type, _pk in describe_table(db, table).rows:\n            known.add(f\"{table}.{name}\")\n    for definition in catalog.definitions:\n        missing = set(definition.dependencies) - known\n        if missing:\n            raise ValueError(f\"Unknown schema dependencies: {', '.join(sorted(missing))}\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/business_glossary/lookup.py",
      "kind": "file",
      "title": "Create the business phrase lookup module",
      "path": "src/business_glossary/lookup.py",
      "blockId": null,
      "phase": "04 · Match question phrases",
      "snapshot": "",
      "command": "touch src/business_glossary/lookup.py",
      "output": "Expected: empty src/business_glossary/lookup.py created."
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Import typed definitions and reused date access",
      "path": "src/business_glossary/lookup.py",
      "blockId": "src/business_glossary/lookup.py#block1",
      "phase": "04 · Match question phrases",
      "snapshot": "from contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\nfrom .catalog import Catalog, Definition, Ambiguity, tokens, load_catalog, validate_schema\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Build a deterministic whole phrase index",
      "path": "src/business_glossary/lookup.py",
      "blockId": "src/business_glossary/lookup.py#block2",
      "phase": "04 · Match question phrases",
      "snapshot": "from contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\nfrom .catalog import Catalog, Definition, Ambiguity, tokens, load_catalog, validate_schema\n\n\ndef phrase_index(catalog: Catalog) -> dict[tuple[str, ...], Definition | Ambiguity]:\n    return {tokens(alias): entry\n            for entry in (*catalog.definitions, *catalog.ambiguities)\n            for alias in entry.aliases}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:57",
      "kind": "block",
      "title": "Scan the normalized question from left to right",
      "path": "src/business_glossary/lookup.py",
      "blockId": "src/business_glossary/lookup.py#block3",
      "phase": "04 · Match question phrases",
      "snapshot": "from contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\nfrom .catalog import Catalog, Definition, Ambiguity, tokens, load_catalog, validate_schema\n\n\ndef phrase_index(catalog: Catalog) -> dict[tuple[str, ...], Definition | Ambiguity]:\n    return {tokens(alias): entry\n            for entry in (*catalog.definitions, *catalog.ambiguities)\n            for alias in entry.aliases}\n\n\ndef match_phrases(catalog: Catalog, question: str) -> list[Definition | Ambiguity]:\n    words = tokens(question)\n    index = phrase_index(catalog)\n    max_width = max(map(len, index), default=0)\n    matches, seen = [], set()\n    position = 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Prefer the longest recognized phrase at each position",
      "path": "src/business_glossary/lookup.py",
      "blockId": "src/business_glossary/lookup.py#block4",
      "phase": "04 · Match question phrases",
      "snapshot": "from contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\nfrom .catalog import Catalog, Definition, Ambiguity, tokens, load_catalog, validate_schema\n\n\ndef phrase_index(catalog: Catalog) -> dict[tuple[str, ...], Definition | Ambiguity]:\n    return {tokens(alias): entry\n            for entry in (*catalog.definitions, *catalog.ambiguities)\n            for alias in entry.aliases}\n\n\ndef match_phrases(catalog: Catalog, question: str) -> list[Definition | Ambiguity]:\n    words = tokens(question)\n    index = phrase_index(catalog)\n    max_width = max(map(len, index), default=0)\n    matches, seen = [], set()\n    position = 0\n    while position < len(words):\n        for width in range(min(max_width, len(words) - position), 0, -1):\n            entry = index.get(words[position:position + width])\n            if entry is not None:\n                if entry.id not in seen:\n                    matches.append(entry)\n                    seen.add(entry.id)\n                position += width\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Advance past matched phrases or unmatched words",
      "path": "src/business_glossary/lookup.py",
      "blockId": "src/business_glossary/lookup.py#block5",
      "phase": "04 · Match question phrases",
      "snapshot": "from contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\nfrom .catalog import Catalog, Definition, Ambiguity, tokens, load_catalog, validate_schema\n\n\ndef phrase_index(catalog: Catalog) -> dict[tuple[str, ...], Definition | Ambiguity]:\n    return {tokens(alias): entry\n            for entry in (*catalog.definitions, *catalog.ambiguities)\n            for alias in entry.aliases}\n\n\ndef match_phrases(catalog: Catalog, question: str) -> list[Definition | Ambiguity]:\n    words = tokens(question)\n    index = phrase_index(catalog)\n    max_width = max(map(len, index), default=0)\n    matches, seen = [], set()\n    position = 0\n    while position < len(words):\n        for width in range(min(max_width, len(words) - position), 0, -1):\n            entry = index.get(words[position:position + width])\n            if entry is not None:\n                if entry.id not in seen:\n                    matches.append(entry)\n                    seen.add(entry.id)\n                position += width\n                break\n        else:\n            position += 1\n    return matches\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Separate business definitions from ambiguity matches",
      "path": "src/business_glossary/lookup.py",
      "blockId": "src/business_glossary/lookup.py#block6",
      "phase": "04 · Match question phrases",
      "snapshot": "from contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\nfrom .catalog import Catalog, Definition, Ambiguity, tokens, load_catalog, validate_schema\n\n\ndef phrase_index(catalog: Catalog) -> dict[tuple[str, ...], Definition | Ambiguity]:\n    return {tokens(alias): entry\n            for entry in (*catalog.definitions, *catalog.ambiguities)\n            for alias in entry.aliases}\n\n\ndef match_phrases(catalog: Catalog, question: str) -> list[Definition | Ambiguity]:\n    words = tokens(question)\n    index = phrase_index(catalog)\n    max_width = max(map(len, index), default=0)\n    matches, seen = [], set()\n    position = 0\n    while position < len(words):\n        for width in range(min(max_width, len(words) - position), 0, -1):\n            entry = index.get(words[position:position + width])\n            if entry is not None:\n                if entry.id not in seen:\n                    matches.append(entry)\n                    seen.add(entry.id)\n                position += width\n                break\n        else:\n            position += 1\n    return matches\n\n\ndef lookup(catalog: Catalog, question: str, anchor: str) -> dict:\n    if not question.strip():\n        raise ValueError(\"Question must be nonempty.\")\n    entries = match_phrases(catalog, question)\n    definitions = [entry for entry in entries if isinstance(entry, Definition)]\n    ambiguities = [entry for entry in entries if isinstance(entry, Ambiguity)]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Choose a matched, clarify or unknown status",
      "path": "src/business_glossary/lookup.py",
      "blockId": "src/business_glossary/lookup.py#block7",
      "phase": "04 · Match question phrases",
      "snapshot": "from contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\nfrom .catalog import Catalog, Definition, Ambiguity, tokens, load_catalog, validate_schema\n\n\ndef phrase_index(catalog: Catalog) -> dict[tuple[str, ...], Definition | Ambiguity]:\n    return {tokens(alias): entry\n            for entry in (*catalog.definitions, *catalog.ambiguities)\n            for alias in entry.aliases}\n\n\ndef match_phrases(catalog: Catalog, question: str) -> list[Definition | Ambiguity]:\n    words = tokens(question)\n    index = phrase_index(catalog)\n    max_width = max(map(len, index), default=0)\n    matches, seen = [], set()\n    position = 0\n    while position < len(words):\n        for width in range(min(max_width, len(words) - position), 0, -1):\n            entry = index.get(words[position:position + width])\n            if entry is not None:\n                if entry.id not in seen:\n                    matches.append(entry)\n                    seen.add(entry.id)\n                position += width\n                break\n        else:\n            position += 1\n    return matches\n\n\ndef lookup(catalog: Catalog, question: str, anchor: str) -> dict:\n    if not question.strip():\n        raise ValueError(\"Question must be nonempty.\")\n    entries = match_phrases(catalog, question)\n    definitions = [entry for entry in entries if isinstance(entry, Definition)]\n    ambiguities = [entry for entry in entries if isinstance(entry, Ambiguity)]\n    if ambiguities:\n        status = \"clarify\"\n        message = \"Resolve the listed ambiguities before selecting a metric.\"\n    elif not any(entry.kind == \"metric\" for entry in definitions):\n        status = \"unknown\"\n        message = \"No supported metric phrase recognized; specify a defined metric.\"\n    else:\n        status = \"matched\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Return the recognized context without executing its formulas",
      "path": "src/business_glossary/lookup.py",
      "blockId": "src/business_glossary/lookup.py#block8",
      "phase": "04 · Match question phrases",
      "snapshot": "from contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\nfrom .catalog import Catalog, Definition, Ambiguity, tokens, load_catalog, validate_schema\n\n\ndef phrase_index(catalog: Catalog) -> dict[tuple[str, ...], Definition | Ambiguity]:\n    return {tokens(alias): entry\n            for entry in (*catalog.definitions, *catalog.ambiguities)\n            for alias in entry.aliases}\n\n\ndef match_phrases(catalog: Catalog, question: str) -> list[Definition | Ambiguity]:\n    words = tokens(question)\n    index = phrase_index(catalog)\n    max_width = max(map(len, index), default=0)\n    matches, seen = [], set()\n    position = 0\n    while position < len(words):\n        for width in range(min(max_width, len(words) - position), 0, -1):\n            entry = index.get(words[position:position + width])\n            if entry is not None:\n                if entry.id not in seen:\n                    matches.append(entry)\n                    seen.add(entry.id)\n                position += width\n                break\n        else:\n            position += 1\n    return matches\n\n\ndef lookup(catalog: Catalog, question: str, anchor: str) -> dict:\n    if not question.strip():\n        raise ValueError(\"Question must be nonempty.\")\n    entries = match_phrases(catalog, question)\n    definitions = [entry for entry in entries if isinstance(entry, Definition)]\n    ambiguities = [entry for entry in entries if isinstance(entry, Ambiguity)]\n    if ambiguities:\n        status = \"clarify\"\n        message = \"Resolve the listed ambiguities before selecting a metric.\"\n    elif not any(entry.kind == \"metric\" for entry in definitions):\n        status = \"unknown\"\n        message = \"No supported metric phrase recognized; specify a defined metric.\"\n    else:\n        status = \"matched\"\n        message = \"Recognized glossary context only; remaining intent is not validated.\"\n    return {\"schema_version\": catalog.schema_version, \"question\": question,\n            \"status\": status, \"latest_date\": anchor, \"message\": message,\n            \"matches\": [asdict(item) for item in definitions],\n            \"clarifications\": [asdict(item) for item in ambiguities]}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Attach the actual Chinook database date",
      "path": "src/business_glossary/lookup.py",
      "blockId": "src/business_glossary/lookup.py#block9",
      "phase": "04 · Match question phrases",
      "snapshot": "from contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\nfrom .catalog import Catalog, Definition, Ambiguity, tokens, load_catalog, validate_schema\n\n\ndef phrase_index(catalog: Catalog) -> dict[tuple[str, ...], Definition | Ambiguity]:\n    return {tokens(alias): entry\n            for entry in (*catalog.definitions, *catalog.ambiguities)\n            for alias in entry.aliases}\n\n\ndef match_phrases(catalog: Catalog, question: str) -> list[Definition | Ambiguity]:\n    words = tokens(question)\n    index = phrase_index(catalog)\n    max_width = max(map(len, index), default=0)\n    matches, seen = [], set()\n    position = 0\n    while position < len(words):\n        for width in range(min(max_width, len(words) - position), 0, -1):\n            entry = index.get(words[position:position + width])\n            if entry is not None:\n                if entry.id not in seen:\n                    matches.append(entry)\n                    seen.add(entry.id)\n                position += width\n                break\n        else:\n            position += 1\n    return matches\n\n\ndef lookup(catalog: Catalog, question: str, anchor: str) -> dict:\n    if not question.strip():\n        raise ValueError(\"Question must be nonempty.\")\n    entries = match_phrases(catalog, question)\n    definitions = [entry for entry in entries if isinstance(entry, Definition)]\n    ambiguities = [entry for entry in entries if isinstance(entry, Ambiguity)]\n    if ambiguities:\n        status = \"clarify\"\n        message = \"Resolve the listed ambiguities before selecting a metric.\"\n    elif not any(entry.kind == \"metric\" for entry in definitions):\n        status = \"unknown\"\n        message = \"No supported metric phrase recognized; specify a defined metric.\"\n    else:\n        status = \"matched\"\n        message = \"Recognized glossary context only; remaining intent is not validated.\"\n    return {\"schema_version\": catalog.schema_version, \"question\": question,\n            \"status\": status, \"latest_date\": anchor, \"message\": message,\n            \"matches\": [asdict(item) for item in definitions],\n            \"clarifications\": [asdict(item) for item in ambiguities]}\n\n\ndef lookup_database(db: Path, question: str) -> dict:\n    catalog = load_catalog()\n    validate_schema(catalog, db)\n    with closing(open_readonly(db)) as conn:\n        anchor = latest_date(conn)\n    return lookup(catalog, question, anchor)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/business_glossary/cli.py",
      "kind": "file",
      "title": "Create the installed command module",
      "path": "src/business_glossary/cli.py",
      "blockId": null,
      "phase": "05 · Expose the lookup CLI",
      "snapshot": "",
      "command": "touch src/business_glossary/cli.py",
      "output": "Expected: empty src/business_glossary/cli.py created."
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Import command-line and JSON utilities",
      "path": "src/business_glossary/cli.py",
      "blockId": "src/business_glossary/cli.py#block1",
      "phase": "05 · Expose the lookup CLI",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .lookup import lookup_database\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Accept a database path and business question",
      "path": "src/business_glossary/cli.py",
      "blockId": "src/business_glossary/cli.py#block2",
      "phase": "05 · Expose the lookup CLI",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .lookup import lookup_database\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve approved business glossary context.\")\n    parser.add_argument(\"db\", type=Path)\n    parser.add_argument(\"question\")\n    args = parser.parse_args()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Output structured context or a controlled error",
      "path": "src/business_glossary/cli.py",
      "blockId": "src/business_glossary/cli.py#block3",
      "phase": "05 · Expose the lookup CLI",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .lookup import lookup_database\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve approved business glossary context.\")\n    parser.add_argument(\"db\", type=Path)\n    parser.add_argument(\"question\")\n    args = parser.parse_args()\n    try:\n        result = lookup_database(args.db, args.question)\n        print(json.dumps(result, ensure_ascii=False))\n    except (OSError, ValueError, sqlite3.Error, yaml.YAMLError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:tests/test_glossary.py",
      "kind": "file",
      "title": "Create the glossary test module",
      "path": "tests/test_glossary.py",
      "blockId": null,
      "phase": "06 · Verify the glossary",
      "snapshot": "",
      "command": "touch tests/test_glossary.py",
      "output": "Expected: empty tests/test_glossary.py created."
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Import real database and gold benchmark interfaces",
      "path": "tests/test_glossary.py",
      "blockId": "tests/test_glossary.py#block1",
      "phase": "06 · Verify the glossary",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Import the glossary interfaces under test",
      "path": "tests/test_glossary.py",
      "blockId": "tests/test_glossary.py#block2",
      "phase": "06 · Verify the glossary",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "block",
      "title": "Initialize the actual official sample database once",
      "path": "tests/test_glossary.py",
      "blockId": "tests/test_glossary.py#block3",
      "phase": "06 · Verify the glossary",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:72",
      "kind": "block",
      "title": "Check the complete glossary and live schema",
      "path": "tests/test_glossary.py",
      "blockId": "tests/test_glossary.py#block4",
      "phase": "06 · Verify the glossary",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Confirm the expected revenue and country context",
      "path": "tests/test_glossary.py",
      "blockId": "tests/test_glossary.py#block5",
      "phase": "06 · Verify the glossary",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
      "kind": "block",
      "title": "Test overlapping phrases, capitalization and duplicates",
      "path": "tests/test_glossary.py",
      "blockId": "tests/test_glossary.py#block6",
      "phase": "06 · Verify the glossary",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:75",
      "kind": "block",
      "title": "Verify unknown and partial-context requests",
      "path": "tests/test_glossary.py",
      "blockId": "tests/test_glossary.py#block7",
      "phase": "06 · Verify the glossary",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "block",
      "title": "Verify explicit clarification across ambiguous questions",
      "path": "tests/test_glossary.py",
      "blockId": "tests/test_glossary.py#block8",
      "phase": "06 · Verify the glossary",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:77",
      "kind": "block",
      "title": "Verify the canonical active customer context and time window",
      "path": "tests/test_glossary.py",
      "blockId": "tests/test_glossary.py#block9",
      "phase": "06 · Verify the glossary",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n\n\ndef test_active_customer_context(db):\n    result = lookup_database(db, \"Active customers\")\n    assert result[\"status\"] == \"matched\"\n    item, = result[\"matches\"]\n    assert item[\"id\"] == \"active_customers\"\n    assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n    assert result[\"clarifications\"] == []\n    assert result[\"latest_date\"] == \"2025-12-22\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:78",
      "kind": "block",
      "title": "Execute trusted definitions in tests against gold reference rows",
      "path": "tests/test_glossary.py",
      "blockId": "tests/test_glossary.py#block10",
      "phase": "06 · Verify the glossary",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n\n\ndef test_active_customer_context(db):\n    result = lookup_database(db, \"Active customers\")\n    assert result[\"status\"] == \"matched\"\n    item, = result[\"matches\"]\n    assert item[\"id\"] == \"active_customers\"\n    assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n    assert result[\"clarifications\"] == []\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_revenue_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"revenue\")\n    sql = (f\"SELECT Customer.Country, {item.formula} AS amount FROM Customer \"\n           \"JOIN Invoice ON Customer.CustomerId = Invoice.CustomerId \"\n           \"JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId \"\n           \"GROUP BY Customer.Country ORDER BY amount DESC, Customer.Country LIMIT 5\")\n    with closing(open_readonly(db)) as conn:\n        assert conn.execute(sql).fetchall() == preview_case(db, \"J06\")[\"expected_rows\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:79",
      "kind": "block",
      "title": "Compare the active-customer formula and predicate with gold",
      "path": "tests/test_glossary.py",
      "blockId": "tests/test_glossary.py#block11",
      "phase": "06 · Verify the glossary",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n\n\ndef test_active_customer_context(db):\n    result = lookup_database(db, \"Active customers\")\n    assert result[\"status\"] == \"matched\"\n    item, = result[\"matches\"]\n    assert item[\"id\"] == \"active_customers\"\n    assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n    assert result[\"clarifications\"] == []\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_revenue_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"revenue\")\n    sql = (f\"SELECT Customer.Country, {item.formula} AS amount FROM Customer \"\n           \"JOIN Invoice ON Customer.CustomerId = Invoice.CustomerId \"\n           \"JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId \"\n           \"GROUP BY Customer.Country ORDER BY amount DESC, Customer.Country LIMIT 5\")\n    with closing(open_readonly(db)) as conn:\n        assert conn.execute(sql).fetchall() == preview_case(db, \"J06\")[\"expected_rows\"]\n\n\ndef test_active_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"active_customers\")\n    with closing(open_readonly(db)) as conn:\n        params = {\"latest_date\": latest_date(conn)}\n        row = conn.execute(f\"SELECT {item.formula} FROM Invoice WHERE {item.date_rule}\", params).fetchone()\n    gold = preview_case(db, \"T05\")[\"expected_rows\"]\n    assert row == next((count,) for period, count in gold if period == \"latest_12_months\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:80",
      "kind": "block",
      "title": "Reject duplicate normalized aliases across definitions",
      "path": "tests/test_glossary.py",
      "blockId": "tests/test_glossary.py#block12",
      "phase": "06 · Verify the glossary",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n\n\ndef test_active_customer_context(db):\n    result = lookup_database(db, \"Active customers\")\n    assert result[\"status\"] == \"matched\"\n    item, = result[\"matches\"]\n    assert item[\"id\"] == \"active_customers\"\n    assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n    assert result[\"clarifications\"] == []\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_revenue_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"revenue\")\n    sql = (f\"SELECT Customer.Country, {item.formula} AS amount FROM Customer \"\n           \"JOIN Invoice ON Customer.CustomerId = Invoice.CustomerId \"\n           \"JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId \"\n           \"GROUP BY Customer.Country ORDER BY amount DESC, Customer.Country LIMIT 5\")\n    with closing(open_readonly(db)) as conn:\n        assert conn.execute(sql).fetchall() == preview_case(db, \"J06\")[\"expected_rows\"]\n\n\ndef test_active_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"active_customers\")\n    with closing(open_readonly(db)) as conn:\n        params = {\"latest_date\": latest_date(conn)}\n        row = conn.execute(f\"SELECT {item.formula} FROM Invoice WHERE {item.date_rule}\", params).fetchone()\n    gold = preview_case(db, \"T05\")[\"expected_rows\"]\n    assert row == next((count,) for period, count in gold if period == \"latest_12_months\")\n\n\ndef test_conflicting_aliases():\n    catalog = load_catalog()\n    second = replace(catalog.definitions[1], aliases=(\"REVENUE\",))\n    changed = replace(catalog, definitions=(catalog.definitions[0], second, *catalog.definitions[2:]))\n    with pytest.raises(ValueError, match=\"duplicate normalized alias\"):\n        validate_catalog(changed)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:81",
      "kind": "block",
      "title": "Reject unresolved references in clarification options",
      "path": "tests/test_glossary.py",
      "blockId": "tests/test_glossary.py#block13",
      "phase": "06 · Verify the glossary",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n\n\ndef test_active_customer_context(db):\n    result = lookup_database(db, \"Active customers\")\n    assert result[\"status\"] == \"matched\"\n    item, = result[\"matches\"]\n    assert item[\"id\"] == \"active_customers\"\n    assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n    assert result[\"clarifications\"] == []\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_revenue_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"revenue\")\n    sql = (f\"SELECT Customer.Country, {item.formula} AS amount FROM Customer \"\n           \"JOIN Invoice ON Customer.CustomerId = Invoice.CustomerId \"\n           \"JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId \"\n           \"GROUP BY Customer.Country ORDER BY amount DESC, Customer.Country LIMIT 5\")\n    with closing(open_readonly(db)) as conn:\n        assert conn.execute(sql).fetchall() == preview_case(db, \"J06\")[\"expected_rows\"]\n\n\ndef test_active_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"active_customers\")\n    with closing(open_readonly(db)) as conn:\n        params = {\"latest_date\": latest_date(conn)}\n        row = conn.execute(f\"SELECT {item.formula} FROM Invoice WHERE {item.date_rule}\", params).fetchone()\n    gold = preview_case(db, \"T05\")[\"expected_rows\"]\n    assert row == next((count,) for period, count in gold if period == \"latest_12_months\")\n\n\ndef test_conflicting_aliases():\n    catalog = load_catalog()\n    second = replace(catalog.definitions[1], aliases=(\"REVENUE\",))\n    changed = replace(catalog, definitions=(catalog.definitions[0], second, *catalog.definitions[2:]))\n    with pytest.raises(ValueError, match=\"duplicate normalized alias\"):\n        validate_catalog(changed)\n\n\ndef test_invalid_ambiguity_option():\n    catalog = load_catalog()\n    bad = replace(catalog.ambiguities[0], options=(\"revenue\", \"profit\"))\n    changed = replace(catalog, ambiguities=(bad, *catalog.ambiguities[1:]))\n    with pytest.raises(ValueError, match=\"Invalid ambiguity options\"):\n        validate_catalog(changed)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:82",
      "kind": "block",
      "title": "Reject an invented schema dependency",
      "path": "tests/test_glossary.py",
      "blockId": "tests/test_glossary.py#block14",
      "phase": "06 · Verify the glossary",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n\n\ndef test_active_customer_context(db):\n    result = lookup_database(db, \"Active customers\")\n    assert result[\"status\"] == \"matched\"\n    item, = result[\"matches\"]\n    assert item[\"id\"] == \"active_customers\"\n    assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n    assert result[\"clarifications\"] == []\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_revenue_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"revenue\")\n    sql = (f\"SELECT Customer.Country, {item.formula} AS amount FROM Customer \"\n           \"JOIN Invoice ON Customer.CustomerId = Invoice.CustomerId \"\n           \"JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId \"\n           \"GROUP BY Customer.Country ORDER BY amount DESC, Customer.Country LIMIT 5\")\n    with closing(open_readonly(db)) as conn:\n        assert conn.execute(sql).fetchall() == preview_case(db, \"J06\")[\"expected_rows\"]\n\n\ndef test_active_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"active_customers\")\n    with closing(open_readonly(db)) as conn:\n        params = {\"latest_date\": latest_date(conn)}\n        row = conn.execute(f\"SELECT {item.formula} FROM Invoice WHERE {item.date_rule}\", params).fetchone()\n    gold = preview_case(db, \"T05\")[\"expected_rows\"]\n    assert row == next((count,) for period, count in gold if period == \"latest_12_months\")\n\n\ndef test_conflicting_aliases():\n    catalog = load_catalog()\n    second = replace(catalog.definitions[1], aliases=(\"REVENUE\",))\n    changed = replace(catalog, definitions=(catalog.definitions[0], second, *catalog.definitions[2:]))\n    with pytest.raises(ValueError, match=\"duplicate normalized alias\"):\n        validate_catalog(changed)\n\n\ndef test_invalid_ambiguity_option():\n    catalog = load_catalog()\n    bad = replace(catalog.ambiguities[0], options=(\"revenue\", \"profit\"))\n    changed = replace(catalog, ambiguities=(bad, *catalog.ambiguities[1:]))\n    with pytest.raises(ValueError, match=\"Invalid ambiguity options\"):\n        validate_catalog(changed)\n\n\ndef test_missing_schema_dependency(db):\n    catalog = load_catalog()\n    bad = replace(catalog.definitions[0], dependencies=(\"InvoiceLine.Invented\",))\n    changed = replace(catalog, definitions=(bad, *catalog.definitions[1:]))\n    with pytest.raises(ValueError, match=\"Unknown schema dependencies\"):\n        validate_schema(changed, db)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:83",
      "kind": "block",
      "title": "Verify malformed version and top-level fields",
      "path": "tests/test_glossary.py",
      "blockId": "tests/test_glossary.py#block15",
      "phase": "06 · Verify the glossary",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n\n\ndef test_active_customer_context(db):\n    result = lookup_database(db, \"Active customers\")\n    assert result[\"status\"] == \"matched\"\n    item, = result[\"matches\"]\n    assert item[\"id\"] == \"active_customers\"\n    assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n    assert result[\"clarifications\"] == []\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_revenue_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"revenue\")\n    sql = (f\"SELECT Customer.Country, {item.formula} AS amount FROM Customer \"\n           \"JOIN Invoice ON Customer.CustomerId = Invoice.CustomerId \"\n           \"JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId \"\n           \"GROUP BY Customer.Country ORDER BY amount DESC, Customer.Country LIMIT 5\")\n    with closing(open_readonly(db)) as conn:\n        assert conn.execute(sql).fetchall() == preview_case(db, \"J06\")[\"expected_rows\"]\n\n\ndef test_active_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"active_customers\")\n    with closing(open_readonly(db)) as conn:\n        params = {\"latest_date\": latest_date(conn)}\n        row = conn.execute(f\"SELECT {item.formula} FROM Invoice WHERE {item.date_rule}\", params).fetchone()\n    gold = preview_case(db, \"T05\")[\"expected_rows\"]\n    assert row == next((count,) for period, count in gold if period == \"latest_12_months\")\n\n\ndef test_conflicting_aliases():\n    catalog = load_catalog()\n    second = replace(catalog.definitions[1], aliases=(\"REVENUE\",))\n    changed = replace(catalog, definitions=(catalog.definitions[0], second, *catalog.definitions[2:]))\n    with pytest.raises(ValueError, match=\"duplicate normalized alias\"):\n        validate_catalog(changed)\n\n\ndef test_invalid_ambiguity_option():\n    catalog = load_catalog()\n    bad = replace(catalog.ambiguities[0], options=(\"revenue\", \"profit\"))\n    changed = replace(catalog, ambiguities=(bad, *catalog.ambiguities[1:]))\n    with pytest.raises(ValueError, match=\"Invalid ambiguity options\"):\n        validate_catalog(changed)\n\n\ndef test_missing_schema_dependency(db):\n    catalog = load_catalog()\n    bad = replace(catalog.definitions[0], dependencies=(\"InvoiceLine.Invented\",))\n    changed = replace(catalog, definitions=(bad, *catalog.definitions[1:]))\n    with pytest.raises(ValueError, match=\"Unknown schema dependencies\"):\n        validate_schema(changed, db)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"schema_version: 2\\ndefinitions: []\\nambiguities: []\", \"[]\"])\ndef test_invalid_yaml_shape(text):\n    with pytest.raises(ValueError):\n        parse_catalog(text)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:84",
      "kind": "block",
      "title": "Prove the latest date is derived, not hardcoded",
      "path": "tests/test_glossary.py",
      "blockId": "tests/test_glossary.py#block16",
      "phase": "06 · Verify the glossary",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n\n\ndef test_active_customer_context(db):\n    result = lookup_database(db, \"Active customers\")\n    assert result[\"status\"] == \"matched\"\n    item, = result[\"matches\"]\n    assert item[\"id\"] == \"active_customers\"\n    assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n    assert result[\"clarifications\"] == []\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_revenue_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"revenue\")\n    sql = (f\"SELECT Customer.Country, {item.formula} AS amount FROM Customer \"\n           \"JOIN Invoice ON Customer.CustomerId = Invoice.CustomerId \"\n           \"JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId \"\n           \"GROUP BY Customer.Country ORDER BY amount DESC, Customer.Country LIMIT 5\")\n    with closing(open_readonly(db)) as conn:\n        assert conn.execute(sql).fetchall() == preview_case(db, \"J06\")[\"expected_rows\"]\n\n\ndef test_active_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"active_customers\")\n    with closing(open_readonly(db)) as conn:\n        params = {\"latest_date\": latest_date(conn)}\n        row = conn.execute(f\"SELECT {item.formula} FROM Invoice WHERE {item.date_rule}\", params).fetchone()\n    gold = preview_case(db, \"T05\")[\"expected_rows\"]\n    assert row == next((count,) for period, count in gold if period == \"latest_12_months\")\n\n\ndef test_conflicting_aliases():\n    catalog = load_catalog()\n    second = replace(catalog.definitions[1], aliases=(\"REVENUE\",))\n    changed = replace(catalog, definitions=(catalog.definitions[0], second, *catalog.definitions[2:]))\n    with pytest.raises(ValueError, match=\"duplicate normalized alias\"):\n        validate_catalog(changed)\n\n\ndef test_invalid_ambiguity_option():\n    catalog = load_catalog()\n    bad = replace(catalog.ambiguities[0], options=(\"revenue\", \"profit\"))\n    changed = replace(catalog, ambiguities=(bad, *catalog.ambiguities[1:]))\n    with pytest.raises(ValueError, match=\"Invalid ambiguity options\"):\n        validate_catalog(changed)\n\n\ndef test_missing_schema_dependency(db):\n    catalog = load_catalog()\n    bad = replace(catalog.definitions[0], dependencies=(\"InvoiceLine.Invented\",))\n    changed = replace(catalog, definitions=(bad, *catalog.definitions[1:]))\n    with pytest.raises(ValueError, match=\"Unknown schema dependencies\"):\n        validate_schema(changed, db)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"schema_version: 2\\ndefinitions: []\\nambiguities: []\", \"[]\"])\ndef test_invalid_yaml_shape(text):\n    with pytest.raises(ValueError):\n        parse_catalog(text)\n\n\ndef test_anchor_tracks_database(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-02-03' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert lookup_database(path, \"active customers\")[\"latest_date\"] == \"2030-02-03\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:85",
      "kind": "block",
      "title": "Check that lookup itself leaves the database untouched",
      "path": "tests/test_glossary.py",
      "blockId": "tests/test_glossary.py#block17",
      "phase": "06 · Verify the glossary",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n\n\ndef test_active_customer_context(db):\n    result = lookup_database(db, \"Active customers\")\n    assert result[\"status\"] == \"matched\"\n    item, = result[\"matches\"]\n    assert item[\"id\"] == \"active_customers\"\n    assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n    assert result[\"clarifications\"] == []\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_revenue_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"revenue\")\n    sql = (f\"SELECT Customer.Country, {item.formula} AS amount FROM Customer \"\n           \"JOIN Invoice ON Customer.CustomerId = Invoice.CustomerId \"\n           \"JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId \"\n           \"GROUP BY Customer.Country ORDER BY amount DESC, Customer.Country LIMIT 5\")\n    with closing(open_readonly(db)) as conn:\n        assert conn.execute(sql).fetchall() == preview_case(db, \"J06\")[\"expected_rows\"]\n\n\ndef test_active_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"active_customers\")\n    with closing(open_readonly(db)) as conn:\n        params = {\"latest_date\": latest_date(conn)}\n        row = conn.execute(f\"SELECT {item.formula} FROM Invoice WHERE {item.date_rule}\", params).fetchone()\n    gold = preview_case(db, \"T05\")[\"expected_rows\"]\n    assert row == next((count,) for period, count in gold if period == \"latest_12_months\")\n\n\ndef test_conflicting_aliases():\n    catalog = load_catalog()\n    second = replace(catalog.definitions[1], aliases=(\"REVENUE\",))\n    changed = replace(catalog, definitions=(catalog.definitions[0], second, *catalog.definitions[2:]))\n    with pytest.raises(ValueError, match=\"duplicate normalized alias\"):\n        validate_catalog(changed)\n\n\ndef test_invalid_ambiguity_option():\n    catalog = load_catalog()\n    bad = replace(catalog.ambiguities[0], options=(\"revenue\", \"profit\"))\n    changed = replace(catalog, ambiguities=(bad, *catalog.ambiguities[1:]))\n    with pytest.raises(ValueError, match=\"Invalid ambiguity options\"):\n        validate_catalog(changed)\n\n\ndef test_missing_schema_dependency(db):\n    catalog = load_catalog()\n    bad = replace(catalog.definitions[0], dependencies=(\"InvoiceLine.Invented\",))\n    changed = replace(catalog, definitions=(bad, *catalog.definitions[1:]))\n    with pytest.raises(ValueError, match=\"Unknown schema dependencies\"):\n        validate_schema(changed, db)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"schema_version: 2\\ndefinitions: []\\nambiguities: []\", \"[]\"])\ndef test_invalid_yaml_shape(text):\n    with pytest.raises(ValueError):\n        parse_catalog(text)\n\n\ndef test_anchor_tracks_database(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-02-03' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert lookup_database(path, \"active customers\")[\"latest_date\"] == \"2030-02-03\"\n\n\ndef test_read_only_and_unchanged(db):\n    before = db.read_bytes()\n    for question in (\"revenue\", \"sales\", \"profit\"):\n        lookup_database(db, question)\n    with closing(open_readonly(db)) as conn, pytest.raises(sqlite3.OperationalError):\n        conn.execute(\"DELETE FROM Invoice\")\n    assert db.read_bytes() == before\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:86",
      "kind": "block",
      "title": "Reject a missing database without creating one",
      "path": "tests/test_glossary.py",
      "blockId": "tests/test_glossary.py#block18",
      "phase": "06 · Verify the glossary",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n\n\ndef test_active_customer_context(db):\n    result = lookup_database(db, \"Active customers\")\n    assert result[\"status\"] == \"matched\"\n    item, = result[\"matches\"]\n    assert item[\"id\"] == \"active_customers\"\n    assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n    assert result[\"clarifications\"] == []\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_revenue_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"revenue\")\n    sql = (f\"SELECT Customer.Country, {item.formula} AS amount FROM Customer \"\n           \"JOIN Invoice ON Customer.CustomerId = Invoice.CustomerId \"\n           \"JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId \"\n           \"GROUP BY Customer.Country ORDER BY amount DESC, Customer.Country LIMIT 5\")\n    with closing(open_readonly(db)) as conn:\n        assert conn.execute(sql).fetchall() == preview_case(db, \"J06\")[\"expected_rows\"]\n\n\ndef test_active_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"active_customers\")\n    with closing(open_readonly(db)) as conn:\n        params = {\"latest_date\": latest_date(conn)}\n        row = conn.execute(f\"SELECT {item.formula} FROM Invoice WHERE {item.date_rule}\", params).fetchone()\n    gold = preview_case(db, \"T05\")[\"expected_rows\"]\n    assert row == next((count,) for period, count in gold if period == \"latest_12_months\")\n\n\ndef test_conflicting_aliases():\n    catalog = load_catalog()\n    second = replace(catalog.definitions[1], aliases=(\"REVENUE\",))\n    changed = replace(catalog, definitions=(catalog.definitions[0], second, *catalog.definitions[2:]))\n    with pytest.raises(ValueError, match=\"duplicate normalized alias\"):\n        validate_catalog(changed)\n\n\ndef test_invalid_ambiguity_option():\n    catalog = load_catalog()\n    bad = replace(catalog.ambiguities[0], options=(\"revenue\", \"profit\"))\n    changed = replace(catalog, ambiguities=(bad, *catalog.ambiguities[1:]))\n    with pytest.raises(ValueError, match=\"Invalid ambiguity options\"):\n        validate_catalog(changed)\n\n\ndef test_missing_schema_dependency(db):\n    catalog = load_catalog()\n    bad = replace(catalog.definitions[0], dependencies=(\"InvoiceLine.Invented\",))\n    changed = replace(catalog, definitions=(bad, *catalog.definitions[1:]))\n    with pytest.raises(ValueError, match=\"Unknown schema dependencies\"):\n        validate_schema(changed, db)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"schema_version: 2\\ndefinitions: []\\nambiguities: []\", \"[]\"])\ndef test_invalid_yaml_shape(text):\n    with pytest.raises(ValueError):\n        parse_catalog(text)\n\n\ndef test_anchor_tracks_database(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-02-03' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert lookup_database(path, \"active customers\")[\"latest_date\"] == \"2030-02-03\"\n\n\ndef test_read_only_and_unchanged(db):\n    before = db.read_bytes()\n    for question in (\"revenue\", \"sales\", \"profit\"):\n        lookup_database(db, question)\n    with closing(open_readonly(db)) as conn, pytest.raises(sqlite3.OperationalError):\n        conn.execute(\"DELETE FROM Invoice\")\n    assert db.read_bytes() == before\n\n\ndef test_missing_database(tmp_path):\n    path = tmp_path / \"missing.db\"\n    with pytest.raises(sqlite3.OperationalError):\n        lookup_database(path, \"revenue\")\n    assert not path.exists()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:87",
      "kind": "block",
      "title": "Reject empty questions before matching",
      "path": "tests/test_glossary.py",
      "blockId": "tests/test_glossary.py#block19",
      "phase": "06 · Verify the glossary",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\n\nimport pytest\nfrom chinook_gold.database import initialize, latest_date\nfrom chinook_gold.gold import preview_case\nfrom store_sql.database import open_readonly\nfrom business_glossary.catalog import load_catalog, parse_catalog, validate_schema, validate_catalog\nfrom business_glossary.lookup import lookup, lookup_database\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_catalog_and_live_schema(db):\n    catalog = load_catalog()\n    assert len(catalog.definitions) == 11\n    assert sum(item.kind == \"metric\" for item in catalog.definitions) == 8\n    assert len(catalog.ambiguities) == 3\n    validate_schema(catalog, db)\n\n\ndef test_revenue_by_country(db):\n    result = lookup_database(db, \"Revenue by country\")\n    assert result[\"status\"] == \"matched\"\n    revenue, country = result[\"matches\"]\n    assert (revenue[\"id\"], country[\"id\"]) == (\"revenue\", \"customer_country\")\n    assert revenue[\"formula\"] == \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    assert country[\"formula\"] == \"Customer.Country\"\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_longest_and_deduplication(db):\n    result = lookup_database(db, \"TRACKS SOLD by billing-country; revenue and line revenue\")\n    assert [item[\"id\"] for item in result[\"matches\"]] == [\n        \"tracks_sold\", \"billing_country\", \"revenue\"]\n\n\n@pytest.mark.parametrize(\"question,matched\", [\n    (\"profit\", []), (\"profit by country\", [\"customer_country\"]),\n    (\"countries countryside\", []), (\"country\", [\"customer_country\"])])\ndef test_unknown(db, question, matched):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"unknown\"\n    assert [item[\"id\"] for item in result[\"matches\"]] == matched\n\n\n@pytest.mark.parametrize(\"question,expected\", [\n    (\"sales by country\", \"sales\"), (\"number of customers\", \"customers\"),\n    (\"best customers\", \"best_customers\")])\ndef test_ambiguous(db, question, expected):\n    result = lookup_database(db, question)\n    assert result[\"status\"] == \"clarify\"\n    assert result[\"clarifications\"][0][\"id\"] == expected\n    assert all(item[\"kind\"] == \"dimension\" for item in result[\"matches\"])\n\n\ndef test_active_customer_context(db):\n    result = lookup_database(db, \"Active customers\")\n    assert result[\"status\"] == \"matched\"\n    item, = result[\"matches\"]\n    assert item[\"id\"] == \"active_customers\"\n    assert item[\"date_rule\"] == \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"\n    assert result[\"clarifications\"] == []\n    assert result[\"latest_date\"] == \"2025-12-22\"\n\n\ndef test_revenue_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"revenue\")\n    sql = (f\"SELECT Customer.Country, {item.formula} AS amount FROM Customer \"\n           \"JOIN Invoice ON Customer.CustomerId = Invoice.CustomerId \"\n           \"JOIN InvoiceLine ON Invoice.InvoiceId = InvoiceLine.InvoiceId \"\n           \"GROUP BY Customer.Country ORDER BY amount DESC, Customer.Country LIMIT 5\")\n    with closing(open_readonly(db)) as conn:\n        assert conn.execute(sql).fetchall() == preview_case(db, \"J06\")[\"expected_rows\"]\n\n\ndef test_active_formula_agrees_with_gold(db):\n    item = next(d for d in load_catalog().definitions if d.id == \"active_customers\")\n    with closing(open_readonly(db)) as conn:\n        params = {\"latest_date\": latest_date(conn)}\n        row = conn.execute(f\"SELECT {item.formula} FROM Invoice WHERE {item.date_rule}\", params).fetchone()\n    gold = preview_case(db, \"T05\")[\"expected_rows\"]\n    assert row == next((count,) for period, count in gold if period == \"latest_12_months\")\n\n\ndef test_conflicting_aliases():\n    catalog = load_catalog()\n    second = replace(catalog.definitions[1], aliases=(\"REVENUE\",))\n    changed = replace(catalog, definitions=(catalog.definitions[0], second, *catalog.definitions[2:]))\n    with pytest.raises(ValueError, match=\"duplicate normalized alias\"):\n        validate_catalog(changed)\n\n\ndef test_invalid_ambiguity_option():\n    catalog = load_catalog()\n    bad = replace(catalog.ambiguities[0], options=(\"revenue\", \"profit\"))\n    changed = replace(catalog, ambiguities=(bad, *catalog.ambiguities[1:]))\n    with pytest.raises(ValueError, match=\"Invalid ambiguity options\"):\n        validate_catalog(changed)\n\n\ndef test_missing_schema_dependency(db):\n    catalog = load_catalog()\n    bad = replace(catalog.definitions[0], dependencies=(\"InvoiceLine.Invented\",))\n    changed = replace(catalog, definitions=(bad, *catalog.definitions[1:]))\n    with pytest.raises(ValueError, match=\"Unknown schema dependencies\"):\n        validate_schema(changed, db)\n\n\n@pytest.mark.parametrize(\"text\", [\n    \"schema_version: 2\\ndefinitions: []\\nambiguities: []\", \"[]\"])\ndef test_invalid_yaml_shape(text):\n    with pytest.raises(ValueError):\n        parse_catalog(text)\n\n\ndef test_anchor_tracks_database(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-02-03' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert lookup_database(path, \"active customers\")[\"latest_date\"] == \"2030-02-03\"\n\n\ndef test_read_only_and_unchanged(db):\n    before = db.read_bytes()\n    for question in (\"revenue\", \"sales\", \"profit\"):\n        lookup_database(db, question)\n    with closing(open_readonly(db)) as conn, pytest.raises(sqlite3.OperationalError):\n        conn.execute(\"DELETE FROM Invoice\")\n    assert db.read_bytes() == before\n\n\ndef test_missing_database(tmp_path):\n    path = tmp_path / \"missing.db\"\n    with pytest.raises(sqlite3.OperationalError):\n        lookup_database(path, \"revenue\")\n    assert not path.exists()\n\n\ndef test_blank_question():\n    with pytest.raises(ValueError, match=\"nonempty\"):\n        lookup(load_catalog(), \"   \", \"2025-12-22\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:88",
      "kind": "setup",
      "title": "Inspect the application layout",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the glossary",
      "snapshot": null,
      "command": "ls",
      "output": "Expected: pyproject.toml  src  tests  uv.lock (after locking)."
    },
    {
      "id": "step:89",
      "kind": "setup",
      "title": "Inspect the new package metadata",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the glossary",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"business-glossary\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"chinook-gold==0.1.0\", \"store-sql==0.1.0\", \"PyYAML==6.0.2\"]\n\n[tool.uv.sources]\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\n\n[project.scripts]\nmetric-lookup = \"business_glossary.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.setuptools.package-data]\nbusiness_glossary = [\"glossary.yaml\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]"
    },
    {
      "id": "step:90",
      "kind": "setup",
      "title": "Inspect the first glossary entry",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the glossary",
      "snapshot": null,
      "command": "head -n 9 src/business_glossary/glossary.yaml",
      "output": "schema_version: 1\ndefinitions:\n  - id: revenue\n    kind: metric\n    aliases: [\"revenue\", \"line revenue\"]\n    description: \"Line revenue in integer cents, not billed invoice totals.\"\n    formula: \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\"\n    dependencies: [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"]\n    date_rule: \"All available data unless the user supplies an explicit period.\""
    },
    {
      "id": "step:91",
      "kind": "setup",
      "title": "Find authored Python and YAML files",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the glossary",
      "snapshot": null,
      "command": "find src tests -type f \\( -name '*.py' -o -name '*.yaml' \\) | sort",
      "output": "Expected:\nsrc/business_glossary/__init__.py\nsrc/business_glossary/catalog.py\nsrc/business_glossary/cli.py\nsrc/business_glossary/glossary.yaml\nsrc/business_glossary/lookup.py\ntests/test_glossary.py"
    },
    {
      "id": "step:92",
      "kind": "setup",
      "title": "Lock the direct and reused dependencies",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the glossary",
      "snapshot": null,
      "command": "uv lock --python 3.12",
      "output": "Expected: uv.lock records the pinned PyYAML version and both local path dependencies."
    },
    {
      "id": "step:93",
      "kind": "setup",
      "title": "Install the locked glossary environment",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the glossary",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: installed business-glossary, chinook-gold, store-sql, PyYAML and pytest in .venv."
    },
    {
      "id": "step:94",
      "kind": "command",
      "title": "Initialize the real prior Chinook fixture",
      "path": "src/business_glossary/cli.py",
      "blockId": "src/business_glossary/cli.py#block3",
      "phase": "06 · Verify the glossary",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .lookup import lookup_database\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve approved business glossary context.\")\n    parser.add_argument(\"db\", type=Path)\n    parser.add_argument(\"question\")\n    args = parser.parse_args()\n    try:\n        result = lookup_database(args.db, args.question)\n        print(json.dumps(result, ensure_ascii=False))\n    except (OSError, ValueError, sqlite3.Error, yaml.YAMLError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": "uv run --locked chinook-gold init chinook.db",
      "output": "Verified stdout:\n{\"created\": true, \"tables\": 11}\nExit 0."
    },
    {
      "id": "step:95",
      "kind": "command",
      "title": "Retrieve revenue and registered customer country",
      "path": "src/business_glossary/cli.py",
      "blockId": "src/business_glossary/cli.py#block3",
      "phase": "06 · Verify the glossary",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .lookup import lookup_database\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve approved business glossary context.\")\n    parser.add_argument(\"db\", type=Path)\n    parser.add_argument(\"question\")\n    args = parser.parse_args()\n    try:\n        result = lookup_database(args.db, args.question)\n        print(json.dumps(result, ensure_ascii=False))\n    except (OSError, ValueError, sqlite3.Error, yaml.YAMLError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": "uv run --locked metric-lookup chinook.db 'Revenue by country'",
      "output": "Verified stdout:\n{\"schema_version\": 1, \"question\": \"Revenue by country\", \"status\": \"matched\", \"latest_date\": \"2025-12-22\", \"message\": \"Recognized glossary context only; remaining intent is not validated.\", \"matches\": [{\"id\": \"revenue\", \"kind\": \"metric\", \"aliases\": [\"revenue\", \"line revenue\"], \"description\": \"Line revenue in integer cents, not billed invoice totals.\", \"formula\": \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\", \"dependencies\": [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"], \"date_rule\": \"All available data unless the user supplies an explicit period.\"}, {\"id\": \"customer_country\", \"kind\": \"dimension\", \"aliases\": [\"country\", \"customer country\", \"customer countries\"], \"description\": \"Customer's registered country; not the invoice billing address.\", \"formula\": \"Customer.Country\", \"dependencies\": [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"], \"date_rule\": \"Use the stored customer country; no date filter by itself.\"}], \"clarifications\": []}\nExit 0."
    },
    {
      "id": "step:96",
      "kind": "command",
      "title": "Distinguish billing country from customer country",
      "path": "src/business_glossary/cli.py",
      "blockId": "src/business_glossary/cli.py#block3",
      "phase": "06 · Verify the glossary",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .lookup import lookup_database\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve approved business glossary context.\")\n    parser.add_argument(\"db\", type=Path)\n    parser.add_argument(\"question\")\n    args = parser.parse_args()\n    try:\n        result = lookup_database(args.db, args.question)\n        print(json.dumps(result, ensure_ascii=False))\n    except (OSError, ValueError, sqlite3.Error, yaml.YAMLError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": "uv run --locked metric-lookup chinook.db 'TRACKS SOLD by billing-country'",
      "output": "Verified stdout:\n{\"schema_version\": 1, \"question\": \"TRACKS SOLD by billing-country\", \"status\": \"matched\", \"latest_date\": \"2025-12-22\", \"message\": \"Recognized glossary context only; remaining intent is not validated.\", \"matches\": [{\"id\": \"tracks_sold\", \"kind\": \"metric\", \"aliases\": [\"tracks sold\", \"units sold\", \"quantity sold\"], \"description\": \"Total track units purchased on invoice lines.\", \"formula\": \"SUM(InvoiceLine.Quantity)\", \"dependencies\": [\"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"], \"date_rule\": \"All available data unless the user supplies an explicit period.\"}, {\"id\": \"billing_country\", \"kind\": \"dimension\", \"aliases\": [\"billing country\", \"billing countries\"], \"description\": \"Country on the invoice billing address, distinct from registered customer country.\", \"formula\": \"Invoice.BillingCountry\", \"dependencies\": [\"Invoice.BillingCountry\", \"Invoice.InvoiceId\"], \"date_rule\": \"Use billing country recorded on the invoice.\"}], \"clarifications\": []}\nExit 0."
    },
    {
      "id": "step:97",
      "kind": "command",
      "title": "Retrieve active customers and the database date",
      "path": "src/business_glossary/cli.py",
      "blockId": "src/business_glossary/cli.py#block3",
      "phase": "06 · Verify the glossary",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .lookup import lookup_database\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve approved business glossary context.\")\n    parser.add_argument(\"db\", type=Path)\n    parser.add_argument(\"question\")\n    args = parser.parse_args()\n    try:\n        result = lookup_database(args.db, args.question)\n        print(json.dumps(result, ensure_ascii=False))\n    except (OSError, ValueError, sqlite3.Error, yaml.YAMLError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": "uv run --locked metric-lookup chinook.db 'Active customers'",
      "output": "Verified stdout:\n{\"schema_version\": 1, \"question\": \"Active customers\", \"status\": \"matched\", \"latest_date\": \"2025-12-22\", \"message\": \"Recognized glossary context only; remaining intent is not validated.\", \"matches\": [{\"id\": \"active_customers\", \"kind\": \"metric\", \"aliases\": [\"active customers\", \"active customer count\"], \"description\": \"Distinct customers with an invoice in the trailing 12 dataset months.\", \"formula\": \"COUNT(DISTINCT Invoice.CustomerId)\", \"dependencies\": [\"Invoice.CustomerId\", \"Invoice.InvoiceDate\"], \"date_rule\": \"date(Invoice.InvoiceDate) > date(:latest_date, '-12 months') AND date(Invoice.InvoiceDate) <= date(:latest_date)\"}], \"clarifications\": []}\nExit 0."
    },
    {
      "id": "step:98",
      "kind": "command",
      "title": "Request clarification for ambiguous sales",
      "path": "src/business_glossary/cli.py",
      "blockId": "src/business_glossary/cli.py#block3",
      "phase": "06 · Verify the glossary",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .lookup import lookup_database\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve approved business glossary context.\")\n    parser.add_argument(\"db\", type=Path)\n    parser.add_argument(\"question\")\n    args = parser.parse_args()\n    try:\n        result = lookup_database(args.db, args.question)\n        print(json.dumps(result, ensure_ascii=False))\n    except (OSError, ValueError, sqlite3.Error, yaml.YAMLError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": "uv run --locked metric-lookup chinook.db 'Sales by country'",
      "output": "Verified stdout:\n{\"schema_version\": 1, \"question\": \"Sales by country\", \"status\": \"clarify\", \"latest_date\": \"2025-12-22\", \"message\": \"Resolve the listed ambiguities before selecting a metric.\", \"matches\": [{\"id\": \"customer_country\", \"kind\": \"dimension\", \"aliases\": [\"country\", \"customer country\", \"customer countries\"], \"description\": \"Customer's registered country; not the invoice billing address.\", \"formula\": \"Customer.Country\", \"dependencies\": [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"], \"date_rule\": \"Use the stored customer country; no date filter by itself.\"}], \"clarifications\": [{\"id\": \"sales\", \"aliases\": [\"sales\", \"total sales\"], \"options\": [\"revenue\", \"tracks_sold\", \"invoice_count\"], \"question\": \"Do you mean line revenue, units sold, or number of invoices?\"}]}\nExit 0."
    },
    {
      "id": "step:99",
      "kind": "command",
      "title": "Preserve partial context for an unknown metric",
      "path": "src/business_glossary/cli.py",
      "blockId": "src/business_glossary/cli.py#block3",
      "phase": "06 · Verify the glossary",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .lookup import lookup_database\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve approved business glossary context.\")\n    parser.add_argument(\"db\", type=Path)\n    parser.add_argument(\"question\")\n    args = parser.parse_args()\n    try:\n        result = lookup_database(args.db, args.question)\n        print(json.dumps(result, ensure_ascii=False))\n    except (OSError, ValueError, sqlite3.Error, yaml.YAMLError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": "uv run --locked metric-lookup chinook.db 'Profit by country'",
      "output": "Verified stdout:\n{\"schema_version\": 1, \"question\": \"Profit by country\", \"status\": \"unknown\", \"latest_date\": \"2025-12-22\", \"message\": \"No supported metric phrase recognized; specify a defined metric.\", \"matches\": [{\"id\": \"customer_country\", \"kind\": \"dimension\", \"aliases\": [\"country\", \"customer country\", \"customer countries\"], \"description\": \"Customer's registered country; not the invoice billing address.\", \"formula\": \"Customer.Country\", \"dependencies\": [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"], \"date_rule\": \"Use the stored customer country; no date filter by itself.\"}], \"clarifications\": []}\nExit 0."
    },
    {
      "id": "step:100",
      "kind": "command",
      "title": "Retrieve multiple recognized metrics exactly once",
      "path": "src/business_glossary/cli.py",
      "blockId": "src/business_glossary/cli.py#block3",
      "phase": "06 · Verify the glossary",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .lookup import lookup_database\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve approved business glossary context.\")\n    parser.add_argument(\"db\", type=Path)\n    parser.add_argument(\"question\")\n    args = parser.parse_args()\n    try:\n        result = lookup_database(args.db, args.question)\n        print(json.dumps(result, ensure_ascii=False))\n    except (OSError, ValueError, sqlite3.Error, yaml.YAMLError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": "uv run --locked metric-lookup chinook.db 'Revenue and line revenue and order count'",
      "output": "Verified stdout:\n{\"schema_version\": 1, \"question\": \"Revenue and line revenue and order count\", \"status\": \"matched\", \"latest_date\": \"2025-12-22\", \"message\": \"Recognized glossary context only; remaining intent is not validated.\", \"matches\": [{\"id\": \"revenue\", \"kind\": \"metric\", \"aliases\": [\"revenue\", \"line revenue\"], \"description\": \"Line revenue in integer cents, not billed invoice totals.\", \"formula\": \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\", \"dependencies\": [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"], \"date_rule\": \"All available data unless the user supplies an explicit period.\"}, {\"id\": \"invoice_count\", \"kind\": \"metric\", \"aliases\": [\"invoice count\", \"invoices\", \"order count\", \"orders\"], \"description\": \"Number of distinct invoices; invoices represent orders in this fixture.\", \"formula\": \"COUNT(DISTINCT Invoice.InvoiceId)\", \"dependencies\": [\"Invoice.InvoiceId\"], \"date_rule\": \"All available data unless the user supplies an explicit period.\"}], \"clarifications\": []}\nExit 0."
    },
    {
      "id": "step:101",
      "kind": "command",
      "title": "Reject a missing database path",
      "path": "src/business_glossary/cli.py",
      "blockId": "src/business_glossary/cli.py#block3",
      "phase": "06 · Verify the glossary",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .lookup import lookup_database\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Retrieve approved business glossary context.\")\n    parser.add_argument(\"db\", type=Path)\n    parser.add_argument(\"question\")\n    args = parser.parse_args()\n    try:\n        result = lookup_database(args.db, args.question)\n        print(json.dumps(result, ensure_ascii=False))\n    except (OSError, ValueError, sqlite3.Error, yaml.YAMLError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": "uv run --locked metric-lookup missing.db revenue",
      "output": "Verified stderr:\nError: unable to open database file\nExit 1."
    },
    {
      "id": "step:102",
      "kind": "setup",
      "title": "Run the actual glossary tests",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the glossary",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "Verified: 22 passed."
    },
    {
      "id": "step:103",
      "kind": "result",
      "title": "Your finished business glossary",
      "path": null,
      "blockId": null,
      "phase": "07 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:104",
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
      "from": "pyproject.toml#block2",
      "to": "pyproject.toml#block3",
      "evidence": "The prior packages resolve from actual local paths."
    },
    {
      "from": "pyproject.toml#block4",
      "to": "src/business_glossary/catalog.py#block18",
      "evidence": "The packaged glossary resource is loaded through importlib.resources."
    },
    {
      "from": "src/business_glossary/catalog.py#block18",
      "to": "src/business_glossary/catalog.py#block16",
      "evidence": "Uses parse_catalog to load and validate the authoritative file."
    },
    {
      "from": "src/business_glossary/catalog.py#block16",
      "to": "src/business_glossary/glossary.yaml#block1",
      "evidence": "Supports the declared glossary format version."
    },
    {
      "from": "src/business_glossary/catalog.py#block17",
      "to": "src/business_glossary/catalog.py#block10",
      "evidence": "Parses every definition mapping."
    },
    {
      "from": "src/business_glossary/catalog.py#block17",
      "to": "src/business_glossary/catalog.py#block13",
      "evidence": "Parses every clarification mapping."
    },
    {
      "from": "src/business_glossary/catalog.py#block17",
      "to": "src/business_glossary/catalog.py#block14",
      "evidence": "Validates shared record IDs and references."
    },
    {
      "from": "src/business_glossary/catalog.py#block14",
      "to": "src/business_glossary/catalog.py#block2",
      "evidence": "Checks canonical definition IDs and metric kinds."
    },
    {
      "from": "src/business_glossary/catalog.py#block15",
      "to": "src/business_glossary/catalog.py#block6",
      "evidence": "Normalizes aliases using the shared tokenizer."
    },
    {
      "from": "src/business_glossary/catalog.py#block12",
      "to": "src/business_glossary/catalog.py#block2",
      "evidence": "Constructs the typed business definition."
    },
    {
      "from": "src/business_glossary/catalog.py#block10",
      "to": "src/business_glossary/catalog.py#block7",
      "evidence": "Checks required field names."
    },
    {
      "from": "src/business_glossary/catalog.py#block11",
      "to": "src/business_glossary/catalog.py#block9",
      "evidence": "Validates the dependency sequence."
    },
    {
      "from": "src/business_glossary/catalog.py#block19",
      "to": "src/business_glossary/catalog.py#block1",
      "evidence": "Reuses live read-only schema metadata helpers."
    },
    {
      "from": "src/business_glossary/catalog.py#block20",
      "to": "src/business_glossary/catalog.py#block11",
      "evidence": "Validates declared qualified names against actual schema."
    },
    {
      "from": "src/business_glossary/lookup.py#block2",
      "to": "src/business_glossary/catalog.py#block6",
      "evidence": "Indexes tokens using the same text normalization as validation."
    },
    {
      "from": "src/business_glossary/lookup.py#block2",
      "to": "src/business_glossary/catalog.py#block15",
      "evidence": "Relying on validation, normalized aliases are unique."
    },
    {
      "from": "src/business_glossary/lookup.py#block3",
      "to": "src/business_glossary/lookup.py#block2",
      "evidence": "Builds the phrase index before scanning."
    },
    {
      "from": "src/business_glossary/lookup.py#block4",
      "to": "src/business_glossary/lookup.py#block3",
      "evidence": "Uses the maximum phrase width and normalized question tokens."
    },
    {
      "from": "src/business_glossary/lookup.py#block4",
      "to": "src/business_glossary/glossary.yaml#block4",
      "evidence": "Selects the specific longer country alias."
    },
    {
      "from": "src/business_glossary/lookup.py#block4",
      "to": "src/business_glossary/glossary.yaml#block9",
      "evidence": "Selects tracks sold before the shorter tracks alias."
    },
    {
      "from": "src/business_glossary/lookup.py#block6",
      "to": "src/business_glossary/lookup.py#block3",
      "evidence": "Uses the deterministic phrase matcher."
    },
    {
      "from": "src/business_glossary/lookup.py#block6",
      "to": "src/business_glossary/catalog.py#block4",
      "evidence": "Separates ambiguity records from definitions."
    },
    {
      "from": "src/business_glossary/lookup.py#block7",
      "to": "src/business_glossary/lookup.py#block6",
      "evidence": "Status derives from typed matches, not generated SQL."
    },
    {
      "from": "src/business_glossary/lookup.py#block8",
      "to": "src/business_glossary/catalog.py#block3",
      "evidence": "Includes each definition's canonical temporal rule."
    },
    {
      "from": "src/business_glossary/lookup.py#block9",
      "to": "src/business_glossary/catalog.py#block18",
      "evidence": "Loads the packaged glossary."
    },
    {
      "from": "src/business_glossary/lookup.py#block9",
      "to": "src/business_glossary/catalog.py#block19",
      "evidence": "Validates real schema dependencies."
    },
    {
      "from": "src/business_glossary/lookup.py#block9",
      "to": "src/business_glossary/lookup.py#block1",
      "evidence": "Reuses the real database date helper and read-only connection."
    },
    {
      "from": "src/business_glossary/lookup.py#block9",
      "to": "src/business_glossary/lookup.py#block6",
      "evidence": "Delegates to pure lookup with actual dataset date."
    },
    {
      "from": "src/business_glossary/cli.py#block3",
      "to": "src/business_glossary/lookup.py#block9",
      "evidence": "Calls installed public lookup for the requested question."
    },
    {
      "from": "tests/test_glossary.py#block4",
      "to": "src/business_glossary/catalog.py#block19",
      "evidence": "Validates real fixture metadata."
    },
    {
      "from": "tests/test_glossary.py#block5",
      "to": "src/business_glossary/glossary.yaml#block2",
      "evidence": "Asserts the exact canonical revenue expression."
    },
    {
      "from": "tests/test_glossary.py#block5",
      "to": "src/business_glossary/glossary.yaml#block3",
      "evidence": "Checks the canonical registered country dimension."
    },
    {
      "from": "tests/test_glossary.py#block6",
      "to": "src/business_glossary/lookup.py#block4",
      "evidence": "Checks longest phrase matching and deduplication."
    },
    {
      "from": "tests/test_glossary.py#block7",
      "to": "src/business_glossary/lookup.py#block7",
      "evidence": "Verifies no recognized metric yields unknown."
    },
    {
      "from": "tests/test_glossary.py#block8",
      "to": "src/business_glossary/glossary.yaml#block14",
      "evidence": "Tests explicit ambiguity cases."
    },
    {
      "from": "tests/test_glossary.py#block9",
      "to": "src/business_glossary/glossary.yaml#block5",
      "evidence": "Checks exact date predicate and active-customer selection."
    },
    {
      "from": "tests/test_glossary.py#block10",
      "to": "src/business_glossary/glossary.yaml#block2",
      "evidence": "Executes the trusted formula only in an independent reference test."
    },
    {
      "from": "tests/test_glossary.py#block11",
      "to": "src/business_glossary/glossary.yaml#block5",
      "evidence": "Compares trusted configured temporal query with prior benchmark."
    },
    {
      "from": "tests/test_glossary.py#block12",
      "to": "src/business_glossary/catalog.py#block15",
      "evidence": "Rejects a normalized phrase collision."
    },
    {
      "from": "tests/test_glossary.py#block13",
      "to": "src/business_glossary/catalog.py#block14",
      "evidence": "Rejects invented option IDs."
    },
    {
      "from": "tests/test_glossary.py#block14",
      "to": "src/business_glossary/catalog.py#block20",
      "evidence": "Checks a missing real schema dependency."
    },
    {
      "from": "tests/test_glossary.py#block15",
      "to": "src/business_glossary/catalog.py#block16",
      "evidence": "Rejects invalid resource shapes."
    },
    {
      "from": "tests/test_glossary.py#block16",
      "to": "src/business_glossary/lookup.py#block9",
      "evidence": "Checks dataset-relative date derivation."
    },
    {
      "from": "tests/test_glossary.py#block17",
      "to": "src/business_glossary/lookup.py#block1",
      "evidence": "Verifies original read-only mode rejects writes."
    },
    {
      "from": "tests/test_glossary.py#block18",
      "to": "src/business_glossary/lookup.py#block9",
      "evidence": "Confirms a nonexistent database is not created."
    },
    {
      "from": "tests/test_glossary.py#block19",
      "to": "src/business_glossary/lookup.py#block6",
      "evidence": "Verifies empty input rejection."
    },
    {
      "from": "src/business_glossary/catalog.py#block10",
      "to": "src/business_glossary/glossary.yaml#block2",
      "evidence": "The loader accepts the authored revenue definition shape."
    },
    {
      "from": "src/business_glossary/catalog.py#block10",
      "to": "src/business_glossary/glossary.yaml#block3",
      "evidence": "The loader accepts the authored customer_country definition shape."
    },
    {
      "from": "src/business_glossary/catalog.py#block10",
      "to": "src/business_glossary/glossary.yaml#block4",
      "evidence": "The loader accepts the authored billing_country definition shape."
    },
    {
      "from": "src/business_glossary/catalog.py#block10",
      "to": "src/business_glossary/glossary.yaml#block5",
      "evidence": "The loader accepts the authored active_customers definition shape."
    },
    {
      "from": "src/business_glossary/catalog.py#block10",
      "to": "src/business_glossary/glossary.yaml#block6",
      "evidence": "The loader accepts the authored invoice_count definition shape."
    },
    {
      "from": "src/business_glossary/catalog.py#block10",
      "to": "src/business_glossary/glossary.yaml#block7",
      "evidence": "The loader accepts the authored purchasing_customers definition shape."
    },
    {
      "from": "src/business_glossary/catalog.py#block10",
      "to": "src/business_glossary/glossary.yaml#block8",
      "evidence": "The loader accepts the authored registered_customers definition shape."
    },
    {
      "from": "src/business_glossary/catalog.py#block10",
      "to": "src/business_glossary/glossary.yaml#block9",
      "evidence": "The loader accepts the authored tracks_sold definition shape."
    },
    {
      "from": "src/business_glossary/catalog.py#block10",
      "to": "src/business_glossary/glossary.yaml#block10",
      "evidence": "The loader accepts the authored catalog_tracks definition shape."
    },
    {
      "from": "src/business_glossary/catalog.py#block10",
      "to": "src/business_glossary/glossary.yaml#block11",
      "evidence": "The loader accepts the authored average_order_value definition shape."
    },
    {
      "from": "src/business_glossary/catalog.py#block10",
      "to": "src/business_glossary/glossary.yaml#block12",
      "evidence": "The loader accepts the authored genre definition shape."
    },
    {
      "from": "src/business_glossary/catalog.py#block13",
      "to": "src/business_glossary/glossary.yaml#block14",
      "evidence": "The loader validates the authored sales clarification."
    },
    {
      "from": "src/business_glossary/catalog.py#block13",
      "to": "src/business_glossary/glossary.yaml#block15",
      "evidence": "The loader validates the authored customers clarification."
    },
    {
      "from": "src/business_glossary/catalog.py#block13",
      "to": "src/business_glossary/glossary.yaml#block16",
      "evidence": "The loader validates the authored best_customers clarification."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
