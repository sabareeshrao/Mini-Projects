window.MINI_REPLAY_DATA = {
  "revision": "ai-d04-m04-schema-linking-1",
  "palette": {
    "Package foundation": "#65c9a8",
    "Authorize schema access": "#efb675",
    "Discover and sanitize schema": "#8aa9ef",
    "Validate selection and join paths": "#d2a1e6",
    "Assemble context and CLI": "#76d7d7",
    "Verify the access boundary": "#ef9a9a"
  },
  "descriptions": {
    "Package foundation": "Pinned independent package and real prerequisites",
    "Authorize schema access": "Narrow schema authorization and bounds",
    "Discover and sanitize schema": "Actual metadata, projected DDL and sanitized sample retrieval",
    "Validate selection and join paths": "Strict candidate validation and real join graph",
    "Assemble context and CLI": "Bounded glossary-linked schema response and CLI",
    "Verify the access boundary": "Real database, trace, semantic validation and integrity tests"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Schema": "#80bdf1",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Pinned independent configuration",
    "Schema": "Authorized schema policy and metadata",
    "Application": "Selection, graph and context orchestration",
    "Testing": "Real database boundary regressions"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Package foundation",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Declare the reproducible build backend",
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
          "comment": "Declare the reproducible build backend"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Name the new distribution and dependencies",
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
          "comment": "Name the new distribution and dependencies"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Resolve the earlier installed packages locally",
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
          "comment": "Resolve the earlier installed packages locally"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Register the schema-link command",
          "start": 21,
          "end": 25,
          "highlight": [
            [
              21,
              25
            ]
          ],
          "domain": "Package foundation",
          "kind": "config",
          "comment": "Register the schema-link command"
        },
        {
          "id": "pyproject.toml#block5",
          "name": "Pin the test dependency",
          "start": 27,
          "end": 28,
          "highlight": [
            [
              27,
              28
            ]
          ],
          "domain": "Package foundation",
          "kind": "config",
          "comment": "Pin the test dependency"
        }
      ]
    },
    "src/schema_link/__init__.py": {
      "primary": "Package foundation",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/schema_link/__init__.py#block1",
          "name": "Declare the linker version",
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
          "comment": "Declare the linker version"
        }
      ]
    },
    "src/schema_link/policy.py": {
      "primary": "Authorize schema access",
      "layer": "Schema",
      "blocks": [
        {
          "id": "src/schema_link/policy.py#block1",
          "name": "Import identifier validation tools",
          "start": 1,
          "end": 1,
          "highlight": [
            [
              1,
              1
            ]
          ],
          "domain": "Authorize schema access",
          "kind": "import",
          "comment": "Import identifier validation tools"
        },
        {
          "id": "src/schema_link/policy.py#block2",
          "name": "Allow only columns needed by the glossary",
          "start": 4,
          "end": 7,
          "highlight": [
            [
              4,
              7
            ]
          ],
          "domain": "Authorize schema access",
          "kind": "config",
          "comment": "Allow only columns needed by the glossary"
        },
        {
          "id": "src/schema_link/policy.py#block3",
          "name": "Allow line items and the track bridge",
          "start": 8,
          "end": 10,
          "highlight": [
            [
              8,
              10
            ]
          ],
          "domain": "Authorize schema access",
          "kind": "config",
          "comment": "Allow line items and the track bridge"
        },
        {
          "id": "src/schema_link/policy.py#block4",
          "name": "Set hard context and sampling limits",
          "start": 13,
          "end": 17,
          "highlight": [
            [
              13,
              17
            ]
          ],
          "domain": "Authorize schema access",
          "kind": "config",
          "comment": "Set hard context and sampling limits"
        },
        {
          "id": "src/schema_link/policy.py#block5",
          "name": "Quote only simple authorized SQL identifiers",
          "start": 20,
          "end": 23,
          "highlight": [
            [
              20,
              23
            ]
          ],
          "domain": "Authorize schema access",
          "kind": "method",
          "comment": "Quote only simple authorized SQL identifiers"
        },
        {
          "id": "src/schema_link/policy.py#block6",
          "name": "Generate placeholders for bound metadata filters",
          "start": 26,
          "end": 27,
          "highlight": [
            [
              26,
              27
            ]
          ],
          "domain": "Authorize schema access",
          "kind": "method",
          "comment": "Generate placeholders for bound metadata filters"
        }
      ]
    },
    "src/schema_link/schema.py": {
      "primary": "Discover and sanitize schema",
      "layer": "Schema",
      "blocks": [
        {
          "id": "src/schema_link/schema.py#block1",
          "name": "Import schema record and sanitization utilities",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Discover and sanitize schema",
          "kind": "import",
          "comment": "Import schema record and sanitization utilities"
        },
        {
          "id": "src/schema_link/schema.py#block2",
          "name": "Represent an approved column and its key metadata",
          "start": 10,
          "end": 15,
          "highlight": [
            [
              10,
              15
            ]
          ],
          "domain": "Discover and sanitize schema",
          "kind": "class",
          "comment": "Represent an approved column and its key metadata"
        },
        {
          "id": "src/schema_link/schema.py#block3",
          "name": "Represent a real authorized foreign-key edge",
          "start": 18,
          "end": 23,
          "highlight": [
            [
              18,
              23
            ]
          ],
          "domain": "Discover and sanitize schema",
          "kind": "class",
          "comment": "Represent a real authorized foreign-key edge"
        },
        {
          "id": "src/schema_link/schema.py#block4",
          "name": "Discover only present authorized tables",
          "start": 26,
          "end": 29,
          "highlight": [
            [
              26,
              29
            ]
          ],
          "domain": "Discover and sanitize schema",
          "kind": "method",
          "comment": "Discover only present authorized tables"
        },
        {
          "id": "src/schema_link/schema.py#block5",
          "name": "Read only authorized column metadata",
          "start": 32,
          "end": 38,
          "highlight": [
            [
              32,
              38
            ]
          ],
          "domain": "Discover and sanitize schema",
          "kind": "method",
          "comment": "Read only authorized column metadata"
        },
        {
          "id": "src/schema_link/schema.py#block6",
          "name": "Reject mismatched schemas and unsafe type declarations",
          "start": 39,
          "end": 45,
          "highlight": [
            [
              39,
              45
            ]
          ],
          "domain": "Discover and sanitize schema",
          "kind": "method",
          "comment": "Reject mismatched schemas and unsafe type declarations"
        },
        {
          "id": "src/schema_link/schema.py#block7",
          "name": "Inspect actual single-column foreign keys",
          "start": 48,
          "end": 55,
          "highlight": [
            [
              48,
              55
            ]
          ],
          "domain": "Discover and sanitize schema",
          "kind": "method",
          "comment": "Inspect actual single-column foreign keys"
        },
        {
          "id": "src/schema_link/schema.py#block8",
          "name": "Keep only complete and authorized foreign-key edges",
          "start": 56,
          "end": 61,
          "highlight": [
            [
              56,
              61
            ]
          ],
          "domain": "Discover and sanitize schema",
          "kind": "method",
          "comment": "Keep only complete and authorized foreign-key edges"
        },
        {
          "id": "src/schema_link/schema.py#block9",
          "name": "Generate projected CREATE statements from approved metadata",
          "start": 64,
          "end": 69,
          "highlight": [
            [
              64,
              69
            ]
          ],
          "domain": "Discover and sanitize schema",
          "kind": "method",
          "comment": "Generate projected CREATE statements from approved metadata"
        },
        {
          "id": "src/schema_link/schema.py#block10",
          "name": "Include only links inside the selected context",
          "start": 70,
          "end": 73,
          "highlight": [
            [
              70,
              73
            ]
          ],
          "domain": "Discover and sanitize schema",
          "kind": "method",
          "comment": "Include only links inside the selected context"
        },
        {
          "id": "src/schema_link/schema.py#block11",
          "name": "Mask unstructured text and retain only safe value shapes",
          "start": 76,
          "end": 83,
          "highlight": [
            [
              76,
              83
            ]
          ],
          "domain": "Discover and sanitize schema",
          "kind": "method",
          "comment": "Mask unstructured text and retain only safe value shapes"
        },
        {
          "id": "src/schema_link/schema.py#block12",
          "name": "Validate dates and redact all other text",
          "start": 84,
          "end": 87,
          "highlight": [
            [
              84,
              87
            ]
          ],
          "domain": "Discover and sanitize schema",
          "kind": "method",
          "comment": "Validate dates and redact all other text"
        },
        {
          "id": "src/schema_link/schema.py#block13",
          "name": "Construct a bounded explicit-column sample query",
          "start": 90,
          "end": 97,
          "highlight": [
            [
              90,
              97
            ]
          ],
          "domain": "Discover and sanitize schema",
          "kind": "method",
          "comment": "Construct a bounded explicit-column sample query"
        },
        {
          "id": "src/schema_link/schema.py#block14",
          "name": "Read at most three rows and sanitize every value",
          "start": 98,
          "end": 101,
          "highlight": [
            [
              98,
              101
            ]
          ],
          "domain": "Discover and sanitize schema",
          "kind": "method",
          "comment": "Read at most three rows and sanitize every value"
        },
        {
          "id": "src/schema_link/schema.py#block15",
          "name": "Assemble the selected table's authorized schema and samples",
          "start": 104,
          "end": 108,
          "highlight": [
            [
              104,
              108
            ]
          ],
          "domain": "Discover and sanitize schema",
          "kind": "method",
          "comment": "Assemble the selected table's authorized schema and samples"
        }
      ]
    },
    "src/schema_link/selection.py": {
      "primary": "Validate selection and join paths",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/schema_link/selection.py#block1",
          "name": "Import graph and structured-output dependencies",
          "start": 1,
          "end": 9,
          "highlight": [
            [
              1,
              9
            ]
          ],
          "domain": "Validate selection and join paths",
          "kind": "import",
          "comment": "Import graph and structured-output dependencies"
        },
        {
          "id": "src/schema_link/selection.py#block2",
          "name": "Define strict structured output for table selection",
          "start": 12,
          "end": 14,
          "highlight": [
            [
              12,
              14
            ]
          ],
          "domain": "Validate selection and join paths",
          "kind": "class",
          "comment": "Define strict structured output for table selection"
        },
        {
          "id": "src/schema_link/selection.py#block3",
          "name": "Parse candidate JSON and reject invalid or duplicate tables",
          "start": 17,
          "end": 23,
          "highlight": [
            [
              17,
              23
            ]
          ],
          "domain": "Validate selection and join paths",
          "kind": "method",
          "comment": "Parse candidate JSON and reject invalid or duplicate tables"
        },
        {
          "id": "src/schema_link/selection.py#block4",
          "name": "Require unique canonical table names",
          "start": 24,
          "end": 26,
          "highlight": [
            [
              24,
              26
            ]
          ],
          "domain": "Validate selection and join paths",
          "kind": "method",
          "comment": "Require unique canonical table names"
        },
        {
          "id": "src/schema_link/selection.py#block5",
          "name": "Extract table and column references from trusted glossary formulas",
          "start": 29,
          "end": 30,
          "highlight": [
            [
              29,
              30
            ]
          ],
          "domain": "Validate selection and join paths",
          "kind": "method",
          "comment": "Extract table and column references from trusted glossary formulas"
        },
        {
          "id": "src/schema_link/selection.py#block6",
          "name": "Declare simple temporal context cues",
          "start": 33,
          "end": 34,
          "highlight": [
            [
              33,
              34
            ]
          ],
          "domain": "Validate selection and join paths",
          "kind": "config",
          "comment": "Declare simple temporal context cues"
        },
        {
          "id": "src/schema_link/selection.py#block7",
          "name": "Derive required roots from approved matching definitions",
          "start": 37,
          "end": 43,
          "highlight": [
            [
              37,
              43
            ]
          ],
          "domain": "Validate selection and join paths",
          "kind": "method",
          "comment": "Derive required roots from approved matching definitions"
        },
        {
          "id": "src/schema_link/selection.py#block8",
          "name": "Enforce approved columns and add temporal invoice context",
          "start": 44,
          "end": 50,
          "highlight": [
            [
              44,
              50
            ]
          ],
          "domain": "Validate selection and join paths",
          "kind": "method",
          "comment": "Enforce approved columns and add temporal invoice context"
        },
        {
          "id": "src/schema_link/selection.py#block9",
          "name": "Build an undirected graph from actual allowed keys",
          "start": 53,
          "end": 58,
          "highlight": [
            [
              53,
              58
            ]
          ],
          "domain": "Validate selection and join paths",
          "kind": "method",
          "comment": "Build an undirected graph from actual allowed keys"
        },
        {
          "id": "src/schema_link/selection.py#block10",
          "name": "Start breadth-first search from connected tables",
          "start": 61,
          "end": 67,
          "highlight": [
            [
              61,
              67
            ]
          ],
          "domain": "Validate selection and join paths",
          "kind": "method",
          "comment": "Start breadth-first search from connected tables"
        },
        {
          "id": "src/schema_link/selection.py#block11",
          "name": "Expand only unseen reachable authorized neighbors",
          "start": 68,
          "end": 71,
          "highlight": [
            [
              68,
              71
            ]
          ],
          "domain": "Validate selection and join paths",
          "kind": "method",
          "comment": "Expand only unseen reachable authorized neighbors"
        },
        {
          "id": "src/schema_link/selection.py#block12",
          "name": "Connect required roots with the actual join bridges",
          "start": 74,
          "end": 81,
          "highlight": [
            [
              74,
              81
            ]
          ],
          "domain": "Validate selection and join paths",
          "kind": "method",
          "comment": "Connect required roots with the actual join bridges"
        },
        {
          "id": "src/schema_link/selection.py#block13",
          "name": "Validate proposed names and require all formula root tables",
          "start": 84,
          "end": 89,
          "highlight": [
            [
              84,
              89
            ]
          ],
          "domain": "Validate selection and join paths",
          "kind": "method",
          "comment": "Validate proposed names and require all formula root tables"
        },
        {
          "id": "src/schema_link/selection.py#block14",
          "name": "Add missing bridges and reject irrelevant approved tables",
          "start": 90,
          "end": 94,
          "highlight": [
            [
              90,
              94
            ]
          ],
          "domain": "Validate selection and join paths",
          "kind": "method",
          "comment": "Add missing bridges and reject irrelevant approved tables"
        }
      ]
    },
    "src/schema_link/context.py": {
      "primary": "Assemble context and CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/schema_link/context.py#block1",
          "name": "Import the actual earlier glossary and database helpers",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Assemble context and CLI",
          "kind": "import",
          "comment": "Import the actual earlier glossary and database helpers"
        },
        {
          "id": "src/schema_link/context.py#block2",
          "name": "Compose policy, schema and selection interfaces",
          "start": 9,
          "end": 13,
          "highlight": [
            [
              9,
              13
            ]
          ],
          "domain": "Assemble context and CLI",
          "kind": "method",
          "comment": "Compose policy, schema and selection interfaces"
        },
        {
          "id": "src/schema_link/context.py#block3",
          "name": "Declare known restricted business-request cues",
          "start": 16,
          "end": 20,
          "highlight": [
            [
              16,
              20
            ]
          ],
          "domain": "Assemble context and CLI",
          "kind": "config",
          "comment": "Declare known restricted business-request cues"
        },
        {
          "id": "src/schema_link/context.py#block4",
          "name": "Detect known restricted words and whole phrases",
          "start": 23,
          "end": 26,
          "highlight": [
            [
              23,
              26
            ]
          ],
          "domain": "Assemble context and CLI",
          "kind": "method",
          "comment": "Detect known restricted words and whole phrases"
        },
        {
          "id": "src/schema_link/context.py#block5",
          "name": "Enforce a serialized response size ceiling",
          "start": 29,
          "end": 32,
          "highlight": [
            [
              29,
              32
            ]
          ],
          "domain": "Assemble context and CLI",
          "kind": "method",
          "comment": "Enforce a serialized response size ceiling"
        },
        {
          "id": "src/schema_link/context.py#block6",
          "name": "Read authorized names, edges and the real date anchor",
          "start": 35,
          "end": 39,
          "highlight": [
            [
              35,
              39
            ]
          ],
          "domain": "Assemble context and CLI",
          "kind": "method",
          "comment": "Read authorized names, edges and the real date anchor"
        },
        {
          "id": "src/schema_link/context.py#block7",
          "name": "Expose discovery without returning table rows",
          "start": 42,
          "end": 47,
          "highlight": [
            [
              42,
              47
            ]
          ],
          "domain": "Assemble context and CLI",
          "kind": "method",
          "comment": "Expose discovery without returning table rows"
        },
        {
          "id": "src/schema_link/context.py#block8",
          "name": "Represent blocked or unresolved requests without schema samples",
          "start": 50,
          "end": 53,
          "highlight": [
            [
              50,
              53
            ]
          ],
          "domain": "Assemble context and CLI",
          "kind": "method",
          "comment": "Represent blocked or unresolved requests without schema samples"
        },
        {
          "id": "src/schema_link/context.py#block9",
          "name": "Retain only glossary dependency columns relevant to selected context",
          "start": 56,
          "end": 59,
          "highlight": [
            [
              56,
              59
            ]
          ],
          "domain": "Assemble context and CLI",
          "kind": "method",
          "comment": "Retain only glossary dependency columns relevant to selected context"
        },
        {
          "id": "src/schema_link/context.py#block10",
          "name": "Bound the question and block recognized restricted requests",
          "start": 62,
          "end": 66,
          "highlight": [
            [
              62,
              66
            ]
          ],
          "domain": "Assemble context and CLI",
          "kind": "method",
          "comment": "Bound the question and block recognized restricted requests"
        },
        {
          "id": "src/schema_link/context.py#block11",
          "name": "Discover the authorized snapshot and retrieve glossary meaning",
          "start": 67,
          "end": 73,
          "highlight": [
            [
              67,
              73
            ]
          ],
          "domain": "Assemble context and CLI",
          "kind": "method",
          "comment": "Discover the authorized snapshot and retrieve glossary meaning"
        },
        {
          "id": "src/schema_link/context.py#block12",
          "name": "Pause unresolved questions before schema retrieval",
          "start": 74,
          "end": 77,
          "highlight": [
            [
              74,
              77
            ]
          ],
          "domain": "Assemble context and CLI",
          "kind": "method",
          "comment": "Pause unresolved questions before schema retrieval"
        },
        {
          "id": "src/schema_link/context.py#block13",
          "name": "Validate either a deterministic or externally supplied JSON proposal",
          "start": 78,
          "end": 82,
          "highlight": [
            [
              78,
              82
            ]
          ],
          "domain": "Assemble context and CLI",
          "kind": "method",
          "comment": "Validate either a deterministic or externally supplied JSON proposal"
        },
        {
          "id": "src/schema_link/context.py#block14",
          "name": "Fetch only the selected authorized table contexts",
          "start": 83,
          "end": 88,
          "highlight": [
            [
              83,
              88
            ]
          ],
          "domain": "Assemble context and CLI",
          "kind": "method",
          "comment": "Fetch only the selected authorized table contexts"
        }
      ]
    },
    "src/schema_link/cli.py": {
      "primary": "Assemble context and CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/schema_link/cli.py#block1",
          "name": "Import command parsing, serialization and the public linker",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Assemble context and CLI",
          "kind": "import",
          "comment": "Import command parsing, serialization and the public linker"
        },
        {
          "id": "src/schema_link/cli.py#block2",
          "name": "Define distinct discovery and linking commands",
          "start": 11,
          "end": 18,
          "highlight": [
            [
              11,
              18
            ]
          ],
          "domain": "Assemble context and CLI",
          "kind": "method",
          "comment": "Define distinct discovery and linking commands"
        },
        {
          "id": "src/schema_link/cli.py#block3",
          "name": "Allow a bounded external candidate and dispatch to the public API",
          "start": 19,
          "end": 26,
          "highlight": [
            [
              19,
              26
            ]
          ],
          "domain": "Assemble context and CLI",
          "kind": "method",
          "comment": "Allow a bounded external candidate and dispatch to the public API"
        },
        {
          "id": "src/schema_link/cli.py#block4",
          "name": "Return controlled policy and database errors",
          "start": 27,
          "end": 33,
          "highlight": [
            [
              27,
              33
            ]
          ],
          "domain": "Assemble context and CLI",
          "kind": "method",
          "comment": "Return controlled policy and database errors"
        }
      ]
    },
    "tests/test_context.py": {
      "primary": "Verify the access boundary",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_context.py#block1",
          "name": "Import the actual fixture and typed selection interfaces",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "import",
          "comment": "Import the actual fixture and typed selection interfaces"
        },
        {
          "id": "tests/test_context.py#block2",
          "name": "Import policy limits and graph helpers",
          "start": 9,
          "end": 11,
          "highlight": [
            [
              9,
              11
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Import policy limits and graph helpers"
        },
        {
          "id": "tests/test_context.py#block3",
          "name": "Initialize an isolated official Chinook database",
          "start": 14,
          "end": 18,
          "highlight": [
            [
              14,
              18
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Initialize an isolated official Chinook database"
        },
        {
          "id": "tests/test_context.py#block4",
          "name": "Verify the discovery view excludes unauthorized tables",
          "start": 21,
          "end": 26,
          "highlight": [
            [
              21,
              26
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Verify the discovery view excludes unauthorized tables"
        },
        {
          "id": "tests/test_context.py#block5",
          "name": "Verify revenue by genre adds the required Track bridge",
          "start": 29,
          "end": 35,
          "highlight": [
            [
              29,
              35
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Verify revenue by genre adds the required Track bridge"
        },
        {
          "id": "tests/test_context.py#block6",
          "name": "Verify the actual foreign-key join paths",
          "start": 38,
          "end": 43,
          "highlight": [
            [
              38,
              43
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Verify the actual foreign-key join paths"
        },
        {
          "id": "tests/test_context.py#block7",
          "name": "Verify a different bridge for registered customer country",
          "start": 46,
          "end": 51,
          "highlight": [
            [
              46,
              51
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Verify a different bridge for registered customer country"
        },
        {
          "id": "tests/test_context.py#block8",
          "name": "Avoid unrelated tables for a catalog-only metric",
          "start": 54,
          "end": 59,
          "highlight": [
            [
              54,
              59
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Avoid unrelated tables for a catalog-only metric"
        },
        {
          "id": "tests/test_context.py#block9",
          "name": "Verify date context appears when purchase questions need it",
          "start": 62,
          "end": 68,
          "highlight": [
            [
              62,
              68
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Verify date context appears when purchase questions need it"
        },
        {
          "id": "tests/test_context.py#block10",
          "name": "Verify supplied structured selections cannot skip automatic bridges",
          "start": 71,
          "end": 75,
          "highlight": [
            [
              71,
              75
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Verify supplied structured selections cannot skip automatic bridges"
        },
        {
          "id": "tests/test_context.py#block11",
          "name": "Reject malformed and wrong-shaped candidate JSON",
          "start": 78,
          "end": 84,
          "highlight": [
            [
              78,
              84
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Reject malformed and wrong-shaped candidate JSON"
        },
        {
          "id": "tests/test_context.py#block12",
          "name": "Reject invented, unauthorized, irrelevant and incomplete proposals",
          "start": 87,
          "end": 92,
          "highlight": [
            [
              87,
              92
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Reject invented, unauthorized, irrelevant and incomplete proposals"
        },
        {
          "id": "tests/test_context.py#block13",
          "name": "Pause clarification and unsupported requests without samples",
          "start": 95,
          "end": 100,
          "highlight": [
            [
              95,
              100
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Pause clarification and unsupported requests without samples"
        },
        {
          "id": "tests/test_context.py#block14",
          "name": "Reject an obvious restricted request before connecting",
          "start": 103,
          "end": 109,
          "highlight": [
            [
              103,
              109
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Reject an obvious restricted request before connecting"
        },
        {
          "id": "tests/test_context.py#block15",
          "name": "Verify projected CREATE statements and actual permitted columns",
          "start": 112,
          "end": 119,
          "highlight": [
            [
              112,
              119
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Verify projected CREATE statements and actual permitted columns"
        },
        {
          "id": "tests/test_context.py#block16",
          "name": "Verify restricted field names never enter the projected context",
          "start": 120,
          "end": 122,
          "highlight": [
            [
              120,
              122
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Verify restricted field names never enter the projected context"
        },
        {
          "id": "tests/test_context.py#block17",
          "name": "Prove redaction even if an allowed text field contains sensitive content",
          "start": 125,
          "end": 132,
          "highlight": [
            [
              125,
              132
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Prove redaction even if an allowed text field contains sensitive content"
        },
        {
          "id": "tests/test_context.py#block18",
          "name": "Verify no planted text escapes the returned context",
          "start": 133,
          "end": 136,
          "highlight": [
            [
              133,
              136
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Verify no planted text escapes the returned context"
        },
        {
          "id": "tests/test_context.py#block19",
          "name": "Trace actual sample and schema reads to prove selected-only retrieval",
          "start": 139,
          "end": 146,
          "highlight": [
            [
              139,
              146
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Trace actual sample and schema reads to prove selected-only retrieval"
        },
        {
          "id": "tests/test_context.py#block20",
          "name": "Assert sample queries are bounded and exclude unrelated columns",
          "start": 147,
          "end": 153,
          "highlight": [
            [
              147,
              153
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Assert sample queries are bounded and exclude unrelated columns"
        },
        {
          "id": "tests/test_context.py#block21",
          "name": "Reject a missing required table in the actual database",
          "start": 156,
          "end": 163,
          "highlight": [
            [
              156,
              163
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Reject a missing required table in the actual database"
        },
        {
          "id": "tests/test_context.py#block22",
          "name": "Reject a disconnected authorized graph instead of guessing joins",
          "start": 166,
          "end": 168,
          "highlight": [
            [
              166,
              168
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Reject a disconnected authorized graph instead of guessing joins"
        },
        {
          "id": "tests/test_context.py#block23",
          "name": "Verify input and output byte limits",
          "start": 171,
          "end": 177,
          "highlight": [
            [
              171,
              177
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Verify input and output byte limits"
        },
        {
          "id": "tests/test_context.py#block24",
          "name": "Check unchanged database bytes and forbidden writes",
          "start": 180,
          "end": 186,
          "highlight": [
            [
              180,
              186
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Check unchanged database bytes and forbidden writes"
        },
        {
          "id": "tests/test_context.py#block25",
          "name": "Confirm the typed selection reuses strict configuration",
          "start": 189,
          "end": 193,
          "highlight": [
            [
              189,
              193
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Confirm the typed selection reuses strict configuration"
        },
        {
          "id": "tests/test_context.py#block26",
          "name": "Reject direct requests for an unauthorized table schema",
          "start": 196,
          "end": 199,
          "highlight": [
            [
              196,
              199
            ]
          ],
          "domain": "Verify the access boundary",
          "kind": "method",
          "comment": "Reject direct requests for an unauthorized table schema"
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
        "src/schema_link/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Authorize schema access",
      "ids": [
        "src/schema_link/policy.py#block1",
        "src/schema_link/policy.py#block2",
        "src/schema_link/policy.py#block3",
        "src/schema_link/policy.py#block4",
        "src/schema_link/policy.py#block5",
        "src/schema_link/policy.py#block6"
      ]
    },
    {
      "name": "03 · Discover and sanitize schema",
      "ids": [
        "src/schema_link/schema.py#block1",
        "src/schema_link/schema.py#block2",
        "src/schema_link/schema.py#block3",
        "src/schema_link/schema.py#block4",
        "src/schema_link/schema.py#block5",
        "src/schema_link/schema.py#block6",
        "src/schema_link/schema.py#block7",
        "src/schema_link/schema.py#block8",
        "src/schema_link/schema.py#block9",
        "src/schema_link/schema.py#block10",
        "src/schema_link/schema.py#block11",
        "src/schema_link/schema.py#block12",
        "src/schema_link/schema.py#block13",
        "src/schema_link/schema.py#block14",
        "src/schema_link/schema.py#block15"
      ]
    },
    {
      "name": "04 · Validate selection and join paths",
      "ids": [
        "src/schema_link/selection.py#block1",
        "src/schema_link/selection.py#block2",
        "src/schema_link/selection.py#block3",
        "src/schema_link/selection.py#block4",
        "src/schema_link/selection.py#block5",
        "src/schema_link/selection.py#block6",
        "src/schema_link/selection.py#block7",
        "src/schema_link/selection.py#block8",
        "src/schema_link/selection.py#block9",
        "src/schema_link/selection.py#block10",
        "src/schema_link/selection.py#block11",
        "src/schema_link/selection.py#block12",
        "src/schema_link/selection.py#block13",
        "src/schema_link/selection.py#block14"
      ]
    },
    {
      "name": "05 · Assemble context and CLI",
      "ids": [
        "src/schema_link/context.py#block1",
        "src/schema_link/context.py#block2",
        "src/schema_link/context.py#block3",
        "src/schema_link/context.py#block4",
        "src/schema_link/context.py#block5",
        "src/schema_link/context.py#block6",
        "src/schema_link/context.py#block7",
        "src/schema_link/context.py#block8",
        "src/schema_link/context.py#block9",
        "src/schema_link/context.py#block10",
        "src/schema_link/context.py#block11",
        "src/schema_link/context.py#block12",
        "src/schema_link/context.py#block13",
        "src/schema_link/context.py#block14",
        "src/schema_link/cli.py#block1",
        "src/schema_link/cli.py#block2",
        "src/schema_link/cli.py#block3",
        "src/schema_link/cli.py#block4"
      ]
    },
    {
      "name": "06 · Verify the access boundary",
      "ids": [
        "tests/test_context.py#block1",
        "tests/test_context.py#block2",
        "tests/test_context.py#block3",
        "tests/test_context.py#block4",
        "tests/test_context.py#block5",
        "tests/test_context.py#block6",
        "tests/test_context.py#block7",
        "tests/test_context.py#block8",
        "tests/test_context.py#block9",
        "tests/test_context.py#block10",
        "tests/test_context.py#block11",
        "tests/test_context.py#block12",
        "tests/test_context.py#block13",
        "tests/test_context.py#block14",
        "tests/test_context.py#block15",
        "tests/test_context.py#block16",
        "tests/test_context.py#block17",
        "tests/test_context.py#block18",
        "tests/test_context.py#block19",
        "tests/test_context.py#block20",
        "tests/test_context.py#block21",
        "tests/test_context.py#block22",
        "tests/test_context.py#block23",
        "tests/test_context.py#block24",
        "tests/test_context.py#block25",
        "tests/test_context.py#block26"
      ]
    }
  ],
  "sections": [
    [
      "Build",
      [
        "Package foundation",
        "Authorize schema access"
      ]
    ],
    [
      "Discover and link",
      [
        "Discover and sanitize schema",
        "Validate selection and join paths",
        "Assemble context and CLI"
      ]
    ],
    [
      "Verify",
      [
        "Verify the access boundary"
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
      "title": "Create a separate schema linking project",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": null,
      "command": "mkdir -p ai-d04-m04-schema-linking/project",
      "output": "Expected: project directory created.",
      "root": true
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the application directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": null,
      "command": "cd ai-d04-m04-schema-linking/project",
      "output": "Expected: inside the schema linking application."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Confirm the Python interpreter",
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
      "title": "Confirm the package manager",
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
      "title": "Create the source folder",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": null,
      "command": "mkdir -p src/schema_link",
      "output": "Expected: src/schema_link created.",
      "folder": "src/schema_link"
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create the test folder",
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
      "title": "Create package metadata",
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
      "title": "Declare the reproducible build backend",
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
      "title": "Name the new distribution and dependencies",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Package foundation",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"schema-link\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"business-glossary==0.1.0\", \"chinook-gold==0.1.0\", \"store-sql==0.1.0\",\n    \"structured-output-generator==0.1.0\", \"pydantic==2.12.5\",\n]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:11",
      "kind": "block",
      "title": "Resolve the earlier installed packages locally",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Package foundation",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"schema-link\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"business-glossary==0.1.0\", \"chinook-gold==0.1.0\", \"store-sql==0.1.0\",\n    \"structured-output-generator==0.1.0\", \"pydantic==2.12.5\",\n]\n\n[tool.uv.sources]\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Register the schema-link command",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Package foundation",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"schema-link\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"business-glossary==0.1.0\", \"chinook-gold==0.1.0\", \"store-sql==0.1.0\",\n    \"structured-output-generator==0.1.0\", \"pydantic==2.12.5\",\n]\n\n[tool.uv.sources]\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n\n[project.scripts]\nschema-link = \"schema_link.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Pin the test dependency",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block5",
      "phase": "01 · Package foundation",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"schema-link\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"business-glossary==0.1.0\", \"chinook-gold==0.1.0\", \"store-sql==0.1.0\",\n    \"structured-output-generator==0.1.0\", \"pydantic==2.12.5\",\n]\n\n[tool.uv.sources]\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n\n[project.scripts]\nschema-link = \"schema_link.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/schema_link/__init__.py",
      "kind": "file",
      "title": "Create the package initializer",
      "path": "src/schema_link/__init__.py",
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": "",
      "command": "touch src/schema_link/__init__.py",
      "output": "Expected: empty src/schema_link/__init__.py created."
    },
    {
      "id": "step:15",
      "kind": "block",
      "title": "Declare the linker version",
      "path": "src/schema_link/__init__.py",
      "blockId": "src/schema_link/__init__.py#block1",
      "phase": "01 · Package foundation",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/schema_link/policy.py",
      "kind": "file",
      "title": "Create the schema access policy",
      "path": "src/schema_link/policy.py",
      "blockId": null,
      "phase": "02 · Authorize schema access",
      "snapshot": "",
      "command": "touch src/schema_link/policy.py",
      "output": "Expected: empty src/schema_link/policy.py created."
    },
    {
      "id": "step:17",
      "kind": "block",
      "title": "Import identifier validation tools",
      "path": "src/schema_link/policy.py",
      "blockId": "src/schema_link/policy.py#block1",
      "phase": "02 · Authorize schema access",
      "snapshot": "import re\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Allow only columns needed by the glossary",
      "path": "src/schema_link/policy.py",
      "blockId": "src/schema_link/policy.py#block2",
      "phase": "02 · Authorize schema access",
      "snapshot": "import re\n\n\nALLOWED = {\n    \"Customer\": (\"CustomerId\", \"Country\"),\n    \"Genre\": (\"GenreId\", \"Name\"),\n    \"Invoice\": (\"InvoiceId\", \"CustomerId\", \"InvoiceDate\", \"BillingCountry\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Allow line items and the track bridge",
      "path": "src/schema_link/policy.py",
      "blockId": "src/schema_link/policy.py#block3",
      "phase": "02 · Authorize schema access",
      "snapshot": "import re\n\n\nALLOWED = {\n    \"Customer\": (\"CustomerId\", \"Country\"),\n    \"Genre\": (\"GenreId\", \"Name\"),\n    \"Invoice\": (\"InvoiceId\", \"CustomerId\", \"InvoiceDate\", \"BillingCountry\"),\n    \"InvoiceLine\": (\"InvoiceLineId\", \"InvoiceId\", \"TrackId\", \"UnitPrice\", \"Quantity\"),\n    \"Track\": (\"TrackId\", \"GenreId\", \"Milliseconds\", \"UnitPrice\"),\n}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Set hard context and sampling limits",
      "path": "src/schema_link/policy.py",
      "blockId": "src/schema_link/policy.py#block4",
      "phase": "02 · Authorize schema access",
      "snapshot": "import re\n\n\nALLOWED = {\n    \"Customer\": (\"CustomerId\", \"Country\"),\n    \"Genre\": (\"GenreId\", \"Name\"),\n    \"Invoice\": (\"InvoiceId\", \"CustomerId\", \"InvoiceDate\", \"BillingCountry\"),\n    \"InvoiceLine\": (\"InvoiceLineId\", \"InvoiceId\", \"TrackId\", \"UnitPrice\", \"Quantity\"),\n    \"Track\": (\"TrackId\", \"GenreId\", \"Milliseconds\", \"UnitPrice\"),\n}\n\n\nMAX_TABLES = 5\nMAX_SAMPLES = 3\nMAX_QUESTION_BYTES = 500\nMAX_SELECTION_BYTES = 512\nMAX_CONTEXT_BYTES = 16_000\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Quote only simple authorized SQL identifiers",
      "path": "src/schema_link/policy.py",
      "blockId": "src/schema_link/policy.py#block5",
      "phase": "02 · Authorize schema access",
      "snapshot": "import re\n\n\nALLOWED = {\n    \"Customer\": (\"CustomerId\", \"Country\"),\n    \"Genre\": (\"GenreId\", \"Name\"),\n    \"Invoice\": (\"InvoiceId\", \"CustomerId\", \"InvoiceDate\", \"BillingCountry\"),\n    \"InvoiceLine\": (\"InvoiceLineId\", \"InvoiceId\", \"TrackId\", \"UnitPrice\", \"Quantity\"),\n    \"Track\": (\"TrackId\", \"GenreId\", \"Milliseconds\", \"UnitPrice\"),\n}\n\n\nMAX_TABLES = 5\nMAX_SAMPLES = 3\nMAX_QUESTION_BYTES = 500\nMAX_SELECTION_BYTES = 512\nMAX_CONTEXT_BYTES = 16_000\n\n\ndef quote(name: str) -> str:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\", name):\n        raise ValueError(\"Invalid SQL identifier.\")\n    return f'\"{name}\"' \n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Generate placeholders for bound metadata filters",
      "path": "src/schema_link/policy.py",
      "blockId": "src/schema_link/policy.py#block6",
      "phase": "02 · Authorize schema access",
      "snapshot": "import re\n\n\nALLOWED = {\n    \"Customer\": (\"CustomerId\", \"Country\"),\n    \"Genre\": (\"GenreId\", \"Name\"),\n    \"Invoice\": (\"InvoiceId\", \"CustomerId\", \"InvoiceDate\", \"BillingCountry\"),\n    \"InvoiceLine\": (\"InvoiceLineId\", \"InvoiceId\", \"TrackId\", \"UnitPrice\", \"Quantity\"),\n    \"Track\": (\"TrackId\", \"GenreId\", \"Milliseconds\", \"UnitPrice\"),\n}\n\n\nMAX_TABLES = 5\nMAX_SAMPLES = 3\nMAX_QUESTION_BYTES = 500\nMAX_SELECTION_BYTES = 512\nMAX_CONTEXT_BYTES = 16_000\n\n\ndef quote(name: str) -> str:\n    if not re.fullmatch(r\"[A-Za-z_][A-Za-z0-9_]*\", name):\n        raise ValueError(\"Invalid SQL identifier.\")\n    return f'\"{name}\"' \n\n\ndef placeholders(values: tuple[str, ...]) -> str:\n    return \", \".join(\"?\" for _ in values)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/schema_link/schema.py",
      "kind": "file",
      "title": "Create the authorized SQLite metadata module",
      "path": "src/schema_link/schema.py",
      "blockId": null,
      "phase": "03 · Discover and sanitize schema",
      "snapshot": "",
      "command": "touch src/schema_link/schema.py",
      "output": "Expected: empty src/schema_link/schema.py created."
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Import schema record and sanitization utilities",
      "path": "src/schema_link/schema.py",
      "blockId": "src/schema_link/schema.py#block1",
      "phase": "03 · Discover and sanitize schema",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Represent an approved column and its key metadata",
      "path": "src/schema_link/schema.py",
      "blockId": "src/schema_link/schema.py#block2",
      "phase": "03 · Discover and sanitize schema",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Represent a real authorized foreign-key edge",
      "path": "src/schema_link/schema.py",
      "blockId": "src/schema_link/schema.py#block3",
      "phase": "03 · Discover and sanitize schema",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Discover only present authorized tables",
      "path": "src/schema_link/schema.py",
      "blockId": "src/schema_link/schema.py#block4",
      "phase": "03 · Discover and sanitize schema",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Read only authorized column metadata",
      "path": "src/schema_link/schema.py",
      "blockId": "src/schema_link/schema.py#block5",
      "phase": "03 · Discover and sanitize schema",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n\n\ndef read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:\n    if table not in available or table not in ALLOWED:\n        raise ValueError(\"Missing or unauthorized table.\")\n    allowed = ALLOWED[table]\n    sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '\n           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')\n    rows = conn.execute(sql, (table, *allowed)).fetchall()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Reject mismatched schemas and unsafe type declarations",
      "path": "src/schema_link/schema.py",
      "blockId": "src/schema_link/schema.py#block6",
      "phase": "03 · Discover and sanitize schema",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n\n\ndef read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:\n    if table not in available or table not in ALLOWED:\n        raise ValueError(\"Missing or unauthorized table.\")\n    allowed = ALLOWED[table]\n    sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '\n           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')\n    rows = conn.execute(sql, (table, *allowed)).fetchall()\n    if {row[0] for row in rows} != set(allowed):\n        raise ValueError(\"Authorized schema columns are missing.\")\n    type_pattern = r\"(?:INTEGER|DATETIME|NVARCHAR\\([1-9][0-9]{0,2}\\)|NUMERIC\\([1-9][0-9]?,[0-9]\\))\"\n    if any(not re.fullmatch(type_pattern, row[1]) for row in rows):\n        raise ValueError(\"Unsupported authorized column type.\")\n    return [Column(name, sql_type, bool(not_null), pk)\n            for name, sql_type, not_null, pk in rows]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Inspect actual single-column foreign keys",
      "path": "src/schema_link/schema.py",
      "blockId": "src/schema_link/schema.py#block7",
      "phase": "03 · Discover and sanitize schema",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n\n\ndef read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:\n    if table not in available or table not in ALLOWED:\n        raise ValueError(\"Missing or unauthorized table.\")\n    allowed = ALLOWED[table]\n    sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '\n           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')\n    rows = conn.execute(sql, (table, *allowed)).fetchall()\n    if {row[0] for row in rows} != set(allowed):\n        raise ValueError(\"Authorized schema columns are missing.\")\n    type_pattern = r\"(?:INTEGER|DATETIME|NVARCHAR\\([1-9][0-9]{0,2}\\)|NUMERIC\\([1-9][0-9]?,[0-9]\\))\"\n    if any(not re.fullmatch(type_pattern, row[1]) for row in rows):\n        raise ValueError(\"Unsupported authorized column type.\")\n    return [Column(name, sql_type, bool(not_null), pk)\n            for name, sql_type, not_null, pk in rows]\n\n\ndef discover_joins(conn: sqlite3.Connection, available: list[str]) -> list[Join]:\n    joins = []\n    tables = tuple(available)\n    for table in available:\n        columns = ALLOWED[table]\n        sql = (f'SELECT \"from\", \"table\", \"to\" FROM pragma_foreign_key_list(?) '\n               f'WHERE \"table\" IN ({placeholders(tables)}) '\n               f'AND \"from\" IN ({placeholders(columns)}) ')\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Keep only complete and authorized foreign-key edges",
      "path": "src/schema_link/schema.py",
      "blockId": "src/schema_link/schema.py#block8",
      "phase": "03 · Discover and sanitize schema",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n\n\ndef read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:\n    if table not in available or table not in ALLOWED:\n        raise ValueError(\"Missing or unauthorized table.\")\n    allowed = ALLOWED[table]\n    sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '\n           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')\n    rows = conn.execute(sql, (table, *allowed)).fetchall()\n    if {row[0] for row in rows} != set(allowed):\n        raise ValueError(\"Authorized schema columns are missing.\")\n    type_pattern = r\"(?:INTEGER|DATETIME|NVARCHAR\\([1-9][0-9]{0,2}\\)|NUMERIC\\([1-9][0-9]?,[0-9]\\))\"\n    if any(not re.fullmatch(type_pattern, row[1]) for row in rows):\n        raise ValueError(\"Unsupported authorized column type.\")\n    return [Column(name, sql_type, bool(not_null), pk)\n            for name, sql_type, not_null, pk in rows]\n\n\ndef discover_joins(conn: sqlite3.Connection, available: list[str]) -> list[Join]:\n    joins = []\n    tables = tuple(available)\n    for table in available:\n        columns = ALLOWED[table]\n        sql = (f'SELECT \"from\", \"table\", \"to\" FROM pragma_foreign_key_list(?) '\n               f'WHERE \"table\" IN ({placeholders(tables)}) '\n               f'AND \"from\" IN ({placeholders(columns)}) ')\n        sql += ('AND id IN (SELECT id FROM pragma_foreign_key_list(?) '\n                'GROUP BY id HAVING COUNT(*) = 1) ORDER BY id')\n        for column, target, target_column in conn.execute(sql, (table, *tables, *columns, table)):\n            if target_column in ALLOWED[target]:\n                joins.append(Join(table, column, target, target_column))\n    return joins\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Generate projected CREATE statements from approved metadata",
      "path": "src/schema_link/schema.py",
      "blockId": "src/schema_link/schema.py#block9",
      "phase": "03 · Discover and sanitize schema",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n\n\ndef read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:\n    if table not in available or table not in ALLOWED:\n        raise ValueError(\"Missing or unauthorized table.\")\n    allowed = ALLOWED[table]\n    sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '\n           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')\n    rows = conn.execute(sql, (table, *allowed)).fetchall()\n    if {row[0] for row in rows} != set(allowed):\n        raise ValueError(\"Authorized schema columns are missing.\")\n    type_pattern = r\"(?:INTEGER|DATETIME|NVARCHAR\\([1-9][0-9]{0,2}\\)|NUMERIC\\([1-9][0-9]?,[0-9]\\))\"\n    if any(not re.fullmatch(type_pattern, row[1]) for row in rows):\n        raise ValueError(\"Unsupported authorized column type.\")\n    return [Column(name, sql_type, bool(not_null), pk)\n            for name, sql_type, not_null, pk in rows]\n\n\ndef discover_joins(conn: sqlite3.Connection, available: list[str]) -> list[Join]:\n    joins = []\n    tables = tuple(available)\n    for table in available:\n        columns = ALLOWED[table]\n        sql = (f'SELECT \"from\", \"table\", \"to\" FROM pragma_foreign_key_list(?) '\n               f'WHERE \"table\" IN ({placeholders(tables)}) '\n               f'AND \"from\" IN ({placeholders(columns)}) ')\n        sql += ('AND id IN (SELECT id FROM pragma_foreign_key_list(?) '\n                'GROUP BY id HAVING COUNT(*) = 1) ORDER BY id')\n        for column, target, target_column in conn.execute(sql, (table, *tables, *columns, table)):\n            if target_column in ALLOWED[target]:\n                joins.append(Join(table, column, target, target_column))\n    return joins\n\n\ndef projected_ddl(table: str, columns: list[Column], joins: list[Join]) -> str:\n    parts = [f\"{quote(c.name)} {c.type}\" + (\" NOT NULL\" if c.not_null else \"\")\n             for c in columns]\n    primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)\n    if primary:\n        parts.append(\"PRIMARY KEY (\" + \", \".join(quote(c.name) for c in primary) + \")\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Include only links inside the selected context",
      "path": "src/schema_link/schema.py",
      "blockId": "src/schema_link/schema.py#block10",
      "phase": "03 · Discover and sanitize schema",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n\n\ndef read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:\n    if table not in available or table not in ALLOWED:\n        raise ValueError(\"Missing or unauthorized table.\")\n    allowed = ALLOWED[table]\n    sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '\n           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')\n    rows = conn.execute(sql, (table, *allowed)).fetchall()\n    if {row[0] for row in rows} != set(allowed):\n        raise ValueError(\"Authorized schema columns are missing.\")\n    type_pattern = r\"(?:INTEGER|DATETIME|NVARCHAR\\([1-9][0-9]{0,2}\\)|NUMERIC\\([1-9][0-9]?,[0-9]\\))\"\n    if any(not re.fullmatch(type_pattern, row[1]) for row in rows):\n        raise ValueError(\"Unsupported authorized column type.\")\n    return [Column(name, sql_type, bool(not_null), pk)\n            for name, sql_type, not_null, pk in rows]\n\n\ndef discover_joins(conn: sqlite3.Connection, available: list[str]) -> list[Join]:\n    joins = []\n    tables = tuple(available)\n    for table in available:\n        columns = ALLOWED[table]\n        sql = (f'SELECT \"from\", \"table\", \"to\" FROM pragma_foreign_key_list(?) '\n               f'WHERE \"table\" IN ({placeholders(tables)}) '\n               f'AND \"from\" IN ({placeholders(columns)}) ')\n        sql += ('AND id IN (SELECT id FROM pragma_foreign_key_list(?) '\n                'GROUP BY id HAVING COUNT(*) = 1) ORDER BY id')\n        for column, target, target_column in conn.execute(sql, (table, *tables, *columns, table)):\n            if target_column in ALLOWED[target]:\n                joins.append(Join(table, column, target, target_column))\n    return joins\n\n\ndef projected_ddl(table: str, columns: list[Column], joins: list[Join]) -> str:\n    parts = [f\"{quote(c.name)} {c.type}\" + (\" NOT NULL\" if c.not_null else \"\")\n             for c in columns]\n    primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)\n    if primary:\n        parts.append(\"PRIMARY KEY (\" + \", \".join(quote(c.name) for c in primary) + \")\")\n    for j in joins:\n        if j.table == table:\n            parts.append(f\"FOREIGN KEY ({quote(j.column)}) REFERENCES {quote(j.target)} ({quote(j.target_column)})\")\n    return f\"CREATE TABLE {quote(table)} (\\n  \" + \",\\n  \".join(parts) + \"\\n)\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Mask unstructured text and retain only safe value shapes",
      "path": "src/schema_link/schema.py",
      "blockId": "src/schema_link/schema.py#block11",
      "phase": "03 · Discover and sanitize schema",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n\n\ndef read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:\n    if table not in available or table not in ALLOWED:\n        raise ValueError(\"Missing or unauthorized table.\")\n    allowed = ALLOWED[table]\n    sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '\n           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')\n    rows = conn.execute(sql, (table, *allowed)).fetchall()\n    if {row[0] for row in rows} != set(allowed):\n        raise ValueError(\"Authorized schema columns are missing.\")\n    type_pattern = r\"(?:INTEGER|DATETIME|NVARCHAR\\([1-9][0-9]{0,2}\\)|NUMERIC\\([1-9][0-9]?,[0-9]\\))\"\n    if any(not re.fullmatch(type_pattern, row[1]) for row in rows):\n        raise ValueError(\"Unsupported authorized column type.\")\n    return [Column(name, sql_type, bool(not_null), pk)\n            for name, sql_type, not_null, pk in rows]\n\n\ndef discover_joins(conn: sqlite3.Connection, available: list[str]) -> list[Join]:\n    joins = []\n    tables = tuple(available)\n    for table in available:\n        columns = ALLOWED[table]\n        sql = (f'SELECT \"from\", \"table\", \"to\" FROM pragma_foreign_key_list(?) '\n               f'WHERE \"table\" IN ({placeholders(tables)}) '\n               f'AND \"from\" IN ({placeholders(columns)}) ')\n        sql += ('AND id IN (SELECT id FROM pragma_foreign_key_list(?) '\n                'GROUP BY id HAVING COUNT(*) = 1) ORDER BY id')\n        for column, target, target_column in conn.execute(sql, (table, *tables, *columns, table)):\n            if target_column in ALLOWED[target]:\n                joins.append(Join(table, column, target, target_column))\n    return joins\n\n\ndef projected_ddl(table: str, columns: list[Column], joins: list[Join]) -> str:\n    parts = [f\"{quote(c.name)} {c.type}\" + (\" NOT NULL\" if c.not_null else \"\")\n             for c in columns]\n    primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)\n    if primary:\n        parts.append(\"PRIMARY KEY (\" + \", \".join(quote(c.name) for c in primary) + \")\")\n    for j in joins:\n        if j.table == table:\n            parts.append(f\"FOREIGN KEY ({quote(j.column)}) REFERENCES {quote(j.target)} ({quote(j.target_column)})\")\n    return f\"CREATE TABLE {quote(table)} (\\n  \" + \",\\n  \".join(parts) + \"\\n)\"\n\n\ndef sanitize(value, column: Column):\n    if value is None:\n        return None\n    if column.type.startswith((\"INTEGER\", \"NUMERIC\")) and type(value) in (int, float):\n        return value if math.isfinite(value) else \"<redacted>\"\n    if column.type == \"DATETIME\" and isinstance(value, str):\n        if re.fullmatch(r\"\\d{4}-\\d{2}-\\d{2}(?:[ T]\\d{2}:\\d{2}:\\d{2})?\", value):\n            try:\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Validate dates and redact all other text",
      "path": "src/schema_link/schema.py",
      "blockId": "src/schema_link/schema.py#block12",
      "phase": "03 · Discover and sanitize schema",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n\n\ndef read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:\n    if table not in available or table not in ALLOWED:\n        raise ValueError(\"Missing or unauthorized table.\")\n    allowed = ALLOWED[table]\n    sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '\n           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')\n    rows = conn.execute(sql, (table, *allowed)).fetchall()\n    if {row[0] for row in rows} != set(allowed):\n        raise ValueError(\"Authorized schema columns are missing.\")\n    type_pattern = r\"(?:INTEGER|DATETIME|NVARCHAR\\([1-9][0-9]{0,2}\\)|NUMERIC\\([1-9][0-9]?,[0-9]\\))\"\n    if any(not re.fullmatch(type_pattern, row[1]) for row in rows):\n        raise ValueError(\"Unsupported authorized column type.\")\n    return [Column(name, sql_type, bool(not_null), pk)\n            for name, sql_type, not_null, pk in rows]\n\n\ndef discover_joins(conn: sqlite3.Connection, available: list[str]) -> list[Join]:\n    joins = []\n    tables = tuple(available)\n    for table in available:\n        columns = ALLOWED[table]\n        sql = (f'SELECT \"from\", \"table\", \"to\" FROM pragma_foreign_key_list(?) '\n               f'WHERE \"table\" IN ({placeholders(tables)}) '\n               f'AND \"from\" IN ({placeholders(columns)}) ')\n        sql += ('AND id IN (SELECT id FROM pragma_foreign_key_list(?) '\n                'GROUP BY id HAVING COUNT(*) = 1) ORDER BY id')\n        for column, target, target_column in conn.execute(sql, (table, *tables, *columns, table)):\n            if target_column in ALLOWED[target]:\n                joins.append(Join(table, column, target, target_column))\n    return joins\n\n\ndef projected_ddl(table: str, columns: list[Column], joins: list[Join]) -> str:\n    parts = [f\"{quote(c.name)} {c.type}\" + (\" NOT NULL\" if c.not_null else \"\")\n             for c in columns]\n    primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)\n    if primary:\n        parts.append(\"PRIMARY KEY (\" + \", \".join(quote(c.name) for c in primary) + \")\")\n    for j in joins:\n        if j.table == table:\n            parts.append(f\"FOREIGN KEY ({quote(j.column)}) REFERENCES {quote(j.target)} ({quote(j.target_column)})\")\n    return f\"CREATE TABLE {quote(table)} (\\n  \" + \",\\n  \".join(parts) + \"\\n)\"\n\n\ndef sanitize(value, column: Column):\n    if value is None:\n        return None\n    if column.type.startswith((\"INTEGER\", \"NUMERIC\")) and type(value) in (int, float):\n        return value if math.isfinite(value) else \"<redacted>\"\n    if column.type == \"DATETIME\" and isinstance(value, str):\n        if re.fullmatch(r\"\\d{4}-\\d{2}-\\d{2}(?:[ T]\\d{2}:\\d{2}:\\d{2})?\", value):\n            try:\n                return date.fromisoformat(value[:10]).isoformat()\n            except ValueError:\n                pass\n    return \"<redacted>\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Construct a bounded explicit-column sample query",
      "path": "src/schema_link/schema.py",
      "blockId": "src/schema_link/schema.py#block13",
      "phase": "03 · Discover and sanitize schema",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n\n\ndef read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:\n    if table not in available or table not in ALLOWED:\n        raise ValueError(\"Missing or unauthorized table.\")\n    allowed = ALLOWED[table]\n    sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '\n           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')\n    rows = conn.execute(sql, (table, *allowed)).fetchall()\n    if {row[0] for row in rows} != set(allowed):\n        raise ValueError(\"Authorized schema columns are missing.\")\n    type_pattern = r\"(?:INTEGER|DATETIME|NVARCHAR\\([1-9][0-9]{0,2}\\)|NUMERIC\\([1-9][0-9]?,[0-9]\\))\"\n    if any(not re.fullmatch(type_pattern, row[1]) for row in rows):\n        raise ValueError(\"Unsupported authorized column type.\")\n    return [Column(name, sql_type, bool(not_null), pk)\n            for name, sql_type, not_null, pk in rows]\n\n\ndef discover_joins(conn: sqlite3.Connection, available: list[str]) -> list[Join]:\n    joins = []\n    tables = tuple(available)\n    for table in available:\n        columns = ALLOWED[table]\n        sql = (f'SELECT \"from\", \"table\", \"to\" FROM pragma_foreign_key_list(?) '\n               f'WHERE \"table\" IN ({placeholders(tables)}) '\n               f'AND \"from\" IN ({placeholders(columns)}) ')\n        sql += ('AND id IN (SELECT id FROM pragma_foreign_key_list(?) '\n                'GROUP BY id HAVING COUNT(*) = 1) ORDER BY id')\n        for column, target, target_column in conn.execute(sql, (table, *tables, *columns, table)):\n            if target_column in ALLOWED[target]:\n                joins.append(Join(table, column, target, target_column))\n    return joins\n\n\ndef projected_ddl(table: str, columns: list[Column], joins: list[Join]) -> str:\n    parts = [f\"{quote(c.name)} {c.type}\" + (\" NOT NULL\" if c.not_null else \"\")\n             for c in columns]\n    primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)\n    if primary:\n        parts.append(\"PRIMARY KEY (\" + \", \".join(quote(c.name) for c in primary) + \")\")\n    for j in joins:\n        if j.table == table:\n            parts.append(f\"FOREIGN KEY ({quote(j.column)}) REFERENCES {quote(j.target)} ({quote(j.target_column)})\")\n    return f\"CREATE TABLE {quote(table)} (\\n  \" + \",\\n  \".join(parts) + \"\\n)\"\n\n\ndef sanitize(value, column: Column):\n    if value is None:\n        return None\n    if column.type.startswith((\"INTEGER\", \"NUMERIC\")) and type(value) in (int, float):\n        return value if math.isfinite(value) else \"<redacted>\"\n    if column.type == \"DATETIME\" and isinstance(value, str):\n        if re.fullmatch(r\"\\d{4}-\\d{2}-\\d{2}(?:[ T]\\d{2}:\\d{2}:\\d{2})?\", value):\n            try:\n                return date.fromisoformat(value[:10]).isoformat()\n            except ValueError:\n                pass\n    return \"<redacted>\"\n\n\ndef sample_rows(conn: sqlite3.Connection, table: str, columns: list[Column]) -> list[list]:\n    if table not in ALLOWED or {c.name for c in columns} != set(ALLOWED[table]):\n        raise ValueError(\"Unauthorized sample projection.\")\n    primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)\n    if not primary:\n        raise ValueError(\"Sample requires a primary key.\")\n    projection = \", \".join(quote(c.name) for c in columns)\n    ordering = \", \".join(quote(c.name) for c in primary)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Read at most three rows and sanitize every value",
      "path": "src/schema_link/schema.py",
      "blockId": "src/schema_link/schema.py#block14",
      "phase": "03 · Discover and sanitize schema",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n\n\ndef read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:\n    if table not in available or table not in ALLOWED:\n        raise ValueError(\"Missing or unauthorized table.\")\n    allowed = ALLOWED[table]\n    sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '\n           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')\n    rows = conn.execute(sql, (table, *allowed)).fetchall()\n    if {row[0] for row in rows} != set(allowed):\n        raise ValueError(\"Authorized schema columns are missing.\")\n    type_pattern = r\"(?:INTEGER|DATETIME|NVARCHAR\\([1-9][0-9]{0,2}\\)|NUMERIC\\([1-9][0-9]?,[0-9]\\))\"\n    if any(not re.fullmatch(type_pattern, row[1]) for row in rows):\n        raise ValueError(\"Unsupported authorized column type.\")\n    return [Column(name, sql_type, bool(not_null), pk)\n            for name, sql_type, not_null, pk in rows]\n\n\ndef discover_joins(conn: sqlite3.Connection, available: list[str]) -> list[Join]:\n    joins = []\n    tables = tuple(available)\n    for table in available:\n        columns = ALLOWED[table]\n        sql = (f'SELECT \"from\", \"table\", \"to\" FROM pragma_foreign_key_list(?) '\n               f'WHERE \"table\" IN ({placeholders(tables)}) '\n               f'AND \"from\" IN ({placeholders(columns)}) ')\n        sql += ('AND id IN (SELECT id FROM pragma_foreign_key_list(?) '\n                'GROUP BY id HAVING COUNT(*) = 1) ORDER BY id')\n        for column, target, target_column in conn.execute(sql, (table, *tables, *columns, table)):\n            if target_column in ALLOWED[target]:\n                joins.append(Join(table, column, target, target_column))\n    return joins\n\n\ndef projected_ddl(table: str, columns: list[Column], joins: list[Join]) -> str:\n    parts = [f\"{quote(c.name)} {c.type}\" + (\" NOT NULL\" if c.not_null else \"\")\n             for c in columns]\n    primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)\n    if primary:\n        parts.append(\"PRIMARY KEY (\" + \", \".join(quote(c.name) for c in primary) + \")\")\n    for j in joins:\n        if j.table == table:\n            parts.append(f\"FOREIGN KEY ({quote(j.column)}) REFERENCES {quote(j.target)} ({quote(j.target_column)})\")\n    return f\"CREATE TABLE {quote(table)} (\\n  \" + \",\\n  \".join(parts) + \"\\n)\"\n\n\ndef sanitize(value, column: Column):\n    if value is None:\n        return None\n    if column.type.startswith((\"INTEGER\", \"NUMERIC\")) and type(value) in (int, float):\n        return value if math.isfinite(value) else \"<redacted>\"\n    if column.type == \"DATETIME\" and isinstance(value, str):\n        if re.fullmatch(r\"\\d{4}-\\d{2}-\\d{2}(?:[ T]\\d{2}:\\d{2}:\\d{2})?\", value):\n            try:\n                return date.fromisoformat(value[:10]).isoformat()\n            except ValueError:\n                pass\n    return \"<redacted>\"\n\n\ndef sample_rows(conn: sqlite3.Connection, table: str, columns: list[Column]) -> list[list]:\n    if table not in ALLOWED or {c.name for c in columns} != set(ALLOWED[table]):\n        raise ValueError(\"Unauthorized sample projection.\")\n    primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)\n    if not primary:\n        raise ValueError(\"Sample requires a primary key.\")\n    projection = \", \".join(quote(c.name) for c in columns)\n    ordering = \", \".join(quote(c.name) for c in primary)\n    sql = f\"SELECT {projection} FROM {quote(table)} ORDER BY {ordering} LIMIT ?\"\n    rows = conn.execute(sql, (MAX_SAMPLES,)).fetchall()\n    return [[sanitize(value, column) for value, column in zip(row, columns)]\n            for row in rows]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Assemble the selected table's authorized schema and samples",
      "path": "src/schema_link/schema.py",
      "blockId": "src/schema_link/schema.py#block15",
      "phase": "03 · Discover and sanitize schema",
      "snapshot": "import math\nimport re\nimport sqlite3\nfrom dataclasses import dataclass, asdict\nfrom datetime import date\n\nfrom .policy import ALLOWED, MAX_SAMPLES, quote, placeholders\n\n\n@dataclass(frozen=True)\nclass Column:\n    name: str\n    type: str\n    not_null: bool\n    pk: int\n\n\n@dataclass(frozen=True)\nclass Join:\n    table: str\n    column: str\n    target: str\n    target_column: str\n\n\ndef discover_tables(conn: sqlite3.Connection) -> list[str]:\n    allowed = tuple(ALLOWED)\n    sql = f\"SELECT name FROM sqlite_schema WHERE type = 'table' AND name IN ({placeholders(allowed)}) ORDER BY name\"\n    return [row[0] for row in conn.execute(sql, allowed)]\n\n\ndef read_columns(conn: sqlite3.Connection, table: str, available: list[str]) -> list[Column]:\n    if table not in available or table not in ALLOWED:\n        raise ValueError(\"Missing or unauthorized table.\")\n    allowed = ALLOWED[table]\n    sql = (f'SELECT name, type, \"notnull\", pk FROM pragma_table_info(?) '\n           f'WHERE name IN ({placeholders(allowed)}) ORDER BY cid')\n    rows = conn.execute(sql, (table, *allowed)).fetchall()\n    if {row[0] for row in rows} != set(allowed):\n        raise ValueError(\"Authorized schema columns are missing.\")\n    type_pattern = r\"(?:INTEGER|DATETIME|NVARCHAR\\([1-9][0-9]{0,2}\\)|NUMERIC\\([1-9][0-9]?,[0-9]\\))\"\n    if any(not re.fullmatch(type_pattern, row[1]) for row in rows):\n        raise ValueError(\"Unsupported authorized column type.\")\n    return [Column(name, sql_type, bool(not_null), pk)\n            for name, sql_type, not_null, pk in rows]\n\n\ndef discover_joins(conn: sqlite3.Connection, available: list[str]) -> list[Join]:\n    joins = []\n    tables = tuple(available)\n    for table in available:\n        columns = ALLOWED[table]\n        sql = (f'SELECT \"from\", \"table\", \"to\" FROM pragma_foreign_key_list(?) '\n               f'WHERE \"table\" IN ({placeholders(tables)}) '\n               f'AND \"from\" IN ({placeholders(columns)}) ')\n        sql += ('AND id IN (SELECT id FROM pragma_foreign_key_list(?) '\n                'GROUP BY id HAVING COUNT(*) = 1) ORDER BY id')\n        for column, target, target_column in conn.execute(sql, (table, *tables, *columns, table)):\n            if target_column in ALLOWED[target]:\n                joins.append(Join(table, column, target, target_column))\n    return joins\n\n\ndef projected_ddl(table: str, columns: list[Column], joins: list[Join]) -> str:\n    parts = [f\"{quote(c.name)} {c.type}\" + (\" NOT NULL\" if c.not_null else \"\")\n             for c in columns]\n    primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)\n    if primary:\n        parts.append(\"PRIMARY KEY (\" + \", \".join(quote(c.name) for c in primary) + \")\")\n    for j in joins:\n        if j.table == table:\n            parts.append(f\"FOREIGN KEY ({quote(j.column)}) REFERENCES {quote(j.target)} ({quote(j.target_column)})\")\n    return f\"CREATE TABLE {quote(table)} (\\n  \" + \",\\n  \".join(parts) + \"\\n)\"\n\n\ndef sanitize(value, column: Column):\n    if value is None:\n        return None\n    if column.type.startswith((\"INTEGER\", \"NUMERIC\")) and type(value) in (int, float):\n        return value if math.isfinite(value) else \"<redacted>\"\n    if column.type == \"DATETIME\" and isinstance(value, str):\n        if re.fullmatch(r\"\\d{4}-\\d{2}-\\d{2}(?:[ T]\\d{2}:\\d{2}:\\d{2})?\", value):\n            try:\n                return date.fromisoformat(value[:10]).isoformat()\n            except ValueError:\n                pass\n    return \"<redacted>\"\n\n\ndef sample_rows(conn: sqlite3.Connection, table: str, columns: list[Column]) -> list[list]:\n    if table not in ALLOWED or {c.name for c in columns} != set(ALLOWED[table]):\n        raise ValueError(\"Unauthorized sample projection.\")\n    primary = sorted((c for c in columns if c.pk), key=lambda c: c.pk)\n    if not primary:\n        raise ValueError(\"Sample requires a primary key.\")\n    projection = \", \".join(quote(c.name) for c in columns)\n    ordering = \", \".join(quote(c.name) for c in primary)\n    sql = f\"SELECT {projection} FROM {quote(table)} ORDER BY {ordering} LIMIT ?\"\n    rows = conn.execute(sql, (MAX_SAMPLES,)).fetchall()\n    return [[sanitize(value, column) for value, column in zip(row, columns)]\n            for row in rows]\n\n\ndef table_context(conn, table: str, available: list[str], joins: list[Join]) -> dict:\n    columns = read_columns(conn, table, available)\n    return {\"table\": table, \"create_table\": projected_ddl(table, columns, joins),\n            \"columns\": [asdict(column) for column in columns],\n            \"sample_rows\": sample_rows(conn, table, columns)}\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/schema_link/selection.py",
      "kind": "file",
      "title": "Create the typed table selection module",
      "path": "src/schema_link/selection.py",
      "blockId": null,
      "phase": "04 · Validate selection and join paths",
      "snapshot": "",
      "command": "touch src/schema_link/selection.py",
      "output": "Expected: empty src/schema_link/selection.py created."
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Import graph and structured-output dependencies",
      "path": "src/schema_link/selection.py",
      "blockId": "src/schema_link/selection.py#block1",
      "phase": "04 · Validate selection and join paths",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Define strict structured output for table selection",
      "path": "src/schema_link/selection.py",
      "blockId": "src/schema_link/selection.py#block2",
      "phase": "04 · Validate selection and join paths",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Parse candidate JSON and reject invalid or duplicate tables",
      "path": "src/schema_link/selection.py",
      "blockId": "src/schema_link/selection.py#block3",
      "phase": "04 · Validate selection and join paths",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Require unique canonical table names",
      "path": "src/schema_link/selection.py",
      "blockId": "src/schema_link/selection.py#block4",
      "phase": "04 · Validate selection and join paths",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n    if len(set(selection.tables)) != len(selection.tables):\n        raise ValueError(\"Duplicate table selection.\")\n    return selection\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Extract table and column references from trusted glossary formulas",
      "path": "src/schema_link/selection.py",
      "blockId": "src/schema_link/selection.py#block5",
      "phase": "04 · Validate selection and join paths",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n    if len(set(selection.tables)) != len(selection.tables):\n        raise ValueError(\"Duplicate table selection.\")\n    return selection\n\n\ndef qualified_refs(text: str) -> set[tuple[str, str]]:\n    return set(re.findall(r\"([A-Za-z_][A-Za-z0-9_]*)\\.([A-Za-z_][A-Za-z0-9_]*)\", text))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Declare simple temporal context cues",
      "path": "src/schema_link/selection.py",
      "blockId": "src/schema_link/selection.py#block6",
      "phase": "04 · Validate selection and join paths",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n    if len(set(selection.tables)) != len(selection.tables):\n        raise ValueError(\"Duplicate table selection.\")\n    return selection\n\n\ndef qualified_refs(text: str) -> set[tuple[str, str]]:\n    return set(re.findall(r\"([A-Za-z_][A-Za-z0-9_]*)\\.([A-Za-z_][A-Za-z0-9_]*)\", text))\n\n\nTIME_WORDS = {\"year\", \"years\", \"month\", \"months\", \"week\", \"weeks\", \"day\", \"days\",\n              \"quarter\", \"quarters\", \"recent\", \"recently\", \"today\", \"yesterday\", \"since\", \"date\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Derive required roots from approved matching definitions",
      "path": "src/schema_link/selection.py",
      "blockId": "src/schema_link/selection.py#block7",
      "phase": "04 · Validate selection and join paths",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n    if len(set(selection.tables)) != len(selection.tables):\n        raise ValueError(\"Duplicate table selection.\")\n    return selection\n\n\ndef qualified_refs(text: str) -> set[tuple[str, str]]:\n    return set(re.findall(r\"([A-Za-z_][A-Za-z0-9_]*)\\.([A-Za-z_][A-Za-z0-9_]*)\", text))\n\n\nTIME_WORDS = {\"year\", \"years\", \"month\", \"months\", \"week\", \"weeks\", \"day\", \"days\",\n              \"quarter\", \"quarters\", \"recent\", \"recently\", \"today\", \"yesterday\", \"since\", \"date\"}\n\n\ndef required_tables(matches: list[dict], question: str) -> set[str]:\n    required = set()\n    for item in matches:\n        dependencies = {tuple(name.split(\".\")) for name in item[\"dependencies\"]}\n        refs = qualified_refs(item[\"formula\"]) | qualified_refs(item[\"date_rule\"])\n        if not refs or not refs <= dependencies:\n            raise ValueError(\"Glossary formula references are inconsistent.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Enforce approved columns and add temporal invoice context",
      "path": "src/schema_link/selection.py",
      "blockId": "src/schema_link/selection.py#block8",
      "phase": "04 · Validate selection and join paths",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n    if len(set(selection.tables)) != len(selection.tables):\n        raise ValueError(\"Duplicate table selection.\")\n    return selection\n\n\ndef qualified_refs(text: str) -> set[tuple[str, str]]:\n    return set(re.findall(r\"([A-Za-z_][A-Za-z0-9_]*)\\.([A-Za-z_][A-Za-z0-9_]*)\", text))\n\n\nTIME_WORDS = {\"year\", \"years\", \"month\", \"months\", \"week\", \"weeks\", \"day\", \"days\",\n              \"quarter\", \"quarters\", \"recent\", \"recently\", \"today\", \"yesterday\", \"since\", \"date\"}\n\n\ndef required_tables(matches: list[dict], question: str) -> set[str]:\n    required = set()\n    for item in matches:\n        dependencies = {tuple(name.split(\".\")) for name in item[\"dependencies\"]}\n        refs = qualified_refs(item[\"formula\"]) | qualified_refs(item[\"date_rule\"])\n        if not refs or not refs <= dependencies:\n            raise ValueError(\"Glossary formula references are inconsistent.\")\n        if any(table not in ALLOWED or column not in ALLOWED[table] for table, column in dependencies):\n            raise ValueError(\"Glossary references unauthorized columns.\")\n        required.update(table for table, _ in refs)\n    words = set(tokens(question))\n    if \"InvoiceLine\" in required and (words & TIME_WORDS or any(re.fullmatch(r\"20[0-9]{2}\", word) for word in words)):\n        required.add(\"Invoice\")\n    return required\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Build an undirected graph from actual allowed keys",
      "path": "src/schema_link/selection.py",
      "blockId": "src/schema_link/selection.py#block9",
      "phase": "04 · Validate selection and join paths",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n    if len(set(selection.tables)) != len(selection.tables):\n        raise ValueError(\"Duplicate table selection.\")\n    return selection\n\n\ndef qualified_refs(text: str) -> set[tuple[str, str]]:\n    return set(re.findall(r\"([A-Za-z_][A-Za-z0-9_]*)\\.([A-Za-z_][A-Za-z0-9_]*)\", text))\n\n\nTIME_WORDS = {\"year\", \"years\", \"month\", \"months\", \"week\", \"weeks\", \"day\", \"days\",\n              \"quarter\", \"quarters\", \"recent\", \"recently\", \"today\", \"yesterday\", \"since\", \"date\"}\n\n\ndef required_tables(matches: list[dict], question: str) -> set[str]:\n    required = set()\n    for item in matches:\n        dependencies = {tuple(name.split(\".\")) for name in item[\"dependencies\"]}\n        refs = qualified_refs(item[\"formula\"]) | qualified_refs(item[\"date_rule\"])\n        if not refs or not refs <= dependencies:\n            raise ValueError(\"Glossary formula references are inconsistent.\")\n        if any(table not in ALLOWED or column not in ALLOWED[table] for table, column in dependencies):\n            raise ValueError(\"Glossary references unauthorized columns.\")\n        required.update(table for table, _ in refs)\n    words = set(tokens(question))\n    if \"InvoiceLine\" in required and (words & TIME_WORDS or any(re.fullmatch(r\"20[0-9]{2}\", word) for word in words)):\n        required.add(\"Invoice\")\n    return required\n\n\ndef neighbors(available: list[str], joins: list[Join]) -> dict[str, set[str]]:\n    graph = {table: set() for table in available}\n    for join in joins:\n        graph[join.table].add(join.target)\n        graph[join.target].add(join.table)\n    return graph\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Start breadth-first search from connected tables",
      "path": "src/schema_link/selection.py",
      "blockId": "src/schema_link/selection.py#block10",
      "phase": "04 · Validate selection and join paths",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n    if len(set(selection.tables)) != len(selection.tables):\n        raise ValueError(\"Duplicate table selection.\")\n    return selection\n\n\ndef qualified_refs(text: str) -> set[tuple[str, str]]:\n    return set(re.findall(r\"([A-Za-z_][A-Za-z0-9_]*)\\.([A-Za-z_][A-Za-z0-9_]*)\", text))\n\n\nTIME_WORDS = {\"year\", \"years\", \"month\", \"months\", \"week\", \"weeks\", \"day\", \"days\",\n              \"quarter\", \"quarters\", \"recent\", \"recently\", \"today\", \"yesterday\", \"since\", \"date\"}\n\n\ndef required_tables(matches: list[dict], question: str) -> set[str]:\n    required = set()\n    for item in matches:\n        dependencies = {tuple(name.split(\".\")) for name in item[\"dependencies\"]}\n        refs = qualified_refs(item[\"formula\"]) | qualified_refs(item[\"date_rule\"])\n        if not refs or not refs <= dependencies:\n            raise ValueError(\"Glossary formula references are inconsistent.\")\n        if any(table not in ALLOWED or column not in ALLOWED[table] for table, column in dependencies):\n            raise ValueError(\"Glossary references unauthorized columns.\")\n        required.update(table for table, _ in refs)\n    words = set(tokens(question))\n    if \"InvoiceLine\" in required and (words & TIME_WORDS or any(re.fullmatch(r\"20[0-9]{2}\", word) for word in words)):\n        required.add(\"Invoice\")\n    return required\n\n\ndef neighbors(available: list[str], joins: list[Join]) -> dict[str, set[str]]:\n    graph = {table: set() for table in available}\n    for join in joins:\n        graph[join.table].add(join.target)\n        graph[join.target].add(join.table)\n    return graph\n\n\ndef shortest_path(graph: dict[str, set[str]], starts: set[str], target: str) -> list[str]:\n    queue = deque([table] for table in sorted(starts))\n    visited = set(starts)\n    while queue:\n        path = queue.popleft()\n        if path[-1] == target:\n            return path\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Expand only unseen reachable authorized neighbors",
      "path": "src/schema_link/selection.py",
      "blockId": "src/schema_link/selection.py#block11",
      "phase": "04 · Validate selection and join paths",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n    if len(set(selection.tables)) != len(selection.tables):\n        raise ValueError(\"Duplicate table selection.\")\n    return selection\n\n\ndef qualified_refs(text: str) -> set[tuple[str, str]]:\n    return set(re.findall(r\"([A-Za-z_][A-Za-z0-9_]*)\\.([A-Za-z_][A-Za-z0-9_]*)\", text))\n\n\nTIME_WORDS = {\"year\", \"years\", \"month\", \"months\", \"week\", \"weeks\", \"day\", \"days\",\n              \"quarter\", \"quarters\", \"recent\", \"recently\", \"today\", \"yesterday\", \"since\", \"date\"}\n\n\ndef required_tables(matches: list[dict], question: str) -> set[str]:\n    required = set()\n    for item in matches:\n        dependencies = {tuple(name.split(\".\")) for name in item[\"dependencies\"]}\n        refs = qualified_refs(item[\"formula\"]) | qualified_refs(item[\"date_rule\"])\n        if not refs or not refs <= dependencies:\n            raise ValueError(\"Glossary formula references are inconsistent.\")\n        if any(table not in ALLOWED or column not in ALLOWED[table] for table, column in dependencies):\n            raise ValueError(\"Glossary references unauthorized columns.\")\n        required.update(table for table, _ in refs)\n    words = set(tokens(question))\n    if \"InvoiceLine\" in required and (words & TIME_WORDS or any(re.fullmatch(r\"20[0-9]{2}\", word) for word in words)):\n        required.add(\"Invoice\")\n    return required\n\n\ndef neighbors(available: list[str], joins: list[Join]) -> dict[str, set[str]]:\n    graph = {table: set() for table in available}\n    for join in joins:\n        graph[join.table].add(join.target)\n        graph[join.target].add(join.table)\n    return graph\n\n\ndef shortest_path(graph: dict[str, set[str]], starts: set[str], target: str) -> list[str]:\n    queue = deque([table] for table in sorted(starts))\n    visited = set(starts)\n    while queue:\n        path = queue.popleft()\n        if path[-1] == target:\n            return path\n        for neighbor in sorted(graph[path[-1]] - visited):\n            visited.add(neighbor)\n            queue.append([*path, neighbor])\n    raise ValueError(\"No authorized join path connects required tables.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Connect required roots with the actual join bridges",
      "path": "src/schema_link/selection.py",
      "blockId": "src/schema_link/selection.py#block12",
      "phase": "04 · Validate selection and join paths",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n    if len(set(selection.tables)) != len(selection.tables):\n        raise ValueError(\"Duplicate table selection.\")\n    return selection\n\n\ndef qualified_refs(text: str) -> set[tuple[str, str]]:\n    return set(re.findall(r\"([A-Za-z_][A-Za-z0-9_]*)\\.([A-Za-z_][A-Za-z0-9_]*)\", text))\n\n\nTIME_WORDS = {\"year\", \"years\", \"month\", \"months\", \"week\", \"weeks\", \"day\", \"days\",\n              \"quarter\", \"quarters\", \"recent\", \"recently\", \"today\", \"yesterday\", \"since\", \"date\"}\n\n\ndef required_tables(matches: list[dict], question: str) -> set[str]:\n    required = set()\n    for item in matches:\n        dependencies = {tuple(name.split(\".\")) for name in item[\"dependencies\"]}\n        refs = qualified_refs(item[\"formula\"]) | qualified_refs(item[\"date_rule\"])\n        if not refs or not refs <= dependencies:\n            raise ValueError(\"Glossary formula references are inconsistent.\")\n        if any(table not in ALLOWED or column not in ALLOWED[table] for table, column in dependencies):\n            raise ValueError(\"Glossary references unauthorized columns.\")\n        required.update(table for table, _ in refs)\n    words = set(tokens(question))\n    if \"InvoiceLine\" in required and (words & TIME_WORDS or any(re.fullmatch(r\"20[0-9]{2}\", word) for word in words)):\n        required.add(\"Invoice\")\n    return required\n\n\ndef neighbors(available: list[str], joins: list[Join]) -> dict[str, set[str]]:\n    graph = {table: set() for table in available}\n    for join in joins:\n        graph[join.table].add(join.target)\n        graph[join.target].add(join.table)\n    return graph\n\n\ndef shortest_path(graph: dict[str, set[str]], starts: set[str], target: str) -> list[str]:\n    queue = deque([table] for table in sorted(starts))\n    visited = set(starts)\n    while queue:\n        path = queue.popleft()\n        if path[-1] == target:\n            return path\n        for neighbor in sorted(graph[path[-1]] - visited):\n            visited.add(neighbor)\n            queue.append([*path, neighbor])\n    raise ValueError(\"No authorized join path connects required tables.\")\n\n\ndef connect_roots(required: set[str], available: list[str], joins: list[Join]) -> set[str]:\n    if not required or not required <= set(available):\n        raise ValueError(\"Required table is missing or unauthorized.\")\n    graph = neighbors(available, joins)\n    connected = {min(required)}\n    for target in sorted(required - connected):\n        connected.update(shortest_path(graph, connected, target))\n    return connected\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Validate proposed names and require all formula root tables",
      "path": "src/schema_link/selection.py",
      "blockId": "src/schema_link/selection.py#block13",
      "phase": "04 · Validate selection and join paths",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n    if len(set(selection.tables)) != len(selection.tables):\n        raise ValueError(\"Duplicate table selection.\")\n    return selection\n\n\ndef qualified_refs(text: str) -> set[tuple[str, str]]:\n    return set(re.findall(r\"([A-Za-z_][A-Za-z0-9_]*)\\.([A-Za-z_][A-Za-z0-9_]*)\", text))\n\n\nTIME_WORDS = {\"year\", \"years\", \"month\", \"months\", \"week\", \"weeks\", \"day\", \"days\",\n              \"quarter\", \"quarters\", \"recent\", \"recently\", \"today\", \"yesterday\", \"since\", \"date\"}\n\n\ndef required_tables(matches: list[dict], question: str) -> set[str]:\n    required = set()\n    for item in matches:\n        dependencies = {tuple(name.split(\".\")) for name in item[\"dependencies\"]}\n        refs = qualified_refs(item[\"formula\"]) | qualified_refs(item[\"date_rule\"])\n        if not refs or not refs <= dependencies:\n            raise ValueError(\"Glossary formula references are inconsistent.\")\n        if any(table not in ALLOWED or column not in ALLOWED[table] for table, column in dependencies):\n            raise ValueError(\"Glossary references unauthorized columns.\")\n        required.update(table for table, _ in refs)\n    words = set(tokens(question))\n    if \"InvoiceLine\" in required and (words & TIME_WORDS or any(re.fullmatch(r\"20[0-9]{2}\", word) for word in words)):\n        required.add(\"Invoice\")\n    return required\n\n\ndef neighbors(available: list[str], joins: list[Join]) -> dict[str, set[str]]:\n    graph = {table: set() for table in available}\n    for join in joins:\n        graph[join.table].add(join.target)\n        graph[join.target].add(join.table)\n    return graph\n\n\ndef shortest_path(graph: dict[str, set[str]], starts: set[str], target: str) -> list[str]:\n    queue = deque([table] for table in sorted(starts))\n    visited = set(starts)\n    while queue:\n        path = queue.popleft()\n        if path[-1] == target:\n            return path\n        for neighbor in sorted(graph[path[-1]] - visited):\n            visited.add(neighbor)\n            queue.append([*path, neighbor])\n    raise ValueError(\"No authorized join path connects required tables.\")\n\n\ndef connect_roots(required: set[str], available: list[str], joins: list[Join]) -> set[str]:\n    if not required or not required <= set(available):\n        raise ValueError(\"Required table is missing or unauthorized.\")\n    graph = neighbors(available, joins)\n    connected = {min(required)}\n    for target in sorted(required - connected):\n        connected.update(shortest_path(graph, connected, target))\n    return connected\n\n\ndef plan(selection: TableSelection, required: set[str], available: list[str], joins: list[Join]) -> dict:\n    proposed = set(selection.tables)\n    if not proposed <= set(available):\n        raise ValueError(\"Selection contains a missing or unauthorized table.\")\n    if not required <= proposed:\n        raise ValueError(\"Selection omits a required formula table.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Add missing bridges and reject irrelevant approved tables",
      "path": "src/schema_link/selection.py",
      "blockId": "src/schema_link/selection.py#block14",
      "phase": "04 · Validate selection and join paths",
      "snapshot": "import re\nfrom collections import deque\n\nfrom pydantic import BaseModel, ConfigDict, Field, ValidationError\nfrom structured_output.schema import LanguageFact\nfrom business_glossary.catalog import tokens\n\nfrom .policy import ALLOWED, MAX_TABLES, MAX_SELECTION_BYTES\nfrom .schema import Join\n\n\nclass TableSelection(BaseModel):\n    model_config = ConfigDict(**LanguageFact.model_config)\n    tables: list[str] = Field(min_length=1, max_length=MAX_TABLES)\n\n\ndef parse_selection(raw: str) -> TableSelection:\n    if not isinstance(raw, str) or len(raw.encode(\"utf-8\")) > MAX_SELECTION_BYTES:\n        raise ValueError(\"Table selection exceeds its byte limit.\")\n    try:\n        selection = TableSelection.model_validate_json(raw)\n    except ValidationError:\n        raise ValueError(\"Invalid table selection JSON.\") from None\n    if len(set(selection.tables)) != len(selection.tables):\n        raise ValueError(\"Duplicate table selection.\")\n    return selection\n\n\ndef qualified_refs(text: str) -> set[tuple[str, str]]:\n    return set(re.findall(r\"([A-Za-z_][A-Za-z0-9_]*)\\.([A-Za-z_][A-Za-z0-9_]*)\", text))\n\n\nTIME_WORDS = {\"year\", \"years\", \"month\", \"months\", \"week\", \"weeks\", \"day\", \"days\",\n              \"quarter\", \"quarters\", \"recent\", \"recently\", \"today\", \"yesterday\", \"since\", \"date\"}\n\n\ndef required_tables(matches: list[dict], question: str) -> set[str]:\n    required = set()\n    for item in matches:\n        dependencies = {tuple(name.split(\".\")) for name in item[\"dependencies\"]}\n        refs = qualified_refs(item[\"formula\"]) | qualified_refs(item[\"date_rule\"])\n        if not refs or not refs <= dependencies:\n            raise ValueError(\"Glossary formula references are inconsistent.\")\n        if any(table not in ALLOWED or column not in ALLOWED[table] for table, column in dependencies):\n            raise ValueError(\"Glossary references unauthorized columns.\")\n        required.update(table for table, _ in refs)\n    words = set(tokens(question))\n    if \"InvoiceLine\" in required and (words & TIME_WORDS or any(re.fullmatch(r\"20[0-9]{2}\", word) for word in words)):\n        required.add(\"Invoice\")\n    return required\n\n\ndef neighbors(available: list[str], joins: list[Join]) -> dict[str, set[str]]:\n    graph = {table: set() for table in available}\n    for join in joins:\n        graph[join.table].add(join.target)\n        graph[join.target].add(join.table)\n    return graph\n\n\ndef shortest_path(graph: dict[str, set[str]], starts: set[str], target: str) -> list[str]:\n    queue = deque([table] for table in sorted(starts))\n    visited = set(starts)\n    while queue:\n        path = queue.popleft()\n        if path[-1] == target:\n            return path\n        for neighbor in sorted(graph[path[-1]] - visited):\n            visited.add(neighbor)\n            queue.append([*path, neighbor])\n    raise ValueError(\"No authorized join path connects required tables.\")\n\n\ndef connect_roots(required: set[str], available: list[str], joins: list[Join]) -> set[str]:\n    if not required or not required <= set(available):\n        raise ValueError(\"Required table is missing or unauthorized.\")\n    graph = neighbors(available, joins)\n    connected = {min(required)}\n    for target in sorted(required - connected):\n        connected.update(shortest_path(graph, connected, target))\n    return connected\n\n\ndef plan(selection: TableSelection, required: set[str], available: list[str], joins: list[Join]) -> dict:\n    proposed = set(selection.tables)\n    if not proposed <= set(available):\n        raise ValueError(\"Selection contains a missing or unauthorized table.\")\n    if not required <= proposed:\n        raise ValueError(\"Selection omits a required formula table.\")\n    selected = connect_roots(required, available, joins)\n    if not proposed <= selected or len(selected) > MAX_TABLES:\n        raise ValueError(\"Selection is irrelevant or exceeds the table limit.\")\n    return {\"proposed_tables\": sorted(proposed), \"required_tables\": sorted(required),\n            \"selected_tables\": sorted(selected), \"added_bridges\": sorted(selected - proposed)}\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/schema_link/context.py",
      "kind": "file",
      "title": "Create the context assembly module",
      "path": "src/schema_link/context.py",
      "blockId": null,
      "phase": "05 · Assemble context and CLI",
      "snapshot": "",
      "command": "touch src/schema_link/context.py",
      "output": "Expected: empty src/schema_link/context.py created."
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Import the actual earlier glossary and database helpers",
      "path": "src/schema_link/context.py",
      "blockId": "src/schema_link/context.py#block1",
      "phase": "05 · Assemble context and CLI",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Compose policy, schema and selection interfaces",
      "path": "src/schema_link/context.py",
      "blockId": "src/schema_link/context.py#block2",
      "phase": "05 · Assemble context and CLI",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:57",
      "kind": "block",
      "title": "Declare known restricted business-request cues",
      "path": "src/schema_link/context.py",
      "blockId": "src/schema_link/context.py#block3",
      "phase": "05 · Assemble context and CLI",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Detect known restricted words and whole phrases",
      "path": "src/schema_link/context.py",
      "blockId": "src/schema_link/context.py#block4",
      "phase": "05 · Assemble context and CLI",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n\n\ndef asks_restricted(question: str) -> bool:\n    words = tokens(question)\n    text = \" \" + \" \".join(words) + \" \"\n    return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Enforce a serialized response size ceiling",
      "path": "src/schema_link/context.py",
      "blockId": "src/schema_link/context.py#block5",
      "phase": "05 · Assemble context and CLI",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n\n\ndef asks_restricted(question: str) -> bool:\n    words = tokens(question)\n    text = \" \" + \" \".join(words) + \" \"\n    return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))\n\n\ndef bounded(payload: dict) -> dict:\n    if len(json.dumps(payload, ensure_ascii=True).encode(\"utf-8\")) > MAX_CONTEXT_BYTES:\n        raise ValueError(\"Schema context exceeds its byte limit.\")\n    return payload\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Read authorized names, edges and the real date anchor",
      "path": "src/schema_link/context.py",
      "blockId": "src/schema_link/context.py#block6",
      "phase": "05 · Assemble context and CLI",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n\n\ndef asks_restricted(question: str) -> bool:\n    words = tokens(question)\n    text = \" \" + \" \".join(words) + \" \"\n    return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))\n\n\ndef bounded(payload: dict) -> dict:\n    if len(json.dumps(payload, ensure_ascii=True).encode(\"utf-8\")) > MAX_CONTEXT_BYTES:\n        raise ValueError(\"Schema context exceeds its byte limit.\")\n    return payload\n\n\ndef discover(conn) -> tuple[list[str], list, str]:\n    available = discover_tables(conn)\n    if \"Invoice\" not in available:\n        raise ValueError(\"Required date-anchor table is missing.\")\n    return available, discover_joins(conn, available), latest_date(conn)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Expose discovery without returning table rows",
      "path": "src/schema_link/context.py",
      "blockId": "src/schema_link/context.py#block7",
      "phase": "05 · Assemble context and CLI",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n\n\ndef asks_restricted(question: str) -> bool:\n    words = tokens(question)\n    text = \" \" + \" \".join(words) + \" \"\n    return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))\n\n\ndef bounded(payload: dict) -> dict:\n    if len(json.dumps(payload, ensure_ascii=True).encode(\"utf-8\")) > MAX_CONTEXT_BYTES:\n        raise ValueError(\"Schema context exceeds its byte limit.\")\n    return payload\n\n\ndef discover(conn) -> tuple[list[str], list, str]:\n    available = discover_tables(conn)\n    if \"Invoice\" not in available:\n        raise ValueError(\"Required date-anchor table is missing.\")\n    return available, discover_joins(conn, available), latest_date(conn)\n\n\ndef discover_database(path: Path) -> dict:\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        return bounded({\"available_tables\": available, \"latest_date\": anchor,\n                        \"joins\": [asdict(join) for join in joins]})\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Represent blocked or unresolved requests without schema samples",
      "path": "src/schema_link/context.py",
      "blockId": "src/schema_link/context.py#block8",
      "phase": "05 · Assemble context and CLI",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n\n\ndef asks_restricted(question: str) -> bool:\n    words = tokens(question)\n    text = \" \" + \" \".join(words) + \" \"\n    return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))\n\n\ndef bounded(payload: dict) -> dict:\n    if len(json.dumps(payload, ensure_ascii=True).encode(\"utf-8\")) > MAX_CONTEXT_BYTES:\n        raise ValueError(\"Schema context exceeds its byte limit.\")\n    return payload\n\n\ndef discover(conn) -> tuple[list[str], list, str]:\n    available = discover_tables(conn)\n    if \"Invoice\" not in available:\n        raise ValueError(\"Required date-anchor table is missing.\")\n    return available, discover_joins(conn, available), latest_date(conn)\n\n\ndef discover_database(path: Path) -> dict:\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        return bounded({\"available_tables\": available, \"latest_date\": anchor,\n                        \"joins\": [asdict(join) for join in joins]})\n\n\ndef empty_context(status: str, message: str, anchor=None, matches=None, clarifications=None) -> dict:\n    return {\"status\": status, \"message\": message, \"latest_date\": anchor, \"selection_mode\": None,\n            \"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [],\n            \"joins\": [], \"tables\": [], \"glossary\": matches or [], \"clarifications\": clarifications or []}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Retain only glossary dependency columns relevant to selected context",
      "path": "src/schema_link/context.py",
      "blockId": "src/schema_link/context.py#block9",
      "phase": "05 · Assemble context and CLI",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n\n\ndef asks_restricted(question: str) -> bool:\n    words = tokens(question)\n    text = \" \" + \" \".join(words) + \" \"\n    return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))\n\n\ndef bounded(payload: dict) -> dict:\n    if len(json.dumps(payload, ensure_ascii=True).encode(\"utf-8\")) > MAX_CONTEXT_BYTES:\n        raise ValueError(\"Schema context exceeds its byte limit.\")\n    return payload\n\n\ndef discover(conn) -> tuple[list[str], list, str]:\n    available = discover_tables(conn)\n    if \"Invoice\" not in available:\n        raise ValueError(\"Required date-anchor table is missing.\")\n    return available, discover_joins(conn, available), latest_date(conn)\n\n\ndef discover_database(path: Path) -> dict:\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        return bounded({\"available_tables\": available, \"latest_date\": anchor,\n                        \"joins\": [asdict(join) for join in joins]})\n\n\ndef empty_context(status: str, message: str, anchor=None, matches=None, clarifications=None) -> dict:\n    return {\"status\": status, \"message\": message, \"latest_date\": anchor, \"selection_mode\": None,\n            \"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [],\n            \"joins\": [], \"tables\": [], \"glossary\": matches or [], \"clarifications\": clarifications or []}\n\n\ndef project_definitions(matches: list[dict], selected: set[str]) -> list[dict]:\n    return [{**item, \"dependencies\": [name for name in item[\"dependencies\"]\n                                      if name.split(\".\", 1)[0] in selected]}\n            for item in matches]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:64",
      "kind": "block",
      "title": "Bound the question and block recognized restricted requests",
      "path": "src/schema_link/context.py",
      "blockId": "src/schema_link/context.py#block10",
      "phase": "05 · Assemble context and CLI",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n\n\ndef asks_restricted(question: str) -> bool:\n    words = tokens(question)\n    text = \" \" + \" \".join(words) + \" \"\n    return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))\n\n\ndef bounded(payload: dict) -> dict:\n    if len(json.dumps(payload, ensure_ascii=True).encode(\"utf-8\")) > MAX_CONTEXT_BYTES:\n        raise ValueError(\"Schema context exceeds its byte limit.\")\n    return payload\n\n\ndef discover(conn) -> tuple[list[str], list, str]:\n    available = discover_tables(conn)\n    if \"Invoice\" not in available:\n        raise ValueError(\"Required date-anchor table is missing.\")\n    return available, discover_joins(conn, available), latest_date(conn)\n\n\ndef discover_database(path: Path) -> dict:\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        return bounded({\"available_tables\": available, \"latest_date\": anchor,\n                        \"joins\": [asdict(join) for join in joins]})\n\n\ndef empty_context(status: str, message: str, anchor=None, matches=None, clarifications=None) -> dict:\n    return {\"status\": status, \"message\": message, \"latest_date\": anchor, \"selection_mode\": None,\n            \"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [],\n            \"joins\": [], \"tables\": [], \"glossary\": matches or [], \"clarifications\": clarifications or []}\n\n\ndef project_definitions(matches: list[dict], selected: set[str]) -> list[dict]:\n    return [{**item, \"dependencies\": [name for name in item[\"dependencies\"]\n                                      if name.split(\".\", 1)[0] in selected]}\n            for item in matches]\n\n\ndef build_context(path: Path, question: str, selection_json: str | None = None) -> dict:\n    if not isinstance(question, str) or not question.strip() or len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question must be nonempty and within the byte limit.\")\n    if asks_restricted(question):\n        return bounded(empty_context(\"restricted\", \"Requested context is not authorized.\"))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Discover the authorized snapshot and retrieve glossary meaning",
      "path": "src/schema_link/context.py",
      "blockId": "src/schema_link/context.py#block11",
      "phase": "05 · Assemble context and CLI",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n\n\ndef asks_restricted(question: str) -> bool:\n    words = tokens(question)\n    text = \" \" + \" \".join(words) + \" \"\n    return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))\n\n\ndef bounded(payload: dict) -> dict:\n    if len(json.dumps(payload, ensure_ascii=True).encode(\"utf-8\")) > MAX_CONTEXT_BYTES:\n        raise ValueError(\"Schema context exceeds its byte limit.\")\n    return payload\n\n\ndef discover(conn) -> tuple[list[str], list, str]:\n    available = discover_tables(conn)\n    if \"Invoice\" not in available:\n        raise ValueError(\"Required date-anchor table is missing.\")\n    return available, discover_joins(conn, available), latest_date(conn)\n\n\ndef discover_database(path: Path) -> dict:\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        return bounded({\"available_tables\": available, \"latest_date\": anchor,\n                        \"joins\": [asdict(join) for join in joins]})\n\n\ndef empty_context(status: str, message: str, anchor=None, matches=None, clarifications=None) -> dict:\n    return {\"status\": status, \"message\": message, \"latest_date\": anchor, \"selection_mode\": None,\n            \"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [],\n            \"joins\": [], \"tables\": [], \"glossary\": matches or [], \"clarifications\": clarifications or []}\n\n\ndef project_definitions(matches: list[dict], selected: set[str]) -> list[dict]:\n    return [{**item, \"dependencies\": [name for name in item[\"dependencies\"]\n                                      if name.split(\".\", 1)[0] in selected]}\n            for item in matches]\n\n\ndef build_context(path: Path, question: str, selection_json: str | None = None) -> dict:\n    if not isinstance(question, str) or not question.strip() or len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question must be nonempty and within the byte limit.\")\n    if asks_restricted(question):\n        return bounded(empty_context(\"restricted\", \"Requested context is not authorized.\"))\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        glossary = lookup(load_catalog(), question, anchor)\n        if glossary[\"status\"] != \"matched\":\n            if selection_json is not None:\n                raise ValueError(\"Cannot select tables until a metric is matched.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Pause unresolved questions before schema retrieval",
      "path": "src/schema_link/context.py",
      "blockId": "src/schema_link/context.py#block12",
      "phase": "05 · Assemble context and CLI",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n\n\ndef asks_restricted(question: str) -> bool:\n    words = tokens(question)\n    text = \" \" + \" \".join(words) + \" \"\n    return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))\n\n\ndef bounded(payload: dict) -> dict:\n    if len(json.dumps(payload, ensure_ascii=True).encode(\"utf-8\")) > MAX_CONTEXT_BYTES:\n        raise ValueError(\"Schema context exceeds its byte limit.\")\n    return payload\n\n\ndef discover(conn) -> tuple[list[str], list, str]:\n    available = discover_tables(conn)\n    if \"Invoice\" not in available:\n        raise ValueError(\"Required date-anchor table is missing.\")\n    return available, discover_joins(conn, available), latest_date(conn)\n\n\ndef discover_database(path: Path) -> dict:\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        return bounded({\"available_tables\": available, \"latest_date\": anchor,\n                        \"joins\": [asdict(join) for join in joins]})\n\n\ndef empty_context(status: str, message: str, anchor=None, matches=None, clarifications=None) -> dict:\n    return {\"status\": status, \"message\": message, \"latest_date\": anchor, \"selection_mode\": None,\n            \"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [],\n            \"joins\": [], \"tables\": [], \"glossary\": matches or [], \"clarifications\": clarifications or []}\n\n\ndef project_definitions(matches: list[dict], selected: set[str]) -> list[dict]:\n    return [{**item, \"dependencies\": [name for name in item[\"dependencies\"]\n                                      if name.split(\".\", 1)[0] in selected]}\n            for item in matches]\n\n\ndef build_context(path: Path, question: str, selection_json: str | None = None) -> dict:\n    if not isinstance(question, str) or not question.strip() or len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question must be nonempty and within the byte limit.\")\n    if asks_restricted(question):\n        return bounded(empty_context(\"restricted\", \"Requested context is not authorized.\"))\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        glossary = lookup(load_catalog(), question, anchor)\n        if glossary[\"status\"] != \"matched\":\n            if selection_json is not None:\n                raise ValueError(\"Cannot select tables until a metric is matched.\")\n            return bounded(empty_context(glossary[\"status\"], glossary[\"message\"], anchor,\n                                         [], glossary[\"clarifications\"]))\n        matches = glossary[\"matches\"]\n        required = required_tables(matches, question)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Validate either a deterministic or externally supplied JSON proposal",
      "path": "src/schema_link/context.py",
      "blockId": "src/schema_link/context.py#block13",
      "phase": "05 · Assemble context and CLI",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n\n\ndef asks_restricted(question: str) -> bool:\n    words = tokens(question)\n    text = \" \" + \" \".join(words) + \" \"\n    return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))\n\n\ndef bounded(payload: dict) -> dict:\n    if len(json.dumps(payload, ensure_ascii=True).encode(\"utf-8\")) > MAX_CONTEXT_BYTES:\n        raise ValueError(\"Schema context exceeds its byte limit.\")\n    return payload\n\n\ndef discover(conn) -> tuple[list[str], list, str]:\n    available = discover_tables(conn)\n    if \"Invoice\" not in available:\n        raise ValueError(\"Required date-anchor table is missing.\")\n    return available, discover_joins(conn, available), latest_date(conn)\n\n\ndef discover_database(path: Path) -> dict:\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        return bounded({\"available_tables\": available, \"latest_date\": anchor,\n                        \"joins\": [asdict(join) for join in joins]})\n\n\ndef empty_context(status: str, message: str, anchor=None, matches=None, clarifications=None) -> dict:\n    return {\"status\": status, \"message\": message, \"latest_date\": anchor, \"selection_mode\": None,\n            \"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [],\n            \"joins\": [], \"tables\": [], \"glossary\": matches or [], \"clarifications\": clarifications or []}\n\n\ndef project_definitions(matches: list[dict], selected: set[str]) -> list[dict]:\n    return [{**item, \"dependencies\": [name for name in item[\"dependencies\"]\n                                      if name.split(\".\", 1)[0] in selected]}\n            for item in matches]\n\n\ndef build_context(path: Path, question: str, selection_json: str | None = None) -> dict:\n    if not isinstance(question, str) or not question.strip() or len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question must be nonempty and within the byte limit.\")\n    if asks_restricted(question):\n        return bounded(empty_context(\"restricted\", \"Requested context is not authorized.\"))\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        glossary = lookup(load_catalog(), question, anchor)\n        if glossary[\"status\"] != \"matched\":\n            if selection_json is not None:\n                raise ValueError(\"Cannot select tables until a metric is matched.\")\n            return bounded(empty_context(glossary[\"status\"], glossary[\"message\"], anchor,\n                                         [], glossary[\"clarifications\"]))\n        matches = glossary[\"matches\"]\n        required = required_tables(matches, question)\n        mode = \"provided_json\" if selection_json is not None else \"deterministic\"\n        raw = selection_json if selection_json is not None else json.dumps({\"tables\": sorted(required)})\n        selection = parse_selection(raw)\n        chosen = plan(selection, required, available, joins)\n        selected = set(chosen[\"selected_tables\"])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:68",
      "kind": "block",
      "title": "Fetch only the selected authorized table contexts",
      "path": "src/schema_link/context.py",
      "blockId": "src/schema_link/context.py#block14",
      "phase": "05 · Assemble context and CLI",
      "snapshot": "import json\nfrom contextlib import closing\nfrom dataclasses import asdict\nfrom pathlib import Path\n\nfrom business_glossary.catalog import load_catalog, tokens\nfrom business_glossary.lookup import lookup\nfrom chinook_gold.database import latest_date\nfrom store_sql.database import open_readonly\n\nfrom .policy import MAX_QUESTION_BYTES, MAX_CONTEXT_BYTES\nfrom .schema import discover_tables, discover_joins, table_context\nfrom .selection import required_tables, parse_selection, plan\n\n\nRESTRICTED_WORDS = {\"email\", \"emails\", \"phone\", \"phones\", \"fax\", \"address\", \"addresses\",\n                    \"postalcode\", \"firstname\", \"lastname\", \"company\", \"companies\",\n                    \"city\", \"state\", \"employee\", \"employees\", \"composer\", \"supportrepid\",\n                    \"billingaddress\", \"billingcity\", \"billingstate\", \"billingpostalcode\"}\nRESTRICTED_PHRASES = (\"first name\", \"last name\", \"customer name\", \"postal code\", \"support rep\")\n\n\ndef asks_restricted(question: str) -> bool:\n    words = tokens(question)\n    text = \" \" + \" \".join(words) + \" \"\n    return bool(set(words) & RESTRICTED_WORDS or any(f\" {phrase} \" in text for phrase in RESTRICTED_PHRASES))\n\n\ndef bounded(payload: dict) -> dict:\n    if len(json.dumps(payload, ensure_ascii=True).encode(\"utf-8\")) > MAX_CONTEXT_BYTES:\n        raise ValueError(\"Schema context exceeds its byte limit.\")\n    return payload\n\n\ndef discover(conn) -> tuple[list[str], list, str]:\n    available = discover_tables(conn)\n    if \"Invoice\" not in available:\n        raise ValueError(\"Required date-anchor table is missing.\")\n    return available, discover_joins(conn, available), latest_date(conn)\n\n\ndef discover_database(path: Path) -> dict:\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        return bounded({\"available_tables\": available, \"latest_date\": anchor,\n                        \"joins\": [asdict(join) for join in joins]})\n\n\ndef empty_context(status: str, message: str, anchor=None, matches=None, clarifications=None) -> dict:\n    return {\"status\": status, \"message\": message, \"latest_date\": anchor, \"selection_mode\": None,\n            \"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [],\n            \"joins\": [], \"tables\": [], \"glossary\": matches or [], \"clarifications\": clarifications or []}\n\n\ndef project_definitions(matches: list[dict], selected: set[str]) -> list[dict]:\n    return [{**item, \"dependencies\": [name for name in item[\"dependencies\"]\n                                      if name.split(\".\", 1)[0] in selected]}\n            for item in matches]\n\n\ndef build_context(path: Path, question: str, selection_json: str | None = None) -> dict:\n    if not isinstance(question, str) or not question.strip() or len(question.encode(\"utf-8\")) > MAX_QUESTION_BYTES:\n        raise ValueError(\"Question must be nonempty and within the byte limit.\")\n    if asks_restricted(question):\n        return bounded(empty_context(\"restricted\", \"Requested context is not authorized.\"))\n    with closing(open_readonly(path)) as conn:\n        conn.execute(\"BEGIN\")\n        available, joins, anchor = discover(conn)\n        glossary = lookup(load_catalog(), question, anchor)\n        if glossary[\"status\"] != \"matched\":\n            if selection_json is not None:\n                raise ValueError(\"Cannot select tables until a metric is matched.\")\n            return bounded(empty_context(glossary[\"status\"], glossary[\"message\"], anchor,\n                                         [], glossary[\"clarifications\"]))\n        matches = glossary[\"matches\"]\n        required = required_tables(matches, question)\n        mode = \"provided_json\" if selection_json is not None else \"deterministic\"\n        raw = selection_json if selection_json is not None else json.dumps({\"tables\": sorted(required)})\n        selection = parse_selection(raw)\n        chosen = plan(selection, required, available, joins)\n        selected = set(chosen[\"selected_tables\"])\n        selected_joins = [join for join in joins if join.table in selected and join.target in selected]\n        tables = [table_context(conn, table, available, selected_joins) for table in sorted(selected)]\n        return bounded({\"status\": \"linked\", \"message\": \"Authorized context only; SQL not generated.\",\n                        \"latest_date\": anchor, \"selection_mode\": mode, **chosen,\n                        \"joins\": [asdict(join) for join in selected_joins], \"tables\": tables,\n                        \"glossary\": project_definitions(matches, selected), \"clarifications\": []})\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/schema_link/cli.py",
      "kind": "file",
      "title": "Create the installed command interface",
      "path": "src/schema_link/cli.py",
      "blockId": null,
      "phase": "05 · Assemble context and CLI",
      "snapshot": "",
      "command": "touch src/schema_link/cli.py",
      "output": "Expected: empty src/schema_link/cli.py created."
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Import command parsing, serialization and the public linker",
      "path": "src/schema_link/cli.py",
      "blockId": "src/schema_link/cli.py#block1",
      "phase": "05 · Assemble context and CLI",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "block",
      "title": "Define distinct discovery and linking commands",
      "path": "src/schema_link/cli.py",
      "blockId": "src/schema_link/cli.py#block2",
      "phase": "05 · Assemble context and CLI",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:72",
      "kind": "block",
      "title": "Allow a bounded external candidate and dispatch to the public API",
      "path": "src/schema_link/cli.py",
      "blockId": "src/schema_link/cli.py#block3",
      "phase": "05 · Assemble context and CLI",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Return controlled policy and database errors",
      "path": "src/schema_link/cli.py",
      "blockId": "src/schema_link/cli.py#block4",
      "phase": "05 · Assemble context and CLI",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:tests/test_context.py",
      "kind": "file",
      "title": "Create the real database access tests",
      "path": "tests/test_context.py",
      "blockId": null,
      "phase": "06 · Verify the access boundary",
      "snapshot": "",
      "command": "touch tests/test_context.py",
      "output": "Expected: empty tests/test_context.py created."
    },
    {
      "id": "step:75",
      "kind": "block",
      "title": "Import the actual fixture and typed selection interfaces",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block1",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "block",
      "title": "Import policy limits and graph helpers",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block2",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:77",
      "kind": "block",
      "title": "Initialize an isolated official Chinook database",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block3",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:78",
      "kind": "block",
      "title": "Verify the discovery view excludes unauthorized tables",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block4",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:79",
      "kind": "block",
      "title": "Verify revenue by genre adds the required Track bridge",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block5",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:80",
      "kind": "block",
      "title": "Verify the actual foreign-key join paths",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block6",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:81",
      "kind": "block",
      "title": "Verify a different bridge for registered customer country",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block7",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:82",
      "kind": "block",
      "title": "Avoid unrelated tables for a catalog-only metric",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block8",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:83",
      "kind": "block",
      "title": "Verify date context appears when purchase questions need it",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block9",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:84",
      "kind": "block",
      "title": "Verify supplied structured selections cannot skip automatic bridges",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block10",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:85",
      "kind": "block",
      "title": "Reject malformed and wrong-shaped candidate JSON",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block11",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:86",
      "kind": "block",
      "title": "Reject invented, unauthorized, irrelevant and incomplete proposals",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block12",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:87",
      "kind": "block",
      "title": "Pause clarification and unsupported requests without samples",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block13",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:88",
      "kind": "block",
      "title": "Reject an obvious restricted request before connecting",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block14",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:89",
      "kind": "block",
      "title": "Verify projected CREATE statements and actual permitted columns",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block15",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:90",
      "kind": "block",
      "title": "Verify restricted field names never enter the projected context",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block16",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n    serialized = json.dumps(result)\n    for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):\n        assert name not in serialized\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:91",
      "kind": "block",
      "title": "Prove redaction even if an allowed text field contains sensitive content",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block17",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n    serialized = json.dumps(result)\n    for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):\n        assert name not in serialized\n\n\ndef test_sanitized_samples(tmp_path):\n    path = tmp_path / \"sentinel.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Customer SET Country=?, Email=? WHERE CustomerId=1\",\n                     (\"PRIVATE_TEXT_SENTINEL\", \"PRIVATE_EMAIL_SENTINEL\"))\n        conn.commit()\n    result = build_context(path, \"revenue by country\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:92",
      "kind": "block",
      "title": "Verify no planted text escapes the returned context",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block18",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n    serialized = json.dumps(result)\n    for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):\n        assert name not in serialized\n\n\ndef test_sanitized_samples(tmp_path):\n    path = tmp_path / \"sentinel.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Customer SET Country=?, Email=? WHERE CustomerId=1\",\n                     (\"PRIVATE_TEXT_SENTINEL\", \"PRIVATE_EMAIL_SENTINEL\"))\n        conn.commit()\n    result = build_context(path, \"revenue by country\")\n    customer = next(table for table in result[\"tables\"] if table[\"table\"] == \"Customer\")\n    assert customer[\"sample_rows\"][0] == [1, \"<redacted>\"]\n    assert \"PRIVATE_TEXT_SENTINEL\" not in json.dumps(result)\n    assert \"PRIVATE_EMAIL_SENTINEL\" not in json.dumps(result)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:93",
      "kind": "block",
      "title": "Trace actual sample and schema reads to prove selected-only retrieval",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block19",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n    serialized = json.dumps(result)\n    for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):\n        assert name not in serialized\n\n\ndef test_sanitized_samples(tmp_path):\n    path = tmp_path / \"sentinel.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Customer SET Country=?, Email=? WHERE CustomerId=1\",\n                     (\"PRIVATE_TEXT_SENTINEL\", \"PRIVATE_EMAIL_SENTINEL\"))\n        conn.commit()\n    result = build_context(path, \"revenue by country\")\n    customer = next(table for table in result[\"tables\"] if table[\"table\"] == \"Customer\")\n    assert customer[\"sample_rows\"][0] == [1, \"<redacted>\"]\n    assert \"PRIVATE_TEXT_SENTINEL\" not in json.dumps(result)\n    assert \"PRIVATE_EMAIL_SENTINEL\" not in json.dumps(result)\n\n\ndef test_selected_metadata_and_sample_trace(db, monkeypatch):\n    trace = []\n    def traced(path):\n        conn = open_readonly(path)\n        conn.set_trace_callback(trace.append)\n        return conn\n    monkeypatch.setattr(\"schema_link.context.open_readonly\", traced)\n    result = build_context(db, \"revenue by genre\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:94",
      "kind": "block",
      "title": "Assert sample queries are bounded and exclude unrelated columns",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block20",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n    serialized = json.dumps(result)\n    for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):\n        assert name not in serialized\n\n\ndef test_sanitized_samples(tmp_path):\n    path = tmp_path / \"sentinel.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Customer SET Country=?, Email=? WHERE CustomerId=1\",\n                     (\"PRIVATE_TEXT_SENTINEL\", \"PRIVATE_EMAIL_SENTINEL\"))\n        conn.commit()\n    result = build_context(path, \"revenue by country\")\n    customer = next(table for table in result[\"tables\"] if table[\"table\"] == \"Customer\")\n    assert customer[\"sample_rows\"][0] == [1, \"<redacted>\"]\n    assert \"PRIVATE_TEXT_SENTINEL\" not in json.dumps(result)\n    assert \"PRIVATE_EMAIL_SENTINEL\" not in json.dumps(result)\n\n\ndef test_selected_metadata_and_sample_trace(db, monkeypatch):\n    trace = []\n    def traced(path):\n        conn = open_readonly(path)\n        conn.set_trace_callback(trace.append)\n        return conn\n    monkeypatch.setattr(\"schema_link.context.open_readonly\", traced)\n    result = build_context(db, \"revenue by genre\")\n    samples = [sql for sql in trace if sql.startswith('SELECT \"') and \" LIMIT \" in sql]\n    assert len(samples) == 3\n    assert all(any(f'FROM \"{t}\"' in sql for t in result[\"selected_tables\"]) for sql in samples)\n    assert all(\"LIMIT 3\" in sql and \"*\" not in sql for sql in samples)\n    metadata = [sql for sql in trace if \"FROM pragma_table_info(\" in sql]\n    assert len(metadata) == 3\n    assert all(any(f\"pragma_table_info('{t}')\" in sql for t in result[\"selected_tables\"]) for sql in metadata)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:95",
      "kind": "block",
      "title": "Reject a missing required table in the actual database",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block21",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n    serialized = json.dumps(result)\n    for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):\n        assert name not in serialized\n\n\ndef test_sanitized_samples(tmp_path):\n    path = tmp_path / \"sentinel.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Customer SET Country=?, Email=? WHERE CustomerId=1\",\n                     (\"PRIVATE_TEXT_SENTINEL\", \"PRIVATE_EMAIL_SENTINEL\"))\n        conn.commit()\n    result = build_context(path, \"revenue by country\")\n    customer = next(table for table in result[\"tables\"] if table[\"table\"] == \"Customer\")\n    assert customer[\"sample_rows\"][0] == [1, \"<redacted>\"]\n    assert \"PRIVATE_TEXT_SENTINEL\" not in json.dumps(result)\n    assert \"PRIVATE_EMAIL_SENTINEL\" not in json.dumps(result)\n\n\ndef test_selected_metadata_and_sample_trace(db, monkeypatch):\n    trace = []\n    def traced(path):\n        conn = open_readonly(path)\n        conn.set_trace_callback(trace.append)\n        return conn\n    monkeypatch.setattr(\"schema_link.context.open_readonly\", traced)\n    result = build_context(db, \"revenue by genre\")\n    samples = [sql for sql in trace if sql.startswith('SELECT \"') and \" LIMIT \" in sql]\n    assert len(samples) == 3\n    assert all(any(f'FROM \"{t}\"' in sql for t in result[\"selected_tables\"]) for sql in samples)\n    assert all(\"LIMIT 3\" in sql and \"*\" not in sql for sql in samples)\n    metadata = [sql for sql in trace if \"FROM pragma_table_info(\" in sql]\n    assert len(metadata) == 3\n    assert all(any(f\"pragma_table_info('{t}')\" in sql for t in result[\"selected_tables\"]) for sql in metadata)\n\n\ndef test_missing_required_table(tmp_path):\n    path = tmp_path / \"missing-genre.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"DROP TABLE Genre\")\n        conn.commit()\n    with pytest.raises(ValueError, match=\"missing or unauthorized\"):\n        build_context(path, \"revenue by genre\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:96",
      "kind": "block",
      "title": "Reject a disconnected authorized graph instead of guessing joins",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block22",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n    serialized = json.dumps(result)\n    for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):\n        assert name not in serialized\n\n\ndef test_sanitized_samples(tmp_path):\n    path = tmp_path / \"sentinel.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Customer SET Country=?, Email=? WHERE CustomerId=1\",\n                     (\"PRIVATE_TEXT_SENTINEL\", \"PRIVATE_EMAIL_SENTINEL\"))\n        conn.commit()\n    result = build_context(path, \"revenue by country\")\n    customer = next(table for table in result[\"tables\"] if table[\"table\"] == \"Customer\")\n    assert customer[\"sample_rows\"][0] == [1, \"<redacted>\"]\n    assert \"PRIVATE_TEXT_SENTINEL\" not in json.dumps(result)\n    assert \"PRIVATE_EMAIL_SENTINEL\" not in json.dumps(result)\n\n\ndef test_selected_metadata_and_sample_trace(db, monkeypatch):\n    trace = []\n    def traced(path):\n        conn = open_readonly(path)\n        conn.set_trace_callback(trace.append)\n        return conn\n    monkeypatch.setattr(\"schema_link.context.open_readonly\", traced)\n    result = build_context(db, \"revenue by genre\")\n    samples = [sql for sql in trace if sql.startswith('SELECT \"') and \" LIMIT \" in sql]\n    assert len(samples) == 3\n    assert all(any(f'FROM \"{t}\"' in sql for t in result[\"selected_tables\"]) for sql in samples)\n    assert all(\"LIMIT 3\" in sql and \"*\" not in sql for sql in samples)\n    metadata = [sql for sql in trace if \"FROM pragma_table_info(\" in sql]\n    assert len(metadata) == 3\n    assert all(any(f\"pragma_table_info('{t}')\" in sql for t in result[\"selected_tables\"]) for sql in metadata)\n\n\ndef test_missing_required_table(tmp_path):\n    path = tmp_path / \"missing-genre.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"DROP TABLE Genre\")\n        conn.commit()\n    with pytest.raises(ValueError, match=\"missing or unauthorized\"):\n        build_context(path, \"revenue by genre\")\n\n\ndef test_disconnected_graph():\n    with pytest.raises(ValueError, match=\"No authorized join path\"):\n        connect_roots({\"Genre\", \"InvoiceLine\"}, [\"Genre\", \"InvoiceLine\"], [])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:97",
      "kind": "block",
      "title": "Verify input and output byte limits",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block23",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n    serialized = json.dumps(result)\n    for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):\n        assert name not in serialized\n\n\ndef test_sanitized_samples(tmp_path):\n    path = tmp_path / \"sentinel.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Customer SET Country=?, Email=? WHERE CustomerId=1\",\n                     (\"PRIVATE_TEXT_SENTINEL\", \"PRIVATE_EMAIL_SENTINEL\"))\n        conn.commit()\n    result = build_context(path, \"revenue by country\")\n    customer = next(table for table in result[\"tables\"] if table[\"table\"] == \"Customer\")\n    assert customer[\"sample_rows\"][0] == [1, \"<redacted>\"]\n    assert \"PRIVATE_TEXT_SENTINEL\" not in json.dumps(result)\n    assert \"PRIVATE_EMAIL_SENTINEL\" not in json.dumps(result)\n\n\ndef test_selected_metadata_and_sample_trace(db, monkeypatch):\n    trace = []\n    def traced(path):\n        conn = open_readonly(path)\n        conn.set_trace_callback(trace.append)\n        return conn\n    monkeypatch.setattr(\"schema_link.context.open_readonly\", traced)\n    result = build_context(db, \"revenue by genre\")\n    samples = [sql for sql in trace if sql.startswith('SELECT \"') and \" LIMIT \" in sql]\n    assert len(samples) == 3\n    assert all(any(f'FROM \"{t}\"' in sql for t in result[\"selected_tables\"]) for sql in samples)\n    assert all(\"LIMIT 3\" in sql and \"*\" not in sql for sql in samples)\n    metadata = [sql for sql in trace if \"FROM pragma_table_info(\" in sql]\n    assert len(metadata) == 3\n    assert all(any(f\"pragma_table_info('{t}')\" in sql for t in result[\"selected_tables\"]) for sql in metadata)\n\n\ndef test_missing_required_table(tmp_path):\n    path = tmp_path / \"missing-genre.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"DROP TABLE Genre\")\n        conn.commit()\n    with pytest.raises(ValueError, match=\"missing or unauthorized\"):\n        build_context(path, \"revenue by genre\")\n\n\ndef test_disconnected_graph():\n    with pytest.raises(ValueError, match=\"No authorized join path\"):\n        connect_roots({\"Genre\", \"InvoiceLine\"}, [\"Genre\", \"InvoiceLine\"], [])\n\n\ndef test_context_limits(db):\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        build_context(db, \"revenue \" + \"x\" * 500)\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        parse_selection(\" \" * 513)\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        bounded({\"text\": \"x\" * MAX_CONTEXT_BYTES})\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:98",
      "kind": "block",
      "title": "Check unchanged database bytes and forbidden writes",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block24",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n    serialized = json.dumps(result)\n    for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):\n        assert name not in serialized\n\n\ndef test_sanitized_samples(tmp_path):\n    path = tmp_path / \"sentinel.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Customer SET Country=?, Email=? WHERE CustomerId=1\",\n                     (\"PRIVATE_TEXT_SENTINEL\", \"PRIVATE_EMAIL_SENTINEL\"))\n        conn.commit()\n    result = build_context(path, \"revenue by country\")\n    customer = next(table for table in result[\"tables\"] if table[\"table\"] == \"Customer\")\n    assert customer[\"sample_rows\"][0] == [1, \"<redacted>\"]\n    assert \"PRIVATE_TEXT_SENTINEL\" not in json.dumps(result)\n    assert \"PRIVATE_EMAIL_SENTINEL\" not in json.dumps(result)\n\n\ndef test_selected_metadata_and_sample_trace(db, monkeypatch):\n    trace = []\n    def traced(path):\n        conn = open_readonly(path)\n        conn.set_trace_callback(trace.append)\n        return conn\n    monkeypatch.setattr(\"schema_link.context.open_readonly\", traced)\n    result = build_context(db, \"revenue by genre\")\n    samples = [sql for sql in trace if sql.startswith('SELECT \"') and \" LIMIT \" in sql]\n    assert len(samples) == 3\n    assert all(any(f'FROM \"{t}\"' in sql for t in result[\"selected_tables\"]) for sql in samples)\n    assert all(\"LIMIT 3\" in sql and \"*\" not in sql for sql in samples)\n    metadata = [sql for sql in trace if \"FROM pragma_table_info(\" in sql]\n    assert len(metadata) == 3\n    assert all(any(f\"pragma_table_info('{t}')\" in sql for t in result[\"selected_tables\"]) for sql in metadata)\n\n\ndef test_missing_required_table(tmp_path):\n    path = tmp_path / \"missing-genre.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"DROP TABLE Genre\")\n        conn.commit()\n    with pytest.raises(ValueError, match=\"missing or unauthorized\"):\n        build_context(path, \"revenue by genre\")\n\n\ndef test_disconnected_graph():\n    with pytest.raises(ValueError, match=\"No authorized join path\"):\n        connect_roots({\"Genre\", \"InvoiceLine\"}, [\"Genre\", \"InvoiceLine\"], [])\n\n\ndef test_context_limits(db):\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        build_context(db, \"revenue \" + \"x\" * 500)\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        parse_selection(\" \" * 513)\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        bounded({\"text\": \"x\" * MAX_CONTEXT_BYTES})\n\n\ndef test_readonly_unchanged(db):\n    before = db.read_bytes()\n    discover_database(db)\n    build_context(db, \"revenue by country and genre\")\n    with closing(open_readonly(db)) as conn, pytest.raises(sqlite3.OperationalError):\n        conn.execute(\"DELETE FROM Invoice\")\n    assert db.read_bytes() == before\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:99",
      "kind": "block",
      "title": "Confirm the typed selection reuses strict configuration",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block25",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n    serialized = json.dumps(result)\n    for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):\n        assert name not in serialized\n\n\ndef test_sanitized_samples(tmp_path):\n    path = tmp_path / \"sentinel.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Customer SET Country=?, Email=? WHERE CustomerId=1\",\n                     (\"PRIVATE_TEXT_SENTINEL\", \"PRIVATE_EMAIL_SENTINEL\"))\n        conn.commit()\n    result = build_context(path, \"revenue by country\")\n    customer = next(table for table in result[\"tables\"] if table[\"table\"] == \"Customer\")\n    assert customer[\"sample_rows\"][0] == [1, \"<redacted>\"]\n    assert \"PRIVATE_TEXT_SENTINEL\" not in json.dumps(result)\n    assert \"PRIVATE_EMAIL_SENTINEL\" not in json.dumps(result)\n\n\ndef test_selected_metadata_and_sample_trace(db, monkeypatch):\n    trace = []\n    def traced(path):\n        conn = open_readonly(path)\n        conn.set_trace_callback(trace.append)\n        return conn\n    monkeypatch.setattr(\"schema_link.context.open_readonly\", traced)\n    result = build_context(db, \"revenue by genre\")\n    samples = [sql for sql in trace if sql.startswith('SELECT \"') and \" LIMIT \" in sql]\n    assert len(samples) == 3\n    assert all(any(f'FROM \"{t}\"' in sql for t in result[\"selected_tables\"]) for sql in samples)\n    assert all(\"LIMIT 3\" in sql and \"*\" not in sql for sql in samples)\n    metadata = [sql for sql in trace if \"FROM pragma_table_info(\" in sql]\n    assert len(metadata) == 3\n    assert all(any(f\"pragma_table_info('{t}')\" in sql for t in result[\"selected_tables\"]) for sql in metadata)\n\n\ndef test_missing_required_table(tmp_path):\n    path = tmp_path / \"missing-genre.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"DROP TABLE Genre\")\n        conn.commit()\n    with pytest.raises(ValueError, match=\"missing or unauthorized\"):\n        build_context(path, \"revenue by genre\")\n\n\ndef test_disconnected_graph():\n    with pytest.raises(ValueError, match=\"No authorized join path\"):\n        connect_roots({\"Genre\", \"InvoiceLine\"}, [\"Genre\", \"InvoiceLine\"], [])\n\n\ndef test_context_limits(db):\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        build_context(db, \"revenue \" + \"x\" * 500)\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        parse_selection(\" \" * 513)\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        bounded({\"text\": \"x\" * MAX_CONTEXT_BYTES})\n\n\ndef test_readonly_unchanged(db):\n    before = db.read_bytes()\n    discover_database(db)\n    build_context(db, \"revenue by country and genre\")\n    with closing(open_readonly(db)) as conn, pytest.raises(sqlite3.OperationalError):\n        conn.execute(\"DELETE FROM Invoice\")\n    assert db.read_bytes() == before\n\n\ndef test_selection_schema_contract():\n    schema = TableSelection.model_json_schema()\n    assert schema[\"additionalProperties\"] is False\n    assert set(schema[\"properties\"]) == {\"tables\"}\n    assert schema[\"properties\"][\"tables\"][\"maxItems\"] == 5\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:100",
      "kind": "block",
      "title": "Reject direct requests for an unauthorized table schema",
      "path": "tests/test_context.py",
      "blockId": "tests/test_context.py#block26",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import json\nimport sqlite3\nfrom contextlib import closing\n\nimport pytest\nfrom chinook_gold.database import initialize\nfrom store_sql.database import open_readonly\nfrom schema_link.context import build_context, discover_database, bounded\nfrom schema_link.policy import ALLOWED, MAX_CONTEXT_BYTES\nfrom schema_link.schema import read_columns\nfrom schema_link.selection import connect_roots, parse_selection, TableSelection\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    return path\n\n\ndef test_discovery(db):\n    result = discover_database(db)\n    assert result[\"available_tables\"] == sorted(ALLOWED)\n    assert len(result[\"joins\"]) == 4\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    assert set(result) == {\"available_tables\", \"joins\", \"latest_date\"}\n\n\ndef test_genre_revenue_bridge(db):\n    result = build_context(db, \"Revenue by genres\")\n    assert result[\"status\"] == \"linked\"\n    assert result[\"required_tables\"] == [\"Genre\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert {item[\"id\"] for item in result[\"glossary\"]} == {\"revenue\", \"genre\"}\n\n\ndef test_genre_join_keys(db):\n    result = build_context(db, \"Revenue by genre\")\n    edges = {(j[\"table\"], j[\"column\"], j[\"target\"], j[\"target_column\"])\n             for j in result[\"joins\"]}\n    assert edges == {(\"InvoiceLine\", \"TrackId\", \"Track\", \"TrackId\"),\n                     (\"Track\", \"GenreId\", \"Genre\", \"GenreId\")}\n\n\ndef test_customer_country_bridge(db):\n    result = build_context(db, \"Revenue by country\")\n    assert result[\"required_tables\"] == [\"Customer\", \"InvoiceLine\"]\n    assert result[\"selected_tables\"] == [\"Customer\", \"Invoice\", \"InvoiceLine\"]\n    assert result[\"added_bridges\"] == [\"Invoice\"]\n    assert [t[\"table\"] for t in result[\"tables\"]] == result[\"selected_tables\"]\n\n\ndef test_catalog_tracks_excludes_sales_tables(db):\n    result = build_context(db, \"catalog tracks by genre\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Track\"]\n    assert result[\"added_bridges\"] == []\n    assert all(not name.startswith(\"InvoiceLine.\") for item in result[\"glossary\"]\n               for name in item[\"dependencies\"])\n\n\ndef test_time_context(db):\n    result = build_context(db, \"Revenue by genre in 2025\")\n    assert result[\"selected_tables\"] == [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"]\n    assert result[\"latest_date\"] == \"2025-12-22\"\n    active = build_context(db, \"active customers\")\n    assert active[\"selected_tables\"] == [\"Invoice\"]\n    assert \":latest_date\" in active[\"glossary\"][0][\"date_rule\"]\n\n\ndef test_provided_json_adds_bridge(db):\n    result = build_context(db, \"Revenue by genre\", '{\"tables\":[\"InvoiceLine\",\"Genre\"]}')\n    assert result[\"selection_mode\"] == \"provided_json\"\n    assert result[\"added_bridges\"] == [\"Track\"]\n    assert result[\"selected_tables\"] == [\"Genre\", \"InvoiceLine\", \"Track\"]\n\n\n@pytest.mark.parametrize(\"raw\", [\n    \"{\", '{\"tables\":[]}', '{\"tables\":[42]}', '{\"tables\":\"Genre\"}',\n    '{\"tables\":[\"Genre\"],\"sql\":\"SELECT * FROM Customer\"}',\n    '{\"tables\":[\"Genre\",\"Genre\"]}'])\ndef test_invalid_selection_json(raw):\n    with pytest.raises(ValueError):\n        parse_selection(raw)\n\n\n@pytest.mark.parametrize(\"proposed\", [\n    [\"Genre\", \"InvoiceLine\", \"Invented\"], [\"Genre\", \"InvoiceLine\", \"Employee\"],\n    [\"Genre\", \"InvoiceLine\", \"Customer\"], [\"Genre\"]])\ndef test_invalid_semantic_selection(db, proposed):\n    with pytest.raises(ValueError):\n        build_context(db, \"Revenue by genre\", json.dumps({\"tables\": proposed}))\n\n\n@pytest.mark.parametrize(\"question,status\", [(\"Sales by country\", \"clarify\"), (\"Profit by country\", \"unknown\")])\ndef test_unresolved(db, question, status):\n    result = build_context(db, question)\n    assert result[\"status\"] == status\n    assert result[\"tables\"] == result[\"selected_tables\"] == []\n    assert result[\"joins\"] == []\n\n\ndef test_restricted_question_before_database_access(tmp_path):\n    path = tmp_path / \"not-created.db\"\n    result = build_context(path, \"revenue by customer email\")\n    assert result[\"status\"] == \"restricted\"\n    assert result[\"tables\"] == result[\"joins\"] == []\n    assert result[\"latest_date\"] is None\n    assert not path.exists()\n\n\ndef test_projected_columns_and_sample_bounds(db):\n    result = build_context(db, \"revenue by country and genre\")\n    for table in result[\"tables\"]:\n        names = [column[\"name\"] for column in table[\"columns\"]]\n        assert set(names) == set(ALLOWED[table[\"table\"]])\n        assert len(table[\"sample_rows\"]) <= 3\n        assert all(len(row) == len(names) for row in table[\"sample_rows\"])\n        assert table[\"create_table\"].startswith('CREATE TABLE \"')\n    serialized = json.dumps(result)\n    for name in (\"FirstName\", \"LastName\", \"Email\", \"Phone\", \"BillingAddress\", \"SupportRepId\", \"Composer\", \"Employee\"):\n        assert name not in serialized\n\n\ndef test_sanitized_samples(tmp_path):\n    path = tmp_path / \"sentinel.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"UPDATE Customer SET Country=?, Email=? WHERE CustomerId=1\",\n                     (\"PRIVATE_TEXT_SENTINEL\", \"PRIVATE_EMAIL_SENTINEL\"))\n        conn.commit()\n    result = build_context(path, \"revenue by country\")\n    customer = next(table for table in result[\"tables\"] if table[\"table\"] == \"Customer\")\n    assert customer[\"sample_rows\"][0] == [1, \"<redacted>\"]\n    assert \"PRIVATE_TEXT_SENTINEL\" not in json.dumps(result)\n    assert \"PRIVATE_EMAIL_SENTINEL\" not in json.dumps(result)\n\n\ndef test_selected_metadata_and_sample_trace(db, monkeypatch):\n    trace = []\n    def traced(path):\n        conn = open_readonly(path)\n        conn.set_trace_callback(trace.append)\n        return conn\n    monkeypatch.setattr(\"schema_link.context.open_readonly\", traced)\n    result = build_context(db, \"revenue by genre\")\n    samples = [sql for sql in trace if sql.startswith('SELECT \"') and \" LIMIT \" in sql]\n    assert len(samples) == 3\n    assert all(any(f'FROM \"{t}\"' in sql for t in result[\"selected_tables\"]) for sql in samples)\n    assert all(\"LIMIT 3\" in sql and \"*\" not in sql for sql in samples)\n    metadata = [sql for sql in trace if \"FROM pragma_table_info(\" in sql]\n    assert len(metadata) == 3\n    assert all(any(f\"pragma_table_info('{t}')\" in sql for t in result[\"selected_tables\"]) for sql in metadata)\n\n\ndef test_missing_required_table(tmp_path):\n    path = tmp_path / \"missing-genre.db\"\n    initialize(path)\n    with closing(sqlite3.connect(path)) as conn:\n        conn.execute(\"DROP TABLE Genre\")\n        conn.commit()\n    with pytest.raises(ValueError, match=\"missing or unauthorized\"):\n        build_context(path, \"revenue by genre\")\n\n\ndef test_disconnected_graph():\n    with pytest.raises(ValueError, match=\"No authorized join path\"):\n        connect_roots({\"Genre\", \"InvoiceLine\"}, [\"Genre\", \"InvoiceLine\"], [])\n\n\ndef test_context_limits(db):\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        build_context(db, \"revenue \" + \"x\" * 500)\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        parse_selection(\" \" * 513)\n    with pytest.raises(ValueError, match=\"byte limit\"):\n        bounded({\"text\": \"x\" * MAX_CONTEXT_BYTES})\n\n\ndef test_readonly_unchanged(db):\n    before = db.read_bytes()\n    discover_database(db)\n    build_context(db, \"revenue by country and genre\")\n    with closing(open_readonly(db)) as conn, pytest.raises(sqlite3.OperationalError):\n        conn.execute(\"DELETE FROM Invoice\")\n    assert db.read_bytes() == before\n\n\ndef test_selection_schema_contract():\n    schema = TableSelection.model_json_schema()\n    assert schema[\"additionalProperties\"] is False\n    assert set(schema[\"properties\"]) == {\"tables\"}\n    assert schema[\"properties\"][\"tables\"][\"maxItems\"] == 5\n\n\ndef test_unauthorized_metadata_rejected(db):\n    with closing(open_readonly(db)) as conn:\n        with pytest.raises(ValueError, match=\"Missing or unauthorized table\"):\n            read_columns(conn, \"Employee\", [\"Employee\"])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:101",
      "kind": "setup",
      "title": "Inspect the project layout",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the access boundary",
      "snapshot": null,
      "command": "ls",
      "output": "Expected: pyproject.toml  src  tests  uv.lock (after locking)."
    },
    {
      "id": "step:102",
      "kind": "setup",
      "title": "Inspect the dependency and entry-point declaration",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the access boundary",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"schema-link\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"business-glossary==0.1.0\", \"chinook-gold==0.1.0\", \"store-sql==0.1.0\",\n    \"structured-output-generator==0.1.0\", \"pydantic==2.12.5\",\n]\n\n[tool.uv.sources]\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n\n[project.scripts]\nschema-link = \"schema_link.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]"
    },
    {
      "id": "step:103",
      "kind": "setup",
      "title": "Inspect the declared table policy",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the access boundary",
      "snapshot": null,
      "command": "head -n 10 src/schema_link/policy.py",
      "output": "import re\n\n\nALLOWED = {\n    \"Customer\": (\"CustomerId\", \"Country\"),\n    \"Genre\": (\"GenreId\", \"Name\"),\n    \"Invoice\": (\"InvoiceId\", \"CustomerId\", \"InvoiceDate\", \"BillingCountry\"),\n    \"InvoiceLine\": (\"InvoiceLineId\", \"InvoiceId\", \"TrackId\", \"UnitPrice\", \"Quantity\"),\n    \"Track\": (\"TrackId\", \"GenreId\", \"Milliseconds\", \"UnitPrice\"),\n}"
    },
    {
      "id": "step:104",
      "kind": "setup",
      "title": "Find the authored Python source and tests",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the access boundary",
      "snapshot": null,
      "command": "find src tests -type f -name '*.py' | sort",
      "output": "Expected:\nsrc/schema_link/__init__.py\nsrc/schema_link/cli.py\nsrc/schema_link/context.py\nsrc/schema_link/policy.py\nsrc/schema_link/schema.py\nsrc/schema_link/selection.py\ntests/test_context.py"
    },
    {
      "id": "step:105",
      "kind": "setup",
      "title": "Generate the independent dependency lockfile",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the access boundary",
      "snapshot": null,
      "command": "uv lock --python 3.12",
      "output": "Expected: uv.lock generated with the actual prior local packages and pinned Pydantic."
    },
    {
      "id": "step:106",
      "kind": "setup",
      "title": "Install the locked environment",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the access boundary",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: installed schema-link, business-glossary, chinook-gold, store-sql, structured-output-generator, Pydantic and pytest."
    },
    {
      "id": "step:107",
      "kind": "command",
      "title": "Initialize the actual earlier Chinook database",
      "path": "src/schema_link/cli.py",
      "blockId": "src/schema_link/cli.py#block4",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": "uv run --locked chinook-gold init chinook.db",
      "output": "Verified stdout:\n{\"created\": true, \"tables\": 11}\nExit 0."
    },
    {
      "id": "step:108",
      "kind": "command",
      "title": "Discover authorized table names and real keys",
      "path": "src/schema_link/cli.py",
      "blockId": "src/schema_link/cli.py#block4",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": "uv run --locked schema-link discover chinook.db",
      "output": "Verified stdout:\n{\"available_tables\": [\"Customer\", \"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"], \"latest_date\": \"2025-12-22\", \"joins\": [{\"table\": \"Invoice\", \"column\": \"CustomerId\", \"target\": \"Customer\", \"target_column\": \"CustomerId\"}, {\"table\": \"InvoiceLine\", \"column\": \"TrackId\", \"target\": \"Track\", \"target_column\": \"TrackId\"}, {\"table\": \"InvoiceLine\", \"column\": \"InvoiceId\", \"target\": \"Invoice\", \"target_column\": \"InvoiceId\"}, {\"table\": \"Track\", \"column\": \"GenreId\", \"target\": \"Genre\", \"target_column\": \"GenreId\"}]}\nExit 0."
    },
    {
      "id": "step:109",
      "kind": "command",
      "title": "Link revenue to genre using the Track bridge",
      "path": "src/schema_link/cli.py",
      "blockId": "src/schema_link/cli.py#block4",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": "uv run --locked schema-link link chinook.db 'Revenue by genre'",
      "output": "Verified stdout:\n{\"status\": \"linked\", \"message\": \"Authorized context only; SQL not generated.\", \"latest_date\": \"2025-12-22\", \"selection_mode\": \"deterministic\", \"proposed_tables\": [\"Genre\", \"InvoiceLine\"], \"required_tables\": [\"Genre\", \"InvoiceLine\"], \"selected_tables\": [\"Genre\", \"InvoiceLine\", \"Track\"], \"added_bridges\": [\"Track\"], \"joins\": [{\"table\": \"InvoiceLine\", \"column\": \"TrackId\", \"target\": \"Track\", \"target_column\": \"TrackId\"}, {\"table\": \"Track\", \"column\": \"GenreId\", \"target\": \"Genre\", \"target_column\": \"GenreId\"}], \"tables\": [{\"table\": \"Genre\", \"create_table\": \"CREATE TABLE \\\"Genre\\\" (\\n  \\\"GenreId\\\" INTEGER NOT NULL,\\n  \\\"Name\\\" NVARCHAR(120),\\n  PRIMARY KEY (\\\"GenreId\\\")\\n)\", \"columns\": [{\"name\": \"GenreId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"Name\", \"type\": \"NVARCHAR(120)\", \"not_null\": false, \"pk\": 0}], \"sample_rows\": [[1, \"<redacted>\"], [2, \"<redacted>\"], [3, \"<redacted>\"]]}, {\"table\": \"InvoiceLine\", \"create_table\": \"CREATE TABLE \\\"InvoiceLine\\\" (\\n  \\\"InvoiceLineId\\\" INTEGER NOT NULL,\\n  \\\"InvoiceId\\\" INTEGER NOT NULL,\\n  \\\"TrackId\\\" INTEGER NOT NULL,\\n  \\\"UnitPrice\\\" NUMERIC(10,2) NOT NULL,\\n  \\\"Quantity\\\" INTEGER NOT NULL,\\n  PRIMARY KEY (\\\"InvoiceLineId\\\"),\\n  FOREIGN KEY (\\\"TrackId\\\") REFERENCES \\\"Track\\\" (\\\"TrackId\\\")\\n)\", \"columns\": [{\"name\": \"InvoiceLineId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"InvoiceId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"TrackId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"UnitPrice\", \"type\": \"NUMERIC(10,2)\", \"not_null\": true, \"pk\": 0}, {\"name\": \"Quantity\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}], \"sample_rows\": [[1, 1, 2, 0.99, 1], [2, 1, 4, 0.99, 1], [3, 2, 6, 0.99, 1]]}, {\"table\": \"Track\", \"create_table\": \"CREATE TABLE \\\"Track\\\" (\\n  \\\"TrackId\\\" INTEGER NOT NULL,\\n  \\\"GenreId\\\" INTEGER,\\n  \\\"Milliseconds\\\" INTEGER NOT NULL,\\n  \\\"UnitPrice\\\" NUMERIC(10,2) NOT NULL,\\n  PRIMARY KEY (\\\"TrackId\\\"),\\n  FOREIGN KEY (\\\"GenreId\\\") REFERENCES \\\"Genre\\\" (\\\"GenreId\\\")\\n)\", \"columns\": [{\"name\": \"TrackId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"GenreId\", \"type\": \"INTEGER\", \"not_null\": false, \"pk\": 0}, {\"name\": \"Milliseconds\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"UnitPrice\", \"type\": \"NUMERIC(10,2)\", \"not_null\": true, \"pk\": 0}], \"sample_rows\": [[1, 1, 343719, 0.99], [2, 1, 342562, 0.99], [3, 1, 230619, 0.99]]}], \"glossary\": [{\"id\": \"revenue\", \"kind\": \"metric\", \"aliases\": [\"revenue\", \"line revenue\"], \"description\": \"Line revenue in integer cents, not billed invoice totals.\", \"formula\": \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\", \"dependencies\": [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"], \"date_rule\": \"All available data unless the user supplies an explicit period.\"}, {\"id\": \"genre\", \"kind\": \"dimension\", \"aliases\": [\"genre\", \"genres\", \"music genre\"], \"description\": \"Genre name assigned to a track; join invoice lines through Track.\", \"formula\": \"Genre.Name\", \"dependencies\": [\"Genre.Name\", \"Genre.GenreId\", \"Track.GenreId\", \"Track.TrackId\", \"InvoiceLine.TrackId\"], \"date_rule\": \"Use the genre assigned in the current catalog.\"}], \"clarifications\": []}\nExit 0."
    },
    {
      "id": "step:110",
      "kind": "command",
      "title": "Link revenue to customer country safely",
      "path": "src/schema_link/cli.py",
      "blockId": "src/schema_link/cli.py#block4",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": "uv run --locked schema-link link chinook.db 'Revenue by country'",
      "output": "Verified stdout:\n{\"status\": \"linked\", \"message\": \"Authorized context only; SQL not generated.\", \"latest_date\": \"2025-12-22\", \"selection_mode\": \"deterministic\", \"proposed_tables\": [\"Customer\", \"InvoiceLine\"], \"required_tables\": [\"Customer\", \"InvoiceLine\"], \"selected_tables\": [\"Customer\", \"Invoice\", \"InvoiceLine\"], \"added_bridges\": [\"Invoice\"], \"joins\": [{\"table\": \"Invoice\", \"column\": \"CustomerId\", \"target\": \"Customer\", \"target_column\": \"CustomerId\"}, {\"table\": \"InvoiceLine\", \"column\": \"InvoiceId\", \"target\": \"Invoice\", \"target_column\": \"InvoiceId\"}], \"tables\": [{\"table\": \"Customer\", \"create_table\": \"CREATE TABLE \\\"Customer\\\" (\\n  \\\"CustomerId\\\" INTEGER NOT NULL,\\n  \\\"Country\\\" NVARCHAR(40),\\n  PRIMARY KEY (\\\"CustomerId\\\")\\n)\", \"columns\": [{\"name\": \"CustomerId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"Country\", \"type\": \"NVARCHAR(40)\", \"not_null\": false, \"pk\": 0}], \"sample_rows\": [[1, \"<redacted>\"], [2, \"<redacted>\"], [3, \"<redacted>\"]]}, {\"table\": \"Invoice\", \"create_table\": \"CREATE TABLE \\\"Invoice\\\" (\\n  \\\"InvoiceId\\\" INTEGER NOT NULL,\\n  \\\"CustomerId\\\" INTEGER NOT NULL,\\n  \\\"InvoiceDate\\\" DATETIME NOT NULL,\\n  \\\"BillingCountry\\\" NVARCHAR(40),\\n  PRIMARY KEY (\\\"InvoiceId\\\"),\\n  FOREIGN KEY (\\\"CustomerId\\\") REFERENCES \\\"Customer\\\" (\\\"CustomerId\\\")\\n)\", \"columns\": [{\"name\": \"InvoiceId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"CustomerId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"InvoiceDate\", \"type\": \"DATETIME\", \"not_null\": true, \"pk\": 0}, {\"name\": \"BillingCountry\", \"type\": \"NVARCHAR(40)\", \"not_null\": false, \"pk\": 0}], \"sample_rows\": [[1, 2, \"2021-01-01\", \"<redacted>\"], [2, 4, \"2021-01-02\", \"<redacted>\"], [3, 8, \"2021-01-03\", \"<redacted>\"]]}, {\"table\": \"InvoiceLine\", \"create_table\": \"CREATE TABLE \\\"InvoiceLine\\\" (\\n  \\\"InvoiceLineId\\\" INTEGER NOT NULL,\\n  \\\"InvoiceId\\\" INTEGER NOT NULL,\\n  \\\"TrackId\\\" INTEGER NOT NULL,\\n  \\\"UnitPrice\\\" NUMERIC(10,2) NOT NULL,\\n  \\\"Quantity\\\" INTEGER NOT NULL,\\n  PRIMARY KEY (\\\"InvoiceLineId\\\"),\\n  FOREIGN KEY (\\\"InvoiceId\\\") REFERENCES \\\"Invoice\\\" (\\\"InvoiceId\\\")\\n)\", \"columns\": [{\"name\": \"InvoiceLineId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"InvoiceId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"TrackId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"UnitPrice\", \"type\": \"NUMERIC(10,2)\", \"not_null\": true, \"pk\": 0}, {\"name\": \"Quantity\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}], \"sample_rows\": [[1, 1, 2, 0.99, 1], [2, 1, 4, 0.99, 1], [3, 2, 6, 0.99, 1]]}], \"glossary\": [{\"id\": \"revenue\", \"kind\": \"metric\", \"aliases\": [\"revenue\", \"line revenue\"], \"description\": \"Line revenue in integer cents, not billed invoice totals.\", \"formula\": \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\", \"dependencies\": [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"], \"date_rule\": \"All available data unless the user supplies an explicit period.\"}, {\"id\": \"customer_country\", \"kind\": \"dimension\", \"aliases\": [\"country\", \"customer country\", \"customer countries\"], \"description\": \"Customer's registered country; not the invoice billing address.\", \"formula\": \"Customer.Country\", \"dependencies\": [\"Customer.Country\", \"Customer.CustomerId\", \"Invoice.CustomerId\"], \"date_rule\": \"Use the stored customer country; no date filter by itself.\"}], \"clarifications\": []}\nExit 0."
    },
    {
      "id": "step:111",
      "kind": "command",
      "title": "Validate a supplied structured root-table proposal",
      "path": "src/schema_link/cli.py",
      "blockId": "src/schema_link/cli.py#block4",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": "uv run --locked schema-link link chinook.db 'Revenue by genre' --selection '{\"tables\":[\"Genre\",\"InvoiceLine\"]}'",
      "output": "Verified stdout:\n{\"status\": \"linked\", \"message\": \"Authorized context only; SQL not generated.\", \"latest_date\": \"2025-12-22\", \"selection_mode\": \"provided_json\", \"proposed_tables\": [\"Genre\", \"InvoiceLine\"], \"required_tables\": [\"Genre\", \"InvoiceLine\"], \"selected_tables\": [\"Genre\", \"InvoiceLine\", \"Track\"], \"added_bridges\": [\"Track\"], \"joins\": [{\"table\": \"InvoiceLine\", \"column\": \"TrackId\", \"target\": \"Track\", \"target_column\": \"TrackId\"}, {\"table\": \"Track\", \"column\": \"GenreId\", \"target\": \"Genre\", \"target_column\": \"GenreId\"}], \"tables\": [{\"table\": \"Genre\", \"create_table\": \"CREATE TABLE \\\"Genre\\\" (\\n  \\\"GenreId\\\" INTEGER NOT NULL,\\n  \\\"Name\\\" NVARCHAR(120),\\n  PRIMARY KEY (\\\"GenreId\\\")\\n)\", \"columns\": [{\"name\": \"GenreId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"Name\", \"type\": \"NVARCHAR(120)\", \"not_null\": false, \"pk\": 0}], \"sample_rows\": [[1, \"<redacted>\"], [2, \"<redacted>\"], [3, \"<redacted>\"]]}, {\"table\": \"InvoiceLine\", \"create_table\": \"CREATE TABLE \\\"InvoiceLine\\\" (\\n  \\\"InvoiceLineId\\\" INTEGER NOT NULL,\\n  \\\"InvoiceId\\\" INTEGER NOT NULL,\\n  \\\"TrackId\\\" INTEGER NOT NULL,\\n  \\\"UnitPrice\\\" NUMERIC(10,2) NOT NULL,\\n  \\\"Quantity\\\" INTEGER NOT NULL,\\n  PRIMARY KEY (\\\"InvoiceLineId\\\"),\\n  FOREIGN KEY (\\\"TrackId\\\") REFERENCES \\\"Track\\\" (\\\"TrackId\\\")\\n)\", \"columns\": [{\"name\": \"InvoiceLineId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"InvoiceId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"TrackId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"UnitPrice\", \"type\": \"NUMERIC(10,2)\", \"not_null\": true, \"pk\": 0}, {\"name\": \"Quantity\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}], \"sample_rows\": [[1, 1, 2, 0.99, 1], [2, 1, 4, 0.99, 1], [3, 2, 6, 0.99, 1]]}, {\"table\": \"Track\", \"create_table\": \"CREATE TABLE \\\"Track\\\" (\\n  \\\"TrackId\\\" INTEGER NOT NULL,\\n  \\\"GenreId\\\" INTEGER,\\n  \\\"Milliseconds\\\" INTEGER NOT NULL,\\n  \\\"UnitPrice\\\" NUMERIC(10,2) NOT NULL,\\n  PRIMARY KEY (\\\"TrackId\\\"),\\n  FOREIGN KEY (\\\"GenreId\\\") REFERENCES \\\"Genre\\\" (\\\"GenreId\\\")\\n)\", \"columns\": [{\"name\": \"TrackId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"GenreId\", \"type\": \"INTEGER\", \"not_null\": false, \"pk\": 0}, {\"name\": \"Milliseconds\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"UnitPrice\", \"type\": \"NUMERIC(10,2)\", \"not_null\": true, \"pk\": 0}], \"sample_rows\": [[1, 1, 343719, 0.99], [2, 1, 342562, 0.99], [3, 1, 230619, 0.99]]}], \"glossary\": [{\"id\": \"revenue\", \"kind\": \"metric\", \"aliases\": [\"revenue\", \"line revenue\"], \"description\": \"Line revenue in integer cents, not billed invoice totals.\", \"formula\": \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\", \"dependencies\": [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"], \"date_rule\": \"All available data unless the user supplies an explicit period.\"}, {\"id\": \"genre\", \"kind\": \"dimension\", \"aliases\": [\"genre\", \"genres\", \"music genre\"], \"description\": \"Genre name assigned to a track; join invoice lines through Track.\", \"formula\": \"Genre.Name\", \"dependencies\": [\"Genre.Name\", \"Genre.GenreId\", \"Track.GenreId\", \"Track.TrackId\", \"InvoiceLine.TrackId\"], \"date_rule\": \"Use the genre assigned in the current catalog.\"}], \"clarifications\": []}\nExit 0."
    },
    {
      "id": "step:112",
      "kind": "command",
      "title": "Include invoice date metadata for a temporal revenue question",
      "path": "src/schema_link/cli.py",
      "blockId": "src/schema_link/cli.py#block4",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": "uv run --locked schema-link link chinook.db 'Revenue by genre in 2025'",
      "output": "Verified stdout:\n{\"status\": \"linked\", \"message\": \"Authorized context only; SQL not generated.\", \"latest_date\": \"2025-12-22\", \"selection_mode\": \"deterministic\", \"proposed_tables\": [\"Genre\", \"Invoice\", \"InvoiceLine\"], \"required_tables\": [\"Genre\", \"Invoice\", \"InvoiceLine\"], \"selected_tables\": [\"Genre\", \"Invoice\", \"InvoiceLine\", \"Track\"], \"added_bridges\": [\"Track\"], \"joins\": [{\"table\": \"InvoiceLine\", \"column\": \"TrackId\", \"target\": \"Track\", \"target_column\": \"TrackId\"}, {\"table\": \"InvoiceLine\", \"column\": \"InvoiceId\", \"target\": \"Invoice\", \"target_column\": \"InvoiceId\"}, {\"table\": \"Track\", \"column\": \"GenreId\", \"target\": \"Genre\", \"target_column\": \"GenreId\"}], \"tables\": [{\"table\": \"Genre\", \"create_table\": \"CREATE TABLE \\\"Genre\\\" (\\n  \\\"GenreId\\\" INTEGER NOT NULL,\\n  \\\"Name\\\" NVARCHAR(120),\\n  PRIMARY KEY (\\\"GenreId\\\")\\n)\", \"columns\": [{\"name\": \"GenreId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"Name\", \"type\": \"NVARCHAR(120)\", \"not_null\": false, \"pk\": 0}], \"sample_rows\": [[1, \"<redacted>\"], [2, \"<redacted>\"], [3, \"<redacted>\"]]}, {\"table\": \"Invoice\", \"create_table\": \"CREATE TABLE \\\"Invoice\\\" (\\n  \\\"InvoiceId\\\" INTEGER NOT NULL,\\n  \\\"CustomerId\\\" INTEGER NOT NULL,\\n  \\\"InvoiceDate\\\" DATETIME NOT NULL,\\n  \\\"BillingCountry\\\" NVARCHAR(40),\\n  PRIMARY KEY (\\\"InvoiceId\\\")\\n)\", \"columns\": [{\"name\": \"InvoiceId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"CustomerId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"InvoiceDate\", \"type\": \"DATETIME\", \"not_null\": true, \"pk\": 0}, {\"name\": \"BillingCountry\", \"type\": \"NVARCHAR(40)\", \"not_null\": false, \"pk\": 0}], \"sample_rows\": [[1, 2, \"2021-01-01\", \"<redacted>\"], [2, 4, \"2021-01-02\", \"<redacted>\"], [3, 8, \"2021-01-03\", \"<redacted>\"]]}, {\"table\": \"InvoiceLine\", \"create_table\": \"CREATE TABLE \\\"InvoiceLine\\\" (\\n  \\\"InvoiceLineId\\\" INTEGER NOT NULL,\\n  \\\"InvoiceId\\\" INTEGER NOT NULL,\\n  \\\"TrackId\\\" INTEGER NOT NULL,\\n  \\\"UnitPrice\\\" NUMERIC(10,2) NOT NULL,\\n  \\\"Quantity\\\" INTEGER NOT NULL,\\n  PRIMARY KEY (\\\"InvoiceLineId\\\"),\\n  FOREIGN KEY (\\\"TrackId\\\") REFERENCES \\\"Track\\\" (\\\"TrackId\\\"),\\n  FOREIGN KEY (\\\"InvoiceId\\\") REFERENCES \\\"Invoice\\\" (\\\"InvoiceId\\\")\\n)\", \"columns\": [{\"name\": \"InvoiceLineId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"InvoiceId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"TrackId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"UnitPrice\", \"type\": \"NUMERIC(10,2)\", \"not_null\": true, \"pk\": 0}, {\"name\": \"Quantity\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}], \"sample_rows\": [[1, 1, 2, 0.99, 1], [2, 1, 4, 0.99, 1], [3, 2, 6, 0.99, 1]]}, {\"table\": \"Track\", \"create_table\": \"CREATE TABLE \\\"Track\\\" (\\n  \\\"TrackId\\\" INTEGER NOT NULL,\\n  \\\"GenreId\\\" INTEGER,\\n  \\\"Milliseconds\\\" INTEGER NOT NULL,\\n  \\\"UnitPrice\\\" NUMERIC(10,2) NOT NULL,\\n  PRIMARY KEY (\\\"TrackId\\\"),\\n  FOREIGN KEY (\\\"GenreId\\\") REFERENCES \\\"Genre\\\" (\\\"GenreId\\\")\\n)\", \"columns\": [{\"name\": \"TrackId\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 1}, {\"name\": \"GenreId\", \"type\": \"INTEGER\", \"not_null\": false, \"pk\": 0}, {\"name\": \"Milliseconds\", \"type\": \"INTEGER\", \"not_null\": true, \"pk\": 0}, {\"name\": \"UnitPrice\", \"type\": \"NUMERIC(10,2)\", \"not_null\": true, \"pk\": 0}], \"sample_rows\": [[1, 1, 343719, 0.99], [2, 1, 342562, 0.99], [3, 1, 230619, 0.99]]}], \"glossary\": [{\"id\": \"revenue\", \"kind\": \"metric\", \"aliases\": [\"revenue\", \"line revenue\"], \"description\": \"Line revenue in integer cents, not billed invoice totals.\", \"formula\": \"SUM(CAST(ROUND(InvoiceLine.UnitPrice * 100) AS INTEGER) * InvoiceLine.Quantity)\", \"dependencies\": [\"InvoiceLine.UnitPrice\", \"InvoiceLine.Quantity\", \"InvoiceLine.InvoiceId\"], \"date_rule\": \"All available data unless the user supplies an explicit period.\"}, {\"id\": \"genre\", \"kind\": \"dimension\", \"aliases\": [\"genre\", \"genres\", \"music genre\"], \"description\": \"Genre name assigned to a track; join invoice lines through Track.\", \"formula\": \"Genre.Name\", \"dependencies\": [\"Genre.Name\", \"Genre.GenreId\", \"Track.GenreId\", \"Track.TrackId\", \"InvoiceLine.TrackId\"], \"date_rule\": \"Use the genre assigned in the current catalog.\"}], \"clarifications\": []}\nExit 0."
    },
    {
      "id": "step:113",
      "kind": "command",
      "title": "Pause a question with unresolved sales meaning",
      "path": "src/schema_link/cli.py",
      "blockId": "src/schema_link/cli.py#block4",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": "uv run --locked schema-link link chinook.db 'Sales by country'",
      "output": "Verified stdout:\n{\"status\": \"clarify\", \"message\": \"Resolve the listed ambiguities before selecting a metric.\", \"latest_date\": \"2025-12-22\", \"selection_mode\": null, \"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [], \"joins\": [], \"tables\": [], \"glossary\": [], \"clarifications\": [{\"id\": \"sales\", \"aliases\": [\"sales\", \"total sales\"], \"options\": [\"revenue\", \"tracks_sold\", \"invoice_count\"], \"question\": \"Do you mean line revenue, units sold, or number of invoices?\"}]}\nExit 0."
    },
    {
      "id": "step:114",
      "kind": "command",
      "title": "Return unknown for unsupported profit",
      "path": "src/schema_link/cli.py",
      "blockId": "src/schema_link/cli.py#block4",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": "uv run --locked schema-link link chinook.db 'Profit by country'",
      "output": "Verified stdout:\n{\"status\": \"unknown\", \"message\": \"No supported metric phrase recognized; specify a defined metric.\", \"latest_date\": \"2025-12-22\", \"selection_mode\": null, \"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [], \"joins\": [], \"tables\": [], \"glossary\": [], \"clarifications\": []}\nExit 0."
    },
    {
      "id": "step:115",
      "kind": "command",
      "title": "Deny a request for customer email context",
      "path": "src/schema_link/cli.py",
      "blockId": "src/schema_link/cli.py#block4",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": "uv run --locked schema-link link chinook.db 'Revenue by customer email'",
      "output": "Verified stdout:\n{\"status\": \"restricted\", \"message\": \"Requested context is not authorized.\", \"latest_date\": null, \"selection_mode\": null, \"proposed_tables\": [], \"required_tables\": [], \"selected_tables\": [], \"added_bridges\": [], \"joins\": [], \"tables\": [], \"glossary\": [], \"clarifications\": []}\nExit 0."
    },
    {
      "id": "step:116",
      "kind": "command",
      "title": "Reject a well-formed but invented table",
      "path": "src/schema_link/cli.py",
      "blockId": "src/schema_link/cli.py#block4",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": "uv run --locked schema-link link chinook.db 'Revenue by genre' --selection '{\"tables\":[\"Genre\",\"InvoiceLine\",\"Invented\"]}'",
      "output": "Verified stderr:\nError: Selection contains a missing or unauthorized table.\nExit 1."
    },
    {
      "id": "step:117",
      "kind": "command",
      "title": "Reject an actual but unauthorized table",
      "path": "src/schema_link/cli.py",
      "blockId": "src/schema_link/cli.py#block4",
      "phase": "06 · Verify the access boundary",
      "snapshot": "import argparse\nimport json\nimport sqlite3\nimport sys\nfrom pathlib import Path\n\nimport yaml\nfrom .context import discover_database, build_context\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Discover and link authorized Chinook schema context.\")\n    actions = parser.add_subparsers(dest=\"action\", required=True)\n    discover = actions.add_parser(\"discover\")\n    discover.add_argument(\"db\", type=Path)\n    link = actions.add_parser(\"link\")\n    link.add_argument(\"db\", type=Path)\n    link.add_argument(\"question\")\n    link.add_argument(\"--selection\", help=\"Optional strict JSON table selection.\")\n    args = parser.parse_args()\n    try:\n        if args.action == \"discover\":\n            result = discover_database(args.db)\n        else:\n            result = build_context(args.db, args.question, args.selection)\n        print(json.dumps(result, ensure_ascii=True))\n    except ValueError as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    except (OSError, sqlite3.Error, yaml.YAMLError):\n        print(\"Error: Schema context unavailable.\", file=sys.stderr)\n        return 1\n    return 0\n",
      "command": "uv run --locked schema-link link chinook.db 'Revenue by genre' --selection '{\"tables\":[\"Genre\",\"InvoiceLine\",\"Employee\"]}'",
      "output": "Verified stderr:\nError: Selection contains a missing or unauthorized table.\nExit 1."
    },
    {
      "id": "step:118",
      "kind": "setup",
      "title": "Run the complete real schema-linking test suite",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify the access boundary",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "Verified: 29 passed."
    },
    {
      "id": "step:119",
      "kind": "result",
      "title": "Your finished authorized schema linker",
      "path": null,
      "blockId": null,
      "phase": "07 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:120",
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
      "evidence": "Resolves actual prior packages through repository path sources."
    },
    {
      "from": "pyproject.toml#block4",
      "to": "src/schema_link/cli.py#block2",
      "evidence": "The installed entry point resolves the real CLI."
    },
    {
      "from": "src/schema_link/schema.py#block4",
      "to": "src/schema_link/policy.py#block2",
      "evidence": "Filters actual schema metadata through the fixed table policy."
    },
    {
      "from": "src/schema_link/schema.py#block4",
      "to": "src/schema_link/policy.py#block6",
      "evidence": "Binds only allowed table names."
    },
    {
      "from": "src/schema_link/schema.py#block5",
      "to": "src/schema_link/policy.py#block3",
      "evidence": "Retrieves only approved column metadata."
    },
    {
      "from": "src/schema_link/schema.py#block5",
      "to": "src/schema_link/policy.py#block6",
      "evidence": "Binds authorized column names to metadata filters."
    },
    {
      "from": "src/schema_link/schema.py#block6",
      "to": "src/schema_link/schema.py#block2",
      "evidence": "Constructs validated typed column details."
    },
    {
      "from": "src/schema_link/schema.py#block7",
      "to": "src/schema_link/policy.py#block2",
      "evidence": "Restricts discovered edges to authorized source and target tables."
    },
    {
      "from": "src/schema_link/schema.py#block8",
      "to": "src/schema_link/schema.py#block3",
      "evidence": "Constructs only complete approved single-column foreign keys."
    },
    {
      "from": "src/schema_link/schema.py#block9",
      "to": "src/schema_link/policy.py#block5",
      "evidence": "Renders authorized field names with safe identifier quoting."
    },
    {
      "from": "src/schema_link/schema.py#block10",
      "to": "src/schema_link/schema.py#block8",
      "evidence": "Uses only approved actual join metadata."
    },
    {
      "from": "src/schema_link/schema.py#block12",
      "to": "src/schema_link/schema.py#block11",
      "evidence": "Redacts unexpected and free-text values."
    },
    {
      "from": "src/schema_link/schema.py#block13",
      "to": "src/schema_link/policy.py#block3",
      "evidence": "Verifies exact authorized sample projection."
    },
    {
      "from": "src/schema_link/schema.py#block14",
      "to": "src/schema_link/policy.py#block4",
      "evidence": "Binds the fixed three-row cap."
    },
    {
      "from": "src/schema_link/schema.py#block14",
      "to": "src/schema_link/schema.py#block11",
      "evidence": "Sanitizes values before returning any samples."
    },
    {
      "from": "src/schema_link/schema.py#block15",
      "to": "src/schema_link/schema.py#block5",
      "evidence": "Reads actual authorized columns for selected table."
    },
    {
      "from": "src/schema_link/schema.py#block15",
      "to": "src/schema_link/schema.py#block9",
      "evidence": "Renders projected DDL from validated metadata."
    },
    {
      "from": "src/schema_link/schema.py#block15",
      "to": "src/schema_link/schema.py#block14",
      "evidence": "Returns only bounded sanitized samples."
    },
    {
      "from": "src/schema_link/selection.py#block2",
      "to": "src/schema_link/selection.py#block1",
      "evidence": "Reuses the actual prior strict structured-output model configuration."
    },
    {
      "from": "src/schema_link/selection.py#block3",
      "to": "src/schema_link/selection.py#block2",
      "evidence": "Validates exact typed candidate shape."
    },
    {
      "from": "src/schema_link/selection.py#block3",
      "to": "src/schema_link/policy.py#block4",
      "evidence": "Caps JSON bytes before parsing."
    },
    {
      "from": "src/schema_link/selection.py#block7",
      "to": "src/schema_link/selection.py#block5",
      "evidence": "Derives roots from trusted formula and date references."
    },
    {
      "from": "src/schema_link/selection.py#block8",
      "to": "src/schema_link/policy.py#block2",
      "evidence": "Validates all matched glossary dependencies against the policy."
    },
    {
      "from": "src/schema_link/selection.py#block8",
      "to": "src/schema_link/selection.py#block6",
      "evidence": "Adds Invoice for recognized time cues in purchase-line questions."
    },
    {
      "from": "src/schema_link/selection.py#block9",
      "to": "src/schema_link/schema.py#block8",
      "evidence": "Builds adjacency from actual approved relationships."
    },
    {
      "from": "src/schema_link/selection.py#block11",
      "to": "src/schema_link/selection.py#block9",
      "evidence": "Traverses the authorized neighbor graph."
    },
    {
      "from": "src/schema_link/selection.py#block12",
      "to": "src/schema_link/selection.py#block10",
      "evidence": "Completes shortest authorized connecting paths."
    },
    {
      "from": "src/schema_link/selection.py#block13",
      "to": "src/schema_link/selection.py#block4",
      "evidence": "Checks validated structured candidate names and required roots."
    },
    {
      "from": "src/schema_link/selection.py#block14",
      "to": "src/schema_link/selection.py#block12",
      "evidence": "Uses real connecting closure for relevant roots and bridges."
    },
    {
      "from": "src/schema_link/context.py#block4",
      "to": "src/schema_link/context.py#block3",
      "evidence": "Checks known restricted terms using the shared tokenizer."
    },
    {
      "from": "src/schema_link/context.py#block5",
      "to": "src/schema_link/policy.py#block4",
      "evidence": "Enforces the serialized context byte ceiling."
    },
    {
      "from": "src/schema_link/context.py#block6",
      "to": "src/schema_link/schema.py#block4",
      "evidence": "Reads only present approved table names."
    },
    {
      "from": "src/schema_link/context.py#block6",
      "to": "src/schema_link/schema.py#block8",
      "evidence": "Gets approved actual key relationships."
    },
    {
      "from": "src/schema_link/context.py#block7",
      "to": "src/schema_link/context.py#block6",
      "evidence": "Returns initial metadata without sampling."
    },
    {
      "from": "src/schema_link/context.py#block10",
      "to": "src/schema_link/context.py#block4",
      "evidence": "Rejects known restricted requests before database access."
    },
    {
      "from": "src/schema_link/context.py#block11",
      "to": "src/schema_link/context.py#block6",
      "evidence": "Uses one read transaction for the authorized metadata snapshot."
    },
    {
      "from": "src/schema_link/context.py#block11",
      "to": "src/schema_link/context.py#block1",
      "evidence": "Calls the real prior pure glossary match."
    },
    {
      "from": "src/schema_link/context.py#block12",
      "to": "src/schema_link/context.py#block8",
      "evidence": "Returns no selected context while unresolved."
    },
    {
      "from": "src/schema_link/context.py#block12",
      "to": "src/schema_link/selection.py#block7",
      "evidence": "Derives authorized formula roots after glossary matching."
    },
    {
      "from": "src/schema_link/context.py#block13",
      "to": "src/schema_link/selection.py#block3",
      "evidence": "Validates provided or deterministic candidate JSON."
    },
    {
      "from": "src/schema_link/context.py#block13",
      "to": "src/schema_link/selection.py#block14",
      "evidence": "Enforces authorization, relevance and bridge completion."
    },
    {
      "from": "src/schema_link/context.py#block14",
      "to": "src/schema_link/schema.py#block15",
      "evidence": "Fetches only selected authorized table contexts."
    },
    {
      "from": "src/schema_link/context.py#block14",
      "to": "src/schema_link/context.py#block9",
      "evidence": "Keeps only dependency hints belonging to selected tables."
    },
    {
      "from": "src/schema_link/context.py#block14",
      "to": "src/schema_link/context.py#block5",
      "evidence": "Checks final serialized context size."
    },
    {
      "from": "src/schema_link/cli.py#block3",
      "to": "src/schema_link/context.py#block7",
      "evidence": "Invokes actual initial discovery."
    },
    {
      "from": "src/schema_link/cli.py#block3",
      "to": "src/schema_link/context.py#block10",
      "evidence": "Invokes actual schema linker."
    },
    {
      "from": "tests/test_context.py#block4",
      "to": "src/schema_link/context.py#block7",
      "evidence": "Checks actual authorized table and key view."
    },
    {
      "from": "tests/test_context.py#block5",
      "to": "src/schema_link/selection.py#block14",
      "evidence": "Asserts actual genre revenue bridge."
    },
    {
      "from": "tests/test_context.py#block6",
      "to": "src/schema_link/schema.py#block8",
      "evidence": "Checks exact authorized real key pairs."
    },
    {
      "from": "tests/test_context.py#block7",
      "to": "src/schema_link/selection.py#block12",
      "evidence": "Asserts invoice bridge for registered customer country."
    },
    {
      "from": "tests/test_context.py#block8",
      "to": "src/schema_link/selection.py#block7",
      "evidence": "Checks conditional join hints do not force unrelated tables."
    },
    {
      "from": "tests/test_context.py#block9",
      "to": "src/schema_link/selection.py#block8",
      "evidence": "Checks relevant invoice-date context."
    },
    {
      "from": "tests/test_context.py#block10",
      "to": "src/schema_link/context.py#block13",
      "evidence": "Exercises supplied structured JSON."
    },
    {
      "from": "tests/test_context.py#block11",
      "to": "src/schema_link/selection.py#block3",
      "evidence": "Rejects invalid candidate shapes and duplicate names."
    },
    {
      "from": "tests/test_context.py#block12",
      "to": "src/schema_link/selection.py#block13",
      "evidence": "Rejects invented or unauthorized tables and omitted roots."
    },
    {
      "from": "tests/test_context.py#block12",
      "to": "src/schema_link/selection.py#block14",
      "evidence": "Rejects unrelated authorized table."
    },
    {
      "from": "tests/test_context.py#block13",
      "to": "src/schema_link/context.py#block12",
      "evidence": "Ensures unresolved questions have no schema samples."
    },
    {
      "from": "tests/test_context.py#block14",
      "to": "src/schema_link/context.py#block10",
      "evidence": "Proves early no-connection denial."
    },
    {
      "from": "tests/test_context.py#block15",
      "to": "src/schema_link/schema.py#block6",
      "evidence": "Checks exact approved schema projections."
    },
    {
      "from": "tests/test_context.py#block16",
      "to": "src/schema_link/schema.py#block10",
      "evidence": "Ensures restricted schema names are absent from projected context."
    },
    {
      "from": "tests/test_context.py#block18",
      "to": "src/schema_link/schema.py#block12",
      "evidence": "Proves planted free-text and private sentinel values are not disclosed."
    },
    {
      "from": "tests/test_context.py#block20",
      "to": "src/schema_link/schema.py#block14",
      "evidence": "Verifies actual selected-only limited SQL sampling."
    },
    {
      "from": "tests/test_context.py#block20",
      "to": "src/schema_link/schema.py#block5",
      "evidence": "Verifies full column metadata inspected only for selected tables."
    },
    {
      "from": "tests/test_context.py#block21",
      "to": "src/schema_link/selection.py#block13",
      "evidence": "Rejects an allowed yet absent root table."
    },
    {
      "from": "tests/test_context.py#block22",
      "to": "src/schema_link/selection.py#block11",
      "evidence": "Fails disconnected graph rather than inventing keys."
    },
    {
      "from": "tests/test_context.py#block23",
      "to": "src/schema_link/context.py#block5",
      "evidence": "Checks response bytes and input sizes."
    },
    {
      "from": "tests/test_context.py#block24",
      "to": "src/schema_link/context.py#block11",
      "evidence": "Checks unchanged database after actual read-only operations."
    },
    {
      "from": "tests/test_context.py#block25",
      "to": "src/schema_link/selection.py#block2",
      "evidence": "Checks exact JSON schema shape."
    },
    {
      "from": "tests/test_context.py#block26",
      "to": "src/schema_link/schema.py#block5",
      "evidence": "Rejects unauthorized direct metadata access."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
