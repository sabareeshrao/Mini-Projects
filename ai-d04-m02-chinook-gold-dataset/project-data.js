window.MINI_REPLAY_DATA = {
  "revision": "ai-d04-m02-chinook-gold-dataset-1",
  "palette": {
    "Package and dataset foundations": "#65c9a8",
    "Explore the read-only database": "#efb675",
    "Define single-table cases": "#8aa9ef",
    "Define join and aggregate cases": "#d2a1e6",
    "Define time and clarification cases": "#ffab86",
    "Execute and export gold results": "#76d7d7",
    "Verify the benchmark": "#ef9a9a"
  },
  "descriptions": {
    "Package and dataset foundations": "Pinned package dependency and source data",
    "Explore the read-only database": "Safe setup and metadata inspection",
    "Define single-table cases": "Ten simple query specs",
    "Define join and aggregate cases": "Twelve joined and aggregate query specs",
    "Define time and clarification cases": "Five anchored comparisons and three clarifications",
    "Execute and export gold results": "Execute and export reference results",
    "Verify the benchmark": "Real SQL and reproducibility checks"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Database": "#80bdf1",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Pinned metadata",
    "Database": "Database resources",
    "Application": "Reference cases and explorer",
    "Testing": "Independent contract and real SQLite tests"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Package and dataset foundations",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Pin the build configuration",
          "start": 1,
          "end": 3,
          "highlight": [
            [
              1,
              3
            ]
          ],
          "domain": "Package and dataset foundations",
          "kind": "config",
          "comment": "Pin the build configuration"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Declare project identity and its dependency",
          "start": 5,
          "end": 9,
          "highlight": [
            [
              5,
              9
            ]
          ],
          "domain": "Package and dataset foundations",
          "kind": "config",
          "comment": "Declare project identity and its dependency"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Resolve the completed local package",
          "start": 11,
          "end": 12,
          "highlight": [
            [
              11,
              12
            ]
          ],
          "domain": "Package and dataset foundations",
          "kind": "config",
          "comment": "Resolve the completed local package"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Register the command and resource files",
          "start": 14,
          "end": 21,
          "highlight": [
            [
              14,
              21
            ]
          ],
          "domain": "Package and dataset foundations",
          "kind": "config",
          "comment": "Register the command and resource files"
        },
        {
          "id": "pyproject.toml#block5",
          "name": "Pin pytest for reproducible tests",
          "start": 23,
          "end": 24,
          "highlight": [
            [
              23,
              24
            ]
          ],
          "domain": "Package and dataset foundations",
          "kind": "config",
          "comment": "Pin pytest for reproducible tests"
        }
      ]
    },
    "src/chinook_gold/__init__.py": {
      "primary": "Package and dataset foundations",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/chinook_gold/__init__.py#block1",
          "name": "Identify the explorer version",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Package and dataset foundations",
          "kind": "config",
          "comment": "Identify the explorer version"
        }
      ]
    },
    "src/chinook_gold/database.py": {
      "primary": "Explore the read-only database",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/chinook_gold/database.py#block1",
          "name": "Import the prior SQL contract and local resources",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Explore the read-only database",
          "kind": "import",
          "comment": "Import the prior SQL contract and local resources"
        },
        {
          "id": "src/chinook_gold/database.py#block2",
          "name": "Record the fixture version and checksum",
          "start": 10,
          "end": 11,
          "highlight": [
            [
              10,
              11
            ]
          ],
          "domain": "Explore the read-only database",
          "kind": "config",
          "comment": "Record the fixture version and checksum"
        },
        {
          "id": "src/chinook_gold/database.py#block3",
          "name": "Verify the bundled script before initialization",
          "start": 14,
          "end": 19,
          "highlight": [
            [
              14,
              19
            ]
          ],
          "domain": "Explore the read-only database",
          "kind": "method",
          "comment": "Verify the bundled script before initialization"
        },
        {
          "id": "src/chinook_gold/database.py#block4",
          "name": "Execute trusted setup only in a new database",
          "start": 20,
          "end": 27,
          "highlight": [
            [
              20,
              27
            ]
          ],
          "domain": "Explore the read-only database",
          "kind": "method",
          "comment": "Execute trusted setup only in a new database"
        },
        {
          "id": "src/chinook_gold/database.py#block5",
          "name": "Inspect tables through the read-only connection",
          "start": 30,
          "end": 33,
          "highlight": [
            [
              30,
              33
            ]
          ],
          "domain": "Explore the read-only database",
          "kind": "method",
          "comment": "Inspect tables through the read-only connection"
        },
        {
          "id": "src/chinook_gold/database.py#block6",
          "name": "Inspect column metadata with a bound table name",
          "start": 36,
          "end": 41,
          "highlight": [
            [
              36,
              41
            ]
          ],
          "domain": "Explore the read-only database",
          "kind": "method",
          "comment": "Inspect column metadata with a bound table name"
        },
        {
          "id": "src/chinook_gold/database.py#block7",
          "name": "Read the most recent date from the dataset",
          "start": 44,
          "end": 48,
          "highlight": [
            [
              44,
              48
            ]
          ],
          "domain": "Explore the read-only database",
          "kind": "method",
          "comment": "Read the most recent date from the dataset"
        },
        {
          "id": "src/chinook_gold/database.py#block8",
          "name": "Return actual columns and rows",
          "start": 51,
          "end": 54,
          "highlight": [
            [
              51,
              54
            ]
          ],
          "domain": "Explore the read-only database",
          "kind": "method",
          "comment": "Return actual columns and rows"
        }
      ]
    },
    "src/chinook_gold/cases.py": {
      "primary": "Define single-table cases",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/chinook_gold/cases.py#block1",
          "name": "Import a typed record constructor",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Define single-table cases",
          "kind": "import",
          "comment": "Import a typed record constructor"
        },
        {
          "id": "src/chinook_gold/cases.py#block2",
          "name": "Define the core benchmark case fields",
          "start": 4,
          "end": 10,
          "highlight": [
            [
              4,
              10
            ]
          ],
          "domain": "Define single-table cases",
          "kind": "type",
          "comment": "Define the core benchmark case fields"
        },
        {
          "id": "src/chinook_gold/cases.py#block3",
          "name": "Describe clarification and resolved SQL",
          "start": 11,
          "end": 13,
          "highlight": [
            [
              11,
              13
            ]
          ],
          "domain": "Define single-table cases",
          "kind": "type",
          "comment": "Describe clarification and resolved SQL"
        },
        {
          "id": "src/chinook_gold/cases.py#block4",
          "name": "Start the ordered evaluation catalog",
          "start": 16,
          "end": 16,
          "highlight": [
            [
              16,
              16
            ]
          ],
          "domain": "Define single-table cases",
          "kind": "config",
          "comment": "Start the ordered evaluation catalog"
        },
        {
          "id": "src/chinook_gold/cases.py#block5",
          "name": "Count tracks in the catalog",
          "start": 17,
          "end": 19,
          "highlight": [
            [
              17,
              19
            ]
          ],
          "domain": "Define single-table cases",
          "kind": "sql",
          "comment": "Count tracks in the catalog"
        },
        {
          "id": "src/chinook_gold/cases.py#block6",
          "name": "Count customers in the dataset",
          "start": 20,
          "end": 22,
          "highlight": [
            [
              20,
              22
            ]
          ],
          "domain": "Define single-table cases",
          "kind": "sql",
          "comment": "Count customers in the dataset"
        },
        {
          "id": "src/chinook_gold/cases.py#block7",
          "name": "List five genres in identifier order",
          "start": 23,
          "end": 26,
          "highlight": [
            [
              23,
              26
            ]
          ],
          "domain": "Define single-table cases",
          "kind": "sql",
          "comment": "List five genres in identifier order"
        },
        {
          "id": "src/chinook_gold/cases.py#block8",
          "name": "Inspect the five latest invoices",
          "start": 27,
          "end": 30,
          "highlight": [
            [
              27,
              30
            ]
          ],
          "domain": "Define single-table cases",
          "kind": "sql",
          "comment": "Inspect the five latest invoices"
        },
        {
          "id": "src/chinook_gold/cases.py#block9",
          "name": "Count long tracks",
          "start": 31,
          "end": 34,
          "highlight": [
            [
              31,
              34
            ]
          ],
          "domain": "Define single-table cases",
          "kind": "sql",
          "comment": "Count long tracks"
        },
        {
          "id": "src/chinook_gold/cases.py#block10",
          "name": "Count distinct customer countries",
          "start": 35,
          "end": 37,
          "highlight": [
            [
              35,
              37
            ]
          ],
          "domain": "Define single-table cases",
          "kind": "sql",
          "comment": "Count distinct customer countries"
        },
        {
          "id": "src/chinook_gold/cases.py#block11",
          "name": "Count missing composer metadata",
          "start": 38,
          "end": 41,
          "highlight": [
            [
              38,
              41
            ]
          ],
          "domain": "Define single-table cases",
          "kind": "sql",
          "comment": "Count missing composer metadata"
        },
        {
          "id": "src/chinook_gold/cases.py#block12",
          "name": "Filter Canadian invoice rows",
          "start": 42,
          "end": 45,
          "highlight": [
            [
              42,
              45
            ]
          ],
          "domain": "Define single-table cases",
          "kind": "sql",
          "comment": "Filter Canadian invoice rows"
        },
        {
          "id": "src/chinook_gold/cases.py#block13",
          "name": "Count available albums",
          "start": 46,
          "end": 48,
          "highlight": [
            [
              46,
              48
            ]
          ],
          "domain": "Define single-table cases",
          "kind": "sql",
          "comment": "Count available albums"
        },
        {
          "id": "src/chinook_gold/cases.py#block14",
          "name": "Sum the billed invoice totals in cents",
          "start": 49,
          "end": 52,
          "highlight": [
            [
              49,
              52
            ]
          ],
          "domain": "Define single-table cases",
          "kind": "sql",
          "comment": "Sum the billed invoice totals in cents"
        },
        {
          "id": "src/chinook_gold/cases.py#block15",
          "name": "Rank customer countries",
          "start": 53,
          "end": 56,
          "highlight": [
            [
              53,
              56
            ]
          ],
          "domain": "Define join and aggregate cases",
          "kind": "sql",
          "comment": "Rank customer countries"
        },
        {
          "id": "src/chinook_gold/cases.py#block16",
          "name": "Rank genres by catalog track count",
          "start": 57,
          "end": 61,
          "highlight": [
            [
              57,
              61
            ]
          ],
          "domain": "Define join and aggregate cases",
          "kind": "sql",
          "comment": "Rank genres by catalog track count"
        },
        {
          "id": "src/chinook_gold/cases.py#block17",
          "name": "Rank artists by album count",
          "start": 62,
          "end": 66,
          "highlight": [
            [
              62,
              66
            ]
          ],
          "domain": "Define join and aggregate cases",
          "kind": "sql",
          "comment": "Rank artists by album count"
        },
        {
          "id": "src/chinook_gold/cases.py#block18",
          "name": "Count tracks by media format",
          "start": 67,
          "end": 71,
          "highlight": [
            [
              67,
              71
            ]
          ],
          "domain": "Define join and aggregate cases",
          "kind": "sql",
          "comment": "Count tracks by media format"
        },
        {
          "id": "src/chinook_gold/cases.py#block19",
          "name": "Rank customers by invoice count",
          "start": 72,
          "end": 76,
          "highlight": [
            [
              72,
              76
            ]
          ],
          "domain": "Define join and aggregate cases",
          "kind": "sql",
          "comment": "Rank customers by invoice count"
        },
        {
          "id": "src/chinook_gold/cases.py#block20",
          "name": "Rank countries by line revenue",
          "start": 77,
          "end": 82,
          "highlight": [
            [
              77,
              82
            ]
          ],
          "domain": "Define join and aggregate cases",
          "kind": "sql",
          "comment": "Rank countries by line revenue"
        },
        {
          "id": "src/chinook_gold/cases.py#block21",
          "name": "Rank genres by revenue",
          "start": 83,
          "end": 88,
          "highlight": [
            [
              83,
              88
            ]
          ],
          "domain": "Define join and aggregate cases",
          "kind": "sql",
          "comment": "Rank genres by revenue"
        },
        {
          "id": "src/chinook_gold/cases.py#block22",
          "name": "Rank tracks by units sold",
          "start": 89,
          "end": 93,
          "highlight": [
            [
              89,
              93
            ]
          ],
          "domain": "Define join and aggregate cases",
          "kind": "sql",
          "comment": "Rank tracks by units sold"
        },
        {
          "id": "src/chinook_gold/cases.py#block23",
          "name": "Count catalog tracks never sold",
          "start": 94,
          "end": 98,
          "highlight": [
            [
              94,
              98
            ]
          ],
          "domain": "Define join and aggregate cases",
          "kind": "sql",
          "comment": "Count catalog tracks never sold"
        },
        {
          "id": "src/chinook_gold/cases.py#block24",
          "name": "Filter customers by grouped purchase count",
          "start": 99,
          "end": 103,
          "highlight": [
            [
              99,
              103
            ]
          ],
          "domain": "Define join and aggregate cases",
          "kind": "sql",
          "comment": "Filter customers by grouped purchase count"
        },
        {
          "id": "src/chinook_gold/cases.py#block25",
          "name": "Compare invoice bills with line totals",
          "start": 104,
          "end": 109,
          "highlight": [
            [
              104,
              109
            ]
          ],
          "domain": "Define join and aggregate cases",
          "kind": "sql",
          "comment": "Compare invoice bills with line totals"
        },
        {
          "id": "src/chinook_gold/cases.py#block26",
          "name": "Count customers by support employee",
          "start": 110,
          "end": 114,
          "highlight": [
            [
              110,
              114
            ]
          ],
          "domain": "Define join and aggregate cases",
          "kind": "sql",
          "comment": "Count customers by support employee"
        },
        {
          "id": "src/chinook_gold/cases.py#block27",
          "name": "Compare latest and previous calendar year invoice counts",
          "start": 115,
          "end": 120,
          "highlight": [
            [
              115,
              120
            ]
          ],
          "domain": "Define time and clarification cases",
          "kind": "sql",
          "comment": "Compare latest and previous calendar year invoice counts"
        },
        {
          "id": "src/chinook_gold/cases.py#block28",
          "name": "Compare revenue across two calendar years",
          "start": 121,
          "end": 126,
          "highlight": [
            [
              121,
              126
            ]
          ],
          "domain": "Define time and clarification cases",
          "kind": "sql",
          "comment": "Compare revenue across two calendar years"
        },
        {
          "id": "src/chinook_gold/cases.py#block29",
          "name": "Compare latest and preceding calendar months",
          "start": 127,
          "end": 132,
          "highlight": [
            [
              127,
              132
            ]
          ],
          "domain": "Define time and clarification cases",
          "kind": "sql",
          "comment": "Compare latest and preceding calendar months"
        },
        {
          "id": "src/chinook_gold/cases.py#block30",
          "name": "Compare genre revenue in the latest year against the prior year",
          "start": 133,
          "end": 140,
          "highlight": [
            [
              133,
              140
            ]
          ],
          "domain": "Define time and clarification cases",
          "kind": "sql",
          "comment": "Compare genre revenue in the latest year against the prior year"
        },
        {
          "id": "src/chinook_gold/cases.py#block31",
          "name": "Compare active customer counts across twelve-month windows",
          "start": 141,
          "end": 147,
          "highlight": [
            [
              141,
              147
            ]
          ],
          "domain": "Define time and clarification cases",
          "kind": "sql",
          "comment": "Compare active customer counts across twelve-month windows"
        },
        {
          "id": "src/chinook_gold/cases.py#block32",
          "name": "Clarify what best customers means",
          "start": 148,
          "end": 153,
          "highlight": [
            [
              148,
              153
            ]
          ],
          "domain": "Define time and clarification cases",
          "kind": "sql",
          "comment": "Clarify what best customers means"
        },
        {
          "id": "src/chinook_gold/cases.py#block33",
          "name": "Clarify what makes a genre popular",
          "start": 154,
          "end": 160,
          "highlight": [
            [
              154,
              160
            ]
          ],
          "domain": "Define time and clarification cases",
          "kind": "sql",
          "comment": "Clarify what makes a genre popular"
        },
        {
          "id": "src/chinook_gold/cases.py#block34",
          "name": "Clarify recent sales period and metric",
          "start": 161,
          "end": 166,
          "highlight": [
            [
              161,
              166
            ]
          ],
          "domain": "Define time and clarification cases",
          "kind": "sql",
          "comment": "Clarify recent sales period and metric"
        },
        {
          "id": "src/chinook_gold/cases.py#block35",
          "name": "Close the ordered case catalog",
          "start": 167,
          "end": 167,
          "highlight": [
            [
              167,
              167
            ]
          ],
          "domain": "Define time and clarification cases",
          "kind": "config",
          "comment": "Close the ordered case catalog"
        }
      ]
    },
    "src/chinook_gold/gold.py": {
      "primary": "Execute and export gold results",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/chinook_gold/gold.py#block1",
          "name": "Import case records and the reused database helpers",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Execute and export gold results",
          "kind": "import",
          "comment": "Import case records and the reused database helpers"
        },
        {
          "id": "src/chinook_gold/gold.py#block2",
          "name": "Find exactly one authored case by stable ID",
          "start": 10,
          "end": 14,
          "highlight": [
            [
              10,
              14
            ]
          ],
          "domain": "Execute and export gold results",
          "kind": "method",
          "comment": "Find exactly one authored case by stable ID"
        },
        {
          "id": "src/chinook_gold/gold.py#block3",
          "name": "Bind the date anchor for time-aware SQL",
          "start": 17,
          "end": 18,
          "highlight": [
            [
              17,
              18
            ]
          ],
          "domain": "Execute and export gold results",
          "kind": "method",
          "comment": "Bind the date anchor for time-aware SQL"
        },
        {
          "id": "src/chinook_gold/gold.py#block4",
          "name": "Execute a reference query and preserve its result shape",
          "start": 21,
          "end": 25,
          "highlight": [
            [
              21,
              25
            ]
          ],
          "domain": "Execute and export gold results",
          "kind": "method",
          "comment": "Execute a reference query and preserve its result shape"
        },
        {
          "id": "src/chinook_gold/gold.py#block5",
          "name": "Record stable benchmark identity and provenance",
          "start": 28,
          "end": 31,
          "highlight": [
            [
              28,
              31
            ]
          ],
          "domain": "Execute and export gold results",
          "kind": "method",
          "comment": "Record stable benchmark identity and provenance"
        },
        {
          "id": "src/chinook_gold/gold.py#block6",
          "name": "Store executed gold for answerable cases",
          "start": 32,
          "end": 34,
          "highlight": [
            [
              32,
              34
            ]
          ],
          "domain": "Execute and export gold results",
          "kind": "method",
          "comment": "Store executed gold for answerable cases"
        },
        {
          "id": "src/chinook_gold/gold.py#block7",
          "name": "Represent unresolved questions without pretending to answer them",
          "start": 35,
          "end": 40,
          "highlight": [
            [
              35,
              40
            ]
          ],
          "domain": "Execute and export gold results",
          "kind": "method",
          "comment": "Represent unresolved questions without pretending to answer them"
        },
        {
          "id": "src/chinook_gold/gold.py#block8",
          "name": "Execute resolved SQL only in explicit gold-building mode",
          "start": 41,
          "end": 45,
          "highlight": [
            [
              41,
              45
            ]
          ],
          "domain": "Execute and export gold results",
          "kind": "method",
          "comment": "Execute resolved SQL only in explicit gold-building mode"
        },
        {
          "id": "src/chinook_gold/gold.py#block9",
          "name": "Preview one case without resolving ambiguity",
          "start": 48,
          "end": 51,
          "highlight": [
            [
              48,
              51
            ]
          ],
          "domain": "Execute and export gold results",
          "kind": "method",
          "comment": "Preview one case without resolving ambiguity"
        },
        {
          "id": "src/chinook_gold/gold.py#block10",
          "name": "Build all records against one date anchor",
          "start": 54,
          "end": 58,
          "highlight": [
            [
              54,
              58
            ]
          ],
          "domain": "Execute and export gold results",
          "kind": "method",
          "comment": "Build all records against one date anchor"
        },
        {
          "id": "src/chinook_gold/gold.py#block11",
          "name": "Write the benchmark as JSON Lines without overwriting",
          "start": 61,
          "end": 65,
          "highlight": [
            [
              61,
              65
            ]
          ],
          "domain": "Execute and export gold results",
          "kind": "method",
          "comment": "Write the benchmark as JSON Lines without overwriting"
        },
        {
          "id": "src/chinook_gold/gold.py#block12",
          "name": "Summarize counts from actual generated records",
          "start": 66,
          "end": 70,
          "highlight": [
            [
              66,
              70
            ]
          ],
          "domain": "Execute and export gold results",
          "kind": "method",
          "comment": "Summarize counts from actual generated records"
        }
      ]
    },
    "src/chinook_gold/cli.py": {
      "primary": "Execute and export gold results",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/chinook_gold/cli.py#block1",
          "name": "Import command handling and database operations",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Execute and export gold results",
          "kind": "import",
          "comment": "Import command handling and database operations"
        },
        {
          "id": "src/chinook_gold/cli.py#block2",
          "name": "Connect the explorer and gold modules",
          "start": 10,
          "end": 11,
          "highlight": [
            [
              10,
              11
            ]
          ],
          "domain": "Execute and export gold results",
          "kind": "method",
          "comment": "Connect the explorer and gold modules"
        },
        {
          "id": "src/chinook_gold/cli.py#block3",
          "name": "Define required actions and database paths",
          "start": 14,
          "end": 19,
          "highlight": [
            [
              14,
              19
            ]
          ],
          "domain": "Execute and export gold results",
          "kind": "method",
          "comment": "Define required actions and database paths"
        },
        {
          "id": "src/chinook_gold/cli.py#block4",
          "name": "Add action-specific arguments",
          "start": 20,
          "end": 26,
          "highlight": [
            [
              20,
              26
            ]
          ],
          "domain": "Execute and export gold results",
          "kind": "method",
          "comment": "Add action-specific arguments"
        },
        {
          "id": "src/chinook_gold/cli.py#block5",
          "name": "Dispatch initialization and read-only exploration",
          "start": 27,
          "end": 33,
          "highlight": [
            [
              27,
              33
            ]
          ],
          "domain": "Execute and export gold results",
          "kind": "method",
          "comment": "Dispatch initialization and read-only exploration"
        },
        {
          "id": "src/chinook_gold/cli.py#block6",
          "name": "Dispatch schema, case preview and export",
          "start": 34,
          "end": 40,
          "highlight": [
            [
              34,
              40
            ]
          ],
          "domain": "Execute and export gold results",
          "kind": "method",
          "comment": "Dispatch schema, case preview and export"
        },
        {
          "id": "src/chinook_gold/cli.py#block7",
          "name": "Report controlled operation failures",
          "start": 41,
          "end": 44,
          "highlight": [
            [
              41,
              44
            ]
          ],
          "domain": "Execute and export gold results",
          "kind": "method",
          "comment": "Report controlled operation failures"
        }
      ]
    },
    "tests/test_gold.py": {
      "primary": "Verify the benchmark",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_gold.py#block1",
          "name": "Import actual upstream and benchmark interfaces",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Verify the benchmark",
          "kind": "import",
          "comment": "Import actual upstream and benchmark interfaces"
        },
        {
          "id": "tests/test_gold.py#block2",
          "name": "Import actual initialization and gold functions",
          "start": 10,
          "end": 11,
          "highlight": [
            [
              10,
              11
            ]
          ],
          "domain": "Verify the benchmark",
          "kind": "method",
          "comment": "Import actual initialization and gold functions"
        },
        {
          "id": "tests/test_gold.py#block3",
          "name": "Initialize the pinned fixture for isolated tests",
          "start": 14,
          "end": 18,
          "highlight": [
            [
              14,
              18
            ]
          ],
          "domain": "Verify the benchmark",
          "kind": "method",
          "comment": "Initialize the pinned fixture for isolated tests"
        },
        {
          "id": "tests/test_gold.py#block4",
          "name": "Verify real table and schema metadata",
          "start": 21,
          "end": 26,
          "highlight": [
            [
              21,
              26
            ]
          ],
          "domain": "Verify the benchmark",
          "kind": "method",
          "comment": "Verify real table and schema metadata"
        },
        {
          "id": "tests/test_gold.py#block5",
          "name": "Verify the exact category mix and case IDs",
          "start": 29,
          "end": 33,
          "highlight": [
            [
              29,
              33
            ]
          ],
          "domain": "Verify the benchmark",
          "kind": "method",
          "comment": "Verify the exact category mix and case IDs"
        },
        {
          "id": "tests/test_gold.py#block6",
          "name": "Verify independent known single-table and aggregate totals",
          "start": 36,
          "end": 40,
          "highlight": [
            [
              36,
              40
            ]
          ],
          "domain": "Verify the benchmark",
          "kind": "method",
          "comment": "Verify independent known single-table and aggregate totals"
        },
        {
          "id": "tests/test_gold.py#block7",
          "name": "Verify an actual grouped rank with stable tie-breaking",
          "start": 43,
          "end": 46,
          "highlight": [
            [
              43,
              46
            ]
          ],
          "domain": "Verify the benchmark",
          "kind": "method",
          "comment": "Verify an actual grouped rank with stable tie-breaking"
        },
        {
          "id": "tests/test_gold.py#block8",
          "name": "Verify unresolved previews never return answer rows",
          "start": 49,
          "end": 54,
          "highlight": [
            [
              49,
              54
            ]
          ],
          "domain": "Verify the benchmark",
          "kind": "method",
          "comment": "Verify unresolved previews never return answer rows"
        },
        {
          "id": "tests/test_gold.py#block9",
          "name": "Verify all thirty executed and unresolved records",
          "start": 57,
          "end": 63,
          "highlight": [
            [
              57,
              63
            ]
          ],
          "domain": "Verify the benchmark",
          "kind": "method",
          "comment": "Verify all thirty executed and unresolved records"
        },
        {
          "id": "tests/test_gold.py#block10",
          "name": "Verify time queries bind the observed latest date",
          "start": 66,
          "end": 72,
          "highlight": [
            [
              66,
              72
            ]
          ],
          "domain": "Verify the benchmark",
          "kind": "method",
          "comment": "Verify time queries bind the observed latest date"
        },
        {
          "id": "tests/test_gold.py#block11",
          "name": "Prove the anchor changes when the data changes",
          "start": 75,
          "end": 81,
          "highlight": [
            [
              75,
              81
            ]
          ],
          "domain": "Verify the benchmark",
          "kind": "method",
          "comment": "Prove the anchor changes when the data changes"
        },
        {
          "id": "tests/test_gold.py#block12",
          "name": "Prove read-only writes fail and preserve source rows",
          "start": 84,
          "end": 89,
          "highlight": [
            [
              84,
              89
            ]
          ],
          "domain": "Verify the benchmark",
          "kind": "method",
          "comment": "Prove read-only writes fail and preserve source rows"
        },
        {
          "id": "tests/test_gold.py#block13",
          "name": "Verify unknown identifiers and table names fail",
          "start": 92,
          "end": 99,
          "highlight": [
            [
              92,
              99
            ]
          ],
          "domain": "Verify the benchmark",
          "kind": "method",
          "comment": "Verify unknown identifiers and table names fail"
        },
        {
          "id": "tests/test_gold.py#block14",
          "name": "Verify setup and exported dataset are not overwritten",
          "start": 102,
          "end": 109,
          "highlight": [
            [
              102,
              109
            ]
          ],
          "domain": "Verify the benchmark",
          "kind": "method",
          "comment": "Verify setup and exported dataset are not overwritten"
        },
        {
          "id": "tests/test_gold.py#block15",
          "name": "Verify exclusive gold export retains its original bytes",
          "start": 110,
          "end": 112,
          "highlight": [
            [
              110,
              112
            ]
          ],
          "domain": "Verify the benchmark",
          "kind": "method",
          "comment": "Verify exclusive gold export retains its original bytes"
        },
        {
          "id": "tests/test_gold.py#block16",
          "name": "Regenerate and compare the committed gold JSONL",
          "start": 115,
          "end": 121,
          "highlight": [
            [
              115,
              121
            ]
          ],
          "domain": "Verify the benchmark",
          "kind": "method",
          "comment": "Regenerate and compare the committed gold JSONL"
        },
        {
          "id": "tests/test_gold.py#block17",
          "name": "Verify read-only mode does not create missing files",
          "start": 124,
          "end": 128,
          "highlight": [
            [
              124,
              128
            ]
          ],
          "domain": "Verify the benchmark",
          "kind": "method",
          "comment": "Verify read-only mode does not create missing files"
        },
        {
          "id": "tests/test_gold.py#block18",
          "name": "Prove unresolved preview never executes reference SQL",
          "start": 131,
          "end": 135,
          "highlight": [
            [
              131,
              135
            ]
          ],
          "domain": "Verify the benchmark",
          "kind": "method",
          "comment": "Prove unresolved preview never executes reference SQL"
        },
        {
          "id": "tests/test_gold.py#block19",
          "name": "Verify independently checkable temporal and empty results",
          "start": 138,
          "end": 141,
          "highlight": [
            [
              138,
              141
            ]
          ],
          "domain": "Verify the benchmark",
          "kind": "method",
          "comment": "Verify independently checkable temporal and empty results"
        }
      ]
    }
  },
  "phases": [
    {
      "name": "01 · Package and dataset foundations",
      "ids": [
        "pyproject.toml#block1",
        "pyproject.toml#block2",
        "pyproject.toml#block3",
        "pyproject.toml#block4",
        "pyproject.toml#block5",
        "src/chinook_gold/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Explore the read-only database",
      "ids": [
        "src/chinook_gold/database.py#block1",
        "src/chinook_gold/database.py#block2",
        "src/chinook_gold/database.py#block3",
        "src/chinook_gold/database.py#block4",
        "src/chinook_gold/database.py#block5",
        "src/chinook_gold/database.py#block6",
        "src/chinook_gold/database.py#block7",
        "src/chinook_gold/database.py#block8"
      ]
    },
    {
      "name": "03 · Define single-table cases",
      "ids": [
        "src/chinook_gold/cases.py#block1",
        "src/chinook_gold/cases.py#block2",
        "src/chinook_gold/cases.py#block3",
        "src/chinook_gold/cases.py#block4",
        "src/chinook_gold/cases.py#block5",
        "src/chinook_gold/cases.py#block6",
        "src/chinook_gold/cases.py#block7",
        "src/chinook_gold/cases.py#block8",
        "src/chinook_gold/cases.py#block9",
        "src/chinook_gold/cases.py#block10",
        "src/chinook_gold/cases.py#block11",
        "src/chinook_gold/cases.py#block12",
        "src/chinook_gold/cases.py#block13",
        "src/chinook_gold/cases.py#block14"
      ]
    },
    {
      "name": "04 · Define join and aggregate cases",
      "ids": [
        "src/chinook_gold/cases.py#block15",
        "src/chinook_gold/cases.py#block16",
        "src/chinook_gold/cases.py#block17",
        "src/chinook_gold/cases.py#block18",
        "src/chinook_gold/cases.py#block19",
        "src/chinook_gold/cases.py#block20",
        "src/chinook_gold/cases.py#block21",
        "src/chinook_gold/cases.py#block22",
        "src/chinook_gold/cases.py#block23",
        "src/chinook_gold/cases.py#block24",
        "src/chinook_gold/cases.py#block25",
        "src/chinook_gold/cases.py#block26"
      ]
    },
    {
      "name": "05 · Define time and clarification cases",
      "ids": [
        "src/chinook_gold/cases.py#block27",
        "src/chinook_gold/cases.py#block28",
        "src/chinook_gold/cases.py#block29",
        "src/chinook_gold/cases.py#block30",
        "src/chinook_gold/cases.py#block31",
        "src/chinook_gold/cases.py#block32",
        "src/chinook_gold/cases.py#block33",
        "src/chinook_gold/cases.py#block34",
        "src/chinook_gold/cases.py#block35"
      ]
    },
    {
      "name": "06 · Execute and export gold results",
      "ids": [
        "src/chinook_gold/gold.py#block1",
        "src/chinook_gold/gold.py#block2",
        "src/chinook_gold/gold.py#block3",
        "src/chinook_gold/gold.py#block4",
        "src/chinook_gold/gold.py#block5",
        "src/chinook_gold/gold.py#block6",
        "src/chinook_gold/gold.py#block7",
        "src/chinook_gold/gold.py#block8",
        "src/chinook_gold/gold.py#block9",
        "src/chinook_gold/gold.py#block10",
        "src/chinook_gold/gold.py#block11",
        "src/chinook_gold/gold.py#block12",
        "src/chinook_gold/cli.py#block1",
        "src/chinook_gold/cli.py#block2",
        "src/chinook_gold/cli.py#block3",
        "src/chinook_gold/cli.py#block4",
        "src/chinook_gold/cli.py#block5",
        "src/chinook_gold/cli.py#block6",
        "src/chinook_gold/cli.py#block7"
      ]
    },
    {
      "name": "07 · Verify the benchmark",
      "ids": [
        "tests/test_gold.py#block1",
        "tests/test_gold.py#block2",
        "tests/test_gold.py#block3",
        "tests/test_gold.py#block4",
        "tests/test_gold.py#block5",
        "tests/test_gold.py#block6",
        "tests/test_gold.py#block7",
        "tests/test_gold.py#block8",
        "tests/test_gold.py#block9",
        "tests/test_gold.py#block10",
        "tests/test_gold.py#block11",
        "tests/test_gold.py#block12",
        "tests/test_gold.py#block13",
        "tests/test_gold.py#block14",
        "tests/test_gold.py#block15",
        "tests/test_gold.py#block16",
        "tests/test_gold.py#block17",
        "tests/test_gold.py#block18",
        "tests/test_gold.py#block19"
      ]
    }
  ],
  "sections": [
    [
      "Build",
      [
        "Package and dataset foundations",
        "Explore the read-only database"
      ]
    ],
    [
      "Gold cases",
      [
        "Define single-table cases",
        "Define join and aggregate cases",
        "Define time and clarification cases"
      ]
    ],
    [
      "Execute and verify",
      [
        "Execute and export gold results",
        "Verify the benchmark"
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
      "phase": "01 · Package and dataset foundations",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: Mini-Projects repository root."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create an independent project directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package and dataset foundations",
      "snapshot": null,
      "command": "mkdir -p ai-d04-m02-chinook-gold-dataset/project",
      "output": "Expected: project directory created.",
      "root": true
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the Chinook application directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package and dataset foundations",
      "snapshot": null,
      "command": "cd ai-d04-m02-chinook-gold-dataset/project",
      "output": "Expected: inside this project's application directory."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Confirm Python",
      "path": null,
      "blockId": null,
      "phase": "01 · Package and dataset foundations",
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
      "phase": "01 · Package and dataset foundations",
      "snapshot": null,
      "command": "uv --version",
      "output": "Expected: uv 0.13.15"
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Create source and resource folders",
      "path": null,
      "blockId": null,
      "phase": "01 · Package and dataset foundations",
      "snapshot": null,
      "command": "mkdir -p src/chinook_gold/vendor",
      "output": "Expected: src/chinook_gold/vendor created.",
      "folder": "src/chinook_gold/vendor"
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create the test folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Package and dataset foundations",
      "snapshot": null,
      "command": "mkdir -p tests",
      "output": "Expected: tests created.",
      "folder": "tests"
    },
    {
      "id": "step:8",
      "kind": "setup",
      "title": "Create the benchmark output folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Package and dataset foundations",
      "snapshot": null,
      "command": "mkdir -p evals",
      "output": "Expected: evals created.",
      "folder": "evals"
    },
    {
      "id": "file:pyproject.toml",
      "kind": "file",
      "title": "Create package metadata",
      "path": "pyproject.toml",
      "blockId": null,
      "phase": "01 · Package and dataset foundations",
      "snapshot": "",
      "command": "touch pyproject.toml",
      "output": "Expected: empty pyproject.toml created."
    },
    {
      "id": "step:10",
      "kind": "block",
      "title": "Pin the build configuration",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block1",
      "phase": "01 · Package and dataset foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:11",
      "kind": "block",
      "title": "Declare project identity and its dependency",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Package and dataset foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"chinook-gold\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"store-sql==0.1.0\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Resolve the completed local package",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Package and dataset foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"chinook-gold\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"store-sql==0.1.0\"]\n\n[tool.uv.sources]\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Register the command and resource files",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Package and dataset foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"chinook-gold\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"store-sql==0.1.0\"]\n\n[tool.uv.sources]\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\n\n[project.scripts]\nchinook-gold = \"chinook_gold.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.setuptools.package-data]\nchinook_gold = [\"vendor/*.sql\", \"vendor/*.md\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:14",
      "kind": "block",
      "title": "Pin pytest for reproducible tests",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block5",
      "phase": "01 · Package and dataset foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"chinook-gold\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"store-sql==0.1.0\"]\n\n[tool.uv.sources]\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\n\n[project.scripts]\nchinook-gold = \"chinook_gold.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.setuptools.package-data]\nchinook_gold = [\"vendor/*.sql\", \"vendor/*.md\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/chinook_gold/__init__.py",
      "kind": "file",
      "title": "Create the Python package marker",
      "path": "src/chinook_gold/__init__.py",
      "blockId": null,
      "phase": "01 · Package and dataset foundations",
      "snapshot": "",
      "command": "touch src/chinook_gold/__init__.py",
      "output": "Expected: empty src/chinook_gold/__init__.py created."
    },
    {
      "id": "step:16",
      "kind": "block",
      "title": "Identify the explorer version",
      "path": "src/chinook_gold/__init__.py",
      "blockId": "src/chinook_gold/__init__.py#block1",
      "phase": "01 · Package and dataset foundations",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:17",
      "kind": "setup",
      "title": "Inspect the supplied Chinook resources",
      "path": null,
      "blockId": null,
      "phase": "01 · Package and dataset foundations",
      "snapshot": null,
      "command": "ls src/chinook_gold/vendor",
      "output": "Chinook_Sqlite.sql\nLICENSE.md"
    },
    {
      "id": "step:18",
      "kind": "setup",
      "title": "Verify the imported SQL resource",
      "path": null,
      "blockId": null,
      "phase": "01 · Package and dataset foundations",
      "snapshot": null,
      "command": "sha256sum src/chinook_gold/vendor/Chinook_Sqlite.sql",
      "output": "fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1  src/chinook_gold/vendor/Chinook_Sqlite.sql"
    },
    {
      "id": "file:src/chinook_gold/database.py",
      "kind": "file",
      "title": "Create the database explorer module",
      "path": "src/chinook_gold/database.py",
      "blockId": null,
      "phase": "02 · Explore the read-only database",
      "snapshot": "",
      "command": "touch src/chinook_gold/database.py",
      "output": "Expected: empty src/chinook_gold/database.py created."
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Import the prior SQL contract and local resources",
      "path": "src/chinook_gold/database.py",
      "blockId": "src/chinook_gold/database.py#block1",
      "phase": "02 · Explore the read-only database",
      "snapshot": "import hashlib\nimport sqlite3\nfrom contextlib import closing\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom store_sql.database import QueryResult, open_readonly\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Record the fixture version and checksum",
      "path": "src/chinook_gold/database.py",
      "blockId": "src/chinook_gold/database.py#block2",
      "phase": "02 · Explore the read-only database",
      "snapshot": "import hashlib\nimport sqlite3\nfrom contextlib import closing\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom store_sql.database import QueryResult, open_readonly\n\n\nDATASET_VERSION = \"Chinook v1.4.5\"\nSOURCE_SHA256 = \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Verify the bundled script before initialization",
      "path": "src/chinook_gold/database.py",
      "blockId": "src/chinook_gold/database.py#block3",
      "phase": "02 · Explore the read-only database",
      "snapshot": "import hashlib\nimport sqlite3\nfrom contextlib import closing\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom store_sql.database import QueryResult, open_readonly\n\n\nDATASET_VERSION = \"Chinook v1.4.5\"\nSOURCE_SHA256 = \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\"\n\n\ndef initialize(path: Path) -> None:\n    raw = files(\"chinook_gold\").joinpath(\"vendor/Chinook_Sqlite.sql\").read_bytes()\n    if hashlib.sha256(raw).hexdigest() != SOURCE_SHA256:\n        raise ValueError(\"Unexpected Chinook source checksum.\")\n    with path.open(\"xb\"):\n        pass\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Execute trusted setup only in a new database",
      "path": "src/chinook_gold/database.py",
      "blockId": "src/chinook_gold/database.py#block4",
      "phase": "02 · Explore the read-only database",
      "snapshot": "import hashlib\nimport sqlite3\nfrom contextlib import closing\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom store_sql.database import QueryResult, open_readonly\n\n\nDATASET_VERSION = \"Chinook v1.4.5\"\nSOURCE_SHA256 = \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\"\n\n\ndef initialize(path: Path) -> None:\n    raw = files(\"chinook_gold\").joinpath(\"vendor/Chinook_Sqlite.sql\").read_bytes()\n    if hashlib.sha256(raw).hexdigest() != SOURCE_SHA256:\n        raise ValueError(\"Unexpected Chinook source checksum.\")\n    with path.open(\"xb\"):\n        pass\n    try:\n        with closing(sqlite3.connect(path)) as conn:\n            conn.executescript(raw.decode(\"utf-8-sig\"))\n            if conn.execute(\"PRAGMA foreign_key_check\").fetchone():\n                raise ValueError(\"Chinook foreign key check failed.\")\n    except (OSError, sqlite3.Error, ValueError):\n        path.unlink(missing_ok=True)\n        raise\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Inspect tables through the read-only connection",
      "path": "src/chinook_gold/database.py",
      "blockId": "src/chinook_gold/database.py#block5",
      "phase": "02 · Explore the read-only database",
      "snapshot": "import hashlib\nimport sqlite3\nfrom contextlib import closing\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom store_sql.database import QueryResult, open_readonly\n\n\nDATASET_VERSION = \"Chinook v1.4.5\"\nSOURCE_SHA256 = \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\"\n\n\ndef initialize(path: Path) -> None:\n    raw = files(\"chinook_gold\").joinpath(\"vendor/Chinook_Sqlite.sql\").read_bytes()\n    if hashlib.sha256(raw).hexdigest() != SOURCE_SHA256:\n        raise ValueError(\"Unexpected Chinook source checksum.\")\n    with path.open(\"xb\"):\n        pass\n    try:\n        with closing(sqlite3.connect(path)) as conn:\n            conn.executescript(raw.decode(\"utf-8-sig\"))\n            if conn.execute(\"PRAGMA foreign_key_check\").fetchone():\n                raise ValueError(\"Chinook foreign key check failed.\")\n    except (OSError, sqlite3.Error, ValueError):\n        path.unlink(missing_ok=True)\n        raise\n\n\ndef list_tables(path: Path) -> list[str]:\n    with closing(open_readonly(path)) as conn:\n        sql = \"SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name\"\n        return [row[0] for row in conn.execute(sql)]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Inspect column metadata with a bound table name",
      "path": "src/chinook_gold/database.py",
      "blockId": "src/chinook_gold/database.py#block6",
      "phase": "02 · Explore the read-only database",
      "snapshot": "import hashlib\nimport sqlite3\nfrom contextlib import closing\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom store_sql.database import QueryResult, open_readonly\n\n\nDATASET_VERSION = \"Chinook v1.4.5\"\nSOURCE_SHA256 = \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\"\n\n\ndef initialize(path: Path) -> None:\n    raw = files(\"chinook_gold\").joinpath(\"vendor/Chinook_Sqlite.sql\").read_bytes()\n    if hashlib.sha256(raw).hexdigest() != SOURCE_SHA256:\n        raise ValueError(\"Unexpected Chinook source checksum.\")\n    with path.open(\"xb\"):\n        pass\n    try:\n        with closing(sqlite3.connect(path)) as conn:\n            conn.executescript(raw.decode(\"utf-8-sig\"))\n            if conn.execute(\"PRAGMA foreign_key_check\").fetchone():\n                raise ValueError(\"Chinook foreign key check failed.\")\n    except (OSError, sqlite3.Error, ValueError):\n        path.unlink(missing_ok=True)\n        raise\n\n\ndef list_tables(path: Path) -> list[str]:\n    with closing(open_readonly(path)) as conn:\n        sql = \"SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name\"\n        return [row[0] for row in conn.execute(sql)]\n\n\ndef describe_table(path: Path, table: str) -> QueryResult:\n    if table not in list_tables(path):\n        raise ValueError(\"Unknown table.\")\n    with closing(open_readonly(path)) as conn:\n        sql = \"SELECT name, type, pk FROM pragma_table_info(?) ORDER BY cid\"\n        return fetch_result(conn, sql, (table,))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Read the most recent date from the dataset",
      "path": "src/chinook_gold/database.py",
      "blockId": "src/chinook_gold/database.py#block7",
      "phase": "02 · Explore the read-only database",
      "snapshot": "import hashlib\nimport sqlite3\nfrom contextlib import closing\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom store_sql.database import QueryResult, open_readonly\n\n\nDATASET_VERSION = \"Chinook v1.4.5\"\nSOURCE_SHA256 = \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\"\n\n\ndef initialize(path: Path) -> None:\n    raw = files(\"chinook_gold\").joinpath(\"vendor/Chinook_Sqlite.sql\").read_bytes()\n    if hashlib.sha256(raw).hexdigest() != SOURCE_SHA256:\n        raise ValueError(\"Unexpected Chinook source checksum.\")\n    with path.open(\"xb\"):\n        pass\n    try:\n        with closing(sqlite3.connect(path)) as conn:\n            conn.executescript(raw.decode(\"utf-8-sig\"))\n            if conn.execute(\"PRAGMA foreign_key_check\").fetchone():\n                raise ValueError(\"Chinook foreign key check failed.\")\n    except (OSError, sqlite3.Error, ValueError):\n        path.unlink(missing_ok=True)\n        raise\n\n\ndef list_tables(path: Path) -> list[str]:\n    with closing(open_readonly(path)) as conn:\n        sql = \"SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name\"\n        return [row[0] for row in conn.execute(sql)]\n\n\ndef describe_table(path: Path, table: str) -> QueryResult:\n    if table not in list_tables(path):\n        raise ValueError(\"Unknown table.\")\n    with closing(open_readonly(path)) as conn:\n        sql = \"SELECT name, type, pk FROM pragma_table_info(?) ORDER BY cid\"\n        return fetch_result(conn, sql, (table,))\n\n\ndef latest_date(conn: sqlite3.Connection) -> str:\n    value = conn.execute(\"SELECT MAX(date(InvoiceDate)) FROM Invoice\").fetchone()[0]\n    if value is None:\n        raise ValueError(\"Invoice dates are missing.\")\n    return value\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Return actual columns and rows",
      "path": "src/chinook_gold/database.py",
      "blockId": "src/chinook_gold/database.py#block8",
      "phase": "02 · Explore the read-only database",
      "snapshot": "import hashlib\nimport sqlite3\nfrom contextlib import closing\nfrom importlib.resources import files\nfrom pathlib import Path\n\nfrom store_sql.database import QueryResult, open_readonly\n\n\nDATASET_VERSION = \"Chinook v1.4.5\"\nSOURCE_SHA256 = \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\"\n\n\ndef initialize(path: Path) -> None:\n    raw = files(\"chinook_gold\").joinpath(\"vendor/Chinook_Sqlite.sql\").read_bytes()\n    if hashlib.sha256(raw).hexdigest() != SOURCE_SHA256:\n        raise ValueError(\"Unexpected Chinook source checksum.\")\n    with path.open(\"xb\"):\n        pass\n    try:\n        with closing(sqlite3.connect(path)) as conn:\n            conn.executescript(raw.decode(\"utf-8-sig\"))\n            if conn.execute(\"PRAGMA foreign_key_check\").fetchone():\n                raise ValueError(\"Chinook foreign key check failed.\")\n    except (OSError, sqlite3.Error, ValueError):\n        path.unlink(missing_ok=True)\n        raise\n\n\ndef list_tables(path: Path) -> list[str]:\n    with closing(open_readonly(path)) as conn:\n        sql = \"SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name\"\n        return [row[0] for row in conn.execute(sql)]\n\n\ndef describe_table(path: Path, table: str) -> QueryResult:\n    if table not in list_tables(path):\n        raise ValueError(\"Unknown table.\")\n    with closing(open_readonly(path)) as conn:\n        sql = \"SELECT name, type, pk FROM pragma_table_info(?) ORDER BY cid\"\n        return fetch_result(conn, sql, (table,))\n\n\ndef latest_date(conn: sqlite3.Connection) -> str:\n    value = conn.execute(\"SELECT MAX(date(InvoiceDate)) FROM Invoice\").fetchone()[0]\n    if value is None:\n        raise ValueError(\"Invoice dates are missing.\")\n    return value\n\n\ndef fetch_result(conn: sqlite3.Connection, sql: str, params=()) -> QueryResult:\n    cursor = conn.execute(sql, params)\n    columns = tuple(item[0] for item in cursor.description)\n    return QueryResult(columns, cursor.fetchall())\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/chinook_gold/cases.py",
      "kind": "file",
      "title": "Create the reference question module",
      "path": "src/chinook_gold/cases.py",
      "blockId": null,
      "phase": "03 · Define single-table cases",
      "snapshot": "",
      "command": "touch src/chinook_gold/cases.py",
      "output": "Expected: empty src/chinook_gold/cases.py created."
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Import a typed record constructor",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block1",
      "phase": "03 · Define single-table cases",
      "snapshot": "from dataclasses import dataclass\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Define the core benchmark case fields",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block2",
      "phase": "03 · Define single-table cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Describe clarification and resolved SQL",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block3",
      "phase": "03 · Define single-table cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Start the ordered evaluation catalog",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block4",
      "phase": "03 · Define single-table cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Count tracks in the catalog",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block5",
      "phase": "03 · Define single-table cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Count customers in the dataset",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block6",
      "phase": "03 · Define single-table cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "List five genres in identifier order",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block7",
      "phase": "03 · Define single-table cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Inspect the five latest invoices",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block8",
      "phase": "03 · Define single-table cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Count long tracks",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block9",
      "phase": "03 · Define single-table cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Count distinct customer countries",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block10",
      "phase": "03 · Define single-table cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Count missing composer metadata",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block11",
      "phase": "03 · Define single-table cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Filter Canadian invoice rows",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block12",
      "phase": "03 · Define single-table cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Count available albums",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block13",
      "phase": "03 · Define single-table cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Sum the billed invoice totals in cents",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block14",
      "phase": "03 · Define single-table cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Rank customer countries",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block15",
      "phase": "04 · Define join and aggregate cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Rank genres by catalog track count",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block16",
      "phase": "04 · Define join and aggregate cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Rank artists by album count",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block17",
      "phase": "04 · Define join and aggregate cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Count tracks by media format",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block18",
      "phase": "04 · Define join and aggregate cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Rank customers by invoice count",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block19",
      "phase": "04 · Define join and aggregate cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Rank countries by line revenue",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block20",
      "phase": "04 · Define join and aggregate cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Rank genres by revenue",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block21",
      "phase": "04 · Define join and aggregate cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Rank tracks by units sold",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block22",
      "phase": "04 · Define join and aggregate cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Count catalog tracks never sold",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block23",
      "phase": "04 · Define join and aggregate cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Filter customers by grouped purchase count",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block24",
      "phase": "04 · Define join and aggregate cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Compare invoice bills with line totals",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block25",
      "phase": "04 · Define join and aggregate cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n    Case(\"J11\", \"join_aggregation\",\n        \"How many invoice totals differ from their summed line revenue in cents?\",\n        \"\"\"SELECT COUNT(*) AS mismatch_count FROM (\n           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.InvoiceId, i.Total\n           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))\"\"\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:54",
      "kind": "block",
      "title": "Count customers by support employee",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block26",
      "phase": "04 · Define join and aggregate cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n    Case(\"J11\", \"join_aggregation\",\n        \"How many invoice totals differ from their summed line revenue in cents?\",\n        \"\"\"SELECT COUNT(*) AS mismatch_count FROM (\n           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.InvoiceId, i.Total\n           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))\"\"\"),\n    Case(\"J12\", \"join_aggregation\",\n        \"How many customers are assigned to each employee? List by employee ID.\",\n        \"\"\"SELECT e.EmployeeId, COUNT(c.CustomerId) AS customer_count\n           FROM Employee AS e LEFT JOIN Customer AS c ON e.EmployeeId = c.SupportRepId\n           GROUP BY e.EmployeeId ORDER BY e.EmployeeId\"\"\", True),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Compare latest and previous calendar year invoice counts",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block27",
      "phase": "05 · Define time and clarification cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n    Case(\"J11\", \"join_aggregation\",\n        \"How many invoice totals differ from their summed line revenue in cents?\",\n        \"\"\"SELECT COUNT(*) AS mismatch_count FROM (\n           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.InvoiceId, i.Total\n           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))\"\"\"),\n    Case(\"J12\", \"join_aggregation\",\n        \"How many customers are assigned to each employee? List by employee ID.\",\n        \"\"\"SELECT e.EmployeeId, COUNT(c.CustomerId) AS customer_count\n           FROM Employee AS e LEFT JOIN Customer AS c ON e.EmployeeId = c.SupportRepId\n           GROUP BY e.EmployeeId ORDER BY e.EmployeeId\"\"\", True),\n    Case(\"T01\", \"time_comparison\",\n        \"Compare invoice counts for the dataset's latest calendar year and previous year, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', InvoiceDate) AS year, COUNT(*) AS invoice_count\n           FROM Invoice WHERE strftime('%Y', InvoiceDate) IN\n           (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Compare revenue across two calendar years",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block28",
      "phase": "05 · Define time and clarification cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n    Case(\"J11\", \"join_aggregation\",\n        \"How many invoice totals differ from their summed line revenue in cents?\",\n        \"\"\"SELECT COUNT(*) AS mismatch_count FROM (\n           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.InvoiceId, i.Total\n           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))\"\"\"),\n    Case(\"J12\", \"join_aggregation\",\n        \"How many customers are assigned to each employee? List by employee ID.\",\n        \"\"\"SELECT e.EmployeeId, COUNT(c.CustomerId) AS customer_count\n           FROM Employee AS e LEFT JOIN Customer AS c ON e.EmployeeId = c.SupportRepId\n           GROUP BY e.EmployeeId ORDER BY e.EmployeeId\"\"\", True),\n    Case(\"T01\", \"time_comparison\",\n        \"Compare invoice counts for the dataset's latest calendar year and previous year, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', InvoiceDate) AS year, COUNT(*) AS invoice_count\n           FROM Invoice WHERE strftime('%Y', InvoiceDate) IN\n           (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T02\", \"time_comparison\",\n        \"Compare line revenue in cents for the dataset's latest and previous calendar years, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', i.InvoiceDate) AS year, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           WHERE strftime('%Y', i.InvoiceDate) IN (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:57",
      "kind": "block",
      "title": "Compare latest and preceding calendar months",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block29",
      "phase": "05 · Define time and clarification cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n    Case(\"J11\", \"join_aggregation\",\n        \"How many invoice totals differ from their summed line revenue in cents?\",\n        \"\"\"SELECT COUNT(*) AS mismatch_count FROM (\n           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.InvoiceId, i.Total\n           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))\"\"\"),\n    Case(\"J12\", \"join_aggregation\",\n        \"How many customers are assigned to each employee? List by employee ID.\",\n        \"\"\"SELECT e.EmployeeId, COUNT(c.CustomerId) AS customer_count\n           FROM Employee AS e LEFT JOIN Customer AS c ON e.EmployeeId = c.SupportRepId\n           GROUP BY e.EmployeeId ORDER BY e.EmployeeId\"\"\", True),\n    Case(\"T01\", \"time_comparison\",\n        \"Compare invoice counts for the dataset's latest calendar year and previous year, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', InvoiceDate) AS year, COUNT(*) AS invoice_count\n           FROM Invoice WHERE strftime('%Y', InvoiceDate) IN\n           (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T02\", \"time_comparison\",\n        \"Compare line revenue in cents for the dataset's latest and previous calendar years, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', i.InvoiceDate) AS year, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           WHERE strftime('%Y', i.InvoiceDate) IN (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T03\", \"time_comparison\",\n        \"Compare invoice counts for the latest and preceding calendar months in the data, ordered by month.\",\n        \"\"\"SELECT strftime('%Y-%m', InvoiceDate) AS month, COUNT(*) AS invoice_count\n           FROM Invoice WHERE date(InvoiceDate) >= date(:latest_date, 'start of month', '-1 month')\n           AND date(InvoiceDate) < date(:latest_date, 'start of month', '+1 month')\n           GROUP BY month ORDER BY month\"\"\", True),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Compare genre revenue in the latest year against the prior year",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block30",
      "phase": "05 · Define time and clarification cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n    Case(\"J11\", \"join_aggregation\",\n        \"How many invoice totals differ from their summed line revenue in cents?\",\n        \"\"\"SELECT COUNT(*) AS mismatch_count FROM (\n           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.InvoiceId, i.Total\n           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))\"\"\"),\n    Case(\"J12\", \"join_aggregation\",\n        \"How many customers are assigned to each employee? List by employee ID.\",\n        \"\"\"SELECT e.EmployeeId, COUNT(c.CustomerId) AS customer_count\n           FROM Employee AS e LEFT JOIN Customer AS c ON e.EmployeeId = c.SupportRepId\n           GROUP BY e.EmployeeId ORDER BY e.EmployeeId\"\"\", True),\n    Case(\"T01\", \"time_comparison\",\n        \"Compare invoice counts for the dataset's latest calendar year and previous year, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', InvoiceDate) AS year, COUNT(*) AS invoice_count\n           FROM Invoice WHERE strftime('%Y', InvoiceDate) IN\n           (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T02\", \"time_comparison\",\n        \"Compare line revenue in cents for the dataset's latest and previous calendar years, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', i.InvoiceDate) AS year, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           WHERE strftime('%Y', i.InvoiceDate) IN (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T03\", \"time_comparison\",\n        \"Compare invoice counts for the latest and preceding calendar months in the data, ordered by month.\",\n        \"\"\"SELECT strftime('%Y-%m', InvoiceDate) AS month, COUNT(*) AS invoice_count\n           FROM Invoice WHERE date(InvoiceDate) >= date(:latest_date, 'start of month', '-1 month')\n           AND date(InvoiceDate) < date(:latest_date, 'start of month', '+1 month')\n           GROUP BY month ORDER BY month\"\"\", True),\n    Case(\"T04\", \"time_comparison\",\n        \"Which five genres led line revenue in the latest calendar year, with prior-year cents for comparison? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', :latest_date) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS latest_cents,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', date(:latest_date, '-1 year')) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS previous_cents\n           FROM Genre AS g JOIN Track AS t ON g.GenreId = t.GenreId\n           JOIN InvoiceLine AS l ON t.TrackId = l.TrackId JOIN Invoice AS i ON l.InvoiceId = i.InvoiceId\n           GROUP BY g.GenreId, g.Name ORDER BY latest_cents DESC, genre LIMIT 5\"\"\", True),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Compare active customer counts across twelve-month windows",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block31",
      "phase": "05 · Define time and clarification cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n    Case(\"J11\", \"join_aggregation\",\n        \"How many invoice totals differ from their summed line revenue in cents?\",\n        \"\"\"SELECT COUNT(*) AS mismatch_count FROM (\n           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.InvoiceId, i.Total\n           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))\"\"\"),\n    Case(\"J12\", \"join_aggregation\",\n        \"How many customers are assigned to each employee? List by employee ID.\",\n        \"\"\"SELECT e.EmployeeId, COUNT(c.CustomerId) AS customer_count\n           FROM Employee AS e LEFT JOIN Customer AS c ON e.EmployeeId = c.SupportRepId\n           GROUP BY e.EmployeeId ORDER BY e.EmployeeId\"\"\", True),\n    Case(\"T01\", \"time_comparison\",\n        \"Compare invoice counts for the dataset's latest calendar year and previous year, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', InvoiceDate) AS year, COUNT(*) AS invoice_count\n           FROM Invoice WHERE strftime('%Y', InvoiceDate) IN\n           (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T02\", \"time_comparison\",\n        \"Compare line revenue in cents for the dataset's latest and previous calendar years, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', i.InvoiceDate) AS year, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           WHERE strftime('%Y', i.InvoiceDate) IN (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T03\", \"time_comparison\",\n        \"Compare invoice counts for the latest and preceding calendar months in the data, ordered by month.\",\n        \"\"\"SELECT strftime('%Y-%m', InvoiceDate) AS month, COUNT(*) AS invoice_count\n           FROM Invoice WHERE date(InvoiceDate) >= date(:latest_date, 'start of month', '-1 month')\n           AND date(InvoiceDate) < date(:latest_date, 'start of month', '+1 month')\n           GROUP BY month ORDER BY month\"\"\", True),\n    Case(\"T04\", \"time_comparison\",\n        \"Which five genres led line revenue in the latest calendar year, with prior-year cents for comparison? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', :latest_date) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS latest_cents,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', date(:latest_date, '-1 year')) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS previous_cents\n           FROM Genre AS g JOIN Track AS t ON g.GenreId = t.GenreId\n           JOIN InvoiceLine AS l ON t.TrackId = l.TrackId JOIN Invoice AS i ON l.InvoiceId = i.InvoiceId\n           GROUP BY g.GenreId, g.Name ORDER BY latest_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"T05\", \"time_comparison\",\n        \"Compare distinct purchasing customers in the latest 12-month window and preceding 12-month window, using dataset dates.\",\n        \"\"\"SELECT 'latest_12_months' AS period, COUNT(DISTINCT CustomerId) AS active_customers FROM Invoice\n           WHERE date(InvoiceDate) > date(:latest_date, '-12 months') AND date(InvoiceDate) <= date(:latest_date)\n           UNION ALL\n           SELECT 'previous_12_months', COUNT(DISTINCT CustomerId) FROM Invoice\n           WHERE date(InvoiceDate) > date(:latest_date, '-24 months') AND date(InvoiceDate) <= date(:latest_date, '-12 months')\"\"\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Clarify what best customers means",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block32",
      "phase": "05 · Define time and clarification cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n    Case(\"J11\", \"join_aggregation\",\n        \"How many invoice totals differ from their summed line revenue in cents?\",\n        \"\"\"SELECT COUNT(*) AS mismatch_count FROM (\n           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.InvoiceId, i.Total\n           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))\"\"\"),\n    Case(\"J12\", \"join_aggregation\",\n        \"How many customers are assigned to each employee? List by employee ID.\",\n        \"\"\"SELECT e.EmployeeId, COUNT(c.CustomerId) AS customer_count\n           FROM Employee AS e LEFT JOIN Customer AS c ON e.EmployeeId = c.SupportRepId\n           GROUP BY e.EmployeeId ORDER BY e.EmployeeId\"\"\", True),\n    Case(\"T01\", \"time_comparison\",\n        \"Compare invoice counts for the dataset's latest calendar year and previous year, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', InvoiceDate) AS year, COUNT(*) AS invoice_count\n           FROM Invoice WHERE strftime('%Y', InvoiceDate) IN\n           (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T02\", \"time_comparison\",\n        \"Compare line revenue in cents for the dataset's latest and previous calendar years, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', i.InvoiceDate) AS year, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           WHERE strftime('%Y', i.InvoiceDate) IN (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T03\", \"time_comparison\",\n        \"Compare invoice counts for the latest and preceding calendar months in the data, ordered by month.\",\n        \"\"\"SELECT strftime('%Y-%m', InvoiceDate) AS month, COUNT(*) AS invoice_count\n           FROM Invoice WHERE date(InvoiceDate) >= date(:latest_date, 'start of month', '-1 month')\n           AND date(InvoiceDate) < date(:latest_date, 'start of month', '+1 month')\n           GROUP BY month ORDER BY month\"\"\", True),\n    Case(\"T04\", \"time_comparison\",\n        \"Which five genres led line revenue in the latest calendar year, with prior-year cents for comparison? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', :latest_date) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS latest_cents,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', date(:latest_date, '-1 year')) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS previous_cents\n           FROM Genre AS g JOIN Track AS t ON g.GenreId = t.GenreId\n           JOIN InvoiceLine AS l ON t.TrackId = l.TrackId JOIN Invoice AS i ON l.InvoiceId = i.InvoiceId\n           GROUP BY g.GenreId, g.Name ORDER BY latest_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"T05\", \"time_comparison\",\n        \"Compare distinct purchasing customers in the latest 12-month window and preceding 12-month window, using dataset dates.\",\n        \"\"\"SELECT 'latest_12_months' AS period, COUNT(DISTINCT CustomerId) AS active_customers FROM Invoice\n           WHERE date(InvoiceDate) > date(:latest_date, '-12 months') AND date(InvoiceDate) <= date(:latest_date)\n           UNION ALL\n           SELECT 'previous_12_months', COUNT(DISTINCT CustomerId) FROM Invoice\n           WHERE date(InvoiceDate) > date(:latest_date, '-24 months') AND date(InvoiceDate) <= date(:latest_date, '-12 months')\"\"\"),\n    Case(\"A01\", \"ambiguous\", \"Who are our best customers?\", None, True,\n        clarification=\"Do you mean highest total line revenue or most invoices?\",\n        clarified_question=\"Which five customer IDs have the highest total line revenue in cents? Break ties by ID.\",\n        resolved_gold_sql=\"\"\"SELECT i.CustomerId, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.CustomerId ORDER BY revenue_cents DESC, i.CustomerId LIMIT 5\"\"\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Clarify what makes a genre popular",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block33",
      "phase": "05 · Define time and clarification cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n    Case(\"J11\", \"join_aggregation\",\n        \"How many invoice totals differ from their summed line revenue in cents?\",\n        \"\"\"SELECT COUNT(*) AS mismatch_count FROM (\n           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.InvoiceId, i.Total\n           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))\"\"\"),\n    Case(\"J12\", \"join_aggregation\",\n        \"How many customers are assigned to each employee? List by employee ID.\",\n        \"\"\"SELECT e.EmployeeId, COUNT(c.CustomerId) AS customer_count\n           FROM Employee AS e LEFT JOIN Customer AS c ON e.EmployeeId = c.SupportRepId\n           GROUP BY e.EmployeeId ORDER BY e.EmployeeId\"\"\", True),\n    Case(\"T01\", \"time_comparison\",\n        \"Compare invoice counts for the dataset's latest calendar year and previous year, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', InvoiceDate) AS year, COUNT(*) AS invoice_count\n           FROM Invoice WHERE strftime('%Y', InvoiceDate) IN\n           (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T02\", \"time_comparison\",\n        \"Compare line revenue in cents for the dataset's latest and previous calendar years, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', i.InvoiceDate) AS year, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           WHERE strftime('%Y', i.InvoiceDate) IN (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T03\", \"time_comparison\",\n        \"Compare invoice counts for the latest and preceding calendar months in the data, ordered by month.\",\n        \"\"\"SELECT strftime('%Y-%m', InvoiceDate) AS month, COUNT(*) AS invoice_count\n           FROM Invoice WHERE date(InvoiceDate) >= date(:latest_date, 'start of month', '-1 month')\n           AND date(InvoiceDate) < date(:latest_date, 'start of month', '+1 month')\n           GROUP BY month ORDER BY month\"\"\", True),\n    Case(\"T04\", \"time_comparison\",\n        \"Which five genres led line revenue in the latest calendar year, with prior-year cents for comparison? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', :latest_date) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS latest_cents,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', date(:latest_date, '-1 year')) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS previous_cents\n           FROM Genre AS g JOIN Track AS t ON g.GenreId = t.GenreId\n           JOIN InvoiceLine AS l ON t.TrackId = l.TrackId JOIN Invoice AS i ON l.InvoiceId = i.InvoiceId\n           GROUP BY g.GenreId, g.Name ORDER BY latest_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"T05\", \"time_comparison\",\n        \"Compare distinct purchasing customers in the latest 12-month window and preceding 12-month window, using dataset dates.\",\n        \"\"\"SELECT 'latest_12_months' AS period, COUNT(DISTINCT CustomerId) AS active_customers FROM Invoice\n           WHERE date(InvoiceDate) > date(:latest_date, '-12 months') AND date(InvoiceDate) <= date(:latest_date)\n           UNION ALL\n           SELECT 'previous_12_months', COUNT(DISTINCT CustomerId) FROM Invoice\n           WHERE date(InvoiceDate) > date(:latest_date, '-24 months') AND date(InvoiceDate) <= date(:latest_date, '-12 months')\"\"\"),\n    Case(\"A01\", \"ambiguous\", \"Who are our best customers?\", None, True,\n        clarification=\"Do you mean highest total line revenue or most invoices?\",\n        clarified_question=\"Which five customer IDs have the highest total line revenue in cents? Break ties by ID.\",\n        resolved_gold_sql=\"\"\"SELECT i.CustomerId, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.CustomerId ORDER BY revenue_cents DESC, i.CustomerId LIMIT 5\"\"\"),\n    Case(\"A02\", \"ambiguous\", \"What are our most popular genres?\", None, True,\n        clarification=\"Do you mean the most catalog tracks or the most units sold?\",\n        clarified_question=\"Which five genres sold the most units? Break ties by genre name.\",\n        resolved_gold_sql=\"\"\"SELECT g.Name AS genre, SUM(l.Quantity) AS units_sold\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY units_sold DESC, genre LIMIT 5\"\"\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Clarify recent sales period and metric",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block34",
      "phase": "05 · Define time and clarification cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n    Case(\"J11\", \"join_aggregation\",\n        \"How many invoice totals differ from their summed line revenue in cents?\",\n        \"\"\"SELECT COUNT(*) AS mismatch_count FROM (\n           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.InvoiceId, i.Total\n           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))\"\"\"),\n    Case(\"J12\", \"join_aggregation\",\n        \"How many customers are assigned to each employee? List by employee ID.\",\n        \"\"\"SELECT e.EmployeeId, COUNT(c.CustomerId) AS customer_count\n           FROM Employee AS e LEFT JOIN Customer AS c ON e.EmployeeId = c.SupportRepId\n           GROUP BY e.EmployeeId ORDER BY e.EmployeeId\"\"\", True),\n    Case(\"T01\", \"time_comparison\",\n        \"Compare invoice counts for the dataset's latest calendar year and previous year, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', InvoiceDate) AS year, COUNT(*) AS invoice_count\n           FROM Invoice WHERE strftime('%Y', InvoiceDate) IN\n           (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T02\", \"time_comparison\",\n        \"Compare line revenue in cents for the dataset's latest and previous calendar years, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', i.InvoiceDate) AS year, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           WHERE strftime('%Y', i.InvoiceDate) IN (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T03\", \"time_comparison\",\n        \"Compare invoice counts for the latest and preceding calendar months in the data, ordered by month.\",\n        \"\"\"SELECT strftime('%Y-%m', InvoiceDate) AS month, COUNT(*) AS invoice_count\n           FROM Invoice WHERE date(InvoiceDate) >= date(:latest_date, 'start of month', '-1 month')\n           AND date(InvoiceDate) < date(:latest_date, 'start of month', '+1 month')\n           GROUP BY month ORDER BY month\"\"\", True),\n    Case(\"T04\", \"time_comparison\",\n        \"Which five genres led line revenue in the latest calendar year, with prior-year cents for comparison? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', :latest_date) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS latest_cents,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', date(:latest_date, '-1 year')) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS previous_cents\n           FROM Genre AS g JOIN Track AS t ON g.GenreId = t.GenreId\n           JOIN InvoiceLine AS l ON t.TrackId = l.TrackId JOIN Invoice AS i ON l.InvoiceId = i.InvoiceId\n           GROUP BY g.GenreId, g.Name ORDER BY latest_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"T05\", \"time_comparison\",\n        \"Compare distinct purchasing customers in the latest 12-month window and preceding 12-month window, using dataset dates.\",\n        \"\"\"SELECT 'latest_12_months' AS period, COUNT(DISTINCT CustomerId) AS active_customers FROM Invoice\n           WHERE date(InvoiceDate) > date(:latest_date, '-12 months') AND date(InvoiceDate) <= date(:latest_date)\n           UNION ALL\n           SELECT 'previous_12_months', COUNT(DISTINCT CustomerId) FROM Invoice\n           WHERE date(InvoiceDate) > date(:latest_date, '-24 months') AND date(InvoiceDate) <= date(:latest_date, '-12 months')\"\"\"),\n    Case(\"A01\", \"ambiguous\", \"Who are our best customers?\", None, True,\n        clarification=\"Do you mean highest total line revenue or most invoices?\",\n        clarified_question=\"Which five customer IDs have the highest total line revenue in cents? Break ties by ID.\",\n        resolved_gold_sql=\"\"\"SELECT i.CustomerId, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.CustomerId ORDER BY revenue_cents DESC, i.CustomerId LIMIT 5\"\"\"),\n    Case(\"A02\", \"ambiguous\", \"What are our most popular genres?\", None, True,\n        clarification=\"Do you mean the most catalog tracks or the most units sold?\",\n        clarified_question=\"Which five genres sold the most units? Break ties by genre name.\",\n        resolved_gold_sql=\"\"\"SELECT g.Name AS genre, SUM(l.Quantity) AS units_sold\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY units_sold DESC, genre LIMIT 5\"\"\"),\n    Case(\"A03\", \"ambiguous\", \"How are recent sales doing?\", None, True,\n        clarification=\"What period and metric should I use: last 30 dataset days revenue, or another interval or invoice count?\",\n        clarified_question=\"What was line revenue in cents during the last 30 dataset days, including the latest date?\",\n        resolved_gold_sql=\"\"\"SELECT SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           WHERE date(i.InvoiceDate) > date(:latest_date, '-30 days') AND date(i.InvoiceDate) <= date(:latest_date)\"\"\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Close the ordered case catalog",
      "path": "src/chinook_gold/cases.py",
      "blockId": "src/chinook_gold/cases.py#block35",
      "phase": "05 · Define time and clarification cases",
      "snapshot": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n\nCASES: tuple[Case, ...] = (\n    Case(\"S01\", \"single_table\",\n        \"How many tracks are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\"\"\"),\n    Case(\"S02\", \"single_table\",\n        \"How many customer records are there?\",\n        \"\"\"SELECT COUNT(*) AS customer_count FROM Customer\"\"\"),\n    Case(\"S03\", \"single_table\",\n        \"List the first five genres by genre ID.\",\n        \"\"\"SELECT GenreId, Name FROM Genre\n           ORDER BY GenreId LIMIT 5\"\"\", True),\n    Case(\"S04\", \"single_table\",\n        \"List the five latest invoice IDs and dates, newest first; break ties by ID.\",\n        \"\"\"SELECT InvoiceId, date(InvoiceDate) AS invoice_date FROM Invoice\n           ORDER BY InvoiceDate DESC, InvoiceId LIMIT 5\"\"\", True),\n    Case(\"S05\", \"single_table\",\n        \"How many tracks last more than ten minutes?\",\n        \"\"\"SELECT COUNT(*) AS track_count FROM Track\n           WHERE Milliseconds > 600000\"\"\"),\n    Case(\"S06\", \"single_table\",\n        \"How many distinct known customer countries exist?\",\n        \"\"\"SELECT COUNT(DISTINCT Country) AS country_count FROM Customer\"\"\"),\n    Case(\"S07\", \"single_table\",\n        \"How many tracks have no composer value?\",\n        \"\"\"SELECT COUNT(*) AS missing_composer_count FROM Track\n           WHERE Composer IS NULL\"\"\"),\n    Case(\"S08\", \"single_table\",\n        \"How many invoices have Canada as their billing country?\",\n        \"\"\"SELECT COUNT(*) AS invoice_count FROM Invoice\n           WHERE BillingCountry = 'Canada'\"\"\"),\n    Case(\"S09\", \"single_table\",\n        \"How many albums are in the catalog?\",\n        \"\"\"SELECT COUNT(*) AS album_count FROM Album\"\"\"),\n    Case(\"S10\", \"single_table\",\n        \"What is the sum of billed invoice totals in integer cents?\",\n        \"\"\"SELECT SUM(CAST(ROUND(Total * 100) AS INTEGER)) AS billed_cents\n           FROM Invoice\"\"\"),\n    Case(\"J01\", \"join_aggregation\",\n        \"Which five customer countries have the most customers? Break ties alphabetically.\",\n        \"\"\"SELECT Country, COUNT(*) AS customer_count FROM Customer\n           GROUP BY Country ORDER BY customer_count DESC, Country LIMIT 5\"\"\", True),\n    Case(\"J02\", \"join_aggregation\",\n        \"Which five genres contain the most tracks? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, COUNT(t.TrackId) AS track_count\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           GROUP BY g.GenreId, g.Name ORDER BY track_count DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J03\", \"join_aggregation\",\n        \"Which five artist IDs have the most albums? Break ties by ID.\",\n        \"\"\"SELECT a.ArtistId, COUNT(al.AlbumId) AS album_count\n           FROM Artist AS a INNER JOIN Album AS al ON a.ArtistId = al.ArtistId\n           GROUP BY a.ArtistId ORDER BY album_count DESC, a.ArtistId LIMIT 5\"\"\", True),\n    Case(\"J04\", \"join_aggregation\",\n        \"How many tracks belong to each media type? List by media type ID.\",\n        \"\"\"SELECT m.Name AS media_type, COUNT(t.TrackId) AS track_count\n           FROM MediaType AS m LEFT JOIN Track AS t ON m.MediaTypeId = t.MediaTypeId\n           GROUP BY m.MediaTypeId, m.Name ORDER BY m.MediaTypeId\"\"\", True),\n    Case(\"J05\", \"join_aggregation\",\n        \"Which five customer IDs have the most invoices? Break ties by ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c LEFT JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId ORDER BY invoice_count DESC, c.CustomerId LIMIT 5\"\"\", True),\n    Case(\"J06\", \"join_aggregation\",\n        \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\",\n        \"\"\"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\"\"\", True),\n    Case(\"J07\", \"join_aggregation\",\n        \"Which five genres generate the most line revenue in cents? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY revenue_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"J08\", \"join_aggregation\",\n        \"Which five track IDs sold the most units? Break ties by track ID.\",\n        \"\"\"SELECT t.TrackId, SUM(l.Quantity) AS units_sold\n           FROM Track AS t INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY t.TrackId ORDER BY units_sold DESC, t.TrackId LIMIT 5\"\"\", True),\n    Case(\"J09\", \"join_aggregation\",\n        \"How many catalog tracks have no invoice line?\",\n        \"\"\"SELECT COUNT(*) AS unsold_tracks\n           FROM Track AS t LEFT JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           WHERE l.InvoiceLineId IS NULL\"\"\"),\n    Case(\"J10\", \"join_aggregation\",\n        \"Which customer IDs have at least eight invoices? List by customer ID.\",\n        \"\"\"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\"\"\", True),\n    Case(\"J11\", \"join_aggregation\",\n        \"How many invoice totals differ from their summed line revenue in cents?\",\n        \"\"\"SELECT COUNT(*) AS mismatch_count FROM (\n           SELECT i.InvoiceId FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.InvoiceId, i.Total\n           HAVING CAST(ROUND(i.Total * 100) AS INTEGER) != SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity))\"\"\"),\n    Case(\"J12\", \"join_aggregation\",\n        \"How many customers are assigned to each employee? List by employee ID.\",\n        \"\"\"SELECT e.EmployeeId, COUNT(c.CustomerId) AS customer_count\n           FROM Employee AS e LEFT JOIN Customer AS c ON e.EmployeeId = c.SupportRepId\n           GROUP BY e.EmployeeId ORDER BY e.EmployeeId\"\"\", True),\n    Case(\"T01\", \"time_comparison\",\n        \"Compare invoice counts for the dataset's latest calendar year and previous year, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', InvoiceDate) AS year, COUNT(*) AS invoice_count\n           FROM Invoice WHERE strftime('%Y', InvoiceDate) IN\n           (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T02\", \"time_comparison\",\n        \"Compare line revenue in cents for the dataset's latest and previous calendar years, ordered by year.\",\n        \"\"\"SELECT strftime('%Y', i.InvoiceDate) AS year, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           WHERE strftime('%Y', i.InvoiceDate) IN (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\n           GROUP BY year ORDER BY year\"\"\", True),\n    Case(\"T03\", \"time_comparison\",\n        \"Compare invoice counts for the latest and preceding calendar months in the data, ordered by month.\",\n        \"\"\"SELECT strftime('%Y-%m', InvoiceDate) AS month, COUNT(*) AS invoice_count\n           FROM Invoice WHERE date(InvoiceDate) >= date(:latest_date, 'start of month', '-1 month')\n           AND date(InvoiceDate) < date(:latest_date, 'start of month', '+1 month')\n           GROUP BY month ORDER BY month\"\"\", True),\n    Case(\"T04\", \"time_comparison\",\n        \"Which five genres led line revenue in the latest calendar year, with prior-year cents for comparison? Break ties by genre name.\",\n        \"\"\"SELECT g.Name AS genre,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', :latest_date) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS latest_cents,\n           SUM(CASE WHEN strftime('%Y', i.InvoiceDate) = strftime('%Y', date(:latest_date, '-1 year')) THEN CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity ELSE 0 END) AS previous_cents\n           FROM Genre AS g JOIN Track AS t ON g.GenreId = t.GenreId\n           JOIN InvoiceLine AS l ON t.TrackId = l.TrackId JOIN Invoice AS i ON l.InvoiceId = i.InvoiceId\n           GROUP BY g.GenreId, g.Name ORDER BY latest_cents DESC, genre LIMIT 5\"\"\", True),\n    Case(\"T05\", \"time_comparison\",\n        \"Compare distinct purchasing customers in the latest 12-month window and preceding 12-month window, using dataset dates.\",\n        \"\"\"SELECT 'latest_12_months' AS period, COUNT(DISTINCT CustomerId) AS active_customers FROM Invoice\n           WHERE date(InvoiceDate) > date(:latest_date, '-12 months') AND date(InvoiceDate) <= date(:latest_date)\n           UNION ALL\n           SELECT 'previous_12_months', COUNT(DISTINCT CustomerId) FROM Invoice\n           WHERE date(InvoiceDate) > date(:latest_date, '-24 months') AND date(InvoiceDate) <= date(:latest_date, '-12 months')\"\"\"),\n    Case(\"A01\", \"ambiguous\", \"Who are our best customers?\", None, True,\n        clarification=\"Do you mean highest total line revenue or most invoices?\",\n        clarified_question=\"Which five customer IDs have the highest total line revenue in cents? Break ties by ID.\",\n        resolved_gold_sql=\"\"\"SELECT i.CustomerId, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           GROUP BY i.CustomerId ORDER BY revenue_cents DESC, i.CustomerId LIMIT 5\"\"\"),\n    Case(\"A02\", \"ambiguous\", \"What are our most popular genres?\", None, True,\n        clarification=\"Do you mean the most catalog tracks or the most units sold?\",\n        clarified_question=\"Which five genres sold the most units? Break ties by genre name.\",\n        resolved_gold_sql=\"\"\"SELECT g.Name AS genre, SUM(l.Quantity) AS units_sold\n           FROM Genre AS g INNER JOIN Track AS t ON g.GenreId = t.GenreId\n           INNER JOIN InvoiceLine AS l ON t.TrackId = l.TrackId\n           GROUP BY g.GenreId, g.Name ORDER BY units_sold DESC, genre LIMIT 5\"\"\"),\n    Case(\"A03\", \"ambiguous\", \"How are recent sales doing?\", None, True,\n        clarification=\"What period and metric should I use: last 30 dataset days revenue, or another interval or invoice count?\",\n        clarified_question=\"What was line revenue in cents during the last 30 dataset days, including the latest date?\",\n        resolved_gold_sql=\"\"\"SELECT SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\n           WHERE date(i.InvoiceDate) > date(:latest_date, '-30 days') AND date(i.InvoiceDate) <= date(:latest_date)\"\"\"),\n)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/chinook_gold/gold.py",
      "kind": "file",
      "title": "Create the gold execution module",
      "path": "src/chinook_gold/gold.py",
      "blockId": null,
      "phase": "06 · Execute and export gold results",
      "snapshot": "",
      "command": "touch src/chinook_gold/gold.py",
      "output": "Expected: empty src/chinook_gold/gold.py created."
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Import case records and the reused database helpers",
      "path": "src/chinook_gold/gold.py",
      "blockId": "src/chinook_gold/gold.py#block1",
      "phase": "06 · Execute and export gold results",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Find exactly one authored case by stable ID",
      "path": "src/chinook_gold/gold.py",
      "blockId": "src/chinook_gold/gold.py#block2",
      "phase": "06 · Execute and export gold results",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n\n\ndef case_by_id(case_id: str) -> Case:\n    for case in CASES:\n        if case.id == case_id:\n            return case\n    raise ValueError(\"Unknown case ID.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Bind the date anchor for time-aware SQL",
      "path": "src/chinook_gold/gold.py",
      "blockId": "src/chinook_gold/gold.py#block3",
      "phase": "06 · Execute and export gold results",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n\n\ndef case_by_id(case_id: str) -> Case:\n    for case in CASES:\n        if case.id == case_id:\n            return case\n    raise ValueError(\"Unknown case ID.\")\n\n\ndef parameters(sql: str, anchor: str) -> dict[str, str]:\n    return {\"latest_date\": anchor} if \":latest_date\" in sql else {}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:68",
      "kind": "block",
      "title": "Execute a reference query and preserve its result shape",
      "path": "src/chinook_gold/gold.py",
      "blockId": "src/chinook_gold/gold.py#block4",
      "phase": "06 · Execute and export gold results",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n\n\ndef case_by_id(case_id: str) -> Case:\n    for case in CASES:\n        if case.id == case_id:\n            return case\n    raise ValueError(\"Unknown case ID.\")\n\n\ndef parameters(sql: str, anchor: str) -> dict[str, str]:\n    return {\"latest_date\": anchor} if \":latest_date\" in sql else {}\n\n\ndef execute_reference(conn, sql: str, anchor: str) -> dict:\n    params = parameters(sql, anchor)\n    result = fetch_result(conn, sql, params)\n    return {\"gold_sql\": sql, \"params\": params,\n            \"expected_columns\": result.columns, \"expected_rows\": result.rows}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Record stable benchmark identity and provenance",
      "path": "src/chinook_gold/gold.py",
      "blockId": "src/chinook_gold/gold.py#block5",
      "phase": "06 · Execute and export gold results",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n\n\ndef case_by_id(case_id: str) -> Case:\n    for case in CASES:\n        if case.id == case_id:\n            return case\n    raise ValueError(\"Unknown case ID.\")\n\n\ndef parameters(sql: str, anchor: str) -> dict[str, str]:\n    return {\"latest_date\": anchor} if \":latest_date\" in sql else {}\n\n\ndef execute_reference(conn, sql: str, anchor: str) -> dict:\n    params = parameters(sql, anchor)\n    result = fetch_result(conn, sql, params)\n    return {\"gold_sql\": sql, \"params\": params,\n            \"expected_columns\": result.columns, \"expected_rows\": result.rows}\n\n\ndef record_for_case(conn, case: Case, anchor: str, *, resolve: bool = False) -> dict:\n    record = {\"id\": case.id, \"type\": case.category, \"question\": case.question,\n              \"order_sensitive\": case.order_sensitive, \"dataset_version\": DATASET_VERSION,\n              \"source_sha256\": SOURCE_SHA256, \"latest_date\": anchor}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Store executed gold for answerable cases",
      "path": "src/chinook_gold/gold.py",
      "blockId": "src/chinook_gold/gold.py#block6",
      "phase": "06 · Execute and export gold results",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n\n\ndef case_by_id(case_id: str) -> Case:\n    for case in CASES:\n        if case.id == case_id:\n            return case\n    raise ValueError(\"Unknown case ID.\")\n\n\ndef parameters(sql: str, anchor: str) -> dict[str, str]:\n    return {\"latest_date\": anchor} if \":latest_date\" in sql else {}\n\n\ndef execute_reference(conn, sql: str, anchor: str) -> dict:\n    params = parameters(sql, anchor)\n    result = fetch_result(conn, sql, params)\n    return {\"gold_sql\": sql, \"params\": params,\n            \"expected_columns\": result.columns, \"expected_rows\": result.rows}\n\n\ndef record_for_case(conn, case: Case, anchor: str, *, resolve: bool = False) -> dict:\n    record = {\"id\": case.id, \"type\": case.category, \"question\": case.question,\n              \"order_sensitive\": case.order_sensitive, \"dataset_version\": DATASET_VERSION,\n              \"source_sha256\": SOURCE_SHA256, \"latest_date\": anchor}\n    if case.gold_sql is not None:\n        record.update(execute_reference(conn, case.gold_sql, anchor))\n        return record\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "block",
      "title": "Represent unresolved questions without pretending to answer them",
      "path": "src/chinook_gold/gold.py",
      "blockId": "src/chinook_gold/gold.py#block7",
      "phase": "06 · Execute and export gold results",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n\n\ndef case_by_id(case_id: str) -> Case:\n    for case in CASES:\n        if case.id == case_id:\n            return case\n    raise ValueError(\"Unknown case ID.\")\n\n\ndef parameters(sql: str, anchor: str) -> dict[str, str]:\n    return {\"latest_date\": anchor} if \":latest_date\" in sql else {}\n\n\ndef execute_reference(conn, sql: str, anchor: str) -> dict:\n    params = parameters(sql, anchor)\n    result = fetch_result(conn, sql, params)\n    return {\"gold_sql\": sql, \"params\": params,\n            \"expected_columns\": result.columns, \"expected_rows\": result.rows}\n\n\ndef record_for_case(conn, case: Case, anchor: str, *, resolve: bool = False) -> dict:\n    record = {\"id\": case.id, \"type\": case.category, \"question\": case.question,\n              \"order_sensitive\": case.order_sensitive, \"dataset_version\": DATASET_VERSION,\n              \"source_sha256\": SOURCE_SHA256, \"latest_date\": anchor}\n    if case.gold_sql is not None:\n        record.update(execute_reference(conn, case.gold_sql, anchor))\n        return record\n    record.update({\"gold_sql\": None, \"params\": None,\n                   \"expected_columns\": None, \"expected_rows\": None,\n                   \"expected_clarification\": case.clarification,\n                   \"clarified_question\": case.clarified_question,\n                   \"resolved_gold_sql\": case.resolved_gold_sql,\n                   \"resolved_params\": parameters(case.resolved_gold_sql, anchor)})\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:72",
      "kind": "block",
      "title": "Execute resolved SQL only in explicit gold-building mode",
      "path": "src/chinook_gold/gold.py",
      "blockId": "src/chinook_gold/gold.py#block8",
      "phase": "06 · Execute and export gold results",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n\n\ndef case_by_id(case_id: str) -> Case:\n    for case in CASES:\n        if case.id == case_id:\n            return case\n    raise ValueError(\"Unknown case ID.\")\n\n\ndef parameters(sql: str, anchor: str) -> dict[str, str]:\n    return {\"latest_date\": anchor} if \":latest_date\" in sql else {}\n\n\ndef execute_reference(conn, sql: str, anchor: str) -> dict:\n    params = parameters(sql, anchor)\n    result = fetch_result(conn, sql, params)\n    return {\"gold_sql\": sql, \"params\": params,\n            \"expected_columns\": result.columns, \"expected_rows\": result.rows}\n\n\ndef record_for_case(conn, case: Case, anchor: str, *, resolve: bool = False) -> dict:\n    record = {\"id\": case.id, \"type\": case.category, \"question\": case.question,\n              \"order_sensitive\": case.order_sensitive, \"dataset_version\": DATASET_VERSION,\n              \"source_sha256\": SOURCE_SHA256, \"latest_date\": anchor}\n    if case.gold_sql is not None:\n        record.update(execute_reference(conn, case.gold_sql, anchor))\n        return record\n    record.update({\"gold_sql\": None, \"params\": None,\n                   \"expected_columns\": None, \"expected_rows\": None,\n                   \"expected_clarification\": case.clarification,\n                   \"clarified_question\": case.clarified_question,\n                   \"resolved_gold_sql\": case.resolved_gold_sql,\n                   \"resolved_params\": parameters(case.resolved_gold_sql, anchor)})\n    if resolve:\n        resolved = execute_reference(conn, case.resolved_gold_sql, anchor)\n        record[\"resolved_expected_columns\"] = resolved[\"expected_columns\"]\n        record[\"resolved_expected_rows\"] = resolved[\"expected_rows\"]\n    return record\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Preview one case without resolving ambiguity",
      "path": "src/chinook_gold/gold.py",
      "blockId": "src/chinook_gold/gold.py#block9",
      "phase": "06 · Execute and export gold results",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n\n\ndef case_by_id(case_id: str) -> Case:\n    for case in CASES:\n        if case.id == case_id:\n            return case\n    raise ValueError(\"Unknown case ID.\")\n\n\ndef parameters(sql: str, anchor: str) -> dict[str, str]:\n    return {\"latest_date\": anchor} if \":latest_date\" in sql else {}\n\n\ndef execute_reference(conn, sql: str, anchor: str) -> dict:\n    params = parameters(sql, anchor)\n    result = fetch_result(conn, sql, params)\n    return {\"gold_sql\": sql, \"params\": params,\n            \"expected_columns\": result.columns, \"expected_rows\": result.rows}\n\n\ndef record_for_case(conn, case: Case, anchor: str, *, resolve: bool = False) -> dict:\n    record = {\"id\": case.id, \"type\": case.category, \"question\": case.question,\n              \"order_sensitive\": case.order_sensitive, \"dataset_version\": DATASET_VERSION,\n              \"source_sha256\": SOURCE_SHA256, \"latest_date\": anchor}\n    if case.gold_sql is not None:\n        record.update(execute_reference(conn, case.gold_sql, anchor))\n        return record\n    record.update({\"gold_sql\": None, \"params\": None,\n                   \"expected_columns\": None, \"expected_rows\": None,\n                   \"expected_clarification\": case.clarification,\n                   \"clarified_question\": case.clarified_question,\n                   \"resolved_gold_sql\": case.resolved_gold_sql,\n                   \"resolved_params\": parameters(case.resolved_gold_sql, anchor)})\n    if resolve:\n        resolved = execute_reference(conn, case.resolved_gold_sql, anchor)\n        record[\"resolved_expected_columns\"] = resolved[\"expected_columns\"]\n        record[\"resolved_expected_rows\"] = resolved[\"expected_rows\"]\n    return record\n\n\ndef preview_case(path: Path, case_id: str) -> dict:\n    case = case_by_id(case_id)\n    with closing(open_readonly(path)) as conn:\n        return record_for_case(conn, case, latest_date(conn))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
      "kind": "block",
      "title": "Build all records against one date anchor",
      "path": "src/chinook_gold/gold.py",
      "blockId": "src/chinook_gold/gold.py#block10",
      "phase": "06 · Execute and export gold results",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n\n\ndef case_by_id(case_id: str) -> Case:\n    for case in CASES:\n        if case.id == case_id:\n            return case\n    raise ValueError(\"Unknown case ID.\")\n\n\ndef parameters(sql: str, anchor: str) -> dict[str, str]:\n    return {\"latest_date\": anchor} if \":latest_date\" in sql else {}\n\n\ndef execute_reference(conn, sql: str, anchor: str) -> dict:\n    params = parameters(sql, anchor)\n    result = fetch_result(conn, sql, params)\n    return {\"gold_sql\": sql, \"params\": params,\n            \"expected_columns\": result.columns, \"expected_rows\": result.rows}\n\n\ndef record_for_case(conn, case: Case, anchor: str, *, resolve: bool = False) -> dict:\n    record = {\"id\": case.id, \"type\": case.category, \"question\": case.question,\n              \"order_sensitive\": case.order_sensitive, \"dataset_version\": DATASET_VERSION,\n              \"source_sha256\": SOURCE_SHA256, \"latest_date\": anchor}\n    if case.gold_sql is not None:\n        record.update(execute_reference(conn, case.gold_sql, anchor))\n        return record\n    record.update({\"gold_sql\": None, \"params\": None,\n                   \"expected_columns\": None, \"expected_rows\": None,\n                   \"expected_clarification\": case.clarification,\n                   \"clarified_question\": case.clarified_question,\n                   \"resolved_gold_sql\": case.resolved_gold_sql,\n                   \"resolved_params\": parameters(case.resolved_gold_sql, anchor)})\n    if resolve:\n        resolved = execute_reference(conn, case.resolved_gold_sql, anchor)\n        record[\"resolved_expected_columns\"] = resolved[\"expected_columns\"]\n        record[\"resolved_expected_rows\"] = resolved[\"expected_rows\"]\n    return record\n\n\ndef preview_case(path: Path, case_id: str) -> dict:\n    case = case_by_id(case_id)\n    with closing(open_readonly(path)) as conn:\n        return record_for_case(conn, case, latest_date(conn))\n\n\ndef build_records(path: Path) -> list[dict]:\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        anchor = latest_date(conn)\n        return [record_for_case(conn, case, anchor, resolve=True) for case in CASES]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:75",
      "kind": "block",
      "title": "Write the benchmark as JSON Lines without overwriting",
      "path": "src/chinook_gold/gold.py",
      "blockId": "src/chinook_gold/gold.py#block11",
      "phase": "06 · Execute and export gold results",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n\n\ndef case_by_id(case_id: str) -> Case:\n    for case in CASES:\n        if case.id == case_id:\n            return case\n    raise ValueError(\"Unknown case ID.\")\n\n\ndef parameters(sql: str, anchor: str) -> dict[str, str]:\n    return {\"latest_date\": anchor} if \":latest_date\" in sql else {}\n\n\ndef execute_reference(conn, sql: str, anchor: str) -> dict:\n    params = parameters(sql, anchor)\n    result = fetch_result(conn, sql, params)\n    return {\"gold_sql\": sql, \"params\": params,\n            \"expected_columns\": result.columns, \"expected_rows\": result.rows}\n\n\ndef record_for_case(conn, case: Case, anchor: str, *, resolve: bool = False) -> dict:\n    record = {\"id\": case.id, \"type\": case.category, \"question\": case.question,\n              \"order_sensitive\": case.order_sensitive, \"dataset_version\": DATASET_VERSION,\n              \"source_sha256\": SOURCE_SHA256, \"latest_date\": anchor}\n    if case.gold_sql is not None:\n        record.update(execute_reference(conn, case.gold_sql, anchor))\n        return record\n    record.update({\"gold_sql\": None, \"params\": None,\n                   \"expected_columns\": None, \"expected_rows\": None,\n                   \"expected_clarification\": case.clarification,\n                   \"clarified_question\": case.clarified_question,\n                   \"resolved_gold_sql\": case.resolved_gold_sql,\n                   \"resolved_params\": parameters(case.resolved_gold_sql, anchor)})\n    if resolve:\n        resolved = execute_reference(conn, case.resolved_gold_sql, anchor)\n        record[\"resolved_expected_columns\"] = resolved[\"expected_columns\"]\n        record[\"resolved_expected_rows\"] = resolved[\"expected_rows\"]\n    return record\n\n\ndef preview_case(path: Path, case_id: str) -> dict:\n    case = case_by_id(case_id)\n    with closing(open_readonly(path)) as conn:\n        return record_for_case(conn, case, latest_date(conn))\n\n\ndef build_records(path: Path) -> list[dict]:\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        anchor = latest_date(conn)\n        return [record_for_case(conn, case, anchor, resolve=True) for case in CASES]\n\n\ndef write_gold(path: Path, output: Path) -> dict:\n    records = build_records(path)\n    with output.open(\"x\", encoding=\"utf-8\") as handle:\n        for record in records:\n            handle.write(json.dumps(record, ensure_ascii=False) + \"\\n\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "block",
      "title": "Summarize counts from actual generated records",
      "path": "src/chinook_gold/gold.py",
      "blockId": "src/chinook_gold/gold.py#block12",
      "phase": "06 · Execute and export gold results",
      "snapshot": "import json\nfrom contextlib import closing\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .cases import CASES, Case\nfrom .database import DATASET_VERSION, SOURCE_SHA256, fetch_result, latest_date\n\n\ndef case_by_id(case_id: str) -> Case:\n    for case in CASES:\n        if case.id == case_id:\n            return case\n    raise ValueError(\"Unknown case ID.\")\n\n\ndef parameters(sql: str, anchor: str) -> dict[str, str]:\n    return {\"latest_date\": anchor} if \":latest_date\" in sql else {}\n\n\ndef execute_reference(conn, sql: str, anchor: str) -> dict:\n    params = parameters(sql, anchor)\n    result = fetch_result(conn, sql, params)\n    return {\"gold_sql\": sql, \"params\": params,\n            \"expected_columns\": result.columns, \"expected_rows\": result.rows}\n\n\ndef record_for_case(conn, case: Case, anchor: str, *, resolve: bool = False) -> dict:\n    record = {\"id\": case.id, \"type\": case.category, \"question\": case.question,\n              \"order_sensitive\": case.order_sensitive, \"dataset_version\": DATASET_VERSION,\n              \"source_sha256\": SOURCE_SHA256, \"latest_date\": anchor}\n    if case.gold_sql is not None:\n        record.update(execute_reference(conn, case.gold_sql, anchor))\n        return record\n    record.update({\"gold_sql\": None, \"params\": None,\n                   \"expected_columns\": None, \"expected_rows\": None,\n                   \"expected_clarification\": case.clarification,\n                   \"clarified_question\": case.clarified_question,\n                   \"resolved_gold_sql\": case.resolved_gold_sql,\n                   \"resolved_params\": parameters(case.resolved_gold_sql, anchor)})\n    if resolve:\n        resolved = execute_reference(conn, case.resolved_gold_sql, anchor)\n        record[\"resolved_expected_columns\"] = resolved[\"expected_columns\"]\n        record[\"resolved_expected_rows\"] = resolved[\"expected_rows\"]\n    return record\n\n\ndef preview_case(path: Path, case_id: str) -> dict:\n    case = case_by_id(case_id)\n    with closing(open_readonly(path)) as conn:\n        return record_for_case(conn, case, latest_date(conn))\n\n\ndef build_records(path: Path) -> list[dict]:\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        anchor = latest_date(conn)\n        return [record_for_case(conn, case, anchor, resolve=True) for case in CASES]\n\n\ndef write_gold(path: Path, output: Path) -> dict:\n    records = build_records(path)\n    with output.open(\"x\", encoding=\"utf-8\") as handle:\n        for record in records:\n            handle.write(json.dumps(record, ensure_ascii=False) + \"\\n\")\n    counts = {category: sum(r[\"type\"] == category for r in records)\n              for category in (\"single_table\", \"join_aggregation\", \"time_comparison\", \"ambiguous\")}\n    return {\"total\": len(records),\n            \"answerable\": sum(r[\"gold_sql\"] is not None for r in records),\n            \"categories\": counts, \"latest_date\": records[0][\"latest_date\"]}\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/chinook_gold/cli.py",
      "kind": "file",
      "title": "Create the installed explorer command",
      "path": "src/chinook_gold/cli.py",
      "blockId": null,
      "phase": "06 · Execute and export gold results",
      "snapshot": "",
      "command": "touch src/chinook_gold/cli.py",
      "output": "Expected: empty src/chinook_gold/cli.py created."
    },
    {
      "id": "step:78",
      "kind": "block",
      "title": "Import command handling and database operations",
      "path": "src/chinook_gold/cli.py",
      "blockId": "src/chinook_gold/cli.py#block1",
      "phase": "06 · Execute and export gold results",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:79",
      "kind": "block",
      "title": "Connect the explorer and gold modules",
      "path": "src/chinook_gold/cli.py",
      "blockId": "src/chinook_gold/cli.py#block2",
      "phase": "06 · Execute and export gold results",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .database import initialize, list_tables, describe_table, latest_date\nfrom .gold import preview_case, write_gold\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:80",
      "kind": "block",
      "title": "Define required actions and database paths",
      "path": "src/chinook_gold/cli.py",
      "blockId": "src/chinook_gold/cli.py#block3",
      "phase": "06 · Execute and export gold results",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .database import initialize, list_tables, describe_table, latest_date\nfrom .gold import preview_case, write_gold\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore Chinook and execute authored gold cases.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    for action in (\"init\", \"explore\", \"schema\", \"case\", \"build-gold\"):\n        sub = actions.add_parser(action)\n        sub.add_argument(\"db\", type=Path)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:81",
      "kind": "block",
      "title": "Add action-specific arguments",
      "path": "src/chinook_gold/cli.py",
      "blockId": "src/chinook_gold/cli.py#block4",
      "phase": "06 · Execute and export gold results",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .database import initialize, list_tables, describe_table, latest_date\nfrom .gold import preview_case, write_gold\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore Chinook and execute authored gold cases.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    for action in (\"init\", \"explore\", \"schema\", \"case\", \"build-gold\"):\n        sub = actions.add_parser(action)\n        sub.add_argument(\"db\", type=Path)\n        if action == \"schema\":\n            sub.add_argument(\"table\")\n        if action == \"case\":\n            sub.add_argument(\"case_id\")\n        if action == \"build-gold\":\n            sub.add_argument(\"output\", type=Path)\n    args = parser.parse_args()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:82",
      "kind": "block",
      "title": "Dispatch initialization and read-only exploration",
      "path": "src/chinook_gold/cli.py",
      "blockId": "src/chinook_gold/cli.py#block5",
      "phase": "06 · Execute and export gold results",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .database import initialize, list_tables, describe_table, latest_date\nfrom .gold import preview_case, write_gold\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore Chinook and execute authored gold cases.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    for action in (\"init\", \"explore\", \"schema\", \"case\", \"build-gold\"):\n        sub = actions.add_parser(action)\n        sub.add_argument(\"db\", type=Path)\n        if action == \"schema\":\n            sub.add_argument(\"table\")\n        if action == \"case\":\n            sub.add_argument(\"case_id\")\n        if action == \"build-gold\":\n            sub.add_argument(\"output\", type=Path)\n    args = parser.parse_args()\n    try:\n        if args.action == \"init\":\n            initialize(args.db)\n            result = {\"created\": True, \"tables\": len(list_tables(args.db))}\n        elif args.action == \"explore\":\n            with closing(open_readonly(args.db)) as conn:\n                result = {\"tables\": list_tables(args.db), \"latest_date\": latest_date(conn)}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:83",
      "kind": "block",
      "title": "Dispatch schema, case preview and export",
      "path": "src/chinook_gold/cli.py",
      "blockId": "src/chinook_gold/cli.py#block6",
      "phase": "06 · Execute and export gold results",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .database import initialize, list_tables, describe_table, latest_date\nfrom .gold import preview_case, write_gold\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore Chinook and execute authored gold cases.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    for action in (\"init\", \"explore\", \"schema\", \"case\", \"build-gold\"):\n        sub = actions.add_parser(action)\n        sub.add_argument(\"db\", type=Path)\n        if action == \"schema\":\n            sub.add_argument(\"table\")\n        if action == \"case\":\n            sub.add_argument(\"case_id\")\n        if action == \"build-gold\":\n            sub.add_argument(\"output\", type=Path)\n    args = parser.parse_args()\n    try:\n        if args.action == \"init\":\n            initialize(args.db)\n            result = {\"created\": True, \"tables\": len(list_tables(args.db))}\n        elif args.action == \"explore\":\n            with closing(open_readonly(args.db)) as conn:\n                result = {\"tables\": list_tables(args.db), \"latest_date\": latest_date(conn)}\n        elif args.action == \"schema\":\n            result = asdict(describe_table(args.db, args.table))\n        elif args.action == \"case\":\n            result = preview_case(args.db, args.case_id)\n        else:\n            result = write_gold(args.db, args.output)\n        print(json.dumps(result, ensure_ascii=False))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:84",
      "kind": "block",
      "title": "Report controlled operation failures",
      "path": "src/chinook_gold/cli.py",
      "blockId": "src/chinook_gold/cli.py#block7",
      "phase": "06 · Execute and export gold results",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom store_sql.database import open_readonly\nfrom .database import initialize, list_tables, describe_table, latest_date\nfrom .gold import preview_case, write_gold\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Explore Chinook and execute authored gold cases.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    for action in (\"init\", \"explore\", \"schema\", \"case\", \"build-gold\"):\n        sub = actions.add_parser(action)\n        sub.add_argument(\"db\", type=Path)\n        if action == \"schema\":\n            sub.add_argument(\"table\")\n        if action == \"case\":\n            sub.add_argument(\"case_id\")\n        if action == \"build-gold\":\n            sub.add_argument(\"output\", type=Path)\n    args = parser.parse_args()\n    try:\n        if args.action == \"init\":\n            initialize(args.db)\n            result = {\"created\": True, \"tables\": len(list_tables(args.db))}\n        elif args.action == \"explore\":\n            with closing(open_readonly(args.db)) as conn:\n                result = {\"tables\": list_tables(args.db), \"latest_date\": latest_date(conn)}\n        elif args.action == \"schema\":\n            result = asdict(describe_table(args.db, args.table))\n        elif args.action == \"case\":\n            result = preview_case(args.db, args.case_id)\n        else:\n            result = write_gold(args.db, args.output)\n        print(json.dumps(result, ensure_ascii=False))\n    except (OSError, ValueError, sqlite3.Error) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:tests/test_gold.py",
      "kind": "file",
      "title": "Create independent benchmark tests",
      "path": "tests/test_gold.py",
      "blockId": null,
      "phase": "07 · Verify the benchmark",
      "snapshot": "",
      "command": "touch tests/test_gold.py",
      "output": "Expected: empty tests/test_gold.py created."
    },
    {
      "id": "step:86",
      "kind": "block",
      "title": "Import actual upstream and benchmark interfaces",
      "path": "tests/test_gold.py",
      "blockId": "tests/test_gold.py#block1",
      "phase": "07 · Verify the benchmark",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:87",
      "kind": "block",
      "title": "Import actual initialization and gold functions",
      "path": "tests/test_gold.py",
      "blockId": "tests/test_gold.py#block2",
      "phase": "07 · Verify the benchmark",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:88",
      "kind": "block",
      "title": "Initialize the pinned fixture for isolated tests",
      "path": "tests/test_gold.py",
      "blockId": "tests/test_gold.py#block3",
      "phase": "07 · Verify the benchmark",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:89",
      "kind": "block",
      "title": "Verify real table and schema metadata",
      "path": "tests/test_gold.py",
      "blockId": "tests/test_gold.py#block4",
      "phase": "07 · Verify the benchmark",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:90",
      "kind": "block",
      "title": "Verify the exact category mix and case IDs",
      "path": "tests/test_gold.py",
      "blockId": "tests/test_gold.py#block5",
      "phase": "07 · Verify the benchmark",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:91",
      "kind": "block",
      "title": "Verify independent known single-table and aggregate totals",
      "path": "tests/test_gold.py",
      "blockId": "tests/test_gold.py#block6",
      "phase": "07 · Verify the benchmark",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:92",
      "kind": "block",
      "title": "Verify an actual grouped rank with stable tie-breaking",
      "path": "tests/test_gold.py",
      "blockId": "tests/test_gold.py#block7",
      "phase": "07 · Verify the benchmark",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:93",
      "kind": "block",
      "title": "Verify unresolved previews never return answer rows",
      "path": "tests/test_gold.py",
      "blockId": "tests/test_gold.py#block8",
      "phase": "07 · Verify the benchmark",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:94",
      "kind": "block",
      "title": "Verify all thirty executed and unresolved records",
      "path": "tests/test_gold.py",
      "blockId": "tests/test_gold.py#block9",
      "phase": "07 · Verify the benchmark",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n\n\ndef test_build_records(db):\n    records = build_records(db)\n    assert sum(r[\"gold_sql\"] is not None for r in records) == 27\n    assert all(r[\"expected_columns\"] is not None for r in records[:27])\n    assert all(r[\"expected_rows\"] is None and r[\"resolved_expected_rows\"] is not None\n               for r in records[27:])\n    assert {r[\"latest_date\"] for r in records} == {\"2025-12-22\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:95",
      "kind": "block",
      "title": "Verify time queries bind the observed latest date",
      "path": "tests/test_gold.py",
      "blockId": "tests/test_gold.py#block10",
      "phase": "07 · Verify the benchmark",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n\n\ndef test_build_records(db):\n    records = build_records(db)\n    assert sum(r[\"gold_sql\"] is not None for r in records) == 27\n    assert all(r[\"expected_columns\"] is not None for r in records[:27])\n    assert all(r[\"expected_rows\"] is None and r[\"resolved_expected_rows\"] is not None\n               for r in records[27:])\n    assert {r[\"latest_date\"] for r in records} == {\"2025-12-22\"}\n\n\ndef test_time_anchor(db):\n    with closing(open_readonly(db)) as conn:\n        assert latest_date(conn) == \"2025-12-22\"\n    for case in CASES:\n        if case.category == \"time_comparison\":\n            record = preview_case(db, case.id)\n            assert record[\"params\"] == {\"latest_date\": \"2025-12-22\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:96",
      "kind": "block",
      "title": "Prove the anchor changes when the data changes",
      "path": "tests/test_gold.py",
      "blockId": "tests/test_gold.py#block11",
      "phase": "07 · Verify the benchmark",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n\n\ndef test_build_records(db):\n    records = build_records(db)\n    assert sum(r[\"gold_sql\"] is not None for r in records) == 27\n    assert all(r[\"expected_columns\"] is not None for r in records[:27])\n    assert all(r[\"expected_rows\"] is None and r[\"resolved_expected_rows\"] is not None\n               for r in records[27:])\n    assert {r[\"latest_date\"] for r in records} == {\"2025-12-22\"}\n\n\ndef test_time_anchor(db):\n    with closing(open_readonly(db)) as conn:\n        assert latest_date(conn) == \"2025-12-22\"\n    for case in CASES:\n        if case.category == \"time_comparison\":\n            record = preview_case(db, case.id)\n            assert record[\"params\"] == {\"latest_date\": \"2025-12-22\"}\n\n\ndef test_changed_date_anchor(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-01-15 00:00:00' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert preview_case(path, \"T01\")[\"params\"] == {\"latest_date\": \"2030-01-15\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:97",
      "kind": "block",
      "title": "Prove read-only writes fail and preserve source rows",
      "path": "tests/test_gold.py",
      "blockId": "tests/test_gold.py#block12",
      "phase": "07 · Verify the benchmark",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n\n\ndef test_build_records(db):\n    records = build_records(db)\n    assert sum(r[\"gold_sql\"] is not None for r in records) == 27\n    assert all(r[\"expected_columns\"] is not None for r in records[:27])\n    assert all(r[\"expected_rows\"] is None and r[\"resolved_expected_rows\"] is not None\n               for r in records[27:])\n    assert {r[\"latest_date\"] for r in records} == {\"2025-12-22\"}\n\n\ndef test_time_anchor(db):\n    with closing(open_readonly(db)) as conn:\n        assert latest_date(conn) == \"2025-12-22\"\n    for case in CASES:\n        if case.category == \"time_comparison\":\n            record = preview_case(db, case.id)\n            assert record[\"params\"] == {\"latest_date\": \"2025-12-22\"}\n\n\ndef test_changed_date_anchor(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-01-15 00:00:00' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert preview_case(path, \"T01\")[\"params\"] == {\"latest_date\": \"2030-01-15\"}\n\n\ndef test_readonly(db):\n    before = db.read_bytes()\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Genre SET Name = 'test' WHERE GenreId = 1\")\n    assert db.read_bytes() == before\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:98",
      "kind": "block",
      "title": "Verify unknown identifiers and table names fail",
      "path": "tests/test_gold.py",
      "blockId": "tests/test_gold.py#block13",
      "phase": "07 · Verify the benchmark",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n\n\ndef test_build_records(db):\n    records = build_records(db)\n    assert sum(r[\"gold_sql\"] is not None for r in records) == 27\n    assert all(r[\"expected_columns\"] is not None for r in records[:27])\n    assert all(r[\"expected_rows\"] is None and r[\"resolved_expected_rows\"] is not None\n               for r in records[27:])\n    assert {r[\"latest_date\"] for r in records} == {\"2025-12-22\"}\n\n\ndef test_time_anchor(db):\n    with closing(open_readonly(db)) as conn:\n        assert latest_date(conn) == \"2025-12-22\"\n    for case in CASES:\n        if case.category == \"time_comparison\":\n            record = preview_case(db, case.id)\n            assert record[\"params\"] == {\"latest_date\": \"2025-12-22\"}\n\n\ndef test_changed_date_anchor(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-01-15 00:00:00' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert preview_case(path, \"T01\")[\"params\"] == {\"latest_date\": \"2030-01-15\"}\n\n\ndef test_readonly(db):\n    before = db.read_bytes()\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Genre SET Name = 'test' WHERE GenreId = 1\")\n    assert db.read_bytes() == before\n\n\ndef test_unknown_case(db):\n    with pytest.raises(ValueError, match=\"Unknown case\"):\n        preview_case(db, \"invented\")\n\n\ndef test_unknown_table(db):\n    with pytest.raises(ValueError, match=\"Unknown table\"):\n        describe_table(db, \"invented\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:99",
      "kind": "block",
      "title": "Verify setup and exported dataset are not overwritten",
      "path": "tests/test_gold.py",
      "blockId": "tests/test_gold.py#block14",
      "phase": "07 · Verify the benchmark",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n\n\ndef test_build_records(db):\n    records = build_records(db)\n    assert sum(r[\"gold_sql\"] is not None for r in records) == 27\n    assert all(r[\"expected_columns\"] is not None for r in records[:27])\n    assert all(r[\"expected_rows\"] is None and r[\"resolved_expected_rows\"] is not None\n               for r in records[27:])\n    assert {r[\"latest_date\"] for r in records} == {\"2025-12-22\"}\n\n\ndef test_time_anchor(db):\n    with closing(open_readonly(db)) as conn:\n        assert latest_date(conn) == \"2025-12-22\"\n    for case in CASES:\n        if case.category == \"time_comparison\":\n            record = preview_case(db, case.id)\n            assert record[\"params\"] == {\"latest_date\": \"2025-12-22\"}\n\n\ndef test_changed_date_anchor(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-01-15 00:00:00' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert preview_case(path, \"T01\")[\"params\"] == {\"latest_date\": \"2030-01-15\"}\n\n\ndef test_readonly(db):\n    before = db.read_bytes()\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Genre SET Name = 'test' WHERE GenreId = 1\")\n    assert db.read_bytes() == before\n\n\ndef test_unknown_case(db):\n    with pytest.raises(ValueError, match=\"Unknown case\"):\n        preview_case(db, \"invented\")\n\n\ndef test_unknown_table(db):\n    with pytest.raises(ValueError, match=\"Unknown table\"):\n        describe_table(db, \"invented\")\n\n\ndef test_no_overwrite(db, tmp_path):\n    before = db.read_bytes()\n    with pytest.raises(FileExistsError):\n        initialize(db)\n    assert db.read_bytes() == before\n    output = tmp_path / \"gold.jsonl\"\n    write_gold(db, output)\n    original = output.read_bytes()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:100",
      "kind": "block",
      "title": "Verify exclusive gold export retains its original bytes",
      "path": "tests/test_gold.py",
      "blockId": "tests/test_gold.py#block15",
      "phase": "07 · Verify the benchmark",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n\n\ndef test_build_records(db):\n    records = build_records(db)\n    assert sum(r[\"gold_sql\"] is not None for r in records) == 27\n    assert all(r[\"expected_columns\"] is not None for r in records[:27])\n    assert all(r[\"expected_rows\"] is None and r[\"resolved_expected_rows\"] is not None\n               for r in records[27:])\n    assert {r[\"latest_date\"] for r in records} == {\"2025-12-22\"}\n\n\ndef test_time_anchor(db):\n    with closing(open_readonly(db)) as conn:\n        assert latest_date(conn) == \"2025-12-22\"\n    for case in CASES:\n        if case.category == \"time_comparison\":\n            record = preview_case(db, case.id)\n            assert record[\"params\"] == {\"latest_date\": \"2025-12-22\"}\n\n\ndef test_changed_date_anchor(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-01-15 00:00:00' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert preview_case(path, \"T01\")[\"params\"] == {\"latest_date\": \"2030-01-15\"}\n\n\ndef test_readonly(db):\n    before = db.read_bytes()\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Genre SET Name = 'test' WHERE GenreId = 1\")\n    assert db.read_bytes() == before\n\n\ndef test_unknown_case(db):\n    with pytest.raises(ValueError, match=\"Unknown case\"):\n        preview_case(db, \"invented\")\n\n\ndef test_unknown_table(db):\n    with pytest.raises(ValueError, match=\"Unknown table\"):\n        describe_table(db, \"invented\")\n\n\ndef test_no_overwrite(db, tmp_path):\n    before = db.read_bytes()\n    with pytest.raises(FileExistsError):\n        initialize(db)\n    assert db.read_bytes() == before\n    output = tmp_path / \"gold.jsonl\"\n    write_gold(db, output)\n    original = output.read_bytes()\n    with pytest.raises(FileExistsError):\n        write_gold(db, output)\n    assert output.read_bytes() == original\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:101",
      "kind": "block",
      "title": "Regenerate and compare the committed gold JSONL",
      "path": "tests/test_gold.py",
      "blockId": "tests/test_gold.py#block16",
      "phase": "07 · Verify the benchmark",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n\n\ndef test_build_records(db):\n    records = build_records(db)\n    assert sum(r[\"gold_sql\"] is not None for r in records) == 27\n    assert all(r[\"expected_columns\"] is not None for r in records[:27])\n    assert all(r[\"expected_rows\"] is None and r[\"resolved_expected_rows\"] is not None\n               for r in records[27:])\n    assert {r[\"latest_date\"] for r in records} == {\"2025-12-22\"}\n\n\ndef test_time_anchor(db):\n    with closing(open_readonly(db)) as conn:\n        assert latest_date(conn) == \"2025-12-22\"\n    for case in CASES:\n        if case.category == \"time_comparison\":\n            record = preview_case(db, case.id)\n            assert record[\"params\"] == {\"latest_date\": \"2025-12-22\"}\n\n\ndef test_changed_date_anchor(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-01-15 00:00:00' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert preview_case(path, \"T01\")[\"params\"] == {\"latest_date\": \"2030-01-15\"}\n\n\ndef test_readonly(db):\n    before = db.read_bytes()\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Genre SET Name = 'test' WHERE GenreId = 1\")\n    assert db.read_bytes() == before\n\n\ndef test_unknown_case(db):\n    with pytest.raises(ValueError, match=\"Unknown case\"):\n        preview_case(db, \"invented\")\n\n\ndef test_unknown_table(db):\n    with pytest.raises(ValueError, match=\"Unknown table\"):\n        describe_table(db, \"invented\")\n\n\ndef test_no_overwrite(db, tmp_path):\n    before = db.read_bytes()\n    with pytest.raises(FileExistsError):\n        initialize(db)\n    assert db.read_bytes() == before\n    output = tmp_path / \"gold.jsonl\"\n    write_gold(db, output)\n    original = output.read_bytes()\n    with pytest.raises(FileExistsError):\n        write_gold(db, output)\n    assert output.read_bytes() == original\n\n\ndef test_committed_gold_matches(db, tmp_path):\n    saved = Path(__file__).resolve().parents[1] / \"evals/sql_eval.jsonl\"\n    generated = tmp_path / \"regenerated.jsonl\"\n    summary = write_gold(db, generated)\n    assert summary[\"answerable\"] == 27 and summary[\"total\"] == 30\n    read = lambda path: [json.loads(line) for line in path.read_text(encoding=\"utf-8\").splitlines()]\n    assert read(generated) == read(saved)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:102",
      "kind": "block",
      "title": "Verify read-only mode does not create missing files",
      "path": "tests/test_gold.py",
      "blockId": "tests/test_gold.py#block17",
      "phase": "07 · Verify the benchmark",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n\n\ndef test_build_records(db):\n    records = build_records(db)\n    assert sum(r[\"gold_sql\"] is not None for r in records) == 27\n    assert all(r[\"expected_columns\"] is not None for r in records[:27])\n    assert all(r[\"expected_rows\"] is None and r[\"resolved_expected_rows\"] is not None\n               for r in records[27:])\n    assert {r[\"latest_date\"] for r in records} == {\"2025-12-22\"}\n\n\ndef test_time_anchor(db):\n    with closing(open_readonly(db)) as conn:\n        assert latest_date(conn) == \"2025-12-22\"\n    for case in CASES:\n        if case.category == \"time_comparison\":\n            record = preview_case(db, case.id)\n            assert record[\"params\"] == {\"latest_date\": \"2025-12-22\"}\n\n\ndef test_changed_date_anchor(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-01-15 00:00:00' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert preview_case(path, \"T01\")[\"params\"] == {\"latest_date\": \"2030-01-15\"}\n\n\ndef test_readonly(db):\n    before = db.read_bytes()\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Genre SET Name = 'test' WHERE GenreId = 1\")\n    assert db.read_bytes() == before\n\n\ndef test_unknown_case(db):\n    with pytest.raises(ValueError, match=\"Unknown case\"):\n        preview_case(db, \"invented\")\n\n\ndef test_unknown_table(db):\n    with pytest.raises(ValueError, match=\"Unknown table\"):\n        describe_table(db, \"invented\")\n\n\ndef test_no_overwrite(db, tmp_path):\n    before = db.read_bytes()\n    with pytest.raises(FileExistsError):\n        initialize(db)\n    assert db.read_bytes() == before\n    output = tmp_path / \"gold.jsonl\"\n    write_gold(db, output)\n    original = output.read_bytes()\n    with pytest.raises(FileExistsError):\n        write_gold(db, output)\n    assert output.read_bytes() == original\n\n\ndef test_committed_gold_matches(db, tmp_path):\n    saved = Path(__file__).resolve().parents[1] / \"evals/sql_eval.jsonl\"\n    generated = tmp_path / \"regenerated.jsonl\"\n    summary = write_gold(db, generated)\n    assert summary[\"answerable\"] == 27 and summary[\"total\"] == 30\n    read = lambda path: [json.loads(line) for line in path.read_text(encoding=\"utf-8\").splitlines()]\n    assert read(generated) == read(saved)\n\n\ndef test_missing_database(tmp_path):\n    path = tmp_path / \"missing.db\"\n    with pytest.raises(sqlite3.OperationalError):\n        preview_case(path, \"S01\")\n    assert not path.exists()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:103",
      "kind": "block",
      "title": "Prove unresolved preview never executes reference SQL",
      "path": "tests/test_gold.py",
      "blockId": "tests/test_gold.py#block18",
      "phase": "07 · Verify the benchmark",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n\n\ndef test_build_records(db):\n    records = build_records(db)\n    assert sum(r[\"gold_sql\"] is not None for r in records) == 27\n    assert all(r[\"expected_columns\"] is not None for r in records[:27])\n    assert all(r[\"expected_rows\"] is None and r[\"resolved_expected_rows\"] is not None\n               for r in records[27:])\n    assert {r[\"latest_date\"] for r in records} == {\"2025-12-22\"}\n\n\ndef test_time_anchor(db):\n    with closing(open_readonly(db)) as conn:\n        assert latest_date(conn) == \"2025-12-22\"\n    for case in CASES:\n        if case.category == \"time_comparison\":\n            record = preview_case(db, case.id)\n            assert record[\"params\"] == {\"latest_date\": \"2025-12-22\"}\n\n\ndef test_changed_date_anchor(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-01-15 00:00:00' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert preview_case(path, \"T01\")[\"params\"] == {\"latest_date\": \"2030-01-15\"}\n\n\ndef test_readonly(db):\n    before = db.read_bytes()\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Genre SET Name = 'test' WHERE GenreId = 1\")\n    assert db.read_bytes() == before\n\n\ndef test_unknown_case(db):\n    with pytest.raises(ValueError, match=\"Unknown case\"):\n        preview_case(db, \"invented\")\n\n\ndef test_unknown_table(db):\n    with pytest.raises(ValueError, match=\"Unknown table\"):\n        describe_table(db, \"invented\")\n\n\ndef test_no_overwrite(db, tmp_path):\n    before = db.read_bytes()\n    with pytest.raises(FileExistsError):\n        initialize(db)\n    assert db.read_bytes() == before\n    output = tmp_path / \"gold.jsonl\"\n    write_gold(db, output)\n    original = output.read_bytes()\n    with pytest.raises(FileExistsError):\n        write_gold(db, output)\n    assert output.read_bytes() == original\n\n\ndef test_committed_gold_matches(db, tmp_path):\n    saved = Path(__file__).resolve().parents[1] / \"evals/sql_eval.jsonl\"\n    generated = tmp_path / \"regenerated.jsonl\"\n    summary = write_gold(db, generated)\n    assert summary[\"answerable\"] == 27 and summary[\"total\"] == 30\n    read = lambda path: [json.loads(line) for line in path.read_text(encoding=\"utf-8\").splitlines()]\n    assert read(generated) == read(saved)\n\n\ndef test_missing_database(tmp_path):\n    path = tmp_path / \"missing.db\"\n    with pytest.raises(sqlite3.OperationalError):\n        preview_case(path, \"S01\")\n    assert not path.exists()\n\n\ndef test_ambiguous_does_not_execute(db, monkeypatch):\n    def unexpected(*args, **kwargs):\n        raise AssertionError(\"Reference SQL executed for unresolved question.\")\n    monkeypatch.setattr(\"chinook_gold.gold.execute_reference\", unexpected)\n    assert preview_case(db, \"A01\")[\"expected_clarification\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:104",
      "kind": "block",
      "title": "Verify independently checkable temporal and empty results",
      "path": "tests/test_gold.py",
      "blockId": "tests/test_gold.py#block19",
      "phase": "07 · Verify the benchmark",
      "snapshot": "import json\nimport sqlite3\nfrom collections import Counter\nfrom contextlib import closing\nfrom pathlib import Path\n\nimport pytest\nfrom store_sql.database import open_readonly\nfrom chinook_gold.cases import CASES\nfrom chinook_gold.database import initialize, list_tables, describe_table, latest_date\nfrom chinook_gold.gold import build_records, preview_case, write_gold\n\n\n@pytest.fixture(scope=\"session\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_schema(db):\n    assert len(list_tables(db)) == 11\n    assert {\"Customer\", \"Invoice\", \"InvoiceLine\", \"Track\", \"Genre\"} <= set(list_tables(db))\n    info = describe_table(db, \"InvoiceLine\")\n    assert info.rows[0][0] == \"InvoiceLineId\"\n    assert info.rows[0][2] == 1\n\n\ndef test_case_mix():\n    assert len(CASES) == 30\n    assert len({c.id for c in CASES}) == 30\n    assert Counter(c.category for c in CASES) == {\n        \"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}\n\n\ndef test_known_totals(db):\n    assert preview_case(db, \"S01\")[\"expected_rows\"] == [(3503,)]\n    assert preview_case(db, \"S02\")[\"expected_rows\"] == [(59,)]\n    assert preview_case(db, \"S10\")[\"expected_rows\"] == [(232860,)]\n    assert preview_case(db, \"J11\")[\"expected_rows\"] == [(0,)]\n\n\ndef test_country_rank(db):\n    rows = preview_case(db, \"J01\")[\"expected_rows\"]\n    assert rows == [(\"USA\", 13), (\"Canada\", 8), (\"Brazil\", 5), (\"France\", 5), (\"Germany\", 4)]\n    assert preview_case(db, \"J01\")[\"order_sensitive\"] is True\n\n\n@pytest.mark.parametrize(\"case_id\", [\"A01\", \"A02\", \"A03\"])\ndef test_ambiguous_preview(db, case_id):\n    record = preview_case(db, case_id)\n    assert record[\"gold_sql\"] is None and record[\"expected_rows\"] is None\n    assert record[\"expected_clarification\"] and record[\"resolved_gold_sql\"]\n    assert \"resolved_expected_rows\" not in record\n\n\ndef test_build_records(db):\n    records = build_records(db)\n    assert sum(r[\"gold_sql\"] is not None for r in records) == 27\n    assert all(r[\"expected_columns\"] is not None for r in records[:27])\n    assert all(r[\"expected_rows\"] is None and r[\"resolved_expected_rows\"] is not None\n               for r in records[27:])\n    assert {r[\"latest_date\"] for r in records} == {\"2025-12-22\"}\n\n\ndef test_time_anchor(db):\n    with closing(open_readonly(db)) as conn:\n        assert latest_date(conn) == \"2025-12-22\"\n    for case in CASES:\n        if case.category == \"time_comparison\":\n            record = preview_case(db, case.id)\n            assert record[\"params\"] == {\"latest_date\": \"2025-12-22\"}\n\n\ndef test_changed_date_anchor(tmp_path):\n    path = tmp_path / \"shifted.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Invoice SET InvoiceDate = '2030-01-15 00:00:00' WHERE InvoiceId = 1\")\n        conn.commit()\n    assert preview_case(path, \"T01\")[\"params\"] == {\"latest_date\": \"2030-01-15\"}\n\n\ndef test_readonly(db):\n    before = db.read_bytes()\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Genre SET Name = 'test' WHERE GenreId = 1\")\n    assert db.read_bytes() == before\n\n\ndef test_unknown_case(db):\n    with pytest.raises(ValueError, match=\"Unknown case\"):\n        preview_case(db, \"invented\")\n\n\ndef test_unknown_table(db):\n    with pytest.raises(ValueError, match=\"Unknown table\"):\n        describe_table(db, \"invented\")\n\n\ndef test_no_overwrite(db, tmp_path):\n    before = db.read_bytes()\n    with pytest.raises(FileExistsError):\n        initialize(db)\n    assert db.read_bytes() == before\n    output = tmp_path / \"gold.jsonl\"\n    write_gold(db, output)\n    original = output.read_bytes()\n    with pytest.raises(FileExistsError):\n        write_gold(db, output)\n    assert output.read_bytes() == original\n\n\ndef test_committed_gold_matches(db, tmp_path):\n    saved = Path(__file__).resolve().parents[1] / \"evals/sql_eval.jsonl\"\n    generated = tmp_path / \"regenerated.jsonl\"\n    summary = write_gold(db, generated)\n    assert summary[\"answerable\"] == 27 and summary[\"total\"] == 30\n    read = lambda path: [json.loads(line) for line in path.read_text(encoding=\"utf-8\").splitlines()]\n    assert read(generated) == read(saved)\n\n\ndef test_missing_database(tmp_path):\n    path = tmp_path / \"missing.db\"\n    with pytest.raises(sqlite3.OperationalError):\n        preview_case(path, \"S01\")\n    assert not path.exists()\n\n\ndef test_ambiguous_does_not_execute(db, monkeypatch):\n    def unexpected(*args, **kwargs):\n        raise AssertionError(\"Reference SQL executed for unresolved question.\")\n    monkeypatch.setattr(\"chinook_gold.gold.execute_reference\", unexpected)\n    assert preview_case(db, \"A01\")[\"expected_clarification\"]\n\n\ndef test_exact_time_and_empty_results(db):\n    assert preview_case(db, \"T01\")[\"expected_rows\"] == [(\"2024\", 83), (\"2025\", 80)]\n    assert preview_case(db, \"T02\")[\"expected_rows\"] == [(\"2024\", 47753), (\"2025\", 45058)]\n    assert preview_case(db, \"J10\")[\"expected_rows\"] == []\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:105",
      "kind": "setup",
      "title": "Inspect the application directory",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the benchmark",
      "snapshot": null,
      "command": "ls",
      "output": "Expected: evals  pyproject.toml  src  tests (plus generated uv.lock when installed)."
    },
    {
      "id": "step:106",
      "kind": "setup",
      "title": "Inspect the authored case source",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the benchmark",
      "snapshot": null,
      "command": "head -n 15 src/chinook_gold/cases.py",
      "output": "from dataclasses import dataclass\n\n\n@dataclass(frozen=True)\nclass Case:\n    id: str\n    category: str\n    question: str\n    gold_sql: str | None\n    order_sensitive: bool = False\n    clarification: str | None = None\n    clarified_question: str | None = None\n    resolved_gold_sql: str | None = None\n\n"
    },
    {
      "id": "step:107",
      "kind": "setup",
      "title": "Inspect local source and test files",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the benchmark",
      "snapshot": null,
      "command": "find src tests -type f \\( -name '*.py' -o -name '*.sql' \\) | sort",
      "output": "Expected: the seven authored/source/test paths and supplied Chinook_Sqlite.sql (generated package files may also appear)."
    },
    {
      "id": "step:108",
      "kind": "setup",
      "title": "Inspect the installed entry point declaration",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the benchmark",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"chinook-gold\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"store-sql==0.1.0\"]\n\n[tool.uv.sources]\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\n\n[project.scripts]\nchinook-gold = \"chinook_gold.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[tool.setuptools.package-data]\nchinook_gold = [\"vendor/*.sql\", \"vendor/*.md\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]"
    },
    {
      "id": "step:109",
      "kind": "setup",
      "title": "Generate the dependency lockfile",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the benchmark",
      "snapshot": null,
      "command": "uv lock --python 3.12",
      "output": "Expected: uv.lock generated, including the local store-sql dependency."
    },
    {
      "id": "step:110",
      "kind": "setup",
      "title": "Install both locked application packages",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the benchmark",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Expected: virtual environment with installed chinook-gold, store-sql and pytest."
    },
    {
      "id": "step:111",
      "kind": "setup",
      "title": "Create the official local Chinook database",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the benchmark",
      "snapshot": null,
      "command": "uv run --locked chinook-gold init chinook.db",
      "output": "Verified stdout:\n{\"created\": true, \"tables\": 11}\nExit 0."
    },
    {
      "id": "step:112",
      "kind": "setup",
      "title": "Inspect all tables and the actual latest date",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the benchmark",
      "snapshot": null,
      "command": "uv run --locked chinook-gold explore chinook.db",
      "output": "Verified stdout:\n{\"tables\": [\"Album\", \"Artist\", \"Customer\", \"Employee\", \"Genre\", \"Invoice\", \"InvoiceLine\", \"MediaType\", \"Playlist\", \"PlaylistTrack\", \"Track\"], \"latest_date\": \"2025-12-22\"}\nExit 0."
    },
    {
      "id": "step:113",
      "kind": "setup",
      "title": "Inspect the invoice-line columns",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the benchmark",
      "snapshot": null,
      "command": "uv run --locked chinook-gold schema chinook.db InvoiceLine",
      "output": "Verified stdout:\n{\"columns\": [\"name\", \"type\", \"pk\"], \"rows\": [[\"InvoiceLineId\", \"INTEGER\", 1], [\"InvoiceId\", \"INTEGER\", 0], [\"TrackId\", \"INTEGER\", 0], [\"UnitPrice\", \"NUMERIC(10,2)\", 0], [\"Quantity\", \"INTEGER\", 0]]}\nExit 0."
    },
    {
      "id": "step:114",
      "kind": "setup",
      "title": "Execute a basic reference count",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the benchmark",
      "snapshot": null,
      "command": "uv run --locked chinook-gold case chinook.db S01",
      "output": "Verified stdout:\n{\"id\": \"S01\", \"type\": \"single_table\", \"question\": \"How many tracks are in the catalog?\", \"order_sensitive\": false, \"dataset_version\": \"Chinook v1.4.5\", \"source_sha256\": \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\", \"latest_date\": \"2025-12-22\", \"gold_sql\": \"SELECT COUNT(*) AS track_count FROM Track\", \"params\": {}, \"expected_columns\": [\"track_count\"], \"expected_rows\": [[3503]]}\nExit 0."
    },
    {
      "id": "step:115",
      "kind": "setup",
      "title": "Execute a customer-country revenue ranking",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the benchmark",
      "snapshot": null,
      "command": "uv run --locked chinook-gold case chinook.db J06",
      "output": "Verified stdout:\n{\"id\": \"J06\", \"type\": \"join_aggregation\", \"question\": \"Which five customer countries generate the highest line revenue in cents? Break ties alphabetically.\", \"order_sensitive\": true, \"dataset_version\": \"Chinook v1.4.5\", \"source_sha256\": \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\", \"latest_date\": \"2025-12-22\", \"gold_sql\": \"SELECT c.Country, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\\n           INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\\n           GROUP BY c.Country ORDER BY revenue_cents DESC, c.Country LIMIT 5\", \"params\": {}, \"expected_columns\": [\"Country\", \"revenue_cents\"], \"expected_rows\": [[\"USA\", 52306], [\"Canada\", 30396], [\"France\", 19510], [\"Brazil\", 19010], [\"Germany\", 15648]]}\nExit 0."
    },
    {
      "id": "step:116",
      "kind": "setup",
      "title": "Inspect a legitimate empty result",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the benchmark",
      "snapshot": null,
      "command": "uv run --locked chinook-gold case chinook.db J10",
      "output": "Verified stdout:\n{\"id\": \"J10\", \"type\": \"join_aggregation\", \"question\": \"Which customer IDs have at least eight invoices? List by customer ID.\", \"order_sensitive\": true, \"dataset_version\": \"Chinook v1.4.5\", \"source_sha256\": \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\", \"latest_date\": \"2025-12-22\", \"gold_sql\": \"SELECT c.CustomerId, COUNT(i.InvoiceId) AS invoice_count\\n           FROM Customer AS c INNER JOIN Invoice AS i ON c.CustomerId = i.CustomerId\\n           GROUP BY c.CustomerId HAVING COUNT(i.InvoiceId) >= 8 ORDER BY c.CustomerId\", \"params\": {}, \"expected_columns\": [\"CustomerId\", \"invoice_count\"], \"expected_rows\": []}\nExit 0."
    },
    {
      "id": "step:117",
      "kind": "setup",
      "title": "Compare revenue in the two dataset calendar years",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the benchmark",
      "snapshot": null,
      "command": "uv run --locked chinook-gold case chinook.db T02",
      "output": "Verified stdout:\n{\"id\": \"T02\", \"type\": \"time_comparison\", \"question\": \"Compare line revenue in cents for the dataset's latest and previous calendar years, ordered by year.\", \"order_sensitive\": true, \"dataset_version\": \"Chinook v1.4.5\", \"source_sha256\": \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\", \"latest_date\": \"2025-12-22\", \"gold_sql\": \"SELECT strftime('%Y', i.InvoiceDate) AS year, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\\n           WHERE strftime('%Y', i.InvoiceDate) IN (strftime('%Y', :latest_date), strftime('%Y', date(:latest_date, '-1 year')))\\n           GROUP BY year ORDER BY year\", \"params\": {\"latest_date\": \"2025-12-22\"}, \"expected_columns\": [\"year\", \"revenue_cents\"], \"expected_rows\": [[\"2024\", 47753], [\"2025\", 45058]]}\nExit 0."
    },
    {
      "id": "step:118",
      "kind": "setup",
      "title": "Preview an ambiguous customer question",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the benchmark",
      "snapshot": null,
      "command": "uv run --locked chinook-gold case chinook.db A01",
      "output": "Verified stdout:\n{\"id\": \"A01\", \"type\": \"ambiguous\", \"question\": \"Who are our best customers?\", \"order_sensitive\": true, \"dataset_version\": \"Chinook v1.4.5\", \"source_sha256\": \"fdcb271b3e9c840216b09168752bddca973ed3917b40e49b603b15831114aea1\", \"latest_date\": \"2025-12-22\", \"gold_sql\": null, \"params\": null, \"expected_columns\": null, \"expected_rows\": null, \"expected_clarification\": \"Do you mean highest total line revenue or most invoices?\", \"clarified_question\": \"Which five customer IDs have the highest total line revenue in cents? Break ties by ID.\", \"resolved_gold_sql\": \"SELECT i.CustomerId, SUM(CAST(ROUND(l.UnitPrice * 100) AS INTEGER) * l.Quantity) AS revenue_cents\\n           FROM Invoice AS i INNER JOIN InvoiceLine AS l ON i.InvoiceId = l.InvoiceId\\n           GROUP BY i.CustomerId ORDER BY revenue_cents DESC, i.CustomerId LIMIT 5\", \"resolved_params\": {}}\nExit 0."
    },
    {
      "id": "step:119",
      "kind": "setup",
      "title": "Generate the full local gold benchmark",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the benchmark",
      "snapshot": null,
      "command": "uv run --locked chinook-gold build-gold chinook.db evals/local_gold.jsonl",
      "output": "Verified stdout:\n{\"total\": 30, \"answerable\": 27, \"categories\": {\"single_table\": 10, \"join_aggregation\": 12, \"time_comparison\": 5, \"ambiguous\": 3}, \"latest_date\": \"2025-12-22\"}\nExit 0."
    },
    {
      "id": "step:120",
      "kind": "setup",
      "title": "Count the records in the generated benchmark",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the benchmark",
      "snapshot": null,
      "command": "wc -l evals/local_gold.jsonl",
      "output": "30 evals/local_gold.jsonl"
    },
    {
      "id": "step:121",
      "kind": "setup",
      "title": "Reject a nonexistent reference case",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the benchmark",
      "snapshot": null,
      "command": "uv run --locked chinook-gold case chinook.db invented",
      "output": "Verified stderr:\nError: Unknown case ID.\nExit 1."
    },
    {
      "id": "step:122",
      "kind": "setup",
      "title": "Run the actual Chinook verification suite",
      "path": null,
      "blockId": null,
      "phase": "07 · Verify the benchmark",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "Verified: 18 passed."
    },
    {
      "id": "step:123",
      "kind": "result",
      "title": "Your finished Chinook gold benchmark",
      "path": null,
      "blockId": null,
      "phase": "08 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:124",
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
      "from": "pyproject.toml#block2",
      "to": "pyproject.toml#block3",
      "evidence": "The store-sql dependency is resolved via its configured local path."
    },
    {
      "from": "pyproject.toml#block4",
      "to": "src/chinook_gold/cli.py#block3",
      "evidence": "Entry point resolves the main function."
    },
    {
      "from": "src/chinook_gold/database.py#block3",
      "to": "src/chinook_gold/database.py#block2",
      "evidence": "Verifies the source checksum before creating a database."
    },
    {
      "from": "src/chinook_gold/database.py#block4",
      "to": "src/chinook_gold/database.py#block3",
      "evidence": "Executes only the verified resource on a newly created file."
    },
    {
      "from": "src/chinook_gold/database.py#block6",
      "to": "src/chinook_gold/database.py#block5",
      "evidence": "Checks the requested table using list_tables."
    },
    {
      "from": "src/chinook_gold/database.py#block6",
      "to": "src/chinook_gold/database.py#block8",
      "evidence": "Uses fetch_result with a bound metadata name."
    },
    {
      "from": "src/chinook_gold/database.py#block8",
      "to": "src/chinook_gold/database.py#block1",
      "evidence": "Constructs the reused QueryResult."
    },
    {
      "from": "src/chinook_gold/cases.py#block4",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "The catalogue stores Case dataclass records."
    },
    {
      "from": "src/chinook_gold/cases.py#block3",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "Clarification fields extend Case."
    },
    {
      "from": "src/chinook_gold/gold.py#block2",
      "to": "src/chinook_gold/cases.py#block4",
      "evidence": "Looks up the fixed CASES catalogue."
    },
    {
      "from": "src/chinook_gold/gold.py#block4",
      "to": "src/chinook_gold/gold.py#block3",
      "evidence": "Derives bound date parameters for reference execution."
    },
    {
      "from": "src/chinook_gold/gold.py#block4",
      "to": "src/chinook_gold/database.py#block8",
      "evidence": "Uses actual fetch_result for trusted reference SQL."
    },
    {
      "from": "src/chinook_gold/gold.py#block5",
      "to": "src/chinook_gold/database.py#block2",
      "evidence": "Records pinned dataset version and source digest."
    },
    {
      "from": "src/chinook_gold/gold.py#block6",
      "to": "src/chinook_gold/gold.py#block4",
      "evidence": "Runs the primary reference only when defined."
    },
    {
      "from": "src/chinook_gold/gold.py#block7",
      "to": "src/chinook_gold/cases.py#block3",
      "evidence": "Reads expected clarification and resolved query fields."
    },
    {
      "from": "src/chinook_gold/gold.py#block8",
      "to": "src/chinook_gold/gold.py#block4",
      "evidence": "Executes resolved SQL only in explicit gold mode."
    },
    {
      "from": "src/chinook_gold/gold.py#block9",
      "to": "src/chinook_gold/gold.py#block2",
      "evidence": "Finds a single authored case by ID."
    },
    {
      "from": "src/chinook_gold/gold.py#block9",
      "to": "src/chinook_gold/database.py#block7",
      "evidence": "Reads the date anchor for the preview."
    },
    {
      "from": "src/chinook_gold/gold.py#block9",
      "to": "src/chinook_gold/gold.py#block5",
      "evidence": "Builds a case without resolution enabled."
    },
    {
      "from": "src/chinook_gold/gold.py#block10",
      "to": "src/chinook_gold/database.py#block7",
      "evidence": "Reads latest date inside the read transaction."
    },
    {
      "from": "src/chinook_gold/gold.py#block10",
      "to": "src/chinook_gold/gold.py#block5",
      "evidence": "Builds every record with explicit resolve=True."
    },
    {
      "from": "src/chinook_gold/gold.py#block11",
      "to": "src/chinook_gold/gold.py#block10",
      "evidence": "Executes the reference catalogue before creating output."
    },
    {
      "from": "src/chinook_gold/gold.py#block12",
      "to": "src/chinook_gold/cases.py#block4",
      "evidence": "Counts each catalogue category in written records."
    },
    {
      "from": "src/chinook_gold/cli.py#block5",
      "to": "src/chinook_gold/database.py#block3",
      "evidence": "Calls initialize for dataset setup."
    },
    {
      "from": "src/chinook_gold/cli.py#block5",
      "to": "src/chinook_gold/database.py#block5",
      "evidence": "Uses actual schema list."
    },
    {
      "from": "src/chinook_gold/cli.py#block5",
      "to": "src/chinook_gold/database.py#block7",
      "evidence": "Reads the current dataset date."
    },
    {
      "from": "src/chinook_gold/cli.py#block6",
      "to": "src/chinook_gold/database.py#block6",
      "evidence": "Calls describe_table for the schema action."
    },
    {
      "from": "src/chinook_gold/cli.py#block6",
      "to": "src/chinook_gold/gold.py#block9",
      "evidence": "Calls preview_case for the case action."
    },
    {
      "from": "src/chinook_gold/cli.py#block6",
      "to": "src/chinook_gold/gold.py#block11",
      "evidence": "Calls write_gold for the benchmark export."
    },
    {
      "from": "tests/test_gold.py#block3",
      "to": "src/chinook_gold/database.py#block3",
      "evidence": "Creates a temporary official database."
    },
    {
      "from": "tests/test_gold.py#block4",
      "to": "src/chinook_gold/database.py#block6",
      "evidence": "Checks actual InvoiceLine column metadata."
    },
    {
      "from": "tests/test_gold.py#block5",
      "to": "src/chinook_gold/cases.py#block4",
      "evidence": "Asserts the catalogue count, IDs and category mix."
    },
    {
      "from": "tests/test_gold.py#block6",
      "to": "src/chinook_gold/cases.py#block5",
      "evidence": "Asserts the track reference result."
    },
    {
      "from": "tests/test_gold.py#block6",
      "to": "src/chinook_gold/cases.py#block6",
      "evidence": "Asserts the customer reference count."
    },
    {
      "from": "tests/test_gold.py#block6",
      "to": "src/chinook_gold/cases.py#block14",
      "evidence": "Asserts the billed cents reference."
    },
    {
      "from": "tests/test_gold.py#block6",
      "to": "src/chinook_gold/cases.py#block25",
      "evidence": "Asserts no line-total mismatch."
    },
    {
      "from": "tests/test_gold.py#block7",
      "to": "src/chinook_gold/cases.py#block15",
      "evidence": "Checks exact country ranking."
    },
    {
      "from": "tests/test_gold.py#block8",
      "to": "src/chinook_gold/gold.py#block9",
      "evidence": "Checks previews do not resolve ambiguity."
    },
    {
      "from": "tests/test_gold.py#block9",
      "to": "src/chinook_gold/gold.py#block10",
      "evidence": "Checks all 30 executed or unresolved records."
    },
    {
      "from": "tests/test_gold.py#block10",
      "to": "src/chinook_gold/gold.py#block3",
      "evidence": "Verifies bound latest_date of each time case."
    },
    {
      "from": "tests/test_gold.py#block11",
      "to": "src/chinook_gold/database.py#block7",
      "evidence": "Uses changed test-only invoice date to verify dynamic anchor."
    },
    {
      "from": "tests/test_gold.py#block12",
      "to": "src/chinook_gold/database.py#block1",
      "evidence": "Exercises actual reused read-only connection."
    },
    {
      "from": "tests/test_gold.py#block13",
      "to": "src/chinook_gold/gold.py#block2",
      "evidence": "Checks missing case IDs."
    },
    {
      "from": "tests/test_gold.py#block13",
      "to": "src/chinook_gold/database.py#block6",
      "evidence": "Checks unknown table names."
    },
    {
      "from": "tests/test_gold.py#block14",
      "to": "src/chinook_gold/database.py#block3",
      "evidence": "Proves initialization won't replace an existing DB."
    },
    {
      "from": "tests/test_gold.py#block15",
      "to": "src/chinook_gold/gold.py#block11",
      "evidence": "Proves export won't replace an existing artifact."
    },
    {
      "from": "tests/test_gold.py#block16",
      "to": "src/chinook_gold/gold.py#block11",
      "evidence": "Regenerates and compares committed JSONL."
    },
    {
      "from": "tests/test_gold.py#block17",
      "to": "src/chinook_gold/gold.py#block9",
      "evidence": "Missing DB must fail without creating data."
    },
    {
      "from": "tests/test_gold.py#block18",
      "to": "src/chinook_gold/gold.py#block4",
      "evidence": "Replaces reference executor and proves unresolved preview does not call it."
    },
    {
      "from": "tests/test_gold.py#block19",
      "to": "src/chinook_gold/cases.py#block27",
      "evidence": "Checks anchored year counts."
    },
    {
      "from": "tests/test_gold.py#block19",
      "to": "src/chinook_gold/cases.py#block28",
      "evidence": "Checks anchored year revenue."
    },
    {
      "from": "tests/test_gold.py#block19",
      "to": "src/chinook_gold/cases.py#block24",
      "evidence": "Checks valid empty result."
    },
    {
      "from": "src/chinook_gold/cases.py#block5",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "S01 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block6",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "S02 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block7",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "S03 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block8",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "S04 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block9",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "S05 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block10",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "S06 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block11",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "S07 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block12",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "S08 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block13",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "S09 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block14",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "S10 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block15",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "J01 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block16",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "J02 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block17",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "J03 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block18",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "J04 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block19",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "J05 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block20",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "J06 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block21",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "J07 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block22",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "J08 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block23",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "J09 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block24",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "J10 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block25",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "J11 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block26",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "J12 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block27",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "T01 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/gold.py#block3",
      "to": "src/chinook_gold/cases.py#block27",
      "evidence": "T01 uses the named :latest_date parameter."
    },
    {
      "from": "src/chinook_gold/cases.py#block28",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "T02 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/gold.py#block3",
      "to": "src/chinook_gold/cases.py#block28",
      "evidence": "T02 uses the named :latest_date parameter."
    },
    {
      "from": "src/chinook_gold/cases.py#block29",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "T03 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/gold.py#block3",
      "to": "src/chinook_gold/cases.py#block29",
      "evidence": "T03 uses the named :latest_date parameter."
    },
    {
      "from": "src/chinook_gold/cases.py#block30",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "T04 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/gold.py#block3",
      "to": "src/chinook_gold/cases.py#block30",
      "evidence": "T04 uses the named :latest_date parameter."
    },
    {
      "from": "src/chinook_gold/cases.py#block31",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "T05 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/gold.py#block3",
      "to": "src/chinook_gold/cases.py#block31",
      "evidence": "T05 uses the named :latest_date parameter."
    },
    {
      "from": "src/chinook_gold/cases.py#block32",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "A01 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block32",
      "to": "src/chinook_gold/cases.py#block3",
      "evidence": "A01 declares clarification and resolved SQL separately."
    },
    {
      "from": "src/chinook_gold/cases.py#block33",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "A02 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block33",
      "to": "src/chinook_gold/cases.py#block3",
      "evidence": "A02 declares clarification and resolved SQL separately."
    },
    {
      "from": "src/chinook_gold/cases.py#block34",
      "to": "src/chinook_gold/cases.py#block2",
      "evidence": "A03 constructs a Case with the authored question and reference SQL or clarification."
    },
    {
      "from": "src/chinook_gold/cases.py#block34",
      "to": "src/chinook_gold/cases.py#block3",
      "evidence": "A03 declares clarification and resolved SQL separately."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
