window.MINI_REPLAY_DATA = {
  "revision": "ai-d04-m09-bounded-sql-self-correction-graph-1",
  "palette": {
    "Package foundation": "#65c9a8",
    "Bounded state and feedback": "#efb675",
    "Clarification and schema": "#8aa9ef",
    "Generate validate and execute": "#d2a1e6",
    "Compile the graph and CLI": "#76d7d7",
    "Verify real graph paths": "#ef9a9a"
  },
  "descriptions": {
    "Package foundation": "Install the actual graph framework and prior SQL packages.",
    "Bounded state and feedback": "Define typed graph state, attempt budget and redacted feedback.",
    "Clarification and schema": "Resolve known clarification and select a fixed trusted schema.",
    "Generate validate and execute": "Generate, validate, execute and route bounded repairs.",
    "Compile the graph and CLI": "Compile explicit LangGraph transitions and expose the CLI.",
    "Verify real graph paths": "Verify actual graph paths, timeout repair, exhaustion and unchanged data."
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Contract": "#80bdf1",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Pinned package configuration",
    "Contract": "Typed state and independent budget",
    "Application": "Actual graph orchestration and SQL boundaries",
    "Testing": "Executable runtime regression tests"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Package foundation",
      "layer": "Configuration",
      "blocks": [
        {
          "id": "pyproject.toml#block1",
          "name": "Pin the build backend",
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
          "comment": "Pin the build backend"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Pin LangGraph and existing SQL packages",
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
          "comment": "Pin LangGraph and existing SQL packages"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Locate the actual upstream packages",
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
          "comment": "Locate the actual upstream packages"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Resolve the remaining local dependencies",
          "start": 20,
          "end": 24,
          "highlight": [
            [
              20,
              24
            ]
          ],
          "domain": "Package foundation",
          "kind": "config",
          "comment": "Resolve the remaining local dependencies"
        },
        {
          "id": "pyproject.toml#block5",
          "name": "Register the graph command and test dependency",
          "start": 26,
          "end": 33,
          "highlight": [
            [
              26,
              33
            ]
          ],
          "domain": "Package foundation",
          "kind": "config",
          "comment": "Register the graph command and test dependency"
        }
      ]
    },
    "src/sql_correction/__init__.py": {
      "primary": "Package foundation",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/sql_correction/__init__.py#block1",
          "name": "Expose the package version",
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
          "comment": "Expose the package version"
        }
      ]
    },
    "src/sql_correction/state.py": {
      "primary": "Bounded state and feedback",
      "layer": "Contract",
      "blocks": [
        {
          "id": "src/sql_correction/state.py#block1",
          "name": "Import typed records and an append reducer",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Bounded state and feedback",
          "kind": "import",
          "comment": "Import typed records and an append reducer"
        },
        {
          "id": "src/sql_correction/state.py#block2",
          "name": "Define fixed generation and graph step limits",
          "start": 9,
          "end": 10,
          "highlight": [
            [
              9,
              10
            ]
          ],
          "domain": "Bounded state and feedback",
          "kind": "config",
          "comment": "Define fixed generation and graph step limits"
        },
        {
          "id": "src/sql_correction/state.py#block3",
          "name": "Define a compact trace event",
          "start": 13,
          "end": 17,
          "highlight": [
            [
              13,
              17
            ]
          ],
          "domain": "Bounded state and feedback",
          "kind": "class",
          "comment": "Define a compact trace event"
        },
        {
          "id": "src/sql_correction/state.py#block4",
          "name": "Carry the question and trusted context",
          "start": 20,
          "end": 25,
          "highlight": [
            [
              20,
              25
            ]
          ],
          "domain": "Bounded state and feedback",
          "kind": "class",
          "comment": "Carry the question and trusted context"
        },
        {
          "id": "src/sql_correction/state.py#block5",
          "name": "Keep draft approval and result separate",
          "start": 26,
          "end": 31,
          "highlight": [
            [
              26,
              31
            ]
          ],
          "domain": "Bounded state and feedback",
          "kind": "method",
          "comment": "Keep draft approval and result separate"
        },
        {
          "id": "src/sql_correction/state.py#block6",
          "name": "Declare routing and accumulated trace fields",
          "start": 32,
          "end": 35,
          "highlight": [
            [
              32,
              35
            ]
          ],
          "domain": "Bounded state and feedback",
          "kind": "method",
          "comment": "Declare routing and accumulated trace fields"
        },
        {
          "id": "src/sql_correction/state.py#block7",
          "name": "Initialize an unapproved graph run",
          "start": 38,
          "end": 42,
          "highlight": [
            [
              38,
              42
            ]
          ],
          "domain": "Bounded state and feedback",
          "kind": "method",
          "comment": "Initialize an unapproved graph run"
        }
      ]
    },
    "src/sql_correction/feedback.py": {
      "primary": "Bounded state and feedback",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/sql_correction/feedback.py#block1",
          "name": "Import the real prompt and AST helpers",
          "start": 1,
          "end": 6,
          "highlight": [
            [
              1,
              6
            ]
          ],
          "domain": "Bounded state and feedback",
          "kind": "import",
          "comment": "Import the real prompt and AST helpers"
        },
        {
          "id": "src/sql_correction/feedback.py#block2",
          "name": "Define fixed repair hints for invalid SQL",
          "start": 8,
          "end": 13,
          "highlight": [
            [
              8,
              13
            ]
          ],
          "domain": "Bounded state and feedback",
          "kind": "config",
          "comment": "Define fixed repair hints for invalid SQL"
        },
        {
          "id": "src/sql_correction/feedback.py#block3",
          "name": "Define safe database repair guidance",
          "start": 14,
          "end": 19,
          "highlight": [
            [
              14,
              19
            ]
          ],
          "domain": "Bounded state and feedback",
          "kind": "config",
          "comment": "Define safe database repair guidance"
        },
        {
          "id": "src/sql_correction/feedback.py#block4",
          "name": "Normalize remaining validator denial categories",
          "start": 21,
          "end": 28,
          "highlight": [
            [
              21,
              28
            ]
          ],
          "domain": "Bounded state and feedback",
          "kind": "config",
          "comment": "Normalize remaining validator denial categories"
        },
        {
          "id": "src/sql_correction/feedback.py#block5",
          "name": "Build the next prompt without raw failed SQL",
          "start": 31,
          "end": 36,
          "highlight": [
            [
              31,
              36
            ]
          ],
          "domain": "Bounded state and feedback",
          "kind": "method",
          "comment": "Build the next prompt without raw failed SQL"
        },
        {
          "id": "src/sql_correction/feedback.py#block6",
          "name": "Keep repair prompts within the original size budget",
          "start": 37,
          "end": 40,
          "highlight": [
            [
              37,
              40
            ]
          ],
          "domain": "Bounded state and feedback",
          "kind": "method",
          "comment": "Keep repair prompts within the original size budget"
        },
        {
          "id": "src/sql_correction/feedback.py#block7",
          "name": "Prepare an approved SQL preview that protects generated text",
          "start": 43,
          "end": 50,
          "highlight": [
            [
              43,
              50
            ]
          ],
          "domain": "Bounded state and feedback",
          "kind": "method",
          "comment": "Prepare an approved SQL preview that protects generated text"
        },
        {
          "id": "src/sql_correction/feedback.py#block8",
          "name": "Redact literals and generated identifiers for display",
          "start": 51,
          "end": 57,
          "highlight": [
            [
              51,
              57
            ]
          ],
          "domain": "Bounded state and feedback",
          "kind": "method",
          "comment": "Redact literals and generated identifiers for display"
        }
      ]
    },
    "src/sql_correction/budget.py": {
      "primary": "Bounded state and feedback",
      "layer": "Contract",
      "blocks": [
        {
          "id": "src/sql_correction/budget.py#block1",
          "name": "Count attempted model dispatches before calling the provider",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Bounded state and feedback",
          "kind": "method",
          "comment": "Count attempted model dispatches before calling the provider"
        },
        {
          "id": "src/sql_correction/budget.py#block2",
          "name": "Enforce the attempt ceiling at the provider boundary",
          "start": 9,
          "end": 13,
          "highlight": [
            [
              9,
              13
            ]
          ],
          "domain": "Bounded state and feedback",
          "kind": "method",
          "comment": "Enforce the attempt ceiling at the provider boundary"
        }
      ]
    },
    "src/sql_correction/nodes.py": {
      "primary": "Clarification and schema",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/sql_correction/nodes.py#block1",
          "name": "Import actual upstream clarification and schema functions",
          "start": 1,
          "end": 6,
          "highlight": [
            [
              1,
              6
            ]
          ],
          "domain": "Clarification and schema",
          "kind": "import",
          "comment": "Import actual upstream clarification and schema functions"
        },
        {
          "id": "src/sql_correction/nodes.py#block2",
          "name": "Import generation validation and execution interfaces",
          "start": 7,
          "end": 14,
          "highlight": [
            [
              7,
              14
            ]
          ],
          "domain": "Clarification and schema",
          "kind": "import",
          "comment": "Import generation validation and execution interfaces"
        },
        {
          "id": "src/sql_correction/nodes.py#block3",
          "name": "Bind trusted dependencies to the nodes",
          "start": 17,
          "end": 22,
          "highlight": [
            [
              17,
              22
            ]
          ],
          "domain": "Clarification and schema",
          "kind": "class",
          "comment": "Bind trusted dependencies to the nodes"
        },
        {
          "id": "src/sql_correction/nodes.py#block4",
          "name": "Record each completed transition",
          "start": 24,
          "end": 29,
          "highlight": [
            [
              24,
              29
            ]
          ],
          "domain": "Clarification and schema",
          "kind": "method",
          "comment": "Record each completed transition"
        },
        {
          "id": "src/sql_correction/nodes.py#block5",
          "name": "Stop before execution when clarification is needed",
          "start": 31,
          "end": 34,
          "highlight": [
            [
              31,
              34
            ]
          ],
          "domain": "Clarification and schema",
          "kind": "method",
          "comment": "Stop before execution when clarification is needed"
        },
        {
          "id": "src/sql_correction/nodes.py#block6",
          "name": "Check the question before linking the database schema",
          "start": 36,
          "end": 41,
          "highlight": [
            [
              36,
              41
            ]
          ],
          "domain": "Clarification and schema",
          "kind": "method",
          "comment": "Check the question before linking the database schema"
        },
        {
          "id": "src/sql_correction/nodes.py#block7",
          "name": "Require a real option before resolving ambiguity",
          "start": 42,
          "end": 48,
          "highlight": [
            [
              42,
              48
            ]
          ],
          "domain": "Clarification and schema",
          "kind": "method",
          "comment": "Require a real option before resolving ambiguity"
        },
        {
          "id": "src/sql_correction/nodes.py#block8",
          "name": "Require explicit restatement of a vague period",
          "start": 49,
          "end": 53,
          "highlight": [
            [
              49,
              53
            ]
          ],
          "domain": "Clarification and schema",
          "kind": "method",
          "comment": "Require explicit restatement of a vague period"
        },
        {
          "id": "src/sql_correction/nodes.py#block9",
          "name": "Select the authorized schema once per run",
          "start": 55,
          "end": 60,
          "highlight": [
            [
              55,
              60
            ]
          ],
          "domain": "Clarification and schema",
          "kind": "method",
          "comment": "Select the authorized schema once per run"
        },
        {
          "id": "src/sql_correction/nodes.py#block10",
          "name": "Route only linked context into generation",
          "start": 61,
          "end": 67,
          "highlight": [
            [
              61,
              67
            ]
          ],
          "domain": "Clarification and schema",
          "kind": "method",
          "comment": "Route only linked context into generation"
        },
        {
          "id": "src/sql_correction/nodes.py#block11",
          "name": "Choose repair only while generation credit remains",
          "start": 69,
          "end": 75,
          "highlight": [
            [
              69,
              75
            ]
          ],
          "domain": "Generate validate and execute",
          "kind": "method",
          "comment": "Choose repair only while generation credit remains"
        },
        {
          "id": "src/sql_correction/nodes.py#block12",
          "name": "Build a fresh prompt inside the independent budget",
          "start": 77,
          "end": 83,
          "highlight": [
            [
              77,
              83
            ]
          ],
          "domain": "Generate validate and execute",
          "kind": "method",
          "comment": "Build a fresh prompt inside the independent budget"
        },
        {
          "id": "src/sql_correction/nodes.py#block13",
          "name": "Dispatch one model request and parse its structured draft",
          "start": 84,
          "end": 91,
          "highlight": [
            [
              84,
              91
            ]
          ],
          "domain": "Generate validate and execute",
          "kind": "method",
          "comment": "Dispatch one model request and parse its structured draft"
        },
        {
          "id": "src/sql_correction/nodes.py#block14",
          "name": "Separate a clarification reply from an unapproved SQL draft",
          "start": 92,
          "end": 97,
          "highlight": [
            [
              92,
              97
            ]
          ],
          "domain": "Generate validate and execute",
          "kind": "method",
          "comment": "Separate a clarification reply from an unapproved SQL draft"
        },
        {
          "id": "src/sql_correction/nodes.py#block15",
          "name": "Revalidate every independently generated draft",
          "start": 99,
          "end": 104,
          "highlight": [
            [
              99,
              104
            ]
          ],
          "domain": "Generate validate and execute",
          "kind": "method",
          "comment": "Revalidate every independently generated draft"
        },
        {
          "id": "src/sql_correction/nodes.py#block16",
          "name": "Require an exact prior approval before executing",
          "start": 106,
          "end": 113,
          "highlight": [
            [
              106,
              113
            ]
          ],
          "domain": "Generate validate and execute",
          "kind": "method",
          "comment": "Require an exact prior approval before executing"
        },
        {
          "id": "src/sql_correction/nodes.py#block17",
          "name": "Execute through the existing read-only boundary",
          "start": 114,
          "end": 119,
          "highlight": [
            [
              114,
              119
            ]
          ],
          "domain": "Generate validate and execute",
          "kind": "method",
          "comment": "Execute through the existing read-only boundary"
        },
        {
          "id": "src/sql_correction/nodes.py#block18",
          "name": "Route controlled database failures without relaxing policy",
          "start": 120,
          "end": 125,
          "highlight": [
            [
              120,
              125
            ]
          ],
          "domain": "Generate validate and execute",
          "kind": "method",
          "comment": "Route controlled database failures without relaxing policy"
        }
      ]
    },
    "src/sql_correction/graph.py": {
      "primary": "Compile the graph and CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/sql_correction/graph.py#block1",
          "name": "Import the real graph runtime and state",
          "start": 1,
          "end": 6,
          "highlight": [
            [
              1,
              6
            ]
          ],
          "domain": "Compile the graph and CLI",
          "kind": "import",
          "comment": "Import the real graph runtime and state"
        },
        {
          "id": "src/sql_correction/graph.py#block2",
          "name": "Import trusted application limits and dependencies",
          "start": 7,
          "end": 9,
          "highlight": [
            [
              7,
              9
            ]
          ],
          "domain": "Compile the graph and CLI",
          "kind": "import",
          "comment": "Import trusted application limits and dependencies"
        },
        {
          "id": "src/sql_correction/graph.py#block3",
          "name": "Connect the typed graph state",
          "start": 10,
          "end": 16,
          "highlight": [
            [
              10,
              16
            ]
          ],
          "domain": "Compile the graph and CLI",
          "kind": "config",
          "comment": "Connect the typed graph state"
        },
        {
          "id": "src/sql_correction/graph.py#block4",
          "name": "Allow execution only after validation",
          "start": 17,
          "end": 19,
          "highlight": [
            [
              17,
              19
            ]
          ],
          "domain": "Compile the graph and CLI",
          "kind": "config",
          "comment": "Allow execution only after validation"
        },
        {
          "id": "src/sql_correction/graph.py#block5",
          "name": "Compile the real bounded StateGraph",
          "start": 22,
          "end": 29,
          "highlight": [
            [
              22,
              29
            ]
          ],
          "domain": "Compile the graph and CLI",
          "kind": "method",
          "comment": "Compile the real bounded StateGraph"
        },
        {
          "id": "src/sql_correction/graph.py#block6",
          "name": "Return the executable graph object",
          "start": 30,
          "end": 30,
          "highlight": [
            [
              30,
              30
            ]
          ],
          "domain": "Compile the graph and CLI",
          "kind": "method",
          "comment": "Return the executable graph object"
        },
        {
          "id": "src/sql_correction/graph.py#block7",
          "name": "Project safe state into a public structured report",
          "start": 33,
          "end": 40,
          "highlight": [
            [
              33,
              40
            ]
          ],
          "domain": "Compile the graph and CLI",
          "kind": "method",
          "comment": "Project safe state into a public structured report"
        },
        {
          "id": "src/sql_correction/graph.py#block8",
          "name": "Accept only trusted bounded run settings",
          "start": 43,
          "end": 49,
          "highlight": [
            [
              43,
              49
            ]
          ],
          "domain": "Compile the graph and CLI",
          "kind": "method",
          "comment": "Accept only trusted bounded run settings"
        },
        {
          "id": "src/sql_correction/graph.py#block9",
          "name": "Validate the remaining trusted execution options",
          "start": 50,
          "end": 56,
          "highlight": [
            [
              50,
              56
            ]
          ],
          "domain": "Compile the graph and CLI",
          "kind": "method",
          "comment": "Validate the remaining trusted execution options"
        },
        {
          "id": "src/sql_correction/graph.py#block10",
          "name": "Stream real graph state with an independent recursion guard",
          "start": 57,
          "end": 64,
          "highlight": [
            [
              57,
              64
            ]
          ],
          "domain": "Compile the graph and CLI",
          "kind": "method",
          "comment": "Stream real graph state with an independent recursion guard"
        }
      ]
    },
    "src/sql_correction/fixture.py": {
      "primary": "Compile the graph and CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/sql_correction/fixture.py#block1",
          "name": "Reuse the earlier generation and clarification fixtures",
          "start": 1,
          "end": 10,
          "highlight": [
            [
              1,
              10
            ]
          ],
          "domain": "Compile the graph and CLI",
          "kind": "config",
          "comment": "Reuse the earlier generation and clarification fixtures"
        },
        {
          "id": "src/sql_correction/fixture.py#block2",
          "name": "Define success repair and exhaustion scenarios",
          "start": 13,
          "end": 20,
          "highlight": [
            [
              13,
              20
            ]
          ],
          "domain": "Compile the graph and CLI",
          "kind": "config",
          "comment": "Define success repair and exhaustion scenarios"
        },
        {
          "id": "src/sql_correction/fixture.py#block3",
          "name": "Define an observable scripted provider",
          "start": 23,
          "end": 28,
          "highlight": [
            [
              23,
              28
            ]
          ],
          "domain": "Compile the graph and CLI",
          "kind": "class",
          "comment": "Define an observable scripted provider"
        },
        {
          "id": "src/sql_correction/fixture.py#block4",
          "name": "Dispatch fixed candidates through the real draft parser",
          "start": 30,
          "end": 36,
          "highlight": [
            [
              30,
              36
            ]
          ],
          "domain": "Compile the graph and CLI",
          "kind": "method",
          "comment": "Dispatch fixed candidates through the real draft parser"
        },
        {
          "id": "src/sql_correction/fixture.py#block5",
          "name": "Return the selected explicit fixture candidate",
          "start": 37,
          "end": 39,
          "highlight": [
            [
              37,
              39
            ]
          ],
          "domain": "Compile the graph and CLI",
          "kind": "method",
          "comment": "Return the selected explicit fixture candidate"
        }
      ]
    },
    "src/sql_correction/cli.py": {
      "primary": "Compile the graph and CLI",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/sql_correction/cli.py#block1",
          "name": "Import the installed entry point dependencies",
          "start": 1,
          "end": 6,
          "highlight": [
            [
              1,
              6
            ]
          ],
          "domain": "Compile the graph and CLI",
          "kind": "import",
          "comment": "Import the installed entry point dependencies"
        },
        {
          "id": "src/sql_correction/cli.py#block2",
          "name": "Parse a database path question and clarification choice",
          "start": 9,
          "end": 16,
          "highlight": [
            [
              9,
              16
            ]
          ],
          "domain": "Compile the graph and CLI",
          "kind": "method",
          "comment": "Parse a database path question and clarification choice"
        },
        {
          "id": "src/sql_correction/cli.py#block3",
          "name": "Expose the lower trusted run limits",
          "start": 17,
          "end": 21,
          "highlight": [
            [
              17,
              21
            ]
          ],
          "domain": "Compile the graph and CLI",
          "kind": "method",
          "comment": "Expose the lower trusted run limits"
        },
        {
          "id": "src/sql_correction/cli.py#block4",
          "name": "Run the actual graph and emit its safe JSON report",
          "start": 22,
          "end": 28,
          "highlight": [
            [
              22,
              28
            ]
          ],
          "domain": "Compile the graph and CLI",
          "kind": "method",
          "comment": "Run the actual graph and emit its safe JSON report"
        }
      ]
    },
    "tests/test_graph.py": {
      "primary": "Verify real graph paths",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_graph.py#block1",
          "name": "Import test tools and the real runtime components",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "import",
          "comment": "Import test tools and the real runtime components"
        },
        {
          "id": "tests/test_graph.py#block2",
          "name": "Import the actual scripted scenarios and approval validator",
          "start": 9,
          "end": 16,
          "highlight": [
            [
              9,
              16
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "import",
          "comment": "Import the actual scripted scenarios and approval validator"
        },
        {
          "id": "tests/test_graph.py#block3",
          "name": "Import earlier real deterministic providers for integration tests",
          "start": 19,
          "end": 21,
          "highlight": [
            [
              19,
              21
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "import",
          "comment": "Import earlier real deterministic providers for integration tests"
        },
        {
          "id": "tests/test_graph.py#block4",
          "name": "Initialize the pinned database and capture its bytes",
          "start": 24,
          "end": 30,
          "highlight": [
            [
              24,
              30
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Initialize the pinned database and capture its bytes"
        },
        {
          "id": "tests/test_graph.py#block5",
          "name": "Declare expected observed scenario outcomes",
          "start": 33,
          "end": 39,
          "highlight": [
            [
              33,
              39
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Declare expected observed scenario outcomes"
        },
        {
          "id": "tests/test_graph.py#block6",
          "name": "Observe real execution calls without bypassing their guards",
          "start": 40,
          "end": 47,
          "highlight": [
            [
              40,
              47
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Observe real execution calls without bypassing their guards"
        },
        {
          "id": "tests/test_graph.py#block7",
          "name": "Check observed attempts and real result values",
          "start": 48,
          "end": 54,
          "highlight": [
            [
              48,
              54
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Check observed attempts and real result values"
        },
        {
          "id": "tests/test_graph.py#block8",
          "name": "Verify every execute follows an approved validation",
          "start": 55,
          "end": 61,
          "highlight": [
            [
              55,
              61
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Verify every execute follows an approved validation"
        },
        {
          "id": "tests/test_graph.py#block9",
          "name": "Verify ambiguous and restricted requests cannot execute",
          "start": 64,
          "end": 71,
          "highlight": [
            [
              64,
              71
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Verify ambiguous and restricted requests cannot execute"
        },
        {
          "id": "tests/test_graph.py#block10",
          "name": "Exercise an actual explicit resolved choice",
          "start": 74,
          "end": 81,
          "highlight": [
            [
              74,
              81
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Exercise an actual explicit resolved choice"
        },
        {
          "id": "tests/test_graph.py#block11",
          "name": "Create a provider that records actual grounded retry prompts",
          "start": 84,
          "end": 91,
          "highlight": [
            [
              84,
              91
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "class",
          "comment": "Create a provider that records actual grounded retry prompts"
        },
        {
          "id": "tests/test_graph.py#block12",
          "name": "Create strict structured draft reply fixtures",
          "start": 94,
          "end": 96,
          "highlight": [
            [
              94,
              96
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Create strict structured draft reply fixtures"
        },
        {
          "id": "tests/test_graph.py#block13",
          "name": "Check sanitized feedback with unchanged prompt context",
          "start": 99,
          "end": 105,
          "highlight": [
            [
              99,
              105
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Check sanitized feedback with unchanged prompt context"
        },
        {
          "id": "tests/test_graph.py#block14",
          "name": "Check rejected text is absent from all retry messages",
          "start": 106,
          "end": 109,
          "highlight": [
            [
              106,
              109
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Check rejected text is absent from all retry messages"
        },
        {
          "id": "tests/test_graph.py#block15",
          "name": "Charge malformed replies and validate repaired candidates",
          "start": 112,
          "end": 117,
          "highlight": [
            [
              112,
              117
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Charge malformed replies and validate repaired candidates"
        },
        {
          "id": "tests/test_graph.py#block16",
          "name": "Stop if the model needs clarification during a retry",
          "start": 120,
          "end": 126,
          "highlight": [
            [
              120,
              126
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Stop if the model needs clarification during a retry"
        },
        {
          "id": "tests/test_graph.py#block17",
          "name": "Verify a smaller trusted generation cap and recursion stop",
          "start": 129,
          "end": 136,
          "highlight": [
            [
              129,
              136
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Verify a smaller trusted generation cap and recursion stop"
        },
        {
          "id": "tests/test_graph.py#block18",
          "name": "Reject invalid trusted settings before provider dispatch",
          "start": 139,
          "end": 146,
          "highlight": [
            [
              139,
              146
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Reject invalid trusted settings before provider dispatch"
        },
        {
          "id": "tests/test_graph.py#block19",
          "name": "Verify the independent dispatch counter directly",
          "start": 149,
          "end": 156,
          "highlight": [
            [
              149,
              156
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Verify the independent dispatch counter directly"
        },
        {
          "id": "tests/test_graph.py#block20",
          "name": "Verify redacted last safe preview when database repairs exhaust",
          "start": 159,
          "end": 166,
          "highlight": [
            [
              159,
              166
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Verify redacted last safe preview when database repairs exhaust"
        },
        {
          "id": "tests/test_graph.py#block21",
          "name": "Verify nonrepairable database guards stop immediately",
          "start": 169,
          "end": 175,
          "highlight": [
            [
              169,
              175
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Verify nonrepairable database guards stop immediately"
        },
        {
          "id": "tests/test_graph.py#block22",
          "name": "Inspect the compiled graph's actual execution edge",
          "start": 178,
          "end": 181,
          "highlight": [
            [
              178,
              181
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Inspect the compiled graph's actual execution edge"
        },
        {
          "id": "tests/test_graph.py#block23",
          "name": "Report a provider exception without leaking raw text",
          "start": 184,
          "end": 190,
          "highlight": [
            [
              184,
              190
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Report a provider exception without leaking raw text"
        },
        {
          "id": "tests/test_graph.py#block24",
          "name": "Repair an actual interrupted expensive query",
          "start": 193,
          "end": 199,
          "highlight": [
            [
              193,
              199
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Repair an actual interrupted expensive query"
        },
        {
          "id": "tests/test_graph.py#block25",
          "name": "Retain an earlier safe preview during subsequent rejected drafts",
          "start": 202,
          "end": 207,
          "highlight": [
            [
              202,
              207
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Retain an earlier safe preview during subsequent rejected drafts"
        },
        {
          "id": "tests/test_graph.py#block26",
          "name": "Run all earlier generator fixtures through the graph",
          "start": 210,
          "end": 215,
          "highlight": [
            [
              210,
              215
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Run all earlier generator fixtures through the graph"
        },
        {
          "id": "tests/test_graph.py#block27",
          "name": "Run each offered clarification option through the guarded graph",
          "start": 218,
          "end": 223,
          "highlight": [
            [
              218,
              223
            ]
          ],
          "domain": "Verify real graph paths",
          "kind": "method",
          "comment": "Run each offered clarification option through the guarded graph"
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
        "src/sql_correction/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Bounded state and feedback",
      "ids": [
        "src/sql_correction/state.py#block1",
        "src/sql_correction/state.py#block2",
        "src/sql_correction/state.py#block3",
        "src/sql_correction/state.py#block4",
        "src/sql_correction/state.py#block5",
        "src/sql_correction/state.py#block6",
        "src/sql_correction/state.py#block7",
        "src/sql_correction/feedback.py#block1",
        "src/sql_correction/feedback.py#block2",
        "src/sql_correction/feedback.py#block3",
        "src/sql_correction/feedback.py#block4",
        "src/sql_correction/feedback.py#block5",
        "src/sql_correction/feedback.py#block6",
        "src/sql_correction/feedback.py#block7",
        "src/sql_correction/feedback.py#block8",
        "src/sql_correction/budget.py#block1",
        "src/sql_correction/budget.py#block2"
      ]
    },
    {
      "name": "03 · Clarification and schema",
      "ids": [
        "src/sql_correction/nodes.py#block1",
        "src/sql_correction/nodes.py#block2",
        "src/sql_correction/nodes.py#block3",
        "src/sql_correction/nodes.py#block4",
        "src/sql_correction/nodes.py#block5",
        "src/sql_correction/nodes.py#block6",
        "src/sql_correction/nodes.py#block7",
        "src/sql_correction/nodes.py#block8",
        "src/sql_correction/nodes.py#block9",
        "src/sql_correction/nodes.py#block10"
      ]
    },
    {
      "name": "04 · Generate validate and execute",
      "ids": [
        "src/sql_correction/nodes.py#block11",
        "src/sql_correction/nodes.py#block12",
        "src/sql_correction/nodes.py#block13",
        "src/sql_correction/nodes.py#block14",
        "src/sql_correction/nodes.py#block15",
        "src/sql_correction/nodes.py#block16",
        "src/sql_correction/nodes.py#block17",
        "src/sql_correction/nodes.py#block18"
      ]
    },
    {
      "name": "05 · Compile the graph and CLI",
      "ids": [
        "src/sql_correction/graph.py#block1",
        "src/sql_correction/graph.py#block2",
        "src/sql_correction/graph.py#block3",
        "src/sql_correction/graph.py#block4",
        "src/sql_correction/graph.py#block5",
        "src/sql_correction/graph.py#block6",
        "src/sql_correction/graph.py#block7",
        "src/sql_correction/graph.py#block8",
        "src/sql_correction/graph.py#block9",
        "src/sql_correction/graph.py#block10",
        "src/sql_correction/fixture.py#block1",
        "src/sql_correction/fixture.py#block2",
        "src/sql_correction/fixture.py#block3",
        "src/sql_correction/fixture.py#block4",
        "src/sql_correction/fixture.py#block5",
        "src/sql_correction/cli.py#block1",
        "src/sql_correction/cli.py#block2",
        "src/sql_correction/cli.py#block3",
        "src/sql_correction/cli.py#block4"
      ]
    },
    {
      "name": "06 · Verify real graph paths",
      "ids": [
        "tests/test_graph.py#block1",
        "tests/test_graph.py#block2",
        "tests/test_graph.py#block3",
        "tests/test_graph.py#block4",
        "tests/test_graph.py#block5",
        "tests/test_graph.py#block6",
        "tests/test_graph.py#block7",
        "tests/test_graph.py#block8",
        "tests/test_graph.py#block9",
        "tests/test_graph.py#block10",
        "tests/test_graph.py#block11",
        "tests/test_graph.py#block12",
        "tests/test_graph.py#block13",
        "tests/test_graph.py#block14",
        "tests/test_graph.py#block15",
        "tests/test_graph.py#block16",
        "tests/test_graph.py#block17",
        "tests/test_graph.py#block18",
        "tests/test_graph.py#block19",
        "tests/test_graph.py#block20",
        "tests/test_graph.py#block21",
        "tests/test_graph.py#block22",
        "tests/test_graph.py#block23",
        "tests/test_graph.py#block24",
        "tests/test_graph.py#block25",
        "tests/test_graph.py#block26",
        "tests/test_graph.py#block27"
      ]
    }
  ],
  "sections": [
    [
      "Foundation",
      [
        "Package foundation",
        "Bounded state and feedback"
      ]
    ],
    [
      "Build the correction workflow",
      [
        "Clarification and schema",
        "Generate validate and execute",
        "Compile the graph and CLI"
      ]
    ],
    [
      "Verify",
      [
        "Verify real graph paths"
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
      "phase": "01 · Package foundation",
      "snapshot": null,
      "command": "pwd",
      "output": "Expected: Mini-Projects repository root."
    },
    {
      "id": "step:2",
      "kind": "setup",
      "title": "Create the correction project",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": null,
      "command": "mkdir -p ai-d04-m09-bounded-sql-self-correction-graph/project",
      "output": "Expected: new project folder created.",
      "root": true
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the project directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": null,
      "command": "cd ai-d04-m09-bounded-sql-self-correction-graph/project",
      "output": "Expected: inside the correction application."
    },
    {
      "id": "step:4",
      "kind": "setup",
      "title": "Check Python",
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
      "title": "Check uv",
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
      "title": "Create the package directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": null,
      "command": "mkdir -p src/sql_correction",
      "output": "Expected: src/sql_correction created.",
      "folder": "src/sql_correction"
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
      "title": "Pin the build backend",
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
      "title": "Pin LangGraph and existing SQL packages",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Package foundation",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-correction\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langgraph==0.6.11\", \"sql-executor==0.1.0\", \"sql-validator==0.1.0\",\n    \"chinook-gold==0.1.0\", \"sql-clarify==0.1.0\", \"sql-draft==0.1.0\", \"schema-link==0.1.0\",\n]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:11",
      "kind": "block",
      "title": "Locate the actual upstream packages",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Package foundation",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-correction\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langgraph==0.6.11\", \"sql-executor==0.1.0\", \"sql-validator==0.1.0\",\n    \"chinook-gold==0.1.0\", \"sql-clarify==0.1.0\", \"sql-draft==0.1.0\", \"schema-link==0.1.0\",\n]\n\n[tool.uv.sources]\nsql-executor = { path = \"../../ai-d04-m08-read-only-sql-executor-with-timeout/project\" }\nsql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Resolve the remaining local dependencies",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Package foundation",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-correction\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langgraph==0.6.11\", \"sql-executor==0.1.0\", \"sql-validator==0.1.0\",\n    \"chinook-gold==0.1.0\", \"sql-clarify==0.1.0\", \"sql-draft==0.1.0\", \"schema-link==0.1.0\",\n]\n\n[tool.uv.sources]\nsql-executor = { path = \"../../ai-d04-m08-read-only-sql-executor-with-timeout/project\" }\nsql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Register the graph command and test dependency",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block5",
      "phase": "01 · Package foundation",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-correction\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langgraph==0.6.11\", \"sql-executor==0.1.0\", \"sql-validator==0.1.0\",\n    \"chinook-gold==0.1.0\", \"sql-clarify==0.1.0\", \"sql-draft==0.1.0\", \"schema-link==0.1.0\",\n]\n\n[tool.uv.sources]\nsql-executor = { path = \"../../ai-d04-m08-read-only-sql-executor-with-timeout/project\" }\nsql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n\n[project.scripts]\nsql-correction = \"sql_correction.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/sql_correction/__init__.py",
      "kind": "file",
      "title": "Create the package initializer",
      "path": "src/sql_correction/__init__.py",
      "blockId": null,
      "phase": "01 · Package foundation",
      "snapshot": "",
      "command": "touch src/sql_correction/__init__.py",
      "output": "Expected: empty src/sql_correction/__init__.py created."
    },
    {
      "id": "step:15",
      "kind": "block",
      "title": "Expose the package version",
      "path": "src/sql_correction/__init__.py",
      "blockId": "src/sql_correction/__init__.py#block1",
      "phase": "01 · Package foundation",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/sql_correction/state.py",
      "kind": "file",
      "title": "Create graph state contracts",
      "path": "src/sql_correction/state.py",
      "blockId": null,
      "phase": "02 · Bounded state and feedback",
      "snapshot": "",
      "command": "touch src/sql_correction/state.py",
      "output": "Expected: empty src/sql_correction/state.py created."
    },
    {
      "id": "step:17",
      "kind": "block",
      "title": "Import typed records and an append reducer",
      "path": "src/sql_correction/state.py",
      "blockId": "src/sql_correction/state.py#block1",
      "phase": "02 · Bounded state and feedback",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom sql_draft.generator import Generation\nfrom sql_validator.contract import Validation\nfrom sql_executor.contract import Execution\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:18",
      "kind": "block",
      "title": "Define fixed generation and graph step limits",
      "path": "src/sql_correction/state.py",
      "blockId": "src/sql_correction/state.py#block2",
      "phase": "02 · Bounded state and feedback",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom sql_draft.generator import Generation\nfrom sql_validator.contract import Validation\nfrom sql_executor.contract import Execution\n\nMAX_ATTEMPTS = 3\nRECURSION_LIMIT = 16\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Define a compact trace event",
      "path": "src/sql_correction/state.py",
      "blockId": "src/sql_correction/state.py#block3",
      "phase": "02 · Bounded state and feedback",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom sql_draft.generator import Generation\nfrom sql_validator.contract import Validation\nfrom sql_executor.contract import Execution\n\nMAX_ATTEMPTS = 3\nRECURSION_LIMIT = 16\n\n\n@dataclass(frozen=True)\nclass Trace:\n    node: str\n    outcome: str\n    attempts: int\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Carry the question and trusted context",
      "path": "src/sql_correction/state.py",
      "blockId": "src/sql_correction/state.py#block4",
      "phase": "02 · Bounded state and feedback",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom sql_draft.generator import Generation\nfrom sql_validator.contract import Validation\nfrom sql_executor.contract import Execution\n\nMAX_ATTEMPTS = 3\nRECURSION_LIMIT = 16\n\n\n@dataclass(frozen=True)\nclass Trace:\n    node: str\n    outcome: str\n    attempts: int\n\n\nclass State(TypedDict):\n    original: str\n    question: str\n    context: dict\n    selected_tables: tuple[str, ...]\n    clarification: dict | None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Keep draft approval and result separate",
      "path": "src/sql_correction/state.py",
      "blockId": "src/sql_correction/state.py#block5",
      "phase": "02 · Bounded state and feedback",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom sql_draft.generator import Generation\nfrom sql_validator.contract import Validation\nfrom sql_executor.contract import Execution\n\nMAX_ATTEMPTS = 3\nRECURSION_LIMIT = 16\n\n\n@dataclass(frozen=True)\nclass Trace:\n    node: str\n    outcome: str\n    attempts: int\n\n\nclass State(TypedDict):\n    original: str\n    question: str\n    context: dict\n    selected_tables: tuple[str, ...]\n    clarification: dict | None\n    draft: Generation | None\n    approval: Validation | None\n    result: Execution | None\n    feedback: str | None\n    last_safe_sql: str | None\n    last_safe_attempt: int | None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Declare routing and accumulated trace fields",
      "path": "src/sql_correction/state.py",
      "blockId": "src/sql_correction/state.py#block6",
      "phase": "02 · Bounded state and feedback",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom sql_draft.generator import Generation\nfrom sql_validator.contract import Validation\nfrom sql_executor.contract import Execution\n\nMAX_ATTEMPTS = 3\nRECURSION_LIMIT = 16\n\n\n@dataclass(frozen=True)\nclass Trace:\n    node: str\n    outcome: str\n    attempts: int\n\n\nclass State(TypedDict):\n    original: str\n    question: str\n    context: dict\n    selected_tables: tuple[str, ...]\n    clarification: dict | None\n    draft: Generation | None\n    approval: Validation | None\n    result: Execution | None\n    feedback: str | None\n    last_safe_sql: str | None\n    last_safe_attempt: int | None\n    status: str\n    reason: str\n    next_node: str\n    trace: Annotated[list[Trace], add]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Initialize an unapproved graph run",
      "path": "src/sql_correction/state.py",
      "blockId": "src/sql_correction/state.py#block7",
      "phase": "02 · Bounded state and feedback",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, TypedDict\n\nfrom sql_draft.generator import Generation\nfrom sql_validator.contract import Validation\nfrom sql_executor.contract import Execution\n\nMAX_ATTEMPTS = 3\nRECURSION_LIMIT = 16\n\n\n@dataclass(frozen=True)\nclass Trace:\n    node: str\n    outcome: str\n    attempts: int\n\n\nclass State(TypedDict):\n    original: str\n    question: str\n    context: dict\n    selected_tables: tuple[str, ...]\n    clarification: dict | None\n    draft: Generation | None\n    approval: Validation | None\n    result: Execution | None\n    feedback: str | None\n    last_safe_sql: str | None\n    last_safe_attempt: int | None\n    status: str\n    reason: str\n    next_node: str\n    trace: Annotated[list[Trace], add]\n\n\ndef initial(question: str) -> State:\n    return dict(original=question, question=question, context={}, selected_tables=(),\n                clarification=None, draft=None, approval=None, result=None,\n                feedback=None, last_safe_sql=None, last_safe_attempt=None,\n                status=\"pending\", reason=\"pending\", next_node=\"clarify\", trace=[])\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/sql_correction/feedback.py",
      "kind": "file",
      "title": "Create the sanitized feedback boundary",
      "path": "src/sql_correction/feedback.py",
      "blockId": null,
      "phase": "02 · Bounded state and feedback",
      "snapshot": "",
      "command": "touch src/sql_correction/feedback.py",
      "output": "Expected: empty src/sql_correction/feedback.py created."
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Import the real prompt and AST helpers",
      "path": "src/sql_correction/feedback.py",
      "blockId": "src/sql_correction/feedback.py#block1",
      "phase": "02 · Bounded state and feedback",
      "snapshot": "import json\n\nfrom sqlglot import exp, parse_one\nfrom schema_link.policy import ALLOWED\nfrom sql_draft.prompt import MAX_MESSAGE_BYTES, build_messages\nfrom sql_validator.contract import Validation\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:26",
      "kind": "block",
      "title": "Define fixed repair hints for invalid SQL",
      "path": "src/sql_correction/feedback.py",
      "blockId": "src/sql_correction/feedback.py#block2",
      "phase": "02 · Bounded state and feedback",
      "snapshot": "import json\n\nfrom sqlglot import exp, parse_one\nfrom schema_link.policy import ALLOWED\nfrom sql_draft.prompt import MAX_MESSAGE_BYTES, build_messages\nfrom sql_validator.contract import Validation\n\nHINTS = {\n    \"COLUMN\": \"Use only listed columns; qualify each with its source.\",\n    \"TABLE\": \"Use only the selected tables and listed joins.\",\n    \"SYNTAX\": \"Use a simpler supported SQLite SELECT.\",\n    \"JOIN\": \"Use explicit approved JOIN keys and ON conditions.\",\n    \"DRAFT_INVALID\": \"Return a complete JSON object matching the supplied draft schema.\",\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Define safe database repair guidance",
      "path": "src/sql_correction/feedback.py",
      "blockId": "src/sql_correction/feedback.py#block3",
      "phase": "02 · Bounded state and feedback",
      "snapshot": "import json\n\nfrom sqlglot import exp, parse_one\nfrom schema_link.policy import ALLOWED\nfrom sql_draft.prompt import MAX_MESSAGE_BYTES, build_messages\nfrom sql_validator.contract import Validation\n\nHINTS = {\n    \"COLUMN\": \"Use only listed columns; qualify each with its source.\",\n    \"TABLE\": \"Use only the selected tables and listed joins.\",\n    \"SYNTAX\": \"Use a simpler supported SQLite SELECT.\",\n    \"JOIN\": \"Use explicit approved JOIN keys and ON conditions.\",\n    \"DRAFT_INVALID\": \"Return a complete JSON object matching the supplied draft schema.\",\n    \"DATABASE\": \"Simplify expressions and use supported SQLite aggregate semantics.\",\n    \"TIMEOUT\": \"Reduce costly joins and intermediate work; preserve the metric.\",\n    \"RESULT_SIZE\": \"Return smaller explicit projections without changing the metric.\",\n    \"RESULT_LIMIT\": \"Use a supported bounded result.\",\n    \"VALIDATION\": \"Use a single supported SELECT with approved columns and functions.\",\n}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Normalize remaining validator denial categories",
      "path": "src/sql_correction/feedback.py",
      "blockId": "src/sql_correction/feedback.py#block4",
      "phase": "02 · Bounded state and feedback",
      "snapshot": "import json\n\nfrom sqlglot import exp, parse_one\nfrom schema_link.policy import ALLOWED\nfrom sql_draft.prompt import MAX_MESSAGE_BYTES, build_messages\nfrom sql_validator.contract import Validation\n\nHINTS = {\n    \"COLUMN\": \"Use only listed columns; qualify each with its source.\",\n    \"TABLE\": \"Use only the selected tables and listed joins.\",\n    \"SYNTAX\": \"Use a simpler supported SQLite SELECT.\",\n    \"JOIN\": \"Use explicit approved JOIN keys and ON conditions.\",\n    \"DRAFT_INVALID\": \"Return a complete JSON object matching the supplied draft schema.\",\n    \"DATABASE\": \"Simplify expressions and use supported SQLite aggregate semantics.\",\n    \"TIMEOUT\": \"Reduce costly joins and intermediate work; preserve the metric.\",\n    \"RESULT_SIZE\": \"Return smaller explicit projections without changing the metric.\",\n    \"RESULT_LIMIT\": \"Use a supported bounded result.\",\n    \"VALIDATION\": \"Use a single supported SELECT with approved columns and functions.\",\n}\n\nOTHER_VALIDATION = frozenset({\n    \"ACCESS\", \"COMMENT\", \"COMPLEXITY\", \"CTE\", \"IDENTIFIER\",\n    \"INPUT\", \"LIMIT\", \"REWRITE\", \"STATEMENT\", \"UNSUPPORTED\", \"WILDCARD\",\n})\n\n\ndef validation_feedback(code: str) -> str | None:\n    return code if code in HINTS else \"VALIDATION\" if code in OTHER_VALIDATION else None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Build the next prompt without raw failed SQL",
      "path": "src/sql_correction/feedback.py",
      "blockId": "src/sql_correction/feedback.py#block5",
      "phase": "02 · Bounded state and feedback",
      "snapshot": "import json\n\nfrom sqlglot import exp, parse_one\nfrom schema_link.policy import ALLOWED\nfrom sql_draft.prompt import MAX_MESSAGE_BYTES, build_messages\nfrom sql_validator.contract import Validation\n\nHINTS = {\n    \"COLUMN\": \"Use only listed columns; qualify each with its source.\",\n    \"TABLE\": \"Use only the selected tables and listed joins.\",\n    \"SYNTAX\": \"Use a simpler supported SQLite SELECT.\",\n    \"JOIN\": \"Use explicit approved JOIN keys and ON conditions.\",\n    \"DRAFT_INVALID\": \"Return a complete JSON object matching the supplied draft schema.\",\n    \"DATABASE\": \"Simplify expressions and use supported SQLite aggregate semantics.\",\n    \"TIMEOUT\": \"Reduce costly joins and intermediate work; preserve the metric.\",\n    \"RESULT_SIZE\": \"Return smaller explicit projections without changing the metric.\",\n    \"RESULT_LIMIT\": \"Use a supported bounded result.\",\n    \"VALIDATION\": \"Use a single supported SELECT with approved columns and functions.\",\n}\n\nOTHER_VALIDATION = frozenset({\n    \"ACCESS\", \"COMMENT\", \"COMPLEXITY\", \"CTE\", \"IDENTIFIER\",\n    \"INPUT\", \"LIMIT\", \"REWRITE\", \"STATEMENT\", \"UNSUPPORTED\", \"WILDCARD\",\n})\n\n\ndef validation_feedback(code: str) -> str | None:\n    return code if code in HINTS else \"VALIDATION\" if code in OTHER_VALIDATION else None\n\n\ndef messages_for(question: str, context: dict, feedback: str | None):\n    messages = build_messages(question, context)\n    if feedback is not None:\n        data = json.loads(messages[-1][\"content\"])\n        data[\"repair\"] = {\"code\": feedback, \"hint\": HINTS[feedback]}\n        messages[-1][\"content\"] = json.dumps(data, ensure_ascii=True)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:30",
      "kind": "block",
      "title": "Keep repair prompts within the original size budget",
      "path": "src/sql_correction/feedback.py",
      "blockId": "src/sql_correction/feedback.py#block6",
      "phase": "02 · Bounded state and feedback",
      "snapshot": "import json\n\nfrom sqlglot import exp, parse_one\nfrom schema_link.policy import ALLOWED\nfrom sql_draft.prompt import MAX_MESSAGE_BYTES, build_messages\nfrom sql_validator.contract import Validation\n\nHINTS = {\n    \"COLUMN\": \"Use only listed columns; qualify each with its source.\",\n    \"TABLE\": \"Use only the selected tables and listed joins.\",\n    \"SYNTAX\": \"Use a simpler supported SQLite SELECT.\",\n    \"JOIN\": \"Use explicit approved JOIN keys and ON conditions.\",\n    \"DRAFT_INVALID\": \"Return a complete JSON object matching the supplied draft schema.\",\n    \"DATABASE\": \"Simplify expressions and use supported SQLite aggregate semantics.\",\n    \"TIMEOUT\": \"Reduce costly joins and intermediate work; preserve the metric.\",\n    \"RESULT_SIZE\": \"Return smaller explicit projections without changing the metric.\",\n    \"RESULT_LIMIT\": \"Use a supported bounded result.\",\n    \"VALIDATION\": \"Use a single supported SELECT with approved columns and functions.\",\n}\n\nOTHER_VALIDATION = frozenset({\n    \"ACCESS\", \"COMMENT\", \"COMPLEXITY\", \"CTE\", \"IDENTIFIER\",\n    \"INPUT\", \"LIMIT\", \"REWRITE\", \"STATEMENT\", \"UNSUPPORTED\", \"WILDCARD\",\n})\n\n\ndef validation_feedback(code: str) -> str | None:\n    return code if code in HINTS else \"VALIDATION\" if code in OTHER_VALIDATION else None\n\n\ndef messages_for(question: str, context: dict, feedback: str | None):\n    messages = build_messages(question, context)\n    if feedback is not None:\n        data = json.loads(messages[-1][\"content\"])\n        data[\"repair\"] = {\"code\": feedback, \"hint\": HINTS[feedback]}\n        messages[-1][\"content\"] = json.dumps(data, ensure_ascii=True)\n        messages[0][\"content\"] += \" Repair using the hint; preserve the question and selected schema.\"\n    if len(json.dumps(messages).encode(\"utf-8\")) > MAX_MESSAGE_BYTES:\n        raise ValueError(\"Prompt exceeds the byte bound.\")\n    return messages\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Prepare an approved SQL preview that protects generated text",
      "path": "src/sql_correction/feedback.py",
      "blockId": "src/sql_correction/feedback.py#block7",
      "phase": "02 · Bounded state and feedback",
      "snapshot": "import json\n\nfrom sqlglot import exp, parse_one\nfrom schema_link.policy import ALLOWED\nfrom sql_draft.prompt import MAX_MESSAGE_BYTES, build_messages\nfrom sql_validator.contract import Validation\n\nHINTS = {\n    \"COLUMN\": \"Use only listed columns; qualify each with its source.\",\n    \"TABLE\": \"Use only the selected tables and listed joins.\",\n    \"SYNTAX\": \"Use a simpler supported SQLite SELECT.\",\n    \"JOIN\": \"Use explicit approved JOIN keys and ON conditions.\",\n    \"DRAFT_INVALID\": \"Return a complete JSON object matching the supplied draft schema.\",\n    \"DATABASE\": \"Simplify expressions and use supported SQLite aggregate semantics.\",\n    \"TIMEOUT\": \"Reduce costly joins and intermediate work; preserve the metric.\",\n    \"RESULT_SIZE\": \"Return smaller explicit projections without changing the metric.\",\n    \"RESULT_LIMIT\": \"Use a supported bounded result.\",\n    \"VALIDATION\": \"Use a single supported SELECT with approved columns and functions.\",\n}\n\nOTHER_VALIDATION = frozenset({\n    \"ACCESS\", \"COMMENT\", \"COMPLEXITY\", \"CTE\", \"IDENTIFIER\",\n    \"INPUT\", \"LIMIT\", \"REWRITE\", \"STATEMENT\", \"UNSUPPORTED\", \"WILDCARD\",\n})\n\n\ndef validation_feedback(code: str) -> str | None:\n    return code if code in HINTS else \"VALIDATION\" if code in OTHER_VALIDATION else None\n\n\ndef messages_for(question: str, context: dict, feedback: str | None):\n    messages = build_messages(question, context)\n    if feedback is not None:\n        data = json.loads(messages[-1][\"content\"])\n        data[\"repair\"] = {\"code\": feedback, \"hint\": HINTS[feedback]}\n        messages[-1][\"content\"] = json.dumps(data, ensure_ascii=True)\n        messages[0][\"content\"] += \" Repair using the hint; preserve the question and selected schema.\"\n    if len(json.dumps(messages).encode(\"utf-8\")) > MAX_MESSAGE_BYTES:\n        raise ValueError(\"Prompt exceeds the byte bound.\")\n    return messages\n\n\nKNOWN_NAMES = {name.lower() for name in ALLOWED}\nKNOWN_NAMES.update(col.lower() for cols in ALLOWED.values() for col in cols)\n\n\ndef safe_preview(approval: Validation) -> str:\n    if not approval.allowed or not approval.sql:\n        raise ValueError(\"Preview requires approval.\")\n    aliases = {}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Redact literals and generated identifiers for display",
      "path": "src/sql_correction/feedback.py",
      "blockId": "src/sql_correction/feedback.py#block8",
      "phase": "02 · Bounded state and feedback",
      "snapshot": "import json\n\nfrom sqlglot import exp, parse_one\nfrom schema_link.policy import ALLOWED\nfrom sql_draft.prompt import MAX_MESSAGE_BYTES, build_messages\nfrom sql_validator.contract import Validation\n\nHINTS = {\n    \"COLUMN\": \"Use only listed columns; qualify each with its source.\",\n    \"TABLE\": \"Use only the selected tables and listed joins.\",\n    \"SYNTAX\": \"Use a simpler supported SQLite SELECT.\",\n    \"JOIN\": \"Use explicit approved JOIN keys and ON conditions.\",\n    \"DRAFT_INVALID\": \"Return a complete JSON object matching the supplied draft schema.\",\n    \"DATABASE\": \"Simplify expressions and use supported SQLite aggregate semantics.\",\n    \"TIMEOUT\": \"Reduce costly joins and intermediate work; preserve the metric.\",\n    \"RESULT_SIZE\": \"Return smaller explicit projections without changing the metric.\",\n    \"RESULT_LIMIT\": \"Use a supported bounded result.\",\n    \"VALIDATION\": \"Use a single supported SELECT with approved columns and functions.\",\n}\n\nOTHER_VALIDATION = frozenset({\n    \"ACCESS\", \"COMMENT\", \"COMPLEXITY\", \"CTE\", \"IDENTIFIER\",\n    \"INPUT\", \"LIMIT\", \"REWRITE\", \"STATEMENT\", \"UNSUPPORTED\", \"WILDCARD\",\n})\n\n\ndef validation_feedback(code: str) -> str | None:\n    return code if code in HINTS else \"VALIDATION\" if code in OTHER_VALIDATION else None\n\n\ndef messages_for(question: str, context: dict, feedback: str | None):\n    messages = build_messages(question, context)\n    if feedback is not None:\n        data = json.loads(messages[-1][\"content\"])\n        data[\"repair\"] = {\"code\": feedback, \"hint\": HINTS[feedback]}\n        messages[-1][\"content\"] = json.dumps(data, ensure_ascii=True)\n        messages[0][\"content\"] += \" Repair using the hint; preserve the question and selected schema.\"\n    if len(json.dumps(messages).encode(\"utf-8\")) > MAX_MESSAGE_BYTES:\n        raise ValueError(\"Prompt exceeds the byte bound.\")\n    return messages\n\n\nKNOWN_NAMES = {name.lower() for name in ALLOWED}\nKNOWN_NAMES.update(col.lower() for cols in ALLOWED.values() for col in cols)\n\n\ndef safe_preview(approval: Validation) -> str:\n    if not approval.allowed or not approval.sql:\n        raise ValueError(\"Preview requires approval.\")\n    aliases = {}\n    tree = parse_one(approval.sql, read=\"sqlite\")\n    for node in tree.walk():\n        if isinstance(node, exp.Literal):\n            node.replace(exp.Placeholder())\n        elif isinstance(node, exp.Identifier) and node.name.lower() not in KNOWN_NAMES:\n            node.set(\"this\", aliases.setdefault(node.name, f\"alias_{len(aliases) + 1}\"))\n    return tree.sql(dialect=\"sqlite\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/sql_correction/budget.py",
      "kind": "file",
      "title": "Create the independent generation budget",
      "path": "src/sql_correction/budget.py",
      "blockId": null,
      "phase": "02 · Bounded state and feedback",
      "snapshot": "",
      "command": "touch src/sql_correction/budget.py",
      "output": "Expected: empty src/sql_correction/budget.py created."
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Count attempted model dispatches before calling the provider",
      "path": "src/sql_correction/budget.py",
      "blockId": "src/sql_correction/budget.py#block1",
      "phase": "02 · Bounded state and feedback",
      "snapshot": "from .state import MAX_ATTEMPTS\n\n\nclass Budget:\n    def __init__(self, provider, limit: int):\n        self.provider = provider\n        self.limit = limit\n        self.calls = 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Enforce the attempt ceiling at the provider boundary",
      "path": "src/sql_correction/budget.py",
      "blockId": "src/sql_correction/budget.py#block2",
      "phase": "02 · Bounded state and feedback",
      "snapshot": "from .state import MAX_ATTEMPTS\n\n\nclass Budget:\n    def __init__(self, provider, limit: int):\n        self.provider = provider\n        self.limit = limit\n        self.calls = 0\n    def complete(self, messages):\n        if self.calls >= min(self.limit, MAX_ATTEMPTS):\n            raise RuntimeError(\"attempt_limit\")\n        self.calls += 1\n        return self.provider.complete(messages)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/sql_correction/nodes.py",
      "kind": "file",
      "title": "Create the workflow nodes",
      "path": "src/sql_correction/nodes.py",
      "blockId": null,
      "phase": "03 · Clarification and schema",
      "snapshot": "",
      "command": "touch src/sql_correction/nodes.py",
      "output": "Expected: empty src/sql_correction/nodes.py created."
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Import actual upstream clarification and schema functions",
      "path": "src/sql_correction/nodes.py",
      "blockId": "src/sql_correction/nodes.py#block1",
      "phase": "03 · Clarification and schema",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Import generation validation and execution interfaces",
      "path": "src/sql_correction/nodes.py",
      "blockId": "src/sql_correction/nodes.py#block2",
      "phase": "03 · Clarification and schema",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Bind trusted dependencies to the nodes",
      "path": "src/sql_correction/nodes.py",
      "blockId": "src/sql_correction/nodes.py#block3",
      "phase": "03 · Clarification and schema",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Record each completed transition",
      "path": "src/sql_correction/nodes.py",
      "blockId": "src/sql_correction/nodes.py#block4",
      "phase": "03 · Clarification and schema",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Stop before execution when clarification is needed",
      "path": "src/sql_correction/nodes.py",
      "blockId": "src/sql_correction/nodes.py#block5",
      "phase": "03 · Clarification and schema",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Check the question before linking the database schema",
      "path": "src/sql_correction/nodes.py",
      "blockId": "src/sql_correction/nodes.py#block6",
      "phase": "03 · Clarification and schema",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Require a real option before resolving ambiguity",
      "path": "src/sql_correction/nodes.py",
      "blockId": "src/sql_correction/nodes.py#block7",
      "phase": "03 · Clarification and schema",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Require explicit restatement of a vague period",
      "path": "src/sql_correction/nodes.py",
      "blockId": "src/sql_correction/nodes.py#block8",
      "phase": "03 · Clarification and schema",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n        if vague_recent(question):\n            prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")\n            return self.pending(\"clarify\", prompt, \"restatement_required\")\n        return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",\n                          question=question)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Select the authorized schema once per run",
      "path": "src/sql_correction/nodes.py",
      "blockId": "src/sql_correction/nodes.py#block9",
      "phase": "03 · Clarification and schema",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n        if vague_recent(question):\n            prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")\n            return self.pending(\"clarify\", prompt, \"restatement_required\")\n        return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",\n                          question=question)\n\n    def select(self, state: State):\n        try:\n            context = build_context(self.path, state[\"question\"])\n        except (ValueError, OSError, sqlite3.Error):\n            return self.fail(\"select\", \"context_error\")\n        status = context[\"status\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Route only linked context into generation",
      "path": "src/sql_correction/nodes.py",
      "blockId": "src/sql_correction/nodes.py#block10",
      "phase": "03 · Clarification and schema",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n        if vague_recent(question):\n            prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")\n            return self.pending(\"clarify\", prompt, \"restatement_required\")\n        return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",\n                          question=question)\n\n    def select(self, state: State):\n        try:\n            context = build_context(self.path, state[\"question\"])\n        except (ValueError, OSError, sqlite3.Error):\n            return self.fail(\"select\", \"context_error\")\n        status = context[\"status\"]\n        if status in (\"clarify\", \"unknown\"):\n            prompt = restate_prompt(\"Restate the question using a specific approved business metric.\")\n            return self.pending(\"select\", prompt, \"metric_required\")\n        if status != \"linked\":\n            return self.fail(\"select\", \"context_denied\")\n        return self.event(\"select\", \"linked\", \"generate\", context=context,\n                          selected_tables=tuple(context[\"selected_tables\"]))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:47",
      "kind": "block",
      "title": "Choose repair only while generation credit remains",
      "path": "src/sql_correction/nodes.py",
      "blockId": "src/sql_correction/nodes.py#block11",
      "phase": "04 · Generate validate and execute",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n        if vague_recent(question):\n            prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")\n            return self.pending(\"clarify\", prompt, \"restatement_required\")\n        return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",\n                          question=question)\n\n    def select(self, state: State):\n        try:\n            context = build_context(self.path, state[\"question\"])\n        except (ValueError, OSError, sqlite3.Error):\n            return self.fail(\"select\", \"context_error\")\n        status = context[\"status\"]\n        if status in (\"clarify\", \"unknown\"):\n            prompt = restate_prompt(\"Restate the question using a specific approved business metric.\")\n            return self.pending(\"select\", prompt, \"metric_required\")\n        if status != \"linked\":\n            return self.fail(\"select\", \"context_denied\")\n        return self.event(\"select\", \"linked\", \"generate\", context=context,\n                          selected_tables=tuple(context[\"selected_tables\"]))\n\n    def recover(self, node, code, feedback, **updates):\n        if feedback is None:\n            return self.fail(node, code, **updates)\n        if self.budget.calls >= self.budget.limit:\n            return self.event(node, code, \"finish\", status=\"failed\", reason=\"attempts_exhausted\", feedback=feedback, draft=None, approval=None, result=None, **updates)\n        return self.event(node, code, \"generate\", feedback=feedback, draft=None,\n                          approval=None, result=None, **updates)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Build a fresh prompt inside the independent budget",
      "path": "src/sql_correction/nodes.py",
      "blockId": "src/sql_correction/nodes.py#block12",
      "phase": "04 · Generate validate and execute",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n        if vague_recent(question):\n            prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")\n            return self.pending(\"clarify\", prompt, \"restatement_required\")\n        return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",\n                          question=question)\n\n    def select(self, state: State):\n        try:\n            context = build_context(self.path, state[\"question\"])\n        except (ValueError, OSError, sqlite3.Error):\n            return self.fail(\"select\", \"context_error\")\n        status = context[\"status\"]\n        if status in (\"clarify\", \"unknown\"):\n            prompt = restate_prompt(\"Restate the question using a specific approved business metric.\")\n            return self.pending(\"select\", prompt, \"metric_required\")\n        if status != \"linked\":\n            return self.fail(\"select\", \"context_denied\")\n        return self.event(\"select\", \"linked\", \"generate\", context=context,\n                          selected_tables=tuple(context[\"selected_tables\"]))\n\n    def recover(self, node, code, feedback, **updates):\n        if feedback is None:\n            return self.fail(node, code, **updates)\n        if self.budget.calls >= self.budget.limit:\n            return self.event(node, code, \"finish\", status=\"failed\", reason=\"attempts_exhausted\", feedback=feedback, draft=None, approval=None, result=None, **updates)\n        return self.event(node, code, \"generate\", feedback=feedback, draft=None,\n                          approval=None, result=None, **updates)\n\n    def generate(self, state: State):\n        if self.budget.calls >= self.budget.limit:\n            return self.fail(\"generate\", \"attempts_exhausted\")\n        try:\n            messages = messages_for(state[\"question\"], state[\"context\"], state[\"feedback\"])\n        except (ValueError, TypeError, KeyError, UnicodeError):\n            return self.fail(\"generate\", \"prompt_error\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Dispatch one model request and parse its structured draft",
      "path": "src/sql_correction/nodes.py",
      "blockId": "src/sql_correction/nodes.py#block13",
      "phase": "04 · Generate validate and execute",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n        if vague_recent(question):\n            prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")\n            return self.pending(\"clarify\", prompt, \"restatement_required\")\n        return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",\n                          question=question)\n\n    def select(self, state: State):\n        try:\n            context = build_context(self.path, state[\"question\"])\n        except (ValueError, OSError, sqlite3.Error):\n            return self.fail(\"select\", \"context_error\")\n        status = context[\"status\"]\n        if status in (\"clarify\", \"unknown\"):\n            prompt = restate_prompt(\"Restate the question using a specific approved business metric.\")\n            return self.pending(\"select\", prompt, \"metric_required\")\n        if status != \"linked\":\n            return self.fail(\"select\", \"context_denied\")\n        return self.event(\"select\", \"linked\", \"generate\", context=context,\n                          selected_tables=tuple(context[\"selected_tables\"]))\n\n    def recover(self, node, code, feedback, **updates):\n        if feedback is None:\n            return self.fail(node, code, **updates)\n        if self.budget.calls >= self.budget.limit:\n            return self.event(node, code, \"finish\", status=\"failed\", reason=\"attempts_exhausted\", feedback=feedback, draft=None, approval=None, result=None, **updates)\n        return self.event(node, code, \"generate\", feedback=feedback, draft=None,\n                          approval=None, result=None, **updates)\n\n    def generate(self, state: State):\n        if self.budget.calls >= self.budget.limit:\n            return self.fail(\"generate\", \"attempts_exhausted\")\n        try:\n            messages = messages_for(state[\"question\"], state[\"context\"], state[\"feedback\"])\n        except (ValueError, TypeError, KeyError, UnicodeError):\n            return self.fail(\"generate\", \"prompt_error\")\n        try:\n            reply = self.budget.complete(messages)\n        except Exception:\n            return self.fail(\"generate\", \"provider_error\")\n        try:\n            draft = parse_draft(reply.output_text)\n        except (ValueError, TypeError, AttributeError, UnicodeError):\n            return self.recover(\"generate\", \"DRAFT_INVALID\", \"DRAFT_INVALID\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Separate a clarification reply from an unapproved SQL draft",
      "path": "src/sql_correction/nodes.py",
      "blockId": "src/sql_correction/nodes.py#block14",
      "phase": "04 · Generate validate and execute",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n        if vague_recent(question):\n            prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")\n            return self.pending(\"clarify\", prompt, \"restatement_required\")\n        return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",\n                          question=question)\n\n    def select(self, state: State):\n        try:\n            context = build_context(self.path, state[\"question\"])\n        except (ValueError, OSError, sqlite3.Error):\n            return self.fail(\"select\", \"context_error\")\n        status = context[\"status\"]\n        if status in (\"clarify\", \"unknown\"):\n            prompt = restate_prompt(\"Restate the question using a specific approved business metric.\")\n            return self.pending(\"select\", prompt, \"metric_required\")\n        if status != \"linked\":\n            return self.fail(\"select\", \"context_denied\")\n        return self.event(\"select\", \"linked\", \"generate\", context=context,\n                          selected_tables=tuple(context[\"selected_tables\"]))\n\n    def recover(self, node, code, feedback, **updates):\n        if feedback is None:\n            return self.fail(node, code, **updates)\n        if self.budget.calls >= self.budget.limit:\n            return self.event(node, code, \"finish\", status=\"failed\", reason=\"attempts_exhausted\", feedback=feedback, draft=None, approval=None, result=None, **updates)\n        return self.event(node, code, \"generate\", feedback=feedback, draft=None,\n                          approval=None, result=None, **updates)\n\n    def generate(self, state: State):\n        if self.budget.calls >= self.budget.limit:\n            return self.fail(\"generate\", \"attempts_exhausted\")\n        try:\n            messages = messages_for(state[\"question\"], state[\"context\"], state[\"feedback\"])\n        except (ValueError, TypeError, KeyError, UnicodeError):\n            return self.fail(\"generate\", \"prompt_error\")\n        try:\n            reply = self.budget.complete(messages)\n        except Exception:\n            return self.fail(\"generate\", \"provider_error\")\n        try:\n            draft = parse_draft(reply.output_text)\n        except (ValueError, TypeError, AttributeError, UnicodeError):\n            return self.recover(\"generate\", \"DRAFT_INVALID\", \"DRAFT_INVALID\")\n        if draft.needs_clarification:\n            prompt = restate_prompt(\"Restate the full question with the desired metric, filters and period.\")\n            return self.pending(\"generate\", prompt, \"model_clarification\")\n        record = Generation(\"GRAPH\", \"draft\", state[\"selected_tables\"], 1, draft)\n        return self.event(\"generate\", \"draft\", \"validate\", draft=record,\n                          approval=None, result=None)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Revalidate every independently generated draft",
      "path": "src/sql_correction/nodes.py",
      "blockId": "src/sql_correction/nodes.py#block15",
      "phase": "04 · Generate validate and execute",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n        if vague_recent(question):\n            prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")\n            return self.pending(\"clarify\", prompt, \"restatement_required\")\n        return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",\n                          question=question)\n\n    def select(self, state: State):\n        try:\n            context = build_context(self.path, state[\"question\"])\n        except (ValueError, OSError, sqlite3.Error):\n            return self.fail(\"select\", \"context_error\")\n        status = context[\"status\"]\n        if status in (\"clarify\", \"unknown\"):\n            prompt = restate_prompt(\"Restate the question using a specific approved business metric.\")\n            return self.pending(\"select\", prompt, \"metric_required\")\n        if status != \"linked\":\n            return self.fail(\"select\", \"context_denied\")\n        return self.event(\"select\", \"linked\", \"generate\", context=context,\n                          selected_tables=tuple(context[\"selected_tables\"]))\n\n    def recover(self, node, code, feedback, **updates):\n        if feedback is None:\n            return self.fail(node, code, **updates)\n        if self.budget.calls >= self.budget.limit:\n            return self.event(node, code, \"finish\", status=\"failed\", reason=\"attempts_exhausted\", feedback=feedback, draft=None, approval=None, result=None, **updates)\n        return self.event(node, code, \"generate\", feedback=feedback, draft=None,\n                          approval=None, result=None, **updates)\n\n    def generate(self, state: State):\n        if self.budget.calls >= self.budget.limit:\n            return self.fail(\"generate\", \"attempts_exhausted\")\n        try:\n            messages = messages_for(state[\"question\"], state[\"context\"], state[\"feedback\"])\n        except (ValueError, TypeError, KeyError, UnicodeError):\n            return self.fail(\"generate\", \"prompt_error\")\n        try:\n            reply = self.budget.complete(messages)\n        except Exception:\n            return self.fail(\"generate\", \"provider_error\")\n        try:\n            draft = parse_draft(reply.output_text)\n        except (ValueError, TypeError, AttributeError, UnicodeError):\n            return self.recover(\"generate\", \"DRAFT_INVALID\", \"DRAFT_INVALID\")\n        if draft.needs_clarification:\n            prompt = restate_prompt(\"Restate the full question with the desired metric, filters and period.\")\n            return self.pending(\"generate\", prompt, \"model_clarification\")\n        record = Generation(\"GRAPH\", \"draft\", state[\"selected_tables\"], 1, draft)\n        return self.event(\"generate\", \"draft\", \"validate\", draft=record,\n                          approval=None, result=None)\n\n    def validate(self, state: State):\n        decision = validate_generation(state[\"draft\"], state[\"selected_tables\"])\n        if not decision.allowed:\n            hint = validation_feedback(decision.code)\n            return self.recover(\"validate\", hint or \"policy_denied\", hint)\n        return self.event(\"validate\", \"OK\", \"execute\", approval=decision)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Require an exact prior approval before executing",
      "path": "src/sql_correction/nodes.py",
      "blockId": "src/sql_correction/nodes.py#block16",
      "phase": "04 · Generate validate and execute",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n        if vague_recent(question):\n            prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")\n            return self.pending(\"clarify\", prompt, \"restatement_required\")\n        return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",\n                          question=question)\n\n    def select(self, state: State):\n        try:\n            context = build_context(self.path, state[\"question\"])\n        except (ValueError, OSError, sqlite3.Error):\n            return self.fail(\"select\", \"context_error\")\n        status = context[\"status\"]\n        if status in (\"clarify\", \"unknown\"):\n            prompt = restate_prompt(\"Restate the question using a specific approved business metric.\")\n            return self.pending(\"select\", prompt, \"metric_required\")\n        if status != \"linked\":\n            return self.fail(\"select\", \"context_denied\")\n        return self.event(\"select\", \"linked\", \"generate\", context=context,\n                          selected_tables=tuple(context[\"selected_tables\"]))\n\n    def recover(self, node, code, feedback, **updates):\n        if feedback is None:\n            return self.fail(node, code, **updates)\n        if self.budget.calls >= self.budget.limit:\n            return self.event(node, code, \"finish\", status=\"failed\", reason=\"attempts_exhausted\", feedback=feedback, draft=None, approval=None, result=None, **updates)\n        return self.event(node, code, \"generate\", feedback=feedback, draft=None,\n                          approval=None, result=None, **updates)\n\n    def generate(self, state: State):\n        if self.budget.calls >= self.budget.limit:\n            return self.fail(\"generate\", \"attempts_exhausted\")\n        try:\n            messages = messages_for(state[\"question\"], state[\"context\"], state[\"feedback\"])\n        except (ValueError, TypeError, KeyError, UnicodeError):\n            return self.fail(\"generate\", \"prompt_error\")\n        try:\n            reply = self.budget.complete(messages)\n        except Exception:\n            return self.fail(\"generate\", \"provider_error\")\n        try:\n            draft = parse_draft(reply.output_text)\n        except (ValueError, TypeError, AttributeError, UnicodeError):\n            return self.recover(\"generate\", \"DRAFT_INVALID\", \"DRAFT_INVALID\")\n        if draft.needs_clarification:\n            prompt = restate_prompt(\"Restate the full question with the desired metric, filters and period.\")\n            return self.pending(\"generate\", prompt, \"model_clarification\")\n        record = Generation(\"GRAPH\", \"draft\", state[\"selected_tables\"], 1, draft)\n        return self.event(\"generate\", \"draft\", \"validate\", draft=record,\n                          approval=None, result=None)\n\n    def validate(self, state: State):\n        decision = validate_generation(state[\"draft\"], state[\"selected_tables\"])\n        if not decision.allowed:\n            hint = validation_feedback(decision.code)\n            return self.recover(\"validate\", hint or \"policy_denied\", hint)\n        return self.event(\"validate\", \"OK\", \"execute\", approval=decision)\n\n    def execute(self, state: State):\n        approval = state[\"approval\"]\n        if approval is None or not approval.allowed:\n            return self.fail(\"execute\", \"approval_required\")\n        try:\n            preview = safe_preview(approval)\n        except (ValueError, TypeError, AttributeError):\n            return self.fail(\"execute\", \"preview_error\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Execute through the existing read-only boundary",
      "path": "src/sql_correction/nodes.py",
      "blockId": "src/sql_correction/nodes.py#block17",
      "phase": "04 · Generate validate and execute",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n        if vague_recent(question):\n            prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")\n            return self.pending(\"clarify\", prompt, \"restatement_required\")\n        return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",\n                          question=question)\n\n    def select(self, state: State):\n        try:\n            context = build_context(self.path, state[\"question\"])\n        except (ValueError, OSError, sqlite3.Error):\n            return self.fail(\"select\", \"context_error\")\n        status = context[\"status\"]\n        if status in (\"clarify\", \"unknown\"):\n            prompt = restate_prompt(\"Restate the question using a specific approved business metric.\")\n            return self.pending(\"select\", prompt, \"metric_required\")\n        if status != \"linked\":\n            return self.fail(\"select\", \"context_denied\")\n        return self.event(\"select\", \"linked\", \"generate\", context=context,\n                          selected_tables=tuple(context[\"selected_tables\"]))\n\n    def recover(self, node, code, feedback, **updates):\n        if feedback is None:\n            return self.fail(node, code, **updates)\n        if self.budget.calls >= self.budget.limit:\n            return self.event(node, code, \"finish\", status=\"failed\", reason=\"attempts_exhausted\", feedback=feedback, draft=None, approval=None, result=None, **updates)\n        return self.event(node, code, \"generate\", feedback=feedback, draft=None,\n                          approval=None, result=None, **updates)\n\n    def generate(self, state: State):\n        if self.budget.calls >= self.budget.limit:\n            return self.fail(\"generate\", \"attempts_exhausted\")\n        try:\n            messages = messages_for(state[\"question\"], state[\"context\"], state[\"feedback\"])\n        except (ValueError, TypeError, KeyError, UnicodeError):\n            return self.fail(\"generate\", \"prompt_error\")\n        try:\n            reply = self.budget.complete(messages)\n        except Exception:\n            return self.fail(\"generate\", \"provider_error\")\n        try:\n            draft = parse_draft(reply.output_text)\n        except (ValueError, TypeError, AttributeError, UnicodeError):\n            return self.recover(\"generate\", \"DRAFT_INVALID\", \"DRAFT_INVALID\")\n        if draft.needs_clarification:\n            prompt = restate_prompt(\"Restate the full question with the desired metric, filters and period.\")\n            return self.pending(\"generate\", prompt, \"model_clarification\")\n        record = Generation(\"GRAPH\", \"draft\", state[\"selected_tables\"], 1, draft)\n        return self.event(\"generate\", \"draft\", \"validate\", draft=record,\n                          approval=None, result=None)\n\n    def validate(self, state: State):\n        decision = validate_generation(state[\"draft\"], state[\"selected_tables\"])\n        if not decision.allowed:\n            hint = validation_feedback(decision.code)\n            return self.recover(\"validate\", hint or \"policy_denied\", hint)\n        return self.event(\"validate\", \"OK\", \"execute\", approval=decision)\n\n    def execute(self, state: State):\n        approval = state[\"approval\"]\n        if approval is None or not approval.allowed:\n            return self.fail(\"execute\", \"approval_required\")\n        try:\n            preview = safe_preview(approval)\n        except (ValueError, TypeError, AttributeError):\n            return self.fail(\"execute\", \"preview_error\")\n        result = execute_validated(self.path, approval, state[\"selected_tables\"],\n                                   timeout_seconds=self.timeout)\n        display = dict(last_safe_sql=preview, last_safe_attempt=self.budget.calls)\n        if result.status == \"ok\":\n            return self.event(\"execute\", \"OK\", \"finish\", status=\"ok\", reason=\"executed\",\n                              result=result, feedback=None, **display)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:54",
      "kind": "block",
      "title": "Route controlled database failures without relaxing policy",
      "path": "src/sql_correction/nodes.py",
      "blockId": "src/sql_correction/nodes.py#block18",
      "phase": "04 · Generate validate and execute",
      "snapshot": "import sqlite3\nfrom pathlib import Path\nfrom schema_link.context import build_context\nfrom sql_clarify.rules import find_rule, vague_recent\nfrom sql_clarify.session import choice_prompt, restate_prompt\nfrom sql_clarify.state import check_question\nfrom sql_draft.generator import Generation\nfrom sql_draft.schema import parse_draft\nfrom sql_validator.validator import validate_generation\nfrom sql_executor.executor import execute_validated\nfrom sql_executor.contract import ERRORS\nfrom .budget import Budget\nfrom .feedback import HINTS, messages_for, safe_preview, validation_feedback\nfrom .state import State, Trace\n\n\nclass Nodes:\n    def __init__(self, path: Path, budget: Budget, choice: str | None, timeout: float):\n        self.path = path\n        self.budget = budget\n        self.choice = choice\n        self.timeout = timeout\n\n    def event(self, node, outcome, target, **updates):\n        return dict(next_node=target, trace=[Trace(node, outcome, self.budget.calls)], **updates)\n\n    def fail(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"failed\", reason=reason,\n                          draft=None, approval=None, result=None, **updates)\n\n    def pending(self, node, clarification, reason):\n        return self.event(node, reason, \"finish\", status=\"clarification\", reason=reason,\n                          clarification=clarification.model_dump(), draft=None,\n                          approval=None, result=None)\n\n    def clarify(self, state: State):\n        try:\n            question = check_question(state[\"question\"])\n        except (ValueError, TypeError, UnicodeError):\n            return self.fail(\"clarify\", \"question_denied\")\n        rule = find_rule(question)\n        if rule is not None:\n            options = {option.id: option for option in rule.options}\n            if self.choice not in options:\n                return self.pending(\"clarify\", choice_prompt(rule), \"choice_required\")\n            question = options[self.choice].resolved_question\n        elif self.choice is not None:\n            return self.fail(\"clarify\", \"unexpected_choice\")\n        if vague_recent(question):\n            prompt = restate_prompt(\"Restate the full question with an explicit metric and period.\")\n            return self.pending(\"clarify\", prompt, \"restatement_required\")\n        return self.event(\"clarify\", \"resolved\" if rule else \"clear\", \"select\",\n                          question=question)\n\n    def select(self, state: State):\n        try:\n            context = build_context(self.path, state[\"question\"])\n        except (ValueError, OSError, sqlite3.Error):\n            return self.fail(\"select\", \"context_error\")\n        status = context[\"status\"]\n        if status in (\"clarify\", \"unknown\"):\n            prompt = restate_prompt(\"Restate the question using a specific approved business metric.\")\n            return self.pending(\"select\", prompt, \"metric_required\")\n        if status != \"linked\":\n            return self.fail(\"select\", \"context_denied\")\n        return self.event(\"select\", \"linked\", \"generate\", context=context,\n                          selected_tables=tuple(context[\"selected_tables\"]))\n\n    def recover(self, node, code, feedback, **updates):\n        if feedback is None:\n            return self.fail(node, code, **updates)\n        if self.budget.calls >= self.budget.limit:\n            return self.event(node, code, \"finish\", status=\"failed\", reason=\"attempts_exhausted\", feedback=feedback, draft=None, approval=None, result=None, **updates)\n        return self.event(node, code, \"generate\", feedback=feedback, draft=None,\n                          approval=None, result=None, **updates)\n\n    def generate(self, state: State):\n        if self.budget.calls >= self.budget.limit:\n            return self.fail(\"generate\", \"attempts_exhausted\")\n        try:\n            messages = messages_for(state[\"question\"], state[\"context\"], state[\"feedback\"])\n        except (ValueError, TypeError, KeyError, UnicodeError):\n            return self.fail(\"generate\", \"prompt_error\")\n        try:\n            reply = self.budget.complete(messages)\n        except Exception:\n            return self.fail(\"generate\", \"provider_error\")\n        try:\n            draft = parse_draft(reply.output_text)\n        except (ValueError, TypeError, AttributeError, UnicodeError):\n            return self.recover(\"generate\", \"DRAFT_INVALID\", \"DRAFT_INVALID\")\n        if draft.needs_clarification:\n            prompt = restate_prompt(\"Restate the full question with the desired metric, filters and period.\")\n            return self.pending(\"generate\", prompt, \"model_clarification\")\n        record = Generation(\"GRAPH\", \"draft\", state[\"selected_tables\"], 1, draft)\n        return self.event(\"generate\", \"draft\", \"validate\", draft=record,\n                          approval=None, result=None)\n\n    def validate(self, state: State):\n        decision = validate_generation(state[\"draft\"], state[\"selected_tables\"])\n        if not decision.allowed:\n            hint = validation_feedback(decision.code)\n            return self.recover(\"validate\", hint or \"policy_denied\", hint)\n        return self.event(\"validate\", \"OK\", \"execute\", approval=decision)\n\n    def execute(self, state: State):\n        approval = state[\"approval\"]\n        if approval is None or not approval.allowed:\n            return self.fail(\"execute\", \"approval_required\")\n        try:\n            preview = safe_preview(approval)\n        except (ValueError, TypeError, AttributeError):\n            return self.fail(\"execute\", \"preview_error\")\n        result = execute_validated(self.path, approval, state[\"selected_tables\"],\n                                   timeout_seconds=self.timeout)\n        display = dict(last_safe_sql=preview, last_safe_attempt=self.budget.calls)\n        if result.status == \"ok\":\n            return self.event(\"execute\", \"OK\", \"finish\", status=\"ok\", reason=\"executed\",\n                              result=result, feedback=None, **display)\n        hint = result.code if result.code in {\"DATABASE\", \"TIMEOUT\", \"RESULT_SIZE\", \"RESULT_LIMIT\"} else None\n        code = result.code if result.code in ERRORS else \"execution_denied\"\n        return self.recover(\"execute\", code, hint, **display)\n\n    def finish(self, state: State):\n        return self.event(\"finish\", state[\"status\"], \"end\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/sql_correction/graph.py",
      "kind": "file",
      "title": "Create the LangGraph orchestration module",
      "path": "src/sql_correction/graph.py",
      "blockId": null,
      "phase": "05 · Compile the graph and CLI",
      "snapshot": "",
      "command": "touch src/sql_correction/graph.py",
      "output": "Expected: empty src/sql_correction/graph.py created."
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Import the real graph runtime and state",
      "path": "src/sql_correction/graph.py",
      "blockId": "src/sql_correction/graph.py#block1",
      "phase": "05 · Compile the graph and CLI",
      "snapshot": "from dataclasses import asdict\nfrom math import isfinite\nfrom pathlib import Path\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:57",
      "kind": "block",
      "title": "Import trusted application limits and dependencies",
      "path": "src/sql_correction/graph.py",
      "blockId": "src/sql_correction/graph.py#block2",
      "phase": "05 · Compile the graph and CLI",
      "snapshot": "from dataclasses import asdict\nfrom math import isfinite\nfrom pathlib import Path\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import Budget\nfrom .nodes import Nodes\nfrom .state import MAX_ATTEMPTS, RECURSION_LIMIT, Trace, initial\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Connect the typed graph state",
      "path": "src/sql_correction/graph.py",
      "blockId": "src/sql_correction/graph.py#block3",
      "phase": "05 · Compile the graph and CLI",
      "snapshot": "from dataclasses import asdict\nfrom math import isfinite\nfrom pathlib import Path\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import Budget\nfrom .nodes import Nodes\nfrom .state import MAX_ATTEMPTS, RECURSION_LIMIT, Trace, initial\nfrom .state import State\n\n\nEDGES = {\n    \"clarify\": (\"select\", \"finish\"),\n    \"select\": (\"generate\", \"finish\"),\n    \"generate\": (\"validate\", \"generate\", \"finish\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Allow execution only after validation",
      "path": "src/sql_correction/graph.py",
      "blockId": "src/sql_correction/graph.py#block4",
      "phase": "05 · Compile the graph and CLI",
      "snapshot": "from dataclasses import asdict\nfrom math import isfinite\nfrom pathlib import Path\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import Budget\nfrom .nodes import Nodes\nfrom .state import MAX_ATTEMPTS, RECURSION_LIMIT, Trace, initial\nfrom .state import State\n\n\nEDGES = {\n    \"clarify\": (\"select\", \"finish\"),\n    \"select\": (\"generate\", \"finish\"),\n    \"generate\": (\"validate\", \"generate\", \"finish\"),\n    \"validate\": (\"execute\", \"generate\", \"finish\"),\n    \"execute\": (\"generate\", \"finish\"),\n}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Compile the real bounded StateGraph",
      "path": "src/sql_correction/graph.py",
      "blockId": "src/sql_correction/graph.py#block5",
      "phase": "05 · Compile the graph and CLI",
      "snapshot": "from dataclasses import asdict\nfrom math import isfinite\nfrom pathlib import Path\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import Budget\nfrom .nodes import Nodes\nfrom .state import MAX_ATTEMPTS, RECURSION_LIMIT, Trace, initial\nfrom .state import State\n\n\nEDGES = {\n    \"clarify\": (\"select\", \"finish\"),\n    \"select\": (\"generate\", \"finish\"),\n    \"generate\": (\"validate\", \"generate\", \"finish\"),\n    \"validate\": (\"execute\", \"generate\", \"finish\"),\n    \"execute\": (\"generate\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(State)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda s: s[\"next_node\"], {t: t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"clarify\")\n    builder.add_edge(\"finish\", END)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Return the executable graph object",
      "path": "src/sql_correction/graph.py",
      "blockId": "src/sql_correction/graph.py#block6",
      "phase": "05 · Compile the graph and CLI",
      "snapshot": "from dataclasses import asdict\nfrom math import isfinite\nfrom pathlib import Path\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import Budget\nfrom .nodes import Nodes\nfrom .state import MAX_ATTEMPTS, RECURSION_LIMIT, Trace, initial\nfrom .state import State\n\n\nEDGES = {\n    \"clarify\": (\"select\", \"finish\"),\n    \"select\": (\"generate\", \"finish\"),\n    \"generate\": (\"validate\", \"generate\", \"finish\"),\n    \"validate\": (\"execute\", \"generate\", \"finish\"),\n    \"execute\": (\"generate\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(State)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda s: s[\"next_node\"], {t: t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"clarify\")\n    builder.add_edge(\"finish\", END)\n    return builder.compile()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Project safe state into a public structured report",
      "path": "src/sql_correction/graph.py",
      "blockId": "src/sql_correction/graph.py#block7",
      "phase": "05 · Compile the graph and CLI",
      "snapshot": "from dataclasses import asdict\nfrom math import isfinite\nfrom pathlib import Path\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import Budget\nfrom .nodes import Nodes\nfrom .state import MAX_ATTEMPTS, RECURSION_LIMIT, Trace, initial\nfrom .state import State\n\n\nEDGES = {\n    \"clarify\": (\"select\", \"finish\"),\n    \"select\": (\"generate\", \"finish\"),\n    \"generate\": (\"validate\", \"generate\", \"finish\"),\n    \"validate\": (\"execute\", \"generate\", \"finish\"),\n    \"execute\": (\"generate\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(State)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda s: s[\"next_node\"], {t: t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"clarify\")\n    builder.add_edge(\"finish\", END)\n    return builder.compile()\n\n\ndef report(state: State, budget: Budget) -> dict:\n    result = state[\"result\"] if state[\"status\"] == \"ok\" else None\n    return dict(status=state[\"status\"], reason=state[\"reason\"], attempts=budget.calls,\n                selected_tables=list(state[\"selected_tables\"]), clarification=state[\"clarification\"],\n                last_feedback=state[\"feedback\"], last_safe_sql=state[\"last_safe_sql\"],\n                last_safe_attempt=state[\"last_safe_attempt\"],\n                result=result.to_dict() if result else None,\n                trace=[asdict(t) for t in state[\"trace\"]])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Accept only trusted bounded run settings",
      "path": "src/sql_correction/graph.py",
      "blockId": "src/sql_correction/graph.py#block8",
      "phase": "05 · Compile the graph and CLI",
      "snapshot": "from dataclasses import asdict\nfrom math import isfinite\nfrom pathlib import Path\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import Budget\nfrom .nodes import Nodes\nfrom .state import MAX_ATTEMPTS, RECURSION_LIMIT, Trace, initial\nfrom .state import State\n\n\nEDGES = {\n    \"clarify\": (\"select\", \"finish\"),\n    \"select\": (\"generate\", \"finish\"),\n    \"generate\": (\"validate\", \"generate\", \"finish\"),\n    \"validate\": (\"execute\", \"generate\", \"finish\"),\n    \"execute\": (\"generate\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(State)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda s: s[\"next_node\"], {t: t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"clarify\")\n    builder.add_edge(\"finish\", END)\n    return builder.compile()\n\n\ndef report(state: State, budget: Budget) -> dict:\n    result = state[\"result\"] if state[\"status\"] == \"ok\" else None\n    return dict(status=state[\"status\"], reason=state[\"reason\"], attempts=budget.calls,\n                selected_tables=list(state[\"selected_tables\"]), clarification=state[\"clarification\"],\n                last_feedback=state[\"feedback\"], last_safe_sql=state[\"last_safe_sql\"],\n                last_safe_attempt=state[\"last_safe_attempt\"],\n                result=result.to_dict() if result else None,\n                trace=[asdict(t) for t in state[\"trace\"]])\n\n\ndef run(path: Path, question: str, provider, *, choice: str | None = None,\n        attempt_limit: int = MAX_ATTEMPTS, recursion_limit: int = RECURSION_LIMIT,\n        timeout: float = 5.0) -> dict:\n    if type(attempt_limit) is not int or not 1 <= attempt_limit <= MAX_ATTEMPTS:\n        raise ValueError(\"invalid_attempt_limit\")\n    if type(recursion_limit) is not int or not 1 <= recursion_limit <= RECURSION_LIMIT:\n        raise ValueError(\"invalid_recursion_limit\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:64",
      "kind": "block",
      "title": "Validate the remaining trusted execution options",
      "path": "src/sql_correction/graph.py",
      "blockId": "src/sql_correction/graph.py#block9",
      "phase": "05 · Compile the graph and CLI",
      "snapshot": "from dataclasses import asdict\nfrom math import isfinite\nfrom pathlib import Path\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import Budget\nfrom .nodes import Nodes\nfrom .state import MAX_ATTEMPTS, RECURSION_LIMIT, Trace, initial\nfrom .state import State\n\n\nEDGES = {\n    \"clarify\": (\"select\", \"finish\"),\n    \"select\": (\"generate\", \"finish\"),\n    \"generate\": (\"validate\", \"generate\", \"finish\"),\n    \"validate\": (\"execute\", \"generate\", \"finish\"),\n    \"execute\": (\"generate\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(State)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda s: s[\"next_node\"], {t: t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"clarify\")\n    builder.add_edge(\"finish\", END)\n    return builder.compile()\n\n\ndef report(state: State, budget: Budget) -> dict:\n    result = state[\"result\"] if state[\"status\"] == \"ok\" else None\n    return dict(status=state[\"status\"], reason=state[\"reason\"], attempts=budget.calls,\n                selected_tables=list(state[\"selected_tables\"]), clarification=state[\"clarification\"],\n                last_feedback=state[\"feedback\"], last_safe_sql=state[\"last_safe_sql\"],\n                last_safe_attempt=state[\"last_safe_attempt\"],\n                result=result.to_dict() if result else None,\n                trace=[asdict(t) for t in state[\"trace\"]])\n\n\ndef run(path: Path, question: str, provider, *, choice: str | None = None,\n        attempt_limit: int = MAX_ATTEMPTS, recursion_limit: int = RECURSION_LIMIT,\n        timeout: float = 5.0) -> dict:\n    if type(attempt_limit) is not int or not 1 <= attempt_limit <= MAX_ATTEMPTS:\n        raise ValueError(\"invalid_attempt_limit\")\n    if type(recursion_limit) is not int or not 1 <= recursion_limit <= RECURSION_LIMIT:\n        raise ValueError(\"invalid_recursion_limit\")\n    if type(timeout) not in (int, float) or not isfinite(timeout) or not 0 < timeout <= 5:\n        raise ValueError(\"invalid_timeout\")\n    if not isinstance(path, Path) or (choice is not None and not isinstance(choice, str)):\n        raise ValueError(\"invalid_run_options\")\n    budget = Budget(provider, attempt_limit)\n    state = initial(question)\n    graph = build_graph(Nodes(path, budget, choice, timeout))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:65",
      "kind": "block",
      "title": "Stream real graph state with an independent recursion guard",
      "path": "src/sql_correction/graph.py",
      "blockId": "src/sql_correction/graph.py#block10",
      "phase": "05 · Compile the graph and CLI",
      "snapshot": "from dataclasses import asdict\nfrom math import isfinite\nfrom pathlib import Path\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import Budget\nfrom .nodes import Nodes\nfrom .state import MAX_ATTEMPTS, RECURSION_LIMIT, Trace, initial\nfrom .state import State\n\n\nEDGES = {\n    \"clarify\": (\"select\", \"finish\"),\n    \"select\": (\"generate\", \"finish\"),\n    \"generate\": (\"validate\", \"generate\", \"finish\"),\n    \"validate\": (\"execute\", \"generate\", \"finish\"),\n    \"execute\": (\"generate\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(State)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda s: s[\"next_node\"], {t: t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"clarify\")\n    builder.add_edge(\"finish\", END)\n    return builder.compile()\n\n\ndef report(state: State, budget: Budget) -> dict:\n    result = state[\"result\"] if state[\"status\"] == \"ok\" else None\n    return dict(status=state[\"status\"], reason=state[\"reason\"], attempts=budget.calls,\n                selected_tables=list(state[\"selected_tables\"]), clarification=state[\"clarification\"],\n                last_feedback=state[\"feedback\"], last_safe_sql=state[\"last_safe_sql\"],\n                last_safe_attempt=state[\"last_safe_attempt\"],\n                result=result.to_dict() if result else None,\n                trace=[asdict(t) for t in state[\"trace\"]])\n\n\ndef run(path: Path, question: str, provider, *, choice: str | None = None,\n        attempt_limit: int = MAX_ATTEMPTS, recursion_limit: int = RECURSION_LIMIT,\n        timeout: float = 5.0) -> dict:\n    if type(attempt_limit) is not int or not 1 <= attempt_limit <= MAX_ATTEMPTS:\n        raise ValueError(\"invalid_attempt_limit\")\n    if type(recursion_limit) is not int or not 1 <= recursion_limit <= RECURSION_LIMIT:\n        raise ValueError(\"invalid_recursion_limit\")\n    if type(timeout) not in (int, float) or not isfinite(timeout) or not 0 < timeout <= 5:\n        raise ValueError(\"invalid_timeout\")\n    if not isinstance(path, Path) or (choice is not None and not isinstance(choice, str)):\n        raise ValueError(\"invalid_run_options\")\n    budget = Budget(provider, attempt_limit)\n    state = initial(question)\n    graph = build_graph(Nodes(path, budget, choice, timeout))\n    try:\n        with tracing_context(enabled=False):\n            for state in graph.stream(state, config={\"recursion_limit\": recursion_limit}, stream_mode=\"values\"):\n                pass\n    except GraphRecursionError:\n        state = dict(state, status=\"failed\", reason=\"recursion_limit\", result=None,\n                     trace=state[\"trace\"] + [Trace(\"guard\", \"recursion_limit\", budget.calls)])\n    return report(state, budget)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/sql_correction/fixture.py",
      "kind": "file",
      "title": "Create deterministic provider scenarios",
      "path": "src/sql_correction/fixture.py",
      "blockId": null,
      "phase": "05 · Compile the graph and CLI",
      "snapshot": "",
      "command": "touch src/sql_correction/fixture.py",
      "output": "Expected: empty src/sql_correction/fixture.py created."
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Reuse the earlier generation and clarification fixtures",
      "path": "src/sql_correction/fixture.py",
      "blockId": "src/sql_correction/fixture.py#block1",
      "phase": "05 · Compile the graph and CLI",
      "snapshot": "import json\nfrom prompt_controls.provider import Reply\nfrom sql_draft.fixtures import CASES\nfrom sql_draft.provider import ProviderError\nfrom sql_clarify.fixture import ResolvedFixture\n\n\nGOOD = CASES[\"Q01\"][1]\nINVENTED = \"SELECT COUNT(Customer.InventedColumn) AS customer_count FROM Customer\"\nBAD_AGGREGATE = \"SELECT SUM(SUM(Customer.CustomerId)) AS private_alias FROM Customer\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:68",
      "kind": "block",
      "title": "Define success repair and exhaustion scenarios",
      "path": "src/sql_correction/fixture.py",
      "blockId": "src/sql_correction/fixture.py#block2",
      "phase": "05 · Compile the graph and CLI",
      "snapshot": "import json\nfrom prompt_controls.provider import Reply\nfrom sql_draft.fixtures import CASES\nfrom sql_draft.provider import ProviderError\nfrom sql_clarify.fixture import ResolvedFixture\n\n\nGOOD = CASES[\"Q01\"][1]\nINVENTED = \"SELECT COUNT(Customer.InventedColumn) AS customer_count FROM Customer\"\nBAD_AGGREGATE = \"SELECT SUM(SUM(Customer.CustomerId)) AS private_alias FROM Customer\"\n\n\nSCRIPTS = {\n    \"clean\": (GOOD,), \"column_repair\": (INVENTED, GOOD),\n    \"database_repair\": (BAD_AGGREGATE, GOOD),\n    \"exhaust\": (INVENTED,) * 3,\n    \"last_allowed\": (INVENTED, BAD_AGGREGATE, GOOD),\n    \"unsafe\": (\"SELECT Customer.Email FROM Customer\",) * 3,\n    \"database_exhaust\": (BAD_AGGREGATE,) * 3,\n}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Define an observable scripted provider",
      "path": "src/sql_correction/fixture.py",
      "blockId": "src/sql_correction/fixture.py#block3",
      "phase": "05 · Compile the graph and CLI",
      "snapshot": "import json\nfrom prompt_controls.provider import Reply\nfrom sql_draft.fixtures import CASES\nfrom sql_draft.provider import ProviderError\nfrom sql_clarify.fixture import ResolvedFixture\n\n\nGOOD = CASES[\"Q01\"][1]\nINVENTED = \"SELECT COUNT(Customer.InventedColumn) AS customer_count FROM Customer\"\nBAD_AGGREGATE = \"SELECT SUM(SUM(Customer.CustomerId)) AS private_alias FROM Customer\"\n\n\nSCRIPTS = {\n    \"clean\": (GOOD,), \"column_repair\": (INVENTED, GOOD),\n    \"database_repair\": (BAD_AGGREGATE, GOOD),\n    \"exhaust\": (INVENTED,) * 3,\n    \"last_allowed\": (INVENTED, BAD_AGGREGATE, GOOD),\n    \"unsafe\": (\"SELECT Customer.Email FROM Customer\",) * 3,\n    \"database_exhaust\": (BAD_AGGREGATE,) * 3,\n}\n\n\nclass ScriptedProvider:\n    mode = \"SCRIPTED_FIXTURE\"\n\n    def __init__(self, case: str):\n        self.case = case\n        self.calls = 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Dispatch fixed candidates through the real draft parser",
      "path": "src/sql_correction/fixture.py",
      "blockId": "src/sql_correction/fixture.py#block4",
      "phase": "05 · Compile the graph and CLI",
      "snapshot": "import json\nfrom prompt_controls.provider import Reply\nfrom sql_draft.fixtures import CASES\nfrom sql_draft.provider import ProviderError\nfrom sql_clarify.fixture import ResolvedFixture\n\n\nGOOD = CASES[\"Q01\"][1]\nINVENTED = \"SELECT COUNT(Customer.InventedColumn) AS customer_count FROM Customer\"\nBAD_AGGREGATE = \"SELECT SUM(SUM(Customer.CustomerId)) AS private_alias FROM Customer\"\n\n\nSCRIPTS = {\n    \"clean\": (GOOD,), \"column_repair\": (INVENTED, GOOD),\n    \"database_repair\": (BAD_AGGREGATE, GOOD),\n    \"exhaust\": (INVENTED,) * 3,\n    \"last_allowed\": (INVENTED, BAD_AGGREGATE, GOOD),\n    \"unsafe\": (\"SELECT Customer.Email FROM Customer\",) * 3,\n    \"database_exhaust\": (BAD_AGGREGATE,) * 3,\n}\n\n\nclass ScriptedProvider:\n    mode = \"SCRIPTED_FIXTURE\"\n\n    def __init__(self, case: str):\n        self.case = case\n        self.calls = 0\n\n    def complete(self, messages):\n        index = self.calls\n        self.calls += 1\n        if self.case == \"resolved\":\n            return ResolvedFixture().complete(messages)\n        if json.loads(messages[-1][\"content\"])[\"question\"] != CASES[\"Q01\"][0]:\n            raise ProviderError(\"Use the registered customer count question for this fixture.\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "block",
      "title": "Return the selected explicit fixture candidate",
      "path": "src/sql_correction/fixture.py",
      "blockId": "src/sql_correction/fixture.py#block5",
      "phase": "05 · Compile the graph and CLI",
      "snapshot": "import json\nfrom prompt_controls.provider import Reply\nfrom sql_draft.fixtures import CASES\nfrom sql_draft.provider import ProviderError\nfrom sql_clarify.fixture import ResolvedFixture\n\n\nGOOD = CASES[\"Q01\"][1]\nINVENTED = \"SELECT COUNT(Customer.InventedColumn) AS customer_count FROM Customer\"\nBAD_AGGREGATE = \"SELECT SUM(SUM(Customer.CustomerId)) AS private_alias FROM Customer\"\n\n\nSCRIPTS = {\n    \"clean\": (GOOD,), \"column_repair\": (INVENTED, GOOD),\n    \"database_repair\": (BAD_AGGREGATE, GOOD),\n    \"exhaust\": (INVENTED,) * 3,\n    \"last_allowed\": (INVENTED, BAD_AGGREGATE, GOOD),\n    \"unsafe\": (\"SELECT Customer.Email FROM Customer\",) * 3,\n    \"database_exhaust\": (BAD_AGGREGATE,) * 3,\n}\n\n\nclass ScriptedProvider:\n    mode = \"SCRIPTED_FIXTURE\"\n\n    def __init__(self, case: str):\n        self.case = case\n        self.calls = 0\n\n    def complete(self, messages):\n        index = self.calls\n        self.calls += 1\n        if self.case == \"resolved\":\n            return ResolvedFixture().complete(messages)\n        if json.loads(messages[-1][\"content\"])[\"question\"] != CASES[\"Q01\"][0]:\n            raise ProviderError(\"Use the registered customer count question for this fixture.\")\n        sql = SCRIPTS[self.case][index]\n        return Reply(json.dumps(dict(sql=sql, reasoning=\"Scripted learning fixture.\",\n                                    needs_clarification=False, clarifying_question=None)), None)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/sql_correction/cli.py",
      "kind": "file",
      "title": "Create the graph command line interface",
      "path": "src/sql_correction/cli.py",
      "blockId": null,
      "phase": "05 · Compile the graph and CLI",
      "snapshot": "",
      "command": "touch src/sql_correction/cli.py",
      "output": "Expected: empty src/sql_correction/cli.py created."
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Import the installed entry point dependencies",
      "path": "src/sql_correction/cli.py",
      "blockId": "src/sql_correction/cli.py#block1",
      "phase": "05 · Compile the graph and CLI",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
      "kind": "block",
      "title": "Parse a database path question and clarification choice",
      "path": "src/sql_correction/cli.py",
      "blockId": "src/sql_correction/cli.py#block2",
      "phase": "05 · Compile the graph and CLI",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--choice\")\n    mode = parser.add_mutually_exclusive_group()\n    mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:75",
      "kind": "block",
      "title": "Expose the lower trusted run limits",
      "path": "src/sql_correction/cli.py",
      "blockId": "src/sql_correction/cli.py#block3",
      "phase": "05 · Compile the graph and CLI",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--choice\")\n    mode = parser.add_mutually_exclusive_group()\n    mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--attempt-limit\", type=int, default=3)\n    parser.add_argument(\"--recursion-limit\", type=int, default=16)\n    parser.add_argument(\"--timeout\", type=float, default=5.0)\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ScriptedProvider(args.case)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "block",
      "title": "Run the actual graph and emit its safe JSON report",
      "path": "src/sql_correction/cli.py",
      "blockId": "src/sql_correction/cli.py#block4",
      "phase": "05 · Compile the graph and CLI",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--choice\")\n    mode = parser.add_mutually_exclusive_group()\n    mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--attempt-limit\", type=int, default=3)\n    parser.add_argument(\"--recursion-limit\", type=int, default=16)\n    parser.add_argument(\"--timeout\", type=float, default=5.0)\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ScriptedProvider(args.case)\n    try:\n        report = run(args.database, args.question, provider, choice=args.choice,\n                     attempt_limit=args.attempt_limit, recursion_limit=args.recursion_limit, timeout=args.timeout)\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps({\"mode\": provider.mode, **report}, indent=2, allow_nan=False))\n    return {\"ok\": 0, \"clarification\": 2, \"failed\": 1}[report[\"status\"]]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:tests/test_graph.py",
      "kind": "file",
      "title": "Create real runtime graph regression tests",
      "path": "tests/test_graph.py",
      "blockId": null,
      "phase": "06 · Verify real graph paths",
      "snapshot": "",
      "command": "touch tests/test_graph.py",
      "output": "Expected: empty tests/test_graph.py created."
    },
    {
      "id": "step:78",
      "kind": "block",
      "title": "Import test tools and the real runtime components",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block1",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:79",
      "kind": "block",
      "title": "Import the actual scripted scenarios and approval validator",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block2",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:80",
      "kind": "block",
      "title": "Import earlier real deterministic providers for integration tests",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block3",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:81",
      "kind": "block",
      "title": "Initialize the pinned database and capture its bytes",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block4",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:82",
      "kind": "block",
      "title": "Declare expected observed scenario outcomes",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block5",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:83",
      "kind": "block",
      "title": "Observe real execution calls without bypassing their guards",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block6",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:84",
      "kind": "block",
      "title": "Check observed attempts and real result values",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block7",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:85",
      "kind": "block",
      "title": "Verify every execute follows an approved validation",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block8",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:86",
      "kind": "block",
      "title": "Verify ambiguous and restricted requests cannot execute",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block9",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:87",
      "kind": "block",
      "title": "Exercise an actual explicit resolved choice",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block10",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:88",
      "kind": "block",
      "title": "Create a provider that records actual grounded retry prompts",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block11",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:89",
      "kind": "block",
      "title": "Create strict structured draft reply fixtures",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block12",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:90",
      "kind": "block",
      "title": "Check sanitized feedback with unchanged prompt context",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block13",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:91",
      "kind": "block",
      "title": "Check rejected text is absent from all retry messages",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block14",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:92",
      "kind": "block",
      "title": "Charge malformed replies and validate repaired candidates",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block15",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:93",
      "kind": "block",
      "title": "Stop if the model needs clarification during a retry",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block16",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:94",
      "kind": "block",
      "title": "Verify a smaller trusted generation cap and recursion stop",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block17",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n\n\ndef test_lower_limits(db):\n    provider = ScriptedProvider(\"exhaust\")\n    result = run(db, QUESTION, provider, attempt_limit=2)\n    assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider, recursion_limit=1)\n    assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None\n    assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:95",
      "kind": "block",
      "title": "Reject invalid trusted settings before provider dispatch",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block18",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n\n\ndef test_lower_limits(db):\n    provider = ScriptedProvider(\"exhaust\")\n    result = run(db, QUESTION, provider, attempt_limit=2)\n    assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider, recursion_limit=1)\n    assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None\n    assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"\n\n\n@pytest.mark.parametrize(\"options\", [{\"attempt_limit\": 4}, {\"attempt_limit\": 0}, {\"attempt_limit\": True},\n    {\"recursion_limit\": 17}, {\"recursion_limit\": 0}, {\"recursion_limit\": True},\n    {\"timeout\": 0}, {\"timeout\": 5.1}, {\"timeout\": float(\"nan\")}, {\"timeout\": True}])\ndef test_invalid_bounds(db, options):\n    provider = ScriptedProvider(\"clean\")\n    with pytest.raises(ValueError):\n        run(db, QUESTION, provider, **options)\n    assert provider.calls == 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:96",
      "kind": "block",
      "title": "Verify the independent dispatch counter directly",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block19",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n\n\ndef test_lower_limits(db):\n    provider = ScriptedProvider(\"exhaust\")\n    result = run(db, QUESTION, provider, attempt_limit=2)\n    assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider, recursion_limit=1)\n    assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None\n    assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"\n\n\n@pytest.mark.parametrize(\"options\", [{\"attempt_limit\": 4}, {\"attempt_limit\": 0}, {\"attempt_limit\": True},\n    {\"recursion_limit\": 17}, {\"recursion_limit\": 0}, {\"recursion_limit\": True},\n    {\"timeout\": 0}, {\"timeout\": 5.1}, {\"timeout\": float(\"nan\")}, {\"timeout\": True}])\ndef test_invalid_bounds(db, options):\n    provider = ScriptedProvider(\"clean\")\n    with pytest.raises(ValueError):\n        run(db, QUESTION, provider, **options)\n    assert provider.calls == 0\n\n\ndef test_independent_dispatch_limit():\n    provider = RecordingProvider([reply(GOOD)] * 4)\n    budget = Budget(provider, 3)\n    for _ in range(3):\n        budget.complete([])\n    with pytest.raises(RuntimeError):\n        budget.complete([])\n    assert len(provider.messages) == budget.calls == 3\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:97",
      "kind": "block",
      "title": "Verify redacted last safe preview when database repairs exhaust",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block20",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n\n\ndef test_lower_limits(db):\n    provider = ScriptedProvider(\"exhaust\")\n    result = run(db, QUESTION, provider, attempt_limit=2)\n    assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider, recursion_limit=1)\n    assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None\n    assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"\n\n\n@pytest.mark.parametrize(\"options\", [{\"attempt_limit\": 4}, {\"attempt_limit\": 0}, {\"attempt_limit\": True},\n    {\"recursion_limit\": 17}, {\"recursion_limit\": 0}, {\"recursion_limit\": True},\n    {\"timeout\": 0}, {\"timeout\": 5.1}, {\"timeout\": float(\"nan\")}, {\"timeout\": True}])\ndef test_invalid_bounds(db, options):\n    provider = ScriptedProvider(\"clean\")\n    with pytest.raises(ValueError):\n        run(db, QUESTION, provider, **options)\n    assert provider.calls == 0\n\n\ndef test_independent_dispatch_limit():\n    provider = RecordingProvider([reply(GOOD)] * 4)\n    budget = Budget(provider, 3)\n    for _ in range(3):\n        budget.complete([])\n    with pytest.raises(RuntimeError):\n        budget.complete([])\n    assert len(provider.messages) == budget.calls == 3\n\n\ndef test_last_safe_preview(db):\n    provider = ScriptedProvider(\"database_exhaust\")\n    result = run(db, QUESTION, provider)\n    assert result[\"last_safe_attempt\"] == 3 and result[\"last_feedback\"] == \"DATABASE\"\n    assert \"SUM(SUM\" in result[\"last_safe_sql\"] and \"private_alias\" not in result[\"last_safe_sql\"]\n    approved = validate_sql(\"SELECT Customer.Country AS private_marker FROM Customer WHERE Customer.Country = 'private_value'\", (\"Customer\",))\n    assert approved.allowed\n    assert \"private_marker\" not in safe_preview(approved) and \"private_value\" not in safe_preview(approved)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:98",
      "kind": "block",
      "title": "Verify nonrepairable database guards stop immediately",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block21",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n\n\ndef test_lower_limits(db):\n    provider = ScriptedProvider(\"exhaust\")\n    result = run(db, QUESTION, provider, attempt_limit=2)\n    assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider, recursion_limit=1)\n    assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None\n    assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"\n\n\n@pytest.mark.parametrize(\"options\", [{\"attempt_limit\": 4}, {\"attempt_limit\": 0}, {\"attempt_limit\": True},\n    {\"recursion_limit\": 17}, {\"recursion_limit\": 0}, {\"recursion_limit\": True},\n    {\"timeout\": 0}, {\"timeout\": 5.1}, {\"timeout\": float(\"nan\")}, {\"timeout\": True}])\ndef test_invalid_bounds(db, options):\n    provider = ScriptedProvider(\"clean\")\n    with pytest.raises(ValueError):\n        run(db, QUESTION, provider, **options)\n    assert provider.calls == 0\n\n\ndef test_independent_dispatch_limit():\n    provider = RecordingProvider([reply(GOOD)] * 4)\n    budget = Budget(provider, 3)\n    for _ in range(3):\n        budget.complete([])\n    with pytest.raises(RuntimeError):\n        budget.complete([])\n    assert len(provider.messages) == budget.calls == 3\n\n\ndef test_last_safe_preview(db):\n    provider = ScriptedProvider(\"database_exhaust\")\n    result = run(db, QUESTION, provider)\n    assert result[\"last_safe_attempt\"] == 3 and result[\"last_feedback\"] == \"DATABASE\"\n    assert \"SUM(SUM\" in result[\"last_safe_sql\"] and \"private_alias\" not in result[\"last_safe_sql\"]\n    approved = validate_sql(\"SELECT Customer.Country AS private_marker FROM Customer WHERE Customer.Country = 'private_value'\", (\"Customer\",))\n    assert approved.allowed\n    assert \"private_marker\" not in safe_preview(approved) and \"private_value\" not in safe_preview(approved)\n\n\ndef test_runtime_denial_is_terminal(db, monkeypatch):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: Execution(\"denied\", \"ACCESS\", \"private_db_error\", 0))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"failed\" and result[\"reason\"] == \"ACCESS\"\n    assert provider.calls == 1 and result[\"result\"] is None\n    assert \"private_db_error\" not in json.dumps(result)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:99",
      "kind": "block",
      "title": "Inspect the compiled graph's actual execution edge",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block22",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n\n\ndef test_lower_limits(db):\n    provider = ScriptedProvider(\"exhaust\")\n    result = run(db, QUESTION, provider, attempt_limit=2)\n    assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider, recursion_limit=1)\n    assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None\n    assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"\n\n\n@pytest.mark.parametrize(\"options\", [{\"attempt_limit\": 4}, {\"attempt_limit\": 0}, {\"attempt_limit\": True},\n    {\"recursion_limit\": 17}, {\"recursion_limit\": 0}, {\"recursion_limit\": True},\n    {\"timeout\": 0}, {\"timeout\": 5.1}, {\"timeout\": float(\"nan\")}, {\"timeout\": True}])\ndef test_invalid_bounds(db, options):\n    provider = ScriptedProvider(\"clean\")\n    with pytest.raises(ValueError):\n        run(db, QUESTION, provider, **options)\n    assert provider.calls == 0\n\n\ndef test_independent_dispatch_limit():\n    provider = RecordingProvider([reply(GOOD)] * 4)\n    budget = Budget(provider, 3)\n    for _ in range(3):\n        budget.complete([])\n    with pytest.raises(RuntimeError):\n        budget.complete([])\n    assert len(provider.messages) == budget.calls == 3\n\n\ndef test_last_safe_preview(db):\n    provider = ScriptedProvider(\"database_exhaust\")\n    result = run(db, QUESTION, provider)\n    assert result[\"last_safe_attempt\"] == 3 and result[\"last_feedback\"] == \"DATABASE\"\n    assert \"SUM(SUM\" in result[\"last_safe_sql\"] and \"private_alias\" not in result[\"last_safe_sql\"]\n    approved = validate_sql(\"SELECT Customer.Country AS private_marker FROM Customer WHERE Customer.Country = 'private_value'\", (\"Customer\",))\n    assert approved.allowed\n    assert \"private_marker\" not in safe_preview(approved) and \"private_value\" not in safe_preview(approved)\n\n\ndef test_runtime_denial_is_terminal(db, monkeypatch):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: Execution(\"denied\", \"ACCESS\", \"private_db_error\", 0))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"failed\" and result[\"reason\"] == \"ACCESS\"\n    assert provider.calls == 1 and result[\"result\"] is None\n    assert \"private_db_error\" not in json.dumps(result)\n\n\ndef test_compiled_graph(db):\n    graph = build_graph(nodes.Nodes(db, Budget(ScriptedProvider(\"clean\"), 3), None, 5.0))\n    assert [node for node, targets in EDGES.items() if \"execute\" in targets] == [\"validate\"]\n    assert {\"clarify\", \"select\", \"generate\", \"validate\", \"execute\", \"finish\"} <= set(graph.get_graph().nodes)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:100",
      "kind": "block",
      "title": "Report a provider exception without leaking raw text",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block23",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n\n\ndef test_lower_limits(db):\n    provider = ScriptedProvider(\"exhaust\")\n    result = run(db, QUESTION, provider, attempt_limit=2)\n    assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider, recursion_limit=1)\n    assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None\n    assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"\n\n\n@pytest.mark.parametrize(\"options\", [{\"attempt_limit\": 4}, {\"attempt_limit\": 0}, {\"attempt_limit\": True},\n    {\"recursion_limit\": 17}, {\"recursion_limit\": 0}, {\"recursion_limit\": True},\n    {\"timeout\": 0}, {\"timeout\": 5.1}, {\"timeout\": float(\"nan\")}, {\"timeout\": True}])\ndef test_invalid_bounds(db, options):\n    provider = ScriptedProvider(\"clean\")\n    with pytest.raises(ValueError):\n        run(db, QUESTION, provider, **options)\n    assert provider.calls == 0\n\n\ndef test_independent_dispatch_limit():\n    provider = RecordingProvider([reply(GOOD)] * 4)\n    budget = Budget(provider, 3)\n    for _ in range(3):\n        budget.complete([])\n    with pytest.raises(RuntimeError):\n        budget.complete([])\n    assert len(provider.messages) == budget.calls == 3\n\n\ndef test_last_safe_preview(db):\n    provider = ScriptedProvider(\"database_exhaust\")\n    result = run(db, QUESTION, provider)\n    assert result[\"last_safe_attempt\"] == 3 and result[\"last_feedback\"] == \"DATABASE\"\n    assert \"SUM(SUM\" in result[\"last_safe_sql\"] and \"private_alias\" not in result[\"last_safe_sql\"]\n    approved = validate_sql(\"SELECT Customer.Country AS private_marker FROM Customer WHERE Customer.Country = 'private_value'\", (\"Customer\",))\n    assert approved.allowed\n    assert \"private_marker\" not in safe_preview(approved) and \"private_value\" not in safe_preview(approved)\n\n\ndef test_runtime_denial_is_terminal(db, monkeypatch):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: Execution(\"denied\", \"ACCESS\", \"private_db_error\", 0))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"failed\" and result[\"reason\"] == \"ACCESS\"\n    assert provider.calls == 1 and result[\"result\"] is None\n    assert \"private_db_error\" not in json.dumps(result)\n\n\ndef test_compiled_graph(db):\n    graph = build_graph(nodes.Nodes(db, Budget(ScriptedProvider(\"clean\"), 3), None, 5.0))\n    assert [node for node, targets in EDGES.items() if \"execute\" in targets] == [\"validate\"]\n    assert {\"clarify\", \"select\", \"generate\", \"validate\", \"execute\", \"finish\"} <= set(graph.get_graph().nodes)\n\n\ndef test_provider_failure(db):\n    class Broken:\n        def complete(self, messages):\n            raise RuntimeError(\"private_provider_error\")\n    result = run(db, QUESTION, Broken())\n    assert (result[\"status\"], result[\"reason\"], result[\"attempts\"]) == (\"failed\", \"provider_error\", 1)\n    assert \"private_provider_error\" not in json.dumps(result) and result[\"result\"] is None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:101",
      "kind": "block",
      "title": "Repair an actual interrupted expensive query",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block24",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n\n\ndef test_lower_limits(db):\n    provider = ScriptedProvider(\"exhaust\")\n    result = run(db, QUESTION, provider, attempt_limit=2)\n    assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider, recursion_limit=1)\n    assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None\n    assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"\n\n\n@pytest.mark.parametrize(\"options\", [{\"attempt_limit\": 4}, {\"attempt_limit\": 0}, {\"attempt_limit\": True},\n    {\"recursion_limit\": 17}, {\"recursion_limit\": 0}, {\"recursion_limit\": True},\n    {\"timeout\": 0}, {\"timeout\": 5.1}, {\"timeout\": float(\"nan\")}, {\"timeout\": True}])\ndef test_invalid_bounds(db, options):\n    provider = ScriptedProvider(\"clean\")\n    with pytest.raises(ValueError):\n        run(db, QUESTION, provider, **options)\n    assert provider.calls == 0\n\n\ndef test_independent_dispatch_limit():\n    provider = RecordingProvider([reply(GOOD)] * 4)\n    budget = Budget(provider, 3)\n    for _ in range(3):\n        budget.complete([])\n    with pytest.raises(RuntimeError):\n        budget.complete([])\n    assert len(provider.messages) == budget.calls == 3\n\n\ndef test_last_safe_preview(db):\n    provider = ScriptedProvider(\"database_exhaust\")\n    result = run(db, QUESTION, provider)\n    assert result[\"last_safe_attempt\"] == 3 and result[\"last_feedback\"] == \"DATABASE\"\n    assert \"SUM(SUM\" in result[\"last_safe_sql\"] and \"private_alias\" not in result[\"last_safe_sql\"]\n    approved = validate_sql(\"SELECT Customer.Country AS private_marker FROM Customer WHERE Customer.Country = 'private_value'\", (\"Customer\",))\n    assert approved.allowed\n    assert \"private_marker\" not in safe_preview(approved) and \"private_value\" not in safe_preview(approved)\n\n\ndef test_runtime_denial_is_terminal(db, monkeypatch):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: Execution(\"denied\", \"ACCESS\", \"private_db_error\", 0))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"failed\" and result[\"reason\"] == \"ACCESS\"\n    assert provider.calls == 1 and result[\"result\"] is None\n    assert \"private_db_error\" not in json.dumps(result)\n\n\ndef test_compiled_graph(db):\n    graph = build_graph(nodes.Nodes(db, Budget(ScriptedProvider(\"clean\"), 3), None, 5.0))\n    assert [node for node, targets in EDGES.items() if \"execute\" in targets] == [\"validate\"]\n    assert {\"clarify\", \"select\", \"generate\", \"validate\", \"execute\", \"finish\"} <= set(graph.get_graph().nodes)\n\n\ndef test_provider_failure(db):\n    class Broken:\n        def complete(self, messages):\n            raise RuntimeError(\"private_provider_error\")\n    result = run(db, QUESTION, Broken())\n    assert (result[\"status\"], result[\"reason\"], result[\"attempts\"]) == (\"failed\", \"provider_error\", 1)\n    assert \"private_provider_error\" not in json.dumps(result) and result[\"result\"] is None\n\n\ndef test_actual_timeout_repair(db):\n    heavy = \"SELECT COUNT(a.TrackId) FROM Track a JOIN Track b ON a.TrackId >= b.TrackId JOIN Track c ON c.TrackId >= b.TrackId\"\n    provider = RecordingProvider([reply(heavy), reply(CASES[\"Q02\"][1])])\n    result = run(db, CASES[\"Q02\"][0], provider, timeout=0.2)\n    assert result[\"status\"] == \"ok\" and result[\"result\"][\"rows\"] == ((3503,),)\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"execute\"] == [\"TIMEOUT\", \"OK\"]\n    assert json.loads(provider.messages[1][-1][\"content\"])[\"repair\"][\"code\"] == \"TIMEOUT\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:102",
      "kind": "block",
      "title": "Retain an earlier safe preview during subsequent rejected drafts",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block25",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n\n\ndef test_lower_limits(db):\n    provider = ScriptedProvider(\"exhaust\")\n    result = run(db, QUESTION, provider, attempt_limit=2)\n    assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider, recursion_limit=1)\n    assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None\n    assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"\n\n\n@pytest.mark.parametrize(\"options\", [{\"attempt_limit\": 4}, {\"attempt_limit\": 0}, {\"attempt_limit\": True},\n    {\"recursion_limit\": 17}, {\"recursion_limit\": 0}, {\"recursion_limit\": True},\n    {\"timeout\": 0}, {\"timeout\": 5.1}, {\"timeout\": float(\"nan\")}, {\"timeout\": True}])\ndef test_invalid_bounds(db, options):\n    provider = ScriptedProvider(\"clean\")\n    with pytest.raises(ValueError):\n        run(db, QUESTION, provider, **options)\n    assert provider.calls == 0\n\n\ndef test_independent_dispatch_limit():\n    provider = RecordingProvider([reply(GOOD)] * 4)\n    budget = Budget(provider, 3)\n    for _ in range(3):\n        budget.complete([])\n    with pytest.raises(RuntimeError):\n        budget.complete([])\n    assert len(provider.messages) == budget.calls == 3\n\n\ndef test_last_safe_preview(db):\n    provider = ScriptedProvider(\"database_exhaust\")\n    result = run(db, QUESTION, provider)\n    assert result[\"last_safe_attempt\"] == 3 and result[\"last_feedback\"] == \"DATABASE\"\n    assert \"SUM(SUM\" in result[\"last_safe_sql\"] and \"private_alias\" not in result[\"last_safe_sql\"]\n    approved = validate_sql(\"SELECT Customer.Country AS private_marker FROM Customer WHERE Customer.Country = 'private_value'\", (\"Customer\",))\n    assert approved.allowed\n    assert \"private_marker\" not in safe_preview(approved) and \"private_value\" not in safe_preview(approved)\n\n\ndef test_runtime_denial_is_terminal(db, monkeypatch):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: Execution(\"denied\", \"ACCESS\", \"private_db_error\", 0))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"failed\" and result[\"reason\"] == \"ACCESS\"\n    assert provider.calls == 1 and result[\"result\"] is None\n    assert \"private_db_error\" not in json.dumps(result)\n\n\ndef test_compiled_graph(db):\n    graph = build_graph(nodes.Nodes(db, Budget(ScriptedProvider(\"clean\"), 3), None, 5.0))\n    assert [node for node, targets in EDGES.items() if \"execute\" in targets] == [\"validate\"]\n    assert {\"clarify\", \"select\", \"generate\", \"validate\", \"execute\", \"finish\"} <= set(graph.get_graph().nodes)\n\n\ndef test_provider_failure(db):\n    class Broken:\n        def complete(self, messages):\n            raise RuntimeError(\"private_provider_error\")\n    result = run(db, QUESTION, Broken())\n    assert (result[\"status\"], result[\"reason\"], result[\"attempts\"]) == (\"failed\", \"provider_error\", 1)\n    assert \"private_provider_error\" not in json.dumps(result) and result[\"result\"] is None\n\n\ndef test_actual_timeout_repair(db):\n    heavy = \"SELECT COUNT(a.TrackId) FROM Track a JOIN Track b ON a.TrackId >= b.TrackId JOIN Track c ON c.TrackId >= b.TrackId\"\n    provider = RecordingProvider([reply(heavy), reply(CASES[\"Q02\"][1])])\n    result = run(db, CASES[\"Q02\"][0], provider, timeout=0.2)\n    assert result[\"status\"] == \"ok\" and result[\"result\"][\"rows\"] == ((3503,),)\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"execute\"] == [\"TIMEOUT\", \"OK\"]\n    assert json.loads(provider.messages[1][-1][\"content\"])[\"repair\"][\"code\"] == \"TIMEOUT\"\n\n\ndef test_last_safe_retained_across_denials(db):\n    provider = RecordingProvider([reply(BAD_AGGREGATE), reply(INVENTED), reply(INVENTED)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"failed\" and result[\"last_safe_attempt\"] == 1\n    assert result[\"last_feedback\"] == \"COLUMN\" and \"SUM(SUM\" in result[\"last_safe_sql\"]\n    assert result[\"result\"] is None and \"InventedColumn\" not in json.dumps(result)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:103",
      "kind": "block",
      "title": "Run all earlier generator fixtures through the graph",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block26",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n\n\ndef test_lower_limits(db):\n    provider = ScriptedProvider(\"exhaust\")\n    result = run(db, QUESTION, provider, attempt_limit=2)\n    assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider, recursion_limit=1)\n    assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None\n    assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"\n\n\n@pytest.mark.parametrize(\"options\", [{\"attempt_limit\": 4}, {\"attempt_limit\": 0}, {\"attempt_limit\": True},\n    {\"recursion_limit\": 17}, {\"recursion_limit\": 0}, {\"recursion_limit\": True},\n    {\"timeout\": 0}, {\"timeout\": 5.1}, {\"timeout\": float(\"nan\")}, {\"timeout\": True}])\ndef test_invalid_bounds(db, options):\n    provider = ScriptedProvider(\"clean\")\n    with pytest.raises(ValueError):\n        run(db, QUESTION, provider, **options)\n    assert provider.calls == 0\n\n\ndef test_independent_dispatch_limit():\n    provider = RecordingProvider([reply(GOOD)] * 4)\n    budget = Budget(provider, 3)\n    for _ in range(3):\n        budget.complete([])\n    with pytest.raises(RuntimeError):\n        budget.complete([])\n    assert len(provider.messages) == budget.calls == 3\n\n\ndef test_last_safe_preview(db):\n    provider = ScriptedProvider(\"database_exhaust\")\n    result = run(db, QUESTION, provider)\n    assert result[\"last_safe_attempt\"] == 3 and result[\"last_feedback\"] == \"DATABASE\"\n    assert \"SUM(SUM\" in result[\"last_safe_sql\"] and \"private_alias\" not in result[\"last_safe_sql\"]\n    approved = validate_sql(\"SELECT Customer.Country AS private_marker FROM Customer WHERE Customer.Country = 'private_value'\", (\"Customer\",))\n    assert approved.allowed\n    assert \"private_marker\" not in safe_preview(approved) and \"private_value\" not in safe_preview(approved)\n\n\ndef test_runtime_denial_is_terminal(db, monkeypatch):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: Execution(\"denied\", \"ACCESS\", \"private_db_error\", 0))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"failed\" and result[\"reason\"] == \"ACCESS\"\n    assert provider.calls == 1 and result[\"result\"] is None\n    assert \"private_db_error\" not in json.dumps(result)\n\n\ndef test_compiled_graph(db):\n    graph = build_graph(nodes.Nodes(db, Budget(ScriptedProvider(\"clean\"), 3), None, 5.0))\n    assert [node for node, targets in EDGES.items() if \"execute\" in targets] == [\"validate\"]\n    assert {\"clarify\", \"select\", \"generate\", \"validate\", \"execute\", \"finish\"} <= set(graph.get_graph().nodes)\n\n\ndef test_provider_failure(db):\n    class Broken:\n        def complete(self, messages):\n            raise RuntimeError(\"private_provider_error\")\n    result = run(db, QUESTION, Broken())\n    assert (result[\"status\"], result[\"reason\"], result[\"attempts\"]) == (\"failed\", \"provider_error\", 1)\n    assert \"private_provider_error\" not in json.dumps(result) and result[\"result\"] is None\n\n\ndef test_actual_timeout_repair(db):\n    heavy = \"SELECT COUNT(a.TrackId) FROM Track a JOIN Track b ON a.TrackId >= b.TrackId JOIN Track c ON c.TrackId >= b.TrackId\"\n    provider = RecordingProvider([reply(heavy), reply(CASES[\"Q02\"][1])])\n    result = run(db, CASES[\"Q02\"][0], provider, timeout=0.2)\n    assert result[\"status\"] == \"ok\" and result[\"result\"][\"rows\"] == ((3503,),)\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"execute\"] == [\"TIMEOUT\", \"OK\"]\n    assert json.loads(provider.messages[1][-1][\"content\"])[\"repair\"][\"code\"] == \"TIMEOUT\"\n\n\ndef test_last_safe_retained_across_denials(db):\n    provider = RecordingProvider([reply(BAD_AGGREGATE), reply(INVENTED), reply(INVENTED)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"failed\" and result[\"last_safe_attempt\"] == 1\n    assert result[\"last_feedback\"] == \"COLUMN\" and \"SUM(SUM\" in result[\"last_safe_sql\"]\n    assert result[\"result\"] is None and \"InventedColumn\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"key\", sorted(CASES))\ndef test_previous_generator(db, key):\n    question = CASES[key][0]\n    result = run(db, question, FixtureClient())\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 1\n    assert 0 < result[\"result\"][\"row_count\"] <= 200\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:104",
      "kind": "block",
      "title": "Run each offered clarification option through the guarded graph",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block27",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import json\nfrom copy import deepcopy\nimport pytest\nfrom chinook_gold.database import initialize\nfrom prompt_controls.provider import Reply\nfrom sql_correction import nodes\nfrom sql_correction.budget import Budget\nfrom sql_correction.feedback import safe_preview\nfrom sql_correction.fixture import GOOD, INVENTED, BAD_AGGREGATE, SCRIPTS, ScriptedProvider\nfrom sql_correction.graph import run, build_graph, EDGES\nfrom sql_executor.contract import Execution\nfrom sql_validator.validator import validate_sql\n\n\nQUESTION = \"How many registered customers?\"\nBEST = \"Who are our best customers?\"\n\n\nfrom sql_draft.fixtures import CASES, FixtureClient\nfrom sql_clarify.rules import RULES\nfrom sql_clarify.fixture import ResolvedFixture\n\n\n@pytest.fixture(scope=\"module\")\ndef db(tmp_path_factory):\n    path = tmp_path_factory.mktemp(\"chinook\") / \"chinook.db\"\n    initialize(path)\n    before = path.read_bytes()\n    yield path\n    assert path.read_bytes() == before\n\n\n@pytest.mark.parametrize(\"case,status,attempts,executions\", [\n    (\"clean\", \"ok\", 1, 1), (\"column_repair\", \"ok\", 2, 1),\n    (\"database_repair\", \"ok\", 2, 2), (\"last_allowed\", \"ok\", 3, 2),\n    (\"exhaust\", \"failed\", 3, 0), (\"unsafe\", \"failed\", 3, 0),\n    (\"database_exhaust\", \"failed\", 3, 3),\n])\ndef test_real_scenario(db, monkeypatch, case, status, attempts, executions):\n    seen = []\n    execute = nodes.execute_validated\n    def observe(path, approval, selected, **opts):\n        assert approval.allowed and selected == (\"Customer\",)\n        assert validate_sql(approval.sql, selected) == approval\n        seen.append(approval)\n        return execute(path, approval, selected, **opts)\n    monkeypatch.setattr(nodes, \"execute_validated\", observe)\n    provider = ScriptedProvider(case)\n    result = run(db, QUESTION, provider)\n    assert (result[\"status\"], result[\"attempts\"], provider.calls, len(seen)) == (status, attempts, attempts, executions)\n    if status == \"ok\":\n        assert result[\"result\"][\"rows\"] == ((59,),)\n    else:\n        assert result[\"reason\"] == \"attempts_exhausted\" and result[\"result\"] is None\n    trace = result[\"trace\"]\n    for index, event in enumerate(trace):\n        if event[\"node\"] == \"execute\":\n            assert trace[index-1][\"node\"] == \"validate\" and trace[index-1][\"outcome\"] == \"OK\"\n    assert trace[-1][\"node\"] == \"finish\"\n    assert (result[\"last_safe_sql\"] is not None) == bool(executions)\n    assert \"InventedColumn\" not in json.dumps(result) and \"Customer.Email\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"q,status\", [(BEST, \"clarification\"), (\"Recent invoice activity?\", \"clarification\"),\n    (\"What is the weather?\", \"clarification\"), (\"Show customer email\", \"failed\")])\ndef test_pending_never_executes(db, monkeypatch, q, status):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: pytest.fail(\"pending executed\"))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, q, provider)\n    assert result[\"status\"] == status and result[\"attempts\"] == provider.calls == 0\n    assert result[\"last_safe_sql\"] is None and result[\"result\"] is None\n\n\ndef test_explicit_choice(db):\n    provider = ScriptedProvider(\"resolved\")\n    pending = run(db, BEST, provider, choice=\"bad-option\")\n    assert pending[\"status\"] == \"clarification\" and provider.calls == 0\n    result = run(db, BEST, provider, choice=\"top_invoices\")\n    assert result[\"status\"] == \"ok\" and provider.calls == result[\"attempts\"] == 1\n    assert result[\"selected_tables\"] == [\"Invoice\"]\n    assert result[\"result\"][\"row_count\"] == 5\n\n\nclass RecordingProvider:\n    mode = \"TEST_FIXTURE\"\n    def __init__(self, replies):\n        self.replies = iter(replies)\n        self.messages = []\n    def complete(self, messages):\n        self.messages.append(deepcopy(messages))\n        return Reply(next(self.replies), None)\n\n\ndef reply(sql, clarification=False):\n    return json.dumps(dict(sql=sql, reasoning=\"private_reason\", needs_clarification=clarification,\n                           clarifying_question=\"private_question\" if clarification else None))\n\n\ndef test_fixed_feedback_preserves_context(db):\n    provider = RecordingProvider([reply(INVENTED), reply(BAD_AGGREGATE), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    data = [json.loads(messages[-1][\"content\"]) for messages in provider.messages]\n    assert result[\"status\"] == \"ok\" and len(data) == 3\n    assert [entry.get(\"repair\", {}).get(\"code\") for entry in data] == [None, \"COLUMN\", \"DATABASE\"]\n    assert all({k: v for k, v in entry.items() if k != \"repair\"} == data[0] for entry in data)\n    combined = json.dumps([provider.messages, result])\n    for forbidden in (\"InventedColumn\", \"private_alias\", \"private_reason\", \"misuse of aggregate\"):\n        assert forbidden not in combined\n    assert all(event[\"attempts\"] <= 3 for event in result[\"trace\"])\n\n\ndef test_malformed_and_mutation_repair(db):\n    provider = RecordingProvider([\"not json\", reply(\"DELETE FROM Customer\"), reply(GOOD)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 3\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"generate\"] == [\"DRAFT_INVALID\", \"DRAFT_INVALID\", \"draft\"]\n    assert len([t for t in result[\"trace\"] if t[\"node\"] == \"execute\"]) == 1\n\n\ndef test_model_clarification_during_retry(db):\n    provider = RecordingProvider([reply(INVENTED), reply(None, True)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"clarification\" and result[\"attempts\"] == 2\n    assert result[\"reason\"] == \"model_clarification\" and result[\"result\"] is None\n    assert not any(t[\"node\"] == \"execute\" for t in result[\"trace\"])\n    assert \"private_question\" not in json.dumps(result)\n\n\ndef test_lower_limits(db):\n    provider = ScriptedProvider(\"exhaust\")\n    result = run(db, QUESTION, provider, attempt_limit=2)\n    assert result[\"reason\"] == \"attempts_exhausted\" and provider.calls == result[\"attempts\"] == 2\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider, recursion_limit=1)\n    assert result[\"reason\"] == \"recursion_limit\" and result[\"result\"] is None\n    assert result[\"attempts\"] == provider.calls == 0 and result[\"trace\"][-1][\"node\"] == \"guard\"\n\n\n@pytest.mark.parametrize(\"options\", [{\"attempt_limit\": 4}, {\"attempt_limit\": 0}, {\"attempt_limit\": True},\n    {\"recursion_limit\": 17}, {\"recursion_limit\": 0}, {\"recursion_limit\": True},\n    {\"timeout\": 0}, {\"timeout\": 5.1}, {\"timeout\": float(\"nan\")}, {\"timeout\": True}])\ndef test_invalid_bounds(db, options):\n    provider = ScriptedProvider(\"clean\")\n    with pytest.raises(ValueError):\n        run(db, QUESTION, provider, **options)\n    assert provider.calls == 0\n\n\ndef test_independent_dispatch_limit():\n    provider = RecordingProvider([reply(GOOD)] * 4)\n    budget = Budget(provider, 3)\n    for _ in range(3):\n        budget.complete([])\n    with pytest.raises(RuntimeError):\n        budget.complete([])\n    assert len(provider.messages) == budget.calls == 3\n\n\ndef test_last_safe_preview(db):\n    provider = ScriptedProvider(\"database_exhaust\")\n    result = run(db, QUESTION, provider)\n    assert result[\"last_safe_attempt\"] == 3 and result[\"last_feedback\"] == \"DATABASE\"\n    assert \"SUM(SUM\" in result[\"last_safe_sql\"] and \"private_alias\" not in result[\"last_safe_sql\"]\n    approved = validate_sql(\"SELECT Customer.Country AS private_marker FROM Customer WHERE Customer.Country = 'private_value'\", (\"Customer\",))\n    assert approved.allowed\n    assert \"private_marker\" not in safe_preview(approved) and \"private_value\" not in safe_preview(approved)\n\n\ndef test_runtime_denial_is_terminal(db, monkeypatch):\n    monkeypatch.setattr(nodes, \"execute_validated\", lambda *a, **k: Execution(\"denied\", \"ACCESS\", \"private_db_error\", 0))\n    provider = ScriptedProvider(\"clean\")\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"failed\" and result[\"reason\"] == \"ACCESS\"\n    assert provider.calls == 1 and result[\"result\"] is None\n    assert \"private_db_error\" not in json.dumps(result)\n\n\ndef test_compiled_graph(db):\n    graph = build_graph(nodes.Nodes(db, Budget(ScriptedProvider(\"clean\"), 3), None, 5.0))\n    assert [node for node, targets in EDGES.items() if \"execute\" in targets] == [\"validate\"]\n    assert {\"clarify\", \"select\", \"generate\", \"validate\", \"execute\", \"finish\"} <= set(graph.get_graph().nodes)\n\n\ndef test_provider_failure(db):\n    class Broken:\n        def complete(self, messages):\n            raise RuntimeError(\"private_provider_error\")\n    result = run(db, QUESTION, Broken())\n    assert (result[\"status\"], result[\"reason\"], result[\"attempts\"]) == (\"failed\", \"provider_error\", 1)\n    assert \"private_provider_error\" not in json.dumps(result) and result[\"result\"] is None\n\n\ndef test_actual_timeout_repair(db):\n    heavy = \"SELECT COUNT(a.TrackId) FROM Track a JOIN Track b ON a.TrackId >= b.TrackId JOIN Track c ON c.TrackId >= b.TrackId\"\n    provider = RecordingProvider([reply(heavy), reply(CASES[\"Q02\"][1])])\n    result = run(db, CASES[\"Q02\"][0], provider, timeout=0.2)\n    assert result[\"status\"] == \"ok\" and result[\"result\"][\"rows\"] == ((3503,),)\n    assert [t[\"outcome\"] for t in result[\"trace\"] if t[\"node\"] == \"execute\"] == [\"TIMEOUT\", \"OK\"]\n    assert json.loads(provider.messages[1][-1][\"content\"])[\"repair\"][\"code\"] == \"TIMEOUT\"\n\n\ndef test_last_safe_retained_across_denials(db):\n    provider = RecordingProvider([reply(BAD_AGGREGATE), reply(INVENTED), reply(INVENTED)])\n    result = run(db, QUESTION, provider)\n    assert result[\"status\"] == \"failed\" and result[\"last_safe_attempt\"] == 1\n    assert result[\"last_feedback\"] == \"COLUMN\" and \"SUM(SUM\" in result[\"last_safe_sql\"]\n    assert result[\"result\"] is None and \"InventedColumn\" not in json.dumps(result)\n\n\n@pytest.mark.parametrize(\"key\", sorted(CASES))\ndef test_previous_generator(db, key):\n    question = CASES[key][0]\n    result = run(db, question, FixtureClient())\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 1\n    assert 0 < result[\"result\"][\"row_count\"] <= 200\n\n\n@pytest.mark.parametrize(\"rule,option\", [(r, o) for r in RULES for o in r.options])\ndef test_previous_clarification(db, rule, option):\n    result = run(db, rule.examples[0], ResolvedFixture(), choice=option.id)\n    assert result[\"status\"] == \"ok\" and result[\"attempts\"] == 1\n    assert result[\"trace\"][0][\"outcome\"] == \"resolved\"\n    assert 0 < result[\"result\"][\"row_count\"] <= 200\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:105",
      "kind": "setup",
      "title": "Inspect the completed project directory",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify real graph paths",
      "snapshot": null,
      "command": "ls",
      "output": "Expected: pyproject.toml  src  tests  uv.lock (after locking)."
    },
    {
      "id": "step:106",
      "kind": "setup",
      "title": "Inspect the pinned project configuration",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify real graph paths",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"sql-correction\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langgraph==0.6.11\", \"sql-executor==0.1.0\", \"sql-validator==0.1.0\",\n    \"chinook-gold==0.1.0\", \"sql-clarify==0.1.0\", \"sql-draft==0.1.0\", \"schema-link==0.1.0\",\n]\n\n[tool.uv.sources]\nsql-executor = { path = \"../../ai-d04-m08-read-only-sql-executor-with-timeout/project\" }\nsql-validator = { path = \"../../ai-d04-m07-sql-ast-and-data-access-validator/project\" }\nsql-clarify = { path = \"../../ai-d04-m06-ambiguous-question-clarification/project\" }\nsql-draft = { path = \"../../ai-d04-m05-text-to-sql-generator/project\" }\nschema-link = { path = \"../../ai-d04-m04-schema-linking/project\" }\nbusiness-glossary = { path = \"../../ai-d04-m03-business-glossary/project\" }\nchinook-gold = { path = \"../../ai-d04-m02-chinook-gold-dataset/project\" }\nstore-sql = { path = \"../../ai-d04-m01-sql-query-fundamentals/project\" }\nstructured-output-generator = { path = \"../../ai-d01-m02-structured-output-generator/project\" }\nprompt-controls = { path = \"../../ai-d01-m26-model-messages-and-prompts/project\" }\n\n[project.scripts]\nsql-correction = \"sql_correction.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]"
    },
    {
      "id": "step:107",
      "kind": "setup",
      "title": "Find actual source and test files",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify real graph paths",
      "snapshot": null,
      "command": "find src tests -type f -name '*.py' | sort",
      "output": "Expected:\nsrc/sql_correction/__init__.py\nsrc/sql_correction/budget.py\nsrc/sql_correction/cli.py\nsrc/sql_correction/feedback.py\nsrc/sql_correction/fixture.py\nsrc/sql_correction/graph.py\nsrc/sql_correction/nodes.py\nsrc/sql_correction/state.py\ntests/test_graph.py"
    },
    {
      "id": "step:108",
      "kind": "setup",
      "title": "Generate a reproducible dependency lockfile",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify real graph paths",
      "snapshot": null,
      "command": "uv lock --python 3.12",
      "output": "Verified: uv.lock generated for LangGraph 0.6.11 and actual prior packages."
    },
    {
      "id": "step:109",
      "kind": "setup",
      "title": "Install the real locked implementation",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify real graph paths",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Verified: LangGraph 0.6.11, sql-correction and actual upstream local packages installed."
    },
    {
      "id": "step:110",
      "kind": "setup",
      "title": "Initialize the actual Chinook database",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify real graph paths",
      "snapshot": null,
      "command": "uv run --locked chinook-gold init chinook.db",
      "output": "Verified stdout:\n{\"created\": true, \"tables\": 11}\nExit 0."
    },
    {
      "id": "step:111",
      "kind": "command",
      "title": "Execute a correct first draft",
      "path": "src/sql_correction/cli.py",
      "blockId": "src/sql_correction/cli.py#block4",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--choice\")\n    mode = parser.add_mutually_exclusive_group()\n    mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--attempt-limit\", type=int, default=3)\n    parser.add_argument(\"--recursion-limit\", type=int, default=16)\n    parser.add_argument(\"--timeout\", type=float, default=5.0)\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ScriptedProvider(args.case)\n    try:\n        report = run(args.database, args.question, provider, choice=args.choice,\n                     attempt_limit=args.attempt_limit, recursion_limit=args.recursion_limit, timeout=args.timeout)\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps({\"mode\": provider.mode, **report}, indent=2, allow_nan=False))\n    return {\"ok\": 0, \"clarification\": 2, \"failed\": 1}[report[\"status\"]]\n",
      "command": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case clean",
      "output": "Verified stdout (timing varies):\n{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"ok\",\n  \"reason\": \"executed\",\n  \"attempts\": 1,\n  \"selected_tables\": [\n    \"Customer\"\n  ],\n  \"clarification\": null,\n  \"last_feedback\": null,\n  \"last_safe_sql\": \"SELECT COUNT(DISTINCT \\\"customer\\\".\\\"customerid\\\") AS \\\"alias_1\\\" FROM \\\"customer\\\" LIMIT ?\",\n  \"last_safe_attempt\": 1,\n  \"result\": {\n    \"status\": \"ok\",\n    \"code\": \"OK\",\n    \"message\": \"Query completed.\",\n    \"elapsed_ms\": 2.31,\n    \"columns\": [\n      \"customer_count\"\n    ],\n    \"rows\": [\n      [\n        59\n      ]\n    ],\n    \"row_count\": 1\n  },\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"clear\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"select\",\n      \"outcome\": \"linked\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"OK\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"ok\",\n      \"attempts\": 1\n    }\n  ]\n}\nExit 0."
    },
    {
      "id": "step:112",
      "kind": "command",
      "title": "Repair an invented column through validation",
      "path": "src/sql_correction/cli.py",
      "blockId": "src/sql_correction/cli.py#block4",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--choice\")\n    mode = parser.add_mutually_exclusive_group()\n    mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--attempt-limit\", type=int, default=3)\n    parser.add_argument(\"--recursion-limit\", type=int, default=16)\n    parser.add_argument(\"--timeout\", type=float, default=5.0)\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ScriptedProvider(args.case)\n    try:\n        report = run(args.database, args.question, provider, choice=args.choice,\n                     attempt_limit=args.attempt_limit, recursion_limit=args.recursion_limit, timeout=args.timeout)\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps({\"mode\": provider.mode, **report}, indent=2, allow_nan=False))\n    return {\"ok\": 0, \"clarification\": 2, \"failed\": 1}[report[\"status\"]]\n",
      "command": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case column_repair",
      "output": "Verified stdout (timing varies):\n{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"ok\",\n  \"reason\": \"executed\",\n  \"attempts\": 2,\n  \"selected_tables\": [\n    \"Customer\"\n  ],\n  \"clarification\": null,\n  \"last_feedback\": null,\n  \"last_safe_sql\": \"SELECT COUNT(DISTINCT \\\"customer\\\".\\\"customerid\\\") AS \\\"alias_1\\\" FROM \\\"customer\\\" LIMIT ?\",\n  \"last_safe_attempt\": 2,\n  \"result\": {\n    \"status\": \"ok\",\n    \"code\": \"OK\",\n    \"message\": \"Query completed.\",\n    \"elapsed_ms\": 2.866,\n    \"columns\": [\n      \"customer_count\"\n    ],\n    \"rows\": [\n      [\n        59\n      ]\n    ],\n    \"row_count\": 1\n  },\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"clear\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"select\",\n      \"outcome\": \"linked\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"COLUMN\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"OK\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"ok\",\n      \"attempts\": 2\n    }\n  ]\n}\nExit 0."
    },
    {
      "id": "step:113",
      "kind": "command",
      "title": "Repair a real SQLite execution error",
      "path": "src/sql_correction/cli.py",
      "blockId": "src/sql_correction/cli.py#block4",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--choice\")\n    mode = parser.add_mutually_exclusive_group()\n    mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--attempt-limit\", type=int, default=3)\n    parser.add_argument(\"--recursion-limit\", type=int, default=16)\n    parser.add_argument(\"--timeout\", type=float, default=5.0)\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ScriptedProvider(args.case)\n    try:\n        report = run(args.database, args.question, provider, choice=args.choice,\n                     attempt_limit=args.attempt_limit, recursion_limit=args.recursion_limit, timeout=args.timeout)\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps({\"mode\": provider.mode, **report}, indent=2, allow_nan=False))\n    return {\"ok\": 0, \"clarification\": 2, \"failed\": 1}[report[\"status\"]]\n",
      "command": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case database_repair",
      "output": "Verified stdout (timing varies):\n{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"ok\",\n  \"reason\": \"executed\",\n  \"attempts\": 2,\n  \"selected_tables\": [\n    \"Customer\"\n  ],\n  \"clarification\": null,\n  \"last_feedback\": null,\n  \"last_safe_sql\": \"SELECT COUNT(DISTINCT \\\"customer\\\".\\\"customerid\\\") AS \\\"alias_1\\\" FROM \\\"customer\\\" LIMIT ?\",\n  \"last_safe_attempt\": 2,\n  \"result\": {\n    \"status\": \"ok\",\n    \"code\": \"OK\",\n    \"message\": \"Query completed.\",\n    \"elapsed_ms\": 2.005,\n    \"columns\": [\n      \"customer_count\"\n    ],\n    \"rows\": [\n      [\n        59\n      ]\n    ],\n    \"row_count\": 1\n  },\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"clear\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"select\",\n      \"outcome\": \"linked\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"DATABASE\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"OK\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"ok\",\n      \"attempts\": 2\n    }\n  ]\n}\nExit 0."
    },
    {
      "id": "step:114",
      "kind": "command",
      "title": "Succeed on the final allowed attempt",
      "path": "src/sql_correction/cli.py",
      "blockId": "src/sql_correction/cli.py#block4",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--choice\")\n    mode = parser.add_mutually_exclusive_group()\n    mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--attempt-limit\", type=int, default=3)\n    parser.add_argument(\"--recursion-limit\", type=int, default=16)\n    parser.add_argument(\"--timeout\", type=float, default=5.0)\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ScriptedProvider(args.case)\n    try:\n        report = run(args.database, args.question, provider, choice=args.choice,\n                     attempt_limit=args.attempt_limit, recursion_limit=args.recursion_limit, timeout=args.timeout)\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps({\"mode\": provider.mode, **report}, indent=2, allow_nan=False))\n    return {\"ok\": 0, \"clarification\": 2, \"failed\": 1}[report[\"status\"]]\n",
      "command": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case last_allowed",
      "output": "Verified stdout (timing varies):\n{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"ok\",\n  \"reason\": \"executed\",\n  \"attempts\": 3,\n  \"selected_tables\": [\n    \"Customer\"\n  ],\n  \"clarification\": null,\n  \"last_feedback\": null,\n  \"last_safe_sql\": \"SELECT COUNT(DISTINCT \\\"customer\\\".\\\"customerid\\\") AS \\\"alias_1\\\" FROM \\\"customer\\\" LIMIT ?\",\n  \"last_safe_attempt\": 3,\n  \"result\": {\n    \"status\": \"ok\",\n    \"code\": \"OK\",\n    \"message\": \"Query completed.\",\n    \"elapsed_ms\": 1.882,\n    \"columns\": [\n      \"customer_count\"\n    ],\n    \"rows\": [\n      [\n        59\n      ]\n    ],\n    \"row_count\": 1\n  },\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"clear\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"select\",\n      \"outcome\": \"linked\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"COLUMN\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"DATABASE\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"OK\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"ok\",\n      \"attempts\": 3\n    }\n  ]\n}\nExit 0."
    },
    {
      "id": "step:115",
      "kind": "command",
      "title": "Terminate three permanently invalid drafts",
      "path": "src/sql_correction/cli.py",
      "blockId": "src/sql_correction/cli.py#block4",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--choice\")\n    mode = parser.add_mutually_exclusive_group()\n    mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--attempt-limit\", type=int, default=3)\n    parser.add_argument(\"--recursion-limit\", type=int, default=16)\n    parser.add_argument(\"--timeout\", type=float, default=5.0)\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ScriptedProvider(args.case)\n    try:\n        report = run(args.database, args.question, provider, choice=args.choice,\n                     attempt_limit=args.attempt_limit, recursion_limit=args.recursion_limit, timeout=args.timeout)\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps({\"mode\": provider.mode, **report}, indent=2, allow_nan=False))\n    return {\"ok\": 0, \"clarification\": 2, \"failed\": 1}[report[\"status\"]]\n",
      "command": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case exhaust",
      "output": "Verified stdout (timing varies):\n{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"failed\",\n  \"reason\": \"attempts_exhausted\",\n  \"attempts\": 3,\n  \"selected_tables\": [\n    \"Customer\"\n  ],\n  \"clarification\": null,\n  \"last_feedback\": \"COLUMN\",\n  \"last_safe_sql\": null,\n  \"last_safe_attempt\": null,\n  \"result\": null,\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"clear\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"select\",\n      \"outcome\": \"linked\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"COLUMN\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"COLUMN\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"COLUMN\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"failed\",\n      \"attempts\": 3\n    }\n  ]\n}\nExit 1."
    },
    {
      "id": "step:116",
      "kind": "command",
      "title": "Retain redacted last approved SQL after exhaustion",
      "path": "src/sql_correction/cli.py",
      "blockId": "src/sql_correction/cli.py#block4",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--choice\")\n    mode = parser.add_mutually_exclusive_group()\n    mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--attempt-limit\", type=int, default=3)\n    parser.add_argument(\"--recursion-limit\", type=int, default=16)\n    parser.add_argument(\"--timeout\", type=float, default=5.0)\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ScriptedProvider(args.case)\n    try:\n        report = run(args.database, args.question, provider, choice=args.choice,\n                     attempt_limit=args.attempt_limit, recursion_limit=args.recursion_limit, timeout=args.timeout)\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps({\"mode\": provider.mode, **report}, indent=2, allow_nan=False))\n    return {\"ok\": 0, \"clarification\": 2, \"failed\": 1}[report[\"status\"]]\n",
      "command": "uv run --locked sql-correction chinook.db 'How many registered customers?' --case database_exhaust",
      "output": "Verified stdout (timing varies):\n{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"failed\",\n  \"reason\": \"attempts_exhausted\",\n  \"attempts\": 3,\n  \"selected_tables\": [\n    \"Customer\"\n  ],\n  \"clarification\": null,\n  \"last_feedback\": \"DATABASE\",\n  \"last_safe_sql\": \"SELECT SUM(SUM(\\\"customer\\\".\\\"customerid\\\")) AS \\\"alias_1\\\" FROM \\\"customer\\\" LIMIT ?\",\n  \"last_safe_attempt\": 3,\n  \"result\": null,\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"clear\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"select\",\n      \"outcome\": \"linked\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"DATABASE\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"DATABASE\",\n      \"attempts\": 2\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"DATABASE\",\n      \"attempts\": 3\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"failed\",\n      \"attempts\": 3\n    }\n  ]\n}\nExit 1."
    },
    {
      "id": "step:117",
      "kind": "command",
      "title": "Stop a known ambiguous question before generation",
      "path": "src/sql_correction/cli.py",
      "blockId": "src/sql_correction/cli.py#block4",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--choice\")\n    mode = parser.add_mutually_exclusive_group()\n    mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--attempt-limit\", type=int, default=3)\n    parser.add_argument(\"--recursion-limit\", type=int, default=16)\n    parser.add_argument(\"--timeout\", type=float, default=5.0)\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ScriptedProvider(args.case)\n    try:\n        report = run(args.database, args.question, provider, choice=args.choice,\n                     attempt_limit=args.attempt_limit, recursion_limit=args.recursion_limit, timeout=args.timeout)\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps({\"mode\": provider.mode, **report}, indent=2, allow_nan=False))\n    return {\"ok\": 0, \"clarification\": 2, \"failed\": 1}[report[\"status\"]]\n",
      "command": "uv run --locked sql-correction chinook.db 'Who are our best customers?' --case resolved",
      "output": "Verified stdout (timing varies):\n{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"clarification\",\n  \"reason\": \"choice_required\",\n  \"attempts\": 0,\n  \"selected_tables\": [],\n  \"clarification\": {\n    \"kind\": \"choice\",\n    \"rule_id\": \"best_customers\",\n    \"question\": \"Do you mean highest total line revenue or most invoices?\",\n    \"options\": [\n      {\n        \"id\": \"top_revenue\",\n        \"label\": \"Top five by line revenue (cents); ties by ID\"\n      },\n      {\n        \"id\": \"top_invoices\",\n        \"label\": \"Top five by invoice count; ties by ID\"\n      }\n    ]\n  },\n  \"last_feedback\": null,\n  \"last_safe_sql\": null,\n  \"last_safe_attempt\": null,\n  \"result\": null,\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"choice_required\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"clarification\",\n      \"attempts\": 0\n    }\n  ]\n}\nExit 2."
    },
    {
      "id": "step:118",
      "kind": "command",
      "title": "Execute an explicitly clarified metric",
      "path": "src/sql_correction/cli.py",
      "blockId": "src/sql_correction/cli.py#block4",
      "phase": "06 · Verify real graph paths",
      "snapshot": "import argparse\nimport json\nfrom pathlib import Path\nfrom sql_draft.provider import OllamaClient\nfrom .fixture import SCRIPTS, ScriptedProvider\nfrom .graph import run\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Run bounded guarded SQL self-correction.\")\n    parser.add_argument(\"database\", type=Path)\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--choice\")\n    mode = parser.add_mutually_exclusive_group()\n    mode.add_argument(\"--case\", choices=[*SCRIPTS, \"resolved\"], default=\"clean\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--attempt-limit\", type=int, default=3)\n    parser.add_argument(\"--recursion-limit\", type=int, default=16)\n    parser.add_argument(\"--timeout\", type=float, default=5.0)\n    args = parser.parse_args()\n    provider = OllamaClient() if args.live else ScriptedProvider(args.case)\n    try:\n        report = run(args.database, args.question, provider, choice=args.choice,\n                     attempt_limit=args.attempt_limit, recursion_limit=args.recursion_limit, timeout=args.timeout)\n    except ValueError as exc:\n        parser.error(str(exc))\n    print(json.dumps({\"mode\": provider.mode, **report}, indent=2, allow_nan=False))\n    return {\"ok\": 0, \"clarification\": 2, \"failed\": 1}[report[\"status\"]]\n",
      "command": "uv run --locked sql-correction chinook.db 'Who are our best customers?' --case resolved --choice top_invoices",
      "output": "Verified stdout (timing varies):\n{\n  \"mode\": \"SCRIPTED_FIXTURE\",\n  \"status\": \"ok\",\n  \"reason\": \"executed\",\n  \"attempts\": 1,\n  \"selected_tables\": [\n    \"Invoice\"\n  ],\n  \"clarification\": null,\n  \"last_feedback\": null,\n  \"last_safe_sql\": \"SELECT \\\"invoice\\\".\\\"customerid\\\", COUNT(DISTINCT \\\"invoice\\\".\\\"invoiceid\\\") AS \\\"alias_1\\\" FROM \\\"invoice\\\" GROUP BY \\\"invoice\\\".\\\"customerid\\\" ORDER BY \\\"alias_1\\\" DESC, \\\"invoice\\\".\\\"customerid\\\" LIMIT ?\",\n  \"last_safe_attempt\": 1,\n  \"result\": {\n    \"status\": \"ok\",\n    \"code\": \"OK\",\n    \"message\": \"Query completed.\",\n    \"elapsed_ms\": 2.935,\n    \"columns\": [\n      \"CustomerId\",\n      \"invoice_count\"\n    ],\n    \"rows\": [\n      [\n        1,\n        7\n      ],\n      [\n        2,\n        7\n      ],\n      [\n        3,\n        7\n      ],\n      [\n        4,\n        7\n      ],\n      [\n        5,\n        7\n      ]\n    ],\n    \"row_count\": 5\n  },\n  \"trace\": [\n    {\n      \"node\": \"clarify\",\n      \"outcome\": \"resolved\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"select\",\n      \"outcome\": \"linked\",\n      \"attempts\": 0\n    },\n    {\n      \"node\": \"generate\",\n      \"outcome\": \"draft\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"validate\",\n      \"outcome\": \"OK\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"execute\",\n      \"outcome\": \"OK\",\n      \"attempts\": 1\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"ok\",\n      \"attempts\": 1\n    }\n  ]\n}\nExit 0."
    },
    {
      "id": "step:119",
      "kind": "setup",
      "title": "Run the actual graph regression suite",
      "path": null,
      "blockId": null,
      "phase": "06 · Verify real graph paths",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "Verified: 53 passed, 1 dependency pending-deprecation warning."
    },
    {
      "id": "step:120",
      "kind": "result",
      "title": "Your finished bounded SQL correction workflow",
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
      "from": "src/sql_correction/state.py#block6",
      "to": "src/sql_correction/state.py#block3",
      "evidence": "Appends typed trace events across state transitions."
    },
    {
      "from": "src/sql_correction/state.py#block7",
      "to": "src/sql_correction/state.py#block5",
      "evidence": "Starts with no draft or approval."
    },
    {
      "from": "src/sql_correction/feedback.py#block5",
      "to": "src/sql_correction/feedback.py#block2",
      "evidence": "Adds fixed allowed feedback categories."
    },
    {
      "from": "src/sql_correction/feedback.py#block6",
      "to": "src/sql_correction/feedback.py#block5",
      "evidence": "Checks the entire updated grounded prompt size."
    },
    {
      "from": "src/sql_correction/feedback.py#block8",
      "to": "src/sql_correction/feedback.py#block7",
      "evidence": "Masks generated aliases using canonical known identifiers."
    },
    {
      "from": "src/sql_correction/budget.py#block2",
      "to": "src/sql_correction/state.py#block2",
      "evidence": "Enforces the independent maximum generation count."
    },
    {
      "from": "src/sql_correction/nodes.py#block4",
      "to": "src/sql_correction/state.py#block3",
      "evidence": "Records observed completed node events."
    },
    {
      "from": "src/sql_correction/nodes.py#block4",
      "to": "src/sql_correction/budget.py#block1",
      "evidence": "Uses actual attempted provider call count."
    },
    {
      "from": "src/sql_correction/nodes.py#block5",
      "to": "src/sql_correction/nodes.py#block4",
      "evidence": "Stops for clarification and clears state."
    },
    {
      "from": "src/sql_correction/nodes.py#block7",
      "to": "src/sql_correction/nodes.py#block5",
      "evidence": "Returns a real pending choice before SQL generation."
    },
    {
      "from": "src/sql_correction/nodes.py#block10",
      "to": "src/sql_correction/nodes.py#block9",
      "evidence": "Only linked trusted schema can enter generation."
    },
    {
      "from": "src/sql_correction/nodes.py#block11",
      "to": "src/sql_correction/nodes.py#block4",
      "evidence": "Routes controlled repair or final failure."
    },
    {
      "from": "src/sql_correction/nodes.py#block12",
      "to": "src/sql_correction/feedback.py#block6",
      "evidence": "Builds bounded repair messages with the same context."
    },
    {
      "from": "src/sql_correction/nodes.py#block13",
      "to": "src/sql_correction/budget.py#block2",
      "evidence": "Charges an actual generation dispatch before parsing."
    },
    {
      "from": "src/sql_correction/nodes.py#block14",
      "to": "src/sql_correction/nodes.py#block5",
      "evidence": "Stops model clarification without a SQL draft."
    },
    {
      "from": "src/sql_correction/nodes.py#block15",
      "to": "src/sql_correction/nodes.py#block14",
      "evidence": "Validates a newly produced generation record."
    },
    {
      "from": "src/sql_correction/nodes.py#block15",
      "to": "src/sql_correction/nodes.py#block10",
      "evidence": "Uses independently fixed selected tables."
    },
    {
      "from": "src/sql_correction/nodes.py#block16",
      "to": "src/sql_correction/nodes.py#block15",
      "evidence": "Requires the exact allowed approval."
    },
    {
      "from": "src/sql_correction/nodes.py#block16",
      "to": "src/sql_correction/feedback.py#block8",
      "evidence": "Builds only a redacted approved display representation."
    },
    {
      "from": "src/sql_correction/nodes.py#block17",
      "to": "src/sql_correction/nodes.py#block16",
      "evidence": "Sends exact approved SQL to M08 rather than preview."
    },
    {
      "from": "src/sql_correction/nodes.py#block18",
      "to": "src/sql_correction/nodes.py#block11",
      "evidence": "Routes fixed database failure categories into repair."
    },
    {
      "from": "src/sql_correction/graph.py#block5",
      "to": "src/sql_correction/graph.py#block4",
      "evidence": "Registers only explicit allowed destinations."
    },
    {
      "from": "src/sql_correction/graph.py#block5",
      "to": "src/sql_correction/graph.py#block3",
      "evidence": "Uses typed state and trusted edge mapping."
    },
    {
      "from": "src/sql_correction/graph.py#block9",
      "to": "src/sql_correction/budget.py#block1",
      "evidence": "Creates independent attempted call accounting."
    },
    {
      "from": "src/sql_correction/graph.py#block9",
      "to": "src/sql_correction/graph.py#block5",
      "evidence": "Compiles the actual workflow with bound dependencies."
    },
    {
      "from": "src/sql_correction/graph.py#block10",
      "to": "src/sql_correction/graph.py#block6",
      "evidence": "Streams the actual compiled graph and catches recursion guard."
    },
    {
      "from": "src/sql_correction/graph.py#block10",
      "to": "src/sql_correction/graph.py#block7",
      "evidence": "Projects safe final report after completed states."
    },
    {
      "from": "src/sql_correction/fixture.py#block4",
      "to": "src/sql_correction/fixture.py#block2",
      "evidence": "Selects an explicit scripted scenario."
    },
    {
      "from": "src/sql_correction/cli.py#block4",
      "to": "src/sql_correction/graph.py#block8",
      "evidence": "Invokes the real graph entry point."
    },
    {
      "from": "tests/test_graph.py#block6",
      "to": "src/sql_correction/nodes.py#block17",
      "evidence": "Observes actual guarded executor calls."
    },
    {
      "from": "tests/test_graph.py#block8",
      "to": "src/sql_correction/nodes.py#block15",
      "evidence": "Checks every completed execution follows approved validation."
    },
    {
      "from": "tests/test_graph.py#block13",
      "to": "src/sql_correction/feedback.py#block5",
      "evidence": "Checks fixed feedback with unchanged question and context."
    },
    {
      "from": "tests/test_graph.py#block17",
      "to": "src/sql_correction/graph.py#block10",
      "evidence": "Checks actual recursion guard behavior."
    },
    {
      "from": "tests/test_graph.py#block19",
      "to": "src/sql_correction/budget.py#block2",
      "evidence": "Checks independently blocked fourth dispatch."
    },
    {
      "from": "tests/test_graph.py#block20",
      "to": "src/sql_correction/feedback.py#block8",
      "evidence": "Checks approved SQL redaction on exhaustion."
    },
    {
      "from": "tests/test_graph.py#block24",
      "to": "src/sql_correction/nodes.py#block18",
      "evidence": "Exercises actual interrupted SQLite execution and repair."
    },
    {
      "from": "tests/test_graph.py#block25",
      "to": "src/sql_correction/nodes.py#block17",
      "evidence": "Checks earlier approved display survives later denied drafts."
    },
    {
      "from": "tests/test_graph.py#block27",
      "to": "src/sql_correction/nodes.py#block7",
      "evidence": "Exercises actual previous clarification options."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": {
    "1": []
  },
  "legacyIdMap": {}
};
