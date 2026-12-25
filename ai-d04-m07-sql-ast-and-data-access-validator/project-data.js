window.MINI_REPLAY_DATA = {
  "revision": "ai-d04-m07-sql-ast-and-data-access-validator-1",
  "palette": {
    "Package foundation": "#65c9a8",
    "Define validation policy": "#efb675",
    "Parse and inspect the AST": "#8aa9ef",
    "Resolve scoped data access": "#d2a1e6",
    "Enforce limit and integrate CLI": "#76d7d7",
    "Verify validator boundaries": "#ef9a9a"
  },
  "descriptions": {
    "Package foundation": "Install the real parser and previous package interfaces.",
    "Define validation policy": "Define trusted canonical data access and typed decision.",
    "Parse and inspect the AST": "Parse one SQLite SELECT and guard every AST node.",
    "Resolve scoped data access": "Resolve physical and derived sources and qualify local columns.",
    "Enforce limit and integrate CLI": "Clamp the outer limit and revalidate the emitted SQL.",
    "Verify validator boundaries": "Verify permitted cases, denials and previous draft integration."
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Contract": "#80bdf1",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Pinned package configuration",
    "Contract": "Trusted data policy and result contract",
    "Application": "AST and local scope authorization",
    "Testing": "Executable boundary regressions"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Package foundation",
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
          "domain": "Package foundation",
          "kind": "config",
          "comment": "Pin the package build backend"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Declare the pinned AST parser and prior interfaces",
          "start": 5,
          "end": 12,
          "highlight": [
            [
              5,
              12
            ]
          ],
          "domain": "Package foundation",
          "kind": "config",
          "comment": "Declare the pinned AST parser and prior interfaces"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Locate the actual earlier SQL packages",
          "start": 14,
          "end": 19,
          "highlight": [
            [
              14,
              19
            ]
          ],
          "domain": "Package foundation",
          "kind": "config",
          "comment": "Locate the actual earlier SQL packages"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Resolve transitive dependencies consistently",
          "start": 20,
          "end": 22,
          "highlight": [
            [
              20,
              22
            ]
          ],
          "domain": "Package foundation",
          "kind": "config",
          "comment": "Resolve transitive dependencies consistently"
        },
        {
          "id": "pyproject.toml#block5",
          "name": "Register the validation console command",
          "start": 24,
          "end": 31,
          "highlight": [
            [
              24,
              31
            ]
          ],
          "domain": "Package foundation",
          "kind": "config",
          "comment": "Register the validation console command"
        }
      ]
    },
    "src/sql_validator/__init__.py": {
      "primary": "Package foundation",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/sql_validator/__init__.py#block1",
          "name": "Expose the version",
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
          "comment": "Expose the version"
        }
      ]
    },
    "src/sql_validator/policy.py": {
      "primary": "Define validation policy",
      "layer": "Contract",
      "blocks": [
        {
          "id": "src/sql_validator/policy.py#block1",
          "name": "Import the canonical allowlist",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Define validation policy",
          "kind": "config",
          "comment": "Import the canonical allowlist"
        },
        {
          "id": "src/sql_validator/policy.py#block2",
          "name": "Define sanitized validation errors",
          "start": 11,
          "end": 14,
          "highlight": [
            [
              11,
              14
            ]
          ],
          "domain": "Define validation policy",
          "kind": "class",
          "comment": "Define sanitized validation errors"
        },
        {
          "id": "src/sql_validator/policy.py#block3",
          "name": "Build a bounded trusted schema map",
          "start": 17,
          "end": 23,
          "highlight": [
            [
              17,
              23
            ]
          ],
          "domain": "Define validation policy",
          "kind": "method",
          "comment": "Build a bounded trusted schema map"
        },
        {
          "id": "src/sql_validator/policy.py#block4",
          "name": "Reject policy expansion and duplicates",
          "start": 24,
          "end": 26,
          "highlight": [
            [
              24,
              26
            ]
          ],
          "domain": "Define validation policy",
          "kind": "method",
          "comment": "Reject policy expansion and duplicates"
        }
      ]
    },
    "src/sql_validator/contract.py": {
      "primary": "Define validation policy",
      "layer": "Contract",
      "blocks": [
        {
          "id": "src/sql_validator/contract.py#block1",
          "name": "Define a typed immutable validation result",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Define validation policy",
          "kind": "class",
          "comment": "Define a typed immutable validation result"
        },
        {
          "id": "src/sql_validator/contract.py#block2",
          "name": "Record the physical tables and result limit",
          "start": 10,
          "end": 14,
          "highlight": [
            [
              10,
              14
            ]
          ],
          "domain": "Define validation policy",
          "kind": "method",
          "comment": "Record the physical tables and result limit"
        }
      ]
    },
    "src/sql_validator/ast.py": {
      "primary": "Parse and inspect the AST",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/sql_validator/ast.py#block1",
          "name": "Import the real SQLGlot parser",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Parse and inspect the AST",
          "kind": "import",
          "comment": "Import the real SQLGlot parser"
        },
        {
          "id": "src/sql_validator/ast.py#block2",
          "name": "Reject parser fallback without logging raw SQL",
          "start": 11,
          "end": 13,
          "highlight": [
            [
              11,
              13
            ]
          ],
          "domain": "Parse and inspect the AST",
          "kind": "class",
          "comment": "Reject parser fallback without logging raw SQL"
        },
        {
          "id": "src/sql_validator/ast.py#block3",
          "name": "Bound the SQL input before parsing",
          "start": 16,
          "end": 22,
          "highlight": [
            [
              16,
              22
            ]
          ],
          "domain": "Parse and inspect the AST",
          "kind": "method",
          "comment": "Bound the SQL input before parsing"
        },
        {
          "id": "src/sql_validator/ast.py#block4",
          "name": "Reject comments and multiple statement tokens",
          "start": 23,
          "end": 28,
          "highlight": [
            [
              23,
              28
            ]
          ],
          "domain": "Parse and inspect the AST",
          "kind": "method",
          "comment": "Reject comments and multiple statement tokens"
        },
        {
          "id": "src/sql_validator/ast.py#block5",
          "name": "Require exactly one SELECT root",
          "start": 29,
          "end": 35,
          "highlight": [
            [
              29,
              35
            ]
          ],
          "domain": "Parse and inspect the AST",
          "kind": "method",
          "comment": "Require exactly one SELECT root"
        },
        {
          "id": "src/sql_validator/ast.py#block6",
          "name": "Allow only known query structure nodes",
          "start": 38,
          "end": 44,
          "highlight": [
            [
              38,
              44
            ]
          ],
          "domain": "Parse and inspect the AST",
          "kind": "config",
          "comment": "Allow only known query structure nodes"
        },
        {
          "id": "src/sql_validator/ast.py#block7",
          "name": "Allow bounded ordering and common operators",
          "start": 45,
          "end": 51,
          "highlight": [
            [
              45,
              51
            ]
          ],
          "domain": "Parse and inspect the AST",
          "kind": "config",
          "comment": "Allow bounded ordering and common operators"
        },
        {
          "id": "src/sql_validator/ast.py#block8",
          "name": "Allow explicit analytics functions and expressions",
          "start": 52,
          "end": 58,
          "highlight": [
            [
              52,
              58
            ]
          ],
          "domain": "Parse and inspect the AST",
          "kind": "config",
          "comment": "Allow explicit analytics functions and expressions"
        },
        {
          "id": "src/sql_validator/ast.py#block9",
          "name": "Complete the deliberate function subset",
          "start": 59,
          "end": 64,
          "highlight": [
            [
              59,
              64
            ]
          ],
          "domain": "Parse and inspect the AST",
          "kind": "config",
          "comment": "Complete the deliberate function subset"
        },
        {
          "id": "src/sql_validator/ast.py#block10",
          "name": "Recognize populated expression fields",
          "start": 67,
          "end": 75,
          "highlight": [
            [
              67,
              75
            ]
          ],
          "domain": "Parse and inspect the AST",
          "kind": "method",
          "comment": "Recognize populated expression fields"
        },
        {
          "id": "src/sql_validator/ast.py#block11",
          "name": "Check explicit integer limit and offset expressions",
          "start": 78,
          "end": 84,
          "highlight": [
            [
              78,
              84
            ]
          ],
          "domain": "Parse and inspect the AST",
          "kind": "method",
          "comment": "Check explicit integer limit and offset expressions"
        },
        {
          "id": "src/sql_validator/ast.py#block12",
          "name": "Check the SQLite integer range",
          "start": 85,
          "end": 86,
          "highlight": [
            [
              85,
              86
            ]
          ],
          "domain": "Parse and inspect the AST",
          "kind": "method",
          "comment": "Check the SQLite integer range"
        },
        {
          "id": "src/sql_validator/ast.py#block13",
          "name": "Enforce the accepted offset ceiling",
          "start": 87,
          "end": 89,
          "highlight": [
            [
              87,
              89
            ]
          ],
          "domain": "Parse and inspect the AST",
          "kind": "method",
          "comment": "Enforce the accepted offset ceiling"
        },
        {
          "id": "src/sql_validator/ast.py#block14",
          "name": "Reject unsupported node types and active modifiers",
          "start": 92,
          "end": 99,
          "highlight": [
            [
              92,
              99
            ]
          ],
          "domain": "Parse and inspect the AST",
          "kind": "method",
          "comment": "Reject unsupported node types and active modifiers"
        },
        {
          "id": "src/sql_validator/ast.py#block15",
          "name": "Restrict identifiers, physical sources and projections",
          "start": 100,
          "end": 107,
          "highlight": [
            [
              100,
              107
            ]
          ],
          "domain": "Parse and inspect the AST",
          "kind": "method",
          "comment": "Restrict identifiers, physical sources and projections"
        },
        {
          "id": "src/sql_validator/ast.py#block16",
          "name": "Require explicit authorized join shapes",
          "start": 108,
          "end": 114,
          "highlight": [
            [
              108,
              114
            ]
          ],
          "domain": "Parse and inspect the AST",
          "kind": "method",
          "comment": "Require explicit authorized join shapes"
        },
        {
          "id": "src/sql_validator/ast.py#block17",
          "name": "Restrict CTE bodies, types and numeric bounds",
          "start": 115,
          "end": 120,
          "highlight": [
            [
              115,
              120
            ]
          ],
          "domain": "Parse and inspect the AST",
          "kind": "method",
          "comment": "Restrict CTE bodies, types and numeric bounds"
        },
        {
          "id": "src/sql_validator/ast.py#block18",
          "name": "Walk and bound the entire syntax tree",
          "start": 123,
          "end": 130,
          "highlight": [
            [
              123,
              130
            ]
          ],
          "domain": "Parse and inspect the AST",
          "kind": "method",
          "comment": "Walk and bound the entire syntax tree"
        },
        {
          "id": "src/sql_validator/ast.py#block19",
          "name": "Inspect each node and queue its children",
          "start": 131,
          "end": 132,
          "highlight": [
            [
              131,
              132
            ]
          ],
          "domain": "Parse and inspect the AST",
          "kind": "method",
          "comment": "Inspect each node and queue its children"
        }
      ]
    },
    "src/sql_validator/scope.py": {
      "primary": "Resolve scoped data access",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/sql_validator/scope.py#block1",
          "name": "Import SQLGlot's scope traversal",
          "start": 1,
          "end": 4,
          "highlight": [
            [
              1,
              4
            ]
          ],
          "domain": "Resolve scoped data access",
          "kind": "import",
          "comment": "Import SQLGlot's scope traversal"
        },
        {
          "id": "src/sql_validator/scope.py#block2",
          "name": "Reject recursive, duplicate and shadowing CTE names",
          "start": 7,
          "end": 14,
          "highlight": [
            [
              7,
              14
            ]
          ],
          "domain": "Resolve scoped data access",
          "kind": "method",
          "comment": "Reject recursive, duplicate and shadowing CTE names"
        },
        {
          "id": "src/sql_validator/scope.py#block3",
          "name": "Read explicitly named derived result columns",
          "start": 17,
          "end": 24,
          "highlight": [
            [
              17,
              24
            ]
          ],
          "domain": "Resolve scoped data access",
          "kind": "method",
          "comment": "Read explicitly named derived result columns"
        },
        {
          "id": "src/sql_validator/scope.py#block4",
          "name": "Resolve local source aliases to authorized columns",
          "start": 27,
          "end": 34,
          "highlight": [
            [
              27,
              34
            ]
          ],
          "domain": "Resolve scoped data access",
          "kind": "method",
          "comment": "Resolve local source aliases to authorized columns"
        },
        {
          "id": "src/sql_validator/scope.py#block5",
          "name": "Authorize each physical table",
          "start": 35,
          "end": 41,
          "highlight": [
            [
              35,
              41
            ]
          ],
          "domain": "Resolve scoped data access",
          "kind": "method",
          "comment": "Authorize each physical table"
        },
        {
          "id": "src/sql_validator/scope.py#block6",
          "name": "Reject any unresolved source type",
          "start": 42,
          "end": 44,
          "highlight": [
            [
              42,
              44
            ]
          ],
          "domain": "Resolve scoped data access",
          "kind": "method",
          "comment": "Reject any unresolved source type"
        },
        {
          "id": "src/sql_validator/scope.py#block7",
          "name": "Recognize direct ORDER BY output aliases",
          "start": 47,
          "end": 53,
          "highlight": [
            [
              47,
              53
            ]
          ],
          "domain": "Resolve scoped data access",
          "kind": "method",
          "comment": "Recognize direct ORDER BY output aliases"
        },
        {
          "id": "src/sql_validator/scope.py#block8",
          "name": "Check explicitly qualified references",
          "start": 56,
          "end": 62,
          "highlight": [
            [
              56,
              62
            ]
          ],
          "domain": "Resolve scoped data access",
          "kind": "method",
          "comment": "Check explicitly qualified references"
        },
        {
          "id": "src/sql_validator/scope.py#block9",
          "name": "Resolve and explicitly qualify bare column names",
          "start": 63,
          "end": 66,
          "highlight": [
            [
              63,
              66
            ]
          ],
          "domain": "Resolve scoped data access",
          "kind": "method",
          "comment": "Resolve and explicitly qualify bare column names"
        },
        {
          "id": "src/sql_validator/scope.py#block10",
          "name": "Inspect every SELECT scope in dependency order",
          "start": 69,
          "end": 76,
          "highlight": [
            [
              69,
              76
            ]
          ],
          "domain": "Resolve scoped data access",
          "kind": "method",
          "comment": "Inspect every SELECT scope in dependency order"
        },
        {
          "id": "src/sql_validator/scope.py#block11",
          "name": "Resolve and validate columns in each scope",
          "start": 77,
          "end": 84,
          "highlight": [
            [
              77,
              84
            ]
          ],
          "domain": "Resolve scoped data access",
          "kind": "method",
          "comment": "Resolve and validate columns in each scope"
        },
        {
          "id": "src/sql_validator/scope.py#block12",
          "name": "Prove all table and column nodes were visited",
          "start": 85,
          "end": 89,
          "highlight": [
            [
              85,
              89
            ]
          ],
          "domain": "Resolve scoped data access",
          "kind": "method",
          "comment": "Prove all table and column nodes were visited"
        }
      ]
    },
    "src/sql_validator/validator.py": {
      "primary": "Enforce limit and integrate CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/sql_validator/validator.py#block1",
          "name": "Import the previous draft and session contracts",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Enforce limit and integrate CLI",
          "kind": "import",
          "comment": "Import the previous draft and session contracts"
        },
        {
          "id": "src/sql_validator/validator.py#block2",
          "name": "Define reusable denied results and inspection",
          "start": 11,
          "end": 19,
          "highlight": [
            [
              11,
              19
            ]
          ],
          "domain": "Enforce limit and integrate CLI",
          "kind": "method",
          "comment": "Define reusable denied results and inspection"
        },
        {
          "id": "src/sql_validator/validator.py#block3",
          "name": "Apply structural and scoped access checks",
          "start": 20,
          "end": 27,
          "highlight": [
            [
              20,
              27
            ]
          ],
          "domain": "Enforce limit and integrate CLI",
          "kind": "method",
          "comment": "Apply structural and scoped access checks"
        },
        {
          "id": "src/sql_validator/validator.py#block4",
          "name": "Clamp the outer result limit",
          "start": 30,
          "end": 34,
          "highlight": [
            [
              30,
              34
            ]
          ],
          "domain": "Enforce limit and integrate CLI",
          "kind": "method",
          "comment": "Clamp the outer result limit"
        },
        {
          "id": "src/sql_validator/validator.py#block5",
          "name": "Validate the original and emit bounded SQL",
          "start": 37,
          "end": 42,
          "highlight": [
            [
              37,
              42
            ]
          ],
          "domain": "Enforce limit and integrate CLI",
          "kind": "method",
          "comment": "Validate the original and emit bounded SQL"
        },
        {
          "id": "src/sql_validator/validator.py#block6",
          "name": "Reparse and reauthorize the exact emitted SQL",
          "start": 43,
          "end": 48,
          "highlight": [
            [
              43,
              48
            ]
          ],
          "domain": "Enforce limit and integrate CLI",
          "kind": "method",
          "comment": "Reparse and reauthorize the exact emitted SQL"
        },
        {
          "id": "src/sql_validator/validator.py#block7",
          "name": "Return approval only after all checks",
          "start": 49,
          "end": 55,
          "highlight": [
            [
              49,
              55
            ]
          ],
          "domain": "Enforce limit and integrate CLI",
          "kind": "method",
          "comment": "Return approval only after all checks"
        },
        {
          "id": "src/sql_validator/validator.py#block8",
          "name": "Require completed generation and trusted selection",
          "start": 58,
          "end": 64,
          "highlight": [
            [
              58,
              64
            ]
          ],
          "domain": "Enforce limit and integrate CLI",
          "kind": "method",
          "comment": "Require completed generation and trusted selection"
        },
        {
          "id": "src/sql_validator/validator.py#block9",
          "name": "Check provenance against an explicit trusted selection",
          "start": 65,
          "end": 69,
          "highlight": [
            [
              65,
              69
            ]
          ],
          "domain": "Enforce limit and integrate CLI",
          "kind": "method",
          "comment": "Check provenance against an explicit trusted selection"
        },
        {
          "id": "src/sql_validator/validator.py#block10",
          "name": "Validate only completed clarification sessions",
          "start": 72,
          "end": 75,
          "highlight": [
            [
              72,
              75
            ]
          ],
          "domain": "Enforce limit and integrate CLI",
          "kind": "method",
          "comment": "Validate only completed clarification sessions"
        }
      ]
    },
    "src/sql_validator/cli.py": {
      "primary": "Enforce limit and integrate CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/sql_validator/cli.py#block1",
          "name": "Import CLI parsing and JSON output",
          "start": 1,
          "end": 4,
          "highlight": [
            [
              1,
              4
            ]
          ],
          "domain": "Enforce limit and integrate CLI",
          "kind": "import",
          "comment": "Import CLI parsing and JSON output"
        },
        {
          "id": "src/sql_validator/cli.py#block2",
          "name": "Read one SQL query and optional selection",
          "start": 7,
          "end": 12,
          "highlight": [
            [
              7,
              12
            ]
          ],
          "domain": "Enforce limit and integrate CLI",
          "kind": "method",
          "comment": "Read one SQL query and optional selection"
        },
        {
          "id": "src/sql_validator/cli.py#block3",
          "name": "Print the decision and return a meaningful exit code",
          "start": 13,
          "end": 15,
          "highlight": [
            [
              13,
              15
            ]
          ],
          "domain": "Enforce limit and integrate CLI",
          "kind": "method",
          "comment": "Print the decision and return a meaningful exit code"
        }
      ]
    },
    "tests/test_validator.py": {
      "primary": "Verify validator boundaries",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_validator.py#block1",
          "name": "Import the actual validator and test tools",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "import",
          "comment": "Import the actual validator and test tools"
        },
        {
          "id": "tests/test_validator.py#block2",
          "name": "Import genuine upstream application packages",
          "start": 10,
          "end": 16,
          "highlight": [
            [
              10,
              16
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "import",
          "comment": "Import genuine upstream application packages"
        },
        {
          "id": "tests/test_validator.py#block3",
          "name": "Define simple approved SELECT cases",
          "start": 19,
          "end": 26,
          "highlight": [
            [
              19,
              26
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "config",
          "comment": "Define simple approved SELECT cases"
        },
        {
          "id": "tests/test_validator.py#block4",
          "name": "Define valid joins and CTEs",
          "start": 27,
          "end": 32,
          "highlight": [
            [
              27,
              32
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "config",
          "comment": "Define valid joins and CTEs"
        },
        {
          "id": "tests/test_validator.py#block5",
          "name": "Define aggregate and literal boundary examples",
          "start": 33,
          "end": 40,
          "highlight": [
            [
              33,
              40
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "config",
          "comment": "Define aggregate and literal boundary examples"
        },
        {
          "id": "tests/test_validator.py#block6",
          "name": "List mutation and multi-statement denials",
          "start": 43,
          "end": 50,
          "highlight": [
            [
              43,
              50
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "config",
          "comment": "List mutation and multi-statement denials"
        },
        {
          "id": "tests/test_validator.py#block7",
          "name": "List external access and unsafe function denials",
          "start": 51,
          "end": 58,
          "highlight": [
            [
              51,
              58
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "config",
          "comment": "List external access and unsafe function denials"
        },
        {
          "id": "tests/test_validator.py#block8",
          "name": "List unauthorized table and column denials",
          "start": 59,
          "end": 66,
          "highlight": [
            [
              59,
              66
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "config",
          "comment": "List unauthorized table and column denials"
        },
        {
          "id": "tests/test_validator.py#block9",
          "name": "List nested and ambiguous reference denials",
          "start": 67,
          "end": 74,
          "highlight": [
            [
              67,
              74
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "config",
          "comment": "List nested and ambiguous reference denials"
        },
        {
          "id": "tests/test_validator.py#block10",
          "name": "List unsupported CTE and query structures",
          "start": 75,
          "end": 81,
          "highlight": [
            [
              75,
              81
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "config",
          "comment": "List unsupported CTE and query structures"
        },
        {
          "id": "tests/test_validator.py#block11",
          "name": "List malformed, wildcard and bound denials",
          "start": 82,
          "end": 89,
          "highlight": [
            [
              82,
              89
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "config",
          "comment": "List malformed, wildcard and bound denials"
        },
        {
          "id": "tests/test_validator.py#block12",
          "name": "Add missing, oversized and unsupported parameters",
          "start": 90,
          "end": 92,
          "highlight": [
            [
              90,
              92
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "config",
          "comment": "Add missing, oversized and unsupported parameters"
        },
        {
          "id": "tests/test_validator.py#block13",
          "name": "Test implicit joins and restricted nested expressions",
          "start": 93,
          "end": 100,
          "highlight": [
            [
              93,
              100
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "config",
          "comment": "Test implicit joins and restricted nested expressions"
        },
        {
          "id": "tests/test_validator.py#block14",
          "name": "Run all approved cases through both parser passes",
          "start": 103,
          "end": 110,
          "highlight": [
            [
              103,
              110
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "method",
          "comment": "Run all approved cases through both parser passes"
        },
        {
          "id": "tests/test_validator.py#block15",
          "name": "Require every prohibited case to fail closed",
          "start": 113,
          "end": 120,
          "highlight": [
            [
              113,
              120
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "method",
          "comment": "Require every prohibited case to fail closed"
        },
        {
          "id": "tests/test_validator.py#block16",
          "name": "Exercise explicit per-request table narrowing",
          "start": 123,
          "end": 128,
          "highlight": [
            [
              123,
              128
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "method",
          "comment": "Exercise explicit per-request table narrowing"
        },
        {
          "id": "tests/test_validator.py#block17",
          "name": "Inspect emitted source qualification and table provenance",
          "start": 131,
          "end": 136,
          "highlight": [
            [
              131,
              136
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "method",
          "comment": "Inspect emitted source qualification and table provenance"
        },
        {
          "id": "tests/test_validator.py#block18",
          "name": "Prove denials do not disclose submitted text",
          "start": 139,
          "end": 145,
          "highlight": [
            [
              139,
              145
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "method",
          "comment": "Prove denials do not disclose submitted text"
        },
        {
          "id": "tests/test_validator.py#block19",
          "name": "Test input and AST complexity bounds",
          "start": 148,
          "end": 153,
          "highlight": [
            [
              148,
              153
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "method",
          "comment": "Test input and AST complexity bounds"
        },
        {
          "id": "tests/test_validator.py#block20",
          "name": "Inject a deliberately unsafe rewrite to prove revalidation",
          "start": 156,
          "end": 163,
          "highlight": [
            [
              156,
              163
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "method",
          "comment": "Inject a deliberately unsafe rewrite to prove revalidation"
        },
        {
          "id": "tests/test_validator.py#block21",
          "name": "Reject an inconsistent reported limit",
          "start": 166,
          "end": 171,
          "highlight": [
            [
              166,
              171
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "method",
          "comment": "Reject an inconsistent reported limit"
        },
        {
          "id": "tests/test_validator.py#block22",
          "name": "Prove the validator needs no database connection",
          "start": 174,
          "end": 179,
          "highlight": [
            [
              174,
              179
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "method",
          "comment": "Prove the validator needs no database connection"
        },
        {
          "id": "tests/test_validator.py#block23",
          "name": "Initialize the actual upstream dataset for integration",
          "start": 182,
          "end": 186,
          "highlight": [
            [
              182,
              186
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "method",
          "comment": "Initialize the actual upstream dataset for integration"
        },
        {
          "id": "tests/test_validator.py#block24",
          "name": "Validate all ten real prior generator drafts",
          "start": 189,
          "end": 196,
          "highlight": [
            [
              189,
              196
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "method",
          "comment": "Validate all ten real prior generator drafts"
        },
        {
          "id": "tests/test_validator.py#block25",
          "name": "Validate all explicit prior clarification choices",
          "start": 199,
          "end": 206,
          "highlight": [
            [
              199,
              206
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "method",
          "comment": "Validate all explicit prior clarification choices"
        },
        {
          "id": "tests/test_validator.py#block26",
          "name": "Verify generated selection cannot widen trusted policy",
          "start": 209,
          "end": 216,
          "highlight": [
            [
              209,
              216
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "method",
          "comment": "Verify generated selection cannot widen trusted policy"
        },
        {
          "id": "tests/test_validator.py#block27",
          "name": "Verify integration validation performs no SQLite reads",
          "start": 219,
          "end": 226,
          "highlight": [
            [
              219,
              226
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "method",
          "comment": "Verify integration validation performs no SQLite reads"
        },
        {
          "id": "tests/test_validator.py#block28",
          "name": "Confirm the fixture remains byte-for-byte unchanged",
          "start": 227,
          "end": 227,
          "highlight": [
            [
              227,
              227
            ]
          ],
          "domain": "Verify validator boundaries",
          "kind": "method",
          "comment": "Confirm the fixture remains byte-for-byte unchanged"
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
        "src/sql_validator/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Define validation policy",
      "ids": [
        "src/sql_validator/policy.py#block1",
        "src/sql_validator/policy.py#block2",
        "src/sql_validator/policy.py#block3",
        "src/sql_validator/policy.py#block4",
        "src/sql_validator/contract.py#block1",
        "src/sql_validator/contract.py#block2"
      ]
    },
    {
      "name": "03 · Parse and inspect the AST",
      "ids": [
        "src/sql_validator/ast.py#block1",
        "src/sql_validator/ast.py#block2",
        "src/sql_validator/ast.py#block3",
        "src/sql_validator/ast.py#block4",
        "src/sql_validator/ast.py#block5",
        "src/sql_validator/ast.py#block6",
        "src/sql_validator/ast.py#block7",
        "src/sql_validator/ast.py#block8",
        "src/sql_validator/ast.py#block9",
        "src/sql_validator/ast.py#block10",
        "src/sql_validator/ast.py#block11",
        "src/sql_validator/ast.py#block12",
        "src/sql_validator/ast.py#block13",
        "src/sql_validator/ast.py#block14",
        "src/sql_validator/ast.py#block15",
        "src/sql_validator/ast.py#block16",
        "src/sql_validator/ast.py#block17",
        "src/sql_validator/ast.py#block18",
        "src/sql_validator/ast.py#block19"
      ]
    },
    {
      "name": "04 · Resolve scoped data access",
      "ids": [
        "src/sql_validator/scope.py#block1",
        "src/sql_validator/scope.py#block2",
        "src/sql_validator/scope.py#block3",
        "src/sql_validator/scope.py#block4",
        "src/sql_validator/scope.py#block5",
        "src/sql_validator/scope.py#block6",
        "src/sql_validator/scope.py#block7",
        "src/sql_validator/scope.py#block8",
        "src/sql_validator/scope.py#block9",
        "src/sql_validator/scope.py#block10",
        "src/sql_validator/scope.py#block11",
        "src/sql_validator/scope.py#block12"
      ]
    },
    {
      "name": "05 · Enforce limit and integrate CLI",
      "ids": [
        "src/sql_validator/validator.py#block1",
        "src/sql_validator/validator.py#block2",
        "src/sql_validator/validator.py#block3",
        "src/sql_validator/validator.py#block4",
        "src/sql_validator/validator.py#block5",
        "src/sql_validator/validator.py#block6",
        "src/sql_validator/validator.py#block7",
        "src/sql_validator/validator.py#block8",
        "src/sql_validator/validator.py#block9",
        "src/sql_validator/validator.py#block10",
        "src/sql_validator/cli.py#block1",
        "src/sql_validator/cli.py#block2",
        "src/sql_validator/cli.py#block3"
      ]
    },
    {
      "name": "06 · Verify validator boundaries",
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
        "tests/test_validator.py#block17",
        "tests/test_validator.py#block18",
        "tests/test_validator.py#block19",
        "tests/test_validator.py#block20",
        "tests/test_validator.py#block21",
        "tests/test_validator.py#block22",
        "tests/test_validator.py#block23",
        "tests/test_validator.py#block24",
        "tests/test_validator.py#block25",
        "tests/test_validator.py#block26",
        "tests/test_validator.py#block27",
        "tests/test_validator.py#block28"
      ]
    }
  ],
  "sections": [
    [
      "Foundation",
      [
        "Package foundation",
        "Define validation policy"
      ]
    ],
    [
      "Validate and rewrite",
      [
        "Parse and inspect the AST",
        "Resolve scoped data access",
        "Enforce limit and integrate CLI"
      ]
    ],
    [
      "Verify",
      [
        "Verify validator boundaries"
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
      "title": "Create the independent validator application",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": null,
      "command": "mkdir -p ai-d04-m07-sql-ast-and-data-access-validator/project",
      "output": "Expected: validator application directory created.",
      "root": true
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the new application",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": null,
      "command": "cd ai-d04-m07-sql-ast-and-data-access-validator/project",
      "output": "Expected: inside the validator application."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Confirm the Python release",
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
      "title": "Confirm the package manager",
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
      "title": "Create the validator source directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": null,
      "command": "mkdir -p src/sql_validator",
      "output": "Expected: src/sql_validator created.",
      "folder": "src/sql_validator"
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
      "output": "Expected: tests directory created.",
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
      "title": "Pin the package build backend",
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
      "title": "Declare the pinned AST parser and prior interfaces",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Package foundation",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-validator\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"sqlglot==28.5.0\", \"schema-link==0.1.0\", \"sql-draft==0.1.0\",\n    \"sql-clarify==0.1.0\",\n]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:11",
      "kind": "block",
      "title": "Locate the actual earlier SQL packages",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Package foundation",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-validator\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"sqlglot==28.5.0\", \"schema-link==0.1.0\", \"sql-draft==0.1.0\",\n    \"sql-clarify==0.1.0\",\n]\n\n[tool.uv.sources]\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Resolve transitive dependencies consistently",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Package foundation",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-validator\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"sqlglot==28.5.0\", \"schema-link==0.1.0\", \"sql-draft==0.1.0\",\n    \"sql-clarify==0.1.0\",\n]\n\n[tool.uv.sources]\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Register the validation console command",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block5",
      "phase": "01 · Package foundation",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-validator\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"sqlglot==28.5.0\", \"schema-link==0.1.0\", \"sql-draft==0.1.0\",\n    \"sql-clarify==0.1.0\",\n]\n\n[tool.uv.sources]\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n\n[project.scripts]\nsql-validator = \"sql_validator.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/sql_validator/__init__.py",
      "kind": "file",
      "title": "Create the package initializer",
      "path": "src/sql_validator/__init__.py",
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": "",
      "command": "touch src/sql_validator/__init__.py",
      "output": "Expected: empty src/sql_validator/__init__.py created."
    },
    {
      "id": "step:15",
      "kind": "block",
      "title": "Expose the version",
      "path": "src/sql_validator/__init__.py",
      "blockId": "src/sql_validator/__init__.py#block1",
      "phase": "01 · Package foundation",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/sql_validator/policy.py",
      "kind": "file",
      "title": "Create the deterministic access policy",
      "path": "src/sql_validator/policy.py",
      "blockId": null,
      "phase": "02 · Define validation policy",
      "snapshot": "",
      "command": "touch src/sql_validator/policy.py",
      "output": "Expected: empty src/sql_validator/policy.py created."
    },
    {
      "id": "step:17",
      "kind": "block",
      "title": "Import the canonical allowlist",
      "path": "src/sql_validator/policy.py",
      "blockId": "src/sql_validator/policy.py#block1",
      "phase": "02 · Define validation policy",
      "snapshot": "from schema_link.policy import ALLOWED\n\n\nMAX_SQL_BYTES = 8192\nMAX_NODES = 600\nMAX_DEPTH = 40\nMAX_LIMIT = 200\nMAX_OFFSET = 10_000\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Define sanitized validation errors",
      "path": "src/sql_validator/policy.py",
      "blockId": "src/sql_validator/policy.py#block2",
      "phase": "02 · Define validation policy",
      "snapshot": "from schema_link.policy import ALLOWED\n\n\nMAX_SQL_BYTES = 8192\nMAX_NODES = 600\nMAX_DEPTH = 40\nMAX_LIMIT = 200\nMAX_OFFSET = 10_000\n\n\nclass Denied(ValueError):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Build a bounded trusted schema map",
      "path": "src/sql_validator/policy.py",
      "blockId": "src/sql_validator/policy.py#block3",
      "phase": "02 · Define validation policy",
      "snapshot": "from schema_link.policy import ALLOWED\n\n\nMAX_SQL_BYTES = 8192\nMAX_NODES = 600\nMAX_DEPTH = 40\nMAX_LIMIT = 200\nMAX_OFFSET = 10_000\n\n\nclass Denied(ValueError):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n\n\ndef allowed_schema(selected: tuple[str, ...] | None) -> dict[str, frozenset[str]]:\n    base = {table.lower(): frozenset(c.lower() for c in cols) for table, cols in ALLOWED.items()}\n    if selected is None:\n        return base\n    if not isinstance(selected, tuple) or len(selected) > len(base) or not all(isinstance(t, str) for t in selected):\n        raise Denied(\"POLICY\", \"Use trusted table names from schema linking.\")\n    names = tuple(name.lower() for name in selected)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Reject policy expansion and duplicates",
      "path": "src/sql_validator/policy.py",
      "blockId": "src/sql_validator/policy.py#block4",
      "phase": "02 · Define validation policy",
      "snapshot": "from schema_link.policy import ALLOWED\n\n\nMAX_SQL_BYTES = 8192\nMAX_NODES = 600\nMAX_DEPTH = 40\nMAX_LIMIT = 200\nMAX_OFFSET = 10_000\n\n\nclass Denied(ValueError):\n    def __init__(self, code: str, message: str):\n        super().__init__(message)\n        self.code = code\n\n\ndef allowed_schema(selected: tuple[str, ...] | None) -> dict[str, frozenset[str]]:\n    base = {table.lower(): frozenset(c.lower() for c in cols) for table, cols in ALLOWED.items()}\n    if selected is None:\n        return base\n    if not isinstance(selected, tuple) or len(selected) > len(base) or not all(isinstance(t, str) for t in selected):\n        raise Denied(\"POLICY\", \"Use trusted table names from schema linking.\")\n    names = tuple(name.lower() for name in selected)\n    if len(set(names)) != len(names) or not set(names) <= base.keys():\n        raise Denied(\"POLICY\", \"Select only distinct authorized tables.\")\n    return {name: base[name] for name in names}\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/sql_validator/contract.py",
      "kind": "file",
      "title": "Create the validation result contract",
      "path": "src/sql_validator/contract.py",
      "blockId": null,
      "phase": "02 · Define validation policy",
      "snapshot": "",
      "command": "touch src/sql_validator/contract.py",
      "output": "Expected: empty src/sql_validator/contract.py created."
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Define a typed immutable validation result",
      "path": "src/sql_validator/contract.py",
      "blockId": "src/sql_validator/contract.py#block1",
      "phase": "02 · Define validation policy",
      "snapshot": "from dataclasses import dataclass, asdict\n\n\n@dataclass(frozen=True)\nclass Validation:\n    allowed: bool\n    code: str\n    message: str\n    sql: str | None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Record the physical tables and result limit",
      "path": "src/sql_validator/contract.py",
      "blockId": "src/sql_validator/contract.py#block2",
      "phase": "02 · Define validation policy",
      "snapshot": "from dataclasses import dataclass, asdict\n\n\n@dataclass(frozen=True)\nclass Validation:\n    allowed: bool\n    code: str\n    message: str\n    sql: str | None\n    tables: tuple[str, ...] = ()\n    limit: int | None = None\n\n    def to_dict(self) -> dict:\n        return asdict(self)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/sql_validator/ast.py",
      "kind": "file",
      "title": "Create SQLite AST parsing",
      "path": "src/sql_validator/ast.py",
      "blockId": null,
      "phase": "03 · Parse and inspect the AST",
      "snapshot": "",
      "command": "touch src/sql_validator/ast.py",
      "output": "Expected: empty src/sql_validator/ast.py created."
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Import the real SQLGlot parser",
      "path": "src/sql_validator/ast.py",
      "blockId": "src/sql_validator/ast.py#block1",
      "phase": "03 · Parse and inspect the AST",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Reject parser fallback without logging raw SQL",
      "path": "src/sql_validator/ast.py",
      "blockId": "src/sql_validator/ast.py#block2",
      "phase": "03 · Parse and inspect the AST",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Bound the SQL input before parsing",
      "path": "src/sql_validator/ast.py",
      "blockId": "src/sql_validator/ast.py#block3",
      "phase": "03 · Parse and inspect the AST",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Reject comments and multiple statement tokens",
      "path": "src/sql_validator/ast.py",
      "blockId": "src/sql_validator/ast.py#block4",
      "phase": "03 · Parse and inspect the AST",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Require exactly one SELECT root",
      "path": "src/sql_validator/ast.py",
      "blockId": "src/sql_validator/ast.py#block5",
      "phase": "03 · Parse and inspect the AST",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Allow only known query structure nodes",
      "path": "src/sql_validator/ast.py",
      "blockId": "src/sql_validator/ast.py#block6",
      "phase": "03 · Parse and inspect the AST",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Allow bounded ordering and common operators",
      "path": "src/sql_validator/ast.py",
      "blockId": "src/sql_validator/ast.py#block7",
      "phase": "03 · Parse and inspect the AST",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Allow explicit analytics functions and expressions",
      "path": "src/sql_validator/ast.py",
      "blockId": "src/sql_validator/ast.py#block8",
      "phase": "03 · Parse and inspect the AST",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Complete the deliberate function subset",
      "path": "src/sql_validator/ast.py",
      "blockId": "src/sql_validator/ast.py#block9",
      "phase": "03 · Parse and inspect the AST",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n    \"Coalesce\": \"this expressions\", \"Abs\": \"this\",\n    \"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",\n    \"Substring\": \"this start length\",\n    \"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",\n}\nNODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Recognize populated expression fields",
      "path": "src/sql_validator/ast.py",
      "blockId": "src/sql_validator/ast.py#block10",
      "phase": "03 · Parse and inspect the AST",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n    \"Coalesce\": \"this expressions\", \"Abs\": \"this\",\n    \"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",\n    \"Substring\": \"this start length\",\n    \"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",\n}\nNODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}\n\n\ndef populated(value) -> bool:\n    return value is not None and value is not False and value != []\n\n\ndef identifier(node: exp.Identifier) -> None:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]{0,63}\", node.name):\n        raise Denied(\"IDENTIFIER\", \"Use simple ASCII table, column and alias names.\")\n    node.set(\"this\", node.name.lower())\n    node.set(\"quoted\", True)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Check explicit integer limit and offset expressions",
      "path": "src/sql_validator/ast.py",
      "blockId": "src/sql_validator/ast.py#block11",
      "phase": "03 · Parse and inspect the AST",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n    \"Coalesce\": \"this expressions\", \"Abs\": \"this\",\n    \"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",\n    \"Substring\": \"this start length\",\n    \"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",\n}\nNODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}\n\n\ndef populated(value) -> bool:\n    return value is not None and value is not False and value != []\n\n\ndef identifier(node: exp.Identifier) -> None:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]{0,63}\", node.name):\n        raise Denied(\"IDENTIFIER\", \"Use simple ASCII table, column and alias names.\")\n    node.set(\"this\", node.name.lower())\n    node.set(\"quoted\", True)\n\n\ndef integer_bound(node: exp.Expression) -> int:\n    value = node.args.get(\"expression\")\n    if type(value) is not exp.Literal or value.is_string:\n        raise Denied(\"LIMIT\", \"Use a nonnegative integer literal for LIMIT or OFFSET.\")\n    if not re.fullmatch(r\"[0-9]{1,19}\", value.this):\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    number = int(value.this)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Check the SQLite integer range",
      "path": "src/sql_validator/ast.py",
      "blockId": "src/sql_validator/ast.py#block12",
      "phase": "03 · Parse and inspect the AST",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n    \"Coalesce\": \"this expressions\", \"Abs\": \"this\",\n    \"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",\n    \"Substring\": \"this start length\",\n    \"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",\n}\nNODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}\n\n\ndef populated(value) -> bool:\n    return value is not None and value is not False and value != []\n\n\ndef identifier(node: exp.Identifier) -> None:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]{0,63}\", node.name):\n        raise Denied(\"IDENTIFIER\", \"Use simple ASCII table, column and alias names.\")\n    node.set(\"this\", node.name.lower())\n    node.set(\"quoted\", True)\n\n\ndef integer_bound(node: exp.Expression) -> int:\n    value = node.args.get(\"expression\")\n    if type(value) is not exp.Literal or value.is_string:\n        raise Denied(\"LIMIT\", \"Use a nonnegative integer literal for LIMIT or OFFSET.\")\n    if not re.fullmatch(r\"[0-9]{1,19}\", value.this):\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    number = int(value.this)\n    if number > 2**63 - 1:\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Enforce the accepted offset ceiling",
      "path": "src/sql_validator/ast.py",
      "blockId": "src/sql_validator/ast.py#block13",
      "phase": "03 · Parse and inspect the AST",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n    \"Coalesce\": \"this expressions\", \"Abs\": \"this\",\n    \"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",\n    \"Substring\": \"this start length\",\n    \"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",\n}\nNODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}\n\n\ndef populated(value) -> bool:\n    return value is not None and value is not False and value != []\n\n\ndef identifier(node: exp.Identifier) -> None:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]{0,63}\", node.name):\n        raise Denied(\"IDENTIFIER\", \"Use simple ASCII table, column and alias names.\")\n    node.set(\"this\", node.name.lower())\n    node.set(\"quoted\", True)\n\n\ndef integer_bound(node: exp.Expression) -> int:\n    value = node.args.get(\"expression\")\n    if type(value) is not exp.Literal or value.is_string:\n        raise Denied(\"LIMIT\", \"Use a nonnegative integer literal for LIMIT or OFFSET.\")\n    if not re.fullmatch(r\"[0-9]{1,19}\", value.this):\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    number = int(value.this)\n    if number > 2**63 - 1:\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    if type(node) is exp.Offset and number > MAX_OFFSET:\n        raise Denied(\"LIMIT\", \"Use an offset of at most 10000.\")\n    return number\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Reject unsupported node types and active modifiers",
      "path": "src/sql_validator/ast.py",
      "blockId": "src/sql_validator/ast.py#block14",
      "phase": "03 · Parse and inspect the AST",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n    \"Coalesce\": \"this expressions\", \"Abs\": \"this\",\n    \"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",\n    \"Substring\": \"this start length\",\n    \"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",\n}\nNODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}\n\n\ndef populated(value) -> bool:\n    return value is not None and value is not False and value != []\n\n\ndef identifier(node: exp.Identifier) -> None:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]{0,63}\", node.name):\n        raise Denied(\"IDENTIFIER\", \"Use simple ASCII table, column and alias names.\")\n    node.set(\"this\", node.name.lower())\n    node.set(\"quoted\", True)\n\n\ndef integer_bound(node: exp.Expression) -> int:\n    value = node.args.get(\"expression\")\n    if type(value) is not exp.Literal or value.is_string:\n        raise Denied(\"LIMIT\", \"Use a nonnegative integer literal for LIMIT or OFFSET.\")\n    if not re.fullmatch(r\"[0-9]{1,19}\", value.this):\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    number = int(value.this)\n    if number > 2**63 - 1:\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    if type(node) is exp.Offset and number > MAX_OFFSET:\n        raise Denied(\"LIMIT\", \"Use an offset of at most 10000.\")\n    return number\n\n\ndef guard_node(node: exp.Expression) -> None:\n    fields = NODE_ARGS.get(type(node).__name__)\n    if fields is None:\n        raise Denied(\"UNSUPPORTED\", \"Use only approved SELECT clauses, operators and functions.\")\n    if any(populated(value) and key not in fields for key, value in node.args.items()):\n        raise Denied(\"UNSUPPORTED\", \"Remove unsupported SQL modifiers or qualified database names.\")\n    if node.comments:\n        raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Restrict identifiers, physical sources and projections",
      "path": "src/sql_validator/ast.py",
      "blockId": "src/sql_validator/ast.py#block15",
      "phase": "03 · Parse and inspect the AST",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n    \"Coalesce\": \"this expressions\", \"Abs\": \"this\",\n    \"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",\n    \"Substring\": \"this start length\",\n    \"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",\n}\nNODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}\n\n\ndef populated(value) -> bool:\n    return value is not None and value is not False and value != []\n\n\ndef identifier(node: exp.Identifier) -> None:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]{0,63}\", node.name):\n        raise Denied(\"IDENTIFIER\", \"Use simple ASCII table, column and alias names.\")\n    node.set(\"this\", node.name.lower())\n    node.set(\"quoted\", True)\n\n\ndef integer_bound(node: exp.Expression) -> int:\n    value = node.args.get(\"expression\")\n    if type(value) is not exp.Literal or value.is_string:\n        raise Denied(\"LIMIT\", \"Use a nonnegative integer literal for LIMIT or OFFSET.\")\n    if not re.fullmatch(r\"[0-9]{1,19}\", value.this):\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    number = int(value.this)\n    if number > 2**63 - 1:\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    if type(node) is exp.Offset and number > MAX_OFFSET:\n        raise Denied(\"LIMIT\", \"Use an offset of at most 10000.\")\n    return number\n\n\ndef guard_node(node: exp.Expression) -> None:\n    fields = NODE_ARGS.get(type(node).__name__)\n    if fields is None:\n        raise Denied(\"UNSUPPORTED\", \"Use only approved SELECT clauses, operators and functions.\")\n    if any(populated(value) and key not in fields for key, value in node.args.items()):\n        raise Denied(\"UNSUPPORTED\", \"Remove unsupported SQL modifiers or qualified database names.\")\n    if node.comments:\n        raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n    if type(node) is exp.Identifier:\n        identifier(node)\n    if type(node) in (exp.Table, exp.Column) and type(node.this) is not exp.Identifier:\n        raise Denied(\"ACCESS\", \"Use named tables and explicit columns.\")\n    if type(node) is exp.Star and not (type(node.parent) is exp.Count and node.parent.this is node):\n        raise Denied(\"WILDCARD\", \"Name approved columns explicitly; only COUNT(*) may use a star.\")\n    if type(node) is exp.From and type(node.this) not in (exp.Table, exp.Subquery):\n        raise Denied(\"ACCESS\", \"Use named tables or SELECT subqueries.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Require explicit authorized join shapes",
      "path": "src/sql_validator/ast.py",
      "blockId": "src/sql_validator/ast.py#block16",
      "phase": "03 · Parse and inspect the AST",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n    \"Coalesce\": \"this expressions\", \"Abs\": \"this\",\n    \"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",\n    \"Substring\": \"this start length\",\n    \"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",\n}\nNODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}\n\n\ndef populated(value) -> bool:\n    return value is not None and value is not False and value != []\n\n\ndef identifier(node: exp.Identifier) -> None:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]{0,63}\", node.name):\n        raise Denied(\"IDENTIFIER\", \"Use simple ASCII table, column and alias names.\")\n    node.set(\"this\", node.name.lower())\n    node.set(\"quoted\", True)\n\n\ndef integer_bound(node: exp.Expression) -> int:\n    value = node.args.get(\"expression\")\n    if type(value) is not exp.Literal or value.is_string:\n        raise Denied(\"LIMIT\", \"Use a nonnegative integer literal for LIMIT or OFFSET.\")\n    if not re.fullmatch(r\"[0-9]{1,19}\", value.this):\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    number = int(value.this)\n    if number > 2**63 - 1:\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    if type(node) is exp.Offset and number > MAX_OFFSET:\n        raise Denied(\"LIMIT\", \"Use an offset of at most 10000.\")\n    return number\n\n\ndef guard_node(node: exp.Expression) -> None:\n    fields = NODE_ARGS.get(type(node).__name__)\n    if fields is None:\n        raise Denied(\"UNSUPPORTED\", \"Use only approved SELECT clauses, operators and functions.\")\n    if any(populated(value) and key not in fields for key, value in node.args.items()):\n        raise Denied(\"UNSUPPORTED\", \"Remove unsupported SQL modifiers or qualified database names.\")\n    if node.comments:\n        raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n    if type(node) is exp.Identifier:\n        identifier(node)\n    if type(node) in (exp.Table, exp.Column) and type(node.this) is not exp.Identifier:\n        raise Denied(\"ACCESS\", \"Use named tables and explicit columns.\")\n    if type(node) is exp.Star and not (type(node.parent) is exp.Count and node.parent.this is node):\n        raise Denied(\"WILDCARD\", \"Name approved columns explicitly; only COUNT(*) may use a star.\")\n    if type(node) is exp.From and type(node.this) not in (exp.Table, exp.Subquery):\n        raise Denied(\"ACCESS\", \"Use named tables or SELECT subqueries.\")\n    if type(node) is exp.Join:\n        if type(node.this) not in (exp.Table, exp.Subquery) or node.args.get(\"on\") is None:\n            raise Denied(\"JOIN\", \"Use an explicit JOIN ON condition and named SELECT sources.\")\n        if not any(node.args[\"on\"].find_all(exp.Column)):\n            raise Denied(\"JOIN\", \"Use JOIN ON with explicit source column references.\")\n        if node.args.get(\"kind\") not in (None, \"INNER\") or node.args.get(\"side\") not in (None, \"LEFT\"):\n            raise Denied(\"JOIN\", \"Use INNER JOIN or LEFT JOIN with ON.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Restrict CTE bodies, types and numeric bounds",
      "path": "src/sql_validator/ast.py",
      "blockId": "src/sql_validator/ast.py#block17",
      "phase": "03 · Parse and inspect the AST",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n    \"Coalesce\": \"this expressions\", \"Abs\": \"this\",\n    \"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",\n    \"Substring\": \"this start length\",\n    \"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",\n}\nNODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}\n\n\ndef populated(value) -> bool:\n    return value is not None and value is not False and value != []\n\n\ndef identifier(node: exp.Identifier) -> None:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]{0,63}\", node.name):\n        raise Denied(\"IDENTIFIER\", \"Use simple ASCII table, column and alias names.\")\n    node.set(\"this\", node.name.lower())\n    node.set(\"quoted\", True)\n\n\ndef integer_bound(node: exp.Expression) -> int:\n    value = node.args.get(\"expression\")\n    if type(value) is not exp.Literal or value.is_string:\n        raise Denied(\"LIMIT\", \"Use a nonnegative integer literal for LIMIT or OFFSET.\")\n    if not re.fullmatch(r\"[0-9]{1,19}\", value.this):\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    number = int(value.this)\n    if number > 2**63 - 1:\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    if type(node) is exp.Offset and number > MAX_OFFSET:\n        raise Denied(\"LIMIT\", \"Use an offset of at most 10000.\")\n    return number\n\n\ndef guard_node(node: exp.Expression) -> None:\n    fields = NODE_ARGS.get(type(node).__name__)\n    if fields is None:\n        raise Denied(\"UNSUPPORTED\", \"Use only approved SELECT clauses, operators and functions.\")\n    if any(populated(value) and key not in fields for key, value in node.args.items()):\n        raise Denied(\"UNSUPPORTED\", \"Remove unsupported SQL modifiers or qualified database names.\")\n    if node.comments:\n        raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n    if type(node) is exp.Identifier:\n        identifier(node)\n    if type(node) in (exp.Table, exp.Column) and type(node.this) is not exp.Identifier:\n        raise Denied(\"ACCESS\", \"Use named tables and explicit columns.\")\n    if type(node) is exp.Star and not (type(node.parent) is exp.Count and node.parent.this is node):\n        raise Denied(\"WILDCARD\", \"Name approved columns explicitly; only COUNT(*) may use a star.\")\n    if type(node) is exp.From and type(node.this) not in (exp.Table, exp.Subquery):\n        raise Denied(\"ACCESS\", \"Use named tables or SELECT subqueries.\")\n    if type(node) is exp.Join:\n        if type(node.this) not in (exp.Table, exp.Subquery) or node.args.get(\"on\") is None:\n            raise Denied(\"JOIN\", \"Use an explicit JOIN ON condition and named SELECT sources.\")\n        if not any(node.args[\"on\"].find_all(exp.Column)):\n            raise Denied(\"JOIN\", \"Use JOIN ON with explicit source column references.\")\n        if node.args.get(\"kind\") not in (None, \"INNER\") or node.args.get(\"side\") not in (None, \"LEFT\"):\n            raise Denied(\"JOIN\", \"Use INNER JOIN or LEFT JOIN with ON.\")\n    if type(node) in (exp.CTE, exp.Subquery) and type(node.this) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Use SELECT bodies in CTEs and subqueries.\")\n    if type(node) is exp.DataType and node.this not in {exp.DataType.Type.INT, exp.DataType.Type.FLOAT, exp.DataType.Type.DOUBLE, exp.DataType.Type.TEXT}:\n        raise Denied(\"UNSUPPORTED\", \"Use INTEGER, REAL or TEXT casts.\")\n    if type(node) in (exp.Limit, exp.Offset):\n        integer_bound(node)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Walk and bound the entire syntax tree",
      "path": "src/sql_validator/ast.py",
      "blockId": "src/sql_validator/ast.py#block18",
      "phase": "03 · Parse and inspect the AST",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n    \"Coalesce\": \"this expressions\", \"Abs\": \"this\",\n    \"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",\n    \"Substring\": \"this start length\",\n    \"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",\n}\nNODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}\n\n\ndef populated(value) -> bool:\n    return value is not None and value is not False and value != []\n\n\ndef identifier(node: exp.Identifier) -> None:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]{0,63}\", node.name):\n        raise Denied(\"IDENTIFIER\", \"Use simple ASCII table, column and alias names.\")\n    node.set(\"this\", node.name.lower())\n    node.set(\"quoted\", True)\n\n\ndef integer_bound(node: exp.Expression) -> int:\n    value = node.args.get(\"expression\")\n    if type(value) is not exp.Literal or value.is_string:\n        raise Denied(\"LIMIT\", \"Use a nonnegative integer literal for LIMIT or OFFSET.\")\n    if not re.fullmatch(r\"[0-9]{1,19}\", value.this):\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    number = int(value.this)\n    if number > 2**63 - 1:\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    if type(node) is exp.Offset and number > MAX_OFFSET:\n        raise Denied(\"LIMIT\", \"Use an offset of at most 10000.\")\n    return number\n\n\ndef guard_node(node: exp.Expression) -> None:\n    fields = NODE_ARGS.get(type(node).__name__)\n    if fields is None:\n        raise Denied(\"UNSUPPORTED\", \"Use only approved SELECT clauses, operators and functions.\")\n    if any(populated(value) and key not in fields for key, value in node.args.items()):\n        raise Denied(\"UNSUPPORTED\", \"Remove unsupported SQL modifiers or qualified database names.\")\n    if node.comments:\n        raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n    if type(node) is exp.Identifier:\n        identifier(node)\n    if type(node) in (exp.Table, exp.Column) and type(node.this) is not exp.Identifier:\n        raise Denied(\"ACCESS\", \"Use named tables and explicit columns.\")\n    if type(node) is exp.Star and not (type(node.parent) is exp.Count and node.parent.this is node):\n        raise Denied(\"WILDCARD\", \"Name approved columns explicitly; only COUNT(*) may use a star.\")\n    if type(node) is exp.From and type(node.this) not in (exp.Table, exp.Subquery):\n        raise Denied(\"ACCESS\", \"Use named tables or SELECT subqueries.\")\n    if type(node) is exp.Join:\n        if type(node.this) not in (exp.Table, exp.Subquery) or node.args.get(\"on\") is None:\n            raise Denied(\"JOIN\", \"Use an explicit JOIN ON condition and named SELECT sources.\")\n        if not any(node.args[\"on\"].find_all(exp.Column)):\n            raise Denied(\"JOIN\", \"Use JOIN ON with explicit source column references.\")\n        if node.args.get(\"kind\") not in (None, \"INNER\") or node.args.get(\"side\") not in (None, \"LEFT\"):\n            raise Denied(\"JOIN\", \"Use INNER JOIN or LEFT JOIN with ON.\")\n    if type(node) in (exp.CTE, exp.Subquery) and type(node.this) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Use SELECT bodies in CTEs and subqueries.\")\n    if type(node) is exp.DataType and node.this not in {exp.DataType.Type.INT, exp.DataType.Type.FLOAT, exp.DataType.Type.DOUBLE, exp.DataType.Type.TEXT}:\n        raise Denied(\"UNSUPPORTED\", \"Use INTEGER, REAL or TEXT casts.\")\n    if type(node) in (exp.Limit, exp.Offset):\n        integer_bound(node)\n\n\ndef guard_tree(tree: exp.Select) -> None:\n    pending = [(tree, 1)]\n    count = 0\n    while pending:\n        node, depth = pending.pop()\n        count += 1\n        if count > MAX_NODES or depth > MAX_DEPTH:\n            raise Denied(\"COMPLEXITY\", \"Simplify the SQL statement before validation.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Inspect each node and queue its children",
      "path": "src/sql_validator/ast.py",
      "blockId": "src/sql_validator/ast.py#block19",
      "phase": "03 · Parse and inspect the AST",
      "snapshot": "import re\n\nimport sqlglot\nfrom sqlglot import exp, ErrorLevel, TokenType\nfrom sqlglot.errors import SqlglotError\nfrom sqlglot.dialects.sqlite import SQLite\n\nfrom .policy import Denied, MAX_SQL_BYTES, MAX_NODES, MAX_DEPTH, MAX_OFFSET\n\n\nclass StrictParser(SQLite.Parser):\n    def _warn_unsupported(self) -> None:\n        raise Denied(\"UNSUPPORTED\", \"Use one supported SQLite SELECT statement.\")\n\n\ndef parse_one(sql: str) -> exp.Select:\n    if not isinstance(sql, str) or not sql.strip():\n        raise Denied(\"INPUT\", \"Provide one nonempty SQLite SELECT statement.\")\n    if len(sql.encode(\"utf-8\")) > MAX_SQL_BYTES or \"\\x00\" in sql:\n        raise Denied(\"INPUT\", \"Use a smaller SQL statement without NUL characters.\")\n    try:\n        tokens = sqlglot.tokenize(sql, read=\"sqlite\")\n        if any(token.comments for token in tokens):\n            raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n        separators = [i for i, token in enumerate(tokens) if token.token_type == TokenType.SEMICOLON]\n        if separators and separators != [len(tokens) - 1]:\n            raise Denied(\"STATEMENT\", \"Submit exactly one SELECT statement.\")\n        statements = StrictParser(dialect=SQLite(), error_level=ErrorLevel.RAISE).parse(tokens, sql)\n    except (SqlglotError, RecursionError, ValueError) as exc:\n        if isinstance(exc, Denied):\n            raise\n        raise Denied(\"SYNTAX\", \"Provide valid, supported SQLite SELECT syntax.\") from None\n    if len(statements) != 1 or type(statements[0]) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Only one SELECT or WITH SELECT is permitted.\")\n    return statements[0]\n\n\nNODE_ARGS = {\n    \"Select\": \"expressions from_ joins where group having order distinct limit offset with_\",\n    \"Table\": \"this alias\", \"Column\": \"this table\", \"TableAlias\": \"this\",\n    \"From\": \"this\", \"Join\": \"this on kind side\", \"Alias\": \"this alias\",\n    \"With\": \"expressions\", \"CTE\": \"this alias\", \"Subquery\": \"this alias\",\n    \"Identifier\": \"this quoted\", \"Literal\": \"this is_string\", \"Star\": \"\",\n    \"Where\": \"this\", \"Group\": \"expressions\", \"Having\": \"this\",\n    \"Order\": \"expressions\", \"Ordered\": \"this desc nulls_first\",\n    \"Limit\": \"expression\", \"Offset\": \"expression\", \"Distinct\": \"expressions\",\n    \"And\": \"this expression\", \"Or\": \"this expression\", \"Not\": \"this\",\n    \"EQ\": \"this expression\", \"NEQ\": \"this expression\", \"GT\": \"this expression\",\n    \"GTE\": \"this expression\", \"LT\": \"this expression\", \"LTE\": \"this expression\",\n    \"Add\": \"this expression\", \"Sub\": \"this expression\", \"Mul\": \"this expression\",\n    \"Div\": \"this expression typed safe\", \"Mod\": \"this expression\", \"Neg\": \"this\",\n    \"Paren\": \"this\", \"Null\": \"\", \"Boolean\": \"this\",\n    \"Is\": \"this expression\", \"Like\": \"this expression\",\n    \"Between\": \"this low high\", \"In\": \"this expressions query\", \"Exists\": \"this\",\n    \"Case\": \"this ifs default\", \"If\": \"this true false\",\n    \"Count\": \"this expressions big_int\", \"Sum\": \"this\", \"Avg\": \"this\",\n    \"Min\": \"this expressions\", \"Max\": \"this expressions\", \"Round\": \"this decimals\",\n    \"Cast\": \"this to\", \"DataType\": \"this\", \"Nullif\": \"this expression\",\n    \"Coalesce\": \"this expressions\", \"Abs\": \"this\",\n    \"Lower\": \"this\", \"Upper\": \"this\", \"Length\": \"this\",\n    \"Substring\": \"this start length\",\n    \"Date\": \"this zone expressions\", \"Datetime\": \"this expression expressions\",\n}\nNODE_ARGS = {name: frozenset(fields.split()) for name, fields in NODE_ARGS.items()}\n\n\ndef populated(value) -> bool:\n    return value is not None and value is not False and value != []\n\n\ndef identifier(node: exp.Identifier) -> None:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]{0,63}\", node.name):\n        raise Denied(\"IDENTIFIER\", \"Use simple ASCII table, column and alias names.\")\n    node.set(\"this\", node.name.lower())\n    node.set(\"quoted\", True)\n\n\ndef integer_bound(node: exp.Expression) -> int:\n    value = node.args.get(\"expression\")\n    if type(value) is not exp.Literal or value.is_string:\n        raise Denied(\"LIMIT\", \"Use a nonnegative integer literal for LIMIT or OFFSET.\")\n    if not re.fullmatch(r\"[0-9]{1,19}\", value.this):\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    number = int(value.this)\n    if number > 2**63 - 1:\n        raise Denied(\"LIMIT\", \"Use a nonnegative SQLite integer within range.\")\n    if type(node) is exp.Offset and number > MAX_OFFSET:\n        raise Denied(\"LIMIT\", \"Use an offset of at most 10000.\")\n    return number\n\n\ndef guard_node(node: exp.Expression) -> None:\n    fields = NODE_ARGS.get(type(node).__name__)\n    if fields is None:\n        raise Denied(\"UNSUPPORTED\", \"Use only approved SELECT clauses, operators and functions.\")\n    if any(populated(value) and key not in fields for key, value in node.args.items()):\n        raise Denied(\"UNSUPPORTED\", \"Remove unsupported SQL modifiers or qualified database names.\")\n    if node.comments:\n        raise Denied(\"COMMENT\", \"Remove SQL comments before validation.\")\n    if type(node) is exp.Identifier:\n        identifier(node)\n    if type(node) in (exp.Table, exp.Column) and type(node.this) is not exp.Identifier:\n        raise Denied(\"ACCESS\", \"Use named tables and explicit columns.\")\n    if type(node) is exp.Star and not (type(node.parent) is exp.Count and node.parent.this is node):\n        raise Denied(\"WILDCARD\", \"Name approved columns explicitly; only COUNT(*) may use a star.\")\n    if type(node) is exp.From and type(node.this) not in (exp.Table, exp.Subquery):\n        raise Denied(\"ACCESS\", \"Use named tables or SELECT subqueries.\")\n    if type(node) is exp.Join:\n        if type(node.this) not in (exp.Table, exp.Subquery) or node.args.get(\"on\") is None:\n            raise Denied(\"JOIN\", \"Use an explicit JOIN ON condition and named SELECT sources.\")\n        if not any(node.args[\"on\"].find_all(exp.Column)):\n            raise Denied(\"JOIN\", \"Use JOIN ON with explicit source column references.\")\n        if node.args.get(\"kind\") not in (None, \"INNER\") or node.args.get(\"side\") not in (None, \"LEFT\"):\n            raise Denied(\"JOIN\", \"Use INNER JOIN or LEFT JOIN with ON.\")\n    if type(node) in (exp.CTE, exp.Subquery) and type(node.this) is not exp.Select:\n        raise Denied(\"STATEMENT\", \"Use SELECT bodies in CTEs and subqueries.\")\n    if type(node) is exp.DataType and node.this not in {exp.DataType.Type.INT, exp.DataType.Type.FLOAT, exp.DataType.Type.DOUBLE, exp.DataType.Type.TEXT}:\n        raise Denied(\"UNSUPPORTED\", \"Use INTEGER, REAL or TEXT casts.\")\n    if type(node) in (exp.Limit, exp.Offset):\n        integer_bound(node)\n\n\ndef guard_tree(tree: exp.Select) -> None:\n    pending = [(tree, 1)]\n    count = 0\n    while pending:\n        node, depth = pending.pop()\n        count += 1\n        if count > MAX_NODES or depth > MAX_DEPTH:\n            raise Denied(\"COMPLEXITY\", \"Simplify the SQL statement before validation.\")\n        guard_node(node)\n        pending.extend((child, depth + 1) for child in node.iter_expressions())\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/sql_validator/scope.py",
      "kind": "file",
      "title": "Create query scope authorization",
      "path": "src/sql_validator/scope.py",
      "blockId": null,
      "phase": "04 · Resolve scoped data access",
      "snapshot": "",
      "command": "touch src/sql_validator/scope.py",
      "output": "Expected: empty src/sql_validator/scope.py created."
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Import SQLGlot's scope traversal",
      "path": "src/sql_validator/scope.py",
      "blockId": "src/sql_validator/scope.py#block1",
      "phase": "04 · Resolve scoped data access",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Reject recursive, duplicate and shadowing CTE names",
      "path": "src/sql_validator/scope.py",
      "blockId": "src/sql_validator/scope.py#block2",
      "phase": "04 · Resolve scoped data access",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n\n\ndef check_ctes(tree: exp.Select) -> None:\n    names: set[str] = set()\n    physical = {table.lower() for table in ALLOWED}\n    for cte in tree.find_all(exp.CTE):\n        name = cte.alias\n        if not name or name in names or name in physical:\n            raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")\n        names.add(name)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Read explicitly named derived result columns",
      "path": "src/sql_validator/scope.py",
      "blockId": "src/sql_validator/scope.py#block3",
      "phase": "04 · Resolve scoped data access",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n\n\ndef check_ctes(tree: exp.Select) -> None:\n    names: set[str] = set()\n    physical = {table.lower() for table in ALLOWED}\n    for cte in tree.find_all(exp.CTE):\n        name = cte.alias\n        if not name or name in names or name in physical:\n            raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")\n        names.add(name)\n\n\ndef output_names(scope: Scope) -> frozenset[str]:\n    names = []\n    for item in scope.expression.expressions:\n        name = item.alias if type(item) is exp.Alias else item.name if type(item) is exp.Column else \"\"\n        if not name or name in names:\n            raise Denied(\"CTE\", \"Give each derived SELECT output a distinct explicit name.\")\n        names.append(name)\n    return frozenset(names)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Resolve local source aliases to authorized columns",
      "path": "src/sql_validator/scope.py",
      "blockId": "src/sql_validator/scope.py#block4",
      "phase": "04 · Resolve scoped data access",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n\n\ndef check_ctes(tree: exp.Select) -> None:\n    names: set[str] = set()\n    physical = {table.lower() for table in ALLOWED}\n    for cte in tree.find_all(exp.CTE):\n        name = cte.alias\n        if not name or name in names or name in physical:\n            raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")\n        names.add(name)\n\n\ndef output_names(scope: Scope) -> frozenset[str]:\n    names = []\n    for item in scope.expression.expressions:\n        name = item.alias if type(item) is exp.Alias else item.name if type(item) is exp.Column else \"\"\n        if not name or name in names:\n            raise Denied(\"CTE\", \"Give each derived SELECT output a distinct explicit name.\")\n        names.append(name)\n    return frozenset(names)\n\n\ndef source_columns(scope: Scope, schema: dict, outputs: dict, seen_tables: set, physical: set) -> dict:\n    sources = {}\n    for alias, (node, source) in scope.selected_sources.items():\n        if not alias or alias in sources:\n            raise Denied(\"ACCESS\", \"Use distinct explicit names for query sources.\")\n        if type(node) is exp.Table:\n            seen_tables.add(id(node))\n        if type(source) is exp.Table:\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Authorize each physical table",
      "path": "src/sql_validator/scope.py",
      "blockId": "src/sql_validator/scope.py#block5",
      "phase": "04 · Resolve scoped data access",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n\n\ndef check_ctes(tree: exp.Select) -> None:\n    names: set[str] = set()\n    physical = {table.lower() for table in ALLOWED}\n    for cte in tree.find_all(exp.CTE):\n        name = cte.alias\n        if not name or name in names or name in physical:\n            raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")\n        names.add(name)\n\n\ndef output_names(scope: Scope) -> frozenset[str]:\n    names = []\n    for item in scope.expression.expressions:\n        name = item.alias if type(item) is exp.Alias else item.name if type(item) is exp.Column else \"\"\n        if not name or name in names:\n            raise Denied(\"CTE\", \"Give each derived SELECT output a distinct explicit name.\")\n        names.append(name)\n    return frozenset(names)\n\n\ndef source_columns(scope: Scope, schema: dict, outputs: dict, seen_tables: set, physical: set) -> dict:\n    sources = {}\n    for alias, (node, source) in scope.selected_sources.items():\n        if not alias or alias in sources:\n            raise Denied(\"ACCESS\", \"Use distinct explicit names for query sources.\")\n        if type(node) is exp.Table:\n            seen_tables.add(id(node))\n        if type(source) is exp.Table:\n            name = source.name\n            if name not in schema:\n                raise Denied(\"TABLE\", \"Use only tables authorized for this request.\")\n            sources[alias] = schema[name]\n            physical.add(name)\n        elif isinstance(source, Scope) and id(source) in outputs:\n            sources[alias] = outputs[id(source)]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Reject any unresolved source type",
      "path": "src/sql_validator/scope.py",
      "blockId": "src/sql_validator/scope.py#block6",
      "phase": "04 · Resolve scoped data access",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n\n\ndef check_ctes(tree: exp.Select) -> None:\n    names: set[str] = set()\n    physical = {table.lower() for table in ALLOWED}\n    for cte in tree.find_all(exp.CTE):\n        name = cte.alias\n        if not name or name in names or name in physical:\n            raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")\n        names.add(name)\n\n\ndef output_names(scope: Scope) -> frozenset[str]:\n    names = []\n    for item in scope.expression.expressions:\n        name = item.alias if type(item) is exp.Alias else item.name if type(item) is exp.Column else \"\"\n        if not name or name in names:\n            raise Denied(\"CTE\", \"Give each derived SELECT output a distinct explicit name.\")\n        names.append(name)\n    return frozenset(names)\n\n\ndef source_columns(scope: Scope, schema: dict, outputs: dict, seen_tables: set, physical: set) -> dict:\n    sources = {}\n    for alias, (node, source) in scope.selected_sources.items():\n        if not alias or alias in sources:\n            raise Denied(\"ACCESS\", \"Use distinct explicit names for query sources.\")\n        if type(node) is exp.Table:\n            seen_tables.add(id(node))\n        if type(source) is exp.Table:\n            name = source.name\n            if name not in schema:\n                raise Denied(\"TABLE\", \"Use only tables authorized for this request.\")\n            sources[alias] = schema[name]\n            physical.add(name)\n        elif isinstance(source, Scope) and id(source) in outputs:\n            sources[alias] = outputs[id(source)]\n        else:\n            raise Denied(\"ACCESS\", \"Use resolvable named SELECT sources.\")\n    return sources\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Recognize direct ORDER BY output aliases",
      "path": "src/sql_validator/scope.py",
      "blockId": "src/sql_validator/scope.py#block7",
      "phase": "04 · Resolve scoped data access",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n\n\ndef check_ctes(tree: exp.Select) -> None:\n    names: set[str] = set()\n    physical = {table.lower() for table in ALLOWED}\n    for cte in tree.find_all(exp.CTE):\n        name = cte.alias\n        if not name or name in names or name in physical:\n            raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")\n        names.add(name)\n\n\ndef output_names(scope: Scope) -> frozenset[str]:\n    names = []\n    for item in scope.expression.expressions:\n        name = item.alias if type(item) is exp.Alias else item.name if type(item) is exp.Column else \"\"\n        if not name or name in names:\n            raise Denied(\"CTE\", \"Give each derived SELECT output a distinct explicit name.\")\n        names.append(name)\n    return frozenset(names)\n\n\ndef source_columns(scope: Scope, schema: dict, outputs: dict, seen_tables: set, physical: set) -> dict:\n    sources = {}\n    for alias, (node, source) in scope.selected_sources.items():\n        if not alias or alias in sources:\n            raise Denied(\"ACCESS\", \"Use distinct explicit names for query sources.\")\n        if type(node) is exp.Table:\n            seen_tables.add(id(node))\n        if type(source) is exp.Table:\n            name = source.name\n            if name not in schema:\n                raise Denied(\"TABLE\", \"Use only tables authorized for this request.\")\n            sources[alias] = schema[name]\n            physical.add(name)\n        elif isinstance(source, Scope) and id(source) in outputs:\n            sources[alias] = outputs[id(source)]\n        else:\n            raise Denied(\"ACCESS\", \"Use resolvable named SELECT sources.\")\n    return sources\n\n\ndef order_alias(column: exp.Column, scope: Scope) -> bool:\n    parent = column.parent\n    if type(parent) is not exp.Ordered or parent.parent is not scope.expression.args.get(\"order\"):\n        return False\n    names = [item.alias_or_name for item in scope.expression.expressions]\n    explicit = [item.alias for item in scope.expression.expressions if type(item) is exp.Alias]\n    return not column.table and column.name in explicit and names.count(column.name) == 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Check explicitly qualified references",
      "path": "src/sql_validator/scope.py",
      "blockId": "src/sql_validator/scope.py#block8",
      "phase": "04 · Resolve scoped data access",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n\n\ndef check_ctes(tree: exp.Select) -> None:\n    names: set[str] = set()\n    physical = {table.lower() for table in ALLOWED}\n    for cte in tree.find_all(exp.CTE):\n        name = cte.alias\n        if not name or name in names or name in physical:\n            raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")\n        names.add(name)\n\n\ndef output_names(scope: Scope) -> frozenset[str]:\n    names = []\n    for item in scope.expression.expressions:\n        name = item.alias if type(item) is exp.Alias else item.name if type(item) is exp.Column else \"\"\n        if not name or name in names:\n            raise Denied(\"CTE\", \"Give each derived SELECT output a distinct explicit name.\")\n        names.append(name)\n    return frozenset(names)\n\n\ndef source_columns(scope: Scope, schema: dict, outputs: dict, seen_tables: set, physical: set) -> dict:\n    sources = {}\n    for alias, (node, source) in scope.selected_sources.items():\n        if not alias or alias in sources:\n            raise Denied(\"ACCESS\", \"Use distinct explicit names for query sources.\")\n        if type(node) is exp.Table:\n            seen_tables.add(id(node))\n        if type(source) is exp.Table:\n            name = source.name\n            if name not in schema:\n                raise Denied(\"TABLE\", \"Use only tables authorized for this request.\")\n            sources[alias] = schema[name]\n            physical.add(name)\n        elif isinstance(source, Scope) and id(source) in outputs:\n            sources[alias] = outputs[id(source)]\n        else:\n            raise Denied(\"ACCESS\", \"Use resolvable named SELECT sources.\")\n    return sources\n\n\ndef order_alias(column: exp.Column, scope: Scope) -> bool:\n    parent = column.parent\n    if type(parent) is not exp.Ordered or parent.parent is not scope.expression.args.get(\"order\"):\n        return False\n    names = [item.alias_or_name for item in scope.expression.expressions]\n    explicit = [item.alias for item in scope.expression.expressions if type(item) is exp.Alias]\n    return not column.table and column.name in explicit and names.count(column.name) == 1\n\n\ndef authorize_column(column: exp.Column, scope: Scope, sources: dict) -> None:\n    if column.table:\n        if column.table not in sources or column.name not in sources[column.table]:\n            raise Denied(\"COLUMN\", \"Use a known source alias and an authorized column.\")\n        return\n    if order_alias(column, scope):\n        return\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Resolve and explicitly qualify bare column names",
      "path": "src/sql_validator/scope.py",
      "blockId": "src/sql_validator/scope.py#block9",
      "phase": "04 · Resolve scoped data access",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n\n\ndef check_ctes(tree: exp.Select) -> None:\n    names: set[str] = set()\n    physical = {table.lower() for table in ALLOWED}\n    for cte in tree.find_all(exp.CTE):\n        name = cte.alias\n        if not name or name in names or name in physical:\n            raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")\n        names.add(name)\n\n\ndef output_names(scope: Scope) -> frozenset[str]:\n    names = []\n    for item in scope.expression.expressions:\n        name = item.alias if type(item) is exp.Alias else item.name if type(item) is exp.Column else \"\"\n        if not name or name in names:\n            raise Denied(\"CTE\", \"Give each derived SELECT output a distinct explicit name.\")\n        names.append(name)\n    return frozenset(names)\n\n\ndef source_columns(scope: Scope, schema: dict, outputs: dict, seen_tables: set, physical: set) -> dict:\n    sources = {}\n    for alias, (node, source) in scope.selected_sources.items():\n        if not alias or alias in sources:\n            raise Denied(\"ACCESS\", \"Use distinct explicit names for query sources.\")\n        if type(node) is exp.Table:\n            seen_tables.add(id(node))\n        if type(source) is exp.Table:\n            name = source.name\n            if name not in schema:\n                raise Denied(\"TABLE\", \"Use only tables authorized for this request.\")\n            sources[alias] = schema[name]\n            physical.add(name)\n        elif isinstance(source, Scope) and id(source) in outputs:\n            sources[alias] = outputs[id(source)]\n        else:\n            raise Denied(\"ACCESS\", \"Use resolvable named SELECT sources.\")\n    return sources\n\n\ndef order_alias(column: exp.Column, scope: Scope) -> bool:\n    parent = column.parent\n    if type(parent) is not exp.Ordered or parent.parent is not scope.expression.args.get(\"order\"):\n        return False\n    names = [item.alias_or_name for item in scope.expression.expressions]\n    explicit = [item.alias for item in scope.expression.expressions if type(item) is exp.Alias]\n    return not column.table and column.name in explicit and names.count(column.name) == 1\n\n\ndef authorize_column(column: exp.Column, scope: Scope, sources: dict) -> None:\n    if column.table:\n        if column.table not in sources or column.name not in sources[column.table]:\n            raise Denied(\"COLUMN\", \"Use a known source alias and an authorized column.\")\n        return\n    if order_alias(column, scope):\n        return\n    matches = [alias for alias, columns in sources.items() if column.name in columns]\n    if len(matches) != 1:\n        raise Denied(\"COLUMN\", \"Name an authorized column with an unambiguous source qualifier.\")\n    column.set(\"table\", exp.to_identifier(matches[0], quoted=True))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:54",
      "kind": "block",
      "title": "Inspect every SELECT scope in dependency order",
      "path": "src/sql_validator/scope.py",
      "blockId": "src/sql_validator/scope.py#block10",
      "phase": "04 · Resolve scoped data access",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n\n\ndef check_ctes(tree: exp.Select) -> None:\n    names: set[str] = set()\n    physical = {table.lower() for table in ALLOWED}\n    for cte in tree.find_all(exp.CTE):\n        name = cte.alias\n        if not name or name in names or name in physical:\n            raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")\n        names.add(name)\n\n\ndef output_names(scope: Scope) -> frozenset[str]:\n    names = []\n    for item in scope.expression.expressions:\n        name = item.alias if type(item) is exp.Alias else item.name if type(item) is exp.Column else \"\"\n        if not name or name in names:\n            raise Denied(\"CTE\", \"Give each derived SELECT output a distinct explicit name.\")\n        names.append(name)\n    return frozenset(names)\n\n\ndef source_columns(scope: Scope, schema: dict, outputs: dict, seen_tables: set, physical: set) -> dict:\n    sources = {}\n    for alias, (node, source) in scope.selected_sources.items():\n        if not alias or alias in sources:\n            raise Denied(\"ACCESS\", \"Use distinct explicit names for query sources.\")\n        if type(node) is exp.Table:\n            seen_tables.add(id(node))\n        if type(source) is exp.Table:\n            name = source.name\n            if name not in schema:\n                raise Denied(\"TABLE\", \"Use only tables authorized for this request.\")\n            sources[alias] = schema[name]\n            physical.add(name)\n        elif isinstance(source, Scope) and id(source) in outputs:\n            sources[alias] = outputs[id(source)]\n        else:\n            raise Denied(\"ACCESS\", \"Use resolvable named SELECT sources.\")\n    return sources\n\n\ndef order_alias(column: exp.Column, scope: Scope) -> bool:\n    parent = column.parent\n    if type(parent) is not exp.Ordered or parent.parent is not scope.expression.args.get(\"order\"):\n        return False\n    names = [item.alias_or_name for item in scope.expression.expressions]\n    explicit = [item.alias for item in scope.expression.expressions if type(item) is exp.Alias]\n    return not column.table and column.name in explicit and names.count(column.name) == 1\n\n\ndef authorize_column(column: exp.Column, scope: Scope, sources: dict) -> None:\n    if column.table:\n        if column.table not in sources or column.name not in sources[column.table]:\n            raise Denied(\"COLUMN\", \"Use a known source alias and an authorized column.\")\n        return\n    if order_alias(column, scope):\n        return\n    matches = [alias for alias, columns in sources.items() if column.name in columns]\n    if len(matches) != 1:\n        raise Denied(\"COLUMN\", \"Name an authorized column with an unambiguous source qualifier.\")\n    column.set(\"table\", exp.to_identifier(matches[0], quoted=True))\n\n\ndef authorize_tree(tree: exp.Select, schema: dict) -> tuple[str, ...]:\n    check_ctes(tree)\n    scopes = list(traverse_scope(tree))\n    if {id(s.expression) for s in scopes} != {id(n) for n in tree.find_all(exp.Select)}:\n        raise Denied(\"ACCESS\", \"Use only independently resolvable SELECT scopes.\")\n    outputs: dict = {}\n    seen_tables: set = set()\n    seen_columns: set = set()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Resolve and validate columns in each scope",
      "path": "src/sql_validator/scope.py",
      "blockId": "src/sql_validator/scope.py#block11",
      "phase": "04 · Resolve scoped data access",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n\n\ndef check_ctes(tree: exp.Select) -> None:\n    names: set[str] = set()\n    physical = {table.lower() for table in ALLOWED}\n    for cte in tree.find_all(exp.CTE):\n        name = cte.alias\n        if not name or name in names or name in physical:\n            raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")\n        names.add(name)\n\n\ndef output_names(scope: Scope) -> frozenset[str]:\n    names = []\n    for item in scope.expression.expressions:\n        name = item.alias if type(item) is exp.Alias else item.name if type(item) is exp.Column else \"\"\n        if not name or name in names:\n            raise Denied(\"CTE\", \"Give each derived SELECT output a distinct explicit name.\")\n        names.append(name)\n    return frozenset(names)\n\n\ndef source_columns(scope: Scope, schema: dict, outputs: dict, seen_tables: set, physical: set) -> dict:\n    sources = {}\n    for alias, (node, source) in scope.selected_sources.items():\n        if not alias or alias in sources:\n            raise Denied(\"ACCESS\", \"Use distinct explicit names for query sources.\")\n        if type(node) is exp.Table:\n            seen_tables.add(id(node))\n        if type(source) is exp.Table:\n            name = source.name\n            if name not in schema:\n                raise Denied(\"TABLE\", \"Use only tables authorized for this request.\")\n            sources[alias] = schema[name]\n            physical.add(name)\n        elif isinstance(source, Scope) and id(source) in outputs:\n            sources[alias] = outputs[id(source)]\n        else:\n            raise Denied(\"ACCESS\", \"Use resolvable named SELECT sources.\")\n    return sources\n\n\ndef order_alias(column: exp.Column, scope: Scope) -> bool:\n    parent = column.parent\n    if type(parent) is not exp.Ordered or parent.parent is not scope.expression.args.get(\"order\"):\n        return False\n    names = [item.alias_or_name for item in scope.expression.expressions]\n    explicit = [item.alias for item in scope.expression.expressions if type(item) is exp.Alias]\n    return not column.table and column.name in explicit and names.count(column.name) == 1\n\n\ndef authorize_column(column: exp.Column, scope: Scope, sources: dict) -> None:\n    if column.table:\n        if column.table not in sources or column.name not in sources[column.table]:\n            raise Denied(\"COLUMN\", \"Use a known source alias and an authorized column.\")\n        return\n    if order_alias(column, scope):\n        return\n    matches = [alias for alias, columns in sources.items() if column.name in columns]\n    if len(matches) != 1:\n        raise Denied(\"COLUMN\", \"Name an authorized column with an unambiguous source qualifier.\")\n    column.set(\"table\", exp.to_identifier(matches[0], quoted=True))\n\n\ndef authorize_tree(tree: exp.Select, schema: dict) -> tuple[str, ...]:\n    check_ctes(tree)\n    scopes = list(traverse_scope(tree))\n    if {id(s.expression) for s in scopes} != {id(n) for n in tree.find_all(exp.Select)}:\n        raise Denied(\"ACCESS\", \"Use only independently resolvable SELECT scopes.\")\n    outputs: dict = {}\n    seen_tables: set = set()\n    seen_columns: set = set()\n    physical: set[str] = set()\n    for scope in scopes:\n        sources = source_columns(scope, schema, outputs, seen_tables, physical)\n        for column in scope.find_all(exp.Column):\n            authorize_column(column, scope, sources)\n            seen_columns.add(id(column))\n        if scope.is_cte or scope.is_derived_table:\n            outputs[id(scope)] = output_names(scope)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Prove all table and column nodes were visited",
      "path": "src/sql_validator/scope.py",
      "blockId": "src/sql_validator/scope.py#block12",
      "phase": "04 · Resolve scoped data access",
      "snapshot": "from sqlglot import exp\nfrom sqlglot.optimizer.scope import Scope, traverse_scope\n\nfrom .policy import ALLOWED, Denied\n\n\ndef check_ctes(tree: exp.Select) -> None:\n    names: set[str] = set()\n    physical = {table.lower() for table in ALLOWED}\n    for cte in tree.find_all(exp.CTE):\n        name = cte.alias\n        if not name or name in names or name in physical:\n            raise Denied(\"CTE\", \"Use distinct CTE names that do not shadow approved tables.\")\n        names.add(name)\n\n\ndef output_names(scope: Scope) -> frozenset[str]:\n    names = []\n    for item in scope.expression.expressions:\n        name = item.alias if type(item) is exp.Alias else item.name if type(item) is exp.Column else \"\"\n        if not name or name in names:\n            raise Denied(\"CTE\", \"Give each derived SELECT output a distinct explicit name.\")\n        names.append(name)\n    return frozenset(names)\n\n\ndef source_columns(scope: Scope, schema: dict, outputs: dict, seen_tables: set, physical: set) -> dict:\n    sources = {}\n    for alias, (node, source) in scope.selected_sources.items():\n        if not alias or alias in sources:\n            raise Denied(\"ACCESS\", \"Use distinct explicit names for query sources.\")\n        if type(node) is exp.Table:\n            seen_tables.add(id(node))\n        if type(source) is exp.Table:\n            name = source.name\n            if name not in schema:\n                raise Denied(\"TABLE\", \"Use only tables authorized for this request.\")\n            sources[alias] = schema[name]\n            physical.add(name)\n        elif isinstance(source, Scope) and id(source) in outputs:\n            sources[alias] = outputs[id(source)]\n        else:\n            raise Denied(\"ACCESS\", \"Use resolvable named SELECT sources.\")\n    return sources\n\n\ndef order_alias(column: exp.Column, scope: Scope) -> bool:\n    parent = column.parent\n    if type(parent) is not exp.Ordered or parent.parent is not scope.expression.args.get(\"order\"):\n        return False\n    names = [item.alias_or_name for item in scope.expression.expressions]\n    explicit = [item.alias for item in scope.expression.expressions if type(item) is exp.Alias]\n    return not column.table and column.name in explicit and names.count(column.name) == 1\n\n\ndef authorize_column(column: exp.Column, scope: Scope, sources: dict) -> None:\n    if column.table:\n        if column.table not in sources or column.name not in sources[column.table]:\n            raise Denied(\"COLUMN\", \"Use a known source alias and an authorized column.\")\n        return\n    if order_alias(column, scope):\n        return\n    matches = [alias for alias, columns in sources.items() if column.name in columns]\n    if len(matches) != 1:\n        raise Denied(\"COLUMN\", \"Name an authorized column with an unambiguous source qualifier.\")\n    column.set(\"table\", exp.to_identifier(matches[0], quoted=True))\n\n\ndef authorize_tree(tree: exp.Select, schema: dict) -> tuple[str, ...]:\n    check_ctes(tree)\n    scopes = list(traverse_scope(tree))\n    if {id(s.expression) for s in scopes} != {id(n) for n in tree.find_all(exp.Select)}:\n        raise Denied(\"ACCESS\", \"Use only independently resolvable SELECT scopes.\")\n    outputs: dict = {}\n    seen_tables: set = set()\n    seen_columns: set = set()\n    physical: set[str] = set()\n    for scope in scopes:\n        sources = source_columns(scope, schema, outputs, seen_tables, physical)\n        for column in scope.find_all(exp.Column):\n            authorize_column(column, scope, sources)\n            seen_columns.add(id(column))\n        if scope.is_cte or scope.is_derived_table:\n            outputs[id(scope)] = output_names(scope)\n    if seen_tables != {id(n) for n in tree.find_all(exp.Table)}:\n        raise Denied(\"ACCESS\", \"Every table reference must resolve to an approved source.\")\n    if seen_columns != {id(n) for n in tree.find_all(exp.Column)}:\n        raise Denied(\"ACCESS\", \"Every column reference must resolve in its SELECT scope.\")\n    return tuple(sorted(physical))\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/sql_validator/validator.py",
      "kind": "file",
      "title": "Create the public validator orchestration",
      "path": "src/sql_validator/validator.py",
      "blockId": null,
      "phase": "05 · Enforce limit and integrate CLI",
      "snapshot": "",
      "command": "touch src/sql_validator/validator.py",
      "output": "Expected: empty src/sql_validator/validator.py created."
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Import the previous draft and session contracts",
      "path": "src/sql_validator/validator.py",
      "blockId": "src/sql_validator/validator.py#block1",
      "phase": "05 · Enforce limit and integrate CLI",
      "snapshot": "from sqlglot import exp, ErrorLevel\nfrom sqlglot.errors import SqlglotError\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import SQLDraft\nfrom sql_clarify.state import Session\n\nfrom .ast import parse_one, guard_tree, integer_bound\nfrom .scope import authorize_tree\nfrom .policy import ALLOWED, Denied, MAX_LIMIT, allowed_schema\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Define reusable denied results and inspection",
      "path": "src/sql_validator/validator.py",
      "blockId": "src/sql_validator/validator.py#block2",
      "phase": "05 · Enforce limit and integrate CLI",
      "snapshot": "from sqlglot import exp, ErrorLevel\nfrom sqlglot.errors import SqlglotError\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import SQLDraft\nfrom sql_clarify.state import Session\n\nfrom .ast import parse_one, guard_tree, integer_bound\nfrom .scope import authorize_tree\nfrom .policy import ALLOWED, Denied, MAX_LIMIT, allowed_schema\n\nfrom .contract import Validation\n\n\ndef rejected(code: str, message: str) -> Validation:\n    return Validation(False, code, message, None)\n\n\ndef inspect(sql: str, schema: dict) -> tuple[exp.Select, tuple[str, ...]]:\n    tree = parse_one(sql)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Apply structural and scoped access checks",
      "path": "src/sql_validator/validator.py",
      "blockId": "src/sql_validator/validator.py#block3",
      "phase": "05 · Enforce limit and integrate CLI",
      "snapshot": "from sqlglot import exp, ErrorLevel\nfrom sqlglot.errors import SqlglotError\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import SQLDraft\nfrom sql_clarify.state import Session\n\nfrom .ast import parse_one, guard_tree, integer_bound\nfrom .scope import authorize_tree\nfrom .policy import ALLOWED, Denied, MAX_LIMIT, allowed_schema\n\nfrom .contract import Validation\n\n\ndef rejected(code: str, message: str) -> Validation:\n    return Validation(False, code, message, None)\n\n\ndef inspect(sql: str, schema: dict) -> tuple[exp.Select, tuple[str, ...]]:\n    tree = parse_one(sql)\n    guard_tree(tree)\n    for select in tree.find_all(exp.Select):\n        if not select.expressions or (select.args.get(\"joins\") and not select.args.get(\"from_\")):\n            raise Denied(\"SYNTAX\", \"Provide a SELECT projection and named join sources.\")\n        if select.args.get(\"offset\") is not None and select.args.get(\"limit\") is None:\n            raise Denied(\"LIMIT\", \"Use LIMIT with OFFSET.\")\n    tables = authorize_tree(tree, schema)\n    return tree, tables\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Clamp the outer result limit",
      "path": "src/sql_validator/validator.py",
      "blockId": "src/sql_validator/validator.py#block4",
      "phase": "05 · Enforce limit and integrate CLI",
      "snapshot": "from sqlglot import exp, ErrorLevel\nfrom sqlglot.errors import SqlglotError\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import SQLDraft\nfrom sql_clarify.state import Session\n\nfrom .ast import parse_one, guard_tree, integer_bound\nfrom .scope import authorize_tree\nfrom .policy import ALLOWED, Denied, MAX_LIMIT, allowed_schema\n\nfrom .contract import Validation\n\n\ndef rejected(code: str, message: str) -> Validation:\n    return Validation(False, code, message, None)\n\n\ndef inspect(sql: str, schema: dict) -> tuple[exp.Select, tuple[str, ...]]:\n    tree = parse_one(sql)\n    guard_tree(tree)\n    for select in tree.find_all(exp.Select):\n        if not select.expressions or (select.args.get(\"joins\") and not select.args.get(\"from_\")):\n            raise Denied(\"SYNTAX\", \"Provide a SELECT projection and named join sources.\")\n        if select.args.get(\"offset\") is not None and select.args.get(\"limit\") is None:\n            raise Denied(\"LIMIT\", \"Use LIMIT with OFFSET.\")\n    tables = authorize_tree(tree, schema)\n    return tree, tables\n\n\ndef cap_outer(tree: exp.Select) -> int:\n    existing = tree.args.get(\"limit\")\n    limit = MAX_LIMIT if existing is None else min(MAX_LIMIT, integer_bound(existing))\n    tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(limit)))\n    return limit\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Validate the original and emit bounded SQL",
      "path": "src/sql_validator/validator.py",
      "blockId": "src/sql_validator/validator.py#block5",
      "phase": "05 · Enforce limit and integrate CLI",
      "snapshot": "from sqlglot import exp, ErrorLevel\nfrom sqlglot.errors import SqlglotError\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import SQLDraft\nfrom sql_clarify.state import Session\n\nfrom .ast import parse_one, guard_tree, integer_bound\nfrom .scope import authorize_tree\nfrom .policy import ALLOWED, Denied, MAX_LIMIT, allowed_schema\n\nfrom .contract import Validation\n\n\ndef rejected(code: str, message: str) -> Validation:\n    return Validation(False, code, message, None)\n\n\ndef inspect(sql: str, schema: dict) -> tuple[exp.Select, tuple[str, ...]]:\n    tree = parse_one(sql)\n    guard_tree(tree)\n    for select in tree.find_all(exp.Select):\n        if not select.expressions or (select.args.get(\"joins\") and not select.args.get(\"from_\")):\n            raise Denied(\"SYNTAX\", \"Provide a SELECT projection and named join sources.\")\n        if select.args.get(\"offset\") is not None and select.args.get(\"limit\") is None:\n            raise Denied(\"LIMIT\", \"Use LIMIT with OFFSET.\")\n    tables = authorize_tree(tree, schema)\n    return tree, tables\n\n\ndef cap_outer(tree: exp.Select) -> int:\n    existing = tree.args.get(\"limit\")\n    limit = MAX_LIMIT if existing is None else min(MAX_LIMIT, integer_bound(existing))\n    tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(limit)))\n    return limit\n\n\ndef validate_sql(sql: str, selected_tables: tuple[str, ...] | None = None) -> Validation:\n    try:\n        schema = allowed_schema(selected_tables)\n        tree, tables = inspect(sql, schema)\n        limit = cap_outer(tree)\n        rendered = tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Reparse and reauthorize the exact emitted SQL",
      "path": "src/sql_validator/validator.py",
      "blockId": "src/sql_validator/validator.py#block6",
      "phase": "05 · Enforce limit and integrate CLI",
      "snapshot": "from sqlglot import exp, ErrorLevel\nfrom sqlglot.errors import SqlglotError\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import SQLDraft\nfrom sql_clarify.state import Session\n\nfrom .ast import parse_one, guard_tree, integer_bound\nfrom .scope import authorize_tree\nfrom .policy import ALLOWED, Denied, MAX_LIMIT, allowed_schema\n\nfrom .contract import Validation\n\n\ndef rejected(code: str, message: str) -> Validation:\n    return Validation(False, code, message, None)\n\n\ndef inspect(sql: str, schema: dict) -> tuple[exp.Select, tuple[str, ...]]:\n    tree = parse_one(sql)\n    guard_tree(tree)\n    for select in tree.find_all(exp.Select):\n        if not select.expressions or (select.args.get(\"joins\") and not select.args.get(\"from_\")):\n            raise Denied(\"SYNTAX\", \"Provide a SELECT projection and named join sources.\")\n        if select.args.get(\"offset\") is not None and select.args.get(\"limit\") is None:\n            raise Denied(\"LIMIT\", \"Use LIMIT with OFFSET.\")\n    tables = authorize_tree(tree, schema)\n    return tree, tables\n\n\ndef cap_outer(tree: exp.Select) -> int:\n    existing = tree.args.get(\"limit\")\n    limit = MAX_LIMIT if existing is None else min(MAX_LIMIT, integer_bound(existing))\n    tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(limit)))\n    return limit\n\n\ndef validate_sql(sql: str, selected_tables: tuple[str, ...] | None = None) -> Validation:\n    try:\n        schema = allowed_schema(selected_tables)\n        tree, tables = inspect(sql, schema)\n        limit = cap_outer(tree)\n        rendered = tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE)\n        final_tree, final_tables = inspect(rendered, schema)\n        final_limit = final_tree.args.get(\"limit\")\n        if final_limit is None or not 0 <= limit <= MAX_LIMIT or integer_bound(final_limit) != limit or final_tables != tables:\n            raise Denied(\"REWRITE\", \"The bounded SQL could not be revalidated.\")\n        if final_tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE) != rendered:\n            raise Denied(\"REWRITE\", \"The bounded SQL did not round-trip safely.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:64",
      "kind": "block",
      "title": "Return approval only after all checks",
      "path": "src/sql_validator/validator.py",
      "blockId": "src/sql_validator/validator.py#block7",
      "phase": "05 · Enforce limit and integrate CLI",
      "snapshot": "from sqlglot import exp, ErrorLevel\nfrom sqlglot.errors import SqlglotError\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import SQLDraft\nfrom sql_clarify.state import Session\n\nfrom .ast import parse_one, guard_tree, integer_bound\nfrom .scope import authorize_tree\nfrom .policy import ALLOWED, Denied, MAX_LIMIT, allowed_schema\n\nfrom .contract import Validation\n\n\ndef rejected(code: str, message: str) -> Validation:\n    return Validation(False, code, message, None)\n\n\ndef inspect(sql: str, schema: dict) -> tuple[exp.Select, tuple[str, ...]]:\n    tree = parse_one(sql)\n    guard_tree(tree)\n    for select in tree.find_all(exp.Select):\n        if not select.expressions or (select.args.get(\"joins\") and not select.args.get(\"from_\")):\n            raise Denied(\"SYNTAX\", \"Provide a SELECT projection and named join sources.\")\n        if select.args.get(\"offset\") is not None and select.args.get(\"limit\") is None:\n            raise Denied(\"LIMIT\", \"Use LIMIT with OFFSET.\")\n    tables = authorize_tree(tree, schema)\n    return tree, tables\n\n\ndef cap_outer(tree: exp.Select) -> int:\n    existing = tree.args.get(\"limit\")\n    limit = MAX_LIMIT if existing is None else min(MAX_LIMIT, integer_bound(existing))\n    tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(limit)))\n    return limit\n\n\ndef validate_sql(sql: str, selected_tables: tuple[str, ...] | None = None) -> Validation:\n    try:\n        schema = allowed_schema(selected_tables)\n        tree, tables = inspect(sql, schema)\n        limit = cap_outer(tree)\n        rendered = tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE)\n        final_tree, final_tables = inspect(rendered, schema)\n        final_limit = final_tree.args.get(\"limit\")\n        if final_limit is None or not 0 <= limit <= MAX_LIMIT or integer_bound(final_limit) != limit or final_tables != tables:\n            raise Denied(\"REWRITE\", \"The bounded SQL could not be revalidated.\")\n        if final_tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE) != rendered:\n            raise Denied(\"REWRITE\", \"The bounded SQL did not round-trip safely.\")\n        canonical = {name.lower(): name for name in ALLOWED}\n        return Validation(True, \"OK\", \"Authorized bounded SELECT; not executed.\", rendered,\n                          tuple(sorted(canonical[t] for t in tables)), limit)\n    except Denied as exc:\n        return rejected(exc.code, str(exc))\n    except (SqlglotError, ValueError, RecursionError, TypeError, AttributeError, KeyError, IndexError):\n        return rejected(\"SYNTAX\", \"Simplify the SQL to supported, resolvable SQLite SELECT syntax.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Require completed generation and trusted selection",
      "path": "src/sql_validator/validator.py",
      "blockId": "src/sql_validator/validator.py#block8",
      "phase": "05 · Enforce limit and integrate CLI",
      "snapshot": "from sqlglot import exp, ErrorLevel\nfrom sqlglot.errors import SqlglotError\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import SQLDraft\nfrom sql_clarify.state import Session\n\nfrom .ast import parse_one, guard_tree, integer_bound\nfrom .scope import authorize_tree\nfrom .policy import ALLOWED, Denied, MAX_LIMIT, allowed_schema\n\nfrom .contract import Validation\n\n\ndef rejected(code: str, message: str) -> Validation:\n    return Validation(False, code, message, None)\n\n\ndef inspect(sql: str, schema: dict) -> tuple[exp.Select, tuple[str, ...]]:\n    tree = parse_one(sql)\n    guard_tree(tree)\n    for select in tree.find_all(exp.Select):\n        if not select.expressions or (select.args.get(\"joins\") and not select.args.get(\"from_\")):\n            raise Denied(\"SYNTAX\", \"Provide a SELECT projection and named join sources.\")\n        if select.args.get(\"offset\") is not None and select.args.get(\"limit\") is None:\n            raise Denied(\"LIMIT\", \"Use LIMIT with OFFSET.\")\n    tables = authorize_tree(tree, schema)\n    return tree, tables\n\n\ndef cap_outer(tree: exp.Select) -> int:\n    existing = tree.args.get(\"limit\")\n    limit = MAX_LIMIT if existing is None else min(MAX_LIMIT, integer_bound(existing))\n    tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(limit)))\n    return limit\n\n\ndef validate_sql(sql: str, selected_tables: tuple[str, ...] | None = None) -> Validation:\n    try:\n        schema = allowed_schema(selected_tables)\n        tree, tables = inspect(sql, schema)\n        limit = cap_outer(tree)\n        rendered = tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE)\n        final_tree, final_tables = inspect(rendered, schema)\n        final_limit = final_tree.args.get(\"limit\")\n        if final_limit is None or not 0 <= limit <= MAX_LIMIT or integer_bound(final_limit) != limit or final_tables != tables:\n            raise Denied(\"REWRITE\", \"The bounded SQL could not be revalidated.\")\n        if final_tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE) != rendered:\n            raise Denied(\"REWRITE\", \"The bounded SQL did not round-trip safely.\")\n        canonical = {name.lower(): name for name in ALLOWED}\n        return Validation(True, \"OK\", \"Authorized bounded SELECT; not executed.\", rendered,\n                          tuple(sorted(canonical[t] for t in tables)), limit)\n    except Denied as exc:\n        return rejected(exc.code, str(exc))\n    except (SqlglotError, ValueError, RecursionError, TypeError, AttributeError, KeyError, IndexError):\n        return rejected(\"SYNTAX\", \"Simplify the SQL to supported, resolvable SQLite SELECT syntax.\")\n\n\ndef validate_generation(generation: Generation, selected_tables: tuple[str, ...]) -> Validation:\n    if type(generation) is not Generation or generation.status != \"draft\":\n        return rejected(\"PENDING\", \"Resolve clarification before validating a completed draft.\")\n    if type(generation.draft) is not SQLDraft or generation.draft.needs_clarification or generation.draft.sql is None:\n        return rejected(\"PENDING\", \"Resolve clarification before validating a completed draft.\")\n    try:\n        expected = allowed_schema(selected_tables)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Check provenance against an explicit trusted selection",
      "path": "src/sql_validator/validator.py",
      "blockId": "src/sql_validator/validator.py#block9",
      "phase": "05 · Enforce limit and integrate CLI",
      "snapshot": "from sqlglot import exp, ErrorLevel\nfrom sqlglot.errors import SqlglotError\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import SQLDraft\nfrom sql_clarify.state import Session\n\nfrom .ast import parse_one, guard_tree, integer_bound\nfrom .scope import authorize_tree\nfrom .policy import ALLOWED, Denied, MAX_LIMIT, allowed_schema\n\nfrom .contract import Validation\n\n\ndef rejected(code: str, message: str) -> Validation:\n    return Validation(False, code, message, None)\n\n\ndef inspect(sql: str, schema: dict) -> tuple[exp.Select, tuple[str, ...]]:\n    tree = parse_one(sql)\n    guard_tree(tree)\n    for select in tree.find_all(exp.Select):\n        if not select.expressions or (select.args.get(\"joins\") and not select.args.get(\"from_\")):\n            raise Denied(\"SYNTAX\", \"Provide a SELECT projection and named join sources.\")\n        if select.args.get(\"offset\") is not None and select.args.get(\"limit\") is None:\n            raise Denied(\"LIMIT\", \"Use LIMIT with OFFSET.\")\n    tables = authorize_tree(tree, schema)\n    return tree, tables\n\n\ndef cap_outer(tree: exp.Select) -> int:\n    existing = tree.args.get(\"limit\")\n    limit = MAX_LIMIT if existing is None else min(MAX_LIMIT, integer_bound(existing))\n    tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(limit)))\n    return limit\n\n\ndef validate_sql(sql: str, selected_tables: tuple[str, ...] | None = None) -> Validation:\n    try:\n        schema = allowed_schema(selected_tables)\n        tree, tables = inspect(sql, schema)\n        limit = cap_outer(tree)\n        rendered = tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE)\n        final_tree, final_tables = inspect(rendered, schema)\n        final_limit = final_tree.args.get(\"limit\")\n        if final_limit is None or not 0 <= limit <= MAX_LIMIT or integer_bound(final_limit) != limit or final_tables != tables:\n            raise Denied(\"REWRITE\", \"The bounded SQL could not be revalidated.\")\n        if final_tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE) != rendered:\n            raise Denied(\"REWRITE\", \"The bounded SQL did not round-trip safely.\")\n        canonical = {name.lower(): name for name in ALLOWED}\n        return Validation(True, \"OK\", \"Authorized bounded SELECT; not executed.\", rendered,\n                          tuple(sorted(canonical[t] for t in tables)), limit)\n    except Denied as exc:\n        return rejected(exc.code, str(exc))\n    except (SqlglotError, ValueError, RecursionError, TypeError, AttributeError, KeyError, IndexError):\n        return rejected(\"SYNTAX\", \"Simplify the SQL to supported, resolvable SQLite SELECT syntax.\")\n\n\ndef validate_generation(generation: Generation, selected_tables: tuple[str, ...]) -> Validation:\n    if type(generation) is not Generation or generation.status != \"draft\":\n        return rejected(\"PENDING\", \"Resolve clarification before validating a completed draft.\")\n    if type(generation.draft) is not SQLDraft or generation.draft.needs_clarification or generation.draft.sql is None:\n        return rejected(\"PENDING\", \"Resolve clarification before validating a completed draft.\")\n    try:\n        expected = allowed_schema(selected_tables)\n        if selected_tables is None or not isinstance(generation.selected_tables, tuple) or allowed_schema(generation.selected_tables) != expected:\n            return rejected(\"POLICY\", \"Use the trusted schema selection for this draft.\")\n    except Denied as exc:\n        return rejected(exc.code, str(exc))\n    return validate_sql(generation.draft.sql, selected_tables)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Validate only completed clarification sessions",
      "path": "src/sql_validator/validator.py",
      "blockId": "src/sql_validator/validator.py#block10",
      "phase": "05 · Enforce limit and integrate CLI",
      "snapshot": "from sqlglot import exp, ErrorLevel\nfrom sqlglot.errors import SqlglotError\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import SQLDraft\nfrom sql_clarify.state import Session\n\nfrom .ast import parse_one, guard_tree, integer_bound\nfrom .scope import authorize_tree\nfrom .policy import ALLOWED, Denied, MAX_LIMIT, allowed_schema\n\nfrom .contract import Validation\n\n\ndef rejected(code: str, message: str) -> Validation:\n    return Validation(False, code, message, None)\n\n\ndef inspect(sql: str, schema: dict) -> tuple[exp.Select, tuple[str, ...]]:\n    tree = parse_one(sql)\n    guard_tree(tree)\n    for select in tree.find_all(exp.Select):\n        if not select.expressions or (select.args.get(\"joins\") and not select.args.get(\"from_\")):\n            raise Denied(\"SYNTAX\", \"Provide a SELECT projection and named join sources.\")\n        if select.args.get(\"offset\") is not None and select.args.get(\"limit\") is None:\n            raise Denied(\"LIMIT\", \"Use LIMIT with OFFSET.\")\n    tables = authorize_tree(tree, schema)\n    return tree, tables\n\n\ndef cap_outer(tree: exp.Select) -> int:\n    existing = tree.args.get(\"limit\")\n    limit = MAX_LIMIT if existing is None else min(MAX_LIMIT, integer_bound(existing))\n    tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(limit)))\n    return limit\n\n\ndef validate_sql(sql: str, selected_tables: tuple[str, ...] | None = None) -> Validation:\n    try:\n        schema = allowed_schema(selected_tables)\n        tree, tables = inspect(sql, schema)\n        limit = cap_outer(tree)\n        rendered = tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE)\n        final_tree, final_tables = inspect(rendered, schema)\n        final_limit = final_tree.args.get(\"limit\")\n        if final_limit is None or not 0 <= limit <= MAX_LIMIT or integer_bound(final_limit) != limit or final_tables != tables:\n            raise Denied(\"REWRITE\", \"The bounded SQL could not be revalidated.\")\n        if final_tree.sql(dialect=\"sqlite\", unsupported_level=ErrorLevel.RAISE) != rendered:\n            raise Denied(\"REWRITE\", \"The bounded SQL did not round-trip safely.\")\n        canonical = {name.lower(): name for name in ALLOWED}\n        return Validation(True, \"OK\", \"Authorized bounded SELECT; not executed.\", rendered,\n                          tuple(sorted(canonical[t] for t in tables)), limit)\n    except Denied as exc:\n        return rejected(exc.code, str(exc))\n    except (SqlglotError, ValueError, RecursionError, TypeError, AttributeError, KeyError, IndexError):\n        return rejected(\"SYNTAX\", \"Simplify the SQL to supported, resolvable SQLite SELECT syntax.\")\n\n\ndef validate_generation(generation: Generation, selected_tables: tuple[str, ...]) -> Validation:\n    if type(generation) is not Generation or generation.status != \"draft\":\n        return rejected(\"PENDING\", \"Resolve clarification before validating a completed draft.\")\n    if type(generation.draft) is not SQLDraft or generation.draft.needs_clarification or generation.draft.sql is None:\n        return rejected(\"PENDING\", \"Resolve clarification before validating a completed draft.\")\n    try:\n        expected = allowed_schema(selected_tables)\n        if selected_tables is None or not isinstance(generation.selected_tables, tuple) or allowed_schema(generation.selected_tables) != expected:\n            return rejected(\"POLICY\", \"Use the trusted schema selection for this draft.\")\n    except Denied as exc:\n        return rejected(exc.code, str(exc))\n    return validate_sql(generation.draft.sql, selected_tables)\n\n\ndef validate_session(session: Session, selected_tables: tuple[str, ...]) -> Validation:\n    if type(session) is not Session or session.status != \"draft\" or session.generation is None:\n        return rejected(\"PENDING\", \"Resolve the pending question before SQL validation.\")\n    return validate_generation(session.generation, selected_tables)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/sql_validator/cli.py",
      "kind": "file",
      "title": "Create the installed CLI",
      "path": "src/sql_validator/cli.py",
      "blockId": null,
      "phase": "05 · Enforce limit and integrate CLI",
      "snapshot": "",
      "command": "touch src/sql_validator/cli.py",
      "output": "Expected: empty src/sql_validator/cli.py created."
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Import CLI parsing and JSON output",
      "path": "src/sql_validator/cli.py",
      "blockId": "src/sql_validator/cli.py#block1",
      "phase": "05 · Enforce limit and integrate CLI",
      "snapshot": "import argparse\nimport json\n\nfrom .validator import validate_sql\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Read one SQL query and optional selection",
      "path": "src/sql_validator/cli.py",
      "blockId": "src/sql_validator/cli.py#block2",
      "phase": "05 · Enforce limit and integrate CLI",
      "snapshot": "import argparse\nimport json\n\nfrom .validator import validate_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate one bounded SQLite SELECT without execution.\")\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\", help=\"Narrow the trusted allowed table selection.\")\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "block",
      "title": "Print the decision and return a meaningful exit code",
      "path": "src/sql_validator/cli.py",
      "blockId": "src/sql_validator/cli.py#block3",
      "phase": "05 · Enforce limit and integrate CLI",
      "snapshot": "import argparse\nimport json\n\nfrom .validator import validate_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate one bounded SQLite SELECT without execution.\")\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\", help=\"Narrow the trusted allowed table selection.\")\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = validate_sql(args.sql, selected)\n    print(json.dumps(result.to_dict(), indent=2))\n    return 0 if result.allowed else 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:tests/test_validator.py",
      "kind": "file",
      "title": "Create executable validation regression tests",
      "path": "tests/test_validator.py",
      "blockId": null,
      "phase": "06 · Verify validator boundaries",
      "snapshot": "",
      "command": "touch tests/test_validator.py",
      "output": "Expected: empty tests/test_validator.py created."
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Import the actual validator and test tools",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block1",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
      "kind": "block",
      "title": "Import genuine upstream application packages",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block2",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:75",
      "kind": "block",
      "title": "Define simple approved SELECT cases",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block3",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "block",
      "title": "Define valid joins and CTEs",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block4",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:77",
      "kind": "block",
      "title": "Define aggregate and literal boundary examples",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block5",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:78",
      "kind": "block",
      "title": "List mutation and multi-statement denials",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block6",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:79",
      "kind": "block",
      "title": "List external access and unsafe function denials",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block7",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:80",
      "kind": "block",
      "title": "List unauthorized table and column denials",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block8",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:81",
      "kind": "block",
      "title": "List nested and ambiguous reference denials",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block9",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:82",
      "kind": "block",
      "title": "List unsupported CTE and query structures",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block10",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:83",
      "kind": "block",
      "title": "List malformed, wildcard and bound denials",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block11",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:84",
      "kind": "block",
      "title": "Add missing, oversized and unsupported parameters",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block12",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:85",
      "kind": "block",
      "title": "Test implicit joins and restricted nested expressions",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block13",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:86",
      "kind": "block",
      "title": "Run all approved cases through both parser passes",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block14",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:87",
      "kind": "block",
      "title": "Require every prohibited case to fail closed",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block15",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:88",
      "kind": "block",
      "title": "Exercise explicit per-request table narrowing",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block16",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:89",
      "kind": "block",
      "title": "Inspect emitted source qualification and table provenance",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block17",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:90",
      "kind": "block",
      "title": "Prove denials do not disclose submitted text",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block18",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n\n\ndef test_sanitized(caplog):\n    marker = \"sensitive_private_marker\"\n    for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",\n                f\"SELECT ({marker}\"):\n        result = validate_sql(sql)\n        assert not result.allowed and marker not in str(result.to_dict())\n    assert marker not in caplog.text\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:91",
      "kind": "block",
      "title": "Test input and AST complexity bounds",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block19",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n\n\ndef test_sanitized(caplog):\n    marker = \"sensitive_private_marker\"\n    for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",\n                f\"SELECT ({marker}\"):\n        result = validate_sql(sql)\n        assert not result.allowed and marker not in str(result.to_dict())\n    assert marker not in caplog.text\n\n\ndef test_complexity():\n    assert validate_sql(\"SELECT '\" + \"x\" * 9000 + \"'\").code == \"INPUT\"\n    deep = \"SELECT \" + \"(\" * 55 + \"1\" + \")\" * 55\n    result = validate_sql(deep)\n    assert not result.allowed and result.code in {\"COMPLEXITY\", \"SYNTAX\"}\n    assert validate_sql(\"SELECT 1\\x00\").code == \"INPUT\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:92",
      "kind": "block",
      "title": "Inject a deliberately unsafe rewrite to prove revalidation",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block20",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n\n\ndef test_sanitized(caplog):\n    marker = \"sensitive_private_marker\"\n    for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",\n                f\"SELECT ({marker}\"):\n        result = validate_sql(sql)\n        assert not result.allowed and marker not in str(result.to_dict())\n    assert marker not in caplog.text\n\n\ndef test_complexity():\n    assert validate_sql(\"SELECT '\" + \"x\" * 9000 + \"'\").code == \"INPUT\"\n    deep = \"SELECT \" + \"(\" * 55 + \"1\" + \")\" * 55\n    result = validate_sql(deep)\n    assert not result.allowed and result.code in {\"COMPLEXITY\", \"SYNTAX\"}\n    assert validate_sql(\"SELECT 1\\x00\").code == \"INPUT\"\n\n\ndef test_rewrite_rechecked(monkeypatch):\n    def bad_rewrite(tree):\n        tree.set(\"expressions\", [exp.column(\"Email\", table=\"Customer\")])\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(200)))\n        return 200\n    monkeypatch.setattr(validator, \"cap_outer\", bad_rewrite)\n    result = validate_sql(\"SELECT Country FROM Customer\")\n    assert result.code == \"COLUMN\" and not result.allowed and result.sql is None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:93",
      "kind": "block",
      "title": "Reject an inconsistent reported limit",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block21",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n\n\ndef test_sanitized(caplog):\n    marker = \"sensitive_private_marker\"\n    for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",\n                f\"SELECT ({marker}\"):\n        result = validate_sql(sql)\n        assert not result.allowed and marker not in str(result.to_dict())\n    assert marker not in caplog.text\n\n\ndef test_complexity():\n    assert validate_sql(\"SELECT '\" + \"x\" * 9000 + \"'\").code == \"INPUT\"\n    deep = \"SELECT \" + \"(\" * 55 + \"1\" + \")\" * 55\n    result = validate_sql(deep)\n    assert not result.allowed and result.code in {\"COMPLEXITY\", \"SYNTAX\"}\n    assert validate_sql(\"SELECT 1\\x00\").code == \"INPUT\"\n\n\ndef test_rewrite_rechecked(monkeypatch):\n    def bad_rewrite(tree):\n        tree.set(\"expressions\", [exp.column(\"Email\", table=\"Customer\")])\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(200)))\n        return 200\n    monkeypatch.setattr(validator, \"cap_outer\", bad_rewrite)\n    result = validate_sql(\"SELECT Country FROM Customer\")\n    assert result.code == \"COLUMN\" and not result.allowed and result.sql is None\n\n\ndef test_rewrite_cap_rechecked(monkeypatch):\n    def wrong_limit(tree):\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(999)))\n        return 999\n    monkeypatch.setattr(validator, \"cap_outer\", wrong_limit)\n    assert validate_sql(\"SELECT Country FROM Customer\").code == \"REWRITE\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:94",
      "kind": "block",
      "title": "Prove the validator needs no database connection",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block22",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n\n\ndef test_sanitized(caplog):\n    marker = \"sensitive_private_marker\"\n    for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",\n                f\"SELECT ({marker}\"):\n        result = validate_sql(sql)\n        assert not result.allowed and marker not in str(result.to_dict())\n    assert marker not in caplog.text\n\n\ndef test_complexity():\n    assert validate_sql(\"SELECT '\" + \"x\" * 9000 + \"'\").code == \"INPUT\"\n    deep = \"SELECT \" + \"(\" * 55 + \"1\" + \")\" * 55\n    result = validate_sql(deep)\n    assert not result.allowed and result.code in {\"COMPLEXITY\", \"SYNTAX\"}\n    assert validate_sql(\"SELECT 1\\x00\").code == \"INPUT\"\n\n\ndef test_rewrite_rechecked(monkeypatch):\n    def bad_rewrite(tree):\n        tree.set(\"expressions\", [exp.column(\"Email\", table=\"Customer\")])\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(200)))\n        return 200\n    monkeypatch.setattr(validator, \"cap_outer\", bad_rewrite)\n    result = validate_sql(\"SELECT Country FROM Customer\")\n    assert result.code == \"COLUMN\" and not result.allowed and result.sql is None\n\n\ndef test_rewrite_cap_rechecked(monkeypatch):\n    def wrong_limit(tree):\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(999)))\n        return 999\n    monkeypatch.setattr(validator, \"cap_outer\", wrong_limit)\n    assert validate_sql(\"SELECT Country FROM Customer\").code == \"REWRITE\"\n\n\ndef test_no_execution(monkeypatch):\n    def fail_connect(*args, **kwargs):\n        pytest.fail(\"The validator accessed a database connection.\")\n    monkeypatch.setattr(sqlite3, \"connect\", fail_connect)\n    assert validate_sql(\"SELECT CustomerId FROM Customer\").allowed\n    assert not validate_sql(\"SELECT Email FROM Customer\").allowed\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:95",
      "kind": "block",
      "title": "Initialize the actual upstream dataset for integration",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block23",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n\n\ndef test_sanitized(caplog):\n    marker = \"sensitive_private_marker\"\n    for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",\n                f\"SELECT ({marker}\"):\n        result = validate_sql(sql)\n        assert not result.allowed and marker not in str(result.to_dict())\n    assert marker not in caplog.text\n\n\ndef test_complexity():\n    assert validate_sql(\"SELECT '\" + \"x\" * 9000 + \"'\").code == \"INPUT\"\n    deep = \"SELECT \" + \"(\" * 55 + \"1\" + \")\" * 55\n    result = validate_sql(deep)\n    assert not result.allowed and result.code in {\"COMPLEXITY\", \"SYNTAX\"}\n    assert validate_sql(\"SELECT 1\\x00\").code == \"INPUT\"\n\n\ndef test_rewrite_rechecked(monkeypatch):\n    def bad_rewrite(tree):\n        tree.set(\"expressions\", [exp.column(\"Email\", table=\"Customer\")])\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(200)))\n        return 200\n    monkeypatch.setattr(validator, \"cap_outer\", bad_rewrite)\n    result = validate_sql(\"SELECT Country FROM Customer\")\n    assert result.code == \"COLUMN\" and not result.allowed and result.sql is None\n\n\ndef test_rewrite_cap_rechecked(monkeypatch):\n    def wrong_limit(tree):\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(999)))\n        return 999\n    monkeypatch.setattr(validator, \"cap_outer\", wrong_limit)\n    assert validate_sql(\"SELECT Country FROM Customer\").code == \"REWRITE\"\n\n\ndef test_no_execution(monkeypatch):\n    def fail_connect(*args, **kwargs):\n        pytest.fail(\"The validator accessed a database connection.\")\n    monkeypatch.setattr(sqlite3, \"connect\", fail_connect)\n    assert validate_sql(\"SELECT CustomerId FROM Customer\").allowed\n    assert not validate_sql(\"SELECT Email FROM Customer\").allowed\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:96",
      "kind": "block",
      "title": "Validate all ten real prior generator drafts",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block24",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n\n\ndef test_sanitized(caplog):\n    marker = \"sensitive_private_marker\"\n    for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",\n                f\"SELECT ({marker}\"):\n        result = validate_sql(sql)\n        assert not result.allowed and marker not in str(result.to_dict())\n    assert marker not in caplog.text\n\n\ndef test_complexity():\n    assert validate_sql(\"SELECT '\" + \"x\" * 9000 + \"'\").code == \"INPUT\"\n    deep = \"SELECT \" + \"(\" * 55 + \"1\" + \")\" * 55\n    result = validate_sql(deep)\n    assert not result.allowed and result.code in {\"COMPLEXITY\", \"SYNTAX\"}\n    assert validate_sql(\"SELECT 1\\x00\").code == \"INPUT\"\n\n\ndef test_rewrite_rechecked(monkeypatch):\n    def bad_rewrite(tree):\n        tree.set(\"expressions\", [exp.column(\"Email\", table=\"Customer\")])\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(200)))\n        return 200\n    monkeypatch.setattr(validator, \"cap_outer\", bad_rewrite)\n    result = validate_sql(\"SELECT Country FROM Customer\")\n    assert result.code == \"COLUMN\" and not result.allowed and result.sql is None\n\n\ndef test_rewrite_cap_rechecked(monkeypatch):\n    def wrong_limit(tree):\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(999)))\n        return 999\n    monkeypatch.setattr(validator, \"cap_outer\", wrong_limit)\n    assert validate_sql(\"SELECT Country FROM Customer\").code == \"REWRITE\"\n\n\ndef test_no_execution(monkeypatch):\n    def fail_connect(*args, **kwargs):\n        pytest.fail(\"The validator accessed a database connection.\")\n    monkeypatch.setattr(sqlite3, \"connect\", fail_connect)\n    assert validate_sql(\"SELECT CustomerId FROM Customer\").allowed\n    assert not validate_sql(\"SELECT Email FROM Customer\").allowed\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\n@pytest.mark.parametrize(\"key\", sorted(CASES))\ndef test_real_generation(db, key):\n    question = CASES[key][0]\n    result = generate(db, question, FixtureClient())\n    trusted = tuple(build_context(db, question)[\"selected_tables\"])\n    decision = validate_generation(result, trusted)\n    assert decision.allowed and set(decision.tables) <= set(trusted)\n    assert decision.limit <= 200\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:97",
      "kind": "block",
      "title": "Validate all explicit prior clarification choices",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block25",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n\n\ndef test_sanitized(caplog):\n    marker = \"sensitive_private_marker\"\n    for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",\n                f\"SELECT ({marker}\"):\n        result = validate_sql(sql)\n        assert not result.allowed and marker not in str(result.to_dict())\n    assert marker not in caplog.text\n\n\ndef test_complexity():\n    assert validate_sql(\"SELECT '\" + \"x\" * 9000 + \"'\").code == \"INPUT\"\n    deep = \"SELECT \" + \"(\" * 55 + \"1\" + \")\" * 55\n    result = validate_sql(deep)\n    assert not result.allowed and result.code in {\"COMPLEXITY\", \"SYNTAX\"}\n    assert validate_sql(\"SELECT 1\\x00\").code == \"INPUT\"\n\n\ndef test_rewrite_rechecked(monkeypatch):\n    def bad_rewrite(tree):\n        tree.set(\"expressions\", [exp.column(\"Email\", table=\"Customer\")])\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(200)))\n        return 200\n    monkeypatch.setattr(validator, \"cap_outer\", bad_rewrite)\n    result = validate_sql(\"SELECT Country FROM Customer\")\n    assert result.code == \"COLUMN\" and not result.allowed and result.sql is None\n\n\ndef test_rewrite_cap_rechecked(monkeypatch):\n    def wrong_limit(tree):\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(999)))\n        return 999\n    monkeypatch.setattr(validator, \"cap_outer\", wrong_limit)\n    assert validate_sql(\"SELECT Country FROM Customer\").code == \"REWRITE\"\n\n\ndef test_no_execution(monkeypatch):\n    def fail_connect(*args, **kwargs):\n        pytest.fail(\"The validator accessed a database connection.\")\n    monkeypatch.setattr(sqlite3, \"connect\", fail_connect)\n    assert validate_sql(\"SELECT CustomerId FROM Customer\").allowed\n    assert not validate_sql(\"SELECT Email FROM Customer\").allowed\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\n@pytest.mark.parametrize(\"key\", sorted(CASES))\ndef test_real_generation(db, key):\n    question = CASES[key][0]\n    result = generate(db, question, FixtureClient())\n    trusted = tuple(build_context(db, question)[\"selected_tables\"])\n    decision = validate_generation(result, trusted)\n    assert decision.allowed and set(decision.tables) <= set(trusted)\n    assert decision.limit <= 200\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_real_session(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    assert validate_session(pending, ()).code == \"PENDING\"\n    session = resume(db, pending, option.id, ResolvedFixture())\n    trusted = tuple(build_context(db, session.effective_question)[\"selected_tables\"])\n    result = validate_session(session, trusted)\n    assert result.allowed and set(result.tables) <= set(trusted) and result.limit <= 200\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:98",
      "kind": "block",
      "title": "Verify generated selection cannot widen trusted policy",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block26",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n\n\ndef test_sanitized(caplog):\n    marker = \"sensitive_private_marker\"\n    for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",\n                f\"SELECT ({marker}\"):\n        result = validate_sql(sql)\n        assert not result.allowed and marker not in str(result.to_dict())\n    assert marker not in caplog.text\n\n\ndef test_complexity():\n    assert validate_sql(\"SELECT '\" + \"x\" * 9000 + \"'\").code == \"INPUT\"\n    deep = \"SELECT \" + \"(\" * 55 + \"1\" + \")\" * 55\n    result = validate_sql(deep)\n    assert not result.allowed and result.code in {\"COMPLEXITY\", \"SYNTAX\"}\n    assert validate_sql(\"SELECT 1\\x00\").code == \"INPUT\"\n\n\ndef test_rewrite_rechecked(monkeypatch):\n    def bad_rewrite(tree):\n        tree.set(\"expressions\", [exp.column(\"Email\", table=\"Customer\")])\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(200)))\n        return 200\n    monkeypatch.setattr(validator, \"cap_outer\", bad_rewrite)\n    result = validate_sql(\"SELECT Country FROM Customer\")\n    assert result.code == \"COLUMN\" and not result.allowed and result.sql is None\n\n\ndef test_rewrite_cap_rechecked(monkeypatch):\n    def wrong_limit(tree):\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(999)))\n        return 999\n    monkeypatch.setattr(validator, \"cap_outer\", wrong_limit)\n    assert validate_sql(\"SELECT Country FROM Customer\").code == \"REWRITE\"\n\n\ndef test_no_execution(monkeypatch):\n    def fail_connect(*args, **kwargs):\n        pytest.fail(\"The validator accessed a database connection.\")\n    monkeypatch.setattr(sqlite3, \"connect\", fail_connect)\n    assert validate_sql(\"SELECT CustomerId FROM Customer\").allowed\n    assert not validate_sql(\"SELECT Email FROM Customer\").allowed\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\n@pytest.mark.parametrize(\"key\", sorted(CASES))\ndef test_real_generation(db, key):\n    question = CASES[key][0]\n    result = generate(db, question, FixtureClient())\n    trusted = tuple(build_context(db, question)[\"selected_tables\"])\n    decision = validate_generation(result, trusted)\n    assert decision.allowed and set(decision.tables) <= set(trusted)\n    assert decision.limit <= 200\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_real_session(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    assert validate_session(pending, ()).code == \"PENDING\"\n    session = resume(db, pending, option.id, ResolvedFixture())\n    trusted = tuple(build_context(db, session.effective_question)[\"selected_tables\"])\n    result = validate_session(session, trusted)\n    assert result.allowed and set(result.tables) <= set(trusted) and result.limit <= 200\n\n\ndef test_generation_provenance(db):\n    generation = generate(db, \"Revenue by genre\", FixtureClient())\n    trusted = tuple(build_context(db, \"Revenue by genre\")[\"selected_tables\"])\n    assert validate_generation(generation, (\"Invoice\",)).code == \"POLICY\"\n    forged = replace(generation, selected_tables=(*trusted, \"Customer\"))\n    assert validate_generation(forged, trusted).code == \"POLICY\"\n    pending = generate(db, \"Sales by country\", FixtureClient())\n    assert validate_generation(pending, ()).code == \"PENDING\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:99",
      "kind": "block",
      "title": "Verify integration validation performs no SQLite reads",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block27",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n\n\ndef test_sanitized(caplog):\n    marker = \"sensitive_private_marker\"\n    for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",\n                f\"SELECT ({marker}\"):\n        result = validate_sql(sql)\n        assert not result.allowed and marker not in str(result.to_dict())\n    assert marker not in caplog.text\n\n\ndef test_complexity():\n    assert validate_sql(\"SELECT '\" + \"x\" * 9000 + \"'\").code == \"INPUT\"\n    deep = \"SELECT \" + \"(\" * 55 + \"1\" + \")\" * 55\n    result = validate_sql(deep)\n    assert not result.allowed and result.code in {\"COMPLEXITY\", \"SYNTAX\"}\n    assert validate_sql(\"SELECT 1\\x00\").code == \"INPUT\"\n\n\ndef test_rewrite_rechecked(monkeypatch):\n    def bad_rewrite(tree):\n        tree.set(\"expressions\", [exp.column(\"Email\", table=\"Customer\")])\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(200)))\n        return 200\n    monkeypatch.setattr(validator, \"cap_outer\", bad_rewrite)\n    result = validate_sql(\"SELECT Country FROM Customer\")\n    assert result.code == \"COLUMN\" and not result.allowed and result.sql is None\n\n\ndef test_rewrite_cap_rechecked(monkeypatch):\n    def wrong_limit(tree):\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(999)))\n        return 999\n    monkeypatch.setattr(validator, \"cap_outer\", wrong_limit)\n    assert validate_sql(\"SELECT Country FROM Customer\").code == \"REWRITE\"\n\n\ndef test_no_execution(monkeypatch):\n    def fail_connect(*args, **kwargs):\n        pytest.fail(\"The validator accessed a database connection.\")\n    monkeypatch.setattr(sqlite3, \"connect\", fail_connect)\n    assert validate_sql(\"SELECT CustomerId FROM Customer\").allowed\n    assert not validate_sql(\"SELECT Email FROM Customer\").allowed\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\n@pytest.mark.parametrize(\"key\", sorted(CASES))\ndef test_real_generation(db, key):\n    question = CASES[key][0]\n    result = generate(db, question, FixtureClient())\n    trusted = tuple(build_context(db, question)[\"selected_tables\"])\n    decision = validate_generation(result, trusted)\n    assert decision.allowed and set(decision.tables) <= set(trusted)\n    assert decision.limit <= 200\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_real_session(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    assert validate_session(pending, ()).code == \"PENDING\"\n    session = resume(db, pending, option.id, ResolvedFixture())\n    trusted = tuple(build_context(db, session.effective_question)[\"selected_tables\"])\n    result = validate_session(session, trusted)\n    assert result.allowed and set(result.tables) <= set(trusted) and result.limit <= 200\n\n\ndef test_generation_provenance(db):\n    generation = generate(db, \"Revenue by genre\", FixtureClient())\n    trusted = tuple(build_context(db, \"Revenue by genre\")[\"selected_tables\"])\n    assert validate_generation(generation, (\"Invoice\",)).code == \"POLICY\"\n    forged = replace(generation, selected_tables=(*trusted, \"Customer\"))\n    assert validate_generation(forged, trusted).code == \"POLICY\"\n    pending = generate(db, \"Sales by country\", FixtureClient())\n    assert validate_generation(pending, ()).code == \"PENDING\"\n\n\ndef test_generation_no_database_access(db, monkeypatch):\n    before = db.read_bytes()\n    generation = generate(db, \"Revenue by genre\", FixtureClient())\n    trusted = tuple(build_context(db, \"Revenue by genre\")[\"selected_tables\"])\n    def fail_connect(*args, **kwargs):\n        pytest.fail(\"Validation must not connect to SQLite.\")\n    monkeypatch.setattr(sqlite3, \"connect\", fail_connect)\n    assert validate_generation(generation, trusted).allowed\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:100",
      "kind": "block",
      "title": "Confirm the fixture remains byte-for-byte unchanged",
      "path": "tests/test_validator.py",
      "blockId": "tests/test_validator.py#block28",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import sqlite3\nfrom dataclasses import replace\n\nimport pytest\nimport sqlglot\nfrom sqlglot import exp\n\nimport sql_validator.validator as validator\nfrom sql_validator.validator import validate_sql, validate_generation, validate_session\nfrom chinook_gold.database import initialize\nfrom schema_link.context import build_context\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_draft.generator import generate\nfrom sql_clarify.fixture import ResolvedFixture\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.session import start, resume\n\n\nVALID = [\n    (\"SELECT Country FROM Customer\", 200),\n    (\"SELECT C.COUNTRY FROM CUSTOMER AS C\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 500\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2\", 3),\n    (\"SELECT CustomerId FROM Customer LIMIT 0\", 0),\n    (\"SELECT COUNT(*) AS total FROM Customer\", 200),\n    (\"SELECT Country FROM Customer WHERE Country = 'a;b';\", 200),\n    (\"SELECT c.Country, i.InvoiceId FROM Customer c JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT counts.n FROM counts ORDER BY counts.n LIMIT 800\", 200),\n    (\"WITH a AS (SELECT CustomerId FROM Customer), b AS (SELECT a.CustomerId FROM a) SELECT b.CustomerId FROM b\", 200),\n    (\"SELECT v.Country FROM (SELECT Country FROM Customer LIMIT 25) AS v\", 200),\n    (\"SELECT Country AS label FROM Customer ORDER BY label\", 200),\n    (\"SELECT Country FROM Customer WHERE CustomerId IN (SELECT CustomerId FROM Invoice)\", 200),\n    (\"SELECT SUM(CAST(ROUND(UnitPrice * 100) AS INTEGER) * Quantity) AS cents FROM InvoiceLine\", 200),\n    (\"SELECT date(InvoiceDate, 'start of year', '-1 year') FROM Invoice\", 200),\n    (\"SELECT 1 AS one\", 200),\n    (\"SELECT CustomerId FROM Customer LIMIT 9223372036854775807\", 200),\n    (\"SELECT CAST(CustomerId AS REAL), CAST(CustomerId AS TEXT) FROM Customer\", 200),\n    (\"SELECT c.Country FROM Customer c LEFT JOIN Invoice i ON c.CustomerId=i.CustomerId\", 200),\n    (\"SELECT COALESCE(Country, 'unknown') FROM Customer LIMIT 200 OFFSET 10000\", 200),\n]\n\n\nPROHIBITED = [\n    (\"DELETE FROM Customer\", \"STATEMENT\"),\n    (\"UPDATE Customer SET Country = 'x'\", \"STATEMENT\"),\n    (\"INSERT INTO Customer(CustomerId) VALUES(1)\", \"STATEMENT\"),\n    (\"DROP TABLE Customer\", \"STATEMENT\"),\n    (\"CREATE TABLE example(id INTEGER)\", \"STATEMENT\"),\n    (\"SELECT Country FROM Customer; DELETE FROM Customer\", \"STATEMENT\"),\n    (\"PRAGMA table_info(Customer)\", None),\n    (\"ATTACH DATABASE 'private.db' AS extra\", None),\n    (\"DETACH DATABASE extra\", None),\n    (\"SELECT load_extension('private.so')\", None),\n    (\"SELECT readfile('private.txt')\", None),\n    (\"SELECT writefile('private.txt', 'x')\", None),\n    (\"SELECT randomblob(1000000)\", None),\n    (\"SELECT sqlite_version()\", None),\n    (\"SELECT name FROM sqlite_schema\", \"TABLE\"),\n    (\"SELECT EmployeeId FROM Employee\", \"TABLE\"),\n    (\"SELECT Customer.Email FROM Customer\", \"COLUMN\"),\n    (\"SELECT c.Email FROM Customer AS c\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer WHERE Email = 'private'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer ORDER BY Email\", \"COLUMN\"),\n    (\"SELECT Customer.FavoriteColor FROM Customer\", \"COLUMN\"),\n    (\"SELECT x.Country FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM main.Customer\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Country FROM Customer) SELECT x.Email FROM x\", \"COLUMN\"),\n    (\"SELECT v.Email FROM (SELECT Email FROM Customer) AS v\", \"COLUMN\"),\n    (\"SELECT CustomerId FROM Customer JOIN Invoice ON Customer.CustomerId=Invoice.CustomerId\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer NATURAL JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Invoice USING(CustomerId)\", None),\n    (\"SELECT * FROM Customer\", \"WILDCARD\"),\n    (\"SELECT c.* FROM Customer c\", None),\n    (\"WITH Customer AS (SELECT CustomerId FROM Customer) SELECT Customer.CustomerId FROM Customer\", \"CTE\"),\n    (\"WITH RECURSIVE x AS (SELECT 1 AS n) SELECT x.n FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x(a) AS (SELECT CustomerId FROM Customer) SELECT x.a FROM x\", \"UNSUPPORTED\"),\n    (\"WITH x AS (SELECT 1 AS a, 2 AS a) SELECT x.a FROM x\", \"CTE\"),\n    (\"SELECT Country FROM Customer UNION SELECT BillingCountry FROM Invoice\", \"STATEMENT\"),\n    (\"SELECT c.Country FROM Customer c WHERE EXISTS(SELECT InvoiceId FROM Invoice i WHERE i.CustomerId=c.CustomerId)\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer JOIN Invoice ON 1=1 JOIN Genre\", None),\n    (\"SELECT FROM Customer\", None),\n    (\"SELECT ( FROM Customer\", None),\n    (\"SELECT Country FROM Customer LIMIT -1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 1 + 1\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT 10 OFFSET 10001\", \"LIMIT\"),\n    (\"SELECT Country FROM Customer LIMIT '20'\", \"LIMIT\"),\n    (\"SELECT Country AS Email FROM Customer WHERE Email = 'x'\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer -- private marker\", \"COMMENT\"),\n    (\"SELECT rowid FROM Customer\", \"COLUMN\"),\n    (\"SELECT Country FROM Customer WHERE CustomerId = ?\", None),\n    (\"\", \"INPUT\"),\n    (\"SELECT Country FROM Customer JOIN Genre\", \"JOIN\"),\n    (\"SELECT Country FROM Customer CROSS JOIN Invoice\", None),\n    (\"SELECT Country FROM Customer JOIN Genre ON TRUE\", \"JOIN\"),\n    (\"SELECT Country FROM Customer GROUP BY Email\", \"COLUMN\"),\n    (\"SELECT COUNT(CustomerId) FROM Customer HAVING MAX(Email) IS NOT NULL\", \"COLUMN\"),\n    (\"WITH x AS (SELECT Email FROM Customer) SELECT 1\", \"COLUMN\"),\n    (\"SELECT name FROM pragma_table_info('Customer')\", None),\n]\n\n\n@pytest.mark.parametrize(\"sql,limit\", VALID)\ndef test_valid(sql, limit):\n    result = validate_sql(sql)\n    assert result.allowed and result.code == \"OK\" and result.limit == limit\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert type(tree) is exp.Select\n    assert int(tree.args[\"limit\"].expression.this) == limit\n    assert validate_sql(result.sql) == result\n\n\n@pytest.mark.parametrize(\"sql,code\", PROHIBITED)\ndef test_denied(sql, code):\n    result = validate_sql(sql)\n    assert not result.allowed and result.sql is None\n    assert result.tables == () and result.limit is None\n    assert result.code != \"OK\" and result.message\n    if code:\n        assert result.code == code\n\n\ndef test_selected_policy():\n    assert validate_sql(\"SELECT InvoiceId FROM Invoice\", (\"Invoice\",)).allowed\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Invoice\",)).code == \"TABLE\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Employee\",)).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", (\"Customer\", \"CUSTOMER\")).code == \"POLICY\"\n    assert validate_sql(\"SELECT Country FROM Customer\", ()).code == \"TABLE\"\n\n\ndef test_scope_and_limit():\n    result = validate_sql(\"WITH x AS (SELECT Country AS label FROM Customer LIMIT 4) SELECT label FROM x LIMIT 500\")\n    assert result.allowed and result.tables == (\"Customer\",)\n    assert '\"customer\".\"country\"' in result.sql and '\"x\".\"label\"' in result.sql\n    tree = sqlglot.parse_one(result.sql, read=\"sqlite\")\n    assert sorted(int(n.expression.this) for n in tree.find_all(exp.Limit)) == [4, 200]\n\n\ndef test_sanitized(caplog):\n    marker = \"sensitive_private_marker\"\n    for sql in (f\"EXPLAIN {marker}\", f\"SELECT Email FROM Customer WHERE Country='{marker}'\",\n                f\"SELECT ({marker}\"):\n        result = validate_sql(sql)\n        assert not result.allowed and marker not in str(result.to_dict())\n    assert marker not in caplog.text\n\n\ndef test_complexity():\n    assert validate_sql(\"SELECT '\" + \"x\" * 9000 + \"'\").code == \"INPUT\"\n    deep = \"SELECT \" + \"(\" * 55 + \"1\" + \")\" * 55\n    result = validate_sql(deep)\n    assert not result.allowed and result.code in {\"COMPLEXITY\", \"SYNTAX\"}\n    assert validate_sql(\"SELECT 1\\x00\").code == \"INPUT\"\n\n\ndef test_rewrite_rechecked(monkeypatch):\n    def bad_rewrite(tree):\n        tree.set(\"expressions\", [exp.column(\"Email\", table=\"Customer\")])\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(200)))\n        return 200\n    monkeypatch.setattr(validator, \"cap_outer\", bad_rewrite)\n    result = validate_sql(\"SELECT Country FROM Customer\")\n    assert result.code == \"COLUMN\" and not result.allowed and result.sql is None\n\n\ndef test_rewrite_cap_rechecked(monkeypatch):\n    def wrong_limit(tree):\n        tree.set(\"limit\", exp.Limit(expression=exp.Literal.number(999)))\n        return 999\n    monkeypatch.setattr(validator, \"cap_outer\", wrong_limit)\n    assert validate_sql(\"SELECT Country FROM Customer\").code == \"REWRITE\"\n\n\ndef test_no_execution(monkeypatch):\n    def fail_connect(*args, **kwargs):\n        pytest.fail(\"The validator accessed a database connection.\")\n    monkeypatch.setattr(sqlite3, \"connect\", fail_connect)\n    assert validate_sql(\"SELECT CustomerId FROM Customer\").allowed\n    assert not validate_sql(\"SELECT Email FROM Customer\").allowed\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\n@pytest.mark.parametrize(\"key\", sorted(CASES))\ndef test_real_generation(db, key):\n    question = CASES[key][0]\n    result = generate(db, question, FixtureClient())\n    trusted = tuple(build_context(db, question)[\"selected_tables\"])\n    decision = validate_generation(result, trusted)\n    assert decision.allowed and set(decision.tables) <= set(trusted)\n    assert decision.limit <= 200\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options], ids=[o.id for r in RULES for o in r.options])\ndef test_real_session(db, rule, option):\n    pending = start(db, rule.examples[0], ResolvedFixture())\n    assert validate_session(pending, ()).code == \"PENDING\"\n    session = resume(db, pending, option.id, ResolvedFixture())\n    trusted = tuple(build_context(db, session.effective_question)[\"selected_tables\"])\n    result = validate_session(session, trusted)\n    assert result.allowed and set(result.tables) <= set(trusted) and result.limit <= 200\n\n\ndef test_generation_provenance(db):\n    generation = generate(db, \"Revenue by genre\", FixtureClient())\n    trusted = tuple(build_context(db, \"Revenue by genre\")[\"selected_tables\"])\n    assert validate_generation(generation, (\"Invoice\",)).code == \"POLICY\"\n    forged = replace(generation, selected_tables=(*trusted, \"Customer\"))\n    assert validate_generation(forged, trusted).code == \"POLICY\"\n    pending = generate(db, \"Sales by country\", FixtureClient())\n    assert validate_generation(pending, ()).code == \"PENDING\"\n\n\ndef test_generation_no_database_access(db, monkeypatch):\n    before = db.read_bytes()\n    generation = generate(db, \"Revenue by genre\", FixtureClient())\n    trusted = tuple(build_context(db, \"Revenue by genre\")[\"selected_tables\"])\n    def fail_connect(*args, **kwargs):\n        pytest.fail(\"Validation must not connect to SQLite.\")\n    monkeypatch.setattr(sqlite3, \"connect\", fail_connect)\n    assert validate_generation(generation, trusted).allowed\n    assert db.read_bytes() == before\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:101",
      "kind": "setup",
      "title": "Inspect the completed application",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify validator boundaries",
      "snapshot": null,
      "command": "ls",
      "output": "Expected: pyproject.toml  src  tests  uv.lock (after locking)."
    },
    {
      "id": "step:102",
      "kind": "setup",
      "title": "Inspect the pinned package configuration",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify validator boundaries",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-validator\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"sqlglot==28.5.0\", \"schema-link==0.1.0\", \"sql-draft==0.1.0\",\n    \"sql-clarify==0.1.0\",\n]\n\n[tool.uv.sources]\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n\n[project.scripts]\nsql-validator = \"sql_validator.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]"
    },
    {
      "id": "step:103",
      "kind": "setup",
      "title": "Find the authored source and tests",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify validator boundaries",
      "snapshot": null,
      "command": "find src tests -type f -name '*.py' | sort",
      "output": "Expected:\nsrc/sql_validator/__init__.py\nsrc/sql_validator/ast.py\nsrc/sql_validator/cli.py\nsrc/sql_validator/contract.py\nsrc/sql_validator/policy.py\nsrc/sql_validator/scope.py\nsrc/sql_validator/validator.py\ntests/test_validator.py"
    },
    {
      "id": "step:104",
      "kind": "setup",
      "title": "Generate the exact dependency lockfile",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify validator boundaries",
      "snapshot": null,
      "command": "uv lock --python 3.12",
      "output": "Verified: uv.lock generated with SQLGlot and actual previous local packages."
    },
    {
      "id": "step:105",
      "kind": "setup",
      "title": "Install the real locked validator",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify validator boundaries",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: installed sql-validator, sqlglot==28.5.0 and prior local packages."
    },
    {
      "id": "step:106",
      "kind": "command",
      "title": "Approve a named authorized column",
      "path": "src/sql_validator/cli.py",
      "blockId": "src/sql_validator/cli.py#block3",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import argparse\nimport json\n\nfrom .validator import validate_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate one bounded SQLite SELECT without execution.\")\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\", help=\"Narrow the trusted allowed table selection.\")\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = validate_sql(args.sql, selected)\n    print(json.dumps(result.to_dict(), indent=2))\n    return 0 if result.allowed else 1\n",
      "command": "uv run --locked sql-validator 'SELECT Country FROM Customer' --table Customer",
      "output": "Verified stdout:\n{\n  \"allowed\": true,\n  \"code\": \"OK\",\n  \"message\": \"Authorized bounded SELECT; not executed.\",\n  \"sql\": \"SELECT \\\"customer\\\".\\\"country\\\" FROM \\\"customer\\\" LIMIT 200\",\n  \"tables\": [\n    \"Customer\"\n  ],\n  \"limit\": 200\n}\nExit 0."
    },
    {
      "id": "step:107",
      "kind": "command",
      "title": "Resolve a CTE and clamp its excessive limit",
      "path": "src/sql_validator/cli.py",
      "blockId": "src/sql_validator/cli.py#block3",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import argparse\nimport json\n\nfrom .validator import validate_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate one bounded SQLite SELECT without execution.\")\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\", help=\"Narrow the trusted allowed table selection.\")\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = validate_sql(args.sql, selected)\n    print(json.dumps(result.to_dict(), indent=2))\n    return 0 if result.allowed else 1\n",
      "command": "uv run --locked sql-validator 'WITH counts AS (SELECT CustomerId, COUNT(InvoiceId) AS n FROM Invoice GROUP BY CustomerId) SELECT n FROM counts ORDER BY n LIMIT 800'",
      "output": "Verified stdout:\n{\n  \"allowed\": true,\n  \"code\": \"OK\",\n  \"message\": \"Authorized bounded SELECT; not executed.\",\n  \"sql\": \"WITH \\\"counts\\\" AS (SELECT \\\"invoice\\\".\\\"customerid\\\", COUNT(\\\"invoice\\\".\\\"invoiceid\\\") AS \\\"n\\\" FROM \\\"invoice\\\" GROUP BY \\\"invoice\\\".\\\"customerid\\\") SELECT \\\"counts\\\".\\\"n\\\" FROM \\\"counts\\\" ORDER BY \\\"counts\\\".\\\"n\\\" LIMIT 200\",\n  \"tables\": [\n    \"Invoice\"\n  ],\n  \"limit\": 200\n}\nExit 0."
    },
    {
      "id": "step:108",
      "kind": "command",
      "title": "Keep a smaller result limit and explicit offset",
      "path": "src/sql_validator/cli.py",
      "blockId": "src/sql_validator/cli.py#block3",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import argparse\nimport json\n\nfrom .validator import validate_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate one bounded SQLite SELECT without execution.\")\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\", help=\"Narrow the trusted allowed table selection.\")\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = validate_sql(args.sql, selected)\n    print(json.dumps(result.to_dict(), indent=2))\n    return 0 if result.allowed else 1\n",
      "command": "uv run --locked sql-validator 'SELECT CustomerId FROM Customer LIMIT 3 OFFSET 2'",
      "output": "Verified stdout:\n{\n  \"allowed\": true,\n  \"code\": \"OK\",\n  \"message\": \"Authorized bounded SELECT; not executed.\",\n  \"sql\": \"SELECT \\\"customer\\\".\\\"customerid\\\" FROM \\\"customer\\\" LIMIT 3 OFFSET 2\",\n  \"tables\": [\n    \"Customer\"\n  ],\n  \"limit\": 3\n}\nExit 0."
    },
    {
      "id": "step:109",
      "kind": "command",
      "title": "Deny a restricted column through an alias",
      "path": "src/sql_validator/cli.py",
      "blockId": "src/sql_validator/cli.py#block3",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import argparse\nimport json\n\nfrom .validator import validate_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate one bounded SQLite SELECT without execution.\")\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\", help=\"Narrow the trusted allowed table selection.\")\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = validate_sql(args.sql, selected)\n    print(json.dumps(result.to_dict(), indent=2))\n    return 0 if result.allowed else 1\n",
      "command": "uv run --locked sql-validator 'SELECT c.Email FROM Customer AS c'",
      "output": "Verified stdout:\n{\n  \"allowed\": false,\n  \"code\": \"COLUMN\",\n  \"message\": \"Use a known source alias and an authorized column.\",\n  \"sql\": null,\n  \"tables\": [],\n  \"limit\": null\n}\nExit 1."
    },
    {
      "id": "step:110",
      "kind": "command",
      "title": "Reject SQL containing an appended mutation",
      "path": "src/sql_validator/cli.py",
      "blockId": "src/sql_validator/cli.py#block3",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import argparse\nimport json\n\nfrom .validator import validate_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate one bounded SQLite SELECT without execution.\")\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\", help=\"Narrow the trusted allowed table selection.\")\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = validate_sql(args.sql, selected)\n    print(json.dumps(result.to_dict(), indent=2))\n    return 0 if result.allowed else 1\n",
      "command": "uv run --locked sql-validator 'SELECT Country FROM Customer; DELETE FROM Customer'",
      "output": "Verified stdout:\n{\n  \"allowed\": false,\n  \"code\": \"STATEMENT\",\n  \"message\": \"Submit exactly one SELECT statement.\",\n  \"sql\": null,\n  \"tables\": [],\n  \"limit\": null\n}\nExit 1."
    },
    {
      "id": "step:111",
      "kind": "command",
      "title": "Reject an unapproved extension function",
      "path": "src/sql_validator/cli.py",
      "blockId": "src/sql_validator/cli.py#block3",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import argparse\nimport json\n\nfrom .validator import validate_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate one bounded SQLite SELECT without execution.\")\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\", help=\"Narrow the trusted allowed table selection.\")\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = validate_sql(args.sql, selected)\n    print(json.dumps(result.to_dict(), indent=2))\n    return 0 if result.allowed else 1\n",
      "command": "uv run --locked sql-validator 'SELECT load_extension('\"'\"'extension.so'\"'\"')'",
      "output": "Verified stdout:\n{\n  \"allowed\": false,\n  \"code\": \"UNSUPPORTED\",\n  \"message\": \"Use only approved SELECT clauses, operators and functions.\",\n  \"sql\": null,\n  \"tables\": [],\n  \"limit\": null\n}\nExit 1."
    },
    {
      "id": "step:112",
      "kind": "command",
      "title": "Reject a globally allowed table outside this request",
      "path": "src/sql_validator/cli.py",
      "blockId": "src/sql_validator/cli.py#block3",
      "phase": "06 · Verify validator boundaries",
      "snapshot": "import argparse\nimport json\n\nfrom .validator import validate_sql\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Validate one bounded SQLite SELECT without execution.\")\n    parser.add_argument(\"sql\")\n    parser.add_argument(\"--table\", action=\"append\", help=\"Narrow the trusted allowed table selection.\")\n    args = parser.parse_args()\n    selected = tuple(args.table) if args.table is not None else None\n    result = validate_sql(args.sql, selected)\n    print(json.dumps(result.to_dict(), indent=2))\n    return 0 if result.allowed else 1\n",
      "command": "uv run --locked sql-validator 'SELECT Country FROM Customer' --table Invoice",
      "output": "Verified stdout:\n{\n  \"allowed\": false,\n  \"code\": \"TABLE\",\n  \"message\": \"Use only tables authorized for this request.\",\n  \"sql\": null,\n  \"tables\": [],\n  \"limit\": null\n}\nExit 1."
    },
    {
      "id": "step:113",
      "kind": "setup",
      "title": "Run the executable validation regression suite",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify validator boundaries",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "Verified: 105 passed."
    },
    {
      "id": "step:114",
      "kind": "result",
      "title": "Your finished SQL validation boundary",
      "path": null,
      "blockId": null,
      "phase": "07 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:115",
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
      "from": "src/sql_validator/policy.py#block3",
      "to": "src/sql_validator/policy.py#block1",
      "evidence": "Builds an access map from the actual canonical prior allowlist."
    },
    {
      "from": "src/sql_validator/policy.py#block4",
      "to": "src/sql_validator/policy.py#block2",
      "evidence": "Rejects attempted expansion of trusted table policy."
    },
    {
      "from": "src/sql_validator/ast.py#block3",
      "to": "src/sql_validator/policy.py#block1",
      "evidence": "Enforces the configured SQL byte bound."
    },
    {
      "from": "src/sql_validator/ast.py#block4",
      "to": "src/sql_validator/ast.py#block2",
      "evidence": "Uses the strict SQLite parser without generic command fallback."
    },
    {
      "from": "src/sql_validator/ast.py#block5",
      "to": "src/sql_validator/ast.py#block4",
      "evidence": "Checks the actual statement list and SELECT root."
    },
    {
      "from": "src/sql_validator/ast.py#block14",
      "to": "src/sql_validator/ast.py#block6",
      "evidence": "Uses the explicit permitted node and field map."
    },
    {
      "from": "src/sql_validator/ast.py#block14",
      "to": "src/sql_validator/ast.py#block9",
      "evidence": "Includes the reviewed function classes."
    },
    {
      "from": "src/sql_validator/ast.py#block15",
      "to": "src/sql_validator/ast.py#block10",
      "evidence": "Uses normalized quoted identifiers."
    },
    {
      "from": "src/sql_validator/ast.py#block17",
      "to": "src/sql_validator/ast.py#block11",
      "evidence": "Checks all limit and offset AST nodes."
    },
    {
      "from": "src/sql_validator/ast.py#block19",
      "to": "src/sql_validator/ast.py#block14",
      "evidence": "Applies the per-node guard throughout the full tree."
    },
    {
      "from": "src/sql_validator/scope.py#block2",
      "to": "src/sql_validator/policy.py#block1",
      "evidence": "Uses the canonical physical table names."
    },
    {
      "from": "src/sql_validator/scope.py#block5",
      "to": "src/sql_validator/policy.py#block3",
      "evidence": "Uses the explicitly narrowed trusted map."
    },
    {
      "from": "src/sql_validator/scope.py#block8",
      "to": "src/sql_validator/scope.py#block7",
      "evidence": "Recognizes direct unique ORDER BY result aliases."
    },
    {
      "from": "src/sql_validator/scope.py#block9",
      "to": "src/sql_validator/scope.py#block8",
      "evidence": "Qualifies only an unambiguous locally authorized field."
    },
    {
      "from": "src/sql_validator/scope.py#block10",
      "to": "src/sql_validator/scope.py#block2",
      "evidence": "Checks CTE naming before scope traversal."
    },
    {
      "from": "src/sql_validator/scope.py#block11",
      "to": "src/sql_validator/scope.py#block5",
      "evidence": "Builds each scope's allowed source map."
    },
    {
      "from": "src/sql_validator/scope.py#block11",
      "to": "src/sql_validator/scope.py#block8",
      "evidence": "Calls explicit column authorization."
    },
    {
      "from": "src/sql_validator/scope.py#block11",
      "to": "src/sql_validator/scope.py#block3",
      "evidence": "Stores validated named derived outputs."
    },
    {
      "from": "src/sql_validator/scope.py#block12",
      "to": "src/sql_validator/scope.py#block11",
      "evidence": "Compares visited nodes against all references."
    },
    {
      "from": "src/sql_validator/validator.py#block3",
      "to": "src/sql_validator/ast.py#block5",
      "evidence": "Parses the complete statement before checking it."
    },
    {
      "from": "src/sql_validator/validator.py#block3",
      "to": "src/sql_validator/ast.py#block19",
      "evidence": "Checks the full expression structure."
    },
    {
      "from": "src/sql_validator/validator.py#block3",
      "to": "src/sql_validator/scope.py#block12",
      "evidence": "Checks complete table and column authorization."
    },
    {
      "from": "src/sql_validator/validator.py#block4",
      "to": "src/sql_validator/ast.py#block11",
      "evidence": "Uses checked literal integer limits."
    },
    {
      "from": "src/sql_validator/validator.py#block5",
      "to": "src/sql_validator/policy.py#block3",
      "evidence": "Builds the canonical selected schema."
    },
    {
      "from": "src/sql_validator/validator.py#block5",
      "to": "src/sql_validator/validator.py#block3",
      "evidence": "Fully inspects the submitted SQL."
    },
    {
      "from": "src/sql_validator/validator.py#block5",
      "to": "src/sql_validator/validator.py#block4",
      "evidence": "Applies the outer result cap."
    },
    {
      "from": "src/sql_validator/validator.py#block6",
      "to": "src/sql_validator/validator.py#block3",
      "evidence": "Repeats complete validation on emitted SQL."
    },
    {
      "from": "src/sql_validator/validator.py#block7",
      "to": "src/sql_validator/contract.py#block1",
      "evidence": "Produces the typed decision contract."
    },
    {
      "from": "src/sql_validator/validator.py#block9",
      "to": "src/sql_validator/validator.py#block5",
      "evidence": "Validates the actual completed draft with trusted selected tables."
    },
    {
      "from": "src/sql_validator/validator.py#block10",
      "to": "src/sql_validator/validator.py#block9",
      "evidence": "Delegates completed sessions to the prior generation adapter."
    },
    {
      "from": "src/sql_validator/cli.py#block3",
      "to": "src/sql_validator/validator.py#block5",
      "evidence": "Calls the public validator and serializes its result."
    },
    {
      "from": "tests/test_validator.py#block14",
      "to": "src/sql_validator/validator.py#block5",
      "evidence": "Checks canonical output through the actual validator."
    },
    {
      "from": "tests/test_validator.py#block15",
      "to": "src/sql_validator/ast.py#block14",
      "evidence": "Exercises supported-node fail-closed policy."
    },
    {
      "from": "tests/test_validator.py#block16",
      "to": "src/sql_validator/policy.py#block4",
      "evidence": "Verifies no policy expansion."
    },
    {
      "from": "tests/test_validator.py#block17",
      "to": "src/sql_validator/scope.py#block12",
      "evidence": "Checks CTE scope authorization and outer limit."
    },
    {
      "from": "tests/test_validator.py#block20",
      "to": "src/sql_validator/validator.py#block6",
      "evidence": "Injects a restricted post-rewrite column to verify the second pass."
    },
    {
      "from": "tests/test_validator.py#block21",
      "to": "src/sql_validator/validator.py#block6",
      "evidence": "Injects excessive post-rewrite limit to verify independent ceiling."
    },
    {
      "from": "tests/test_validator.py#block24",
      "to": "src/sql_validator/validator.py#block9",
      "evidence": "Tests earlier generated drafts with independent context."
    },
    {
      "from": "tests/test_validator.py#block25",
      "to": "src/sql_validator/validator.py#block10",
      "evidence": "Tests actual pending and resolved conversations."
    },
    {
      "from": "tests/test_validator.py#block27",
      "to": "src/sql_validator/validator.py#block5",
      "evidence": "Checks validation opens no database connection."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
