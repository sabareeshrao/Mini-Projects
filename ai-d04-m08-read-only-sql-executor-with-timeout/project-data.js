window.MINI_REPLAY_DATA = {
  "revision": "ai-d04-m08-read-only-sql-executor-with-timeout-1",
  "palette": {
    "Package foundation": "#65c9a8",
    "Bound execution and results": "#efb675",
    "Guard the SQLite connection": "#8aa9ef",
    "Fetch bounded results": "#d2a1e6",
    "Connect validator and CLI": "#76d7d7",
    "Verify execution boundaries": "#ef9a9a"
  },
  "descriptions": {
    "Package foundation": "Install the actual earlier validator and Chinook packages.",
    "Bound execution and results": "Define structured outcomes and one monotonic query budget.",
    "Guard the SQLite connection": "Open a read-only connection and enforce independent data permissions.",
    "Fetch bounded results": "Collect results with row and byte limits.",
    "Connect validator and CLI": "Recheck upstream approval and expose an installed CLI.",
    "Verify execution boundaries": "Verify real reads, denials, cancellation, timeout and unchanged bytes."
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Contract": "#80bdf1",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Pinned package configuration",
    "Contract": "Outcome and deadline contract",
    "Application": "Read-only SQLite and bounded execution",
    "Testing": "Executable runtime verification"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Package foundation",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Pin the existing build backend",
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
          "comment": "Pin the existing build backend"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Declare actual prior application dependencies",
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
          "comment": "Declare actual prior application dependencies"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Locate the real validator and SQL pipeline",
          "start": 11,
          "end": 16,
          "highlight": [
            [
              11,
              16
            ]
          ],
          "domain": "Package foundation",
          "kind": "config",
          "comment": "Locate the real validator and SQL pipeline"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Resolve the remaining pinned local packages",
          "start": 17,
          "end": 20,
          "highlight": [
            [
              17,
              20
            ]
          ],
          "domain": "Package foundation",
          "kind": "config",
          "comment": "Resolve the remaining pinned local packages"
        },
        {
          "id": "pyproject.toml#block5",
          "name": "Register the installed executor command",
          "start": 22,
          "end": 29,
          "highlight": [
            [
              22,
              29
            ]
          ],
          "domain": "Package foundation",
          "kind": "config",
          "comment": "Register the installed executor command"
        }
      ]
    },
    "src/sql_executor/__init__.py": {
      "primary": "Package foundation",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/sql_executor/__init__.py#block1",
          "name": "Expose the executor version",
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
          "comment": "Expose the executor version"
        }
      ]
    },
    "src/sql_executor/contract.py": {
      "primary": "Bound execution and results",
      "layer": "Contract",
      "blocks": [
        {
          "id": "src/sql_executor/contract.py#block1",
          "name": "Define supported SQLite return values",
          "start": 1,
          "end": 5,
          "highlight": [
            [
              1,
              5
            ]
          ],
          "domain": "Bound execution and results",
          "kind": "import",
          "comment": "Define supported SQLite return values"
        },
        {
          "id": "src/sql_executor/contract.py#block2",
          "name": "Define immutable outcome and latency fields",
          "start": 8,
          "end": 15,
          "highlight": [
            [
              8,
              15
            ]
          ],
          "domain": "Bound execution and results",
          "kind": "class",
          "comment": "Define immutable outcome and latency fields"
        },
        {
          "id": "src/sql_executor/contract.py#block3",
          "name": "Serialize rows and derive the row count",
          "start": 16,
          "end": 21,
          "highlight": [
            [
              16,
              21
            ]
          ],
          "domain": "Bound execution and results",
          "kind": "method",
          "comment": "Serialize rows and derive the row count"
        },
        {
          "id": "src/sql_executor/contract.py#block4",
          "name": "Define fixed messages for rejected execution",
          "start": 24,
          "end": 29,
          "highlight": [
            [
              24,
              29
            ]
          ],
          "domain": "Bound execution and results",
          "kind": "config",
          "comment": "Define fixed messages for rejected execution"
        },
        {
          "id": "src/sql_executor/contract.py#block5",
          "name": "Define timeout and resource-limit outcomes",
          "start": 30,
          "end": 37,
          "highlight": [
            [
              30,
              37
            ]
          ],
          "domain": "Bound execution and results",
          "kind": "config",
          "comment": "Define timeout and resource-limit outcomes"
        },
        {
          "id": "src/sql_executor/contract.py#block6",
          "name": "Create a controlled internal failure signal",
          "start": 40,
          "end": 43,
          "highlight": [
            [
              40,
              43
            ]
          ],
          "domain": "Bound execution and results",
          "kind": "class",
          "comment": "Create a controlled internal failure signal"
        },
        {
          "id": "src/sql_executor/contract.py#block7",
          "name": "Measure elapsed time and produce empty failure results",
          "start": 46,
          "end": 52,
          "highlight": [
            [
              46,
              52
            ]
          ],
          "domain": "Bound execution and results",
          "kind": "method",
          "comment": "Measure elapsed time and produce empty failure results"
        }
      ]
    },
    "src/sql_executor/budget.py": {
      "primary": "Bound execution and results",
      "layer": "Contract",
      "blocks": [
        {
          "id": "src/sql_executor/budget.py#block1",
          "name": "Define the default five second query budget",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Bound execution and results",
          "kind": "config",
          "comment": "Define the default five second query budget"
        },
        {
          "id": "src/sql_executor/budget.py#block2",
          "name": "Validate the time budget and cancellation argument",
          "start": 11,
          "end": 16,
          "highlight": [
            [
              11,
              16
            ]
          ],
          "domain": "Bound execution and results",
          "kind": "class",
          "comment": "Validate the time budget and cancellation argument"
        },
        {
          "id": "src/sql_executor/budget.py#block3",
          "name": "Store a single absolute deadline",
          "start": 17,
          "end": 20,
          "highlight": [
            [
              17,
              20
            ]
          ],
          "domain": "Bound execution and results",
          "kind": "method",
          "comment": "Store a single absolute deadline"
        },
        {
          "id": "src/sql_executor/budget.py#block4",
          "name": "Detect and latch cancellation or expiry",
          "start": 22,
          "end": 28,
          "highlight": [
            [
              22,
              28
            ]
          ],
          "domain": "Bound execution and results",
          "kind": "method",
          "comment": "Detect and latch cancellation or expiry"
        },
        {
          "id": "src/sql_executor/budget.py#block5",
          "name": "Return a stop signal to the SQLite virtual machine",
          "start": 30,
          "end": 32,
          "highlight": [
            [
              30,
              32
            ]
          ],
          "domain": "Bound execution and results",
          "kind": "method",
          "comment": "Return a stop signal to the SQLite virtual machine"
        },
        {
          "id": "src/sql_executor/budget.py#block6",
          "name": "Check the deadline between database operations",
          "start": 34,
          "end": 37,
          "highlight": [
            [
              34,
              37
            ]
          ],
          "domain": "Bound execution and results",
          "kind": "method",
          "comment": "Check the deadline between database operations"
        }
      ]
    },
    "src/sql_executor/guard.py": {
      "primary": "Guard the SQLite connection",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/sql_executor/guard.py#block1",
          "name": "Import standard SQLite and the execution policy",
          "start": 1,
          "end": 10,
          "highlight": [
            [
              1,
              10
            ]
          ],
          "domain": "Guard the SQLite connection",
          "kind": "import",
          "comment": "Import standard SQLite and the execution policy"
        },
        {
          "id": "src/sql_executor/guard.py#block2",
          "name": "Open an existing database with read-only URI mode",
          "start": 13,
          "end": 19,
          "highlight": [
            [
              13,
              19
            ]
          ],
          "domain": "Guard the SQLite connection",
          "kind": "method",
          "comment": "Open an existing database with read-only URI mode"
        },
        {
          "id": "src/sql_executor/guard.py#block3",
          "name": "Define required SQLite connection configuration",
          "start": 22,
          "end": 29,
          "highlight": [
            [
              22,
              29
            ]
          ],
          "domain": "Guard the SQLite connection",
          "kind": "config",
          "comment": "Define required SQLite connection configuration"
        },
        {
          "id": "src/sql_executor/guard.py#block4",
          "name": "Set and verify every required connection flag",
          "start": 32,
          "end": 38,
          "highlight": [
            [
              32,
              38
            ]
          ],
          "domain": "Guard the SQLite connection",
          "kind": "method",
          "comment": "Set and verify every required connection flag"
        },
        {
          "id": "src/sql_executor/guard.py#block5",
          "name": "Disable extension loading and apply SQLite runtime limits",
          "start": 39,
          "end": 44,
          "highlight": [
            [
              39,
              44
            ]
          ],
          "domain": "Guard the SQLite connection",
          "kind": "method",
          "comment": "Disable extension loading and apply SQLite runtime limits"
        },
        {
          "id": "src/sql_executor/guard.py#block6",
          "name": "Enable independent read-only query mode",
          "start": 45,
          "end": 50,
          "highlight": [
            [
              45,
              50
            ]
          ],
          "domain": "Guard the SQLite connection",
          "kind": "method",
          "comment": "Enable independent read-only query mode"
        },
        {
          "id": "src/sql_executor/guard.py#block7",
          "name": "Verify physical tables before user SQL preparation",
          "start": 53,
          "end": 60,
          "highlight": [
            [
              53,
              60
            ]
          ],
          "domain": "Guard the SQLite connection",
          "kind": "method",
          "comment": "Verify physical tables before user SQL preparation"
        },
        {
          "id": "src/sql_executor/guard.py#block8",
          "name": "Reject missing tables and generated approved fields",
          "start": 61,
          "end": 68,
          "highlight": [
            [
              61,
              68
            ]
          ],
          "domain": "Guard the SQLite connection",
          "kind": "method",
          "comment": "Reject missing tables and generated approved fields"
        },
        {
          "id": "src/sql_executor/guard.py#block9",
          "name": "Declare the reviewed runtime function allowlist",
          "start": 71,
          "end": 75,
          "highlight": [
            [
              71,
              75
            ]
          ],
          "domain": "Guard the SQLite connection",
          "kind": "config",
          "comment": "Declare the reviewed runtime function allowlist"
        },
        {
          "id": "src/sql_executor/guard.py#block10",
          "name": "Create a deny-by-default SQLite authorizer",
          "start": 78,
          "end": 85,
          "highlight": [
            [
              78,
              85
            ]
          ],
          "domain": "Guard the SQLite connection",
          "kind": "class",
          "comment": "Create a deny-by-default SQLite authorizer"
        },
        {
          "id": "src/sql_executor/guard.py#block11",
          "name": "Authorize actual physical table and column reads",
          "start": 87,
          "end": 93,
          "highlight": [
            [
              87,
              93
            ]
          ],
          "domain": "Guard the SQLite connection",
          "kind": "method",
          "comment": "Authorize actual physical table and column reads"
        },
        {
          "id": "src/sql_executor/guard.py#block12",
          "name": "Allow only SELECT, reviewed reads and reviewed functions",
          "start": 95,
          "end": 102,
          "highlight": [
            [
              95,
              102
            ]
          ],
          "domain": "Guard the SQLite connection",
          "kind": "method",
          "comment": "Allow only SELECT, reviewed reads and reviewed functions"
        },
        {
          "id": "src/sql_executor/guard.py#block13",
          "name": "Install guards before preparing approved SQL",
          "start": 105,
          "end": 112,
          "highlight": [
            [
              105,
              112
            ]
          ],
          "domain": "Guard the SQLite connection",
          "kind": "method",
          "comment": "Install guards before preparing approved SQL"
        }
      ]
    },
    "src/sql_executor/rows.py": {
      "primary": "Fetch bounded results",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/sql_executor/rows.py#block1",
          "name": "Import the safe result and resource bounds",
          "start": 1,
          "end": 10,
          "highlight": [
            [
              1,
              10
            ]
          ],
          "domain": "Fetch bounded results",
          "kind": "import",
          "comment": "Import the safe result and resource bounds"
        },
        {
          "id": "src/sql_executor/rows.py#block2",
          "name": "Measure only JSON-compatible result data",
          "start": 13,
          "end": 19,
          "highlight": [
            [
              13,
              19
            ]
          ],
          "domain": "Fetch bounded results",
          "kind": "method",
          "comment": "Measure only JSON-compatible result data"
        },
        {
          "id": "src/sql_executor/rows.py#block3",
          "name": "Read column metadata and initialize bounded collection",
          "start": 22,
          "end": 29,
          "highlight": [
            [
              22,
              29
            ]
          ],
          "domain": "Fetch bounded results",
          "kind": "method",
          "comment": "Read column metadata and initialize bounded collection"
        },
        {
          "id": "src/sql_executor/rows.py#block4",
          "name": "Fetch one row at a time under the same deadline",
          "start": 30,
          "end": 37,
          "highlight": [
            [
              30,
              37
            ]
          ],
          "domain": "Fetch bounded results",
          "kind": "method",
          "comment": "Fetch one row at a time under the same deadline"
        },
        {
          "id": "src/sql_executor/rows.py#block5",
          "name": "Apply the result-data byte limit before storing rows",
          "start": 38,
          "end": 41,
          "highlight": [
            [
              38,
              41
            ]
          ],
          "domain": "Fetch bounded results",
          "kind": "method",
          "comment": "Apply the result-data byte limit before storing rows"
        }
      ]
    },
    "src/sql_executor/executor.py": {
      "primary": "Connect validator and CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/sql_executor/executor.py#block1",
          "name": "Import the previous approval record and validator",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Connect validator and CLI",
          "kind": "import",
          "comment": "Import the previous approval record and validator"
        },
        {
          "id": "src/sql_executor/executor.py#block2",
          "name": "Import the shared execution boundaries",
          "start": 9,
          "end": 13,
          "highlight": [
            [
              9,
              13
            ]
          ],
          "domain": "Connect validator and CLI",
          "kind": "import",
          "comment": "Import the shared execution boundaries"
        },
        {
          "id": "src/sql_executor/executor.py#block3",
          "name": "Require a genuine successful validation record",
          "start": 16,
          "end": 21,
          "highlight": [
            [
              16,
              21
            ]
          ],
          "domain": "Connect validator and CLI",
          "kind": "method",
          "comment": "Require a genuine successful validation record"
        },
        {
          "id": "src/sql_executor/executor.py#block4",
          "name": "Compare the exact fresh approval before execution",
          "start": 22,
          "end": 24,
          "highlight": [
            [
              22,
              24
            ]
          ],
          "domain": "Connect validator and CLI",
          "kind": "method",
          "comment": "Compare the exact fresh approval before execution"
        },
        {
          "id": "src/sql_executor/executor.py#block5",
          "name": "Classify SQLite failures without echoing raw errors",
          "start": 27,
          "end": 33,
          "highlight": [
            [
              27,
              33
            ]
          ],
          "domain": "Connect validator and CLI",
          "kind": "method",
          "comment": "Classify SQLite failures without echoing raw errors"
        },
        {
          "id": "src/sql_executor/executor.py#block6",
          "name": "Map busy and oversized database results",
          "start": 34,
          "end": 38,
          "highlight": [
            [
              34,
              38
            ]
          ],
          "domain": "Connect validator and CLI",
          "kind": "method",
          "comment": "Map busy and oversized database results"
        },
        {
          "id": "src/sql_executor/executor.py#block7",
          "name": "Start a single bounded validated execution attempt",
          "start": 41,
          "end": 46,
          "highlight": [
            [
              41,
              46
            ]
          ],
          "domain": "Connect validator and CLI",
          "kind": "method",
          "comment": "Start a single bounded validated execution attempt"
        },
        {
          "id": "src/sql_executor/executor.py#block8",
          "name": "Check the budget and revalidate before connecting",
          "start": 47,
          "end": 51,
          "highlight": [
            [
              47,
              51
            ]
          ],
          "domain": "Connect validator and CLI",
          "kind": "method",
          "comment": "Check the budget and revalidate before connecting"
        },
        {
          "id": "src/sql_executor/executor.py#block9",
          "name": "Prepare and execute only exact revalidated SQL",
          "start": 52,
          "end": 57,
          "highlight": [
            [
              52,
              57
            ]
          ],
          "domain": "Connect validator and CLI",
          "kind": "method",
          "comment": "Prepare and execute only exact revalidated SQL"
        },
        {
          "id": "src/sql_executor/executor.py#block10",
          "name": "Return completed results or sanitized failure",
          "start": 58,
          "end": 64,
          "highlight": [
            [
              58,
              64
            ]
          ],
          "domain": "Connect validator and CLI",
          "kind": "method",
          "comment": "Return completed results or sanitized failure"
        },
        {
          "id": "src/sql_executor/executor.py#block11",
          "name": "Sanitize filesystem and argument failures",
          "start": 65,
          "end": 66,
          "highlight": [
            [
              65,
              66
            ]
          ],
          "domain": "Connect validator and CLI",
          "kind": "method",
          "comment": "Sanitize filesystem and argument failures"
        },
        {
          "id": "src/sql_executor/executor.py#block12",
          "name": "Provide a convenient raw-SQL entry that cannot bypass validation",
          "start": 69,
          "end": 75,
          "highlight": [
            [
              69,
              75
            ]
          ],
          "domain": "Connect validator and CLI",
          "kind": "method",
          "comment": "Provide a convenient raw-SQL entry that cannot bypass validation"
        }
      ]
    },
    "src/sql_executor/cli.py": {
      "primary": "Connect validator and CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/sql_executor/cli.py#block1",
          "name": "Import command parsing and the guarded entry point",
          "start": 1,
          "end": 6,
          "highlight": [
            [
              1,
              6
            ]
          ],
          "domain": "Connect validator and CLI",
          "kind": "import",
          "comment": "Import command parsing and the guarded entry point"
        },
        {
          "id": "src/sql_executor/cli.py#block2",
          "name": "Read database, SQL and trusted narrowing options",
          "start": 9,
          "end": 15,
          "highlight": [
            [
              9,
              15
            ]
          ],
          "domain": "Connect validator and CLI",
          "kind": "method",
          "comment": "Read database, SQL and trusted narrowing options"
        },
        {
          "id": "src/sql_executor/cli.py#block3",
          "name": "Serialize the real execution result and status code",
          "start": 16,
          "end": 19,
          "highlight": [
            [
              16,
              19
            ]
          ],
          "domain": "Connect validator and CLI",
          "kind": "method",
          "comment": "Serialize the real execution result and status code"
        }
      ]
    },
    "tests/test_executor.py": {
      "primary": "Verify execution boundaries",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_executor.py#block1",
          "name": "Import actual runtime controls and pytest",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "import",
          "comment": "Import actual runtime controls and pytest"
        },
        {
          "id": "tests/test_executor.py#block2",
          "name": "Import the actual guard and validator interfaces",
          "start": 9,
          "end": 16,
          "highlight": [
            [
              9,
              16
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "import",
          "comment": "Import the actual guard and validator interfaces"
        },
        {
          "id": "tests/test_executor.py#block3",
          "name": "Import upstream generation and clarification fixtures",
          "start": 17,
          "end": 23,
          "highlight": [
            [
              17,
              23
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "import",
          "comment": "Import upstream generation and clarification fixtures"
        },
        {
          "id": "tests/test_executor.py#block4",
          "name": "Initialize the real dataset and verify final byte integrity",
          "start": 26,
          "end": 32,
          "highlight": [
            [
              26,
              32
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Initialize the real dataset and verify final byte integrity"
        },
        {
          "id": "tests/test_executor.py#block5",
          "name": "Define an approved but expensive timeout fixture",
          "start": 35,
          "end": 39,
          "highlight": [
            [
              35,
              39
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "config",
          "comment": "Define an approved but expensive timeout fixture"
        },
        {
          "id": "tests/test_executor.py#block6",
          "name": "Execute a real count and ordered rows",
          "start": 42,
          "end": 49,
          "highlight": [
            [
              42,
              49
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Execute a real count and ordered rows"
        },
        {
          "id": "tests/test_executor.py#block7",
          "name": "Verify excess and smaller SQL limits on actual rows",
          "start": 52,
          "end": 59,
          "highlight": [
            [
              52,
              59
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Verify excess and smaller SQL limits on actual rows"
        },
        {
          "id": "tests/test_executor.py#block8",
          "name": "Distinguish empty successful results from denial",
          "start": 62,
          "end": 66,
          "highlight": [
            [
              62,
              66
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Distinguish empty successful results from denial"
        },
        {
          "id": "tests/test_executor.py#block9",
          "name": "Verify denied and malformed inputs never open a connection",
          "start": 69,
          "end": 76,
          "highlight": [
            [
              69,
              76
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Verify denied and malformed inputs never open a connection"
        },
        {
          "id": "tests/test_executor.py#block10",
          "name": "Require empty sanitized denial results",
          "start": 77,
          "end": 78,
          "highlight": [
            [
              77,
              78
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Require empty sanitized denial results"
        },
        {
          "id": "tests/test_executor.py#block11",
          "name": "Reject manipulated and stale approval records",
          "start": 81,
          "end": 88,
          "highlight": [
            [
              81,
              88
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Reject manipulated and stale approval records"
        },
        {
          "id": "tests/test_executor.py#block12",
          "name": "Reject denied records and mismatched trusted policy",
          "start": 89,
          "end": 91,
          "highlight": [
            [
              89,
              91
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Reject denied records and mismatched trusted policy"
        },
        {
          "id": "tests/test_executor.py#block13",
          "name": "Verify actual read-only and configuration settings",
          "start": 94,
          "end": 99,
          "highlight": [
            [
              94,
              99
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Verify actual read-only and configuration settings"
        },
        {
          "id": "tests/test_executor.py#block14",
          "name": "Prove file URI mode independently prohibits writes",
          "start": 100,
          "end": 102,
          "highlight": [
            [
              100,
              102
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Prove file URI mode independently prohibits writes"
        },
        {
          "id": "tests/test_executor.py#block15",
          "name": "Define independent SQLite authorizer rejection cases",
          "start": 105,
          "end": 112,
          "highlight": [
            [
              105,
              112
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Define independent SQLite authorizer rejection cases"
        },
        {
          "id": "tests/test_executor.py#block16",
          "name": "Prepare each prohibited statement under the actual authorizer",
          "start": 113,
          "end": 119,
          "highlight": [
            [
              113,
              119
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Prepare each prohibited statement under the actual authorizer"
        },
        {
          "id": "tests/test_executor.py#block17",
          "name": "Permit authorized actual reads and reviewed functions",
          "start": 122,
          "end": 129,
          "highlight": [
            [
              122,
              129
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Permit authorized actual reads and reviewed functions"
        },
        {
          "id": "tests/test_executor.py#block18",
          "name": "Simulate an upstream validator defect in a controlled test",
          "start": 132,
          "end": 137,
          "highlight": [
            [
              132,
              137
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Simulate an upstream validator defect in a controlled test"
        },
        {
          "id": "tests/test_executor.py#block19",
          "name": "Test the independent fetch cap with a real cursor",
          "start": 140,
          "end": 147,
          "highlight": [
            [
              140,
              147
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Test the independent fetch cap with a real cursor"
        },
        {
          "id": "tests/test_executor.py#block20",
          "name": "Build a benign fixture with oversized aggregate result data",
          "start": 150,
          "end": 156,
          "highlight": [
            [
              150,
              156
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Build a benign fixture with oversized aggregate result data"
        },
        {
          "id": "tests/test_executor.py#block21",
          "name": "Reject oversized and nonfinite results without partial rows",
          "start": 157,
          "end": 161,
          "highlight": [
            [
              157,
              161
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Reject oversized and nonfinite results without partial rows"
        },
        {
          "id": "tests/test_executor.py#block22",
          "name": "Reject substituted views and generated approved columns",
          "start": 164,
          "end": 171,
          "highlight": [
            [
              164,
              171
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Reject substituted views and generated approved columns"
        },
        {
          "id": "tests/test_executor.py#block23",
          "name": "Confirm altered storage objects fail safely",
          "start": 172,
          "end": 175,
          "highlight": [
            [
              172,
              175
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Confirm altered storage objects fail safely"
        },
        {
          "id": "tests/test_executor.py#block24",
          "name": "Reject invalid runtime timeout values",
          "start": 178,
          "end": 183,
          "highlight": [
            [
              178,
              183
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Reject invalid runtime timeout values"
        },
        {
          "id": "tests/test_executor.py#block25",
          "name": "Cancel before connection creation",
          "start": 186,
          "end": 192,
          "highlight": [
            [
              186,
              192
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Cancel before connection creation"
        },
        {
          "id": "tests/test_executor.py#block26",
          "name": "Observe a real SQLite progress callback during timeout",
          "start": 195,
          "end": 202,
          "highlight": [
            [
              195,
              202
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Observe a real SQLite progress callback during timeout"
        },
        {
          "id": "tests/test_executor.py#block27",
          "name": "Verify the real default deadline near five seconds",
          "start": 203,
          "end": 209,
          "highlight": [
            [
              203,
              209
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Verify the real default deadline near five seconds"
        },
        {
          "id": "tests/test_executor.py#block28",
          "name": "Coordinate a real in-flight cancellation event",
          "start": 212,
          "end": 219,
          "highlight": [
            [
              212,
              219
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Coordinate a real in-flight cancellation event"
        },
        {
          "id": "tests/test_executor.py#block29",
          "name": "Request cancellation from another thread",
          "start": 220,
          "end": 227,
          "highlight": [
            [
              220,
              227
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Request cancellation from another thread"
        },
        {
          "id": "tests/test_executor.py#block30",
          "name": "Verify actual in-flight cancellation and cleanup",
          "start": 228,
          "end": 235,
          "highlight": [
            [
              228,
              235
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Verify actual in-flight cancellation and cleanup"
        },
        {
          "id": "tests/test_executor.py#block31",
          "name": "Verify sanitized path and semantic database errors",
          "start": 238,
          "end": 245,
          "highlight": [
            [
              238,
              245
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Verify sanitized path and semantic database errors"
        },
        {
          "id": "tests/test_executor.py#block32",
          "name": "Fail promptly on an exclusive database lock",
          "start": 248,
          "end": 255,
          "highlight": [
            [
              248,
              255
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Fail promptly on an exclusive database lock"
        },
        {
          "id": "tests/test_executor.py#block33",
          "name": "Verify file URI path encoding with a real fixture",
          "start": 258,
          "end": 263,
          "highlight": [
            [
              258,
              263
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Verify file URI path encoding with a real fixture"
        },
        {
          "id": "tests/test_executor.py#block34",
          "name": "Execute all ten actual prior generated fixtures",
          "start": 266,
          "end": 273,
          "highlight": [
            [
              266,
              273
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Execute all ten actual prior generated fixtures"
        },
        {
          "id": "tests/test_executor.py#block35",
          "name": "Check selected known scalar results independently",
          "start": 274,
          "end": 276,
          "highlight": [
            [
              274,
              276
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Check selected known scalar results independently"
        },
        {
          "id": "tests/test_executor.py#block36",
          "name": "Execute all ten actual resolved clarification drafts",
          "start": 279,
          "end": 286,
          "highlight": [
            [
              279,
              286
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Execute all ten actual resolved clarification drafts"
        },
        {
          "id": "tests/test_executor.py#block37",
          "name": "Check actual bounded completed results for every resolution",
          "start": 287,
          "end": 287,
          "highlight": [
            [
              287,
              287
            ]
          ],
          "domain": "Verify execution boundaries",
          "kind": "method",
          "comment": "Check actual bounded completed results for every resolution"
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
        "src/sql_executor/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Bound execution and results",
      "ids": [
        "src/sql_executor/contract.py#block1",
        "src/sql_executor/contract.py#block2",
        "src/sql_executor/contract.py#block3",
        "src/sql_executor/contract.py#block4",
        "src/sql_executor/contract.py#block5",
        "src/sql_executor/contract.py#block6",
        "src/sql_executor/contract.py#block7",
        "src/sql_executor/budget.py#block1",
        "src/sql_executor/budget.py#block2",
        "src/sql_executor/budget.py#block3",
        "src/sql_executor/budget.py#block4",
        "src/sql_executor/budget.py#block5",
        "src/sql_executor/budget.py#block6"
      ]
    },
    {
      "name": "03 · Guard the SQLite connection",
      "ids": [
        "src/sql_executor/guard.py#block1",
        "src/sql_executor/guard.py#block2",
        "src/sql_executor/guard.py#block3",
        "src/sql_executor/guard.py#block4",
        "src/sql_executor/guard.py#block5",
        "src/sql_executor/guard.py#block6",
        "src/sql_executor/guard.py#block7",
        "src/sql_executor/guard.py#block8",
        "src/sql_executor/guard.py#block9",
        "src/sql_executor/guard.py#block10",
        "src/sql_executor/guard.py#block11",
        "src/sql_executor/guard.py#block12",
        "src/sql_executor/guard.py#block13"
      ]
    },
    {
      "name": "04 · Fetch bounded results",
      "ids": [
        "src/sql_executor/rows.py#block1",
        "src/sql_executor/rows.py#block2",
        "src/sql_executor/rows.py#block3",
        "src/sql_executor/rows.py#block4",
        "src/sql_executor/rows.py#block5"
      ]
    },
    {
      "name": "05 · Connect validator and CLI",
      "ids": [
        "src/sql_executor/executor.py#block1",
        "src/sql_executor/executor.py#block2",
        "src/sql_executor/executor.py#block3",
        "src/sql_executor/executor.py#block4",
        "src/sql_executor/executor.py#block5",
        "src/sql_executor/executor.py#block6",
        "src/sql_executor/executor.py#block7",
        "src/sql_executor/executor.py#block8",
        "src/sql_executor/executor.py#block9",
        "src/sql_executor/executor.py#block10",
        "src/sql_executor/executor.py#block11",
        "src/sql_executor/executor.py#block12",
        "src/sql_executor/cli.py#block1",
        "src/sql_executor/cli.py#block2",
        "src/sql_executor/cli.py#block3"
      ]
    },
    {
      "name": "06 · Verify execution boundaries",
      "ids": [
        "tests/test_executor.py#block1",
        "tests/test_executor.py#block2",
        "tests/test_executor.py#block3",
        "tests/test_executor.py#block4",
        "tests/test_executor.py#block5",
        "tests/test_executor.py#block6",
        "tests/test_executor.py#block7",
        "tests/test_executor.py#block8",
        "tests/test_executor.py#block9",
        "tests/test_executor.py#block10",
        "tests/test_executor.py#block11",
        "tests/test_executor.py#block12",
        "tests/test_executor.py#block13",
        "tests/test_executor.py#block14",
        "tests/test_executor.py#block15",
        "tests/test_executor.py#block16",
        "tests/test_executor.py#block17",
        "tests/test_executor.py#block18",
        "tests/test_executor.py#block19",
        "tests/test_executor.py#block20",
        "tests/test_executor.py#block21",
        "tests/test_executor.py#block22",
        "tests/test_executor.py#block23",
        "tests/test_executor.py#block24",
        "tests/test_executor.py#block25",
        "tests/test_executor.py#block26",
        "tests/test_executor.py#block27",
        "tests/test_executor.py#block28",
        "tests/test_executor.py#block29",
        "tests/test_executor.py#block30",
        "tests/test_executor.py#block31",
        "tests/test_executor.py#block32",
        "tests/test_executor.py#block33",
        "tests/test_executor.py#block34",
        "tests/test_executor.py#block35",
        "tests/test_executor.py#block36",
        "tests/test_executor.py#block37"
      ]
    }
  ],
  "sections": [
    [
      "Foundation",
      [
        "Package foundation",
        "Bound execution and results"
      ]
    ],
    [
      "Guard and execute",
      [
        "Guard the SQLite connection",
        "Fetch bounded results",
        "Connect validator and CLI"
      ]
    ],
    [
      "Verify",
      [
        "Verify execution boundaries"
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
      "title": "Create the independent executor application",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": null,
      "command": "mkdir -p ai-d04-m08-read-only-sql-executor-with-timeout/project",
      "output": "Expected: executor project directory created.",
      "root": true
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the executor project",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": null,
      "command": "cd ai-d04-m08-read-only-sql-executor-with-timeout/project",
      "output": "Expected: inside the executor application."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Confirm Python 3.12",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": null,
      "command": "python --version",
      "output": "Expected: Python 3.12.x."
    },
    {
      "id": "step:5",
      "kind": "setup",
      "title": "Confirm the tested package manager",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": null,
      "command": "uv --version",
      "output": "Expected: uv 0.13.15."
    },
    {
      "id": "step:6",
      "kind": "setup",
      "title": "Create the executor source directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": null,
      "command": "mkdir -p src/sql_executor",
      "output": "Expected: src/sql_executor created.",
      "folder": "src/sql_executor"
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create the regression test directory",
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
      "title": "Create the package configuration",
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
      "title": "Pin the existing build backend",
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
      "title": "Declare actual prior application dependencies",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Package foundation",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-executor\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"sql-validator==0.1.0\", \"chinook-gold==0.1.0\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:11",
      "kind": "block",
      "title": "Locate the real validator and SQL pipeline",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Package foundation",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-executor\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"sql-validator==0.1.0\", \"chinook-gold==0.1.0\"]\n\n[tool.uv.sources]\nsql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Resolve the remaining pinned local packages",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Package foundation",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-executor\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"sql-validator==0.1.0\", \"chinook-gold==0.1.0\"]\n\n[tool.uv.sources]\nsql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Register the installed executor command",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block5",
      "phase": "01 · Package foundation",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-executor\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"sql-validator==0.1.0\", \"chinook-gold==0.1.0\"]\n\n[tool.uv.sources]\nsql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n\n[project.scripts]\nsql-executor = \"sql_executor.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/sql_executor/__init__.py",
      "kind": "file",
      "title": "Create the executor package initializer",
      "path": "src/sql_executor/__init__.py",
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": "",
      "command": "touch src/sql_executor/__init__.py",
      "output": "Expected: empty src/sql_executor/__init__.py created."
    },
    {
      "id": "step:15",
      "kind": "block",
      "title": "Expose the executor version",
      "path": "src/sql_executor/__init__.py",
      "blockId": "src/sql_executor/__init__.py#block1",
      "phase": "01 · Package foundation",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/sql_executor/contract.py",
      "kind": "file",
      "title": "Create the structured execution result",
      "path": "src/sql_executor/contract.py",
      "blockId": null,
      "phase": "02 · Bound execution and results",
      "snapshot": "",
      "command": "touch src/sql_executor/contract.py",
      "output": "Expected: empty src/sql_executor/contract.py created."
    },
    {
      "id": "step:17",
      "kind": "block",
      "title": "Define supported SQLite return values",
      "path": "src/sql_executor/contract.py",
      "blockId": "src/sql_executor/contract.py#block1",
      "phase": "02 · Bound execution and results",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom time import monotonic\n\n\nSqlValue = int | float | str | None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Define immutable outcome and latency fields",
      "path": "src/sql_executor/contract.py",
      "blockId": "src/sql_executor/contract.py#block2",
      "phase": "02 · Bound execution and results",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom time import monotonic\n\n\nSqlValue = int | float | str | None\n\n\n@dataclass(frozen=True)\nclass Execution:\n    status: str\n    code: str\n    message: str\n    elapsed_ms: float\n    columns: tuple[str, ...] = ()\n    rows: tuple[tuple[SqlValue, ...], ...] = ()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Serialize rows and derive the row count",
      "path": "src/sql_executor/contract.py",
      "blockId": "src/sql_executor/contract.py#block3",
      "phase": "02 · Bound execution and results",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom time import monotonic\n\n\nSqlValue = int | float | str | None\n\n\n@dataclass(frozen=True)\nclass Execution:\n    status: str\n    code: str\n    message: str\n    elapsed_ms: float\n    columns: tuple[str, ...] = ()\n    rows: tuple[tuple[SqlValue, ...], ...] = ()\n    @property\n    def row_count(self) -> int:\n        return len(self.rows)\n\n    def to_dict(self) -> dict:\n        return {**asdict(self), \"row_count\": self.row_count}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Define fixed messages for rejected execution",
      "path": "src/sql_executor/contract.py",
      "blockId": "src/sql_executor/contract.py#block4",
      "phase": "02 · Bound execution and results",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom time import monotonic\n\n\nSqlValue = int | float | str | None\n\n\n@dataclass(frozen=True)\nclass Execution:\n    status: str\n    code: str\n    message: str\n    elapsed_ms: float\n    columns: tuple[str, ...] = ()\n    rows: tuple[tuple[SqlValue, ...], ...] = ()\n    @property\n    def row_count(self) -> int:\n        return len(self.rows)\n\n    def to_dict(self) -> dict:\n        return {**asdict(self), \"row_count\": self.row_count}\n\n\nERRORS = {\n    \"ARGUMENT\": (\"denied\", \"Use a local database Path, a timeout above zero and at most five seconds, and an optional Event.\"),\n    \"VALIDATION_REQUIRED\": (\"denied\", \"Submit a successfully validated SQL draft.\"),\n    \"VALIDATION_CHANGED\": (\"denied\", \"Revalidate the exact SQL under the trusted table selection.\"),\n    \"ACCESS\": (\"denied\", \"The database denied an unapproved operation or data reference.\"),\n    \"SCHEMA\": (\"denied\", \"Use the expected ordinary tables and approved columns of the trusted fixture.\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Define timeout and resource-limit outcomes",
      "path": "src/sql_executor/contract.py",
      "blockId": "src/sql_executor/contract.py#block5",
      "phase": "02 · Bound execution and results",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom time import monotonic\n\n\nSqlValue = int | float | str | None\n\n\n@dataclass(frozen=True)\nclass Execution:\n    status: str\n    code: str\n    message: str\n    elapsed_ms: float\n    columns: tuple[str, ...] = ()\n    rows: tuple[tuple[SqlValue, ...], ...] = ()\n    @property\n    def row_count(self) -> int:\n        return len(self.rows)\n\n    def to_dict(self) -> dict:\n        return {**asdict(self), \"row_count\": self.row_count}\n\n\nERRORS = {\n    \"ARGUMENT\": (\"denied\", \"Use a local database Path, a timeout above zero and at most five seconds, and an optional Event.\"),\n    \"VALIDATION_REQUIRED\": (\"denied\", \"Submit a successfully validated SQL draft.\"),\n    \"VALIDATION_CHANGED\": (\"denied\", \"Revalidate the exact SQL under the trusted table selection.\"),\n    \"ACCESS\": (\"denied\", \"The database denied an unapproved operation or data reference.\"),\n    \"SCHEMA\": (\"denied\", \"Use the expected ordinary tables and approved columns of the trusted fixture.\"),\n    \"RESULT_LIMIT\": (\"error\", \"The result exceeded its permitted row bound.\"),\n    \"RESULT_SIZE\": (\"error\", \"The result exceeded its supported size or value types.\"),\n    \"CONFIG\": (\"error\", \"Use a SQLite build supporting the required read-only connection guards.\"),\n    \"DATABASE\": (\"error\", \"SQLite could not complete the authorized query; check the fixture and SQL.\"),\n    \"DATABASE_BUSY\": (\"error\", \"The database is busy; try again after the other operation finishes.\"),\n    \"TIMEOUT\": (\"timeout\", \"The query exceeded its execution time budget.\"),\n    \"CANCELLED\": (\"cancelled\", \"The query was cancelled.\"),\n}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Create a controlled internal failure signal",
      "path": "src/sql_executor/contract.py",
      "blockId": "src/sql_executor/contract.py#block6",
      "phase": "02 · Bound execution and results",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom time import monotonic\n\n\nSqlValue = int | float | str | None\n\n\n@dataclass(frozen=True)\nclass Execution:\n    status: str\n    code: str\n    message: str\n    elapsed_ms: float\n    columns: tuple[str, ...] = ()\n    rows: tuple[tuple[SqlValue, ...], ...] = ()\n    @property\n    def row_count(self) -> int:\n        return len(self.rows)\n\n    def to_dict(self) -> dict:\n        return {**asdict(self), \"row_count\": self.row_count}\n\n\nERRORS = {\n    \"ARGUMENT\": (\"denied\", \"Use a local database Path, a timeout above zero and at most five seconds, and an optional Event.\"),\n    \"VALIDATION_REQUIRED\": (\"denied\", \"Submit a successfully validated SQL draft.\"),\n    \"VALIDATION_CHANGED\": (\"denied\", \"Revalidate the exact SQL under the trusted table selection.\"),\n    \"ACCESS\": (\"denied\", \"The database denied an unapproved operation or data reference.\"),\n    \"SCHEMA\": (\"denied\", \"Use the expected ordinary tables and approved columns of the trusted fixture.\"),\n    \"RESULT_LIMIT\": (\"error\", \"The result exceeded its permitted row bound.\"),\n    \"RESULT_SIZE\": (\"error\", \"The result exceeded its supported size or value types.\"),\n    \"CONFIG\": (\"error\", \"Use a SQLite build supporting the required read-only connection guards.\"),\n    \"DATABASE\": (\"error\", \"SQLite could not complete the authorized query; check the fixture and SQL.\"),\n    \"DATABASE_BUSY\": (\"error\", \"The database is busy; try again after the other operation finishes.\"),\n    \"TIMEOUT\": (\"timeout\", \"The query exceeded its execution time budget.\"),\n    \"CANCELLED\": (\"cancelled\", \"The query was cancelled.\"),\n}\n\n\nclass Failure(Exception):\n    def __init__(self, code: str):\n        super().__init__(code)\n        self.code = code\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Measure elapsed time and produce empty failure results",
      "path": "src/sql_executor/contract.py",
      "blockId": "src/sql_executor/contract.py#block7",
      "phase": "02 · Bound execution and results",
      "snapshot": "from dataclasses import asdict, dataclass\nfrom time import monotonic\n\n\nSqlValue = int | float | str | None\n\n\n@dataclass(frozen=True)\nclass Execution:\n    status: str\n    code: str\n    message: str\n    elapsed_ms: float\n    columns: tuple[str, ...] = ()\n    rows: tuple[tuple[SqlValue, ...], ...] = ()\n    @property\n    def row_count(self) -> int:\n        return len(self.rows)\n\n    def to_dict(self) -> dict:\n        return {**asdict(self), \"row_count\": self.row_count}\n\n\nERRORS = {\n    \"ARGUMENT\": (\"denied\", \"Use a local database Path, a timeout above zero and at most five seconds, and an optional Event.\"),\n    \"VALIDATION_REQUIRED\": (\"denied\", \"Submit a successfully validated SQL draft.\"),\n    \"VALIDATION_CHANGED\": (\"denied\", \"Revalidate the exact SQL under the trusted table selection.\"),\n    \"ACCESS\": (\"denied\", \"The database denied an unapproved operation or data reference.\"),\n    \"SCHEMA\": (\"denied\", \"Use the expected ordinary tables and approved columns of the trusted fixture.\"),\n    \"RESULT_LIMIT\": (\"error\", \"The result exceeded its permitted row bound.\"),\n    \"RESULT_SIZE\": (\"error\", \"The result exceeded its supported size or value types.\"),\n    \"CONFIG\": (\"error\", \"Use a SQLite build supporting the required read-only connection guards.\"),\n    \"DATABASE\": (\"error\", \"SQLite could not complete the authorized query; check the fixture and SQL.\"),\n    \"DATABASE_BUSY\": (\"error\", \"The database is busy; try again after the other operation finishes.\"),\n    \"TIMEOUT\": (\"timeout\", \"The query exceeded its execution time budget.\"),\n    \"CANCELLED\": (\"cancelled\", \"The query was cancelled.\"),\n}\n\n\nclass Failure(Exception):\n    def __init__(self, code: str):\n        super().__init__(code)\n        self.code = code\n\n\ndef elapsed(started: float) -> float:\n    return round(max(0.0, monotonic() - started) * 1000, 3)\n\n\ndef failure(code: str, started: float) -> Execution:\n    status, message = ERRORS[code]\n    return Execution(status, code, message, elapsed(started))\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/sql_executor/budget.py",
      "kind": "file",
      "title": "Create the query deadline and cancellation state",
      "path": "src/sql_executor/budget.py",
      "blockId": null,
      "phase": "02 · Bound execution and results",
      "snapshot": "",
      "command": "touch src/sql_executor/budget.py",
      "output": "Expected: empty src/sql_executor/budget.py created."
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Define the default five second query budget",
      "path": "src/sql_executor/budget.py",
      "blockId": "src/sql_executor/budget.py#block1",
      "phase": "02 · Bound execution and results",
      "snapshot": "from threading import Event\nfrom time import monotonic\n\nfrom .contract import Failure\n\n\nMAX_SECONDS = 5.0\nPROGRESS_STEPS = 1000\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Validate the time budget and cancellation argument",
      "path": "src/sql_executor/budget.py",
      "blockId": "src/sql_executor/budget.py#block2",
      "phase": "02 · Bound execution and results",
      "snapshot": "from threading import Event\nfrom time import monotonic\n\nfrom .contract import Failure\n\n\nMAX_SECONDS = 5.0\nPROGRESS_STEPS = 1000\n\n\nclass Budget:\n    def __init__(self, started: float, seconds: float, cancel: Event | None):\n        if type(seconds) not in (int, float) or not 0 < seconds <= MAX_SECONDS:\n            raise Failure(\"ARGUMENT\")\n        if cancel is not None and not isinstance(cancel, Event):\n            raise Failure(\"ARGUMENT\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Store a single absolute deadline",
      "path": "src/sql_executor/budget.py",
      "blockId": "src/sql_executor/budget.py#block3",
      "phase": "02 · Bound execution and results",
      "snapshot": "from threading import Event\nfrom time import monotonic\n\nfrom .contract import Failure\n\n\nMAX_SECONDS = 5.0\nPROGRESS_STEPS = 1000\n\n\nclass Budget:\n    def __init__(self, started: float, seconds: float, cancel: Event | None):\n        if type(seconds) not in (int, float) or not 0 < seconds <= MAX_SECONDS:\n            raise Failure(\"ARGUMENT\")\n        if cancel is not None and not isinstance(cancel, Event):\n            raise Failure(\"ARGUMENT\")\n        self.deadline = started + seconds\n        self.cancel = cancel\n        self.reason: str | None = None\n        self.progress_calls = 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Detect and latch cancellation or expiry",
      "path": "src/sql_executor/budget.py",
      "blockId": "src/sql_executor/budget.py#block4",
      "phase": "02 · Bound execution and results",
      "snapshot": "from threading import Event\nfrom time import monotonic\n\nfrom .contract import Failure\n\n\nMAX_SECONDS = 5.0\nPROGRESS_STEPS = 1000\n\n\nclass Budget:\n    def __init__(self, started: float, seconds: float, cancel: Event | None):\n        if type(seconds) not in (int, float) or not 0 < seconds <= MAX_SECONDS:\n            raise Failure(\"ARGUMENT\")\n        if cancel is not None and not isinstance(cancel, Event):\n            raise Failure(\"ARGUMENT\")\n        self.deadline = started + seconds\n        self.cancel = cancel\n        self.reason: str | None = None\n        self.progress_calls = 0\n\n    def poll(self) -> str | None:\n        if self.reason is None:\n            if self.cancel is not None and self.cancel.is_set():\n                self.reason = \"CANCELLED\"\n            elif monotonic() >= self.deadline:\n                self.reason = \"TIMEOUT\"\n        return self.reason\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Return a stop signal to the SQLite virtual machine",
      "path": "src/sql_executor/budget.py",
      "blockId": "src/sql_executor/budget.py#block5",
      "phase": "02 · Bound execution and results",
      "snapshot": "from threading import Event\nfrom time import monotonic\n\nfrom .contract import Failure\n\n\nMAX_SECONDS = 5.0\nPROGRESS_STEPS = 1000\n\n\nclass Budget:\n    def __init__(self, started: float, seconds: float, cancel: Event | None):\n        if type(seconds) not in (int, float) or not 0 < seconds <= MAX_SECONDS:\n            raise Failure(\"ARGUMENT\")\n        if cancel is not None and not isinstance(cancel, Event):\n            raise Failure(\"ARGUMENT\")\n        self.deadline = started + seconds\n        self.cancel = cancel\n        self.reason: str | None = None\n        self.progress_calls = 0\n\n    def poll(self) -> str | None:\n        if self.reason is None:\n            if self.cancel is not None and self.cancel.is_set():\n                self.reason = \"CANCELLED\"\n            elif monotonic() >= self.deadline:\n                self.reason = \"TIMEOUT\"\n        return self.reason\n\n    def progress(self) -> int:\n        self.progress_calls += 1\n        return int(self.poll() is not None)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Check the deadline between database operations",
      "path": "src/sql_executor/budget.py",
      "blockId": "src/sql_executor/budget.py#block6",
      "phase": "02 · Bound execution and results",
      "snapshot": "from threading import Event\nfrom time import monotonic\n\nfrom .contract import Failure\n\n\nMAX_SECONDS = 5.0\nPROGRESS_STEPS = 1000\n\n\nclass Budget:\n    def __init__(self, started: float, seconds: float, cancel: Event | None):\n        if type(seconds) not in (int, float) or not 0 < seconds <= MAX_SECONDS:\n            raise Failure(\"ARGUMENT\")\n        if cancel is not None and not isinstance(cancel, Event):\n            raise Failure(\"ARGUMENT\")\n        self.deadline = started + seconds\n        self.cancel = cancel\n        self.reason: str | None = None\n        self.progress_calls = 0\n\n    def poll(self) -> str | None:\n        if self.reason is None:\n            if self.cancel is not None and self.cancel.is_set():\n                self.reason = \"CANCELLED\"\n            elif monotonic() >= self.deadline:\n                self.reason = \"TIMEOUT\"\n        return self.reason\n\n    def progress(self) -> int:\n        self.progress_calls += 1\n        return int(self.poll() is not None)\n\n    def ensure(self) -> None:\n        reason = self.poll()\n        if reason is not None:\n            raise Failure(reason)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/sql_executor/guard.py",
      "kind": "file",
      "title": "Create a guarded read-only SQLite connection",
      "path": "src/sql_executor/guard.py",
      "blockId": null,
      "phase": "03 · Guard the SQLite connection",
      "snapshot": "",
      "command": "touch src/sql_executor/guard.py",
      "output": "Expected: empty src/sql_executor/guard.py created."
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Import standard SQLite and the execution policy",
      "path": "src/sql_executor/guard.py",
      "blockId": "src/sql_executor/guard.py#block1",
      "phase": "03 · Guard the SQLite connection",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Open an existing database with read-only URI mode",
      "path": "src/sql_executor/guard.py",
      "blockId": "src/sql_executor/guard.py#block2",
      "phase": "03 · Guard the SQLite connection",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Define required SQLite connection configuration",
      "path": "src/sql_executor/guard.py",
      "blockId": "src/sql_executor/guard.py#block3",
      "phase": "03 · Guard the SQLite connection",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n\n\nFLAGS = {\n    \"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,\n    \"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,\n    \"SQLITE_DBCONFIG_DEFENSIVE\": True,\n    \"SQLITE_DBCONFIG_DQS_DML\": False,\n    \"SQLITE_DBCONFIG_ENABLE_VIEW\": False,\n    \"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,\n}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Set and verify every required connection flag",
      "path": "src/sql_executor/guard.py",
      "blockId": "src/sql_executor/guard.py#block4",
      "phase": "03 · Guard the SQLite connection",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n\n\nFLAGS = {\n    \"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,\n    \"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,\n    \"SQLITE_DBCONFIG_DEFENSIVE\": True,\n    \"SQLITE_DBCONFIG_DQS_DML\": False,\n    \"SQLITE_DBCONFIG_ENABLE_VIEW\": False,\n    \"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,\n}\n\n\ndef configure(conn: sqlite3.Connection) -> None:\n    try:\n        for name, enabled in FLAGS.items():\n            flag = getattr(sqlite3, name)\n            conn.setconfig(flag, enabled)\n            if conn.getconfig(flag) != enabled:\n                raise Failure(\"CONFIG\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Disable extension loading and apply SQLite runtime limits",
      "path": "src/sql_executor/guard.py",
      "blockId": "src/sql_executor/guard.py#block5",
      "phase": "03 · Guard the SQLite connection",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n\n\nFLAGS = {\n    \"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,\n    \"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,\n    \"SQLITE_DBCONFIG_DEFENSIVE\": True,\n    \"SQLITE_DBCONFIG_DQS_DML\": False,\n    \"SQLITE_DBCONFIG_ENABLE_VIEW\": False,\n    \"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,\n}\n\n\ndef configure(conn: sqlite3.Connection) -> None:\n    try:\n        for name, enabled in FLAGS.items():\n            flag = getattr(sqlite3, name)\n            conn.setconfig(flag, enabled)\n            if conn.getconfig(flag) != enabled:\n                raise Failure(\"CONFIG\")\n        if hasattr(conn, \"enable_load_extension\"):\n            conn.enable_load_extension(False)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_ATTACHED, 0)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_SQL_LENGTH, MAX_SQL_BYTES)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, MAX_COLUMNS)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, MAX_VALUE_BYTES)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Enable independent read-only query mode",
      "path": "src/sql_executor/guard.py",
      "blockId": "src/sql_executor/guard.py#block6",
      "phase": "03 · Guard the SQLite connection",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n\n\nFLAGS = {\n    \"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,\n    \"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,\n    \"SQLITE_DBCONFIG_DEFENSIVE\": True,\n    \"SQLITE_DBCONFIG_DQS_DML\": False,\n    \"SQLITE_DBCONFIG_ENABLE_VIEW\": False,\n    \"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,\n}\n\n\ndef configure(conn: sqlite3.Connection) -> None:\n    try:\n        for name, enabled in FLAGS.items():\n            flag = getattr(sqlite3, name)\n            conn.setconfig(flag, enabled)\n            if conn.getconfig(flag) != enabled:\n                raise Failure(\"CONFIG\")\n        if hasattr(conn, \"enable_load_extension\"):\n            conn.enable_load_extension(False)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_ATTACHED, 0)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_SQL_LENGTH, MAX_SQL_BYTES)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, MAX_COLUMNS)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, MAX_VALUE_BYTES)\n        conn.execute(\"PRAGMA query_only=ON\")\n        conn.execute(\"PRAGMA temp_store=MEMORY\")\n        if conn.execute(\"PRAGMA query_only\").fetchone() != (1,):\n            raise Failure(\"CONFIG\")\n    except (AttributeError, sqlite3.Error):\n        raise Failure(\"CONFIG\") from None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Verify physical tables before user SQL preparation",
      "path": "src/sql_executor/guard.py",
      "blockId": "src/sql_executor/guard.py#block7",
      "phase": "03 · Guard the SQLite connection",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n\n\nFLAGS = {\n    \"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,\n    \"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,\n    \"SQLITE_DBCONFIG_DEFENSIVE\": True,\n    \"SQLITE_DBCONFIG_DQS_DML\": False,\n    \"SQLITE_DBCONFIG_ENABLE_VIEW\": False,\n    \"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,\n}\n\n\ndef configure(conn: sqlite3.Connection) -> None:\n    try:\n        for name, enabled in FLAGS.items():\n            flag = getattr(sqlite3, name)\n            conn.setconfig(flag, enabled)\n            if conn.getconfig(flag) != enabled:\n                raise Failure(\"CONFIG\")\n        if hasattr(conn, \"enable_load_extension\"):\n            conn.enable_load_extension(False)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_ATTACHED, 0)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_SQL_LENGTH, MAX_SQL_BYTES)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, MAX_COLUMNS)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, MAX_VALUE_BYTES)\n        conn.execute(\"PRAGMA query_only=ON\")\n        conn.execute(\"PRAGMA temp_store=MEMORY\")\n        if conn.execute(\"PRAGMA query_only\").fetchone() != (1,):\n            raise Failure(\"CONFIG\")\n    except (AttributeError, sqlite3.Error):\n        raise Failure(\"CONFIG\") from None\n\n\ndef verify_schema(conn: sqlite3.Connection, schema: dict, budget: Budget) -> None:\n    if not schema:\n        return\n    ordinary = set()\n    for row in conn.execute(\"PRAGMA main.table_list\"):\n        budget.ensure()\n        if row[0] == \"main\" and row[2] == \"table\":\n            ordinary.add(row[1].lower())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Reject missing tables and generated approved fields",
      "path": "src/sql_executor/guard.py",
      "blockId": "src/sql_executor/guard.py#block8",
      "phase": "03 · Guard the SQLite connection",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n\n\nFLAGS = {\n    \"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,\n    \"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,\n    \"SQLITE_DBCONFIG_DEFENSIVE\": True,\n    \"SQLITE_DBCONFIG_DQS_DML\": False,\n    \"SQLITE_DBCONFIG_ENABLE_VIEW\": False,\n    \"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,\n}\n\n\ndef configure(conn: sqlite3.Connection) -> None:\n    try:\n        for name, enabled in FLAGS.items():\n            flag = getattr(sqlite3, name)\n            conn.setconfig(flag, enabled)\n            if conn.getconfig(flag) != enabled:\n                raise Failure(\"CONFIG\")\n        if hasattr(conn, \"enable_load_extension\"):\n            conn.enable_load_extension(False)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_ATTACHED, 0)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_SQL_LENGTH, MAX_SQL_BYTES)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, MAX_COLUMNS)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, MAX_VALUE_BYTES)\n        conn.execute(\"PRAGMA query_only=ON\")\n        conn.execute(\"PRAGMA temp_store=MEMORY\")\n        if conn.execute(\"PRAGMA query_only\").fetchone() != (1,):\n            raise Failure(\"CONFIG\")\n    except (AttributeError, sqlite3.Error):\n        raise Failure(\"CONFIG\") from None\n\n\ndef verify_schema(conn: sqlite3.Connection, schema: dict, budget: Budget) -> None:\n    if not schema:\n        return\n    ordinary = set()\n    for row in conn.execute(\"PRAGMA main.table_list\"):\n        budget.ensure()\n        if row[0] == \"main\" and row[2] == \"table\":\n            ordinary.add(row[1].lower())\n    if not schema.keys() <= ordinary:\n        raise Failure(\"SCHEMA\")\n    for table, allowed in schema.items():\n        budget.ensure()\n        rows = conn.execute(\"SELECT name, hidden FROM pragma_table_xinfo(?, 'main')\", (table,))\n        normal = {name.lower() for name, hidden in rows if hidden == 0}\n        if not allowed <= normal:\n            raise Failure(\"SCHEMA\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Declare the reviewed runtime function allowlist",
      "path": "src/sql_executor/guard.py",
      "blockId": "src/sql_executor/guard.py#block9",
      "phase": "03 · Guard the SQLite connection",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n\n\nFLAGS = {\n    \"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,\n    \"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,\n    \"SQLITE_DBCONFIG_DEFENSIVE\": True,\n    \"SQLITE_DBCONFIG_DQS_DML\": False,\n    \"SQLITE_DBCONFIG_ENABLE_VIEW\": False,\n    \"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,\n}\n\n\ndef configure(conn: sqlite3.Connection) -> None:\n    try:\n        for name, enabled in FLAGS.items():\n            flag = getattr(sqlite3, name)\n            conn.setconfig(flag, enabled)\n            if conn.getconfig(flag) != enabled:\n                raise Failure(\"CONFIG\")\n        if hasattr(conn, \"enable_load_extension\"):\n            conn.enable_load_extension(False)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_ATTACHED, 0)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_SQL_LENGTH, MAX_SQL_BYTES)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, MAX_COLUMNS)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, MAX_VALUE_BYTES)\n        conn.execute(\"PRAGMA query_only=ON\")\n        conn.execute(\"PRAGMA temp_store=MEMORY\")\n        if conn.execute(\"PRAGMA query_only\").fetchone() != (1,):\n            raise Failure(\"CONFIG\")\n    except (AttributeError, sqlite3.Error):\n        raise Failure(\"CONFIG\") from None\n\n\ndef verify_schema(conn: sqlite3.Connection, schema: dict, budget: Budget) -> None:\n    if not schema:\n        return\n    ordinary = set()\n    for row in conn.execute(\"PRAGMA main.table_list\"):\n        budget.ensure()\n        if row[0] == \"main\" and row[2] == \"table\":\n            ordinary.add(row[1].lower())\n    if not schema.keys() <= ordinary:\n        raise Failure(\"SCHEMA\")\n    for table, allowed in schema.items():\n        budget.ensure()\n        rows = conn.execute(\"SELECT name, hidden FROM pragma_table_xinfo(?, 'main')\", (table,))\n        normal = {name.lower() for name, hidden in rows if hidden == 0}\n        if not allowed <= normal:\n            raise Failure(\"SCHEMA\")\n\n\nFUNCTIONS = frozenset({\n    \"count\", \"sum\", \"avg\", \"min\", \"max\", \"round\", \"nullif\", \"coalesce\",\n    \"abs\", \"lower\", \"upper\", \"length\", \"substr\", \"substring\",\n    \"date\", \"datetime\", \"like\", \"iif\",\n})\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Create a deny-by-default SQLite authorizer",
      "path": "src/sql_executor/guard.py",
      "blockId": "src/sql_executor/guard.py#block10",
      "phase": "03 · Guard the SQLite connection",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n\n\nFLAGS = {\n    \"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,\n    \"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,\n    \"SQLITE_DBCONFIG_DEFENSIVE\": True,\n    \"SQLITE_DBCONFIG_DQS_DML\": False,\n    \"SQLITE_DBCONFIG_ENABLE_VIEW\": False,\n    \"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,\n}\n\n\ndef configure(conn: sqlite3.Connection) -> None:\n    try:\n        for name, enabled in FLAGS.items():\n            flag = getattr(sqlite3, name)\n            conn.setconfig(flag, enabled)\n            if conn.getconfig(flag) != enabled:\n                raise Failure(\"CONFIG\")\n        if hasattr(conn, \"enable_load_extension\"):\n            conn.enable_load_extension(False)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_ATTACHED, 0)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_SQL_LENGTH, MAX_SQL_BYTES)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, MAX_COLUMNS)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, MAX_VALUE_BYTES)\n        conn.execute(\"PRAGMA query_only=ON\")\n        conn.execute(\"PRAGMA temp_store=MEMORY\")\n        if conn.execute(\"PRAGMA query_only\").fetchone() != (1,):\n            raise Failure(\"CONFIG\")\n    except (AttributeError, sqlite3.Error):\n        raise Failure(\"CONFIG\") from None\n\n\ndef verify_schema(conn: sqlite3.Connection, schema: dict, budget: Budget) -> None:\n    if not schema:\n        return\n    ordinary = set()\n    for row in conn.execute(\"PRAGMA main.table_list\"):\n        budget.ensure()\n        if row[0] == \"main\" and row[2] == \"table\":\n            ordinary.add(row[1].lower())\n    if not schema.keys() <= ordinary:\n        raise Failure(\"SCHEMA\")\n    for table, allowed in schema.items():\n        budget.ensure()\n        rows = conn.execute(\"SELECT name, hidden FROM pragma_table_xinfo(?, 'main')\", (table,))\n        normal = {name.lower() for name, hidden in rows if hidden == 0}\n        if not allowed <= normal:\n            raise Failure(\"SCHEMA\")\n\n\nFUNCTIONS = frozenset({\n    \"count\", \"sum\", \"avg\", \"min\", \"max\", \"round\", \"nullif\", \"coalesce\",\n    \"abs\", \"lower\", \"upper\", \"length\", \"substr\", \"substring\",\n    \"date\", \"datetime\", \"like\", \"iif\",\n})\n\n\nclass AccessPolicy:\n    def __init__(self, schema: dict[str, frozenset[str]]):\n        self.schema = schema\n        self.denied = False\n\n    def deny(self) -> int:\n        self.denied = True\n        return sqlite3.SQLITE_DENY\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Authorize actual physical table and column reads",
      "path": "src/sql_executor/guard.py",
      "blockId": "src/sql_executor/guard.py#block11",
      "phase": "03 · Guard the SQLite connection",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n\n\nFLAGS = {\n    \"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,\n    \"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,\n    \"SQLITE_DBCONFIG_DEFENSIVE\": True,\n    \"SQLITE_DBCONFIG_DQS_DML\": False,\n    \"SQLITE_DBCONFIG_ENABLE_VIEW\": False,\n    \"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,\n}\n\n\ndef configure(conn: sqlite3.Connection) -> None:\n    try:\n        for name, enabled in FLAGS.items():\n            flag = getattr(sqlite3, name)\n            conn.setconfig(flag, enabled)\n            if conn.getconfig(flag) != enabled:\n                raise Failure(\"CONFIG\")\n        if hasattr(conn, \"enable_load_extension\"):\n            conn.enable_load_extension(False)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_ATTACHED, 0)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_SQL_LENGTH, MAX_SQL_BYTES)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, MAX_COLUMNS)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, MAX_VALUE_BYTES)\n        conn.execute(\"PRAGMA query_only=ON\")\n        conn.execute(\"PRAGMA temp_store=MEMORY\")\n        if conn.execute(\"PRAGMA query_only\").fetchone() != (1,):\n            raise Failure(\"CONFIG\")\n    except (AttributeError, sqlite3.Error):\n        raise Failure(\"CONFIG\") from None\n\n\ndef verify_schema(conn: sqlite3.Connection, schema: dict, budget: Budget) -> None:\n    if not schema:\n        return\n    ordinary = set()\n    for row in conn.execute(\"PRAGMA main.table_list\"):\n        budget.ensure()\n        if row[0] == \"main\" and row[2] == \"table\":\n            ordinary.add(row[1].lower())\n    if not schema.keys() <= ordinary:\n        raise Failure(\"SCHEMA\")\n    for table, allowed in schema.items():\n        budget.ensure()\n        rows = conn.execute(\"SELECT name, hidden FROM pragma_table_xinfo(?, 'main')\", (table,))\n        normal = {name.lower() for name, hidden in rows if hidden == 0}\n        if not allowed <= normal:\n            raise Failure(\"SCHEMA\")\n\n\nFUNCTIONS = frozenset({\n    \"count\", \"sum\", \"avg\", \"min\", \"max\", \"round\", \"nullif\", \"coalesce\",\n    \"abs\", \"lower\", \"upper\", \"length\", \"substr\", \"substring\",\n    \"date\", \"datetime\", \"like\", \"iif\",\n})\n\n\nclass AccessPolicy:\n    def __init__(self, schema: dict[str, frozenset[str]]):\n        self.schema = schema\n        self.denied = False\n\n    def deny(self) -> int:\n        self.denied = True\n        return sqlite3.SQLITE_DENY\n\n    def read_allowed(self, table: str | None, column: str | None, database: str | None) -> bool:\n        name = (table or \"\").lower()\n        if name not in self.schema:\n            return False\n        if column == \"\":\n            return database in (None, \"main\")\n        return database == \"main\" and column is not None and column.lower() in self.schema[name]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Allow only SELECT, reviewed reads and reviewed functions",
      "path": "src/sql_executor/guard.py",
      "blockId": "src/sql_executor/guard.py#block12",
      "phase": "03 · Guard the SQLite connection",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n\n\nFLAGS = {\n    \"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,\n    \"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,\n    \"SQLITE_DBCONFIG_DEFENSIVE\": True,\n    \"SQLITE_DBCONFIG_DQS_DML\": False,\n    \"SQLITE_DBCONFIG_ENABLE_VIEW\": False,\n    \"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,\n}\n\n\ndef configure(conn: sqlite3.Connection) -> None:\n    try:\n        for name, enabled in FLAGS.items():\n            flag = getattr(sqlite3, name)\n            conn.setconfig(flag, enabled)\n            if conn.getconfig(flag) != enabled:\n                raise Failure(\"CONFIG\")\n        if hasattr(conn, \"enable_load_extension\"):\n            conn.enable_load_extension(False)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_ATTACHED, 0)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_SQL_LENGTH, MAX_SQL_BYTES)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, MAX_COLUMNS)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, MAX_VALUE_BYTES)\n        conn.execute(\"PRAGMA query_only=ON\")\n        conn.execute(\"PRAGMA temp_store=MEMORY\")\n        if conn.execute(\"PRAGMA query_only\").fetchone() != (1,):\n            raise Failure(\"CONFIG\")\n    except (AttributeError, sqlite3.Error):\n        raise Failure(\"CONFIG\") from None\n\n\ndef verify_schema(conn: sqlite3.Connection, schema: dict, budget: Budget) -> None:\n    if not schema:\n        return\n    ordinary = set()\n    for row in conn.execute(\"PRAGMA main.table_list\"):\n        budget.ensure()\n        if row[0] == \"main\" and row[2] == \"table\":\n            ordinary.add(row[1].lower())\n    if not schema.keys() <= ordinary:\n        raise Failure(\"SCHEMA\")\n    for table, allowed in schema.items():\n        budget.ensure()\n        rows = conn.execute(\"SELECT name, hidden FROM pragma_table_xinfo(?, 'main')\", (table,))\n        normal = {name.lower() for name, hidden in rows if hidden == 0}\n        if not allowed <= normal:\n            raise Failure(\"SCHEMA\")\n\n\nFUNCTIONS = frozenset({\n    \"count\", \"sum\", \"avg\", \"min\", \"max\", \"round\", \"nullif\", \"coalesce\",\n    \"abs\", \"lower\", \"upper\", \"length\", \"substr\", \"substring\",\n    \"date\", \"datetime\", \"like\", \"iif\",\n})\n\n\nclass AccessPolicy:\n    def __init__(self, schema: dict[str, frozenset[str]]):\n        self.schema = schema\n        self.denied = False\n\n    def deny(self) -> int:\n        self.denied = True\n        return sqlite3.SQLITE_DENY\n\n    def read_allowed(self, table: str | None, column: str | None, database: str | None) -> bool:\n        name = (table or \"\").lower()\n        if name not in self.schema:\n            return False\n        if column == \"\":\n            return database in (None, \"main\")\n        return database == \"main\" and column is not None and column.lower() in self.schema[name]\n\n    def __call__(self, action, first, second, database, source) -> int:\n        if action == sqlite3.SQLITE_SELECT:\n            return sqlite3.SQLITE_OK\n        if action == sqlite3.SQLITE_READ and self.read_allowed(first, second, database):\n            return sqlite3.SQLITE_OK\n        if action == sqlite3.SQLITE_FUNCTION and (second or \"\").lower() in FUNCTIONS:\n            return sqlite3.SQLITE_OK\n        return self.deny()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Install guards before preparing approved SQL",
      "path": "src/sql_executor/guard.py",
      "blockId": "src/sql_executor/guard.py#block13",
      "phase": "03 · Guard the SQLite connection",
      "snapshot": "import sqlite3\nfrom pathlib import Path\n\nfrom sql_validator.policy import MAX_SQL_BYTES\nfrom .budget import Budget, PROGRESS_STEPS\nfrom .contract import Failure\n\n\nMAX_COLUMNS = 64\nMAX_VALUE_BYTES = 256_000\n\n\ndef open_readonly(path: Path) -> sqlite3.Connection:\n    if not isinstance(path, Path):\n        raise Failure(\"ARGUMENT\")\n    target = path.resolve(strict=True)\n    if not target.is_file():\n        raise Failure(\"DATABASE\")\n    return sqlite3.connect(target.as_uri() + \"?mode=ro\", uri=True, timeout=0, cached_statements=0)\n\n\nFLAGS = {\n    \"SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION\": False,\n    \"SQLITE_DBCONFIG_TRUSTED_SCHEMA\": False,\n    \"SQLITE_DBCONFIG_DEFENSIVE\": True,\n    \"SQLITE_DBCONFIG_DQS_DML\": False,\n    \"SQLITE_DBCONFIG_ENABLE_VIEW\": False,\n    \"SQLITE_DBCONFIG_ENABLE_TRIGGER\": False,\n}\n\n\ndef configure(conn: sqlite3.Connection) -> None:\n    try:\n        for name, enabled in FLAGS.items():\n            flag = getattr(sqlite3, name)\n            conn.setconfig(flag, enabled)\n            if conn.getconfig(flag) != enabled:\n                raise Failure(\"CONFIG\")\n        if hasattr(conn, \"enable_load_extension\"):\n            conn.enable_load_extension(False)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_ATTACHED, 0)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_SQL_LENGTH, MAX_SQL_BYTES)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_COLUMN, MAX_COLUMNS)\n        conn.setlimit(sqlite3.SQLITE_LIMIT_LENGTH, MAX_VALUE_BYTES)\n        conn.execute(\"PRAGMA query_only=ON\")\n        conn.execute(\"PRAGMA temp_store=MEMORY\")\n        if conn.execute(\"PRAGMA query_only\").fetchone() != (1,):\n            raise Failure(\"CONFIG\")\n    except (AttributeError, sqlite3.Error):\n        raise Failure(\"CONFIG\") from None\n\n\ndef verify_schema(conn: sqlite3.Connection, schema: dict, budget: Budget) -> None:\n    if not schema:\n        return\n    ordinary = set()\n    for row in conn.execute(\"PRAGMA main.table_list\"):\n        budget.ensure()\n        if row[0] == \"main\" and row[2] == \"table\":\n            ordinary.add(row[1].lower())\n    if not schema.keys() <= ordinary:\n        raise Failure(\"SCHEMA\")\n    for table, allowed in schema.items():\n        budget.ensure()\n        rows = conn.execute(\"SELECT name, hidden FROM pragma_table_xinfo(?, 'main')\", (table,))\n        normal = {name.lower() for name, hidden in rows if hidden == 0}\n        if not allowed <= normal:\n            raise Failure(\"SCHEMA\")\n\n\nFUNCTIONS = frozenset({\n    \"count\", \"sum\", \"avg\", \"min\", \"max\", \"round\", \"nullif\", \"coalesce\",\n    \"abs\", \"lower\", \"upper\", \"length\", \"substr\", \"substring\",\n    \"date\", \"datetime\", \"like\", \"iif\",\n})\n\n\nclass AccessPolicy:\n    def __init__(self, schema: dict[str, frozenset[str]]):\n        self.schema = schema\n        self.denied = False\n\n    def deny(self) -> int:\n        self.denied = True\n        return sqlite3.SQLITE_DENY\n\n    def read_allowed(self, table: str | None, column: str | None, database: str | None) -> bool:\n        name = (table or \"\").lower()\n        if name not in self.schema:\n            return False\n        if column == \"\":\n            return database in (None, \"main\")\n        return database == \"main\" and column is not None and column.lower() in self.schema[name]\n\n    def __call__(self, action, first, second, database, source) -> int:\n        if action == sqlite3.SQLITE_SELECT:\n            return sqlite3.SQLITE_OK\n        if action == sqlite3.SQLITE_READ and self.read_allowed(first, second, database):\n            return sqlite3.SQLITE_OK\n        if action == sqlite3.SQLITE_FUNCTION and (second or \"\").lower() in FUNCTIONS:\n            return sqlite3.SQLITE_OK\n        return self.deny()\n\n\ndef install_guards(conn: sqlite3.Connection, access: AccessPolicy, budget: Budget) -> None:\n    configure(conn)\n    conn.set_progress_handler(budget.progress, PROGRESS_STEPS)\n    budget.ensure()\n    conn.execute(\"BEGIN\")\n    verify_schema(conn, access.schema, budget)\n    budget.ensure()\n    conn.set_authorizer(access)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/sql_executor/rows.py",
      "kind": "file",
      "title": "Create bounded row collection",
      "path": "src/sql_executor/rows.py",
      "blockId": null,
      "phase": "04 · Fetch bounded results",
      "snapshot": "",
      "command": "touch src/sql_executor/rows.py",
      "output": "Expected: empty src/sql_executor/rows.py created."
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Import the safe result and resource bounds",
      "path": "src/sql_executor/rows.py",
      "blockId": "src/sql_executor/rows.py#block1",
      "phase": "04 · Fetch bounded results",
      "snapshot": "import json\nimport sqlite3\n\nfrom sql_validator.policy import MAX_LIMIT\nfrom .budget import Budget\nfrom .contract import Failure, SqlValue\nfrom .guard import MAX_COLUMNS\n\n\nMAX_RESULT_BYTES = 512_000\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Measure only JSON-compatible result data",
      "path": "src/sql_executor/rows.py",
      "blockId": "src/sql_executor/rows.py#block2",
      "phase": "04 · Fetch bounded results",
      "snapshot": "import json\nimport sqlite3\n\nfrom sql_validator.policy import MAX_LIMIT\nfrom .budget import Budget\nfrom .contract import Failure, SqlValue\nfrom .guard import MAX_COLUMNS\n\n\nMAX_RESULT_BYTES = 512_000\n\n\ndef encoded_size(values: tuple[SqlValue, ...]) -> int:\n    if any(type(value) not in (str, int, float, type(None)) for value in values):\n        raise Failure(\"RESULT_SIZE\")\n    try:\n        return len(json.dumps(values, ensure_ascii=True, allow_nan=False, separators=(\",\", \":\")))\n    except (TypeError, ValueError):\n        raise Failure(\"RESULT_SIZE\") from None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Read column metadata and initialize bounded collection",
      "path": "src/sql_executor/rows.py",
      "blockId": "src/sql_executor/rows.py#block3",
      "phase": "04 · Fetch bounded results",
      "snapshot": "import json\nimport sqlite3\n\nfrom sql_validator.policy import MAX_LIMIT\nfrom .budget import Budget\nfrom .contract import Failure, SqlValue\nfrom .guard import MAX_COLUMNS\n\n\nMAX_RESULT_BYTES = 512_000\n\n\ndef encoded_size(values: tuple[SqlValue, ...]) -> int:\n    if any(type(value) not in (str, int, float, type(None)) for value in values):\n        raise Failure(\"RESULT_SIZE\")\n    try:\n        return len(json.dumps(values, ensure_ascii=True, allow_nan=False, separators=(\",\", \":\")))\n    except (TypeError, ValueError):\n        raise Failure(\"RESULT_SIZE\") from None\n\n\ndef collect(cursor: sqlite3.Cursor, limit: int, budget: Budget) -> tuple[tuple[str, ...], tuple]:\n    if cursor.description is None:\n        raise Failure(\"DATABASE\")\n    columns = tuple(item[0] for item in cursor.description)\n    if not 0 < len(columns) <= MAX_COLUMNS:\n        raise Failure(\"RESULT_SIZE\")\n    size = encoded_size(columns) + 2\n    rows: list[tuple[SqlValue, ...]] = []\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Fetch one row at a time under the same deadline",
      "path": "src/sql_executor/rows.py",
      "blockId": "src/sql_executor/rows.py#block4",
      "phase": "04 · Fetch bounded results",
      "snapshot": "import json\nimport sqlite3\n\nfrom sql_validator.policy import MAX_LIMIT\nfrom .budget import Budget\nfrom .contract import Failure, SqlValue\nfrom .guard import MAX_COLUMNS\n\n\nMAX_RESULT_BYTES = 512_000\n\n\ndef encoded_size(values: tuple[SqlValue, ...]) -> int:\n    if any(type(value) not in (str, int, float, type(None)) for value in values):\n        raise Failure(\"RESULT_SIZE\")\n    try:\n        return len(json.dumps(values, ensure_ascii=True, allow_nan=False, separators=(\",\", \":\")))\n    except (TypeError, ValueError):\n        raise Failure(\"RESULT_SIZE\") from None\n\n\ndef collect(cursor: sqlite3.Cursor, limit: int, budget: Budget) -> tuple[tuple[str, ...], tuple]:\n    if cursor.description is None:\n        raise Failure(\"DATABASE\")\n    columns = tuple(item[0] for item in cursor.description)\n    if not 0 < len(columns) <= MAX_COLUMNS:\n        raise Failure(\"RESULT_SIZE\")\n    size = encoded_size(columns) + 2\n    rows: list[tuple[SqlValue, ...]] = []\n    while True:\n        budget.ensure()\n        row = cursor.fetchone()\n        budget.ensure()\n        if row is None:\n            return columns, tuple(rows)\n        if len(rows) >= min(limit, MAX_LIMIT):\n            raise Failure(\"RESULT_LIMIT\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Apply the result-data byte limit before storing rows",
      "path": "src/sql_executor/rows.py",
      "blockId": "src/sql_executor/rows.py#block5",
      "phase": "04 · Fetch bounded results",
      "snapshot": "import json\nimport sqlite3\n\nfrom sql_validator.policy import MAX_LIMIT\nfrom .budget import Budget\nfrom .contract import Failure, SqlValue\nfrom .guard import MAX_COLUMNS\n\n\nMAX_RESULT_BYTES = 512_000\n\n\ndef encoded_size(values: tuple[SqlValue, ...]) -> int:\n    if any(type(value) not in (str, int, float, type(None)) for value in values):\n        raise Failure(\"RESULT_SIZE\")\n    try:\n        return len(json.dumps(values, ensure_ascii=True, allow_nan=False, separators=(\",\", \":\")))\n    except (TypeError, ValueError):\n        raise Failure(\"RESULT_SIZE\") from None\n\n\ndef collect(cursor: sqlite3.Cursor, limit: int, budget: Budget) -> tuple[tuple[str, ...], tuple]:\n    if cursor.description is None:\n        raise Failure(\"DATABASE\")\n    columns = tuple(item[0] for item in cursor.description)\n    if not 0 < len(columns) <= MAX_COLUMNS:\n        raise Failure(\"RESULT_SIZE\")\n    size = encoded_size(columns) + 2\n    rows: list[tuple[SqlValue, ...]] = []\n    while True:\n        budget.ensure()\n        row = cursor.fetchone()\n        budget.ensure()\n        if row is None:\n            return columns, tuple(rows)\n        if len(rows) >= min(limit, MAX_LIMIT):\n            raise Failure(\"RESULT_LIMIT\")\n        size += encoded_size(row) + (1 if rows else 0)\n        if size > MAX_RESULT_BYTES:\n            raise Failure(\"RESULT_SIZE\")\n        rows.append(row)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/sql_executor/executor.py",
      "kind": "file",
      "title": "Connect validation to guarded execution",
      "path": "src/sql_executor/executor.py",
      "blockId": null,
      "phase": "05 · Connect validator and CLI",
      "snapshot": "",
      "command": "touch src/sql_executor/executor.py",
      "output": "Expected: empty src/sql_executor/executor.py created."
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Import the previous approval record and validator",
      "path": "src/sql_executor/executor.py",
      "blockId": "src/sql_executor/executor.py#block1",
      "phase": "05 · Connect validator and CLI",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Import the shared execution boundaries",
      "path": "src/sql_executor/executor.py",
      "blockId": "src/sql_executor/executor.py#block2",
      "phase": "05 · Connect validator and CLI",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\nfrom sql_validator.policy import MAX_LIMIT, allowed_schema\nfrom .budget import Budget, MAX_SECONDS\nfrom .contract import Execution, Failure, elapsed, failure\nfrom .guard import AccessPolicy, open_readonly, install_guards\nfrom .rows import collect\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:54",
      "kind": "block",
      "title": "Require a genuine successful validation record",
      "path": "src/sql_executor/executor.py",
      "blockId": "src/sql_executor/executor.py#block3",
      "phase": "05 · Connect validator and CLI",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\nfrom sql_validator.policy import MAX_LIMIT, allowed_schema\nfrom .budget import Budget, MAX_SECONDS\nfrom .contract import Execution, Failure, elapsed, failure\nfrom .guard import AccessPolicy, open_readonly, install_guards\nfrom .rows import collect\n\n\ndef recheck(decision: Validation, selected_tables: tuple[str, ...] | None) -> Validation:\n    if type(decision) is not Validation or decision.allowed is not True or decision.code != \"OK\":\n        raise Failure(\"VALIDATION_REQUIRED\")\n    if type(decision.sql) is not str or type(decision.limit) is not int or not 0 <= decision.limit <= MAX_LIMIT:\n        raise Failure(\"VALIDATION_REQUIRED\")\n    fresh = validate_sql(decision.sql, selected_tables)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Compare the exact fresh approval before execution",
      "path": "src/sql_executor/executor.py",
      "blockId": "src/sql_executor/executor.py#block4",
      "phase": "05 · Connect validator and CLI",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\nfrom sql_validator.policy import MAX_LIMIT, allowed_schema\nfrom .budget import Budget, MAX_SECONDS\nfrom .contract import Execution, Failure, elapsed, failure\nfrom .guard import AccessPolicy, open_readonly, install_guards\nfrom .rows import collect\n\n\ndef recheck(decision: Validation, selected_tables: tuple[str, ...] | None) -> Validation:\n    if type(decision) is not Validation or decision.allowed is not True or decision.code != \"OK\":\n        raise Failure(\"VALIDATION_REQUIRED\")\n    if type(decision.sql) is not str or type(decision.limit) is not int or not 0 <= decision.limit <= MAX_LIMIT:\n        raise Failure(\"VALIDATION_REQUIRED\")\n    fresh = validate_sql(decision.sql, selected_tables)\n    if not fresh.allowed or fresh != decision:\n        raise Failure(\"VALIDATION_CHANGED\")\n    return fresh\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Classify SQLite failures without echoing raw errors",
      "path": "src/sql_executor/executor.py",
      "blockId": "src/sql_executor/executor.py#block5",
      "phase": "05 · Connect validator and CLI",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\nfrom sql_validator.policy import MAX_LIMIT, allowed_schema\nfrom .budget import Budget, MAX_SECONDS\nfrom .contract import Execution, Failure, elapsed, failure\nfrom .guard import AccessPolicy, open_readonly, install_guards\nfrom .rows import collect\n\n\ndef recheck(decision: Validation, selected_tables: tuple[str, ...] | None) -> Validation:\n    if type(decision) is not Validation or decision.allowed is not True or decision.code != \"OK\":\n        raise Failure(\"VALIDATION_REQUIRED\")\n    if type(decision.sql) is not str or type(decision.limit) is not int or not 0 <= decision.limit <= MAX_LIMIT:\n        raise Failure(\"VALIDATION_REQUIRED\")\n    fresh = validate_sql(decision.sql, selected_tables)\n    if not fresh.allowed or fresh != decision:\n        raise Failure(\"VALIDATION_CHANGED\")\n    return fresh\n\n\ndef classify(exc: sqlite3.Error, access: AccessPolicy | None, budget: Budget | None) -> str:\n    if access is not None and access.denied:\n        return \"ACCESS\"\n    reason = budget.poll() if budget is not None else None\n    if reason is not None:\n        return reason\n    code = (getattr(exc, \"sqlite_errorcode\", 0) or 0) & 255\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:57",
      "kind": "block",
      "title": "Map busy and oversized database results",
      "path": "src/sql_executor/executor.py",
      "blockId": "src/sql_executor/executor.py#block6",
      "phase": "05 · Connect validator and CLI",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\nfrom sql_validator.policy import MAX_LIMIT, allowed_schema\nfrom .budget import Budget, MAX_SECONDS\nfrom .contract import Execution, Failure, elapsed, failure\nfrom .guard import AccessPolicy, open_readonly, install_guards\nfrom .rows import collect\n\n\ndef recheck(decision: Validation, selected_tables: tuple[str, ...] | None) -> Validation:\n    if type(decision) is not Validation or decision.allowed is not True or decision.code != \"OK\":\n        raise Failure(\"VALIDATION_REQUIRED\")\n    if type(decision.sql) is not str or type(decision.limit) is not int or not 0 <= decision.limit <= MAX_LIMIT:\n        raise Failure(\"VALIDATION_REQUIRED\")\n    fresh = validate_sql(decision.sql, selected_tables)\n    if not fresh.allowed or fresh != decision:\n        raise Failure(\"VALIDATION_CHANGED\")\n    return fresh\n\n\ndef classify(exc: sqlite3.Error, access: AccessPolicy | None, budget: Budget | None) -> str:\n    if access is not None and access.denied:\n        return \"ACCESS\"\n    reason = budget.poll() if budget is not None else None\n    if reason is not None:\n        return reason\n    code = (getattr(exc, \"sqlite_errorcode\", 0) or 0) & 255\n    if code in (sqlite3.SQLITE_BUSY, sqlite3.SQLITE_LOCKED):\n        return \"DATABASE_BUSY\"\n    if code == sqlite3.SQLITE_TOOBIG:\n        return \"RESULT_SIZE\"\n    return \"DATABASE\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Start a single bounded validated execution attempt",
      "path": "src/sql_executor/executor.py",
      "blockId": "src/sql_executor/executor.py#block7",
      "phase": "05 · Connect validator and CLI",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\nfrom sql_validator.policy import MAX_LIMIT, allowed_schema\nfrom .budget import Budget, MAX_SECONDS\nfrom .contract import Execution, Failure, elapsed, failure\nfrom .guard import AccessPolicy, open_readonly, install_guards\nfrom .rows import collect\n\n\ndef recheck(decision: Validation, selected_tables: tuple[str, ...] | None) -> Validation:\n    if type(decision) is not Validation or decision.allowed is not True or decision.code != \"OK\":\n        raise Failure(\"VALIDATION_REQUIRED\")\n    if type(decision.sql) is not str or type(decision.limit) is not int or not 0 <= decision.limit <= MAX_LIMIT:\n        raise Failure(\"VALIDATION_REQUIRED\")\n    fresh = validate_sql(decision.sql, selected_tables)\n    if not fresh.allowed or fresh != decision:\n        raise Failure(\"VALIDATION_CHANGED\")\n    return fresh\n\n\ndef classify(exc: sqlite3.Error, access: AccessPolicy | None, budget: Budget | None) -> str:\n    if access is not None and access.denied:\n        return \"ACCESS\"\n    reason = budget.poll() if budget is not None else None\n    if reason is not None:\n        return reason\n    code = (getattr(exc, \"sqlite_errorcode\", 0) or 0) & 255\n    if code in (sqlite3.SQLITE_BUSY, sqlite3.SQLITE_LOCKED):\n        return \"DATABASE_BUSY\"\n    if code == sqlite3.SQLITE_TOOBIG:\n        return \"RESULT_SIZE\"\n    return \"DATABASE\"\n\n\ndef execute_validated(path: Path, decision: Validation, selected_tables: tuple[str, ...] | None = None,\n                      *, timeout_seconds: float = MAX_SECONDS, cancel: Event | None = None) -> Execution:\n    started = monotonic()\n    access = None\n    budget = None\n    try:\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Check the budget and revalidate before connecting",
      "path": "src/sql_executor/executor.py",
      "blockId": "src/sql_executor/executor.py#block8",
      "phase": "05 · Connect validator and CLI",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\nfrom sql_validator.policy import MAX_LIMIT, allowed_schema\nfrom .budget import Budget, MAX_SECONDS\nfrom .contract import Execution, Failure, elapsed, failure\nfrom .guard import AccessPolicy, open_readonly, install_guards\nfrom .rows import collect\n\n\ndef recheck(decision: Validation, selected_tables: tuple[str, ...] | None) -> Validation:\n    if type(decision) is not Validation or decision.allowed is not True or decision.code != \"OK\":\n        raise Failure(\"VALIDATION_REQUIRED\")\n    if type(decision.sql) is not str or type(decision.limit) is not int or not 0 <= decision.limit <= MAX_LIMIT:\n        raise Failure(\"VALIDATION_REQUIRED\")\n    fresh = validate_sql(decision.sql, selected_tables)\n    if not fresh.allowed or fresh != decision:\n        raise Failure(\"VALIDATION_CHANGED\")\n    return fresh\n\n\ndef classify(exc: sqlite3.Error, access: AccessPolicy | None, budget: Budget | None) -> str:\n    if access is not None and access.denied:\n        return \"ACCESS\"\n    reason = budget.poll() if budget is not None else None\n    if reason is not None:\n        return reason\n    code = (getattr(exc, \"sqlite_errorcode\", 0) or 0) & 255\n    if code in (sqlite3.SQLITE_BUSY, sqlite3.SQLITE_LOCKED):\n        return \"DATABASE_BUSY\"\n    if code == sqlite3.SQLITE_TOOBIG:\n        return \"RESULT_SIZE\"\n    return \"DATABASE\"\n\n\ndef execute_validated(path: Path, decision: Validation, selected_tables: tuple[str, ...] | None = None,\n                      *, timeout_seconds: float = MAX_SECONDS, cancel: Event | None = None) -> Execution:\n    started = monotonic()\n    access = None\n    budget = None\n    try:\n        budget = Budget(started, timeout_seconds, cancel)\n        budget.ensure()\n        fresh = recheck(decision, selected_tables)\n        budget.ensure()\n        access = AccessPolicy(allowed_schema(fresh.tables))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Prepare and execute only exact revalidated SQL",
      "path": "src/sql_executor/executor.py",
      "blockId": "src/sql_executor/executor.py#block9",
      "phase": "05 · Connect validator and CLI",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\nfrom sql_validator.policy import MAX_LIMIT, allowed_schema\nfrom .budget import Budget, MAX_SECONDS\nfrom .contract import Execution, Failure, elapsed, failure\nfrom .guard import AccessPolicy, open_readonly, install_guards\nfrom .rows import collect\n\n\ndef recheck(decision: Validation, selected_tables: tuple[str, ...] | None) -> Validation:\n    if type(decision) is not Validation or decision.allowed is not True or decision.code != \"OK\":\n        raise Failure(\"VALIDATION_REQUIRED\")\n    if type(decision.sql) is not str or type(decision.limit) is not int or not 0 <= decision.limit <= MAX_LIMIT:\n        raise Failure(\"VALIDATION_REQUIRED\")\n    fresh = validate_sql(decision.sql, selected_tables)\n    if not fresh.allowed or fresh != decision:\n        raise Failure(\"VALIDATION_CHANGED\")\n    return fresh\n\n\ndef classify(exc: sqlite3.Error, access: AccessPolicy | None, budget: Budget | None) -> str:\n    if access is not None and access.denied:\n        return \"ACCESS\"\n    reason = budget.poll() if budget is not None else None\n    if reason is not None:\n        return reason\n    code = (getattr(exc, \"sqlite_errorcode\", 0) or 0) & 255\n    if code in (sqlite3.SQLITE_BUSY, sqlite3.SQLITE_LOCKED):\n        return \"DATABASE_BUSY\"\n    if code == sqlite3.SQLITE_TOOBIG:\n        return \"RESULT_SIZE\"\n    return \"DATABASE\"\n\n\ndef execute_validated(path: Path, decision: Validation, selected_tables: tuple[str, ...] | None = None,\n                      *, timeout_seconds: float = MAX_SECONDS, cancel: Event | None = None) -> Execution:\n    started = monotonic()\n    access = None\n    budget = None\n    try:\n        budget = Budget(started, timeout_seconds, cancel)\n        budget.ensure()\n        fresh = recheck(decision, selected_tables)\n        budget.ensure()\n        access = AccessPolicy(allowed_schema(fresh.tables))\n        with closing(open_readonly(path)) as conn:\n            install_guards(conn, access, budget)\n            budget.ensure()\n            cursor = conn.execute(fresh.sql)\n            columns, rows = collect(cursor, fresh.limit, budget)\n        budget.ensure()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Return completed results or sanitized failure",
      "path": "src/sql_executor/executor.py",
      "blockId": "src/sql_executor/executor.py#block10",
      "phase": "05 · Connect validator and CLI",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\nfrom sql_validator.policy import MAX_LIMIT, allowed_schema\nfrom .budget import Budget, MAX_SECONDS\nfrom .contract import Execution, Failure, elapsed, failure\nfrom .guard import AccessPolicy, open_readonly, install_guards\nfrom .rows import collect\n\n\ndef recheck(decision: Validation, selected_tables: tuple[str, ...] | None) -> Validation:\n    if type(decision) is not Validation or decision.allowed is not True or decision.code != \"OK\":\n        raise Failure(\"VALIDATION_REQUIRED\")\n    if type(decision.sql) is not str or type(decision.limit) is not int or not 0 <= decision.limit <= MAX_LIMIT:\n        raise Failure(\"VALIDATION_REQUIRED\")\n    fresh = validate_sql(decision.sql, selected_tables)\n    if not fresh.allowed or fresh != decision:\n        raise Failure(\"VALIDATION_CHANGED\")\n    return fresh\n\n\ndef classify(exc: sqlite3.Error, access: AccessPolicy | None, budget: Budget | None) -> str:\n    if access is not None and access.denied:\n        return \"ACCESS\"\n    reason = budget.poll() if budget is not None else None\n    if reason is not None:\n        return reason\n    code = (getattr(exc, \"sqlite_errorcode\", 0) or 0) & 255\n    if code in (sqlite3.SQLITE_BUSY, sqlite3.SQLITE_LOCKED):\n        return \"DATABASE_BUSY\"\n    if code == sqlite3.SQLITE_TOOBIG:\n        return \"RESULT_SIZE\"\n    return \"DATABASE\"\n\n\ndef execute_validated(path: Path, decision: Validation, selected_tables: tuple[str, ...] | None = None,\n                      *, timeout_seconds: float = MAX_SECONDS, cancel: Event | None = None) -> Execution:\n    started = monotonic()\n    access = None\n    budget = None\n    try:\n        budget = Budget(started, timeout_seconds, cancel)\n        budget.ensure()\n        fresh = recheck(decision, selected_tables)\n        budget.ensure()\n        access = AccessPolicy(allowed_schema(fresh.tables))\n        with closing(open_readonly(path)) as conn:\n            install_guards(conn, access, budget)\n            budget.ensure()\n            cursor = conn.execute(fresh.sql)\n            columns, rows = collect(cursor, fresh.limit, budget)\n        budget.ensure()\n        return Execution(\"ok\", \"OK\", \"Query completed.\", elapsed(started), columns, rows)\n    except Failure as exc:\n        return failure(exc.code, started)\n    except sqlite3.Error as exc:\n        return failure(classify(exc, access, budget), started)\n    except KeyboardInterrupt:\n        return failure(\"CANCELLED\", started)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Sanitize filesystem and argument failures",
      "path": "src/sql_executor/executor.py",
      "blockId": "src/sql_executor/executor.py#block11",
      "phase": "05 · Connect validator and CLI",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\nfrom sql_validator.policy import MAX_LIMIT, allowed_schema\nfrom .budget import Budget, MAX_SECONDS\nfrom .contract import Execution, Failure, elapsed, failure\nfrom .guard import AccessPolicy, open_readonly, install_guards\nfrom .rows import collect\n\n\ndef recheck(decision: Validation, selected_tables: tuple[str, ...] | None) -> Validation:\n    if type(decision) is not Validation or decision.allowed is not True or decision.code != \"OK\":\n        raise Failure(\"VALIDATION_REQUIRED\")\n    if type(decision.sql) is not str or type(decision.limit) is not int or not 0 <= decision.limit <= MAX_LIMIT:\n        raise Failure(\"VALIDATION_REQUIRED\")\n    fresh = validate_sql(decision.sql, selected_tables)\n    if not fresh.allowed or fresh != decision:\n        raise Failure(\"VALIDATION_CHANGED\")\n    return fresh\n\n\ndef classify(exc: sqlite3.Error, access: AccessPolicy | None, budget: Budget | None) -> str:\n    if access is not None and access.denied:\n        return \"ACCESS\"\n    reason = budget.poll() if budget is not None else None\n    if reason is not None:\n        return reason\n    code = (getattr(exc, \"sqlite_errorcode\", 0) or 0) & 255\n    if code in (sqlite3.SQLITE_BUSY, sqlite3.SQLITE_LOCKED):\n        return \"DATABASE_BUSY\"\n    if code == sqlite3.SQLITE_TOOBIG:\n        return \"RESULT_SIZE\"\n    return \"DATABASE\"\n\n\ndef execute_validated(path: Path, decision: Validation, selected_tables: tuple[str, ...] | None = None,\n                      *, timeout_seconds: float = MAX_SECONDS, cancel: Event | None = None) -> Execution:\n    started = monotonic()\n    access = None\n    budget = None\n    try:\n        budget = Budget(started, timeout_seconds, cancel)\n        budget.ensure()\n        fresh = recheck(decision, selected_tables)\n        budget.ensure()\n        access = AccessPolicy(allowed_schema(fresh.tables))\n        with closing(open_readonly(path)) as conn:\n            install_guards(conn, access, budget)\n            budget.ensure()\n            cursor = conn.execute(fresh.sql)\n            columns, rows = collect(cursor, fresh.limit, budget)\n        budget.ensure()\n        return Execution(\"ok\", \"OK\", \"Query completed.\", elapsed(started), columns, rows)\n    except Failure as exc:\n        return failure(exc.code, started)\n    except sqlite3.Error as exc:\n        return failure(classify(exc, access, budget), started)\n    except KeyboardInterrupt:\n        return failure(\"CANCELLED\", started)\n    except (OSError, ValueError):\n        return failure(\"DATABASE\", started)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Provide a convenient raw-SQL entry that cannot bypass validation",
      "path": "src/sql_executor/executor.py",
      "blockId": "src/sql_executor/executor.py#block12",
      "phase": "05 · Connect validator and CLI",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom pathlib import Path\nfrom threading import Event\nfrom time import monotonic\n\nfrom sql_validator.contract import Validation\nfrom sql_validator.validator import validate_sql\nfrom sql_validator.policy import MAX_LIMIT, allowed_schema\nfrom .budget import Budget, MAX_SECONDS\nfrom .contract import Execution, Failure, elapsed, failure\nfrom .guard import AccessPolicy, open_readonly, install_guards\nfrom .rows import collect\n\n\ndef recheck(decision: Validation, selected_tables: tuple[str, ...] | None) -> Validation:\n    if type(decision) is not Validation or decision.allowed is not True or decision.code != \"OK\":\n        raise Failure(\"VALIDATION_REQUIRED\")\n    if type(decision.sql) is not str or type(decision.limit) is not int or not 0 <= decision.limit <= MAX_LIMIT:\n        raise Failure(\"VALIDATION_REQUIRED\")\n    fresh = validate_sql(decision.sql, selected_tables)\n    if not fresh.allowed or fresh != decision:\n        raise Failure(\"VALIDATION_CHANGED\")\n    return fresh\n\n\ndef classify(exc: sqlite3.Error, access: AccessPolicy | None, budget: Budget | None) -> str:\n    if access is not None and access.denied:\n        return \"ACCESS\"\n    reason = budget.poll() if budget is not None else None\n    if reason is not None:\n        return reason\n    code = (getattr(exc, \"sqlite_errorcode\", 0) or 0) & 255\n    if code in (sqlite3.SQLITE_BUSY, sqlite3.SQLITE_LOCKED):\n        return \"DATABASE_BUSY\"\n    if code == sqlite3.SQLITE_TOOBIG:\n        return \"RESULT_SIZE\"\n    return \"DATABASE\"\n\n\ndef execute_validated(path: Path, decision: Validation, selected_tables: tuple[str, ...] | None = None,\n                      *, timeout_seconds: float = MAX_SECONDS, cancel: Event | None = None) -> Execution:\n    started = monotonic()\n    access = None\n    budget = None\n    try:\n        budget = Budget(started, timeout_seconds, cancel)\n        budget.ensure()\n        fresh = recheck(decision, selected_tables)\n        budget.ensure()\n        access = AccessPolicy(allowed_schema(fresh.tables))\n        with closing(open_readonly(path)) as conn:\n            install_guards(conn, access, budget)\n            budget.ensure()\n            cursor = conn.execute(fresh.sql)\n            columns, rows = collect(cursor, fresh.limit, budget)\n        budget.ensure()\n        return Execution(\"ok\", \"OK\", \"Query completed.\", elapsed(started), columns, rows)\n    except Failure as exc:\n        return failure(exc.code, started)\n    except sqlite3.Error as exc:\n        return failure(classify(exc, access, budget), started)\n    except KeyboardInterrupt:\n        return failure(\"CANCELLED\", started)\n    except (OSError, ValueError):\n        return failure(\"DATABASE\", started)\n\n\ndef execute_sql(path: Path, sql: str, selected_tables: tuple[str, ...] | None = None,\n                *, timeout_seconds: float = MAX_SECONDS, cancel: Event | None = None) -> Execution:\n    started = monotonic()\n    decision = validate_sql(sql, selected_tables)\n    if not decision.allowed:\n        return Execution(\"denied\", decision.code, decision.message, elapsed(started))\n    return execute_validated(path, decision, selected_tables, timeout_seconds=timeout_seconds, cancel=cancel)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/sql_executor/cli.py",
      "kind": "file",
      "title": "Create the installed JSON command",
      "path": "src/sql_executor/cli.py",
      "blockId": null,
      "phase": "05 · Connect validator and CLI",
      "snapshot": "",
      "command": "touch src/sql_executor/cli.py",
      "output": "Expected: empty src/sql_executor/cli.py created."
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Import command parsing and the guarded entry point",
      "path": "src/sql_executor/cli.py",
      "blockId": "src/sql_executor/cli.py#block1",
      "phase": "05 · Connect validator and CLI",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\n\nfrom .budget import MAX_SECONDS\nfrom .executor import execute_sql\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Read database, SQL and trusted narrowing options",
      "path": "src/sql_executor/cli.py",
      "blockId": "src/sql_executor/cli.py#block2",
      "phase": "05 · Connect validator and CLI",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\n\nfrom .budget import MAX_SECONDS\nfrom .executor import execute_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate and execute a bounded read-only SQLite SELECT.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\")\n    parser.add_argument(\"--timeout-seconds\", type=float, default=MAX_SECONDS)\n    args = parser.parse_args()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Serialize the real execution result and status code",
      "path": "src/sql_executor/cli.py",
      "blockId": "src/sql_executor/cli.py#block3",
      "phase": "05 · Connect validator and CLI",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\n\nfrom .budget import MAX_SECONDS\nfrom .executor import execute_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate and execute a bounded read-only SQLite SELECT.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\")\n    parser.add_argument(\"--timeout-seconds\", type=float, default=MAX_SECONDS)\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = execute_sql(args.database, args.sql, selected, timeout_seconds=args.timeout_seconds)\n    print(json.dumps(result.to_dict(), indent=2, allow_nan=False))\n    return 0 if result.status == \"ok\" else 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:tests/test_executor.py",
      "kind": "file",
      "title": "Create actual SQLite execution regressions",
      "path": "tests/test_executor.py",
      "blockId": null,
      "phase": "06 · Verify execution boundaries",
      "snapshot": "",
      "command": "touch tests/test_executor.py",
      "output": "Expected: empty tests/test_executor.py created."
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Import actual runtime controls and pytest",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block1",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Import the actual guard and validator interfaces",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block2",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "block",
      "title": "Import upstream generation and clarification fixtures",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block3",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:72",
      "kind": "block",
      "title": "Initialize the real dataset and verify final byte integrity",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block4",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Define an approved but expensive timeout fixture",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block5",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
      "kind": "block",
      "title": "Execute a real count and ordered rows",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block6",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:75",
      "kind": "block",
      "title": "Verify excess and smaller SQL limits on actual rows",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block7",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "block",
      "title": "Distinguish empty successful results from denial",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block8",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:77",
      "kind": "block",
      "title": "Verify denied and malformed inputs never open a connection",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block9",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:78",
      "kind": "block",
      "title": "Require empty sanitized denial results",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block10",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:79",
      "kind": "block",
      "title": "Reject manipulated and stale approval records",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block11",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:80",
      "kind": "block",
      "title": "Reject denied records and mismatched trusted policy",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block12",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:81",
      "kind": "block",
      "title": "Verify actual read-only and configuration settings",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block13",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:82",
      "kind": "block",
      "title": "Prove file URI mode independently prohibits writes",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block14",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:83",
      "kind": "block",
      "title": "Define independent SQLite authorizer rejection cases",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block15",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:84",
      "kind": "block",
      "title": "Prepare each prohibited statement under the actual authorizer",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block16",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:85",
      "kind": "block",
      "title": "Permit authorized actual reads and reviewed functions",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block17",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:86",
      "kind": "block",
      "title": "Simulate an upstream validator defect in a controlled test",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block18",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:87",
      "kind": "block",
      "title": "Test the independent fetch cap with a real cursor",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block19",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:88",
      "kind": "block",
      "title": "Build a benign fixture with oversized aggregate result data",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block20",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:89",
      "kind": "block",
      "title": "Reject oversized and nonfinite results without partial rows",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block21",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:90",
      "kind": "block",
      "title": "Reject substituted views and generated approved columns",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block22",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:91",
      "kind": "block",
      "title": "Confirm altered storage objects fail safely",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block23",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:92",
      "kind": "block",
      "title": "Reject invalid runtime timeout values",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block24",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:93",
      "kind": "block",
      "title": "Cancel before connection creation",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block25",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:94",
      "kind": "block",
      "title": "Observe a real SQLite progress callback during timeout",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block26",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:95",
      "kind": "block",
      "title": "Verify the real default deadline near five seconds",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block27",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    decision = validate_sql(HEAVY, (\"Track\",))\n    assert decision.allowed\n    result = execute_validated(db, decision, (\"Track\",))\n    assert result.status == \"timeout\" and result.code == \"TIMEOUT\"\n    assert stops and 4500 <= result.elapsed_ms < 15000\n    assert result.rows == () and result.columns == ()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:96",
      "kind": "block",
      "title": "Coordinate a real in-flight cancellation event",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block28",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    decision = validate_sql(HEAVY, (\"Track\",))\n    assert decision.allowed\n    result = execute_validated(db, decision, (\"Track\",))\n    assert result.status == \"timeout\" and result.code == \"TIMEOUT\"\n    assert stops and 4500 <= result.elapsed_ms < 15000\n    assert result.rows == () and result.columns == ()\n\n\ndef test_cancel_inflight(db, monkeypatch):\n    entered, cancel = Event(), Event()\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        if self.progress_calls >= 10:\n            entered.set()\n        stop = original(self)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:97",
      "kind": "block",
      "title": "Request cancellation from another thread",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block29",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    decision = validate_sql(HEAVY, (\"Track\",))\n    assert decision.allowed\n    result = execute_validated(db, decision, (\"Track\",))\n    assert result.status == \"timeout\" and result.code == \"TIMEOUT\"\n    assert stops and 4500 <= result.elapsed_ms < 15000\n    assert result.rows == () and result.columns == ()\n\n\ndef test_cancel_inflight(db, monkeypatch):\n    entered, cancel = Event(), Event()\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        if self.progress_calls >= 10:\n            entered.set()\n        stop = original(self)\n        if stop:\n            stops.append(stop)\n        return stop\n    def request_cancel():\n        if entered.wait(4):\n            cancel.set()\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    worker = Thread(target=request_cancel)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:98",
      "kind": "block",
      "title": "Verify actual in-flight cancellation and cleanup",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block30",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    decision = validate_sql(HEAVY, (\"Track\",))\n    assert decision.allowed\n    result = execute_validated(db, decision, (\"Track\",))\n    assert result.status == \"timeout\" and result.code == \"TIMEOUT\"\n    assert stops and 4500 <= result.elapsed_ms < 15000\n    assert result.rows == () and result.columns == ()\n\n\ndef test_cancel_inflight(db, monkeypatch):\n    entered, cancel = Event(), Event()\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        if self.progress_calls >= 10:\n            entered.set()\n        stop = original(self)\n        if stop:\n            stops.append(stop)\n        return stop\n    def request_cancel():\n        if entered.wait(4):\n            cancel.set()\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    worker = Thread(target=request_cancel)\n    worker.start()\n    try:\n        result = execute_sql(db, HEAVY, (\"Track\",), cancel=cancel)\n    finally:\n        worker.join(5)\n    assert entered.is_set() and stops and not worker.is_alive()\n    assert result.status == \"cancelled\" and result.code == \"CANCELLED\"\n    assert result.rows == () and result.columns == ()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:99",
      "kind": "block",
      "title": "Verify sanitized path and semantic database errors",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block31",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    decision = validate_sql(HEAVY, (\"Track\",))\n    assert decision.allowed\n    result = execute_validated(db, decision, (\"Track\",))\n    assert result.status == \"timeout\" and result.code == \"TIMEOUT\"\n    assert stops and 4500 <= result.elapsed_ms < 15000\n    assert result.rows == () and result.columns == ()\n\n\ndef test_cancel_inflight(db, monkeypatch):\n    entered, cancel = Event(), Event()\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        if self.progress_calls >= 10:\n            entered.set()\n        stop = original(self)\n        if stop:\n            stops.append(stop)\n        return stop\n    def request_cancel():\n        if entered.wait(4):\n            cancel.set()\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    worker = Thread(target=request_cancel)\n    worker.start()\n    try:\n        result = execute_sql(db, HEAVY, (\"Track\",), cancel=cancel)\n    finally:\n        worker.join(5)\n    assert entered.is_set() and stops and not worker.is_alive()\n    assert result.status == \"cancelled\" and result.code == \"CANCELLED\"\n    assert result.rows == () and result.columns == ()\n\n\ndef test_sanitized_database_errors(db, tmp_path):\n    missing = tmp_path / \"private-marker.db\"\n    result = execute_sql(missing, \"SELECT CustomerId FROM Customer\")\n    assert result.code == \"DATABASE\" and \"private-marker\" not in result.message\n    assert not missing.exists() and result.rows == ()\n    invalid = \"SELECT SUM(SUM(CustomerId)) FROM Customer\"\n    assert validate_sql(invalid).allowed\n    assert execute_sql(db, invalid).code == \"DATABASE\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:100",
      "kind": "block",
      "title": "Fail promptly on an exclusive database lock",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block32",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    decision = validate_sql(HEAVY, (\"Track\",))\n    assert decision.allowed\n    result = execute_validated(db, decision, (\"Track\",))\n    assert result.status == \"timeout\" and result.code == \"TIMEOUT\"\n    assert stops and 4500 <= result.elapsed_ms < 15000\n    assert result.rows == () and result.columns == ()\n\n\ndef test_cancel_inflight(db, monkeypatch):\n    entered, cancel = Event(), Event()\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        if self.progress_calls >= 10:\n            entered.set()\n        stop = original(self)\n        if stop:\n            stops.append(stop)\n        return stop\n    def request_cancel():\n        if entered.wait(4):\n            cancel.set()\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    worker = Thread(target=request_cancel)\n    worker.start()\n    try:\n        result = execute_sql(db, HEAVY, (\"Track\",), cancel=cancel)\n    finally:\n        worker.join(5)\n    assert entered.is_set() and stops and not worker.is_alive()\n    assert result.status == \"cancelled\" and result.code == \"CANCELLED\"\n    assert result.rows == () and result.columns == ()\n\n\ndef test_sanitized_database_errors(db, tmp_path):\n    missing = tmp_path / \"private-marker.db\"\n    result = execute_sql(missing, \"SELECT CustomerId FROM Customer\")\n    assert result.code == \"DATABASE\" and \"private-marker\" not in result.message\n    assert not missing.exists() and result.rows == ()\n    invalid = \"SELECT SUM(SUM(CustomerId)) FROM Customer\"\n    assert validate_sql(invalid).allowed\n    assert execute_sql(db, invalid).code == \"DATABASE\"\n\n\ndef test_busy_database(db):\n    with closing(sqlite3.connect(db, timeout=0)) as locker:\n        locker.execute(\"BEGIN EXCLUSIVE\")\n        try:\n            result = execute_sql(db, \"SELECT CustomerId FROM Customer\")\n            assert result.code == \"DATABASE_BUSY\" and result.elapsed_ms < 5000\n        finally:\n            locker.rollback()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:101",
      "kind": "block",
      "title": "Verify file URI path encoding with a real fixture",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block33",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    decision = validate_sql(HEAVY, (\"Track\",))\n    assert decision.allowed\n    result = execute_validated(db, decision, (\"Track\",))\n    assert result.status == \"timeout\" and result.code == \"TIMEOUT\"\n    assert stops and 4500 <= result.elapsed_ms < 15000\n    assert result.rows == () and result.columns == ()\n\n\ndef test_cancel_inflight(db, monkeypatch):\n    entered, cancel = Event(), Event()\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        if self.progress_calls >= 10:\n            entered.set()\n        stop = original(self)\n        if stop:\n            stops.append(stop)\n        return stop\n    def request_cancel():\n        if entered.wait(4):\n            cancel.set()\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    worker = Thread(target=request_cancel)\n    worker.start()\n    try:\n        result = execute_sql(db, HEAVY, (\"Track\",), cancel=cancel)\n    finally:\n        worker.join(5)\n    assert entered.is_set() and stops and not worker.is_alive()\n    assert result.status == \"cancelled\" and result.code == \"CANCELLED\"\n    assert result.rows == () and result.columns == ()\n\n\ndef test_sanitized_database_errors(db, tmp_path):\n    missing = tmp_path / \"private-marker.db\"\n    result = execute_sql(missing, \"SELECT CustomerId FROM Customer\")\n    assert result.code == \"DATABASE\" and \"private-marker\" not in result.message\n    assert not missing.exists() and result.rows == ()\n    invalid = \"SELECT SUM(SUM(CustomerId)) FROM Customer\"\n    assert validate_sql(invalid).allowed\n    assert execute_sql(db, invalid).code == \"DATABASE\"\n\n\ndef test_busy_database(db):\n    with closing(sqlite3.connect(db, timeout=0)) as locker:\n        locker.execute(\"BEGIN EXCLUSIVE\")\n        try:\n            result = execute_sql(db, \"SELECT CustomerId FROM Customer\")\n            assert result.code == \"DATABASE_BUSY\" and result.elapsed_ms < 5000\n        finally:\n            locker.rollback()\n\n\ndef test_uri_path(tmp_path):\n    path = tmp_path / \"fixture #data.db\"\n    initialize(path)\n    before = path.read_bytes()\n    assert execute_sql(path, \"SELECT COUNT(*) AS n FROM Customer\").rows == ((59,),)\n    assert path.read_bytes() == before\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:102",
      "kind": "block",
      "title": "Execute all ten actual prior generated fixtures",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block34",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    decision = validate_sql(HEAVY, (\"Track\",))\n    assert decision.allowed\n    result = execute_validated(db, decision, (\"Track\",))\n    assert result.status == \"timeout\" and result.code == \"TIMEOUT\"\n    assert stops and 4500 <= result.elapsed_ms < 15000\n    assert result.rows == () and result.columns == ()\n\n\ndef test_cancel_inflight(db, monkeypatch):\n    entered, cancel = Event(), Event()\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        if self.progress_calls >= 10:\n            entered.set()\n        stop = original(self)\n        if stop:\n            stops.append(stop)\n        return stop\n    def request_cancel():\n        if entered.wait(4):\n            cancel.set()\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    worker = Thread(target=request_cancel)\n    worker.start()\n    try:\n        result = execute_sql(db, HEAVY, (\"Track\",), cancel=cancel)\n    finally:\n        worker.join(5)\n    assert entered.is_set() and stops and not worker.is_alive()\n    assert result.status == \"cancelled\" and result.code == \"CANCELLED\"\n    assert result.rows == () and result.columns == ()\n\n\ndef test_sanitized_database_errors(db, tmp_path):\n    missing = tmp_path / \"private-marker.db\"\n    result = execute_sql(missing, \"SELECT CustomerId FROM Customer\")\n    assert result.code == \"DATABASE\" and \"private-marker\" not in result.message\n    assert not missing.exists() and result.rows == ()\n    invalid = \"SELECT SUM(SUM(CustomerId)) FROM Customer\"\n    assert validate_sql(invalid).allowed\n    assert execute_sql(db, invalid).code == \"DATABASE\"\n\n\ndef test_busy_database(db):\n    with closing(sqlite3.connect(db, timeout=0)) as locker:\n        locker.execute(\"BEGIN EXCLUSIVE\")\n        try:\n            result = execute_sql(db, \"SELECT CustomerId FROM Customer\")\n            assert result.code == \"DATABASE_BUSY\" and result.elapsed_ms < 5000\n        finally:\n            locker.rollback()\n\n\ndef test_uri_path(tmp_path):\n    path = tmp_path / \"fixture #data.db\"\n    initialize(path)\n    before = path.read_bytes()\n    assert execute_sql(path, \"SELECT COUNT(*) AS n FROM Customer\").rows == ((59,),)\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"key\", sorted(CASES))\ndef test_real_generation(db, key):\n    question = CASES[key][0]\n    generated = generate(db, question, FixtureClient())\n    trusted = tuple(build_context(db, question)[\"selected_tables\"])\n    decision = validate_generation(generated, trusted)\n    result = execute_validated(db, decision, trusted)\n    assert result.status == \"ok\" and 0 < result.row_count <= 200\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:103",
      "kind": "block",
      "title": "Check selected known scalar results independently",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block35",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    decision = validate_sql(HEAVY, (\"Track\",))\n    assert decision.allowed\n    result = execute_validated(db, decision, (\"Track\",))\n    assert result.status == \"timeout\" and result.code == \"TIMEOUT\"\n    assert stops and 4500 <= result.elapsed_ms < 15000\n    assert result.rows == () and result.columns == ()\n\n\ndef test_cancel_inflight(db, monkeypatch):\n    entered, cancel = Event(), Event()\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        if self.progress_calls >= 10:\n            entered.set()\n        stop = original(self)\n        if stop:\n            stops.append(stop)\n        return stop\n    def request_cancel():\n        if entered.wait(4):\n            cancel.set()\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    worker = Thread(target=request_cancel)\n    worker.start()\n    try:\n        result = execute_sql(db, HEAVY, (\"Track\",), cancel=cancel)\n    finally:\n        worker.join(5)\n    assert entered.is_set() and stops and not worker.is_alive()\n    assert result.status == \"cancelled\" and result.code == \"CANCELLED\"\n    assert result.rows == () and result.columns == ()\n\n\ndef test_sanitized_database_errors(db, tmp_path):\n    missing = tmp_path / \"private-marker.db\"\n    result = execute_sql(missing, \"SELECT CustomerId FROM Customer\")\n    assert result.code == \"DATABASE\" and \"private-marker\" not in result.message\n    assert not missing.exists() and result.rows == ()\n    invalid = \"SELECT SUM(SUM(CustomerId)) FROM Customer\"\n    assert validate_sql(invalid).allowed\n    assert execute_sql(db, invalid).code == \"DATABASE\"\n\n\ndef test_busy_database(db):\n    with closing(sqlite3.connect(db, timeout=0)) as locker:\n        locker.execute(\"BEGIN EXCLUSIVE\")\n        try:\n            result = execute_sql(db, \"SELECT CustomerId FROM Customer\")\n            assert result.code == \"DATABASE_BUSY\" and result.elapsed_ms < 5000\n        finally:\n            locker.rollback()\n\n\ndef test_uri_path(tmp_path):\n    path = tmp_path / \"fixture #data.db\"\n    initialize(path)\n    before = path.read_bytes()\n    assert execute_sql(path, \"SELECT COUNT(*) AS n FROM Customer\").rows == ((59,),)\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"key\", sorted(CASES))\ndef test_real_generation(db, key):\n    question = CASES[key][0]\n    generated = generate(db, question, FixtureClient())\n    trusted = tuple(build_context(db, question)[\"selected_tables\"])\n    decision = validate_generation(generated, trusted)\n    result = execute_validated(db, decision, trusted)\n    assert result.status == \"ok\" and 0 < result.row_count <= 200\n    expected = {\"Q01\": 59, \"Q02\": 3503, \"Q03\": 412, \"Q04\": 2240, \"Q05\": 59, \"Q06\": 232860, \"Q09\": 80}\n    if key in expected:\n        assert result.rows == ((expected[key],),)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:104",
      "kind": "block",
      "title": "Execute all ten actual resolved clarification drafts",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block36",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    decision = validate_sql(HEAVY, (\"Track\",))\n    assert decision.allowed\n    result = execute_validated(db, decision, (\"Track\",))\n    assert result.status == \"timeout\" and result.code == \"TIMEOUT\"\n    assert stops and 4500 <= result.elapsed_ms < 15000\n    assert result.rows == () and result.columns == ()\n\n\ndef test_cancel_inflight(db, monkeypatch):\n    entered, cancel = Event(), Event()\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        if self.progress_calls >= 10:\n            entered.set()\n        stop = original(self)\n        if stop:\n            stops.append(stop)\n        return stop\n    def request_cancel():\n        if entered.wait(4):\n            cancel.set()\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    worker = Thread(target=request_cancel)\n    worker.start()\n    try:\n        result = execute_sql(db, HEAVY, (\"Track\",), cancel=cancel)\n    finally:\n        worker.join(5)\n    assert entered.is_set() and stops and not worker.is_alive()\n    assert result.status == \"cancelled\" and result.code == \"CANCELLED\"\n    assert result.rows == () and result.columns == ()\n\n\ndef test_sanitized_database_errors(db, tmp_path):\n    missing = tmp_path / \"private-marker.db\"\n    result = execute_sql(missing, \"SELECT CustomerId FROM Customer\")\n    assert result.code == \"DATABASE\" and \"private-marker\" not in result.message\n    assert not missing.exists() and result.rows == ()\n    invalid = \"SELECT SUM(SUM(CustomerId)) FROM Customer\"\n    assert validate_sql(invalid).allowed\n    assert execute_sql(db, invalid).code == \"DATABASE\"\n\n\ndef test_busy_database(db):\n    with closing(sqlite3.connect(db, timeout=0)) as locker:\n        locker.execute(\"BEGIN EXCLUSIVE\")\n        try:\n            result = execute_sql(db, \"SELECT CustomerId FROM Customer\")\n            assert result.code == \"DATABASE_BUSY\" and result.elapsed_ms < 5000\n        finally:\n            locker.rollback()\n\n\ndef test_uri_path(tmp_path):\n    path = tmp_path / \"fixture #data.db\"\n    initialize(path)\n    before = path.read_bytes()\n    assert execute_sql(path, \"SELECT COUNT(*) AS n FROM Customer\").rows == ((59,),)\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"key\", sorted(CASES))\ndef test_real_generation(db, key):\n    question = CASES[key][0]\n    generated = generate(db, question, FixtureClient())\n    trusted = tuple(build_context(db, question)[\"selected_tables\"])\n    decision = validate_generation(generated, trusted)\n    result = execute_validated(db, decision, trusted)\n    assert result.status == \"ok\" and 0 < result.row_count <= 200\n    expected = {\"Q01\": 59, \"Q02\": 3503, \"Q03\": 412, \"Q04\": 2240, \"Q05\": 59, \"Q06\": 232860, \"Q09\": 80}\n    if key in expected:\n        assert result.rows == ((expected[key],),)\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_real_session(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    denied = validate_session(pending, ())\n    assert execute_validated(db, denied, ()).code == \"VALIDATION_REQUIRED\"\n    session = resume(db, pending, option.id, ResolvedFixture())\n    trusted = tuple(build_context(db, session.effective_question)[\"selected_tables\"])\n    result = execute_validated(db, validate_session(session, trusted), trusted)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:105",
      "kind": "block",
      "title": "Check actual bounded completed results for every resolution",
      "path": "tests/test_executor.py",
      "blockId": "tests/test_executor.py#block37",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import sqlite3\nfrom contextlib import closing\nfrom dataclasses import replace\nfrom threading import Event, Thread\nfrom time import monotonic\n\nimport pytest\nimport sql_executor.executor as runtime\nfrom sql_executor.budget import Budget, MAX_SECONDS\nfrom sql_executor.contract import Failure\nfrom sql_executor.executor import execute_sql, execute_validated\nfrom sql_executor.guard import AccessPolicy, FLAGS, configure, install_guards, open_readonly\nfrom sql_executor.rows import collect\nfrom sql_validator.contract import Validation\nfrom sql_validator.policy import allowed_schema\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\nHEAVY = (\n    \"SELECT COUNT(a.TrackId) AS total FROM Track a \"\n    \"JOIN Track b ON a.TrackId >= b.TrackId \"\n    \"JOIN Track c ON c.TrackId >= b.TrackId\"\n)\n\n\ndef test_actual_results(db):\n    approved = validate_sql(\"SELECT COUNT(*) AS customers FROM Customer\", (\"Customer\",))\n    result = execute_validated(db, approved, (\"Customer\",))\n    assert result.status == \"ok\" and result.columns == (\"customers\",)\n    assert result.rows == ((59,),) and result.row_count == 1 and result.elapsed_ms >= 0\n    ordered = execute_sql(db, \"SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3\")\n    assert ordered.columns == (\"CustomerId\", \"Country\")\n    assert ordered.rows == ((1, \"Brazil\"), (2, \"Germany\"), (3, \"Canada\"))\n\n\ndef test_actual_row_bounds(db):\n    large = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 900\")\n    assert large.status == \"ok\" and large.row_count == 200\n    assert large.rows[0] == (1,) and large.rows[-1] == (200,)\n    small = execute_sql(db, \"SELECT TrackId FROM Track ORDER BY TrackId LIMIT 3 OFFSET 2\")\n    assert small.status == \"ok\" and small.rows == ((3,), (4,), (5,))\n    zero = execute_sql(db, \"SELECT TrackId FROM Track LIMIT 0\")\n    assert zero.status == \"ok\" and zero.row_count == 0 and zero.columns == (\"TrackId\",)\n\n\ndef test_empty_and_cte(db):\n    empty = execute_sql(db, \"SELECT CustomerId FROM Customer WHERE CustomerId=-1\")\n    assert empty.status == \"ok\" and empty.rows == () and empty.columns == (\"CustomerId\",)\n    cte = execute_sql(db, \"WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x\")\n    assert cte.status == \"ok\" and cte.rows == ((59,),)\n\n\n@pytest.mark.parametrize(\"sql,code\", [\n    (\"SELECT Email FROM Customer\", \"COLUMN\"), (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Customer; SELECT 1\", \"STATEMENT\"),\n    (\"SELECT CustomerId FROM Employee\", \"TABLE\"), (\"SELECT load_extension('x')\", \"UNSUPPORTED\"),\n])\ndef test_raw_denied_without_connection(monkeypatch, db, sql, code):\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_sql(db, sql)\n    assert result.status == \"denied\" and result.code == code\n    assert result.row_count == 0 and result.columns == () and result.rows == ()\n\n\ndef test_forged_approvals(monkeypatch, db):\n    good = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    altered = [replace(good, sql=\"DELETE FROM Customer\"),\n               replace(good, sql=\"SELECT CustomerId FROM Customer\"),\n               replace(good, tables=(\"Invoice\",)), replace(good, limit=3)]\n    for record in altered:\n        assert execute_validated(db, record).code == \"VALIDATION_CHANGED\"\n    assert execute_validated(db, validate_sql(\"SELECT Email FROM Customer\")).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, None).code == \"VALIDATION_REQUIRED\"\n    assert execute_validated(db, good, (\"Invoice\",)).code == \"VALIDATION_CHANGED\"\n\n\ndef test_connection_configuration(db):\n    with closing(open_readonly(db)) as conn:\n        configure(conn)\n        assert conn.execute(\"PRAGMA query_only\").fetchone() == (1,)\n        assert all(conn.getconfig(getattr(sqlite3, flag)) == wanted for flag, wanted in FLAGS.items())\n        assert conn.getlimit(sqlite3.SQLITE_LIMIT_ATTACHED) == 0\n        conn.execute(\"PRAGMA query_only=OFF\")\n        with pytest.raises(sqlite3.OperationalError, match=\"readonly\"):\n            conn.execute(\"UPDATE Customer SET Country=Country WHERE CustomerId=-1\")\n\n\n@pytest.mark.parametrize(\"sql\", [\n    \"SELECT Email FROM Customer\", \"SELECT Country FROM Customer WHERE Email='private'\",\n    \"SELECT EmployeeId FROM Employee\", \"SELECT COUNT(*) FROM Invoice\",\n    \"SELECT sqlite_version()\", \"SELECT load_extension('not-loaded.so')\",\n    \"PRAGMA query_only=OFF\", \"ATTACH DATABASE ':memory:' AS extra\",\n    \"UPDATE Customer SET Country=Country WHERE CustomerId=-1\",\n])\ndef test_real_authorizer_denies(db, sql):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        with pytest.raises(sqlite3.DatabaseError):\n            conn.execute(sql)\n        assert access.denied\n\n\ndef test_real_authorizer_allows(db):\n    access = AccessPolicy(allowed_schema((\"Customer\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        assert conn.execute(\"SELECT COUNT(*) FROM Customer\").fetchone() == (59,)\n        assert conn.execute(\"SELECT LENGTH(Country) FROM Customer WHERE CustomerId=1\").fetchone() == (6,)\n        assert not access.denied\n\n\ndef test_runtime_access_denial_mapping(monkeypatch, db):\n    broken = Validation(True, \"OK\", \"test-only\", \"SELECT Email FROM Customer LIMIT 200\", (\"Customer\",), 200)\n    monkeypatch.setattr(runtime, \"validate_sql\", lambda *a: broken)\n    result = execute_validated(db, broken)\n    assert result.status == \"denied\" and result.code == \"ACCESS\"\n    assert result.rows == () and \"Email\" not in result.message\n\n\ndef test_independent_fetch_cap(db):\n    access = AccessPolicy(allowed_schema((\"Track\",)))\n    budget = Budget(monotonic(), MAX_SECONDS, None)\n    with closing(open_readonly(db)) as conn:\n        install_guards(conn, access, budget)\n        cursor = conn.execute(\"SELECT TrackId FROM Track ORDER BY TrackId\")\n        with pytest.raises(Failure, match=\"RESULT_LIMIT\"):\n            collect(cursor, 200, budget)\n\n\ndef test_result_byte_bound(tmp_path):\n    path = tmp_path / \"large.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.execute(\"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Country TEXT)\")\n        writer.executemany(\"INSERT INTO Customer VALUES (?, ?)\", [(i, \"x\" * 10000) for i in range(200)])\n        writer.commit()\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer ORDER BY CustomerId\")\n    assert result.status == \"error\" and result.code == \"RESULT_SIZE\" and result.rows == ()\n    assert path.read_bytes() == before\n    nonfinite = execute_sql(path, \"SELECT 1e999 AS n\")\n    assert nonfinite.code == \"RESULT_SIZE\" and nonfinite.rows == ()\n\n\n@pytest.mark.parametrize(\"ddl\", [\n    \"CREATE TABLE base(CustomerId INTEGER, Country TEXT); CREATE VIEW Customer AS SELECT * FROM base;\",\n    \"CREATE TABLE Customer(CustomerId INTEGER PRIMARY KEY, Secret TEXT, Country TEXT GENERATED ALWAYS AS (Secret) STORED);\",\n])\ndef test_nonordinary_schema(tmp_path, ddl):\n    path = tmp_path / \"changed.db\"\n    with closing(sqlite3.connect(path)) as writer:\n        writer.executescript(ddl)\n    before = path.read_bytes()\n    result = execute_sql(path, \"SELECT Country FROM Customer\")\n    assert result.status == \"denied\" and result.code == \"SCHEMA\" and result.rows == ()\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"seconds\", [0, -1, 5.01, True, float(\"nan\"), float(\"inf\"), \"5\"])\ndef test_invalid_timeout(monkeypatch, db, seconds):\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    result = execute_validated(db, decision, timeout_seconds=seconds)\n    assert result.code == \"ARGUMENT\" and result.rows == ()\n\n\ndef test_precancel(monkeypatch, db):\n    cancel = Event()\n    cancel.set()\n    decision = validate_sql(\"SELECT CustomerId FROM Customer\")\n    monkeypatch.setattr(runtime, \"open_readonly\", lambda *a: pytest.fail(\"Unexpected connection\"))\n    assert execute_validated(db, decision, cancel=cancel).status == \"cancelled\"\n    assert execute_validated(db, decision, cancel=object()).code == \"ARGUMENT\"\n\n\ndef test_default_timeout_real(db, monkeypatch):\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        stop = original(self)\n        if stop:\n            stops.append(self.progress_calls)\n        return stop\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    decision = validate_sql(HEAVY, (\"Track\",))\n    assert decision.allowed\n    result = execute_validated(db, decision, (\"Track\",))\n    assert result.status == \"timeout\" and result.code == \"TIMEOUT\"\n    assert stops and 4500 <= result.elapsed_ms < 15000\n    assert result.rows == () and result.columns == ()\n\n\ndef test_cancel_inflight(db, monkeypatch):\n    entered, cancel = Event(), Event()\n    stops = []\n    original = Budget.progress\n    def observe(self):\n        if self.progress_calls >= 10:\n            entered.set()\n        stop = original(self)\n        if stop:\n            stops.append(stop)\n        return stop\n    def request_cancel():\n        if entered.wait(4):\n            cancel.set()\n    monkeypatch.setattr(Budget, \"progress\", observe)\n    worker = Thread(target=request_cancel)\n    worker.start()\n    try:\n        result = execute_sql(db, HEAVY, (\"Track\",), cancel=cancel)\n    finally:\n        worker.join(5)\n    assert entered.is_set() and stops and not worker.is_alive()\n    assert result.status == \"cancelled\" and result.code == \"CANCELLED\"\n    assert result.rows == () and result.columns == ()\n\n\ndef test_sanitized_database_errors(db, tmp_path):\n    missing = tmp_path / \"private-marker.db\"\n    result = execute_sql(missing, \"SELECT CustomerId FROM Customer\")\n    assert result.code == \"DATABASE\" and \"private-marker\" not in result.message\n    assert not missing.exists() and result.rows == ()\n    invalid = \"SELECT SUM(SUM(CustomerId)) FROM Customer\"\n    assert validate_sql(invalid).allowed\n    assert execute_sql(db, invalid).code == \"DATABASE\"\n\n\ndef test_busy_database(db):\n    with closing(sqlite3.connect(db, timeout=0)) as locker:\n        locker.execute(\"BEGIN EXCLUSIVE\")\n        try:\n            result = execute_sql(db, \"SELECT CustomerId FROM Customer\")\n            assert result.code == \"DATABASE_BUSY\" and result.elapsed_ms < 5000\n        finally:\n            locker.rollback()\n\n\ndef test_uri_path(tmp_path):\n    path = tmp_path / \"fixture #data.db\"\n    initialize(path)\n    before = path.read_bytes()\n    assert execute_sql(path, \"SELECT COUNT(*) AS n FROM Customer\").rows == ((59,),)\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"key\", sorted(CASES))\ndef test_real_generation(db, key):\n    question = CASES[key][0]\n    generated = generate(db, question, FixtureClient())\n    trusted = tuple(build_context(db, question)[\"selected_tables\"])\n    decision = validate_generation(generated, trusted)\n    result = execute_validated(db, decision, trusted)\n    assert result.status == \"ok\" and 0 < result.row_count <= 200\n    expected = {\"Q01\": 59, \"Q02\": 3503, \"Q03\": 412, \"Q04\": 2240, \"Q05\": 59, \"Q06\": 232860, \"Q09\": 80}\n    if key in expected:\n        assert result.rows == ((expected[key],),)\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_real_session(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    denied = validate_session(pending, ())\n    assert execute_validated(db, denied, ()).code == \"VALIDATION_REQUIRED\"\n    session = resume(db, pending, option.id, ResolvedFixture())\n    trusted = tuple(build_context(db, session.effective_question)[\"selected_tables\"])\n    result = execute_validated(db, validate_session(session, trusted), trusted)\n    assert result.status == \"ok\" and 0 < result.row_count <= 200\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:106",
      "kind": "setup",
      "title": "Inspect the executor application",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify execution boundaries",
      "snapshot": null,
      "command": "ls",
      "output": "Expected: pyproject.toml  src  tests  uv.lock (after locking)."
    },
    {
      "id": "step:107",
      "kind": "setup",
      "title": "Inspect the pinned package configuration",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify execution boundaries",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-executor\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\"sql-validator==0.1.0\", \"chinook-gold==0.1.0\"]\n\n[tool.uv.sources]\nsql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n\n[project.scripts]\nsql-executor = \"sql_executor.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]"
    },
    {
      "id": "step:108",
      "kind": "setup",
      "title": "Find the source and regression tests",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify execution boundaries",
      "snapshot": null,
      "command": "find src tests -type f -name '*.py' | sort",
      "output": "Expected:\nsrc/sql_executor/__init__.py\nsrc/sql_executor/budget.py\nsrc/sql_executor/cli.py\nsrc/sql_executor/contract.py\nsrc/sql_executor/executor.py\nsrc/sql_executor/guard.py\nsrc/sql_executor/rows.py\ntests/test_executor.py"
    },
    {
      "id": "step:109",
      "kind": "setup",
      "title": "Resolve the dependency lockfile",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify execution boundaries",
      "snapshot": null,
      "command": "uv lock --python 3.12",
      "output": "Verified: uv.lock generated with the actual previous packages."
    },
    {
      "id": "step:110",
      "kind": "setup",
      "title": "Install the locked executor",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify execution boundaries",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: installed sql-executor, sql-validator, chinook-gold and prior packages."
    },
    {
      "id": "step:111",
      "kind": "setup",
      "title": "Initialize the verified Chinook fixture",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify execution boundaries",
      "snapshot": null,
      "command": "uv run --locked chinook-gold init chinook.db",
      "output": "Verified stdout:\n{\"created\": true, \"tables\": 11}\nExit 0."
    },
    {
      "id": "step:112",
      "kind": "command",
      "title": "Execute an approved total customer count",
      "path": "src/sql_executor/cli.py",
      "blockId": "src/sql_executor/cli.py#block3",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\n\nfrom .budget import MAX_SECONDS\nfrom .executor import execute_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate and execute a bounded read-only SQLite SELECT.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\")\n    parser.add_argument(\"--timeout-seconds\", type=float, default=MAX_SECONDS)\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = execute_sql(args.database, args.sql, selected, timeout_seconds=args.timeout_seconds)\n    print(json.dumps(result.to_dict(), indent=2, allow_nan=False))\n    return 0 if result.status == \"ok\" else 1\n",
      "command": "uv run --locked sql-executor chinook.db 'SELECT COUNT(*) AS customers FROM Customer' --table Customer",
      "output": "Verified stdout (timing varies):\n{\n  \"status\": \"ok\",\n  \"code\": \"OK\",\n  \"message\": \"Query completed.\",\n  \"elapsed_ms\": 4.262,\n  \"columns\": [\n    \"customers\"\n  ],\n  \"rows\": [\n    [\n      59\n    ]\n  ],\n  \"row_count\": 1\n}\nExit 0."
    },
    {
      "id": "step:113",
      "kind": "command",
      "title": "Read three ordered customer records",
      "path": "src/sql_executor/cli.py",
      "blockId": "src/sql_executor/cli.py#block3",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\n\nfrom .budget import MAX_SECONDS\nfrom .executor import execute_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate and execute a bounded read-only SQLite SELECT.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\")\n    parser.add_argument(\"--timeout-seconds\", type=float, default=MAX_SECONDS)\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = execute_sql(args.database, args.sql, selected, timeout_seconds=args.timeout_seconds)\n    print(json.dumps(result.to_dict(), indent=2, allow_nan=False))\n    return 0 if result.status == \"ok\" else 1\n",
      "command": "uv run --locked sql-executor chinook.db 'SELECT CustomerId, Country FROM Customer ORDER BY CustomerId LIMIT 3'",
      "output": "Verified stdout (timing varies):\n{\n  \"status\": \"ok\",\n  \"code\": \"OK\",\n  \"message\": \"Query completed.\",\n  \"elapsed_ms\": 2.498,\n  \"columns\": [\n    \"CustomerId\",\n    \"Country\"\n  ],\n  \"rows\": [\n    [\n      1,\n      \"Brazil\"\n    ],\n    [\n      2,\n      \"Germany\"\n    ],\n    [\n      3,\n      \"Canada\"\n    ]\n  ],\n  \"row_count\": 3\n}\nExit 0."
    },
    {
      "id": "step:114",
      "kind": "command",
      "title": "Return a successful empty result",
      "path": "src/sql_executor/cli.py",
      "blockId": "src/sql_executor/cli.py#block3",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\n\nfrom .budget import MAX_SECONDS\nfrom .executor import execute_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate and execute a bounded read-only SQLite SELECT.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\")\n    parser.add_argument(\"--timeout-seconds\", type=float, default=MAX_SECONDS)\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = execute_sql(args.database, args.sql, selected, timeout_seconds=args.timeout_seconds)\n    print(json.dumps(result.to_dict(), indent=2, allow_nan=False))\n    return 0 if result.status == \"ok\" else 1\n",
      "command": "uv run --locked sql-executor chinook.db 'SELECT CustomerId FROM Customer WHERE CustomerId=-1'",
      "output": "Verified stdout (timing varies):\n{\n  \"status\": \"ok\",\n  \"code\": \"OK\",\n  \"message\": \"Query completed.\",\n  \"elapsed_ms\": 2.165,\n  \"columns\": [\n    \"CustomerId\"\n  ],\n  \"rows\": [],\n  \"row_count\": 0\n}\nExit 0."
    },
    {
      "id": "step:115",
      "kind": "command",
      "title": "Execute an approved common table expression",
      "path": "src/sql_executor/cli.py",
      "blockId": "src/sql_executor/cli.py#block3",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\n\nfrom .budget import MAX_SECONDS\nfrom .executor import execute_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate and execute a bounded read-only SQLite SELECT.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\")\n    parser.add_argument(\"--timeout-seconds\", type=float, default=MAX_SECONDS)\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = execute_sql(args.database, args.sql, selected, timeout_seconds=args.timeout_seconds)\n    print(json.dumps(result.to_dict(), indent=2, allow_nan=False))\n    return 0 if result.status == \"ok\" else 1\n",
      "command": "uv run --locked sql-executor chinook.db 'WITH x AS (SELECT CustomerId FROM Customer) SELECT COUNT(*) AS n FROM x'",
      "output": "Verified stdout (timing varies):\n{\n  \"status\": \"ok\",\n  \"code\": \"OK\",\n  \"message\": \"Query completed.\",\n  \"elapsed_ms\": 4.872,\n  \"columns\": [\n    \"n\"\n  ],\n  \"rows\": [\n    [\n      59\n    ]\n  ],\n  \"row_count\": 1\n}\nExit 0."
    },
    {
      "id": "step:116",
      "kind": "command",
      "title": "Reject a restricted column at validation",
      "path": "src/sql_executor/cli.py",
      "blockId": "src/sql_executor/cli.py#block3",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\n\nfrom .budget import MAX_SECONDS\nfrom .executor import execute_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate and execute a bounded read-only SQLite SELECT.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\")\n    parser.add_argument(\"--timeout-seconds\", type=float, default=MAX_SECONDS)\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = execute_sql(args.database, args.sql, selected, timeout_seconds=args.timeout_seconds)\n    print(json.dumps(result.to_dict(), indent=2, allow_nan=False))\n    return 0 if result.status == \"ok\" else 1\n",
      "command": "uv run --locked sql-executor chinook.db 'SELECT c.Email FROM Customer AS c'",
      "output": "Verified stdout (timing varies):\n{\n  \"status\": \"denied\",\n  \"code\": \"COLUMN\",\n  \"message\": \"Use a known source alias and an authorized column.\",\n  \"elapsed_ms\": 3.127,\n  \"columns\": [],\n  \"rows\": [],\n  \"row_count\": 0\n}\nExit 1."
    },
    {
      "id": "step:117",
      "kind": "command",
      "title": "Return a sanitized missing database error",
      "path": "src/sql_executor/cli.py",
      "blockId": "src/sql_executor/cli.py#block3",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\n\nfrom .budget import MAX_SECONDS\nfrom .executor import execute_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate and execute a bounded read-only SQLite SELECT.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\")\n    parser.add_argument(\"--timeout-seconds\", type=float, default=MAX_SECONDS)\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = execute_sql(args.database, args.sql, selected, timeout_seconds=args.timeout_seconds)\n    print(json.dumps(result.to_dict(), indent=2, allow_nan=False))\n    return 0 if result.status == \"ok\" else 1\n",
      "command": "uv run --locked sql-executor missing.db 'SELECT COUNT(*) AS customers FROM Customer'",
      "output": "Verified stdout (timing varies):\n{\n  \"status\": \"error\",\n  \"code\": \"DATABASE\",\n  \"message\": \"SQLite could not complete the authorized query; check the fixture and SQL.\",\n  \"elapsed_ms\": 1.149,\n  \"columns\": [],\n  \"rows\": [],\n  \"row_count\": 0\n}\nExit 1."
    },
    {
      "id": "step:118",
      "kind": "command",
      "title": "Interrupt an actual expensive SQL query",
      "path": "src/sql_executor/cli.py",
      "blockId": "src/sql_executor/cli.py#block3",
      "phase": "06 · Verify execution boundaries",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\n\nfrom .budget import MAX_SECONDS\nfrom .executor import execute_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate and execute a bounded read-only SQLite SELECT.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\")\n    parser.add_argument(\"--timeout-seconds\", type=float, default=MAX_SECONDS)\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = execute_sql(args.database, args.sql, selected, timeout_seconds=args.timeout_seconds)\n    print(json.dumps(result.to_dict(), indent=2, allow_nan=False))\n    return 0 if result.status == \"ok\" else 1\n",
      "command": "uv run --locked sql-executor chinook.db 'SELECT COUNT(a.TrackId) AS total FROM Track a JOIN Track b ON a.TrackId >= b.TrackId JOIN Track c ON c.TrackId >= b.TrackId' --table Track --timeout-seconds 0.1",
      "output": "Verified stdout (timing varies):\n{\n  \"status\": \"timeout\",\n  \"code\": \"TIMEOUT\",\n  \"message\": \"The query exceeded its execution time budget.\",\n  \"elapsed_ms\": 100.53,\n  \"columns\": [],\n  \"rows\": [],\n  \"row_count\": 0\n}\nExit 1."
    },
    {
      "id": "step:119",
      "kind": "setup",
      "title": "Run the executable safety regression suite",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify execution boundaries",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "Verified: 58 passed."
    },
    {
      "id": "step:120",
      "kind": "result",
      "title": "Your finished read-only SQL executor",
      "path": null,
      "blockId": null,
      "phase": "07 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:121",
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
      "from": "src/sql_executor/budget.py#block3",
      "to": "src/sql_executor/budget.py#block2",
      "evidence": "Tracks the configured deadline and cancellation Event."
    },
    {
      "from": "src/sql_executor/budget.py#block5",
      "to": "src/sql_executor/budget.py#block4",
      "evidence": "Checks the same deadline from the SQLite callback."
    },
    {
      "from": "src/sql_executor/budget.py#block6",
      "to": "src/sql_executor/budget.py#block4",
      "evidence": "Checks the budget between SQLite operations."
    },
    {
      "from": "src/sql_executor/guard.py#block4",
      "to": "src/sql_executor/guard.py#block3",
      "evidence": "Applies every required defensive setting."
    },
    {
      "from": "src/sql_executor/guard.py#block8",
      "to": "src/sql_executor/guard.py#block7",
      "evidence": "Verifies referenced ordinary tables and their permitted columns."
    },
    {
      "from": "src/sql_executor/guard.py#block12",
      "to": "src/sql_executor/guard.py#block11",
      "evidence": "Checks actual table and column references."
    },
    {
      "from": "src/sql_executor/guard.py#block12",
      "to": "src/sql_executor/guard.py#block9",
      "evidence": "Permits only reviewed SQLite functions."
    },
    {
      "from": "src/sql_executor/guard.py#block13",
      "to": "src/sql_executor/guard.py#block4",
      "evidence": "Configures the read-only connection before the generated SQL."
    },
    {
      "from": "src/sql_executor/guard.py#block13",
      "to": "src/sql_executor/guard.py#block8",
      "evidence": "Verifies trusted physical references before authorizing reads."
    },
    {
      "from": "src/sql_executor/guard.py#block13",
      "to": "src/sql_executor/guard.py#block12",
      "evidence": "Installs the independent access policy."
    },
    {
      "from": "src/sql_executor/guard.py#block13",
      "to": "src/sql_executor/budget.py#block5",
      "evidence": "Installs cooperative progress interruption."
    },
    {
      "from": "src/sql_executor/rows.py#block4",
      "to": "src/sql_executor/rows.py#block3",
      "evidence": "Enforces the approved row bound."
    },
    {
      "from": "src/sql_executor/rows.py#block5",
      "to": "src/sql_executor/rows.py#block2",
      "evidence": "Measures encoded result size."
    },
    {
      "from": "src/sql_executor/executor.py#block4",
      "to": "src/sql_executor/executor.py#block3",
      "evidence": "Requires a real approval with a valid bound."
    },
    {
      "from": "src/sql_executor/executor.py#block8",
      "to": "src/sql_executor/executor.py#block4",
      "evidence": "Revalidates the approval before connecting."
    },
    {
      "from": "src/sql_executor/executor.py#block8",
      "to": "src/sql_executor/budget.py#block2",
      "evidence": "Creates the deadline for this attempt."
    },
    {
      "from": "src/sql_executor/executor.py#block9",
      "to": "src/sql_executor/guard.py#block2",
      "evidence": "Opens a canonical existing read-only SQLite file."
    },
    {
      "from": "src/sql_executor/executor.py#block9",
      "to": "src/sql_executor/guard.py#block13",
      "evidence": "Installs connection guards before executing the validated SQL."
    },
    {
      "from": "src/sql_executor/executor.py#block9",
      "to": "src/sql_executor/rows.py#block5",
      "evidence": "Collects only complete bounded results."
    },
    {
      "from": "src/sql_executor/executor.py#block10",
      "to": "src/sql_executor/contract.py#block2",
      "evidence": "Constructs the typed execution result."
    },
    {
      "from": "src/sql_executor/executor.py#block10",
      "to": "src/sql_executor/executor.py#block5",
      "evidence": "Maps SQLite exceptions to stable codes."
    },
    {
      "from": "src/sql_executor/executor.py#block12",
      "to": "src/sql_executor/executor.py#block7",
      "evidence": "Delegates an approved raw draft to guarded execution."
    },
    {
      "from": "src/sql_executor/cli.py#block3",
      "to": "src/sql_executor/executor.py#block12",
      "evidence": "Calls and serializes the public execution interface."
    },
    {
      "from": "tests/test_executor.py#block12",
      "to": "src/sql_executor/executor.py#block4",
      "evidence": "Checks altered decisions fail before access."
    },
    {
      "from": "tests/test_executor.py#block16",
      "to": "src/sql_executor/guard.py#block12",
      "evidence": "Exercises the actual authorizer directly."
    },
    {
      "from": "tests/test_executor.py#block18",
      "to": "src/sql_executor/executor.py#block9",
      "evidence": "Simulates faulty upstream approval and checks database denial."
    },
    {
      "from": "tests/test_executor.py#block19",
      "to": "src/sql_executor/rows.py#block4",
      "evidence": "Exercises the independent fetch bound."
    },
    {
      "from": "tests/test_executor.py#block21",
      "to": "src/sql_executor/rows.py#block5",
      "evidence": "Verifies the total result byte ceiling."
    },
    {
      "from": "tests/test_executor.py#block27",
      "to": "src/sql_executor/budget.py#block5",
      "evidence": "Observes actual interruption at the default deadline."
    },
    {
      "from": "tests/test_executor.py#block30",
      "to": "src/sql_executor/budget.py#block5",
      "evidence": "Observes actual in-flight progress cancellation."
    },
    {
      "from": "tests/test_executor.py#block35",
      "to": "src/sql_executor/executor.py#block12",
      "evidence": "Executes actual earlier generator drafts."
    },
    {
      "from": "tests/test_executor.py#block37",
      "to": "src/sql_executor/executor.py#block7",
      "evidence": "Executes validated completed clarification drafts."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
