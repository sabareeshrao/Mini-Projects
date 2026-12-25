window.MINI_REPLAY_DATA = {
  "revision": "ai-d03-m09-bounded-adaptive-rag-graph-1",
  "palette": {
    "Package foundations": "#65c9a8",
    "Typed state and limits": "#efb675",
    "Graph nodes and edges": "#8aa9ef",
    "Execution and fixtures": "#d2a1e6",
    "Contract tests": "#94cbe9"
  },
  "descriptions": {
    "Package foundations": "Locked compatible prerequisites",
    "Typed state and limits": "Typed shared state and independent limits",
    "Graph nodes and edges": "Actual conditional graph nodes and execution",
    "Execution and fixtures": "Actual CLI and independent response queues",
    "Contract tests": "Path, counter, privacy and guard contract tests"
  },
  "layerPalette": {
    "Configuration": "#e6bd72",
    "Application": "#a3d5ef",
    "Testing": "#fa8d7d"
  },
  "layerDescriptions": {
    "Configuration": "Locked dependencies and independent labels",
    "Application": "Real bounded graph and state updates",
    "Testing": "Actual runtime path and SDK contract"
  },
  "manifest": {
    "pyproject.toml": {
      "primary": "Package foundations",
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
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Pin the build backend"
        },
        {
          "id": "pyproject.toml#block2",
          "name": "Declare the graph distribution",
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
          "comment": "Declare the graph distribution"
        },
        {
          "id": "pyproject.toml#block3",
          "name": "Pin actual LangGraph and previous stages",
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
          "comment": "Pin actual LangGraph and previous stages"
        },
        {
          "id": "pyproject.toml#block4",
          "name": "Resolve the previous package source paths",
          "start": 16,
          "end": 21,
          "highlight": [
            [
              17,
              21
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Resolve the previous package source paths"
        },
        {
          "id": "pyproject.toml#block5",
          "name": "Register the remaining source paths and console script",
          "start": 22,
          "end": 28,
          "highlight": [
            [
              22,
              28
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Register the remaining source paths and console script"
        },
        {
          "id": "pyproject.toml#block6",
          "name": "Configure package discovery and tests",
          "start": 29,
          "end": 33,
          "highlight": [
            [
              30,
              33
            ]
          ],
          "domain": "Package foundations",
          "kind": "config",
          "comment": "Configure package discovery and tests"
        }
      ]
    },
    "src/adaptive_rag_graph/__init__.py": {
      "primary": "Package foundations",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/adaptive_rag_graph/__init__.py#block1",
          "name": "Expose the new package version",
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
          "comment": "Expose the new package version"
        }
      ]
    },
    "src/adaptive_rag_graph/state.py": {
      "primary": "Typed state and limits",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/adaptive_rag_graph/state.py#block1",
          "name": "Import record and reducer tools",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Typed state and limits",
          "kind": "import",
          "comment": "Import record and reducer tools"
        },
        {
          "id": "src/adaptive_rag_graph/state.py#block2",
          "name": "Declare independent and global ceilings",
          "start": 8,
          "end": 15,
          "highlight": [
            [
              9,
              15
            ]
          ],
          "domain": "Typed state and limits",
          "kind": "code",
          "comment": "Declare independent and global ceilings"
        },
        {
          "id": "src/adaptive_rag_graph/state.py#block3",
          "name": "Define the content-free trace event",
          "start": 16,
          "end": 23,
          "highlight": [
            [
              18,
              23
            ]
          ],
          "domain": "Typed state and limits",
          "kind": "type",
          "comment": "Define the content-free trace event"
        },
        {
          "id": "src/adaptive_rag_graph/state.py#block4",
          "name": "Type the input and intermediate results",
          "start": 24,
          "end": 32,
          "highlight": [
            [
              26,
              32
            ]
          ],
          "domain": "Typed state and limits",
          "kind": "type",
          "comment": "Type the input and intermediate results"
        },
        {
          "id": "src/adaptive_rag_graph/state.py#block5",
          "name": "Type the accepted candidate and correction counters",
          "start": 33,
          "end": 40,
          "highlight": [
            [
              33,
              40
            ]
          ],
          "domain": "Typed state and limits",
          "kind": "code",
          "comment": "Type the accepted candidate and correction counters"
        },
        {
          "id": "src/adaptive_rag_graph/state.py#block6",
          "name": "Type the graph edge and append-only path",
          "start": 41,
          "end": 43,
          "highlight": [
            [
              41,
              43
            ]
          ],
          "domain": "Typed state and limits",
          "kind": "code",
          "comment": "Type the graph edge and append-only path"
        },
        {
          "id": "src/adaptive_rag_graph/state.py#block7",
          "name": "Initialize private state and counters",
          "start": 44,
          "end": 50,
          "highlight": [
            [
              46,
              50
            ]
          ],
          "domain": "Typed state and limits",
          "kind": "method",
          "comment": "Initialize private state and counters"
        }
      ]
    },
    "src/adaptive_rag_graph/budget.py": {
      "primary": "Typed state and limits",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/adaptive_rag_graph/budget.py#block1",
          "name": "Define the independent cap exception",
          "start": 1,
          "end": 4,
          "highlight": [
            [
              1,
              4
            ]
          ],
          "domain": "Typed state and limits",
          "kind": "type",
          "comment": "Define the independent cap exception"
        },
        {
          "id": "src/adaptive_rag_graph/budget.py#block2",
          "name": "Wrap the actual configured model adapter",
          "start": 5,
          "end": 10,
          "highlight": [
            [
              7,
              10
            ]
          ],
          "domain": "Typed state and limits",
          "kind": "type",
          "comment": "Wrap the actual configured model adapter"
        },
        {
          "id": "src/adaptive_rag_graph/budget.py#block3",
          "name": "Count before each permitted request",
          "start": 11,
          "end": 15,
          "highlight": [
            [
              11,
              15
            ]
          ],
          "domain": "Typed state and limits",
          "kind": "method",
          "comment": "Count before each permitted request"
        }
      ]
    },
    "src/adaptive_rag_graph/nodes.py": {
      "primary": "Graph nodes and edges",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/adaptive_rag_graph/nodes.py#block1",
          "name": "Import the actual previous operations",
          "start": 1,
          "end": 7,
          "highlight": [
            [
              1,
              7
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "import",
          "comment": "Import the actual previous operations"
        },
        {
          "id": "src/adaptive_rag_graph/nodes.py#block2",
          "name": "Import local and web evidence interfaces",
          "start": 8,
          "end": 14,
          "highlight": [
            [
              8,
              14
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "import",
          "comment": "Import local and web evidence interfaces"
        },
        {
          "id": "src/adaptive_rag_graph/nodes.py#block3",
          "name": "Centralize correction budget checks",
          "start": 15,
          "end": 21,
          "highlight": [
            [
              15,
              21
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "method",
          "comment": "Centralize correction budget checks"
        },
        {
          "id": "src/adaptive_rag_graph/nodes.py#block4",
          "name": "Keep runtime dependencies private and initialize lazy index",
          "start": 22,
          "end": 29,
          "highlight": [
            [
              24,
              29
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "type",
          "comment": "Keep runtime dependencies private and initialize lazy index"
        },
        {
          "id": "src/adaptive_rag_graph/nodes.py#block5",
          "name": "Build safe trace events and refusal updates",
          "start": 30,
          "end": 35,
          "highlight": [
            [
              31,
              35
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "method",
          "comment": "Build safe trace events and refusal updates"
        },
        {
          "id": "src/adaptive_rag_graph/nodes.py#block6",
          "name": "Run the actual adaptive router",
          "start": 36,
          "end": 44,
          "highlight": [
            [
              37,
              44
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "method",
          "comment": "Run the actual adaptive router"
        },
        {
          "id": "src/adaptive_rag_graph/nodes.py#block7",
          "name": "Cap and execute actual local retrieval",
          "start": 45,
          "end": 53,
          "highlight": [
            [
              46,
              53
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "method",
          "comment": "Cap and execute actual local retrieval"
        },
        {
          "id": "src/adaptive_rag_graph/nodes.py#block8",
          "name": "Record retrieval outcome and clear stale evidence",
          "start": 54,
          "end": 58,
          "highlight": [
            [
              54,
              58
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "code",
          "comment": "Record retrieval outcome and clear stale evidence"
        },
        {
          "id": "src/adaptive_rag_graph/nodes.py#block9",
          "name": "Grade retrieved passages against the original question",
          "start": 59,
          "end": 66,
          "highlight": [
            [
              60,
              66
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "method",
          "comment": "Grade retrieved passages against the original question"
        },
        {
          "id": "src/adaptive_rag_graph/nodes.py#block10",
          "name": "Select real source-tagged evidence and route weak cases",
          "start": 67,
          "end": 74,
          "highlight": [
            [
              67,
              74
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "code",
          "comment": "Select real source-tagged evidence and route weak cases"
        },
        {
          "id": "src/adaptive_rag_graph/nodes.py#block11",
          "name": "Perform at most one actual corrective rewrite",
          "start": 75,
          "end": 83,
          "highlight": [
            [
              76,
              83
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "method",
          "comment": "Perform at most one actual corrective rewrite"
        },
        {
          "id": "src/adaptive_rag_graph/nodes.py#block12",
          "name": "Enforce one web gate entry and use the original query",
          "start": 84,
          "end": 92,
          "highlight": [
            [
              85,
              92
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "method",
          "comment": "Enforce one web gate entry and use the original query"
        },
        {
          "id": "src/adaptive_rag_graph/nodes.py#block13",
          "name": "Run actual independent draft validation",
          "start": 93,
          "end": 101,
          "highlight": [
            [
              94,
              101
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "method",
          "comment": "Run actual independent draft validation"
        },
        {
          "id": "src/adaptive_rag_graph/nodes.py#block14",
          "name": "Count regeneration as its own corrective action",
          "start": 102,
          "end": 107,
          "highlight": [
            [
              103,
              107
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "method",
          "comment": "Count regeneration as its own corrective action"
        },
        {
          "id": "src/adaptive_rag_graph/nodes.py#block15",
          "name": "Judge usefulness and share the remaining correction budget",
          "start": 108,
          "end": 116,
          "highlight": [
            [
              109,
              116
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "method",
          "comment": "Judge usefulness and share the remaining correction budget"
        },
        {
          "id": "src/adaptive_rag_graph/nodes.py#block16",
          "name": "Handle negative and malformed usefulness and finalize",
          "start": 117,
          "end": 120,
          "highlight": [
            [
              117,
              120
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "method",
          "comment": "Handle negative and malformed usefulness and finalize"
        }
      ]
    },
    "src/adaptive_rag_graph/graph.py": {
      "primary": "Graph nodes and edges",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/adaptive_rag_graph/graph.py#block1",
          "name": "Import actual graph and guard interfaces",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "import",
          "comment": "Import actual graph and guard interfaces"
        },
        {
          "id": "src/adaptive_rag_graph/graph.py#block2",
          "name": "Declare explicit allowed outgoing edges",
          "start": 9,
          "end": 17,
          "highlight": [
            [
              11,
              17
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "code",
          "comment": "Declare explicit allowed outgoing edges"
        },
        {
          "id": "src/adaptive_rag_graph/graph.py#block3",
          "name": "Complete correction and terminal edges",
          "start": 18,
          "end": 20,
          "highlight": [
            [
              18,
              20
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "code",
          "comment": "Complete correction and terminal edges"
        },
        {
          "id": "src/adaptive_rag_graph/graph.py#block4",
          "name": "Compile a genuine typed StateGraph",
          "start": 21,
          "end": 30,
          "highlight": [
            [
              23,
              30
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "method",
          "comment": "Compile a genuine typed StateGraph"
        },
        {
          "id": "src/adaptive_rag_graph/graph.py#block5",
          "name": "Return the compiled executable graph",
          "start": 31,
          "end": 31,
          "highlight": [
            [
              31,
              31
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "code",
          "comment": "Return the compiled executable graph"
        },
        {
          "id": "src/adaptive_rag_graph/graph.py#block6",
          "name": "Project only safe metadata and accepted answer",
          "start": 32,
          "end": 40,
          "highlight": [
            [
              34,
              40
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "method",
          "comment": "Project only safe metadata and accepted answer"
        },
        {
          "id": "src/adaptive_rag_graph/graph.py#block7",
          "name": "Validate run inputs and trusted guard settings",
          "start": 41,
          "end": 50,
          "highlight": [
            [
              43,
              50
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "method",
          "comment": "Validate run inputs and trusted guard settings"
        },
        {
          "id": "src/adaptive_rag_graph/graph.py#block8",
          "name": "Stream actual completed graph states with tracing disabled",
          "start": 51,
          "end": 58,
          "highlight": [
            [
              51,
              58
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "code",
          "comment": "Stream actual completed graph states with tracing disabled"
        },
        {
          "id": "src/adaptive_rag_graph/graph.py#block9",
          "name": "Fail closed on framework or model-budget exhaustion",
          "start": 59,
          "end": 63,
          "highlight": [
            [
              59,
              63
            ]
          ],
          "domain": "Graph nodes and edges",
          "kind": "code",
          "comment": "Fail closed on framework or model-budget exhaustion"
        }
      ]
    },
    "src/adaptive_rag_graph/fixture.py": {
      "primary": "Execution and fixtures",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/adaptive_rag_graph/fixture.py#block1",
          "name": "Import strict fixture and real adapter tools",
          "start": 1,
          "end": 6,
          "highlight": [
            [
              1,
              6
            ]
          ],
          "domain": "Execution and fixtures",
          "kind": "import",
          "comment": "Import strict fixture and real adapter tools"
        },
        {
          "id": "src/adaptive_rag_graph/fixture.py#block2",
          "name": "Validate exact fixture shape and identity",
          "start": 7,
          "end": 15,
          "highlight": [
            [
              9,
              15
            ]
          ],
          "domain": "Execution and fixtures",
          "kind": "method",
          "comment": "Validate exact fixture shape and identity"
        },
        {
          "id": "src/adaptive_rag_graph/fixture.py#block3",
          "name": "Require stage response queues",
          "start": 16,
          "end": 23,
          "highlight": [
            [
              16,
              23
            ]
          ],
          "domain": "Execution and fixtures",
          "kind": "code",
          "comment": "Require stage response queues"
        },
        {
          "id": "src/adaptive_rag_graph/fixture.py#block4",
          "name": "Return nonempty fixture table and independent queues",
          "start": 24,
          "end": 31,
          "highlight": [
            [
              24,
              31
            ]
          ],
          "domain": "Execution and fixtures",
          "kind": "type",
          "comment": "Return nonempty fixture table and independent queues"
        },
        {
          "id": "src/adaptive_rag_graph/fixture.py#block5",
          "name": "Recognize actual existing prompt markers",
          "start": 32,
          "end": 39,
          "highlight": [
            [
              33,
              39
            ]
          ],
          "domain": "Execution and fixtures",
          "kind": "method",
          "comment": "Recognize actual existing prompt markers"
        },
        {
          "id": "src/adaptive_rag_graph/fixture.py#block6",
          "name": "Select routing or batch grading and record actual requests",
          "start": 40,
          "end": 47,
          "highlight": [
            [
              40,
              47
            ]
          ],
          "domain": "Execution and fixtures",
          "kind": "code",
          "comment": "Select routing or batch grading and record actual requests"
        },
        {
          "id": "src/adaptive_rag_graph/fixture.py#block7",
          "name": "Build batch labels for the actual retrieved IDs",
          "start": 48,
          "end": 53,
          "highlight": [
            [
              48,
              53
            ]
          ],
          "domain": "Execution and fixtures",
          "kind": "method",
          "comment": "Build batch labels for the actual retrieved IDs"
        }
      ]
    },
    "fixtures/cases.jsonl": {
      "primary": "Execution and fixtures",
      "layer": "Application",
      "blocks": [
        {
          "id": "fixtures/cases.jsonl#block1",
          "name": "Label initial success and grounding regeneration",
          "start": 1,
          "end": 4,
          "highlight": [
            [
              1,
              4
            ]
          ],
          "domain": "Execution and fixtures",
          "kind": "code",
          "comment": "Label initial success and grounding regeneration"
        },
        {
          "id": "fixtures/cases.jsonl#block2",
          "name": "Label mixed correction and unhelpful answer cases",
          "start": 5,
          "end": 8,
          "highlight": [
            [
              5,
              8
            ]
          ],
          "domain": "Execution and fixtures",
          "kind": "code",
          "comment": "Label mixed correction and unhelpful answer cases"
        },
        {
          "id": "fixtures/cases.jsonl#block3",
          "name": "Label web and source-free direct outcomes",
          "start": 9,
          "end": 12,
          "highlight": [
            [
              9,
              12
            ]
          ],
          "domain": "Execution and fixtures",
          "kind": "code",
          "comment": "Label web and source-free direct outcomes"
        },
        {
          "id": "fixtures/cases.jsonl#block4",
          "name": "Label weak fallback and malformed judge cases",
          "start": 13,
          "end": 16,
          "highlight": [
            [
              13,
              16
            ]
          ],
          "domain": "Execution and fixtures",
          "kind": "code",
          "comment": "Label weak fallback and malformed judge cases"
        },
        {
          "id": "fixtures/cases.jsonl#block5",
          "name": "Label invalid rewrite, repeated web guard and abstention",
          "start": 17,
          "end": 20,
          "highlight": [
            [
              17,
              20
            ]
          ],
          "domain": "Execution and fixtures",
          "kind": "code",
          "comment": "Label invalid rewrite, repeated web guard and abstention"
        },
        {
          "id": "fixtures/cases.jsonl#block6",
          "name": "Label failed usefulness rewrite and successful second regeneration",
          "start": 21,
          "end": 22,
          "highlight": [
            [
              21,
              22
            ]
          ],
          "domain": "Execution and fixtures",
          "kind": "code",
          "comment": "Label failed usefulness rewrite and successful second regeneration"
        }
      ]
    },
    "src/adaptive_rag_graph/cli.py": {
      "primary": "Execution and fixtures",
      "layer": "Application",
      "blocks": [
        {
          "id": "src/adaptive_rag_graph/cli.py#block1",
          "name": "Import the actual runtime and config helpers",
          "start": 1,
          "end": 8,
          "highlight": [
            [
              1,
              8
            ]
          ],
          "domain": "Execution and fixtures",
          "kind": "import",
          "comment": "Import the actual runtime and config helpers"
        },
        {
          "id": "src/adaptive_rag_graph/cli.py#block2",
          "name": "Import graph, fixtures and trusted web policy",
          "start": 9,
          "end": 14,
          "highlight": [
            [
              9,
              14
            ]
          ],
          "domain": "Execution and fixtures",
          "kind": "import",
          "comment": "Import graph, fixtures and trusted web policy"
        },
        {
          "id": "src/adaptive_rag_graph/cli.py#block3",
          "name": "Declare original question and exclusive mode",
          "start": 15,
          "end": 23,
          "highlight": [
            [
              17,
              23
            ]
          ],
          "domain": "Execution and fixtures",
          "kind": "method",
          "comment": "Declare original question and exclusive mode"
        },
        {
          "id": "src/adaptive_rag_graph/cli.py#block4",
          "name": "Expose lowerable guards and consent options",
          "start": 24,
          "end": 31,
          "highlight": [
            [
              24,
              31
            ]
          ],
          "domain": "Execution and fixtures",
          "kind": "code",
          "comment": "Expose lowerable guards and consent options"
        },
        {
          "id": "src/adaptive_rag_graph/cli.py#block5",
          "name": "Check trusted permissions and exact fixture identity",
          "start": 32,
          "end": 39,
          "highlight": [
            [
              32,
              39
            ]
          ],
          "domain": "Execution and fixtures",
          "kind": "code",
          "comment": "Check trusted permissions and exact fixture identity"
        },
        {
          "id": "src/adaptive_rag_graph/cli.py#block6",
          "name": "Execute the real graph using actual components",
          "start": 40,
          "end": 47,
          "highlight": [
            [
              40,
              47
            ]
          ],
          "domain": "Execution and fixtures",
          "kind": "code",
          "comment": "Execute the real graph using actual components"
        },
        {
          "id": "src/adaptive_rag_graph/cli.py#block7",
          "name": "Suppress accepted answer when requested and print report",
          "start": 48,
          "end": 51,
          "highlight": [
            [
              48,
              51
            ]
          ],
          "domain": "Execution and fixtures",
          "kind": "code",
          "comment": "Suppress accepted answer when requested and print report"
        }
      ]
    },
    "tests/test_graph.py": {
      "primary": "Contract tests",
      "layer": "Testing",
      "blocks": [
        {
          "id": "tests/test_graph.py#block1",
          "name": "Import testing and actual model runtime",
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
          "comment": "Import testing and actual model runtime"
        },
        {
          "id": "tests/test_graph.py#block2",
          "name": "Import the graph and locate actual corpus",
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
          "comment": "Import the graph and locate actual corpus"
        },
        {
          "id": "tests/test_graph.py#block3",
          "name": "Build an independent provider-open spy",
          "start": 17,
          "end": 25,
          "highlight": [
            [
              19,
              25
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Build an independent provider-open spy"
        },
        {
          "id": "tests/test_graph.py#block4",
          "name": "Execute the actual graph and return test observations",
          "start": 26,
          "end": 29,
          "highlight": [
            [
              26,
              29
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Execute the actual graph and return test observations"
        },
        {
          "id": "tests/test_graph.py#block5",
          "name": "Specify independent local and correction path expectations",
          "start": 30,
          "end": 36,
          "highlight": [
            [
              31,
              36
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Specify independent local and correction path expectations"
        },
        {
          "id": "tests/test_graph.py#block6",
          "name": "Specify usefulness, web, and direct path expectations",
          "start": 37,
          "end": 42,
          "highlight": [
            [
              37,
              42
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Specify usefulness, web, and direct path expectations"
        },
        {
          "id": "tests/test_graph.py#block7",
          "name": "Specify persistent weak and malformed path expectations",
          "start": 43,
          "end": 48,
          "highlight": [
            [
              43,
              48
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Specify persistent weak and malformed path expectations"
        },
        {
          "id": "tests/test_graph.py#block8",
          "name": "Specify repeat gate prevention and remaining recovery outcomes",
          "start": 49,
          "end": 54,
          "highlight": [
            [
              49,
              54
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Specify repeat gate prevention and remaining recovery outcomes"
        },
        {
          "id": "tests/test_graph.py#block9",
          "name": "Compare exact graph reports, paths and observed calls",
          "start": 55,
          "end": 63,
          "highlight": [
            [
              56,
              63
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Compare exact graph reports, paths and observed calls"
        },
        {
          "id": "tests/test_graph.py#block10",
          "name": "Assert all correction and termination invariants",
          "start": 64,
          "end": 69,
          "highlight": [
            [
              64,
              69
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Assert all correction and termination invariants"
        },
        {
          "id": "tests/test_graph.py#block11",
          "name": "Verify the original task survives corrective retrieval",
          "start": 70,
          "end": 78,
          "highlight": [
            [
              72,
              78
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Verify the original task survives corrective retrieval"
        },
        {
          "id": "tests/test_graph.py#block12",
          "name": "Prove direct tasks and content-free traces",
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
          "comment": "Prove direct tasks and content-free traces"
        },
        {
          "id": "tests/test_graph.py#block13",
          "name": "Check trace keys and absence of private content",
          "start": 88,
          "end": 91,
          "highlight": [
            [
              88,
              91
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Check trace keys and absence of private content"
        },
        {
          "id": "tests/test_graph.py#block14",
          "name": "Exercise independent framework and model guards",
          "start": 92,
          "end": 100,
          "highlight": [
            [
              94,
              100
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Exercise independent framework and model guards"
        },
        {
          "id": "tests/test_graph.py#block15",
          "name": "Reject invalid higher or coerced caps",
          "start": 101,
          "end": 107,
          "highlight": [
            [
              103,
              107
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Reject invalid higher or coerced caps"
        },
        {
          "id": "tests/test_graph.py#block16",
          "name": "Verify actual SDK serialization through graph execution",
          "start": 108,
          "end": 116,
          "highlight": [
            [
              110,
              116
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Verify actual SDK serialization through graph execution"
        },
        {
          "id": "tests/test_graph.py#block17",
          "name": "Return genuine-shaped model responses through the intercepted wire",
          "start": 117,
          "end": 123,
          "highlight": [
            [
              117,
              123
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Return genuine-shaped model responses through the intercepted wire"
        },
        {
          "id": "tests/test_graph.py#block18",
          "name": "Assert the actual complete corrective SDK sequence",
          "start": 124,
          "end": 127,
          "highlight": [
            [
              124,
              127
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Assert the actual complete corrective SDK sequence"
        },
        {
          "id": "tests/test_graph.py#block19",
          "name": "Test controlled actual retrieval failures",
          "start": 128,
          "end": 137,
          "highlight": [
            [
              130,
              137
            ]
          ],
          "domain": "Contract tests",
          "kind": "type",
          "comment": "Test controlled actual retrieval failures"
        },
        {
          "id": "tests/test_graph.py#block20",
          "name": "Assert retrieval failure path and independent model attempts",
          "start": 138,
          "end": 140,
          "highlight": [
            [
              138,
              140
            ]
          ],
          "domain": "Contract tests",
          "kind": "test",
          "comment": "Assert retrieval failure path and independent model attempts"
        },
        {
          "id": "tests/test_graph.py#block21",
          "name": "Count actual router repair attempts separately",
          "start": 141,
          "end": 149,
          "highlight": [
            [
              143,
              149
            ]
          ],
          "domain": "Contract tests",
          "kind": "method",
          "comment": "Count actual router repair attempts separately"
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
        "pyproject.toml#block6",
        "src/adaptive_rag_graph/__init__.py#block1"
      ]
    },
    {
      "name": "02 · Typed state and limits",
      "ids": [
        "src/adaptive_rag_graph/state.py#block1",
        "src/adaptive_rag_graph/state.py#block2",
        "src/adaptive_rag_graph/state.py#block3",
        "src/adaptive_rag_graph/state.py#block4",
        "src/adaptive_rag_graph/state.py#block5",
        "src/adaptive_rag_graph/state.py#block6",
        "src/adaptive_rag_graph/state.py#block7",
        "src/adaptive_rag_graph/budget.py#block1",
        "src/adaptive_rag_graph/budget.py#block2",
        "src/adaptive_rag_graph/budget.py#block3"
      ]
    },
    {
      "name": "03 · Graph nodes and edges",
      "ids": [
        "src/adaptive_rag_graph/nodes.py#block1",
        "src/adaptive_rag_graph/nodes.py#block2",
        "src/adaptive_rag_graph/nodes.py#block3",
        "src/adaptive_rag_graph/nodes.py#block4",
        "src/adaptive_rag_graph/nodes.py#block5",
        "src/adaptive_rag_graph/nodes.py#block6",
        "src/adaptive_rag_graph/nodes.py#block7",
        "src/adaptive_rag_graph/nodes.py#block8",
        "src/adaptive_rag_graph/nodes.py#block9",
        "src/adaptive_rag_graph/nodes.py#block10",
        "src/adaptive_rag_graph/nodes.py#block11",
        "src/adaptive_rag_graph/nodes.py#block12",
        "src/adaptive_rag_graph/nodes.py#block13",
        "src/adaptive_rag_graph/nodes.py#block14",
        "src/adaptive_rag_graph/nodes.py#block15",
        "src/adaptive_rag_graph/nodes.py#block16",
        "src/adaptive_rag_graph/graph.py#block1",
        "src/adaptive_rag_graph/graph.py#block2",
        "src/adaptive_rag_graph/graph.py#block3",
        "src/adaptive_rag_graph/graph.py#block4",
        "src/adaptive_rag_graph/graph.py#block5",
        "src/adaptive_rag_graph/graph.py#block6",
        "src/adaptive_rag_graph/graph.py#block7",
        "src/adaptive_rag_graph/graph.py#block8",
        "src/adaptive_rag_graph/graph.py#block9"
      ]
    },
    {
      "name": "04 · Execution and fixtures",
      "ids": [
        "src/adaptive_rag_graph/fixture.py#block1",
        "src/adaptive_rag_graph/fixture.py#block2",
        "src/adaptive_rag_graph/fixture.py#block3",
        "src/adaptive_rag_graph/fixture.py#block4",
        "src/adaptive_rag_graph/fixture.py#block5",
        "src/adaptive_rag_graph/fixture.py#block6",
        "src/adaptive_rag_graph/fixture.py#block7",
        "fixtures/cases.jsonl#block1",
        "fixtures/cases.jsonl#block2",
        "fixtures/cases.jsonl#block3",
        "fixtures/cases.jsonl#block4",
        "fixtures/cases.jsonl#block5",
        "fixtures/cases.jsonl#block6",
        "src/adaptive_rag_graph/cli.py#block1",
        "src/adaptive_rag_graph/cli.py#block2",
        "src/adaptive_rag_graph/cli.py#block3",
        "src/adaptive_rag_graph/cli.py#block4",
        "src/adaptive_rag_graph/cli.py#block5",
        "src/adaptive_rag_graph/cli.py#block6",
        "src/adaptive_rag_graph/cli.py#block7"
      ]
    },
    {
      "name": "05 · Contract tests",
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
        "tests/test_graph.py#block21"
      ]
    }
  ],
  "sections": [
    [
      "Build the adaptive RAG graph",
      [
        "Package foundations",
        "Typed state and limits",
        "Graph nodes and edges",
        "Execution and fixtures"
      ]
    ],
    [
      "Verify the bounded graph",
      [
        "Contract tests"
      ]
    ]
  ],
  "events": [
    {
      "id": "step:1",
      "kind": "setup",
      "title": "Locate the shared repository",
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
      "title": "Create the bounded adaptive RAG project",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p ai-d03-m09-bounded-adaptive-rag-graph/project",
      "output": "Expected: new project directory.",
      "root": true
    },
    {
      "id": "step:3",
      "kind": "setup",
      "title": "Enter the project directory",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "cd ai-d03-m09-bounded-adaptive-rag-graph/project",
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
      "title": "Create the orchestration package",
      "path": null,
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": null,
      "command": "mkdir -p src/adaptive_rag_graph",
      "output": "Expected: source package directory.",
      "folder": "src/adaptive_rag_graph"
    },
    {
      "id": "step:7",
      "kind": "setup",
      "title": "Create independent scenario fixtures",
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
      "title": "Create the graph tests folder",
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
      "title": "Pin the build backend",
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
      "title": "Declare the graph distribution",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block2",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"adaptive-rag-graph\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:12",
      "kind": "block",
      "title": "Pin actual LangGraph and previous stages",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block3",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"adaptive-rag-graph\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langgraph==0.6.11\", \"answer-usefulness==0.1.0\", \"grounded-draft==0.1.0\",\n    \"permission-gated-web-fallback==0.1.0\", \"corrective-retrieval==0.1.0\",\n    \"adaptive-router==0.1.0\", \"local-retrieval==0.1.0\",\n    \"document-grader==0.1.0\", \"switchable-llm==0.1.0\",\n    \"httpx[socks]==0.28.1\",\n]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:13",
      "kind": "block",
      "title": "Resolve the previous package source paths",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block4",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"adaptive-rag-graph\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langgraph==0.6.11\", \"answer-usefulness==0.1.0\", \"grounded-draft==0.1.0\",\n    \"permission-gated-web-fallback==0.1.0\", \"corrective-retrieval==0.1.0\",\n    \"adaptive-router==0.1.0\", \"local-retrieval==0.1.0\",\n    \"document-grader==0.1.0\", \"switchable-llm==0.1.0\",\n    \"httpx[socks]==0.28.1\",\n]\n\n[tool.uv.sources]\nanswer-usefulness = {path = \"../../ai-d03-m08-answer-usefulness-grader/project\"}\ngrounded-draft = {path = \"../../ai-d03-m07-grounded-draft-hallucination-grader/project\"}\npermission-gated-web-fallback = {path = \"../../ai-d03-m06-permission-gated-web-fallback/project\"}\ncorrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:14",
      "kind": "block",
      "title": "Register the remaining source paths and console script",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block5",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"adaptive-rag-graph\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langgraph==0.6.11\", \"answer-usefulness==0.1.0\", \"grounded-draft==0.1.0\",\n    \"permission-gated-web-fallback==0.1.0\", \"corrective-retrieval==0.1.0\",\n    \"adaptive-router==0.1.0\", \"local-retrieval==0.1.0\",\n    \"document-grader==0.1.0\", \"switchable-llm==0.1.0\",\n    \"httpx[socks]==0.28.1\",\n]\n\n[tool.uv.sources]\nanswer-usefulness = {path = \"../../ai-d03-m08-answer-usefulness-grader/project\"}\ngrounded-draft = {path = \"../../ai-d03-m07-grounded-draft-hallucination-grader/project\"}\npermission-gated-web-fallback = {path = \"../../ai-d03-m06-permission-gated-web-fallback/project\"}\ncorrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}\nadaptive-router = {path = \"../../ai-d03-m03-adaptive-query-router/project\"}\nlocal-retrieval = {path = \"../../ai-d03-m02-local-embedding-retrieval/project\"}\ndocument-grader = {path = \"../../ai-d03-m04-batch-document-relevance-grader/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\n\n[project.scripts]\nadaptive-rag = \"adaptive_rag_graph.cli:main\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:15",
      "kind": "block",
      "title": "Configure package discovery and tests",
      "path": "pyproject.toml",
      "blockId": "pyproject.toml#block6",
      "phase": "01 · Package foundations",
      "snapshot": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"adaptive-rag-graph\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langgraph==0.6.11\", \"answer-usefulness==0.1.0\", \"grounded-draft==0.1.0\",\n    \"permission-gated-web-fallback==0.1.0\", \"corrective-retrieval==0.1.0\",\n    \"adaptive-router==0.1.0\", \"local-retrieval==0.1.0\",\n    \"document-grader==0.1.0\", \"switchable-llm==0.1.0\",\n    \"httpx[socks]==0.28.1\",\n]\n\n[tool.uv.sources]\nanswer-usefulness = {path = \"../../ai-d03-m08-answer-usefulness-grader/project\"}\ngrounded-draft = {path = \"../../ai-d03-m07-grounded-draft-hallucination-grader/project\"}\npermission-gated-web-fallback = {path = \"../../ai-d03-m06-permission-gated-web-fallback/project\"}\ncorrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}\nadaptive-router = {path = \"../../ai-d03-m03-adaptive-query-router/project\"}\nlocal-retrieval = {path = \"../../ai-d03-m02-local-embedding-retrieval/project\"}\ndocument-grader = {path = \"../../ai-d03-m04-batch-document-relevance-grader/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\n\n[project.scripts]\nadaptive-rag = \"adaptive_rag_graph.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/adaptive_rag_graph/__init__.py",
      "kind": "file",
      "title": "Create the importable package initializer",
      "path": "src/adaptive_rag_graph/__init__.py",
      "blockId": null,
      "phase": "01 · Package foundations",
      "snapshot": "",
      "command": "touch src/adaptive_rag_graph/__init__.py",
      "output": "Expected: empty src/adaptive_rag_graph/__init__.py created."
    },
    {
      "id": "step:17",
      "kind": "block",
      "title": "Expose the new package version",
      "path": "src/adaptive_rag_graph/__init__.py",
      "blockId": "src/adaptive_rag_graph/__init__.py#block1",
      "phase": "01 · Package foundations",
      "snapshot": "__version__ = \"0.1.0\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/adaptive_rag_graph/state.py",
      "kind": "file",
      "title": "Create typed state and execution limits",
      "path": "src/adaptive_rag_graph/state.py",
      "blockId": null,
      "phase": "02 · Typed state and limits",
      "snapshot": "",
      "command": "touch src/adaptive_rag_graph/state.py",
      "output": "Expected: empty src/adaptive_rag_graph/state.py created."
    },
    {
      "id": "step:19",
      "kind": "block",
      "title": "Import record and reducer tools",
      "path": "src/adaptive_rag_graph/state.py",
      "blockId": "src/adaptive_rag_graph/state.py#block1",
      "phase": "02 · Typed state and limits",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, Literal, TypedDict\nfrom document_grader.schema import GradingState\nfrom grounded_draft.schema import DraftResult\nfrom local_retrieval.retrieval import SearchReply\nfrom web_fallback.schema import FallbackState\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:20",
      "kind": "block",
      "title": "Declare independent and global ceilings",
      "path": "src/adaptive_rag_graph/state.py",
      "blockId": "src/adaptive_rag_graph/state.py#block2",
      "phase": "02 · Typed state and limits",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, Literal, TypedDict\nfrom document_grader.schema import GradingState\nfrom grounded_draft.schema import DraftResult\nfrom local_retrieval.retrieval import SearchReply\nfrom web_fallback.schema import FallbackState\n\nMAX_RETRIES = 2\nMAX_REWRITES = 1\nMAX_REGENS = 2\nMAX_RETRIEVALS = 2\nMAX_WEB_GATES = 1\nMAX_MODEL_CALLS = 14\nRECURSION_LIMIT = 24\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:21",
      "kind": "block",
      "title": "Define the content-free trace event",
      "path": "src/adaptive_rag_graph/state.py",
      "blockId": "src/adaptive_rag_graph/state.py#block3",
      "phase": "02 · Typed state and limits",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, Literal, TypedDict\nfrom document_grader.schema import GradingState\nfrom grounded_draft.schema import DraftResult\nfrom local_retrieval.retrieval import SearchReply\nfrom web_fallback.schema import FallbackState\n\nMAX_RETRIES = 2\nMAX_REWRITES = 1\nMAX_REGENS = 2\nMAX_RETRIEVALS = 2\nMAX_WEB_GATES = 1\nMAX_MODEL_CALLS = 14\nRECURSION_LIMIT = 24\n\n\n@dataclass(frozen=True)\nclass TraceEvent:\n    node: str\n    outcome: str\n    model_calls: int\n    relevant_count: int | None = None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:22",
      "kind": "block",
      "title": "Type the input and intermediate results",
      "path": "src/adaptive_rag_graph/state.py",
      "blockId": "src/adaptive_rag_graph/state.py#block4",
      "phase": "02 · Typed state and limits",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, Literal, TypedDict\nfrom document_grader.schema import GradingState\nfrom grounded_draft.schema import DraftResult\nfrom local_retrieval.retrieval import SearchReply\nfrom web_fallback.schema import FallbackState\n\nMAX_RETRIES = 2\nMAX_REWRITES = 1\nMAX_REGENS = 2\nMAX_RETRIEVALS = 2\nMAX_WEB_GATES = 1\nMAX_MODEL_CALLS = 14\nRECURSION_LIMIT = 24\n\n\n@dataclass(frozen=True)\nclass TraceEvent:\n    node: str\n    outcome: str\n    model_calls: int\n    relevant_count: int | None = None\n\n\nclass RagState(TypedDict):\n    question: str\n    query: str\n    route: str\n    source: FallbackState | None\n    search: SearchReply | None\n    grading: GradingState | None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:23",
      "kind": "block",
      "title": "Type the accepted candidate and correction counters",
      "path": "src/adaptive_rag_graph/state.py",
      "blockId": "src/adaptive_rag_graph/state.py#block5",
      "phase": "02 · Typed state and limits",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, Literal, TypedDict\nfrom document_grader.schema import GradingState\nfrom grounded_draft.schema import DraftResult\nfrom local_retrieval.retrieval import SearchReply\nfrom web_fallback.schema import FallbackState\n\nMAX_RETRIES = 2\nMAX_REWRITES = 1\nMAX_REGENS = 2\nMAX_RETRIEVALS = 2\nMAX_WEB_GATES = 1\nMAX_MODEL_CALLS = 14\nRECURSION_LIMIT = 24\n\n\n@dataclass(frozen=True)\nclass TraceEvent:\n    node: str\n    outcome: str\n    model_calls: int\n    relevant_count: int | None = None\n\n\nclass RagState(TypedDict):\n    question: str\n    query: str\n    route: str\n    source: FallbackState | None\n    search: SearchReply | None\n    grading: GradingState | None\n    draft: DraftResult | None\n    answer: str | None\n    status: Literal[\"pending\", \"accepted\", \"refused\"]\n    reason: str\n    rewrites: int\n    regenerations: int\n    retrievals: int\n    web_gates: int\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:24",
      "kind": "block",
      "title": "Type the graph edge and append-only path",
      "path": "src/adaptive_rag_graph/state.py",
      "blockId": "src/adaptive_rag_graph/state.py#block6",
      "phase": "02 · Typed state and limits",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, Literal, TypedDict\nfrom document_grader.schema import GradingState\nfrom grounded_draft.schema import DraftResult\nfrom local_retrieval.retrieval import SearchReply\nfrom web_fallback.schema import FallbackState\n\nMAX_RETRIES = 2\nMAX_REWRITES = 1\nMAX_REGENS = 2\nMAX_RETRIEVALS = 2\nMAX_WEB_GATES = 1\nMAX_MODEL_CALLS = 14\nRECURSION_LIMIT = 24\n\n\n@dataclass(frozen=True)\nclass TraceEvent:\n    node: str\n    outcome: str\n    model_calls: int\n    relevant_count: int | None = None\n\n\nclass RagState(TypedDict):\n    question: str\n    query: str\n    route: str\n    source: FallbackState | None\n    search: SearchReply | None\n    grading: GradingState | None\n    draft: DraftResult | None\n    answer: str | None\n    status: Literal[\"pending\", \"accepted\", \"refused\"]\n    reason: str\n    rewrites: int\n    regenerations: int\n    retrievals: int\n    web_gates: int\n    web_calls: int\n    next_node: str\n    trace: Annotated[list[TraceEvent], add]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:25",
      "kind": "block",
      "title": "Initialize private state and counters",
      "path": "src/adaptive_rag_graph/state.py",
      "blockId": "src/adaptive_rag_graph/state.py#block7",
      "phase": "02 · Typed state and limits",
      "snapshot": "from dataclasses import dataclass\nfrom operator import add\nfrom typing import Annotated, Literal, TypedDict\nfrom document_grader.schema import GradingState\nfrom grounded_draft.schema import DraftResult\nfrom local_retrieval.retrieval import SearchReply\nfrom web_fallback.schema import FallbackState\n\nMAX_RETRIES = 2\nMAX_REWRITES = 1\nMAX_REGENS = 2\nMAX_RETRIEVALS = 2\nMAX_WEB_GATES = 1\nMAX_MODEL_CALLS = 14\nRECURSION_LIMIT = 24\n\n\n@dataclass(frozen=True)\nclass TraceEvent:\n    node: str\n    outcome: str\n    model_calls: int\n    relevant_count: int | None = None\n\n\nclass RagState(TypedDict):\n    question: str\n    query: str\n    route: str\n    source: FallbackState | None\n    search: SearchReply | None\n    grading: GradingState | None\n    draft: DraftResult | None\n    answer: str | None\n    status: Literal[\"pending\", \"accepted\", \"refused\"]\n    reason: str\n    rewrites: int\n    regenerations: int\n    retrievals: int\n    web_gates: int\n    web_calls: int\n    next_node: str\n    trace: Annotated[list[TraceEvent], add]\n\n\ndef initial_state(question: str) -> RagState:\n    return dict(question=question, query=question, route=\"unrouted\", source=None,\n                search=None, grading=None, draft=None, answer=None,\n                status=\"pending\", reason=\"pending\", rewrites=0, regenerations=0,\n                retrievals=0, web_gates=0, web_calls=0, next_node=\"route\", trace=[])\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/adaptive_rag_graph/budget.py",
      "kind": "file",
      "title": "Create per-run chat budget",
      "path": "src/adaptive_rag_graph/budget.py",
      "blockId": null,
      "phase": "02 · Typed state and limits",
      "snapshot": "",
      "command": "touch src/adaptive_rag_graph/budget.py",
      "output": "Expected: empty src/adaptive_rag_graph/budget.py created."
    },
    {
      "id": "step:27",
      "kind": "block",
      "title": "Define the independent cap exception",
      "path": "src/adaptive_rag_graph/budget.py",
      "blockId": "src/adaptive_rag_graph/budget.py#block1",
      "phase": "02 · Typed state and limits",
      "snapshot": "from switchable_llm.adapter import Adapter\n\nclass ModelLimitReached(RuntimeError):\n    pass\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:28",
      "kind": "block",
      "title": "Wrap the actual configured model adapter",
      "path": "src/adaptive_rag_graph/budget.py",
      "blockId": "src/adaptive_rag_graph/budget.py#block2",
      "phase": "02 · Typed state and limits",
      "snapshot": "from switchable_llm.adapter import Adapter\n\nclass ModelLimitReached(RuntimeError):\n    pass\n\n\nclass BudgetedAdapter(Adapter):\n    def __init__(self, base: Adapter, limit: int):\n        super().__init__(base.settings, base.client, base.mode)\n        self.base, self.limit, self.calls = base, limit, 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:29",
      "kind": "block",
      "title": "Count before each permitted request",
      "path": "src/adaptive_rag_graph/budget.py",
      "blockId": "src/adaptive_rag_graph/budget.py#block3",
      "phase": "02 · Typed state and limits",
      "snapshot": "from switchable_llm.adapter import Adapter\n\nclass ModelLimitReached(RuntimeError):\n    pass\n\n\nclass BudgetedAdapter(Adapter):\n    def __init__(self, base: Adapter, limit: int):\n        super().__init__(base.settings, base.client, base.mode)\n        self.base, self.limit, self.calls = base, limit, 0\n    def ask(self, prompt: str, structured: bool = False):\n        if self.calls >= self.limit:\n            raise ModelLimitReached()\n        self.calls += 1\n        return self.base.ask(prompt, structured=structured)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/adaptive_rag_graph/nodes.py",
      "kind": "file",
      "title": "Create actual graph node operations",
      "path": "src/adaptive_rag_graph/nodes.py",
      "blockId": null,
      "phase": "03 · Graph nodes and edges",
      "snapshot": "",
      "command": "touch src/adaptive_rag_graph/nodes.py",
      "output": "Expected: empty src/adaptive_rag_graph/nodes.py created."
    },
    {
      "id": "step:31",
      "kind": "block",
      "title": "Import the actual previous operations",
      "path": "src/adaptive_rag_graph/nodes.py",
      "blockId": "src/adaptive_rag_graph/nodes.py#block1",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:32",
      "kind": "block",
      "title": "Import local and web evidence interfaces",
      "path": "src/adaptive_rag_graph/nodes.py",
      "blockId": "src/adaptive_rag_graph/nodes.py#block2",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:33",
      "kind": "block",
      "title": "Centralize correction budget checks",
      "path": "src/adaptive_rag_graph/nodes.py",
      "blockId": "src/adaptive_rag_graph/nodes.py#block3",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:34",
      "kind": "block",
      "title": "Keep runtime dependencies private and initialize lazy index",
      "path": "src/adaptive_rag_graph/nodes.py",
      "blockId": "src/adaptive_rag_graph/nodes.py#block4",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:35",
      "kind": "block",
      "title": "Build safe trace events and refusal updates",
      "path": "src/adaptive_rag_graph/nodes.py",
      "blockId": "src/adaptive_rag_graph/nodes.py#block5",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:36",
      "kind": "block",
      "title": "Run the actual adaptive router",
      "path": "src/adaptive_rag_graph/nodes.py",
      "blockId": "src/adaptive_rag_graph/nodes.py#block6",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n\n    def route(self, s: RagState):\n        res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)\n        route = res.route.datasource\n        source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        if route == \"direct\":\n            source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)\n        target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]\n        return self.event(\"route\", res.reason, target, route=route, source=source)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:37",
      "kind": "block",
      "title": "Cap and execute actual local retrieval",
      "path": "src/adaptive_rag_graph/nodes.py",
      "blockId": "src/adaptive_rag_graph/nodes.py#block7",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n\n    def route(self, s: RagState):\n        res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)\n        route = res.route.datasource\n        source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        if route == \"direct\":\n            source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)\n        target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]\n        return self.event(\"route\", res.reason, target, route=route, source=source)\n\n    def retrieve(self, s: RagState):\n        if s[\"retrievals\"] >= MAX_RETRIEVALS:\n            return self.refuse(\"retrieve\", \"retrieval_limit\")\n        count = s[\"retrievals\"] + 1\n        try:\n            if self.index is None:\n                self.index = build_index(self.chunks, self.embeddings)\n            search = retrieve(self.index, s[\"query\"], self.embeddings, self.adapter.settings)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:38",
      "kind": "block",
      "title": "Record retrieval outcome and clear stale evidence",
      "path": "src/adaptive_rag_graph/nodes.py",
      "blockId": "src/adaptive_rag_graph/nodes.py#block8",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n\n    def route(self, s: RagState):\n        res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)\n        route = res.route.datasource\n        source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        if route == \"direct\":\n            source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)\n        target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]\n        return self.event(\"route\", res.reason, target, route=route, source=source)\n\n    def retrieve(self, s: RagState):\n        if s[\"retrievals\"] >= MAX_RETRIEVALS:\n            return self.refuse(\"retrieve\", \"retrieval_limit\")\n        count = s[\"retrievals\"] + 1\n        try:\n            if self.index is None:\n                self.index = build_index(self.chunks, self.embeddings)\n            search = retrieve(self.index, s[\"query\"], self.embeddings, self.adapter.settings)\n        except RetrievalError:\n            return self.refuse(\"retrieve\", \"retrieval_failed\", retrievals=count)\n        source = FallbackState(\"vectorstore\", s[\"source\"].routing_reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        return self.event(\"retrieve\", \"ok\", \"grade\", retrievals=count, search=search,\n                          grading=None, draft=None, source=source)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:39",
      "kind": "block",
      "title": "Grade retrieved passages against the original question",
      "path": "src/adaptive_rag_graph/nodes.py",
      "blockId": "src/adaptive_rag_graph/nodes.py#block9",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n\n    def route(self, s: RagState):\n        res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)\n        route = res.route.datasource\n        source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        if route == \"direct\":\n            source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)\n        target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]\n        return self.event(\"route\", res.reason, target, route=route, source=source)\n\n    def retrieve(self, s: RagState):\n        if s[\"retrievals\"] >= MAX_RETRIEVALS:\n            return self.refuse(\"retrieve\", \"retrieval_limit\")\n        count = s[\"retrievals\"] + 1\n        try:\n            if self.index is None:\n                self.index = build_index(self.chunks, self.embeddings)\n            search = retrieve(self.index, s[\"query\"], self.embeddings, self.adapter.settings)\n        except RetrievalError:\n            return self.refuse(\"retrieve\", \"retrieval_failed\", retrievals=count)\n        source = FallbackState(\"vectorstore\", s[\"source\"].routing_reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        return self.event(\"retrieve\", \"ok\", \"grade\", retrievals=count, search=search,\n                          grading=None, draft=None, source=source)\n\n    def grade(self, s: RagState):\n        try:\n            grading = grade_documents(self.adapter, s[\"question\"], s[\"search\"])\n        except (ValueError, RetrievalError):\n            return self.refuse(\"grade\", \"invalid_grade_input\")\n        if grading.status in {\"batch_invalid\", \"backend_error\"}:\n            return self.refuse(\"grade\", \"invalid_batch_grade\", grading=grading)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:40",
      "kind": "block",
      "title": "Select real source-tagged evidence and route weak cases",
      "path": "src/adaptive_rag_graph/nodes.py",
      "blockId": "src/adaptive_rag_graph/nodes.py#block10",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n\n    def route(self, s: RagState):\n        res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)\n        route = res.route.datasource\n        source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        if route == \"direct\":\n            source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)\n        target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]\n        return self.event(\"route\", res.reason, target, route=route, source=source)\n\n    def retrieve(self, s: RagState):\n        if s[\"retrievals\"] >= MAX_RETRIEVALS:\n            return self.refuse(\"retrieve\", \"retrieval_limit\")\n        count = s[\"retrievals\"] + 1\n        try:\n            if self.index is None:\n                self.index = build_index(self.chunks, self.embeddings)\n            search = retrieve(self.index, s[\"query\"], self.embeddings, self.adapter.settings)\n        except RetrievalError:\n            return self.refuse(\"retrieve\", \"retrieval_failed\", retrievals=count)\n        source = FallbackState(\"vectorstore\", s[\"source\"].routing_reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        return self.event(\"retrieve\", \"ok\", \"grade\", retrievals=count, search=search,\n                          grading=None, draft=None, source=source)\n\n    def grade(self, s: RagState):\n        try:\n            grading = grade_documents(self.adapter, s[\"question\"], s[\"search\"])\n        except (ValueError, RetrievalError):\n            return self.refuse(\"grade\", \"invalid_grade_input\")\n        if grading.status in {\"batch_invalid\", \"backend_error\"}:\n            return self.refuse(\"grade\", \"invalid_batch_grade\", grading=grading)\n        evidence = tuple(Evidence(h.id, \"local\", h.text, file=h.file, page=h.page, score=h.score)\n                         for h in grading.relevant_hits)\n        enough = grading.relevant_count >= MIN_RELEVANT\n        source = replace(s[\"source\"], local_status=\"sufficient\" if enough else \"weak_evidence\",\n                         local_evidence=evidence, status=\"local_evidence\" if enough else \"refused\",\n                         reason=\"local_sufficient\" if enough else \"weak_evidence\")\n        target = \"draft\" if enough else \"rewrite\" if can_rewrite(s) else \"web\"\n        return self.event(\"grade\", source.reason, target, relevant=grading.relevant_count, grading=grading, source=source)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:41",
      "kind": "block",
      "title": "Perform at most one actual corrective rewrite",
      "path": "src/adaptive_rag_graph/nodes.py",
      "blockId": "src/adaptive_rag_graph/nodes.py#block11",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n\n    def route(self, s: RagState):\n        res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)\n        route = res.route.datasource\n        source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        if route == \"direct\":\n            source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)\n        target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]\n        return self.event(\"route\", res.reason, target, route=route, source=source)\n\n    def retrieve(self, s: RagState):\n        if s[\"retrievals\"] >= MAX_RETRIEVALS:\n            return self.refuse(\"retrieve\", \"retrieval_limit\")\n        count = s[\"retrievals\"] + 1\n        try:\n            if self.index is None:\n                self.index = build_index(self.chunks, self.embeddings)\n            search = retrieve(self.index, s[\"query\"], self.embeddings, self.adapter.settings)\n        except RetrievalError:\n            return self.refuse(\"retrieve\", \"retrieval_failed\", retrievals=count)\n        source = FallbackState(\"vectorstore\", s[\"source\"].routing_reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        return self.event(\"retrieve\", \"ok\", \"grade\", retrievals=count, search=search,\n                          grading=None, draft=None, source=source)\n\n    def grade(self, s: RagState):\n        try:\n            grading = grade_documents(self.adapter, s[\"question\"], s[\"search\"])\n        except (ValueError, RetrievalError):\n            return self.refuse(\"grade\", \"invalid_grade_input\")\n        if grading.status in {\"batch_invalid\", \"backend_error\"}:\n            return self.refuse(\"grade\", \"invalid_batch_grade\", grading=grading)\n        evidence = tuple(Evidence(h.id, \"local\", h.text, file=h.file, page=h.page, score=h.score)\n                         for h in grading.relevant_hits)\n        enough = grading.relevant_count >= MIN_RELEVANT\n        source = replace(s[\"source\"], local_status=\"sufficient\" if enough else \"weak_evidence\",\n                         local_evidence=evidence, status=\"local_evidence\" if enough else \"refused\",\n                         reason=\"local_sufficient\" if enough else \"weak_evidence\")\n        target = \"draft\" if enough else \"rewrite\" if can_rewrite(s) else \"web\"\n        return self.event(\"grade\", source.reason, target, relevant=grading.relevant_count, grading=grading, source=source)\n\n    def rewrite(self, s: RagState):\n        if not can_rewrite(s):\n            return self.refuse(\"rewrite\", \"rewrite_credit_exhausted\")\n        proposal = rewrite_once(self.adapter, s[\"question\"], s[\"grading\"].relevant_hits)\n        count = s[\"rewrites\"] + 1\n        if proposal.query is None:\n            return self.event(\"rewrite\", \"rewrite_\" + proposal.status, \"web\", rewrites=count)\n        return self.event(\"rewrite\", \"rewrite_ok\", \"retrieve\", query=proposal.query, rewrites=count)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:42",
      "kind": "block",
      "title": "Enforce one web gate entry and use the original query",
      "path": "src/adaptive_rag_graph/nodes.py",
      "blockId": "src/adaptive_rag_graph/nodes.py#block12",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n\n    def route(self, s: RagState):\n        res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)\n        route = res.route.datasource\n        source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        if route == \"direct\":\n            source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)\n        target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]\n        return self.event(\"route\", res.reason, target, route=route, source=source)\n\n    def retrieve(self, s: RagState):\n        if s[\"retrievals\"] >= MAX_RETRIEVALS:\n            return self.refuse(\"retrieve\", \"retrieval_limit\")\n        count = s[\"retrievals\"] + 1\n        try:\n            if self.index is None:\n                self.index = build_index(self.chunks, self.embeddings)\n            search = retrieve(self.index, s[\"query\"], self.embeddings, self.adapter.settings)\n        except RetrievalError:\n            return self.refuse(\"retrieve\", \"retrieval_failed\", retrievals=count)\n        source = FallbackState(\"vectorstore\", s[\"source\"].routing_reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        return self.event(\"retrieve\", \"ok\", \"grade\", retrievals=count, search=search,\n                          grading=None, draft=None, source=source)\n\n    def grade(self, s: RagState):\n        try:\n            grading = grade_documents(self.adapter, s[\"question\"], s[\"search\"])\n        except (ValueError, RetrievalError):\n            return self.refuse(\"grade\", \"invalid_grade_input\")\n        if grading.status in {\"batch_invalid\", \"backend_error\"}:\n            return self.refuse(\"grade\", \"invalid_batch_grade\", grading=grading)\n        evidence = tuple(Evidence(h.id, \"local\", h.text, file=h.file, page=h.page, score=h.score)\n                         for h in grading.relevant_hits)\n        enough = grading.relevant_count >= MIN_RELEVANT\n        source = replace(s[\"source\"], local_status=\"sufficient\" if enough else \"weak_evidence\",\n                         local_evidence=evidence, status=\"local_evidence\" if enough else \"refused\",\n                         reason=\"local_sufficient\" if enough else \"weak_evidence\")\n        target = \"draft\" if enough else \"rewrite\" if can_rewrite(s) else \"web\"\n        return self.event(\"grade\", source.reason, target, relevant=grading.relevant_count, grading=grading, source=source)\n\n    def rewrite(self, s: RagState):\n        if not can_rewrite(s):\n            return self.refuse(\"rewrite\", \"rewrite_credit_exhausted\")\n        proposal = rewrite_once(self.adapter, s[\"question\"], s[\"grading\"].relevant_hits)\n        count = s[\"rewrites\"] + 1\n        if proposal.query is None:\n            return self.event(\"rewrite\", \"rewrite_\" + proposal.status, \"web\", rewrites=count)\n        return self.event(\"rewrite\", \"rewrite_ok\", \"retrieve\", query=proposal.query, rewrites=count)\n\n    def web(self, s: RagState):\n        if s[\"web_gates\"] >= MAX_WEB_GATES:\n            return self.refuse(\"web\", \"web_gate_exhausted\")\n        source = guarded_search(s[\"question\"], s[\"source\"], self.open_search)\n        updates = dict(source=source, web_gates=s[\"web_gates\"]+1, web_calls=source.web_calls)\n        if source.status != \"web_evidence\":\n            return self.refuse(\"web\", source.reason, **updates)\n        return self.event(\"web\", \"permitted_web_candidates\", \"draft\", **updates)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:43",
      "kind": "block",
      "title": "Run actual independent draft validation",
      "path": "src/adaptive_rag_graph/nodes.py",
      "blockId": "src/adaptive_rag_graph/nodes.py#block13",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n\n    def route(self, s: RagState):\n        res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)\n        route = res.route.datasource\n        source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        if route == \"direct\":\n            source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)\n        target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]\n        return self.event(\"route\", res.reason, target, route=route, source=source)\n\n    def retrieve(self, s: RagState):\n        if s[\"retrievals\"] >= MAX_RETRIEVALS:\n            return self.refuse(\"retrieve\", \"retrieval_limit\")\n        count = s[\"retrievals\"] + 1\n        try:\n            if self.index is None:\n                self.index = build_index(self.chunks, self.embeddings)\n            search = retrieve(self.index, s[\"query\"], self.embeddings, self.adapter.settings)\n        except RetrievalError:\n            return self.refuse(\"retrieve\", \"retrieval_failed\", retrievals=count)\n        source = FallbackState(\"vectorstore\", s[\"source\"].routing_reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        return self.event(\"retrieve\", \"ok\", \"grade\", retrievals=count, search=search,\n                          grading=None, draft=None, source=source)\n\n    def grade(self, s: RagState):\n        try:\n            grading = grade_documents(self.adapter, s[\"question\"], s[\"search\"])\n        except (ValueError, RetrievalError):\n            return self.refuse(\"grade\", \"invalid_grade_input\")\n        if grading.status in {\"batch_invalid\", \"backend_error\"}:\n            return self.refuse(\"grade\", \"invalid_batch_grade\", grading=grading)\n        evidence = tuple(Evidence(h.id, \"local\", h.text, file=h.file, page=h.page, score=h.score)\n                         for h in grading.relevant_hits)\n        enough = grading.relevant_count >= MIN_RELEVANT\n        source = replace(s[\"source\"], local_status=\"sufficient\" if enough else \"weak_evidence\",\n                         local_evidence=evidence, status=\"local_evidence\" if enough else \"refused\",\n                         reason=\"local_sufficient\" if enough else \"weak_evidence\")\n        target = \"draft\" if enough else \"rewrite\" if can_rewrite(s) else \"web\"\n        return self.event(\"grade\", source.reason, target, relevant=grading.relevant_count, grading=grading, source=source)\n\n    def rewrite(self, s: RagState):\n        if not can_rewrite(s):\n            return self.refuse(\"rewrite\", \"rewrite_credit_exhausted\")\n        proposal = rewrite_once(self.adapter, s[\"question\"], s[\"grading\"].relevant_hits)\n        count = s[\"rewrites\"] + 1\n        if proposal.query is None:\n            return self.event(\"rewrite\", \"rewrite_\" + proposal.status, \"web\", rewrites=count)\n        return self.event(\"rewrite\", \"rewrite_ok\", \"retrieve\", query=proposal.query, rewrites=count)\n\n    def web(self, s: RagState):\n        if s[\"web_gates\"] >= MAX_WEB_GATES:\n            return self.refuse(\"web\", \"web_gate_exhausted\")\n        source = guarded_search(s[\"question\"], s[\"source\"], self.open_search)\n        updates = dict(source=source, web_gates=s[\"web_gates\"]+1, web_calls=source.web_calls)\n        if source.status != \"web_evidence\":\n            return self.refuse(\"web\", source.reason, **updates)\n        return self.event(\"web\", \"permitted_web_candidates\", \"draft\", **updates)\n\n    def draft(self, s: RagState):\n        draft = generate_and_grade(self.adapter, s[\"question\"], s[\"source\"])\n        if draft.status in {\"grounded\", \"direct_valid\"}:\n            return self.event(\"draft\", draft.status, \"usefulness\", draft=draft)\n        if draft.status == \"invalid\" and can_regenerate(s):\n            return self.event(\"draft\", draft.reason, \"regenerate\", draft=draft)\n        reason = \"correction_budget_exhausted\" if draft.status == \"invalid\" else draft.reason\n        return self.refuse(\"draft\", reason, draft=draft)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:44",
      "kind": "block",
      "title": "Count regeneration as its own corrective action",
      "path": "src/adaptive_rag_graph/nodes.py",
      "blockId": "src/adaptive_rag_graph/nodes.py#block14",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n\n    def route(self, s: RagState):\n        res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)\n        route = res.route.datasource\n        source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        if route == \"direct\":\n            source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)\n        target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]\n        return self.event(\"route\", res.reason, target, route=route, source=source)\n\n    def retrieve(self, s: RagState):\n        if s[\"retrievals\"] >= MAX_RETRIEVALS:\n            return self.refuse(\"retrieve\", \"retrieval_limit\")\n        count = s[\"retrievals\"] + 1\n        try:\n            if self.index is None:\n                self.index = build_index(self.chunks, self.embeddings)\n            search = retrieve(self.index, s[\"query\"], self.embeddings, self.adapter.settings)\n        except RetrievalError:\n            return self.refuse(\"retrieve\", \"retrieval_failed\", retrievals=count)\n        source = FallbackState(\"vectorstore\", s[\"source\"].routing_reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        return self.event(\"retrieve\", \"ok\", \"grade\", retrievals=count, search=search,\n                          grading=None, draft=None, source=source)\n\n    def grade(self, s: RagState):\n        try:\n            grading = grade_documents(self.adapter, s[\"question\"], s[\"search\"])\n        except (ValueError, RetrievalError):\n            return self.refuse(\"grade\", \"invalid_grade_input\")\n        if grading.status in {\"batch_invalid\", \"backend_error\"}:\n            return self.refuse(\"grade\", \"invalid_batch_grade\", grading=grading)\n        evidence = tuple(Evidence(h.id, \"local\", h.text, file=h.file, page=h.page, score=h.score)\n                         for h in grading.relevant_hits)\n        enough = grading.relevant_count >= MIN_RELEVANT\n        source = replace(s[\"source\"], local_status=\"sufficient\" if enough else \"weak_evidence\",\n                         local_evidence=evidence, status=\"local_evidence\" if enough else \"refused\",\n                         reason=\"local_sufficient\" if enough else \"weak_evidence\")\n        target = \"draft\" if enough else \"rewrite\" if can_rewrite(s) else \"web\"\n        return self.event(\"grade\", source.reason, target, relevant=grading.relevant_count, grading=grading, source=source)\n\n    def rewrite(self, s: RagState):\n        if not can_rewrite(s):\n            return self.refuse(\"rewrite\", \"rewrite_credit_exhausted\")\n        proposal = rewrite_once(self.adapter, s[\"question\"], s[\"grading\"].relevant_hits)\n        count = s[\"rewrites\"] + 1\n        if proposal.query is None:\n            return self.event(\"rewrite\", \"rewrite_\" + proposal.status, \"web\", rewrites=count)\n        return self.event(\"rewrite\", \"rewrite_ok\", \"retrieve\", query=proposal.query, rewrites=count)\n\n    def web(self, s: RagState):\n        if s[\"web_gates\"] >= MAX_WEB_GATES:\n            return self.refuse(\"web\", \"web_gate_exhausted\")\n        source = guarded_search(s[\"question\"], s[\"source\"], self.open_search)\n        updates = dict(source=source, web_gates=s[\"web_gates\"]+1, web_calls=source.web_calls)\n        if source.status != \"web_evidence\":\n            return self.refuse(\"web\", source.reason, **updates)\n        return self.event(\"web\", \"permitted_web_candidates\", \"draft\", **updates)\n\n    def draft(self, s: RagState):\n        draft = generate_and_grade(self.adapter, s[\"question\"], s[\"source\"])\n        if draft.status in {\"grounded\", \"direct_valid\"}:\n            return self.event(\"draft\", draft.status, \"usefulness\", draft=draft)\n        if draft.status == \"invalid\" and can_regenerate(s):\n            return self.event(\"draft\", draft.reason, \"regenerate\", draft=draft)\n        reason = \"correction_budget_exhausted\" if draft.status == \"invalid\" else draft.reason\n        return self.refuse(\"draft\", reason, draft=draft)\n\n    def regenerate(self, s: RagState):\n        if not can_regenerate(s):\n            return self.refuse(\"regenerate\", \"correction_budget_exhausted\")\n        return self.event(\"regenerate\", \"regeneration_reserved\", \"draft\",\n                          regenerations=s[\"regenerations\"]+1, draft=None)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:45",
      "kind": "block",
      "title": "Judge usefulness and share the remaining correction budget",
      "path": "src/adaptive_rag_graph/nodes.py",
      "blockId": "src/adaptive_rag_graph/nodes.py#block15",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n\n    def route(self, s: RagState):\n        res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)\n        route = res.route.datasource\n        source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        if route == \"direct\":\n            source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)\n        target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]\n        return self.event(\"route\", res.reason, target, route=route, source=source)\n\n    def retrieve(self, s: RagState):\n        if s[\"retrievals\"] >= MAX_RETRIEVALS:\n            return self.refuse(\"retrieve\", \"retrieval_limit\")\n        count = s[\"retrievals\"] + 1\n        try:\n            if self.index is None:\n                self.index = build_index(self.chunks, self.embeddings)\n            search = retrieve(self.index, s[\"query\"], self.embeddings, self.adapter.settings)\n        except RetrievalError:\n            return self.refuse(\"retrieve\", \"retrieval_failed\", retrievals=count)\n        source = FallbackState(\"vectorstore\", s[\"source\"].routing_reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        return self.event(\"retrieve\", \"ok\", \"grade\", retrievals=count, search=search,\n                          grading=None, draft=None, source=source)\n\n    def grade(self, s: RagState):\n        try:\n            grading = grade_documents(self.adapter, s[\"question\"], s[\"search\"])\n        except (ValueError, RetrievalError):\n            return self.refuse(\"grade\", \"invalid_grade_input\")\n        if grading.status in {\"batch_invalid\", \"backend_error\"}:\n            return self.refuse(\"grade\", \"invalid_batch_grade\", grading=grading)\n        evidence = tuple(Evidence(h.id, \"local\", h.text, file=h.file, page=h.page, score=h.score)\n                         for h in grading.relevant_hits)\n        enough = grading.relevant_count >= MIN_RELEVANT\n        source = replace(s[\"source\"], local_status=\"sufficient\" if enough else \"weak_evidence\",\n                         local_evidence=evidence, status=\"local_evidence\" if enough else \"refused\",\n                         reason=\"local_sufficient\" if enough else \"weak_evidence\")\n        target = \"draft\" if enough else \"rewrite\" if can_rewrite(s) else \"web\"\n        return self.event(\"grade\", source.reason, target, relevant=grading.relevant_count, grading=grading, source=source)\n\n    def rewrite(self, s: RagState):\n        if not can_rewrite(s):\n            return self.refuse(\"rewrite\", \"rewrite_credit_exhausted\")\n        proposal = rewrite_once(self.adapter, s[\"question\"], s[\"grading\"].relevant_hits)\n        count = s[\"rewrites\"] + 1\n        if proposal.query is None:\n            return self.event(\"rewrite\", \"rewrite_\" + proposal.status, \"web\", rewrites=count)\n        return self.event(\"rewrite\", \"rewrite_ok\", \"retrieve\", query=proposal.query, rewrites=count)\n\n    def web(self, s: RagState):\n        if s[\"web_gates\"] >= MAX_WEB_GATES:\n            return self.refuse(\"web\", \"web_gate_exhausted\")\n        source = guarded_search(s[\"question\"], s[\"source\"], self.open_search)\n        updates = dict(source=source, web_gates=s[\"web_gates\"]+1, web_calls=source.web_calls)\n        if source.status != \"web_evidence\":\n            return self.refuse(\"web\", source.reason, **updates)\n        return self.event(\"web\", \"permitted_web_candidates\", \"draft\", **updates)\n\n    def draft(self, s: RagState):\n        draft = generate_and_grade(self.adapter, s[\"question\"], s[\"source\"])\n        if draft.status in {\"grounded\", \"direct_valid\"}:\n            return self.event(\"draft\", draft.status, \"usefulness\", draft=draft)\n        if draft.status == \"invalid\" and can_regenerate(s):\n            return self.event(\"draft\", draft.reason, \"regenerate\", draft=draft)\n        reason = \"correction_budget_exhausted\" if draft.status == \"invalid\" else draft.reason\n        return self.refuse(\"draft\", reason, draft=draft)\n\n    def regenerate(self, s: RagState):\n        if not can_regenerate(s):\n            return self.refuse(\"regenerate\", \"correction_budget_exhausted\")\n        return self.event(\"regenerate\", \"regeneration_reserved\", \"draft\",\n                          regenerations=s[\"regenerations\"]+1, draft=None)\n\n    def usefulness(self, s: RagState):\n        decision = grade_usefulness(self.adapter, s[\"draft\"], rewrite_credit=int(can_rewrite(s)))\n        count = s[\"rewrites\"] + decision.rewrite_attempts\n        if decision.status == \"useful\":\n            return self.event(\"usefulness\", \"useful_by_judge\", \"finish\", status=\"accepted\",\n                              reason=\"useful_by_judge\", answer=decision.answer, rewrites=count)\n        if decision.status == \"rewrite_ready\":\n            return self.event(\"usefulness\", \"unhelpful_rewrite_ready\", \"retrieve\", query=decision.rewritten_query, rewrites=count)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:46",
      "kind": "block",
      "title": "Handle negative and malformed usefulness and finalize",
      "path": "src/adaptive_rag_graph/nodes.py",
      "blockId": "src/adaptive_rag_graph/nodes.py#block16",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import replace\nfrom adaptive_router.router import route_query\nfrom answer_usefulness.grader import grade_usefulness\nfrom corrective_retrieval.pipeline import MIN_RELEVANT\nfrom corrective_retrieval.rewrite import rewrite_once\nfrom document_grader.grader import grade_documents\nfrom grounded_draft.pipeline import generate_and_grade\nfrom local_retrieval.embeddings import CheckedEmbeddings\nfrom local_retrieval.records import Chunk, RetrievalError\nfrom local_retrieval.retrieval import build_index, retrieve\nfrom web_fallback.gate import ProviderFactory, guarded_search\nfrom web_fallback.schema import Evidence, FallbackState\nfrom .budget import BudgetedAdapter\nfrom .state import RagState, TraceEvent\nfrom .state import MAX_RETRIES, MAX_REWRITES, MAX_REGENS, MAX_RETRIEVALS, MAX_WEB_GATES\n\ndef can_rewrite(s: RagState) -> bool:\n    return s[\"rewrites\"] < MAX_REWRITES and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\ndef can_regenerate(s: RagState) -> bool:\n    return s[\"regenerations\"] < MAX_REGENS and s[\"rewrites\"] + s[\"regenerations\"] < MAX_RETRIES\n\n\nclass Nodes:\n    def __init__(self, adapter: BudgetedAdapter, chunks: tuple[Chunk, ...],\n                 embeddings: CheckedEmbeddings, open_search: ProviderFactory, allow_web: bool):\n        self.adapter, self.chunks = adapter, chunks\n        self.embeddings, self.open_search, self.allow_web = embeddings, open_search, allow_web\n        self.index = None\n\n    def event(self, node, outcome, next_node, *, relevant=None, **updates):\n        return dict(next_node=next_node, trace=[TraceEvent(node, outcome, self.adapter.calls, relevant)], **updates)\n\n    def refuse(self, node, reason, **updates):\n        return self.event(node, reason, \"finish\", status=\"refused\", reason=reason, answer=None, **updates)\n\n    def route(self, s: RagState):\n        res = route_query(self.adapter, s[\"question\"], self.chunks, allow_web=self.allow_web)\n        route = res.route.datasource\n        source = FallbackState(route, res.reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        if route == \"direct\":\n            source = replace(source, status=\"direct\", reason=\"direct_task\", direct_task=res.direct_task)\n        target = {\"direct\":\"draft\", \"vectorstore\":\"retrieve\", \"web\":\"web\"}[route]\n        return self.event(\"route\", res.reason, target, route=route, source=source)\n\n    def retrieve(self, s: RagState):\n        if s[\"retrievals\"] >= MAX_RETRIEVALS:\n            return self.refuse(\"retrieve\", \"retrieval_limit\")\n        count = s[\"retrievals\"] + 1\n        try:\n            if self.index is None:\n                self.index = build_index(self.chunks, self.embeddings)\n            search = retrieve(self.index, s[\"query\"], self.embeddings, self.adapter.settings)\n        except RetrievalError:\n            return self.refuse(\"retrieve\", \"retrieval_failed\", retrievals=count)\n        source = FallbackState(\"vectorstore\", s[\"source\"].routing_reason, self.allow_web, \"refused\", \"no_permitted_evidence\")\n        return self.event(\"retrieve\", \"ok\", \"grade\", retrievals=count, search=search,\n                          grading=None, draft=None, source=source)\n\n    def grade(self, s: RagState):\n        try:\n            grading = grade_documents(self.adapter, s[\"question\"], s[\"search\"])\n        except (ValueError, RetrievalError):\n            return self.refuse(\"grade\", \"invalid_grade_input\")\n        if grading.status in {\"batch_invalid\", \"backend_error\"}:\n            return self.refuse(\"grade\", \"invalid_batch_grade\", grading=grading)\n        evidence = tuple(Evidence(h.id, \"local\", h.text, file=h.file, page=h.page, score=h.score)\n                         for h in grading.relevant_hits)\n        enough = grading.relevant_count >= MIN_RELEVANT\n        source = replace(s[\"source\"], local_status=\"sufficient\" if enough else \"weak_evidence\",\n                         local_evidence=evidence, status=\"local_evidence\" if enough else \"refused\",\n                         reason=\"local_sufficient\" if enough else \"weak_evidence\")\n        target = \"draft\" if enough else \"rewrite\" if can_rewrite(s) else \"web\"\n        return self.event(\"grade\", source.reason, target, relevant=grading.relevant_count, grading=grading, source=source)\n\n    def rewrite(self, s: RagState):\n        if not can_rewrite(s):\n            return self.refuse(\"rewrite\", \"rewrite_credit_exhausted\")\n        proposal = rewrite_once(self.adapter, s[\"question\"], s[\"grading\"].relevant_hits)\n        count = s[\"rewrites\"] + 1\n        if proposal.query is None:\n            return self.event(\"rewrite\", \"rewrite_\" + proposal.status, \"web\", rewrites=count)\n        return self.event(\"rewrite\", \"rewrite_ok\", \"retrieve\", query=proposal.query, rewrites=count)\n\n    def web(self, s: RagState):\n        if s[\"web_gates\"] >= MAX_WEB_GATES:\n            return self.refuse(\"web\", \"web_gate_exhausted\")\n        source = guarded_search(s[\"question\"], s[\"source\"], self.open_search)\n        updates = dict(source=source, web_gates=s[\"web_gates\"]+1, web_calls=source.web_calls)\n        if source.status != \"web_evidence\":\n            return self.refuse(\"web\", source.reason, **updates)\n        return self.event(\"web\", \"permitted_web_candidates\", \"draft\", **updates)\n\n    def draft(self, s: RagState):\n        draft = generate_and_grade(self.adapter, s[\"question\"], s[\"source\"])\n        if draft.status in {\"grounded\", \"direct_valid\"}:\n            return self.event(\"draft\", draft.status, \"usefulness\", draft=draft)\n        if draft.status == \"invalid\" and can_regenerate(s):\n            return self.event(\"draft\", draft.reason, \"regenerate\", draft=draft)\n        reason = \"correction_budget_exhausted\" if draft.status == \"invalid\" else draft.reason\n        return self.refuse(\"draft\", reason, draft=draft)\n\n    def regenerate(self, s: RagState):\n        if not can_regenerate(s):\n            return self.refuse(\"regenerate\", \"correction_budget_exhausted\")\n        return self.event(\"regenerate\", \"regeneration_reserved\", \"draft\",\n                          regenerations=s[\"regenerations\"]+1, draft=None)\n\n    def usefulness(self, s: RagState):\n        decision = grade_usefulness(self.adapter, s[\"draft\"], rewrite_credit=int(can_rewrite(s)))\n        count = s[\"rewrites\"] + decision.rewrite_attempts\n        if decision.status == \"useful\":\n            return self.event(\"usefulness\", \"useful_by_judge\", \"finish\", status=\"accepted\",\n                              reason=\"useful_by_judge\", answer=decision.answer, rewrites=count)\n        if decision.status == \"rewrite_ready\":\n            return self.event(\"usefulness\", \"unhelpful_rewrite_ready\", \"retrieve\", query=decision.rewritten_query, rewrites=count)\n        return self.refuse(\"usefulness\", decision.reason, rewrites=count)\n\n    def finish(self, s: RagState):\n        return self.event(\"finish\", s[\"status\"], \"end\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/adaptive_rag_graph/graph.py",
      "kind": "file",
      "title": "Create LangGraph wiring and execution",
      "path": "src/adaptive_rag_graph/graph.py",
      "blockId": null,
      "phase": "03 · Graph nodes and edges",
      "snapshot": "",
      "command": "touch src/adaptive_rag_graph/graph.py",
      "output": "Expected: empty src/adaptive_rag_graph/graph.py created."
    },
    {
      "id": "step:48",
      "kind": "block",
      "title": "Import actual graph and guard interfaces",
      "path": "src/adaptive_rag_graph/graph.py",
      "blockId": "src/adaptive_rag_graph/graph.py#block1",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import asdict\nfrom time import perf_counter\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import BudgetedAdapter, ModelLimitReached\nfrom .nodes import Nodes\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT, RagState, TraceEvent, initial_state\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:49",
      "kind": "block",
      "title": "Declare explicit allowed outgoing edges",
      "path": "src/adaptive_rag_graph/graph.py",
      "blockId": "src/adaptive_rag_graph/graph.py#block2",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import asdict\nfrom time import perf_counter\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import BudgetedAdapter, ModelLimitReached\nfrom .nodes import Nodes\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT, RagState, TraceEvent, initial_state\n\n\nEDGES = {\n    \"route\": (\"retrieve\", \"web\", \"draft\"),\n    \"retrieve\": (\"grade\", \"finish\"),\n    \"grade\": (\"draft\", \"rewrite\", \"web\", \"finish\"),\n    \"rewrite\": (\"retrieve\", \"web\", \"finish\"),\n    \"web\": (\"draft\", \"finish\"),\n    \"draft\": (\"usefulness\", \"regenerate\", \"finish\"),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:50",
      "kind": "block",
      "title": "Complete correction and terminal edges",
      "path": "src/adaptive_rag_graph/graph.py",
      "blockId": "src/adaptive_rag_graph/graph.py#block3",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import asdict\nfrom time import perf_counter\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import BudgetedAdapter, ModelLimitReached\nfrom .nodes import Nodes\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT, RagState, TraceEvent, initial_state\n\n\nEDGES = {\n    \"route\": (\"retrieve\", \"web\", \"draft\"),\n    \"retrieve\": (\"grade\", \"finish\"),\n    \"grade\": (\"draft\", \"rewrite\", \"web\", \"finish\"),\n    \"rewrite\": (\"retrieve\", \"web\", \"finish\"),\n    \"web\": (\"draft\", \"finish\"),\n    \"draft\": (\"usefulness\", \"regenerate\", \"finish\"),\n    \"regenerate\": (\"draft\", \"finish\"),\n    \"usefulness\": (\"retrieve\", \"finish\"),\n}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:51",
      "kind": "block",
      "title": "Compile a genuine typed StateGraph",
      "path": "src/adaptive_rag_graph/graph.py",
      "blockId": "src/adaptive_rag_graph/graph.py#block4",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import asdict\nfrom time import perf_counter\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import BudgetedAdapter, ModelLimitReached\nfrom .nodes import Nodes\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT, RagState, TraceEvent, initial_state\n\n\nEDGES = {\n    \"route\": (\"retrieve\", \"web\", \"draft\"),\n    \"retrieve\": (\"grade\", \"finish\"),\n    \"grade\": (\"draft\", \"rewrite\", \"web\", \"finish\"),\n    \"rewrite\": (\"retrieve\", \"web\", \"finish\"),\n    \"web\": (\"draft\", \"finish\"),\n    \"draft\": (\"usefulness\", \"regenerate\", \"finish\"),\n    \"regenerate\": (\"draft\", \"finish\"),\n    \"usefulness\": (\"retrieve\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(RagState)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda state: state[\"next_node\"], {t:t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"route\")\n    builder.add_edge(\"finish\", END)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:52",
      "kind": "block",
      "title": "Return the compiled executable graph",
      "path": "src/adaptive_rag_graph/graph.py",
      "blockId": "src/adaptive_rag_graph/graph.py#block5",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import asdict\nfrom time import perf_counter\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import BudgetedAdapter, ModelLimitReached\nfrom .nodes import Nodes\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT, RagState, TraceEvent, initial_state\n\n\nEDGES = {\n    \"route\": (\"retrieve\", \"web\", \"draft\"),\n    \"retrieve\": (\"grade\", \"finish\"),\n    \"grade\": (\"draft\", \"rewrite\", \"web\", \"finish\"),\n    \"rewrite\": (\"retrieve\", \"web\", \"finish\"),\n    \"web\": (\"draft\", \"finish\"),\n    \"draft\": (\"usefulness\", \"regenerate\", \"finish\"),\n    \"regenerate\": (\"draft\", \"finish\"),\n    \"usefulness\": (\"retrieve\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(RagState)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda state: state[\"next_node\"], {t:t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"route\")\n    builder.add_edge(\"finish\", END)\n    return builder.compile()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:53",
      "kind": "block",
      "title": "Project only safe metadata and accepted answer",
      "path": "src/adaptive_rag_graph/graph.py",
      "blockId": "src/adaptive_rag_graph/graph.py#block6",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import asdict\nfrom time import perf_counter\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import BudgetedAdapter, ModelLimitReached\nfrom .nodes import Nodes\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT, RagState, TraceEvent, initial_state\n\n\nEDGES = {\n    \"route\": (\"retrieve\", \"web\", \"draft\"),\n    \"retrieve\": (\"grade\", \"finish\"),\n    \"grade\": (\"draft\", \"rewrite\", \"web\", \"finish\"),\n    \"rewrite\": (\"retrieve\", \"web\", \"finish\"),\n    \"web\": (\"draft\", \"finish\"),\n    \"draft\": (\"usefulness\", \"regenerate\", \"finish\"),\n    \"regenerate\": (\"draft\", \"finish\"),\n    \"usefulness\": (\"retrieve\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(RagState)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda state: state[\"next_node\"], {t:t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"route\")\n    builder.add_edge(\"finish\", END)\n    return builder.compile()\n\n\ndef report(state: RagState, adapter: BudgetedAdapter, elapsed: float) -> dict:\n    return dict(status=state[\"status\"], reason=state[\"reason\"], answer=state[\"answer\"],\n                route=state[\"route\"], backend=adapter.settings.backend, model_calls=adapter.calls,\n                elapsed_ms=round(elapsed*1000, 3), search_rewrites=state[\"rewrites\"],\n                draft_regenerations=state[\"regenerations\"], corrections=state[\"rewrites\"]+state[\"regenerations\"],\n                retrieval_attempts=state[\"retrievals\"], web_gate_entries=state[\"web_gates\"], web_calls=state[\"web_calls\"],\n                correction_applied=bool(state[\"rewrites\"]+state[\"regenerations\"]), trace=[asdict(t) for t in state[\"trace\"]])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:54",
      "kind": "block",
      "title": "Validate run inputs and trusted guard settings",
      "path": "src/adaptive_rag_graph/graph.py",
      "blockId": "src/adaptive_rag_graph/graph.py#block7",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import asdict\nfrom time import perf_counter\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import BudgetedAdapter, ModelLimitReached\nfrom .nodes import Nodes\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT, RagState, TraceEvent, initial_state\n\n\nEDGES = {\n    \"route\": (\"retrieve\", \"web\", \"draft\"),\n    \"retrieve\": (\"grade\", \"finish\"),\n    \"grade\": (\"draft\", \"rewrite\", \"web\", \"finish\"),\n    \"rewrite\": (\"retrieve\", \"web\", \"finish\"),\n    \"web\": (\"draft\", \"finish\"),\n    \"draft\": (\"usefulness\", \"regenerate\", \"finish\"),\n    \"regenerate\": (\"draft\", \"finish\"),\n    \"usefulness\": (\"retrieve\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(RagState)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda state: state[\"next_node\"], {t:t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"route\")\n    builder.add_edge(\"finish\", END)\n    return builder.compile()\n\n\ndef report(state: RagState, adapter: BudgetedAdapter, elapsed: float) -> dict:\n    return dict(status=state[\"status\"], reason=state[\"reason\"], answer=state[\"answer\"],\n                route=state[\"route\"], backend=adapter.settings.backend, model_calls=adapter.calls,\n                elapsed_ms=round(elapsed*1000, 3), search_rewrites=state[\"rewrites\"],\n                draft_regenerations=state[\"regenerations\"], corrections=state[\"rewrites\"]+state[\"regenerations\"],\n                retrieval_attempts=state[\"retrievals\"], web_gate_entries=state[\"web_gates\"], web_calls=state[\"web_calls\"],\n                correction_applied=bool(state[\"rewrites\"]+state[\"regenerations\"]), trace=[asdict(t) for t in state[\"trace\"]])\n\n\ndef run_graph(question, chunks, adapter, embeddings, open_search, *, allow_web=False,\n              recursion_limit=RECURSION_LIMIT, model_limit=MAX_MODEL_CALLS):\n    if not isinstance(question, str) or not question.strip() or len(question) > 4000 or type(allow_web) is not bool:\n        raise ValueError(\"invalid_input\")\n    if type(recursion_limit) is not int or not 1 <= recursion_limit <= RECURSION_LIMIT:\n        raise ValueError(\"invalid_recursion_limit\")\n    if type(model_limit) is not int or not 1 <= model_limit <= MAX_MODEL_CALLS:\n        raise ValueError(\"invalid_model_limit\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:55",
      "kind": "block",
      "title": "Stream actual completed graph states with tracing disabled",
      "path": "src/adaptive_rag_graph/graph.py",
      "blockId": "src/adaptive_rag_graph/graph.py#block8",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import asdict\nfrom time import perf_counter\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import BudgetedAdapter, ModelLimitReached\nfrom .nodes import Nodes\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT, RagState, TraceEvent, initial_state\n\n\nEDGES = {\n    \"route\": (\"retrieve\", \"web\", \"draft\"),\n    \"retrieve\": (\"grade\", \"finish\"),\n    \"grade\": (\"draft\", \"rewrite\", \"web\", \"finish\"),\n    \"rewrite\": (\"retrieve\", \"web\", \"finish\"),\n    \"web\": (\"draft\", \"finish\"),\n    \"draft\": (\"usefulness\", \"regenerate\", \"finish\"),\n    \"regenerate\": (\"draft\", \"finish\"),\n    \"usefulness\": (\"retrieve\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(RagState)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda state: state[\"next_node\"], {t:t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"route\")\n    builder.add_edge(\"finish\", END)\n    return builder.compile()\n\n\ndef report(state: RagState, adapter: BudgetedAdapter, elapsed: float) -> dict:\n    return dict(status=state[\"status\"], reason=state[\"reason\"], answer=state[\"answer\"],\n                route=state[\"route\"], backend=adapter.settings.backend, model_calls=adapter.calls,\n                elapsed_ms=round(elapsed*1000, 3), search_rewrites=state[\"rewrites\"],\n                draft_regenerations=state[\"regenerations\"], corrections=state[\"rewrites\"]+state[\"regenerations\"],\n                retrieval_attempts=state[\"retrievals\"], web_gate_entries=state[\"web_gates\"], web_calls=state[\"web_calls\"],\n                correction_applied=bool(state[\"rewrites\"]+state[\"regenerations\"]), trace=[asdict(t) for t in state[\"trace\"]])\n\n\ndef run_graph(question, chunks, adapter, embeddings, open_search, *, allow_web=False,\n              recursion_limit=RECURSION_LIMIT, model_limit=MAX_MODEL_CALLS):\n    if not isinstance(question, str) or not question.strip() or len(question) > 4000 or type(allow_web) is not bool:\n        raise ValueError(\"invalid_input\")\n    if type(recursion_limit) is not int or not 1 <= recursion_limit <= RECURSION_LIMIT:\n        raise ValueError(\"invalid_recursion_limit\")\n    if type(model_limit) is not int or not 1 <= model_limit <= MAX_MODEL_CALLS:\n        raise ValueError(\"invalid_model_limit\")\n    start = perf_counter()\n    bounded = BudgetedAdapter(adapter, model_limit)\n    state = initial_state(question)\n    graph = build_graph(Nodes(bounded, chunks, embeddings, open_search, allow_web))\n    try:\n        with tracing_context(enabled=False):\n            for state in graph.stream(state, config={\"recursion_limit\":recursion_limit}, stream_mode=\"values\"):\n                pass\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:56",
      "kind": "block",
      "title": "Fail closed on framework or model-budget exhaustion",
      "path": "src/adaptive_rag_graph/graph.py",
      "blockId": "src/adaptive_rag_graph/graph.py#block9",
      "phase": "03 · Graph nodes and edges",
      "snapshot": "from dataclasses import asdict\nfrom time import perf_counter\nfrom langgraph.errors import GraphRecursionError\nfrom langgraph.graph import END, START, StateGraph\nfrom langsmith import tracing_context\nfrom .budget import BudgetedAdapter, ModelLimitReached\nfrom .nodes import Nodes\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT, RagState, TraceEvent, initial_state\n\n\nEDGES = {\n    \"route\": (\"retrieve\", \"web\", \"draft\"),\n    \"retrieve\": (\"grade\", \"finish\"),\n    \"grade\": (\"draft\", \"rewrite\", \"web\", \"finish\"),\n    \"rewrite\": (\"retrieve\", \"web\", \"finish\"),\n    \"web\": (\"draft\", \"finish\"),\n    \"draft\": (\"usefulness\", \"regenerate\", \"finish\"),\n    \"regenerate\": (\"draft\", \"finish\"),\n    \"usefulness\": (\"retrieve\", \"finish\"),\n}\n\n\ndef build_graph(nodes: Nodes):\n    builder = StateGraph(RagState)\n    for node, targets in EDGES.items():\n        builder.add_node(node, getattr(nodes, node))\n        builder.add_conditional_edges(node, lambda state: state[\"next_node\"], {t:t for t in targets})\n    builder.add_node(\"finish\", nodes.finish)\n    builder.add_edge(START, \"route\")\n    builder.add_edge(\"finish\", END)\n    return builder.compile()\n\n\ndef report(state: RagState, adapter: BudgetedAdapter, elapsed: float) -> dict:\n    return dict(status=state[\"status\"], reason=state[\"reason\"], answer=state[\"answer\"],\n                route=state[\"route\"], backend=adapter.settings.backend, model_calls=adapter.calls,\n                elapsed_ms=round(elapsed*1000, 3), search_rewrites=state[\"rewrites\"],\n                draft_regenerations=state[\"regenerations\"], corrections=state[\"rewrites\"]+state[\"regenerations\"],\n                retrieval_attempts=state[\"retrievals\"], web_gate_entries=state[\"web_gates\"], web_calls=state[\"web_calls\"],\n                correction_applied=bool(state[\"rewrites\"]+state[\"regenerations\"]), trace=[asdict(t) for t in state[\"trace\"]])\n\n\ndef run_graph(question, chunks, adapter, embeddings, open_search, *, allow_web=False,\n              recursion_limit=RECURSION_LIMIT, model_limit=MAX_MODEL_CALLS):\n    if not isinstance(question, str) or not question.strip() or len(question) > 4000 or type(allow_web) is not bool:\n        raise ValueError(\"invalid_input\")\n    if type(recursion_limit) is not int or not 1 <= recursion_limit <= RECURSION_LIMIT:\n        raise ValueError(\"invalid_recursion_limit\")\n    if type(model_limit) is not int or not 1 <= model_limit <= MAX_MODEL_CALLS:\n        raise ValueError(\"invalid_model_limit\")\n    start = perf_counter()\n    bounded = BudgetedAdapter(adapter, model_limit)\n    state = initial_state(question)\n    graph = build_graph(Nodes(bounded, chunks, embeddings, open_search, allow_web))\n    try:\n        with tracing_context(enabled=False):\n            for state in graph.stream(state, config={\"recursion_limit\":recursion_limit}, stream_mode=\"values\"):\n                pass\n    except (GraphRecursionError, ModelLimitReached) as exc:\n        reason = \"recursion_limit\" if isinstance(exc, GraphRecursionError) else \"model_call_limit\"\n        state = dict(state, status=\"refused\", reason=reason, answer=None,\n                     trace=state[\"trace\"]+[TraceEvent(\"guard\", reason, bounded.calls)])\n    return report(state, bounded, perf_counter()-start)\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/adaptive_rag_graph/fixture.py",
      "kind": "file",
      "title": "Create independent queued model responses",
      "path": "src/adaptive_rag_graph/fixture.py",
      "blockId": null,
      "phase": "04 · Execution and fixtures",
      "snapshot": "",
      "command": "touch src/adaptive_rag_graph/fixture.py",
      "output": "Expected: empty src/adaptive_rag_graph/fixture.py created."
    },
    {
      "id": "step:58",
      "kind": "block",
      "title": "Import strict fixture and real adapter tools",
      "path": "src/adaptive_rag_graph/fixture.py",
      "blockId": "src/adaptive_rag_graph/fixture.py#block1",
      "phase": "04 · Execution and fixtures",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:59",
      "kind": "block",
      "title": "Validate exact fixture shape and identity",
      "path": "src/adaptive_rag_graph/fixture.py",
      "blockId": "src/adaptive_rag_graph/fixture.py#block2",
      "phase": "04 · Execution and fixtures",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n\n\ndef load_cases(path: Path) -> dict:\n    cases = {}\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line, object_pairs_hook=unique_keys)\n        if not isinstance(row, dict) or set(row) != {\"id\",\"question\",\"replies\"}:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"id\"], str) or not row[\"id\"].strip() or row[\"id\"] in cases:\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:60",
      "kind": "block",
      "title": "Require stage response queues",
      "path": "src/adaptive_rag_graph/fixture.py",
      "blockId": "src/adaptive_rag_graph/fixture.py#block3",
      "phase": "04 · Execution and fixtures",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n\n\ndef load_cases(path: Path) -> dict:\n    cases = {}\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line, object_pairs_hook=unique_keys)\n        if not isinstance(row, dict) or set(row) != {\"id\",\"question\",\"replies\"}:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"id\"], str) or not row[\"id\"].strip() or row[\"id\"] in cases:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"question\"], str) or not row[\"question\"].strip():\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"replies\"], dict) or not all(isinstance(v,list) for v in row[\"replies\"].values()):\n            raise ValueError(\"invalid_fixture\")\n        if set(row[\"replies\"]) - {\"route\",\"grade\",\"rewrite\",\"draft\",\"grounding\",\"direct\",\"direct_judge\",\"usefulness\"}:\n            raise ValueError(\"invalid_fixture\")\n        cases[row[\"id\"]] = row\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:61",
      "kind": "block",
      "title": "Return nonempty fixture table and independent queues",
      "path": "src/adaptive_rag_graph/fixture.py",
      "blockId": "src/adaptive_rag_graph/fixture.py#block4",
      "phase": "04 · Execution and fixtures",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n\n\ndef load_cases(path: Path) -> dict:\n    cases = {}\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line, object_pairs_hook=unique_keys)\n        if not isinstance(row, dict) or set(row) != {\"id\",\"question\",\"replies\"}:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"id\"], str) or not row[\"id\"].strip() or row[\"id\"] in cases:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"question\"], str) or not row[\"question\"].strip():\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"replies\"], dict) or not all(isinstance(v,list) for v in row[\"replies\"].values()):\n            raise ValueError(\"invalid_fixture\")\n        if set(row[\"replies\"]) - {\"route\",\"grade\",\"rewrite\",\"draft\",\"grounding\",\"direct\",\"direct_judge\",\"usefulness\"}:\n            raise ValueError(\"invalid_fixture\")\n        cases[row[\"id\"]] = row\n    if not cases:\n        raise ValueError(\"invalid_fixture\")\n    return cases\n\nclass ScenarioClient:\n    def __init__(self, case):\n        self.replies = {k:list(v) for k,v in case[\"replies\"].items()}\n        self.requests = []\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:62",
      "kind": "block",
      "title": "Recognize actual existing prompt markers",
      "path": "src/adaptive_rag_graph/fixture.py",
      "blockId": "src/adaptive_rag_graph/fixture.py#block5",
      "phase": "04 · Execution and fixtures",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n\n\ndef load_cases(path: Path) -> dict:\n    cases = {}\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line, object_pairs_hook=unique_keys)\n        if not isinstance(row, dict) or set(row) != {\"id\",\"question\",\"replies\"}:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"id\"], str) or not row[\"id\"].strip() or row[\"id\"] in cases:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"question\"], str) or not row[\"question\"].strip():\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"replies\"], dict) or not all(isinstance(v,list) for v in row[\"replies\"].values()):\n            raise ValueError(\"invalid_fixture\")\n        if set(row[\"replies\"]) - {\"route\",\"grade\",\"rewrite\",\"draft\",\"grounding\",\"direct\",\"direct_judge\",\"usefulness\"}:\n            raise ValueError(\"invalid_fixture\")\n        cases[row[\"id\"]] = row\n    if not cases:\n        raise ValueError(\"invalid_fixture\")\n    return cases\n\nclass ScenarioClient:\n    def __init__(self, case):\n        self.replies = {k:list(v) for k,v in case[\"replies\"].items()}\n        self.requests = []\n\n    def invoke(self, messages):\n        text = messages[-1][1]\n        if \"\\nREWRITE_JSON\\n\" in text:\n            kind, data = \"rewrite\", json.loads(text.split(\"\\nREWRITE_JSON\\n\",1)[1])\n        elif \"\\nTASK_JSON\\n\" in text:\n            data = json.loads(text.split(\"\\nTASK_JSON\\n\",1)[1])\n            kind = data[\"kind\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:63",
      "kind": "block",
      "title": "Select routing or batch grading and record actual requests",
      "path": "src/adaptive_rag_graph/fixture.py",
      "blockId": "src/adaptive_rag_graph/fixture.py#block6",
      "phase": "04 · Execution and fixtures",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n\n\ndef load_cases(path: Path) -> dict:\n    cases = {}\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line, object_pairs_hook=unique_keys)\n        if not isinstance(row, dict) or set(row) != {\"id\",\"question\",\"replies\"}:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"id\"], str) or not row[\"id\"].strip() or row[\"id\"] in cases:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"question\"], str) or not row[\"question\"].strip():\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"replies\"], dict) or not all(isinstance(v,list) for v in row[\"replies\"].values()):\n            raise ValueError(\"invalid_fixture\")\n        if set(row[\"replies\"]) - {\"route\",\"grade\",\"rewrite\",\"draft\",\"grounding\",\"direct\",\"direct_judge\",\"usefulness\"}:\n            raise ValueError(\"invalid_fixture\")\n        cases[row[\"id\"]] = row\n    if not cases:\n        raise ValueError(\"invalid_fixture\")\n    return cases\n\nclass ScenarioClient:\n    def __init__(self, case):\n        self.replies = {k:list(v) for k,v in case[\"replies\"].items()}\n        self.requests = []\n\n    def invoke(self, messages):\n        text = messages[-1][1]\n        if \"\\nREWRITE_JSON\\n\" in text:\n            kind, data = \"rewrite\", json.loads(text.split(\"\\nREWRITE_JSON\\n\",1)[1])\n        elif \"\\nTASK_JSON\\n\" in text:\n            data = json.loads(text.split(\"\\nTASK_JSON\\n\",1)[1])\n            kind = data[\"kind\"]\n        else:\n            data = json.loads(text.split(\"\\nINPUT_JSON\\n\",1)[1])\n            kind = \"grade\" if \"documents\" in data else \"route\"\n        self.requests.append({\"kind\":kind, **data})\n        queue = self.replies.get(kind, [])\n        if not queue:\n            raise RuntimeError(\"unexpected_fixture_call\")\n        reply = queue.pop(0)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:64",
      "kind": "block",
      "title": "Build batch labels for the actual retrieved IDs",
      "path": "src/adaptive_rag_graph/fixture.py",
      "blockId": "src/adaptive_rag_graph/fixture.py#block7",
      "phase": "04 · Execution and fixtures",
      "snapshot": "import json\nfrom pathlib import Path\nfrom langchain_core.messages import AIMessage\nfrom document_grader.validation import unique_keys\nfrom switchable_llm.adapter import Adapter\nfrom switchable_llm.config import load_settings\n\n\ndef load_cases(path: Path) -> dict:\n    cases = {}\n    for line in path.read_text(encoding=\"utf-8\").splitlines():\n        row = json.loads(line, object_pairs_hook=unique_keys)\n        if not isinstance(row, dict) or set(row) != {\"id\",\"question\",\"replies\"}:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"id\"], str) or not row[\"id\"].strip() or row[\"id\"] in cases:\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"question\"], str) or not row[\"question\"].strip():\n            raise ValueError(\"invalid_fixture\")\n        if not isinstance(row[\"replies\"], dict) or not all(isinstance(v,list) for v in row[\"replies\"].values()):\n            raise ValueError(\"invalid_fixture\")\n        if set(row[\"replies\"]) - {\"route\",\"grade\",\"rewrite\",\"draft\",\"grounding\",\"direct\",\"direct_judge\",\"usefulness\"}:\n            raise ValueError(\"invalid_fixture\")\n        cases[row[\"id\"]] = row\n    if not cases:\n        raise ValueError(\"invalid_fixture\")\n    return cases\n\nclass ScenarioClient:\n    def __init__(self, case):\n        self.replies = {k:list(v) for k,v in case[\"replies\"].items()}\n        self.requests = []\n\n    def invoke(self, messages):\n        text = messages[-1][1]\n        if \"\\nREWRITE_JSON\\n\" in text:\n            kind, data = \"rewrite\", json.loads(text.split(\"\\nREWRITE_JSON\\n\",1)[1])\n        elif \"\\nTASK_JSON\\n\" in text:\n            data = json.loads(text.split(\"\\nTASK_JSON\\n\",1)[1])\n            kind = data[\"kind\"]\n        else:\n            data = json.loads(text.split(\"\\nINPUT_JSON\\n\",1)[1])\n            kind = \"grade\" if \"documents\" in data else \"route\"\n        self.requests.append({\"kind\":kind, **data})\n        queue = self.replies.get(kind, [])\n        if not queue:\n            raise RuntimeError(\"unexpected_fixture_call\")\n        reply = queue.pop(0)\n        if kind == \"grade\" and isinstance(reply,list):\n            reply = {\"grades\":[{\"id\":d[\"id\"],\"relevant\":d[\"id\"] in reply} for d in data[\"documents\"]]}\n        return AIMessage(content=reply if isinstance(reply,str) else json.dumps(reply))\n\ndef fixture_adapter(case) -> Adapter:\n    return Adapter(load_settings(), ScenarioClient(case), \"fixture\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:fixtures/cases.jsonl",
      "kind": "file",
      "title": "Create independent branch scenarios",
      "path": "fixtures/cases.jsonl",
      "blockId": null,
      "phase": "04 · Execution and fixtures",
      "snapshot": "",
      "command": "touch fixtures/cases.jsonl",
      "output": "Expected: empty fixtures/cases.jsonl created."
    },
    {
      "id": "step:66",
      "kind": "block",
      "title": "Label initial success and grounding regeneration",
      "path": "fixtures/cases.jsonl",
      "blockId": "fixtures/cases.jsonl#block1",
      "phase": "04 · Execution and fixtures",
      "snapshot": "{\"id\": \"A01\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A02\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A03\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A04\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:67",
      "kind": "block",
      "title": "Label mixed correction and unhelpful answer cases",
      "path": "fixtures/cases.jsonl",
      "blockId": "fixtures/cases.jsonl#block2",
      "phase": "04 · Execution and fixtures",
      "snapshot": "{\"id\": \"A01\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A02\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A03\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A04\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}\n{\"id\": \"A05\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}\n{\"id\": \"A06\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E1\", \"E2\", \"E8\"], [\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}, {\"useful\": true, \"reason\": \"Answers the original task.\"}], \"rewrite\": [{\"query\": \"index key mapping fast lookup narrow query relevant records\"}]}}\n{\"id\": \"A07\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}]}}\n{\"id\": \"A08\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}]}}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:68",
      "kind": "block",
      "title": "Label web and source-free direct outcomes",
      "path": "fixtures/cases.jsonl",
      "blockId": "fixtures/cases.jsonl#block3",
      "phase": "04 · Execution and fixtures",
      "snapshot": "{\"id\": \"A01\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A02\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A03\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A04\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}\n{\"id\": \"A05\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}\n{\"id\": \"A06\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E1\", \"E2\", \"E8\"], [\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}, {\"useful\": true, \"reason\": \"Answers the original task.\"}], \"rewrite\": [{\"query\": \"index key mapping fast lookup narrow query relevant records\"}]}}\n{\"id\": \"A07\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}]}}\n{\"id\": \"A08\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}]}}\n{\"id\": \"A09\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}], \"draft\": [{\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A10\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"LOCAL RETRIEVAL\"}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A11\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"LOCAL RETRIEVAL\"}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}]}}\n{\"id\": \"A12\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"WRONG\"}]}}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:69",
      "kind": "block",
      "title": "Label weak fallback and malformed judge cases",
      "path": "fixtures/cases.jsonl",
      "blockId": "fixtures/cases.jsonl#block4",
      "phase": "04 · Execution and fixtures",
      "snapshot": "{\"id\": \"A01\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A02\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A03\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A04\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}\n{\"id\": \"A05\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}\n{\"id\": \"A06\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E1\", \"E2\", \"E8\"], [\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}, {\"useful\": true, \"reason\": \"Answers the original task.\"}], \"rewrite\": [{\"query\": \"index key mapping fast lookup narrow query relevant records\"}]}}\n{\"id\": \"A07\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}]}}\n{\"id\": \"A08\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}]}}\n{\"id\": \"A09\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}], \"draft\": [{\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A10\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"LOCAL RETRIEVAL\"}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A11\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"LOCAL RETRIEVAL\"}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}]}}\n{\"id\": \"A12\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"WRONG\"}]}}\n{\"id\": \"A13\", \"question\": \"Which backup protects data from power outages?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[], []], \"rewrite\": [{\"query\": \"backup for power outages\"}]}}\n{\"id\": \"A14\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[], []], \"rewrite\": [{\"query\": \"index vector query\"}], \"draft\": [{\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A15\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [\"not JSON\"]}}\n{\"id\": \"A16\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": \"yes\", \"reason\": \"invalid\"}]}}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:70",
      "kind": "block",
      "title": "Label invalid rewrite, repeated web guard and abstention",
      "path": "fixtures/cases.jsonl",
      "blockId": "fixtures/cases.jsonl#block5",
      "phase": "04 · Execution and fixtures",
      "snapshot": "{\"id\": \"A01\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A02\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A03\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A04\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}\n{\"id\": \"A05\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}\n{\"id\": \"A06\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E1\", \"E2\", \"E8\"], [\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}, {\"useful\": true, \"reason\": \"Answers the original task.\"}], \"rewrite\": [{\"query\": \"index key mapping fast lookup narrow query relevant records\"}]}}\n{\"id\": \"A07\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}]}}\n{\"id\": \"A08\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}]}}\n{\"id\": \"A09\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}], \"draft\": [{\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A10\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"LOCAL RETRIEVAL\"}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A11\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"LOCAL RETRIEVAL\"}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}]}}\n{\"id\": \"A12\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"WRONG\"}]}}\n{\"id\": \"A13\", \"question\": \"Which backup protects data from power outages?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[], []], \"rewrite\": [{\"query\": \"backup for power outages\"}]}}\n{\"id\": \"A14\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[], []], \"rewrite\": [{\"query\": \"index vector query\"}], \"draft\": [{\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A15\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [\"not JSON\"]}}\n{\"id\": \"A16\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": \"yes\", \"reason\": \"invalid\"}]}}\n{\"id\": \"A17\", \"question\": \"Which backup protects data from power outages?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[]], \"rewrite\": [\"not JSON\"]}}\n{\"id\": \"A18\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}], \"draft\": [{\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}], \"rewrite\": [{\"query\": \"index vector query\"}], \"grade\": [[]]}}\n{\"id\": \"A19\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [\"not JSON\", {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A20\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": []}]}}\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:71",
      "kind": "block",
      "title": "Label failed usefulness rewrite and successful second regeneration",
      "path": "fixtures/cases.jsonl",
      "blockId": "fixtures/cases.jsonl#block6",
      "phase": "04 · Execution and fixtures",
      "snapshot": "{\"id\": \"A01\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A02\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A03\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A04\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}\n{\"id\": \"A05\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}]}}\n{\"id\": \"A06\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E1\", \"E2\", \"E8\"], [\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}, {\"useful\": true, \"reason\": \"Answers the original task.\"}], \"rewrite\": [{\"query\": \"index key mapping fast lookup narrow query relevant records\"}]}}\n{\"id\": \"A07\", \"question\": \"How does the query lookup work, not the cache, vector, model or backup?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"], [\"E2\", \"E8\"]], \"rewrite\": [{\"query\": \"How does an index map keys and narrow the query?\"}], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}]}}\n{\"id\": \"A08\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}]}}\n{\"id\": \"A09\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}], \"draft\": [{\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A10\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"LOCAL RETRIEVAL\"}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A11\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"LOCAL RETRIEVAL\"}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}]}}\n{\"id\": \"A12\", \"question\": \"Uppercase this text: \\\"local retrieval\\\"\", \"replies\": {\"route\": [{\"datasource\": \"direct\"}], \"direct\": [{\"text\": \"WRONG\"}]}}\n{\"id\": \"A13\", \"question\": \"Which backup protects data from power outages?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[], []], \"rewrite\": [{\"query\": \"backup for power outages\"}]}}\n{\"id\": \"A14\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[], []], \"rewrite\": [{\"query\": \"index vector query\"}], \"draft\": [{\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A15\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [\"not JSON\"]}}\n{\"id\": \"A16\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": \"yes\", \"reason\": \"invalid\"}]}}\n{\"id\": \"A17\", \"question\": \"Which backup protects data from power outages?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[]], \"rewrite\": [\"not JSON\"]}}\n{\"id\": \"A18\", \"question\": \"vector index\", \"replies\": {\"route\": [{\"datasource\": \"web\"}], \"draft\": [{\"claims\": [{\"text\": \"An index organizes vectors for similarity search.\", \"citation_ids\": [\"W1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}], \"rewrite\": [{\"query\": \"index vector query\"}], \"grade\": [[]]}}\n{\"id\": \"A19\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [\"not JSON\", {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n{\"id\": \"A20\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": []}]}}\n{\"id\": \"A21\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E1\", \"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Cache stores repeated query results in memory.\", \"citation_ids\": [\"E1\"]}]}], \"grounding\": [{\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": false, \"reason\": \"Does not answer the requested task.\"}], \"rewrite\": [\"not JSON\"]}}\n{\"id\": \"A22\", \"question\": \"How does an index map keys and narrow the query?\", \"replies\": {\"route\": [{\"datasource\": \"vectorstore\"}], \"grade\": [[\"E2\", \"E8\"]], \"draft\": [{\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index lookup encrypts all stored records.\", \"citation_ids\": [\"E8\"]}]}, {\"claims\": [{\"text\": \"Index maps keys to fast lookup.\", \"citation_ids\": [\"E2\"]}, {\"text\": \"Index lookup narrows the query to relevant records.\", \"citation_ids\": [\"E8\"]}]}], \"grounding\": [{\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": false, \"unsupported_claims\": [1]}, {\"grounded\": true, \"unsupported_claims\": []}], \"usefulness\": [{\"useful\": true, \"reason\": \"Answers the original task.\"}]}}\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:src/adaptive_rag_graph/cli.py",
      "kind": "file",
      "title": "Create the installed adaptive RAG command",
      "path": "src/adaptive_rag_graph/cli.py",
      "blockId": null,
      "phase": "04 · Execution and fixtures",
      "snapshot": "",
      "command": "touch src/adaptive_rag_graph/cli.py",
      "output": "Expected: empty src/adaptive_rag_graph/cli.py created."
    },
    {
      "id": "step:73",
      "kind": "block",
      "title": "Import the actual runtime and config helpers",
      "path": "src/adaptive_rag_graph/cli.py",
      "blockId": "src/adaptive_rag_graph/cli.py#block1",
      "phase": "04 · Execution and fixtures",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom pathlib import Path\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom switchable_llm.adapter import get_llm\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:74",
      "kind": "block",
      "title": "Import graph, fixtures and trusted web policy",
      "path": "src/adaptive_rag_graph/cli.py",
      "blockId": "src/adaptive_rag_graph/cli.py#block2",
      "phase": "04 · Execution and fixtures",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom pathlib import Path\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .graph import run_graph\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:75",
      "kind": "block",
      "title": "Declare original question and exclusive mode",
      "path": "src/adaptive_rag_graph/cli.py",
      "blockId": "src/adaptive_rag_graph/cli.py#block3",
      "phase": "04 · Execution and fixtures",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom pathlib import Path\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .graph import run_graph\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Bounded adaptive RAG graph\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--case\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:76",
      "kind": "block",
      "title": "Expose lowerable guards and consent options",
      "path": "src/adaptive_rag_graph/cli.py",
      "blockId": "src/adaptive_rag_graph/cli.py#block4",
      "phase": "04 · Execution and fixtures",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom pathlib import Path\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .graph import run_graph\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Bounded adaptive RAG graph\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--case\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--fixtures\", type=Path, default=Path(\"fixtures/cases.jsonl\"))\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\",\"tavily\"), default=\"fake\")\n    parser.add_argument(\"--recursion-limit\", type=int, default=RECURSION_LIMIT)\n    parser.add_argument(\"--model-limit\", type=int, default=MAX_MODEL_CALLS)\n    parser.add_argument(\"--trace-only\", action=\"store_true\")\n    args = parser.parse_args()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:77",
      "kind": "block",
      "title": "Check trusted permissions and exact fixture identity",
      "path": "src/adaptive_rag_graph/cli.py",
      "blockId": "src/adaptive_rag_graph/cli.py#block5",
      "phase": "04 · Execution and fixtures",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom pathlib import Path\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .graph import run_graph\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Bounded adaptive RAG graph\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--case\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--fixtures\", type=Path, default=Path(\"fixtures/cases.jsonl\"))\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\",\"tavily\"), default=\"fake\")\n    parser.add_argument(\"--recursion-limit\", type=int, default=RECURSION_LIMIT)\n    parser.add_argument(\"--model-limit\", type=int, default=MAX_MODEL_CALLS)\n    parser.add_argument(\"--trace-only\", action=\"store_true\")\n    args = parser.parse_args()\n    try:\n        allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))\n        settings = load_settings()\n        if args.live and settings.backend == \"api\" and not args.allow_api:\n            raise ValueError(\"external_chat_denied\")\n        scenario = None if args.live else load_cases(args.fixtures).get(args.case)\n        if not args.live and (scenario is None or scenario[\"question\"] != args.question):\n            raise ValueError(\"invalid_case\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:78",
      "kind": "block",
      "title": "Execute the real graph using actual components",
      "path": "src/adaptive_rag_graph/cli.py",
      "blockId": "src/adaptive_rag_graph/cli.py#block6",
      "phase": "04 · Execution and fixtures",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom pathlib import Path\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .graph import run_graph\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Bounded adaptive RAG graph\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--case\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--fixtures\", type=Path, default=Path(\"fixtures/cases.jsonl\"))\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\",\"tavily\"), default=\"fake\")\n    parser.add_argument(\"--recursion-limit\", type=int, default=RECURSION_LIMIT)\n    parser.add_argument(\"--model-limit\", type=int, default=MAX_MODEL_CALLS)\n    parser.add_argument(\"--trace-only\", action=\"store_true\")\n    args = parser.parse_args()\n    try:\n        allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))\n        settings = load_settings()\n        if args.live and settings.backend == \"api\" and not args.allow_api:\n            raise ValueError(\"external_chat_denied\")\n        scenario = None if args.live else load_cases(args.fixtures).get(args.case)\n        if not args.live and (scenario is None or scenario[\"question\"] != args.question):\n            raise ValueError(\"invalid_case\")\n        adapter = get_llm() if args.live else fixture_adapter(scenario)\n        embeddings = get_embeddings(fixture=not args.live or args.fixture_embeddings)\n        output = run_graph(args.question, load_chunks(args.corpus), adapter, embeddings,\n                           lambda: open_provider(args.provider, \"ok\"), allow_web=allow_web,\n                           recursion_limit=args.recursion_limit, model_limit=args.model_limit)\n    except (ValueError, OSError, RetrievalError, BackendError):\n        print(\"Error: invalid input, fixture or configuration.\", file=sys.stderr)\n        return 1\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:79",
      "kind": "block",
      "title": "Suppress accepted answer when requested and print report",
      "path": "src/adaptive_rag_graph/cli.py",
      "blockId": "src/adaptive_rag_graph/cli.py#block7",
      "phase": "04 · Execution and fixtures",
      "snapshot": "import argparse\nimport json\nimport os\nimport sys\nfrom pathlib import Path\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import RetrievalError, load_chunks\nfrom switchable_llm.adapter import get_llm\nfrom switchable_llm.config import BackendError, load_settings\nfrom web_fallback.cli import open_provider\nfrom web_fallback.policy import parse_allow_web\nfrom .fixture import fixture_adapter, load_cases\nfrom .graph import run_graph\nfrom .state import MAX_MODEL_CALLS, RECURSION_LIMIT\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Bounded adaptive RAG graph\")\n    parser.add_argument(\"question\")\n    parser.add_argument(\"--corpus\", type=Path, required=True)\n    mode = parser.add_mutually_exclusive_group(required=True)\n    mode.add_argument(\"--case\")\n    mode.add_argument(\"--live\", action=\"store_true\")\n    parser.add_argument(\"--fixtures\", type=Path, default=Path(\"fixtures/cases.jsonl\"))\n    parser.add_argument(\"--fixture-embeddings\", action=\"store_true\")\n    parser.add_argument(\"--allow-api\", action=\"store_true\")\n    parser.add_argument(\"--provider\", choices=(\"fake\",\"tavily\"), default=\"fake\")\n    parser.add_argument(\"--recursion-limit\", type=int, default=RECURSION_LIMIT)\n    parser.add_argument(\"--model-limit\", type=int, default=MAX_MODEL_CALLS)\n    parser.add_argument(\"--trace-only\", action=\"store_true\")\n    args = parser.parse_args()\n    try:\n        allow_web = parse_allow_web(os.getenv(\"ALLOW_WEB\"))\n        settings = load_settings()\n        if args.live and settings.backend == \"api\" and not args.allow_api:\n            raise ValueError(\"external_chat_denied\")\n        scenario = None if args.live else load_cases(args.fixtures).get(args.case)\n        if not args.live and (scenario is None or scenario[\"question\"] != args.question):\n            raise ValueError(\"invalid_case\")\n        adapter = get_llm() if args.live else fixture_adapter(scenario)\n        embeddings = get_embeddings(fixture=not args.live or args.fixture_embeddings)\n        output = run_graph(args.question, load_chunks(args.corpus), adapter, embeddings,\n                           lambda: open_provider(args.provider, \"ok\"), allow_web=allow_web,\n                           recursion_limit=args.recursion_limit, model_limit=args.model_limit)\n    except (ValueError, OSError, RetrievalError, BackendError):\n        print(\"Error: invalid input, fixture or configuration.\", file=sys.stderr)\n        return 1\n    if args.trace_only:\n        output.pop(\"answer\")\n    print(json.dumps(output, ensure_ascii=False, indent=2))\n    return 0\n",
      "command": null,
      "output": null
    },
    {
      "id": "file:tests/test_graph.py",
      "kind": "file",
      "title": "Create independent actual graph tests",
      "path": "tests/test_graph.py",
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": "",
      "command": "touch tests/test_graph.py",
      "output": "Expected: empty tests/test_graph.py created."
    },
    {
      "id": "step:81",
      "kind": "block",
      "title": "Import testing and actual model runtime",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block1",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:82",
      "kind": "block",
      "title": "Import the graph and locate actual corpus",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block2",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:83",
      "kind": "block",
      "title": "Build an independent provider-open spy",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block3",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:84",
      "kind": "block",
      "title": "Execute the actual graph and return test observations",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block4",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:85",
      "kind": "block",
      "title": "Specify independent local and correction path expectations",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block5",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:86",
      "kind": "block",
      "title": "Specify usefulness, web, and direct path expectations",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block6",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:87",
      "kind": "block",
      "title": "Specify persistent weak and malformed path expectations",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block7",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:88",
      "kind": "block",
      "title": "Specify repeat gate prevention and remaining recovery outcomes",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block8",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:89",
      "kind": "block",
      "title": "Compare exact graph reports, paths and observed calls",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block9",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:90",
      "kind": "block",
      "title": "Assert all correction and termination invariants",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block10",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:91",
      "kind": "block",
      "title": "Verify the original task survives corrective retrieval",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block11",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n\n\ndef test_original_question_and_relevance():\n    result, client, _ = run_case(\"A06\")\n    q = CASES[\"A06\"][\"question\"]\n    assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)\n    grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]\n    assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)\n    assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:92",
      "kind": "block",
      "title": "Prove direct tasks and content-free traces",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block12",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n\n\ndef test_original_question_and_relevance():\n    result, client, _ = run_case(\"A06\")\n    q = CASES[\"A06\"][\"question\"]\n    assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)\n    grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]\n    assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)\n    assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"\n\n\ndef test_direct_and_private_trace():\n    row = {\"id\":\"private\",\"question\":'Uppercase this text: \"private-demo-phrase\"',\n           \"replies\":{\"route\":[{\"datasource\":\"direct\"}],\"direct\":[{\"text\":\"PRIVATE-DEMO-PHRASE\"}],\n                      \"usefulness\":[{\"useful\":True,\"reason\":\"private-demo-phrase\"}]}}\n    result, client, opens = run_case(\"A10\",row=row)\n    assert result[\"answer\"] == \"PRIVATE-DEMO-PHRASE\"\n    assert [p[\"kind\"] for p in client.requests] == [\"route\",\"direct\",\"usefulness\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:93",
      "kind": "block",
      "title": "Check trace keys and absence of private content",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block13",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n\n\ndef test_original_question_and_relevance():\n    result, client, _ = run_case(\"A06\")\n    q = CASES[\"A06\"][\"question\"]\n    assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)\n    grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]\n    assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)\n    assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"\n\n\ndef test_direct_and_private_trace():\n    row = {\"id\":\"private\",\"question\":'Uppercase this text: \"private-demo-phrase\"',\n           \"replies\":{\"route\":[{\"datasource\":\"direct\"}],\"direct\":[{\"text\":\"PRIVATE-DEMO-PHRASE\"}],\n                      \"usefulness\":[{\"useful\":True,\"reason\":\"private-demo-phrase\"}]}}\n    result, client, opens = run_case(\"A10\",row=row)\n    assert result[\"answer\"] == \"PRIVATE-DEMO-PHRASE\"\n    assert [p[\"kind\"] for p in client.requests] == [\"route\",\"direct\",\"usefulness\"]\n    assert not opens\n    assert \"private-demo-phrase\" not in json.dumps(result[\"trace\"]).lower()\n    assert all(set(t)=={\"node\",\"outcome\",\"model_calls\",\"relevant_count\"} for t in result[\"trace\"])\n    assert not {\"question\",\"query\",\"draft\",\"source\",\"search\",\"grading\"} & result.keys()\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:94",
      "kind": "block",
      "title": "Exercise independent framework and model guards",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block14",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n\n\ndef test_original_question_and_relevance():\n    result, client, _ = run_case(\"A06\")\n    q = CASES[\"A06\"][\"question\"]\n    assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)\n    grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]\n    assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)\n    assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"\n\n\ndef test_direct_and_private_trace():\n    row = {\"id\":\"private\",\"question\":'Uppercase this text: \"private-demo-phrase\"',\n           \"replies\":{\"route\":[{\"datasource\":\"direct\"}],\"direct\":[{\"text\":\"PRIVATE-DEMO-PHRASE\"}],\n                      \"usefulness\":[{\"useful\":True,\"reason\":\"private-demo-phrase\"}]}}\n    result, client, opens = run_case(\"A10\",row=row)\n    assert result[\"answer\"] == \"PRIVATE-DEMO-PHRASE\"\n    assert [p[\"kind\"] for p in client.requests] == [\"route\",\"direct\",\"usefulness\"]\n    assert not opens\n    assert \"private-demo-phrase\" not in json.dumps(result[\"trace\"]).lower()\n    assert all(set(t)=={\"node\",\"outcome\",\"model_calls\",\"relevant_count\"} for t in result[\"trace\"])\n    assert not {\"question\",\"query\",\"draft\",\"source\",\"search\",\"grading\"} & result.keys()\n\n\n@pytest.mark.parametrize(\"limits,reason\", [\n    ({\"recursion_limit\":1},\"recursion_limit\"), ({\"model_limit\":2},\"model_call_limit\")])\ndef test_guard(limits,reason):\n    result, client, opens = run_case(\"A01\",**limits)\n    assert (result[\"status\"],result[\"reason\"],result[\"answer\"]) == (\"refused\",reason,None)\n    assert result[\"trace\"][-1][\"node\"] == \"guard\"\n    assert len(client.requests)==result[\"model_calls\"] and not opens\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:95",
      "kind": "block",
      "title": "Reject invalid higher or coerced caps",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block15",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n\n\ndef test_original_question_and_relevance():\n    result, client, _ = run_case(\"A06\")\n    q = CASES[\"A06\"][\"question\"]\n    assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)\n    grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]\n    assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)\n    assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"\n\n\ndef test_direct_and_private_trace():\n    row = {\"id\":\"private\",\"question\":'Uppercase this text: \"private-demo-phrase\"',\n           \"replies\":{\"route\":[{\"datasource\":\"direct\"}],\"direct\":[{\"text\":\"PRIVATE-DEMO-PHRASE\"}],\n                      \"usefulness\":[{\"useful\":True,\"reason\":\"private-demo-phrase\"}]}}\n    result, client, opens = run_case(\"A10\",row=row)\n    assert result[\"answer\"] == \"PRIVATE-DEMO-PHRASE\"\n    assert [p[\"kind\"] for p in client.requests] == [\"route\",\"direct\",\"usefulness\"]\n    assert not opens\n    assert \"private-demo-phrase\" not in json.dumps(result[\"trace\"]).lower()\n    assert all(set(t)=={\"node\",\"outcome\",\"model_calls\",\"relevant_count\"} for t in result[\"trace\"])\n    assert not {\"question\",\"query\",\"draft\",\"source\",\"search\",\"grading\"} & result.keys()\n\n\n@pytest.mark.parametrize(\"limits,reason\", [\n    ({\"recursion_limit\":1},\"recursion_limit\"), ({\"model_limit\":2},\"model_call_limit\")])\ndef test_guard(limits,reason):\n    result, client, opens = run_case(\"A01\",**limits)\n    assert (result[\"status\"],result[\"reason\"],result[\"answer\"]) == (\"refused\",reason,None)\n    assert result[\"trace\"][-1][\"node\"] == \"guard\"\n    assert len(client.requests)==result[\"model_calls\"] and not opens\n\n\n@pytest.mark.parametrize(\"limits\", [\n    {\"recursion_limit\":25},{\"recursion_limit\":True},{\"model_limit\":15},{\"model_limit\":0}])\ndef test_invalid_caps(limits):\n    with pytest.raises(ValueError):\n        run_case(\"A01\",**limits)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:96",
      "kind": "block",
      "title": "Verify actual SDK serialization through graph execution",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block16",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n\n\ndef test_original_question_and_relevance():\n    result, client, _ = run_case(\"A06\")\n    q = CASES[\"A06\"][\"question\"]\n    assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)\n    grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]\n    assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)\n    assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"\n\n\ndef test_direct_and_private_trace():\n    row = {\"id\":\"private\",\"question\":'Uppercase this text: \"private-demo-phrase\"',\n           \"replies\":{\"route\":[{\"datasource\":\"direct\"}],\"direct\":[{\"text\":\"PRIVATE-DEMO-PHRASE\"}],\n                      \"usefulness\":[{\"useful\":True,\"reason\":\"private-demo-phrase\"}]}}\n    result, client, opens = run_case(\"A10\",row=row)\n    assert result[\"answer\"] == \"PRIVATE-DEMO-PHRASE\"\n    assert [p[\"kind\"] for p in client.requests] == [\"route\",\"direct\",\"usefulness\"]\n    assert not opens\n    assert \"private-demo-phrase\" not in json.dumps(result[\"trace\"]).lower()\n    assert all(set(t)=={\"node\",\"outcome\",\"model_calls\",\"relevant_count\"} for t in result[\"trace\"])\n    assert not {\"question\",\"query\",\"draft\",\"source\",\"search\",\"grading\"} & result.keys()\n\n\n@pytest.mark.parametrize(\"limits,reason\", [\n    ({\"recursion_limit\":1},\"recursion_limit\"), ({\"model_limit\":2},\"model_call_limit\")])\ndef test_guard(limits,reason):\n    result, client, opens = run_case(\"A01\",**limits)\n    assert (result[\"status\"],result[\"reason\"],result[\"answer\"]) == (\"refused\",reason,None)\n    assert result[\"trace\"][-1][\"node\"] == \"guard\"\n    assert len(client.requests)==result[\"model_calls\"] and not opens\n\n\n@pytest.mark.parametrize(\"limits\", [\n    {\"recursion_limit\":25},{\"recursion_limit\":True},{\"model_limit\":15},{\"model_limit\":0}])\ndef test_invalid_caps(limits):\n    with pytest.raises(ValueError):\n        run_case(\"A01\",**limits)\n\n\ndef test_actual_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")\n    original = upstream.ChatOllama\n    scripted = ScenarioClient(CASES[\"A06\"])\n    def handler(request):\n        assert str(request.url)==\"http://127.0.0.1:11434/api/chat\"\n        payload=json.loads(request.content)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:97",
      "kind": "block",
      "title": "Return genuine-shaped model responses through the intercepted wire",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block17",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n\n\ndef test_original_question_and_relevance():\n    result, client, _ = run_case(\"A06\")\n    q = CASES[\"A06\"][\"question\"]\n    assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)\n    grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]\n    assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)\n    assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"\n\n\ndef test_direct_and_private_trace():\n    row = {\"id\":\"private\",\"question\":'Uppercase this text: \"private-demo-phrase\"',\n           \"replies\":{\"route\":[{\"datasource\":\"direct\"}],\"direct\":[{\"text\":\"PRIVATE-DEMO-PHRASE\"}],\n                      \"usefulness\":[{\"useful\":True,\"reason\":\"private-demo-phrase\"}]}}\n    result, client, opens = run_case(\"A10\",row=row)\n    assert result[\"answer\"] == \"PRIVATE-DEMO-PHRASE\"\n    assert [p[\"kind\"] for p in client.requests] == [\"route\",\"direct\",\"usefulness\"]\n    assert not opens\n    assert \"private-demo-phrase\" not in json.dumps(result[\"trace\"]).lower()\n    assert all(set(t)=={\"node\",\"outcome\",\"model_calls\",\"relevant_count\"} for t in result[\"trace\"])\n    assert not {\"question\",\"query\",\"draft\",\"source\",\"search\",\"grading\"} & result.keys()\n\n\n@pytest.mark.parametrize(\"limits,reason\", [\n    ({\"recursion_limit\":1},\"recursion_limit\"), ({\"model_limit\":2},\"model_call_limit\")])\ndef test_guard(limits,reason):\n    result, client, opens = run_case(\"A01\",**limits)\n    assert (result[\"status\"],result[\"reason\"],result[\"answer\"]) == (\"refused\",reason,None)\n    assert result[\"trace\"][-1][\"node\"] == \"guard\"\n    assert len(client.requests)==result[\"model_calls\"] and not opens\n\n\n@pytest.mark.parametrize(\"limits\", [\n    {\"recursion_limit\":25},{\"recursion_limit\":True},{\"model_limit\":15},{\"model_limit\":0}])\ndef test_invalid_caps(limits):\n    with pytest.raises(ValueError):\n        run_case(\"A01\",**limits)\n\n\ndef test_actual_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")\n    original = upstream.ChatOllama\n    scripted = ScenarioClient(CASES[\"A06\"])\n    def handler(request):\n        assert str(request.url)==\"http://127.0.0.1:11434/api/chat\"\n        payload=json.loads(request.content)\n        assert payload[\"model\"]==\"llama3.1:8b\" and payload[\"options\"][\"temperature\"]==0\n        response=scripted.invoke([(\"human\",payload[\"messages\"][-1][\"content\"])])\n        return httpx.Response(200,json={\"model\":\"llama3.1:8b\",\"message\":{\"role\":\"assistant\",\"content\":response.content},\"done\":True})\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"]=httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(upstream,\"ChatOllama\",factory)\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:98",
      "kind": "block",
      "title": "Assert the actual complete corrective SDK sequence",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block18",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n\n\ndef test_original_question_and_relevance():\n    result, client, _ = run_case(\"A06\")\n    q = CASES[\"A06\"][\"question\"]\n    assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)\n    grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]\n    assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)\n    assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"\n\n\ndef test_direct_and_private_trace():\n    row = {\"id\":\"private\",\"question\":'Uppercase this text: \"private-demo-phrase\"',\n           \"replies\":{\"route\":[{\"datasource\":\"direct\"}],\"direct\":[{\"text\":\"PRIVATE-DEMO-PHRASE\"}],\n                      \"usefulness\":[{\"useful\":True,\"reason\":\"private-demo-phrase\"}]}}\n    result, client, opens = run_case(\"A10\",row=row)\n    assert result[\"answer\"] == \"PRIVATE-DEMO-PHRASE\"\n    assert [p[\"kind\"] for p in client.requests] == [\"route\",\"direct\",\"usefulness\"]\n    assert not opens\n    assert \"private-demo-phrase\" not in json.dumps(result[\"trace\"]).lower()\n    assert all(set(t)=={\"node\",\"outcome\",\"model_calls\",\"relevant_count\"} for t in result[\"trace\"])\n    assert not {\"question\",\"query\",\"draft\",\"source\",\"search\",\"grading\"} & result.keys()\n\n\n@pytest.mark.parametrize(\"limits,reason\", [\n    ({\"recursion_limit\":1},\"recursion_limit\"), ({\"model_limit\":2},\"model_call_limit\")])\ndef test_guard(limits,reason):\n    result, client, opens = run_case(\"A01\",**limits)\n    assert (result[\"status\"],result[\"reason\"],result[\"answer\"]) == (\"refused\",reason,None)\n    assert result[\"trace\"][-1][\"node\"] == \"guard\"\n    assert len(client.requests)==result[\"model_calls\"] and not opens\n\n\n@pytest.mark.parametrize(\"limits\", [\n    {\"recursion_limit\":25},{\"recursion_limit\":True},{\"model_limit\":15},{\"model_limit\":0}])\ndef test_invalid_caps(limits):\n    with pytest.raises(ValueError):\n        run_case(\"A01\",**limits)\n\n\ndef test_actual_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")\n    original = upstream.ChatOllama\n    scripted = ScenarioClient(CASES[\"A06\"])\n    def handler(request):\n        assert str(request.url)==\"http://127.0.0.1:11434/api/chat\"\n        payload=json.loads(request.content)\n        assert payload[\"model\"]==\"llama3.1:8b\" and payload[\"options\"][\"temperature\"]==0\n        response=scripted.invoke([(\"human\",payload[\"messages\"][-1][\"content\"])])\n        return httpx.Response(200,json={\"model\":\"llama3.1:8b\",\"message\":{\"role\":\"assistant\",\"content\":response.content},\"done\":True})\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"]=httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(upstream,\"ChatOllama\",factory)\n    result, _, opens = run_case(\"A06\",adapter=upstream.get_llm())\n    assert result[\"status\"]==\"accepted\" and result[\"model_calls\"]==len(scripted.requests)==10\n    assert [p[\"kind\"] for p in scripted.requests]==[\"route\",\"grade\",\"draft\",\"grounding\",\"usefulness\",\"rewrite\",\"grade\",\"draft\",\"grounding\",\"usefulness\"]\n    assert not any(scripted.replies.values()) and not opens\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:99",
      "kind": "block",
      "title": "Test controlled actual retrieval failures",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block19",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n\n\ndef test_original_question_and_relevance():\n    result, client, _ = run_case(\"A06\")\n    q = CASES[\"A06\"][\"question\"]\n    assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)\n    grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]\n    assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)\n    assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"\n\n\ndef test_direct_and_private_trace():\n    row = {\"id\":\"private\",\"question\":'Uppercase this text: \"private-demo-phrase\"',\n           \"replies\":{\"route\":[{\"datasource\":\"direct\"}],\"direct\":[{\"text\":\"PRIVATE-DEMO-PHRASE\"}],\n                      \"usefulness\":[{\"useful\":True,\"reason\":\"private-demo-phrase\"}]}}\n    result, client, opens = run_case(\"A10\",row=row)\n    assert result[\"answer\"] == \"PRIVATE-DEMO-PHRASE\"\n    assert [p[\"kind\"] for p in client.requests] == [\"route\",\"direct\",\"usefulness\"]\n    assert not opens\n    assert \"private-demo-phrase\" not in json.dumps(result[\"trace\"]).lower()\n    assert all(set(t)=={\"node\",\"outcome\",\"model_calls\",\"relevant_count\"} for t in result[\"trace\"])\n    assert not {\"question\",\"query\",\"draft\",\"source\",\"search\",\"grading\"} & result.keys()\n\n\n@pytest.mark.parametrize(\"limits,reason\", [\n    ({\"recursion_limit\":1},\"recursion_limit\"), ({\"model_limit\":2},\"model_call_limit\")])\ndef test_guard(limits,reason):\n    result, client, opens = run_case(\"A01\",**limits)\n    assert (result[\"status\"],result[\"reason\"],result[\"answer\"]) == (\"refused\",reason,None)\n    assert result[\"trace\"][-1][\"node\"] == \"guard\"\n    assert len(client.requests)==result[\"model_calls\"] and not opens\n\n\n@pytest.mark.parametrize(\"limits\", [\n    {\"recursion_limit\":25},{\"recursion_limit\":True},{\"model_limit\":15},{\"model_limit\":0}])\ndef test_invalid_caps(limits):\n    with pytest.raises(ValueError):\n        run_case(\"A01\",**limits)\n\n\ndef test_actual_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")\n    original = upstream.ChatOllama\n    scripted = ScenarioClient(CASES[\"A06\"])\n    def handler(request):\n        assert str(request.url)==\"http://127.0.0.1:11434/api/chat\"\n        payload=json.loads(request.content)\n        assert payload[\"model\"]==\"llama3.1:8b\" and payload[\"options\"][\"temperature\"]==0\n        response=scripted.invoke([(\"human\",payload[\"messages\"][-1][\"content\"])])\n        return httpx.Response(200,json={\"model\":\"llama3.1:8b\",\"message\":{\"role\":\"assistant\",\"content\":response.content},\"done\":True})\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"]=httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(upstream,\"ChatOllama\",factory)\n    result, _, opens = run_case(\"A06\",adapter=upstream.get_llm())\n    assert result[\"status\"]==\"accepted\" and result[\"model_calls\"]==len(scripted.requests)==10\n    assert [p[\"kind\"] for p in scripted.requests]==[\"route\",\"grade\",\"draft\",\"grounding\",\"usefulness\",\"rewrite\",\"grade\",\"draft\",\"grounding\",\"usefulness\"]\n    assert not any(scripted.replies.values()) and not opens\n\n\ndef test_retrieval_failure():\n    from local_retrieval.embeddings import CheckedEmbeddings\n    class BrokenEmbeddings:\n        def embed_documents(self, texts):\n            raise ConnectionError(\"fixture failure\")\n    adapter = fixture_adapter(CASES[\"A01\"])\n    result = run_graph(CASES[\"A01\"][\"question\"], load_chunks(CORPUS), adapter,\n                       CheckedEmbeddings(\"fixture:broken\",BrokenEmbeddings()), lambda:open_provider(\"fake\",\"ok\"))\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:100",
      "kind": "block",
      "title": "Assert retrieval failure path and independent model attempts",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block20",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n\n\ndef test_original_question_and_relevance():\n    result, client, _ = run_case(\"A06\")\n    q = CASES[\"A06\"][\"question\"]\n    assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)\n    grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]\n    assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)\n    assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"\n\n\ndef test_direct_and_private_trace():\n    row = {\"id\":\"private\",\"question\":'Uppercase this text: \"private-demo-phrase\"',\n           \"replies\":{\"route\":[{\"datasource\":\"direct\"}],\"direct\":[{\"text\":\"PRIVATE-DEMO-PHRASE\"}],\n                      \"usefulness\":[{\"useful\":True,\"reason\":\"private-demo-phrase\"}]}}\n    result, client, opens = run_case(\"A10\",row=row)\n    assert result[\"answer\"] == \"PRIVATE-DEMO-PHRASE\"\n    assert [p[\"kind\"] for p in client.requests] == [\"route\",\"direct\",\"usefulness\"]\n    assert not opens\n    assert \"private-demo-phrase\" not in json.dumps(result[\"trace\"]).lower()\n    assert all(set(t)=={\"node\",\"outcome\",\"model_calls\",\"relevant_count\"} for t in result[\"trace\"])\n    assert not {\"question\",\"query\",\"draft\",\"source\",\"search\",\"grading\"} & result.keys()\n\n\n@pytest.mark.parametrize(\"limits,reason\", [\n    ({\"recursion_limit\":1},\"recursion_limit\"), ({\"model_limit\":2},\"model_call_limit\")])\ndef test_guard(limits,reason):\n    result, client, opens = run_case(\"A01\",**limits)\n    assert (result[\"status\"],result[\"reason\"],result[\"answer\"]) == (\"refused\",reason,None)\n    assert result[\"trace\"][-1][\"node\"] == \"guard\"\n    assert len(client.requests)==result[\"model_calls\"] and not opens\n\n\n@pytest.mark.parametrize(\"limits\", [\n    {\"recursion_limit\":25},{\"recursion_limit\":True},{\"model_limit\":15},{\"model_limit\":0}])\ndef test_invalid_caps(limits):\n    with pytest.raises(ValueError):\n        run_case(\"A01\",**limits)\n\n\ndef test_actual_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")\n    original = upstream.ChatOllama\n    scripted = ScenarioClient(CASES[\"A06\"])\n    def handler(request):\n        assert str(request.url)==\"http://127.0.0.1:11434/api/chat\"\n        payload=json.loads(request.content)\n        assert payload[\"model\"]==\"llama3.1:8b\" and payload[\"options\"][\"temperature\"]==0\n        response=scripted.invoke([(\"human\",payload[\"messages\"][-1][\"content\"])])\n        return httpx.Response(200,json={\"model\":\"llama3.1:8b\",\"message\":{\"role\":\"assistant\",\"content\":response.content},\"done\":True})\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"]=httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(upstream,\"ChatOllama\",factory)\n    result, _, opens = run_case(\"A06\",adapter=upstream.get_llm())\n    assert result[\"status\"]==\"accepted\" and result[\"model_calls\"]==len(scripted.requests)==10\n    assert [p[\"kind\"] for p in scripted.requests]==[\"route\",\"grade\",\"draft\",\"grounding\",\"usefulness\",\"rewrite\",\"grade\",\"draft\",\"grounding\",\"usefulness\"]\n    assert not any(scripted.replies.values()) and not opens\n\n\ndef test_retrieval_failure():\n    from local_retrieval.embeddings import CheckedEmbeddings\n    class BrokenEmbeddings:\n        def embed_documents(self, texts):\n            raise ConnectionError(\"fixture failure\")\n    adapter = fixture_adapter(CASES[\"A01\"])\n    result = run_graph(CASES[\"A01\"][\"question\"], load_chunks(CORPUS), adapter,\n                       CheckedEmbeddings(\"fixture:broken\",BrokenEmbeddings()), lambda:open_provider(\"fake\",\"ok\"))\n    assert result[\"reason\"]==\"retrieval_failed\" and result[\"answer\"] is None\n    assert result[\"retrieval_attempts\"]==1 and result[\"model_calls\"]==1\n    assert [t[\"node\"] for t in result[\"trace\"]]==[\"route\",\"retrieve\",\"finish\"]\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:101",
      "kind": "block",
      "title": "Count actual router repair attempts separately",
      "path": "tests/test_graph.py",
      "blockId": "tests/test_graph.py#block21",
      "phase": "05 · Contract tests",
      "snapshot": "import json\nfrom pathlib import Path\nimport httpx\nimport pytest\nfrom switchable_llm import adapter as upstream\nfrom local_retrieval.embeddings import get_embeddings\nfrom local_retrieval.records import load_chunks\nfrom web_fallback.cli import open_provider\nfrom adaptive_rag_graph.fixture import fixture_adapter, load_cases, ScenarioClient\nfrom adaptive_rag_graph.graph import run_graph, EDGES\nfrom adaptive_rag_graph.state import MAX_MODEL_CALLS, MAX_RETRIES, MAX_REWRITES, MAX_REGENS\n\nROOT = Path(__file__).resolve().parents[3]\nCORPUS = ROOT / \"ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json\"\nFIXTURES = Path(__file__).resolve().parents[1] / \"fixtures\" / \"cases.jsonl\"\nCASES = load_cases(FIXTURES)\n\n\ndef run_case(id, *, allow_web=None, row=None, adapter=None, **limits):\n    row = CASES[id] if row is None else row\n    adapter = fixture_adapter(row) if adapter is None else adapter\n    opens = []\n    def provider():\n        opens.append(\"open\")\n        return open_provider(\"fake\", \"ok\")\n    permission = id in {\"A09\",\"A14\",\"A18\"} if allow_web is None else allow_web\n    result = run_graph(row[\"question\"], load_chunks(CORPUS), adapter, get_embeddings(fixture=True),\n                       provider, allow_web=permission, **limits)\n    return result, adapter.client, opens\n\n@pytest.mark.parametrize(\"id,status,reason,calls,rewrites,regens,retrievals,gates,web,path\", [\n    ('A01', 'accepted', 'useful_by_judge', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A02', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A03', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A04', 'refused', 'correction_budget_exhausted', 8, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft finish'),\n    ('A05', 'refused', 'correction_budget_exhausted', 8, 1, 1, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft regenerate draft finish'),\n    ('A06', 'accepted', 'useful_by_judge', 10, 1, 0, 2, 0, 0, 'route retrieve grade draft usefulness retrieve grade draft usefulness finish'),\n    ('A07', 'refused', 'rewrite_credit_exhausted', 7, 1, 0, 2, 0, 0, 'route retrieve grade rewrite retrieve grade draft usefulness finish'),\n    ('A08', 'refused', 'web_permission_required', 1, 0, 0, 0, 1, 0, 'route web finish'),\n    ('A09', 'accepted', 'useful_by_judge', 4, 0, 0, 0, 1, 1, 'route web draft usefulness finish'),\n    ('A10', 'accepted', 'useful_by_judge', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A11', 'refused', 'direct_unhelpful', 3, 0, 0, 0, 0, 0, 'route draft usefulness finish'),\n    ('A12', 'refused', 'direct_exact_mismatch', 2, 0, 0, 0, 0, 0, 'route draft finish'),\n    ('A13', 'refused', 'web_permission_required', 4, 1, 0, 2, 1, 0, 'route retrieve grade rewrite retrieve grade web finish'),\n    ('A14', 'accepted', 'useful_by_judge', 7, 1, 0, 2, 1, 1, 'route retrieve grade rewrite retrieve grade web draft usefulness finish'),\n    ('A15', 'refused', 'invalid_batch_grade', 2, 0, 0, 1, 0, 0, 'route retrieve grade finish'),\n    ('A16', 'refused', 'invalid_usefulness_verdict', 5, 0, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A17', 'refused', 'web_permission_required', 3, 1, 0, 1, 1, 0, 'route retrieve grade rewrite web finish'),\n    ('A18', 'refused', 'web_gate_exhausted', 6, 1, 0, 1, 1, 1, 'route web draft usefulness retrieve grade web finish'),\n    ('A19', 'accepted', 'useful_by_judge', 7, 0, 1, 1, 0, 0, 'route retrieve grade draft regenerate draft usefulness finish'),\n    ('A20', 'refused', 'draft_abstained', 3, 0, 0, 1, 0, 0, 'route retrieve grade draft finish'),\n    ('A21', 'refused', 'rewrite_invalid_output', 6, 1, 0, 1, 0, 0, 'route retrieve grade draft usefulness finish'),\n    ('A22', 'accepted', 'useful_by_judge', 9, 0, 2, 1, 0, 0, 'route retrieve grade draft regenerate draft regenerate draft usefulness finish'),\n])\n\ndef test_paths(id,status,reason,calls,rewrites,regens,retrievals,gates,web,path):\n    result, client, opens = run_case(id)\n    assert (result[\"status\"],result[\"reason\"],result[\"model_calls\"]) == (status,reason,calls)\n    assert (result[\"search_rewrites\"],result[\"draft_regenerations\"]) == (rewrites,regens)\n    assert (result[\"retrieval_attempts\"],result[\"web_gate_entries\"],result[\"web_calls\"]) == (retrievals,gates,web)\n    assert [t[\"node\"] for t in result[\"trace\"]] == path.split()\n    assert len(client.requests) == calls and len(opens) == web\n    assert not any(client.replies.values())\n    assert result[\"corrections\"] == rewrites+regens <= MAX_RETRIES\n    assert rewrites <= MAX_REWRITES and regens <= MAX_REGENS and calls <= MAX_MODEL_CALLS\n    assert result[\"correction_applied\"] == bool(rewrites+regens)\n    assert (result[\"answer\"] is not None) == (status==\"accepted\")\n    assert result[\"elapsed_ms\"] >= 0 and result[\"trace\"][-1][\"node\"] == \"finish\"\n    assert all(b in EDGES[a] for a,b in zip(path.split(),path.split()[1:]))\n\n\ndef test_original_question_and_relevance():\n    result, client, _ = run_case(\"A06\")\n    q = CASES[\"A06\"][\"question\"]\n    assert all(p.get(\"question\",p.get(\"original_question\")) == q for p in client.requests)\n    grades = [p for p in client.requests if p[\"kind\"]==\"grade\"]\n    assert len(grades) == 2 and all(len(p[\"documents\"]) == 6 for p in grades)\n    assert result[\"answer\"] == \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\"\n\n\ndef test_direct_and_private_trace():\n    row = {\"id\":\"private\",\"question\":'Uppercase this text: \"private-demo-phrase\"',\n           \"replies\":{\"route\":[{\"datasource\":\"direct\"}],\"direct\":[{\"text\":\"PRIVATE-DEMO-PHRASE\"}],\n                      \"usefulness\":[{\"useful\":True,\"reason\":\"private-demo-phrase\"}]}}\n    result, client, opens = run_case(\"A10\",row=row)\n    assert result[\"answer\"] == \"PRIVATE-DEMO-PHRASE\"\n    assert [p[\"kind\"] for p in client.requests] == [\"route\",\"direct\",\"usefulness\"]\n    assert not opens\n    assert \"private-demo-phrase\" not in json.dumps(result[\"trace\"]).lower()\n    assert all(set(t)=={\"node\",\"outcome\",\"model_calls\",\"relevant_count\"} for t in result[\"trace\"])\n    assert not {\"question\",\"query\",\"draft\",\"source\",\"search\",\"grading\"} & result.keys()\n\n\n@pytest.mark.parametrize(\"limits,reason\", [\n    ({\"recursion_limit\":1},\"recursion_limit\"), ({\"model_limit\":2},\"model_call_limit\")])\ndef test_guard(limits,reason):\n    result, client, opens = run_case(\"A01\",**limits)\n    assert (result[\"status\"],result[\"reason\"],result[\"answer\"]) == (\"refused\",reason,None)\n    assert result[\"trace\"][-1][\"node\"] == \"guard\"\n    assert len(client.requests)==result[\"model_calls\"] and not opens\n\n\n@pytest.mark.parametrize(\"limits\", [\n    {\"recursion_limit\":25},{\"recursion_limit\":True},{\"model_limit\":15},{\"model_limit\":0}])\ndef test_invalid_caps(limits):\n    with pytest.raises(ValueError):\n        run_case(\"A01\",**limits)\n\n\ndef test_actual_sdk_wire(monkeypatch):\n    monkeypatch.setenv(\"MODEL_BACKEND\",\"local\")\n    original = upstream.ChatOllama\n    scripted = ScenarioClient(CASES[\"A06\"])\n    def handler(request):\n        assert str(request.url)==\"http://127.0.0.1:11434/api/chat\"\n        payload=json.loads(request.content)\n        assert payload[\"model\"]==\"llama3.1:8b\" and payload[\"options\"][\"temperature\"]==0\n        response=scripted.invoke([(\"human\",payload[\"messages\"][-1][\"content\"])])\n        return httpx.Response(200,json={\"model\":\"llama3.1:8b\",\"message\":{\"role\":\"assistant\",\"content\":response.content},\"done\":True})\n    def factory(**kwargs):\n        kwargs[\"client_kwargs\"][\"transport\"]=httpx.MockTransport(handler)\n        return original(**kwargs)\n    monkeypatch.setattr(upstream,\"ChatOllama\",factory)\n    result, _, opens = run_case(\"A06\",adapter=upstream.get_llm())\n    assert result[\"status\"]==\"accepted\" and result[\"model_calls\"]==len(scripted.requests)==10\n    assert [p[\"kind\"] for p in scripted.requests]==[\"route\",\"grade\",\"draft\",\"grounding\",\"usefulness\",\"rewrite\",\"grade\",\"draft\",\"grounding\",\"usefulness\"]\n    assert not any(scripted.replies.values()) and not opens\n\n\ndef test_retrieval_failure():\n    from local_retrieval.embeddings import CheckedEmbeddings\n    class BrokenEmbeddings:\n        def embed_documents(self, texts):\n            raise ConnectionError(\"fixture failure\")\n    adapter = fixture_adapter(CASES[\"A01\"])\n    result = run_graph(CASES[\"A01\"][\"question\"], load_chunks(CORPUS), adapter,\n                       CheckedEmbeddings(\"fixture:broken\",BrokenEmbeddings()), lambda:open_provider(\"fake\",\"ok\"))\n    assert result[\"reason\"]==\"retrieval_failed\" and result[\"answer\"] is None\n    assert result[\"retrieval_attempts\"]==1 and result[\"model_calls\"]==1\n    assert [t[\"node\"] for t in result[\"trace\"]]==[\"route\",\"retrieve\",\"finish\"]\n\n\ndef test_router_repair_count():\n    row = {\"id\":\"repair\",\"question\":CASES[\"A10\"][\"question\"],\n           \"replies\":{**CASES[\"A10\"][\"replies\"],\"route\":[\"not JSON\",{\"datasource\":\"direct\"}]}}\n    result, client, _ = run_case(\"A10\",row=row)\n    assert result[\"status\"]==\"accepted\" and result[\"model_calls\"]==len(client.requests)==4\n    assert [p[\"kind\"] for p in client.requests]==[\"route\",\"route\",\"direct\",\"usefulness\"]\n    assert result[\"trace\"][0][\"outcome\"]==\"retry\"\n",
      "command": null,
      "output": null
    },
    {
      "id": "step:102",
      "kind": "setup",
      "title": "Inspect all authored files",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "find src tests fixtures -type f \\( -name \"*.py\" -o -name \"*.jsonl\" \\) | sort",
      "output": "fixtures/cases.jsonl\nsrc/adaptive_rag_graph/__init__.py\nsrc/adaptive_rag_graph/budget.py\nsrc/adaptive_rag_graph/cli.py\nsrc/adaptive_rag_graph/fixture.py\nsrc/adaptive_rag_graph/graph.py\nsrc/adaptive_rag_graph/nodes.py\nsrc/adaptive_rag_graph/state.py\ntests/test_graph.py"
    },
    {
      "id": "step:103",
      "kind": "setup",
      "title": "Inspect complete package metadata",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "cat pyproject.toml",
      "output": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"adaptive-rag-graph\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = [\n    \"langgraph==0.6.11\", \"answer-usefulness==0.1.0\", \"grounded-draft==0.1.0\",\n    \"permission-gated-web-fallback==0.1.0\", \"corrective-retrieval==0.1.0\",\n    \"adaptive-router==0.1.0\", \"local-retrieval==0.1.0\",\n    \"document-grader==0.1.0\", \"switchable-llm==0.1.0\",\n    \"httpx[socks]==0.28.1\",\n]\n\n[tool.uv.sources]\nanswer-usefulness = {path = \"../../ai-d03-m08-answer-usefulness-grader/project\"}\ngrounded-draft = {path = \"../../ai-d03-m07-grounded-draft-hallucination-grader/project\"}\npermission-gated-web-fallback = {path = \"../../ai-d03-m06-permission-gated-web-fallback/project\"}\ncorrective-retrieval = {path = \"../../ai-d03-m05-query-rewriter-corrective-retrieval/project\"}\nadaptive-router = {path = \"../../ai-d03-m03-adaptive-query-router/project\"}\nlocal-retrieval = {path = \"../../ai-d03-m02-local-embedding-retrieval/project\"}\ndocument-grader = {path = \"../../ai-d03-m04-batch-document-relevance-grader/project\"}\nswitchable-llm = {path = \"../../ai-d03-m01-local-ollama-backend/project\"}\n\n[project.scripts]\nadaptive-rag = \"adaptive_rag_graph.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]"
    },
    {
      "id": "step:104",
      "kind": "setup",
      "title": "Generate compatible dependency lock",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "uv lock --python 3.12",
      "output": "Observed: 67 packages resolved; uv.lock created."
    },
    {
      "id": "step:105",
      "kind": "setup",
      "title": "Install the locked project",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "uv sync --locked --python 3.12",
      "output": "Observed: 65 packages installed."
    },
    {
      "id": "step:106",
      "kind": "setup",
      "title": "Inspect the installed files",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "ls -a",
      "output": "Expected includes .venv, fixtures, pyproject.toml, src, tests and uv.lock."
    },
    {
      "id": "step:107",
      "kind": "setup",
      "title": "Accept the initial useful grounded answer",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A01 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"status\": \"accepted\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\",\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 5,\n  \"elapsed_ms\": 14.382,\n  \"search_rewrites\": 0,\n  \"draft_regenerations\": 0,\n  \"corrections\": 0,\n  \"retrieval_attempts\": 1,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": false,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 2,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 4,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"useful_by_judge\",\n      \"model_calls\": 5,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"accepted\",\n      \"model_calls\": 5,\n      \"relevant_count\": null\n    }\n  ]\n}"
    },
    {
      "id": "step:108",
      "kind": "setup",
      "title": "Recover weak evidence through one actual rewrite",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A02 'How does the query lookup work, not the cache, vector, model or backup?'",
      "output": "{\n  \"status\": \"accepted\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\",\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 7,\n  \"elapsed_ms\": 21.147,\n  \"search_rewrites\": 1,\n  \"draft_regenerations\": 0,\n  \"corrections\": 1,\n  \"retrieval_attempts\": 2,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"weak_evidence\",\n      \"model_calls\": 2,\n      \"relevant_count\": 1\n    },\n    {\n      \"node\": \"rewrite\",\n      \"outcome\": \"rewrite_ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 4,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"useful_by_judge\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"accepted\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    }\n  ]\n}"
    },
    {
      "id": "step:109",
      "kind": "setup",
      "title": "Regenerate an unsupported factual draft",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A03 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"status\": \"accepted\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\",\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 7,\n  \"elapsed_ms\": 25.109,\n  \"search_rewrites\": 0,\n  \"draft_regenerations\": 1,\n  \"corrections\": 1,\n  \"retrieval_attempts\": 1,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 2,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"unsupported_claims\",\n      \"model_calls\": 4,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"regenerate\",\n      \"outcome\": \"regeneration_reserved\",\n      \"model_calls\": 4,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"useful_by_judge\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"accepted\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    }\n  ]\n}"
    },
    {
      "id": "step:110",
      "kind": "setup",
      "title": "Stop after two failed draft regenerations",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A04 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"status\": \"refused\",\n  \"reason\": \"correction_budget_exhausted\",\n  \"answer\": null,\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 8,\n  \"elapsed_ms\": 14.979,\n  \"search_rewrites\": 0,\n  \"draft_regenerations\": 2,\n  \"corrections\": 2,\n  \"retrieval_attempts\": 1,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 2,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"unsupported_claims\",\n      \"model_calls\": 4,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"regenerate\",\n      \"outcome\": \"regeneration_reserved\",\n      \"model_calls\": 4,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"unsupported_claims\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"regenerate\",\n      \"outcome\": \"regeneration_reserved\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"correction_budget_exhausted\",\n      \"model_calls\": 8,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"refused\",\n      \"model_calls\": 8,\n      \"relevant_count\": null\n    }\n  ]\n}"
    },
    {
      "id": "step:111",
      "kind": "setup",
      "title": "Enforce the shared budget after search rewriting",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A05 'How does the query lookup work, not the cache, vector, model or backup?'",
      "output": "{\n  \"status\": \"refused\",\n  \"reason\": \"correction_budget_exhausted\",\n  \"answer\": null,\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 8,\n  \"elapsed_ms\": 17.072,\n  \"search_rewrites\": 1,\n  \"draft_regenerations\": 1,\n  \"corrections\": 2,\n  \"retrieval_attempts\": 2,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"weak_evidence\",\n      \"model_calls\": 2,\n      \"relevant_count\": 1\n    },\n    {\n      \"node\": \"rewrite\",\n      \"outcome\": \"rewrite_ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 4,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"unsupported_claims\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"regenerate\",\n      \"outcome\": \"regeneration_reserved\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"correction_budget_exhausted\",\n      \"model_calls\": 8,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"refused\",\n      \"model_calls\": 8,\n      \"relevant_count\": null\n    }\n  ]\n}"
    },
    {
      "id": "step:112",
      "kind": "setup",
      "title": "Use a grounded off-topic judgment to recover",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A06 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"status\": \"accepted\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"Index maps keys to fast lookup. [E2]\\nIndex lookup narrows the query to relevant records. [E8]\",\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 10,\n  \"elapsed_ms\": 25.509,\n  \"search_rewrites\": 1,\n  \"draft_regenerations\": 0,\n  \"corrections\": 1,\n  \"retrieval_attempts\": 2,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 2,\n      \"relevant_count\": 3\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 4,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"unhelpful_rewrite_ready\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 7,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 9,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"useful_by_judge\",\n      \"model_calls\": 10,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"accepted\",\n      \"model_calls\": 10,\n      \"relevant_count\": null\n    }\n  ]\n}"
    },
    {
      "id": "step:113",
      "kind": "setup",
      "title": "Refuse an unhelpful answer with spent rewrite credit",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A07 'How does the query lookup work, not the cache, vector, model or backup?'",
      "output": "{\n  \"status\": \"refused\",\n  \"reason\": \"rewrite_credit_exhausted\",\n  \"answer\": null,\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 7,\n  \"elapsed_ms\": 16.521,\n  \"search_rewrites\": 1,\n  \"draft_regenerations\": 0,\n  \"corrections\": 1,\n  \"retrieval_attempts\": 2,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"weak_evidence\",\n      \"model_calls\": 2,\n      \"relevant_count\": 1\n    },\n    {\n      \"node\": \"rewrite\",\n      \"outcome\": \"rewrite_ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 4,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"rewrite_credit_exhausted\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"refused\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    }\n  ]\n}"
    },
    {
      "id": "step:114",
      "kind": "setup",
      "title": "Deny an explicit external search recommendation",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A08 'vector index'",
      "output": "{\n  \"status\": \"refused\",\n  \"reason\": \"web_permission_required\",\n  \"answer\": null,\n  \"route\": \"web\",\n  \"backend\": \"local\",\n  \"model_calls\": 1,\n  \"elapsed_ms\": 23.097,\n  \"search_rewrites\": 0,\n  \"draft_regenerations\": 0,\n  \"corrections\": 0,\n  \"retrieval_attempts\": 0,\n  \"web_gate_entries\": 1,\n  \"web_calls\": 0,\n  \"correction_applied\": false,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"web\",\n      \"outcome\": \"web_permission_required\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"refused\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    }\n  ]\n}"
    },
    {
      "id": "step:115",
      "kind": "setup",
      "title": "Permit one web fallback after persistent weak retrieval",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A14 'vector index'",
      "output": "{\n  \"status\": \"accepted\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"An index organizes vectors for similarity search. [W1]\",\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 7,\n  \"elapsed_ms\": 17.243,\n  \"search_rewrites\": 1,\n  \"draft_regenerations\": 0,\n  \"corrections\": 1,\n  \"retrieval_attempts\": 2,\n  \"web_gate_entries\": 1,\n  \"web_calls\": 1,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"weak_evidence\",\n      \"model_calls\": 2,\n      \"relevant_count\": 0\n    },\n    {\n      \"node\": \"rewrite\",\n      \"outcome\": \"rewrite_ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"weak_evidence\",\n      \"model_calls\": 4,\n      \"relevant_count\": 0\n    },\n    {\n      \"node\": \"web\",\n      \"outcome\": \"permitted_web_candidates\",\n      \"model_calls\": 4,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"useful_by_judge\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"accepted\",\n      \"model_calls\": 7,\n      \"relevant_count\": null\n    }\n  ]\n}"
    },
    {
      "id": "step:116",
      "kind": "setup",
      "title": "Validate a direct transformation without retrieval",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A10 'Uppercase this text: \"local retrieval\"'",
      "output": "{\n  \"status\": \"accepted\",\n  \"reason\": \"useful_by_judge\",\n  \"answer\": \"LOCAL RETRIEVAL\",\n  \"route\": \"direct\",\n  \"backend\": \"local\",\n  \"model_calls\": 3,\n  \"elapsed_ms\": 11.939,\n  \"search_rewrites\": 0,\n  \"draft_regenerations\": 0,\n  \"corrections\": 0,\n  \"retrieval_attempts\": 0,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": false,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"direct_valid\",\n      \"model_calls\": 2,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"useful_by_judge\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"accepted\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    }\n  ]\n}"
    },
    {
      "id": "step:117",
      "kind": "setup",
      "title": "Prevent a second web gate after a usefulness rewrite",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY ALLOW_WEB=true uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --case A18 'vector index'",
      "output": "{\n  \"status\": \"refused\",\n  \"reason\": \"web_gate_exhausted\",\n  \"answer\": null,\n  \"route\": \"web\",\n  \"backend\": \"local\",\n  \"model_calls\": 6,\n  \"elapsed_ms\": 19.072,\n  \"search_rewrites\": 1,\n  \"draft_regenerations\": 0,\n  \"corrections\": 1,\n  \"retrieval_attempts\": 1,\n  \"web_gate_entries\": 1,\n  \"web_calls\": 1,\n  \"correction_applied\": true,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"web\",\n      \"outcome\": \"permitted_web_candidates\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"draft\",\n      \"outcome\": \"grounded\",\n      \"model_calls\": 3,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"usefulness\",\n      \"outcome\": \"unhelpful_rewrite_ready\",\n      \"model_calls\": 5,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 5,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"weak_evidence\",\n      \"model_calls\": 6,\n      \"relevant_count\": 0\n    },\n    {\n      \"node\": \"web\",\n      \"outcome\": \"web_gate_exhausted\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"finish\",\n      \"outcome\": \"refused\",\n      \"model_calls\": 6,\n      \"relevant_count\": null\n    }\n  ]\n}"
    },
    {
      "id": "step:118",
      "kind": "setup",
      "title": "Stop on the real framework recursion guard",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --recursion-limit 1 --case A01 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"status\": \"refused\",\n  \"reason\": \"recursion_limit\",\n  \"answer\": null,\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 1,\n  \"elapsed_ms\": 8.351,\n  \"search_rewrites\": 0,\n  \"draft_regenerations\": 0,\n  \"corrections\": 0,\n  \"retrieval_attempts\": 0,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": false,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"guard\",\n      \"outcome\": \"recursion_limit\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    }\n  ]\n}"
    },
    {
      "id": "step:119",
      "kind": "setup",
      "title": "Stop on the independent actual chat-call guard",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "env -u MODEL_BACKEND -u API_MODEL -u OPENAI_API_KEY -u ALLOW_WEB -u TAVILY_API_KEY uv run --locked adaptive-rag --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json --fixtures fixtures/cases.jsonl --model-limit 2 --case A01 'How does an index map keys and narrow the query?'",
      "output": "{\n  \"status\": \"refused\",\n  \"reason\": \"model_call_limit\",\n  \"answer\": null,\n  \"route\": \"vectorstore\",\n  \"backend\": \"local\",\n  \"model_calls\": 2,\n  \"elapsed_ms\": 11.005,\n  \"search_rewrites\": 0,\n  \"draft_regenerations\": 0,\n  \"corrections\": 0,\n  \"retrieval_attempts\": 1,\n  \"web_gate_entries\": 0,\n  \"web_calls\": 0,\n  \"correction_applied\": false,\n  \"trace\": [\n    {\n      \"node\": \"route\",\n      \"outcome\": \"model\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"retrieve\",\n      \"outcome\": \"ok\",\n      \"model_calls\": 1,\n      \"relevant_count\": null\n    },\n    {\n      \"node\": \"grade\",\n      \"outcome\": \"local_sufficient\",\n      \"model_calls\": 2,\n      \"relevant_count\": 2\n    },\n    {\n      \"node\": \"guard\",\n      \"outcome\": \"model_call_limit\",\n      \"model_calls\": 2,\n      \"relevant_count\": null\n    }\n  ]\n}"
    },
    {
      "id": "step:120",
      "kind": "setup",
      "title": "Run all actual graph path and guard tests",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "uv run --locked pytest -q",
      "output": "33 passed, 1 dependency pending-deprecation warning (actual verified result; timing varies)."
    },
    {
      "id": "step:121",
      "kind": "setup",
      "title": "Optional: run actual local model inference",
      "path": null,
      "blockId": null,
      "phase": "05 · Contract tests",
      "snapshot": null,
      "command": "uv run --locked adaptive-rag --live --fixture-embeddings --corpus ../../ai-d03-m02-local-embedding-retrieval/project/fixtures/chunks.json 'How does an index map keys and narrow the query?'",
      "output": "Expected: model-dependent accepted answer or controlled refusal with configured Ollama. Not executed."
    },
    {
      "id": "step:122",
      "kind": "result",
      "title": "Your finished bounded adaptive RAG graph",
      "path": null,
      "blockId": null,
      "phase": "06 · Final output",
      "snapshot": null,
      "command": null,
      "output": null
    },
    {
      "id": "step:123",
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
      "from": "src/adaptive_rag_graph/nodes.py#block3",
      "to": "src/adaptive_rag_graph/state.py#block2",
      "evidence": "Correction predicates use both separate and global fixed limits."
    },
    {
      "from": "src/adaptive_rag_graph/budget.py#block3",
      "to": "src/adaptive_rag_graph/state.py#block2",
      "evidence": "Execution wrapper is constructed with the configured capped limit."
    },
    {
      "from": "src/adaptive_rag_graph/nodes.py#block5",
      "to": "src/adaptive_rag_graph/state.py#block3",
      "evidence": "Node event creates the actual metadata-only record."
    },
    {
      "from": "src/adaptive_rag_graph/nodes.py#block6",
      "to": "src/adaptive_rag_graph/nodes.py#block8",
      "evidence": "Local route transitions to retrieval."
    },
    {
      "from": "src/adaptive_rag_graph/nodes.py#block6",
      "to": "src/adaptive_rag_graph/nodes.py#block12",
      "evidence": "Web recommendation transitions to guarded search."
    },
    {
      "from": "src/adaptive_rag_graph/nodes.py#block6",
      "to": "src/adaptive_rag_graph/nodes.py#block13",
      "evidence": "Validated direct route transitions to generation."
    },
    {
      "from": "src/adaptive_rag_graph/nodes.py#block8",
      "to": "src/adaptive_rag_graph/nodes.py#block9",
      "evidence": "Successful local retrieval passes actual search result to grade."
    },
    {
      "from": "src/adaptive_rag_graph/nodes.py#block10",
      "to": "src/adaptive_rag_graph/nodes.py#block11",
      "evidence": "Weak evidence can consume remaining rewrite credit."
    },
    {
      "from": "src/adaptive_rag_graph/nodes.py#block10",
      "to": "src/adaptive_rag_graph/nodes.py#block12",
      "evidence": "Persistent weak evidence enters single gated fallback."
    },
    {
      "from": "src/adaptive_rag_graph/nodes.py#block10",
      "to": "src/adaptive_rag_graph/nodes.py#block13",
      "evidence": "Sufficient local evidence passes to draft."
    },
    {
      "from": "src/adaptive_rag_graph/nodes.py#block11",
      "to": "src/adaptive_rag_graph/nodes.py#block8",
      "evidence": "Accepted query proposal changes local retrieval query."
    },
    {
      "from": "src/adaptive_rag_graph/nodes.py#block13",
      "to": "src/adaptive_rag_graph/nodes.py#block14",
      "evidence": "Invalid factual drafts may reserve bounded regeneration."
    },
    {
      "from": "src/adaptive_rag_graph/nodes.py#block14",
      "to": "src/adaptive_rag_graph/nodes.py#block13",
      "evidence": "Reserved regeneration runs actual draft stage again."
    },
    {
      "from": "src/adaptive_rag_graph/nodes.py#block13",
      "to": "src/adaptive_rag_graph/nodes.py#block15",
      "evidence": "Approved factual or direct result passes to separate usefulness."
    },
    {
      "from": "src/adaptive_rag_graph/nodes.py#block15",
      "to": "src/adaptive_rag_graph/nodes.py#block8",
      "evidence": "Actual usefulness rewriter passes valid proposal to retrieval."
    },
    {
      "from": "src/adaptive_rag_graph/nodes.py#block15",
      "to": "src/adaptive_rag_graph/nodes.py#block16",
      "evidence": "Useful or refused result enters normal finish."
    },
    {
      "from": "src/adaptive_rag_graph/graph.py#block8",
      "to": "src/adaptive_rag_graph/graph.py#block5",
      "evidence": "Runner executes compiled actual StateGraph."
    },
    {
      "from": "src/adaptive_rag_graph/graph.py#block8",
      "to": "src/adaptive_rag_graph/budget.py#block3",
      "evidence": "Runner uses capped actual adapter."
    },
    {
      "from": "src/adaptive_rag_graph/graph.py#block9",
      "to": "src/adaptive_rag_graph/graph.py#block6",
      "evidence": "Guard projects safe terminal result and trace."
    },
    {
      "from": "tests/test_graph.py#block10",
      "to": "src/adaptive_rag_graph/nodes.py#block3",
      "evidence": "Actual tests verify independent and global correction ceilings."
    },
    {
      "from": "tests/test_graph.py#block11",
      "to": "src/adaptive_rag_graph/nodes.py#block9",
      "evidence": "Tests inspect unchanged original task in relevance payloads."
    },
    {
      "from": "tests/test_graph.py#block13",
      "to": "src/adaptive_rag_graph/graph.py#block6",
      "evidence": "Tests verify report does not serialize private state."
    },
    {
      "from": "tests/test_graph.py#block18",
      "to": "src/adaptive_rag_graph/graph.py#block8",
      "evidence": "Actual SDK mock-wire exercises real graph workflow."
    },
    {
      "from": "tests/test_graph.py#block14",
      "to": "src/adaptive_rag_graph/graph.py#block9",
      "evidence": "Lowerable caps test framework and model exhaustion."
    }
  ],
  "replayVersion": 2,
  "previousReplayEvents": [],
  "legacyReplayEvents": [],
  "legacyIdMap": {}
};
